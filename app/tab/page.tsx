import type { Metadata } from "next";
import { PaperTexture } from "@/components/paper-texture";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { pageMetadata } from "@/lib/metadata";
import { TabForm } from "./tab-form";
import styles from "./page.module.css";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Join the Technical Advisory Board | tsuin",
    description:
      "The first 100 Shibasuke users get a seat on the Tsuin Technical Advisory Board, plus early-supporter merch.",
    path: "/tab",
    socialTitle: "Join the Shibasuke Technical Advisory Board",
  }),
  // A form for people we send here, not a page to rank.
  robots: { index: false, follow: true },
};

export default function TabPage() {
  return (
    <>
      <SiteHeader />
      <main className={styles.main}>
        <PaperTexture />
        <div className={styles.inner}>
          <p className={styles.eyebrow}>Technical Advisory Board</p>
          <h1 className={styles.title}>Join the Shibasuke Technical Advisory Board</h1>
          <p className={styles.lead}>
            Thank you for being one of our first users! The first 100 users get a seat on our Technical Advisory
            Board, plus early-supporter merch while stock lasts.
          </p>
          <p className={styles.lead}>
            As a member, you&apos;ll help shape what your twin learns next: early builds, a say in what we fix first,
            and a direct line to our team. It takes about 5 minutes.
          </p>
          <TabForm />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
