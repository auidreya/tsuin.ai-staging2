import { JsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/metadata";
import { ORGANIZATION } from "@/lib/organization";
import { HumanView } from "./_components/human-view";
import { ThemeSwitch } from "./_components/theme-switch";
import { TwinView } from "./_components/twin-view";

export const metadata = pageMetadata({
  // SEO: keep title 50–60 chars and description 120–160 chars.
  title: "Tsuin | Cognitive AI Twin",
  description:
    "Tsuin is a continual learning startup building personal AGI: a Cognitive AI Twin that keeps learning from your corrections without forgetting.",
  path: "/",
  socialDescription:
    "Tsuin.ai | Cognitive AI Twin is a personal AGI that continuously learns from your thinking. You can't be replaced by something you own.",
});

// Design-tool prop from the legacy template (default true).
const ANIMATE_DEMO = true;

const SITE_GRAPH = {
  "@context": "https://schema.org",
  "@graph": [
    ORGANIZATION,
    {
      "@type": "WebSite",
      "@id": "https://www.tsuin.ai/#website",
      url: "https://www.tsuin.ai/",
      name: "tsuin",
      alternateName: ["tsuin.ai"],
      publisher: { "@id": "https://www.tsuin.ai/#organization" },
      inLanguage: "en",
    },
    {
      "@type": "DefinedTerm",
      "@id": "https://www.tsuin.ai/#cognitive-ai-twin",
      name: "Cognitive AI Twin",
      alternateName: ["AI twin", "personal digital clone", "personal AGI"],
      description:
        "A Cognitive AI Twin is a personal AGI that captures an individual's reasoning and continuously learns from their own corrections, rather than a shared model trained on everyone. It runs locally, stores its reasoning where its owner can read it, and is owned outright rather than rented.",
      inDefinedTermSet: {
        "@type": "DefinedTermSet",
        name: "tsuin glossary",
        url: "https://www.tsuin.ai/manifesto",
      },
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://www.tsuin.ai/#shibasuke",
      name: "Shibasuke 1.0",
      alternateName: "tsuin Cognitive AI Twin",
      applicationCategory: "DeveloperApplication",
      applicationSubCategory: "Cognitive AI Twin",
      operatingSystem: "macOS, Linux",
      author: { "@id": "https://www.tsuin.ai/#organization" },
      publisher: { "@id": "https://www.tsuin.ai/#organization" },
      about: { "@id": "https://www.tsuin.ai/#cognitive-ai-twin" },
      featureList: [
        "RLPF — Reinforcement Learning from Personal Feedback",
        "Runs locally, no LLM API required",
        "Reasoning stored in your own repository",
        "Can drive Claude Code or other AI tools on request",
      ],
      offers: {
        "@type": "Offer",
        name: "Solo plan — open source",
        price: "0",
        priceCurrency: "USD",
        availability: "https://schema.org/PreOrder",
        url: "https://www.tsuin.ai/pricing",
      },
    },
  ],
};

const VIDEO = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  "@id": "https://www.tsuin.ai/#video-v9wmzJYCrhc",
  name: "Personal AGI that aligns with you",
  description:
    "The 12.12 launch of Shibasuke 1.0, the first open source Cognitive AI Twin from Tsuin.ai. It learns how you reason from your own corrections with Reinforcement Learning from Personal Feedback (RLPF), and runs on your own machine with SmolLM3 3B or Mistral 7B.",
  thumbnailUrl: ["https://i.ytimg.com/vi/v9wmzJYCrhc/maxresdefault.jpg"],
  uploadDate: "2026-12-12T04:15:06-08:00",
  duration: "PT6M59S",
  embedUrl: "https://www.youtube-nocookie.com/embed/v9wmzJYCrhc",
  contentUrl: "https://www.youtube.com/watch?v=v9wmzJYCrhc",
  publisher: {
    "@id": "https://www.tsuin.ai/#organization",
  },
  isPartOf: {
    "@id": "https://www.tsuin.ai/#website",
  },
};

export default function Page() {
  return (
    <>
      <JsonLd data={SITE_GRAPH} />
      <JsonLd data={VIDEO} />
      <ThemeSwitch human={<HumanView animateDemo={ANIMATE_DEMO} />} twin={<TwinView />} />
    </>
  );
}
