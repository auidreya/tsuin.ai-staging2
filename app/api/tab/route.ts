// Technical Advisory Board form -> Supabase public.waitlist_responses.
//
// Server-side so the service_role key never reaches the browser. Choice answers
// are checked against the same option lists the form shows (app/tab/questions.ts).

import {
  CODEBASES,
  CONTEXT_LOSS,
  INTERVIEW,
  MAX,
  OTHER,
  ROLES,
  SIZES,
  TOOLS,
  YEARS,
} from "@/app/tab/questions";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SAVE_FAILED = "We couldn't save that just now. Please try again, or reach us on Discord.";

function json(status: number, body: object) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

function text(value: unknown, max: number): string {
  return String(value ?? "").trim().slice(0, max);
}

// A single choice, or null if the form didn't send one we offer. "Other" is
// stored as "Other: <what they typed>" so the free text isn't lost.
function choice(value: unknown, options: readonly string[], other?: unknown): string | null {
  const v = text(value, MAX.short);
  if (!options.includes(v)) return null;
  if (v === OTHER) {
    const detail = text(other, MAX.other);
    return detail ? `${OTHER}: ${detail}` : OTHER;
  }
  return v;
}

function tools(value: unknown, other: unknown): string[] {
  if (!Array.isArray(value)) return [];
  const picked = [...new Set(value.map((v) => text(v, MAX.short)))].filter((v) =>
    (TOOLS as readonly string[]).includes(v),
  );
  return picked.map((v) => {
    if (v !== OTHER) return v;
    const detail = text(other, MAX.other);
    return detail ? `${OTHER}: ${detail}` : OTHER;
  });
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = ((await request.json()) as Record<string, unknown>) ?? {};
  } catch {
    return json(400, { error: "Malformed request." });
  }

  // Honeypot: real people leave this empty. Report success so bots don't probe.
  if (typeof body.company === "string" && body.company.trim() !== "") {
    return json(200, { ok: true });
  }

  const first_name = text(body.firstName, MAX.name);
  const last_name = text(body.lastName, MAX.name);
  if (!first_name || !last_name) {
    return json(400, { error: "Please tell us your first and last name." });
  }

  const email = text(body.email, MAX.email).toLowerCase();
  if (!email || !EMAIL_RE.test(email)) {
    return json(400, { error: "That address doesn't look right. Check it and try again." });
  }

  const role = choice(body.role, ROLES, body.roleOther);
  if (!role) return json(400, { error: "Please pick your role." });

  const addr_name = text(body.addrName, MAX.name);
  const addr_street = text(body.addrStreet, MAX.street);
  const addr_city = text(body.addrCity, MAX.short);
  const addr_country = text(body.addrCountry, MAX.short);
  const addr_size = choice(body.addrSize, SIZES);
  if (!addr_name || !addr_street || !addr_city || !addr_country || !addr_size) {
    return json(400, { error: "Please fill in your delivery details so we can send your merch." });
  }

  const row = {
    first_name,
    last_name,
    email,
    role,
    years: choice(body.years, YEARS),
    codebase: choice(body.codebase, CODEBASES, body.codebaseOther),
    blockers: text(body.blockers, MAX.long) || null,
    context_loss: choice(body.contextLoss, CONTEXT_LOSS),
    tools: tools(body.tools, body.toolsOther),
    tool_gaps: text(body.toolGaps, MAX.long) || null,
    use_case: text(body.useCase, MAX.long) || null,
    feedback: text(body.feedback, MAX.long) || null,
    interview: choice(body.interview, INTERVIEW),
    addr_name,
    addr_street,
    addr_city,
    addr_region: text(body.addrRegion, MAX.short) || null,
    addr_postal: text(body.addrPostal, MAX.short) || null,
    addr_country,
    addr_size,
  };

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    console.error("tab: SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY is not set");
    return json(500, { error: "The form is not available right now. Reach us on Discord instead." });
  }

  try {
    const r = await fetch(`${url}/rest/v1/waitlist_responses`, {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify(row),
    });

    if (!r.ok) {
      const detail = await r.text().catch(() => "");
      console.error("tab: supabase insert failed", r.status, detail.slice(0, 400));
      return json(502, { error: SAVE_FAILED });
    }

    return json(200, { ok: true });
  } catch (err) {
    console.error("tab: unexpected failure", err);
    return json(502, { error: SAVE_FAILED });
  }
}
