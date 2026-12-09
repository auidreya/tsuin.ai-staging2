import { SITE_URL } from "./site";

// The research note. It lives on /research itself as one page; new findings go
// in as dated updates on that page rather than as separate posts.
export const RESEARCH = {
  title: "Continual Learning for Cognitive AI Twins",
  date: "Oct 21, 2026",
  isoDate: "2026-10-21", // for <time>
  isoModified: "2026-12-09", // last content change, for dateModified and sitemap lastModified
  author: "David Fu",
  authorRole: "Chief AI Officer & Co-founder",
  readingTime: "6 min read",
  image: {
    url: "/research/og/teaching-a-twin.png",
    alt: "As training strength rises, the twin's refusals of impossible tasks fall from 27 to 4 out of 60 while voice match climbs",
  },
};

export const RESEARCH_DESCRIPTION =
  "Continual learning for AI twins: how we teach a model to learn from one person without catastrophic forgetting, using an 8% replay mix.";

// Short answers to the questions people search for. Rendered on the page and
// repeated as FAQPage structured data, so the two always match.
export const RESEARCH_FAQ: { q: string; a: string }[] = [
  {
    q: "What is continual learning?",
    a: "Continual learning is training a model on new data over time without losing what it already learned. An AI twin needs it because it keeps learning from one person, one correction at a time, for as long as that person uses it.",
  },
  {
    q: "What is catastrophic forgetting?",
    a: "Catastrophic forgetting is when training a model on something new erases what it learned before. In our tests, the update that taught a twin a person's voice also cut its refusals of impossible tasks from 27 out of 60 to 4.",
  },
  {
    q: "How does Tsuin reduce catastrophic forgetting?",
    a: "We mix about 8% of the original model's own answers into each training update. This replay stops good habits from being erased without re-teaching them, and training only layers 12 to 15 kept 98.8% of the effect at a fraction of the cost.",
  },
  {
    q: "When is fine-tuning better than retrieval for a personal AI?",
    a: "Lookup (retrieving the closest past correction) is good from day one but never improves. Training starts weaker and then wins clearly. Our rule is to use lookup until a person has given 80 corrections, then train.",
  },
];

// TechArticle, FAQ and breadcrumb, as one JSON-LD graph.
export function researchJsonLd() {
  const url = `${SITE_URL}/research`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        headline: RESEARCH.title,
        description: RESEARCH_DESCRIPTION,
        image: `${SITE_URL}${RESEARCH.image.url}`,
        datePublished: RESEARCH.isoDate,
        dateModified: RESEARCH.isoModified,
        keywords: [
          "continual learning",
          "catastrophic forgetting",
          "AI twin",
          "personal AGI",
          "replay",
          "fine-tuning large language models",
        ],
        about: [
          { "@type": "Thing", name: "Continual learning" },
          {
            "@type": "Thing",
            name: "Catastrophic forgetting",
            sameAs: "https://en.wikipedia.org/wiki/Catastrophic_interference",
          },
          { "@type": "Thing", name: "Fine-tuning large language models" },
        ],
        author: {
          "@type": "Person",
          name: RESEARCH.author,
          jobTitle: "Chief AI Officer & Co-founder",
          url: `${SITE_URL}/about`,
        },
        publisher: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "Tsuin AI Sdn Bhd", url: SITE_URL },
        mainEntityOfPage: url,
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: RESEARCH_FAQ.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Research", item: url },
        ],
      },
    ],
  };
}
