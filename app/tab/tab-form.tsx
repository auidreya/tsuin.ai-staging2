"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { sendEvent } from "@/components/analytics-events";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { CODEBASES, CONTEXT_LOSS, INTERVIEW, MAX, OTHER, ROLES, SIZES, TOOLS, YEARS } from "./questions";
import styles from "./page.module.css";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const EMPTY = {
  firstName: "",
  lastName: "",
  email: "",
  role: "",
  roleOther: "",
  years: "",
  codebase: "",
  codebaseOther: "",
  blockers: "",
  contextLoss: "",
  tools: [] as string[],
  toolsOther: "",
  toolGaps: "",
  useCase: "",
  feedback: "",
  interview: "",
  addrName: "",
  addrStreet: "",
  addrCity: "",
  addrRegion: "",
  addrPostal: "",
  addrCountry: "",
  addrSize: "",
};

type Answers = typeof EMPTY;
type TextKey = { [K in keyof Answers]: Answers[K] extends string ? K : never }[keyof Answers];

function Hint({ children }: { children: ReactNode }) {
  return <p className={styles.hint}>{children}</p>;
}

export function TabForm() {
  const [a, setA] = useState<Answers>(EMPTY);
  const [company, setCompany] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  function set<K extends keyof Answers>(key: K, value: Answers[K]) {
    setA((prev) => ({ ...prev, [key]: value }));
    setError("");
  }

  function toggleTool(tool: string) {
    set("tools", a.tools.includes(tool) ? a.tools.filter((t) => t !== tool) : [...a.tools, tool]);
  }

  function field(key: TextKey, label: string, opts: { required?: boolean; autoComplete?: string; type?: string; max?: number; placeholder?: string } = {}) {
    const id = `tab-${key}`;
    return (
      <div className={styles.field}>
        <Label htmlFor={id}>
          {label}
          {opts.required ? <span className={styles.req}> *</span> : null}
        </Label>
        <Input
          id={id}
          name={key}
          type={opts.type ?? "text"}
          autoComplete={opts.autoComplete}
          placeholder={opts.placeholder}
          maxLength={opts.max ?? MAX.short}
          required={opts.required}
          value={a[key]}
          onChange={(e) => set(key, e.target.value)}
        />
      </div>
    );
  }

  function area(key: TextKey, label: string, hint?: string) {
    const id = `tab-${key}`;
    return (
      <div className={styles.field}>
        <Label htmlFor={id}>{label}</Label>
        {hint ? <Hint>{hint}</Hint> : null}
        <textarea
          id={id}
          name={key}
          rows={4}
          maxLength={MAX.long}
          className={styles.textarea}
          value={a[key]}
          onChange={(e) => set(key, e.target.value)}
        />
      </div>
    );
  }

  function radios(key: TextKey, legend: string, options: readonly string[], opts: { required?: boolean; otherKey?: TextKey } = {}) {
    return (
      <fieldset className={styles.group}>
        <legend className={styles.legend}>
          {legend}
          {opts.required ? <span className={styles.req}> *</span> : null}
        </legend>
        <div className={styles.options}>
          {options.map((option) => (
            <label key={option} className={styles.option}>
              <input
                type="radio"
                name={key}
                value={option}
                checked={a[key] === option}
                onChange={() => set(key, option)}
              />
              <span>{option}</span>
            </label>
          ))}
        </div>
        {opts.otherKey && a[key] === OTHER ? (
          <Input
            aria-label={`${legend} (other)`}
            className={styles.otherInput}
            placeholder="Tell us more"
            maxLength={MAX.other}
            value={a[opts.otherKey]}
            onChange={(e) => set(opts.otherKey!, e.target.value)}
          />
        ) : null}
      </fieldset>
    );
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    if (!a.firstName.trim() || !a.lastName.trim()) {
      setError("Please tell us your first and last name.");
      return;
    }
    if (!EMAIL_RE.test(a.email.trim())) {
      setError("That address doesn't look right. Check it and try again.");
      return;
    }
    if (!a.role) {
      setError("Please pick your role.");
      return;
    }
    if (!a.addrName.trim() || !a.addrStreet.trim() || !a.addrCity.trim() || !a.addrCountry.trim() || !a.addrSize) {
      setError("Please fill in your delivery details so we can send your merch.");
      return;
    }
    setSending(true);
    setError("");
    try {
      const r = await fetch("/api/tab", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...a, company }),
      });
      const data = (await r.json().catch(() => ({}))) as { error?: string };
      if (!alive.current) return;
      if (!r.ok) {
        setSending(false);
        setError(data.error || "We couldn't save that just now. Please try again.");
        return;
      }
      sendEvent("generate_lead", { form_location: "tab_page" });
      setSending(false);
      setSent(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      if (!alive.current) return;
      setSending(false);
      setError("Network problem. Check your connection and try again.");
    }
  }

  if (sent) {
    return (
      <div className={styles.sent} role="status">
        <p className={styles.sentTitle}>You&apos;re in. Thank you, {a.firstName.trim()}!</p>
        <p className={styles.sentText}>
          We&apos;ll email {a.email.trim()} with your Technical Advisory Board invite and let you know when your merch
          ships. In the meantime, keep correcting your twin. Every correction counts.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className={styles.form}>
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>About you</h2>
        <div className={styles.row}>
          {field("firstName", "First name", { required: true, autoComplete: "given-name", max: MAX.name })}
          {field("lastName", "Last name", { required: true, autoComplete: "family-name", max: MAX.name })}
        </div>
        {field("email", "Email", { required: true, autoComplete: "email", type: "email", max: MAX.email, placeholder: "twin@gmail.com" })}
        <Hint>We&apos;ll use this to send your invite and early builds.</Hint>
        {radios("role", "What's your role?", ROLES, { required: true, otherKey: "roleOther" })}
        {radios("years", "How many years have you worked in your role?", YEARS)}
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>How you work</h2>
        {radios("codebase", "What kind of codebase do you mostly work on?", CODEBASES, { otherKey: "codebaseOther" })}
        {area("blockers", "What slows you down most at work right now?")}
        {radios("contextLoss", "How often do you have to re-explain context to AI tools?", CONTEXT_LOSS)}
        <fieldset className={styles.group}>
          <legend className={styles.legend}>Which AI tools do you use?</legend>
          <Hint>Choose all that apply.</Hint>
          <div className={styles.options}>
            {TOOLS.map((tool) => (
              <label key={tool} className={styles.option}>
                <input
                  type="checkbox"
                  name="tools"
                  value={tool}
                  checked={a.tools.includes(tool)}
                  onChange={() => toggleTool(tool)}
                />
                <span>{tool}</span>
              </label>
            ))}
          </div>
          {a.tools.includes(OTHER) ? (
            <Input
              aria-label="Other AI tools"
              className={styles.otherInput}
              placeholder="Which ones?"
              maxLength={MAX.other}
              value={a.toolsOther}
              onChange={(e) => set("toolsOther", e.target.value)}
            />
          ) : null}
        </fieldset>
        {area("toolGaps", "What do those tools still get wrong about how you work?")}
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Your twin</h2>
        {area(
          "useCase",
          "What's the first thing you'd teach your twin?",
          "For example: how you review code, how you write commit messages, how you debug.",
        )}
        {area("feedback", "Any feedback for us so far?", "On the install, the premiere, your first corrections. Anything helps.")}
        {radios("interview", "Would you be open to a 30-minute call with our team?", INTERVIEW)}
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Shipping your merch</h2>
        <Hint>We only use your address to send your early-supporter merch.</Hint>
        {field("addrName", "Full name for delivery", { required: true, autoComplete: "shipping name", max: MAX.name })}
        {field("addrStreet", "Street address", { required: true, autoComplete: "shipping street-address", max: MAX.street })}
        <div className={styles.row}>
          {field("addrCity", "City", { required: true, autoComplete: "shipping address-level2" })}
          {field("addrRegion", "State or region", { autoComplete: "shipping address-level1" })}
        </div>
        <div className={styles.row}>
          {field("addrPostal", "Postal code", { autoComplete: "shipping postal-code" })}
          {field("addrCountry", "Country", { required: true, autoComplete: "shipping country-name" })}
        </div>
        {radios("addrSize", "T-shirt size", SIZES, { required: true })}
      </section>

      <div aria-hidden="true" className={styles.honeypot}>
        <label htmlFor="tab-company">Company</label>
        <input
          id="tab-company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />
      </div>

      {error ? (
        <p className={styles.formError} role="alert">
          {error}
        </p>
      ) : null}
      <div className={styles.submitRow}>
        <Button type="submit" size="lg" disabled={sending}>
          {sending ? "Sending…" : "Join the board"}
        </Button>
        <p className={styles.reqNote}>
          <span className={styles.req}>*</span> Required
        </p>
      </div>
    </form>
  );
}
