import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { PaperTexture } from "@/components/paper-texture";
import styles from "@/components/blog/article.module.css";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { ButtonLink } from "@/components/ui/button";
import { blogPostingJsonLd, getBlogPost } from "@/lib/blog";
import { pageMetadata } from "@/lib/metadata";
import { GITHUB_URL, SITE_URL } from "@/lib/site";

const post = getBlogPost("rlpf-reinforcement-learning-from-personal-feedback")!;
const PATH = `/blog/${post.slug}`;

const DESCRIPTION =
  "Tsuin.ai is a continual learning research company. RLPF, created by Chief AI Officer David Fu, is how our Cognitive AI Twin learns from one person.";

const DISCORD = "https://discord.gg/EjE4fdwwpP";

export const metadata: Metadata = pageMetadata({
  title: "RLPF: Continual Learning for Your Cognitive AI Twin | Tsuin",
  description: DESCRIPTION,
  socialDescription:
    "Reinforcement Learning from Personal Feedback: how a Cognitive AI Twin keeps learning from one person, without forgetting.",
  path: PATH,
  socialTitle: post.title,
  image: post.image,
  article: { publishedTime: post.isoDate, authors: [post.author] },
});

// The shared BlogPosting graph, plus what this post is about (RLPF), who
// created it, and what Tsuin.ai is, so search engines can connect the three.
const base = blogPostingJsonLd(post, DESCRIPTION);
const [posting, breadcrumb] = base["@graph"];
const jsonLd = {
  ...base,
  "@graph": [
    {
      ...posting,
      keywords:
        "continual learning, Cognitive AI Twin, RLPF, Reinforcement Learning from Personal Feedback, catastrophic forgetting, personal AGI",
      publisher: {
        "@type": "Organization",
        name: "Tsuin.ai",
        legalName: "Tsuin AI Sdn Bhd",
        url: SITE_URL,
        description: "A continual learning research company developing the Cognitive AI Twin.",
      },
      about: {
        "@type": "Thing",
        name: "Reinforcement Learning from Personal Feedback (RLPF)",
        description:
          "A training algorithm created by David Fu, Chief AI Officer of Tsuin.ai, that fine-tunes a Cognitive AI Twin on one person's corrections.",
      },
      mentions: [
        {
          "@type": "Person",
          name: "David Fu",
          jobTitle: "Chief AI Officer",
          worksFor: { "@type": "Organization", name: "Tsuin.ai", url: SITE_URL },
        },
      ],
    },
    breadcrumb,
  ],
};

