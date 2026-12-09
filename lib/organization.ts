import { SITE_URL, SOCIAL_LINKS } from "./site";

// The one-paragraph answer to "what is Tsuin?". Search engines and AI answers
// (Google AI Overviews, ChatGPT, Perplexity) quote a company the way it
// describes itself, so the homepage, About page, structured data and
// /llms.txt all use these same words. Keep every fact here verifiable.
export const COMPANY_SUMMARY =
  "Tsuin is a continual learning startup building personal AGI. Its Cognitive AI Twin keeps learning from one person's corrections, updating its own weights without forgetting what it already knows.";

// Facts for the About page "at a glance" list. Plain text so they read well
// when quoted out of context.
export const COMPANY_FACTS: { label: string; value: string; href?: string }[] = [
  { label: "What we are", value: "A continual learning AI startup building personal AGI" },
  {
    label: "What we build",
    value:
      "The Cognitive AI Twin: one model per person that keeps learning from that person's corrections (RLPF, Reinforcement Learning from Personal Feedback)",
  },
  {
    label: "How it keeps learning",
    value:
      "Small training updates to the twin's own weights, with about 8% replay of the base model's answers so new lessons don't erase old ones (catastrophic forgetting)",
    href: "/research",
  },
  { label: "Founded", value: "2025, Kuala Lumpur, Malaysia" },
  { label: "Founders", value: "Audrey Aui Yong (CEO) and David Fu (Chief AI Officer)" },
  { label: "Stage", value: "Closed beta. The Solo plan is open source and runs on your own machine." },
  {
    label: "Programmes",
    value: "Sunway iLabs and Cradle Deep Tech Ventures Lab (one of 20 startups chosen from 69)",
    href: "/blog/sunway-ilabs-cradle-deep-tech-ventures-lab",
  },
];

export const ORGANIZATION = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "Tsuin AI",
  legalName: "Tsuin AI Sdn Bhd",
  alternateName: ["tsuin", "tsuin.ai", "ツイン"],
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/assets/icon-512.png`,
  slogan: "Train your twin.",
  description: COMPANY_SUMMARY,
  foundingDate: "2025",
  foundingLocation: { "@type": "Place", name: "Kuala Lumpur, Malaysia" },
  address: { "@type": "PostalAddress", addressLocality: "Kuala Lumpur", addressCountry: "MY" },
  founder: [
    { "@type": "Person", name: "Audrey Aui Yong", jobTitle: "CEO & Co-founder" },
    { "@type": "Person", name: "David Fu", jobTitle: "Chief AI Officer & Co-founder" },
  ],
  keywords: "continual learning, continual learning startup, personal AGI, AI twin, catastrophic forgetting",
  knowsAbout: [
    "Continual learning",
    "Catastrophic forgetting",
    "Personal AGI",
    "Cognitive AI Twin",
    "Reinforcement Learning from Personal Feedback",
  ],
  sameAs: SOCIAL_LINKS.map((l) => l.href),
};
