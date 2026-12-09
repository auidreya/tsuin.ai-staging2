import { BLOG_POSTS } from "@/lib/blog";
import { COMPANY_FACTS, COMPANY_SUMMARY } from "@/lib/organization";
import { RESEARCH, RESEARCH_DESCRIPTION } from "@/lib/research";
import { SITE_URL } from "@/lib/site";

// /llms.txt: a plain-text guide to the site for AI assistants and answer
// engines (llmstxt.org). Built from the same data as the pages, so it never
// drifts from them. Prerendered at build time.
export const dynamic = "force-static";

export function GET() {
  const facts = COMPANY_FACTS.map((f) => `- ${f.label}: ${f.value}`).join("\n");
  const posts = BLOG_POSTS.map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.dek}`).join("\n");

  const body = `# Tsuin

> ${COMPANY_SUMMARY}

## At a glance

${facts}

## Key pages

- [Home](${SITE_URL}/): The Cognitive AI Twin, a personal AGI that keeps learning from your corrections
- [Research: ${RESEARCH.title}](${SITE_URL}/research): ${RESEARCH_DESCRIPTION}
- [About](${SITE_URL}/about): The company and founding team
- [Manifesto](${SITE_URL}/manifesto): Why AGI should be personal, and the road from continual learning to recursive self-improvement
- [Pricing](${SITE_URL}/pricing): Solo (open source, runs on your machine), Pro and Pro Max

## Blog

${posts}
`;

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