export default function BlogArticlePage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <SiteHeader />
      <main className={styles.main}>
        <PaperTexture />
        <article className={styles.inner}>
          <Link href="/blog" className={styles.back}>
            ← All posts
          </Link>
          <p className={styles.eyebrow}>Research</p>
          <h1 className={styles.title}>{post.title}</h1>
          <div className={styles.meta}>
            <span className={styles.metaAuthor}>By {post.author}</span>
            <span className={styles.metaDot} aria-hidden="true" />
            <span>{post.authorRole}</span>
            <span className={styles.metaDot} aria-hidden="true" />
            <time dateTime={post.isoDate}>{post.date}</time>
            <span className={styles.metaDot} aria-hidden="true" />
            <span>{post.readingTime}</span>
          </div>

          <p className={styles.lead}>A few years ago, when I was a PM, one of our senior developers left.</p>

          <div className={styles.prose}>
            <p>
              The project didn&rsquo;t break straight away. It broke slowly, every time someone asked &ldquo;why did we
              build it this way?&rdquo; and nobody knew. The code stayed. The reasoning walked out the door with him.
            </p>
            <p>
              Today I have the opposite problem. I&rsquo;ve given AI two years of my documents, and it still
              doesn&rsquo;t think like me. Every plan it writes, I correct. The next day, I correct the same thing
              again.
            </p>
            <p>
              That&rsquo;s why we started Tsuin.ai. We&rsquo;re a continual learning research company, and we&rsquo;re
              building a Cognitive AI Twin, an AI that learns how you think. So, how do you get an AI to actually learn
              you? That&rsquo;s what RLPF is for.
            </p>

            <h2 className={styles.h2}>Why big models don&rsquo;t learn you</h2>
            <ul className={styles.list}>
              <li>
                Claude and ChatGPT are trained on the world&rsquo;s data, so they&rsquo;re great at the internet&rsquo;s
                average answer.
              </li>
              <li>
                If you&rsquo;ve done your work your own way for 10 or 20 years, you&rsquo;re one data point among
                billions.
              </li>
              <li>
                Your corrections don&rsquo;t change the model you&rsquo;re using. They end up training someone
                else&rsquo;s next model.
              </li>
            </ul>

            <h2 className={styles.h2}>What RLPF is</h2>
            <p>
              Underpinning this is an approach Tsuin.ai calls Reinforcement Learning from Personal Feedback (RLPF).
              Most large AI models are refined through reinforcement learning from human feedback (RLHF), where the
              preferences of many reviewers are blended into one shared idea of a &ldquo;good&rdquo; answer. That is
              part of why generic AI tends to reflect the internet&rsquo;s average. RLPF narrows that loop to a single
              person. When a user accepts, edits or rejects what their twin produces, that response becomes a learning
              signal for their own model. Over time, the twin adapts to that person&rsquo;s judgment rather than to
              the crowd&rsquo;s. Combined with continual learning, this means the twin keeps getting more personal the
              longer it is used.
            </p>
            <p>RLPF was created by David Fu, our Chief AI Officer, and it&rsquo;s the loop inside every Tsuin twin.</p>
            <ol className={styles.steps}>
              <li>Your twin drafts something the way it thinks you would.</li>
              <li>You correct it and say why.</li>
              <li>Your correction and your reason become training data.</li>
              <li>Your twin trains them into its own model.</li>
            </ol>
            <p>
              And when it hasn&rsquo;t learned something from you yet, it tells you:{" "}
              <span className={styles.twinSays}>I don&rsquo;t have enough from you on this yet.</span> Honestly,
              that&rsquo;s my favorite part. The gap becomes the next thing you teach it.
            </p>

            <h2 className={styles.h2}>The hard part: learning without forgetting</h2>
            <p>
              Teaching a model one thing is easy. Teaching it a second thing without wiping out the first? That&rsquo;s
              where it gets hard. Researchers call this continual learning. When it fails, it&rsquo;s called
              catastrophic forgetting.
            </p>
            <p>David hit this straight away.</p>
            <ul className={styles.list}>
              <li>
                When we trained a twin to pick up a person&rsquo;s voice, it lost its judgment. It went from refusing 27
                out of 60 impossible tasks to refusing only 4.
              </li>
              <li>
                We tried five fixes, and none kept both. One looked like a clear win until tool use dropped from 23 out
                of 24 to 7.
              </li>
            </ul>
            <p>So what worked? Something a bit counterintuitive.</p>
            <ul className={styles.list}>
              <li>
                We mixed about 8% of the original model&rsquo;s own answers into every update. We weren&rsquo;t
                teaching it good habits again, we were just stopping them from being erased.
              </li>
              <li>
                We found that skills live at specific depths in the model. Training only layers 12 to 15 gave 98.8% of
                the effect of training the whole thing, for a fraction of the cost.
              </li>
            </ul>

            <h2 className={styles.h2}>Why not just use memory files, RAG or a bigger context window?</h2>
            <p>People ask me this a lot. Here&rsquo;s how I think about it.</p>
            <ul className={styles.list}>
              <li>Memory files are basically docs. The AI reads them, but nothing changes inside the model.</li>
              <li>
                RAG pulls your documents into the prompt every time. It adds facts, but it doesn&rsquo;t change how the
                model thinks.
              </li>
              <li>
                A bigger context window doesn&rsquo;t fix it either. The more you stuff in, the worse the model gets at
                using it. That&rsquo;s context rot.
              </li>
            </ul>
            <p>So does a twin really need to change its own model? We tested it.</p>
            <ul className={styles.list}>
              <li>Looking up your closest past correction works from day one, but it never gets better.</li>
              <li>
                Training starts weaker, then wins clearly. On our test teacher, the trained twin scored 0.91, against
                0.68 for lookup and 0.35 for the stock model.
              </li>
            </ul>
            <p>
              So your twin does both. It uses lookup until you&rsquo;ve given it about 80 corrections, then starts
              training them into its own model.
            </p>

            <h2 className={styles.h2}>Being honest about where we are</h2>
            <ul className={styles.list}>
              <li>Training works, but so far it&rsquo;s only been proven on a test teacher.</li>
              <li>
                Three twins are live today. None has reached 80 real corrections yet, so they all still run on lookup.
              </li>
              <li>
                We learned the hard way that a learning system fails silently. One twin collected nothing for six
                weeks, because a routine deploy replaced the code that captured corrections. No new data looks exactly
                like a quiet week.
              </li>
            </ul>
            <p>
              Lesson learned. Now every fix gets checked against what it might break, not only what it&rsquo;s meant
              to repair.
            </p>

            <h2 className={styles.h2}>What launches on 12.12</h2>
            <p>
              On Saturday, December 12, at 12.12 PM GMT, we&rsquo;re open-sourcing Shibasuke 1.0, our Cognitive AI
              Twin.
            </p>
            <ul className={styles.list}>
              <li>It isn&rsquo;t a model. It runs on any 3B or 7B model you host yourself, on macOS or Linux.</li>
              <li>
                Your corrections and your model stay on your machine. We don&rsquo;t hold your data, and we don&rsquo;t
                own your model. You do.
              </li>
              <li>
                It comes with the Software Engineer Skill. If you&rsquo;re a developer, it captures the reasoning behind
                the bug you fixed at 3am, and tells you the trade-offs months later.
              </li>
              <li>
                You&rsquo;ll need Linux with a 16GB NVIDIA GPU, or an M4 Mac or newer with 48GB of memory. No machine
                like that? Our Pro plan runs your twin in the cloud. <Link href="/pricing">See pricing</Link>.
              </li>
            </ul>

            <h2 className={styles.h2}>Next: a twin that acts like you</h2>
            <p>Version 1 thinks like you. The next version, coming next year, acts like you.</p>
            <p>
              Your twin will draft the plan the way you would, then prompt Claude, OpenAI or another AI tool to carry
              it out. We call it meta-prompting. A 3B model can&rsquo;t compete with a trillion-parameter model, and it
              doesn&rsquo;t need to. Your twin brings your thinking, and the big models bring the horsepower.
            </p>
            <p>
              But it can only do that with what it already knows about you. That&rsquo;s why it pays to start teaching
              it early.
            </p>

            <h2 className={styles.h2}>Why it matters</h2>
            <p>
              AI will take over generic work. A twin trained on your reasoning does the opposite. It scales the part of
              you that isn&rsquo;t generic.
            </p>
            <p>
              <strong>You can&rsquo;t be replaced by something you own.</strong>
            </p>
          </div>

          <div className={styles.closer}>
            <p>
              Want the charts? Read the full write-up on our <Link href="/research">research page</Link>, or come talk
              to us on{" "}
              <a href={DISCORD} target="_blank" rel="noopener noreferrer">
                Discord
              </a>
              .
            </p>
            <div className={styles.ctas}>
              <ButtonLink href={GITHUB_URL} size="lg">
                Star Shibasuke on GitHub
              </ButtonLink>
              <ButtonLink href="/research" variant="outline" size="lg">
                Read the research
              </ButtonLink>
            </div>
          </div>

          <p className={styles.signoff}>tsuin · ツイン</p>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
