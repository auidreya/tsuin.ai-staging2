import type { Metadata } from "next";
import { LegalDoc } from "@/components/legal/legal-doc";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "What the Tsuin app collects (voice recordings, transcripts, commit data), which AI vendors process it, where it is stored, and how to delete it.",
  path: "/privacy",
  socialTitle: "Privacy Policy",
});

export default function PrivacyPage() {
  return <LegalDoc slug="privacy" eyebrow="Legal" />;
}
