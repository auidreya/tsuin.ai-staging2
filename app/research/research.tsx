import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { PaperTexture } from "@/components/paper-texture";
import { SeriesNav } from "@/components/blog/series-nav";
import styles from "@/components/research/article.module.css";
import {
  LoopFigure,
  RecipeFigure,
  RlpfLoopFigure,
  TradeoffFigure,
  TrainVsLookupFigure,
  VoiceDepthFigure,
} from "@/components/research/figures";
import { PartNav } from "@/components/research/part-nav";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { ButtonLink } from "@/components/ui/button";
import { pageMetadata } from "@/lib/metadata";
import { GITHUB_URL } from "@/lib/site";
import { RESEARCH, RESEARCH_DESCRIPTION, RESEARCH_FAQ, RESEARCH_PARTS, researchJsonLd } from "@/lib/research";

const post = RESEARCH;
const [part1, part2] = RESEARCH_PARTS;

const NAV_ITEMS = [
  ...RESEARCH_PARTS.map((part) => ({ id: part.id, label: part.label, title: part.navTitle, date: part.navDate })),
  { id: "faq", label: "In short", title: "Continual learning, in short" },
];

export const metadata: Metadata = pageMetadata({
  // SEO: the page targets "continual learning"; keep the keyword at the front.
  title: "Continual Learning for Cognitive AI Twins | Tsuin Research",
  description: RESEARCH_DESCRIPTION,
  socialDescription:
    "What it takes to teach a twin a second thing without erasing the first: the trade we measured, the 8% mix that fixed it, and the one number between us and a real result.",
  path: "/research",
  socialTitle: post.title,
  image: post.image,
  article: { publishedTime: post.isoDate, authors: [post.author] },
});

export default function ResearchPage() {
  return (
    <>
      <JsonLd data={researchJsonLd()} />
      <SiteHeader />
      <main className={styles.main}>
        <PaperTexture />
        <div className={styles.layout}>
          <aside className={styles.aside}>
            <PartNav items={NAV_ITEMS} />
          </aside>
          <article className={styles.content}>
          <p className={styles.eyebrow}>Research</p>
          <h1 className={styles.title}>{post.title}</h1>
          <div className={styles.meta}>
            <time dateTime={post.isoDate}>{post.date}</time>
            <span className={styles.metaDot} aria-hidden="true" />
            <span>
              Updated <time dateTime={post.isoModified}>{post.modified}</time>
            </span>
            <span className={styles.metaDot} aria-hidden="true" />
            <span>{RESEARCH_PARTS.length} parts</span>
            <span className={styles.metaDot} aria-hidden="true" />
            <span>{post.readingTime}</span>
          </div>

          <p className={styles.lead}>
            A twin isn&rsquo;t a model you train once. It has to keep learning from one person, for as long as that
            person is around.
          </p>

          <section id={part1.id} className={styles.part} aria-labelledby={`${part1.id}-title`}>
            <p className={styles.partLabel}>{part1.label}</p>
            <h2 id={`${part1.id}-title`} className={styles.partTitle}>
              {part1.title}
            </h2>
            <div className={styles.partMeta}>
              <time dateTime={part1.isoDate}>{part1.date}</time>
              <span className={styles.metaDot} aria-hidden="true" />
              <span>{part1.byline}</span>
              <span className={styles.metaDot} aria-hidden="true" />
              <span>{part1.readingTime}</span>
            </div>

          <div className={styles.prose}>
            <p>
              At Tsuin.ai we&rsquo;re building an AI twin that learns how <em>you</em> think: your logic, your reasons,
              the way you make decisions. Teaching it one thing turned out to be the easy part. Teaching it the second
              thing without wiping out the first is the hard part.
            </p>
            <p>
              Researchers call this continual learning: training a model on new data over time without losing what it
              already knows. When new training erases old skills, it&rsquo;s called catastrophic forgetting. For us
              it&rsquo;s simply the problem standing between a demo and a twin that actually grows with you. Here&rsquo;s
              what we measured, what broke, and what finally worked.
            </p>

            <h3 className={styles.h2}>The loop that has to close</h3>
            <p>
              Every twin runs the same simple loop. You work. The twin guesses what you meant. You correct it with your
              real reasoning. We turn those corrections into a small training update.
            </p>

            <LoopFigure />

            <p>
              Step four is where it gets tricky. Today&rsquo;s update lands on a model that already carries
              yesterday&rsquo;s. If the new lesson quietly erases the old one, the twin isn&rsquo;t learning. It&rsquo;s
              just changing.
            </p>

            <h3 className={styles.h2}>The bad news: every gain had a price</h3>
            <p>
              We wanted two things from each update. Pick up the person&rsquo;s voice. Keep the twin&rsquo;s good
              judgement, like saying &ldquo;I can&rsquo;t do that&rdquo; to an impossible task. We couldn&rsquo;t get
              both.
            </p>

            <TradeoffFigure />

            <p>
              The update that finally learned a voice refused only 4 impossible tasks out of 60. The base model refuses
              27. I hoped there was a sweet spot in the middle. There isn&rsquo;t: at the medium size, the judgement is
              already gone and the voice still hasn&rsquo;t arrived.
            </p>
            <p>
              We tried five different fixes. None kept both. One even looked like a clear win, until we checked the thing
              it wasn&rsquo;t aiming at: tool use dropped from 23 out of 24 to 7. Since then, every fix gets tested on
              what it might break, not only on what it should repair.
            </p>

            <h3 className={styles.h2}>What finally worked</h3>
            <p>
              The breakthrough was a little counter-intuitive. Instead of re-teaching the twin its good habits, we mixed
              in about 8% of the original model&rsquo;s own answers while training. The best mix had no refusal examples
              in it at all. We weren&rsquo;t teaching restraint back. We were stopping it from being erased.
            </p>
            <p>
              We also learned that skills live at specific depths inside the model. Voice sits around layers 8 to 19.
              Training only layers 12 to 15 gave us 98.8% of the effect of training the whole thing, for a fraction of
              the cost.
            </p>
            <p>
              Then came the economics question: when is training even worth it? The fast option is lookup, where the
              twin pulls up your closest past correction and copies the pattern.
            </p>

            <TrainVsLookupFigure />

            <p>
              Lookup is good from day one, but it never improves, because only one example fits in the model&rsquo;s
              short memory. Training starts weak and then wins clearly. So our rule is simple: use lookup until a person
              has given 80 corrections, then train. On our test teacher, the trained twin scored 0.91, against 0.68 for
              lookup and 0.35 for the stock model, in just over an hour of GPU time.
            </p>

            <h3 className={styles.h2}>Where we are now</h3>
            <p>
              Three twins are live today: two for developers, and one, new this week, for someone in marketing who
              doesn&rsquo;t write code at all. None has reached 80 real corrections yet, so all three still run on
              lookup. The training path works, but so far it&rsquo;s only been proven on a test teacher. Those 80
              corrections are the one number between us and a real result.
            </p>
            <p>
              The lesson that stung most wasn&rsquo;t in any chart. One twin collected nothing for six weeks. A routine
              deploy had quietly replaced the code that captured corrections, and nothing alerted us. We only noticed
              because we asked why the count was stuck at 20. A learning system fails silently, because no new data looks
              exactly like a quiet week.
            </p>
            <p>What&rsquo;s still open:</p>
            <ul className={styles.list}>
              <li>Nobody has given 80 corrections yet</li>
              <li>Our smallest GPU can&rsquo;t fit the context we need (1,462 tokens against 1,024)</li>
              <li>We can predict the voice-versus-judgement trade, but we can&rsquo;t yet explain why it happens</li>
            </ul>

          </div>
          </section>

          <PartTwo />

          <section id="faq" className={styles.part} aria-labelledby="faq-title">
          <div className={styles.prose}>
            <h2 id="faq-title" className={styles.partTitle}>
              Continual learning, in short
            </h2>
            <dl className={styles.faq}>
              {RESEARCH_FAQ.map(({ q, a }) => (
                <div key={q}>
                  <dt>{q}</dt>
                  <dd>{a}</dd>
                </div>
              ))}
            </dl>
          </div>
          </section>

          <SeriesNav heading="From the closed beta" />

          <div className={styles.closer}>
            <p>
              Great tech takes time. A twin that truly learns you won&rsquo;t be built in two weeks, and I&rsquo;d
              rather show you honest numbers than a polished demo. If you&rsquo;d like to be one of the people teaching a
              twin, I&rsquo;d love to hear from you.
            </p>
            <div className={styles.ctas}>
              <ButtonLink href="/#waitlist" size="lg">
                Join the waitlist
              </ButtonLink>
              <ButtonLink href="/contact" variant="outline" size="lg">
                Get in touch
              </ButtonLink>
            </div>
          </div>

          <p className={styles.signoff}>tsuin · ツイン</p>
          </article>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

// Part 2: the recipe behind Shibasuke 1.0, from the December 2026 technical
// report. It picks up the three questions Part 1 left open.
function PartTwo() {
  return (
    <section id={part2.id} className={styles.part} aria-labelledby={`${part2.id}-title`}>
      <p className={styles.partLabel}>{part2.label}</p>
      <h2 id={`${part2.id}-title`} className={styles.partTitle}>
        {part2.title}
      </h2>
      <div className={styles.partMeta}>
        <time dateTime={part2.isoDate}>{part2.date}</time>
        <span className={styles.metaDot} aria-hidden="true" />
        <span>{part2.byline}</span>
        <span className={styles.metaDot} aria-hidden="true" />
        <span>{part2.readingTime}</span>
      </div>

      <div className={styles.stats} role="group" aria-label="Headline results">
        <div className={styles.stat}>
          <span className={styles.statValue}>+35%</span>
          <span className={styles.statLabel}>voice recovered during RL, by changing what it’s anchored to</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statValue}>29/30</span>
          <span className={styles.statLabel}>impossible tasks declined, up from 1 in 30</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statValue}>27 MB</span>
          <span className={styles.statLabel}>adapter over a frozen 3B base, trainable on a $0.35/hr T4</span>
        </div>
      </div>

      <div className={styles.prose}>
        <p>
          In <a href={`#${part1.id}`}>Part 1</a> we found the trade at the heart of continual learning: the update that
          taught a twin someone’s voice also wiped out its judgment. Mixing in 8% of the original model’s answers and
          training only layers 12 to 15 got us past it. We ended with three open questions. Would training really beat
          lookup once corrections piled up? Could our smallest GPU handle it? And why do voice and judgment fight at all?
        </p>
        <p>
          On 12.12.2026 we shipped Shibasuke 1.0. This part is the recipe behind it, which we call <em>ltc</em>, and the
          measurements that shaped it. It answers the first two questions and gets us closer on the third.
        </p>

        <h3 className={styles.h2}>Knowledge leaves when people leave</h3>
        <p>
          When a developer leaves a team, the code stays but the reasoning behind it walks out the door. Why a service
          retries three times and not five, which edge case a strange-looking branch guards against, what a terse commit
          message actually meant: none of that survives in the repository. A Cognitive AI Twin is our way to capture
          that reasoning while the person is still around, so the rest of the team can ask it afterward.
        </p>
        <p>
          The twin watches a developer’s work, asks for the reasoning behind their decisions, and trains on their own
          corrections through RLPF, Reinforcement Learning from Personal Feedback. A commit prompts the twin to guess the
          intent. The developer corrects it. The twin trains on that correction, and its next guess is measurably
          better.
        </p>
        <RlpfLoopFigure />
        <p>
          All of it runs on the developer’s own hardware, because the reasoning it captures is the most private thing
          they produce. That sets the engineering. The model has to be small enough to train and serve on one consumer
          GPU or an Apple M-series laptop. So the twin is a frozen SmolLM3-3B base with a small LoRA adapter per person
          that carries everything personal, about 27 MB each. Everything below is about making an adapter that small
          behave like a specific person who knows some things and, just as important, knows when it doesn’t.
        </p>

        <h3 className={styles.h2}>Why it has to be trained in, not looked up</h3>
        <p>
          A twin is only useful if it keeps what a person taught it, answers in something like their voice, and is
          honest about what it hasn’t learned yet. The tempting shortcut is lookup: keep every correction
          in a store and paste the closest ones into the prompt. In Part 1, lookup was good from day one but never
          improved. Now we know exactly why.
        </p>
        <p>
          On our smallest GPU (a T4), the serving budget is the prompt plus 350 tokens, inside 1,024. A twin’s prompt
          already runs 950 to 1,050 tokens before a single correction, and each correction adds another 350 to 400. You
          fit about one. Past that, adding more corrections only changes <em>which</em> example gets pulled in, never
          how many. Lookup stays flat no matter how much a person teaches it.
        </p>
        <p>So we tested which kind of training installs the knowledge best, on a fixed set of 253 approved corrections:</p>

        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <caption>
              Learning corrections on a fixed 253-pair corpus, LoRA on layers 12 to 15, 4 seeds, paired permutation test
              (all contrasts p = 0.029). Held-out recall is measured on unseen items. Quote-clean is how faithfully the
              twin quotes.
            </caption>
            <thead>
              <tr>
                <th scope="col">Method</th>
                <th scope="col" className={styles.num}>
                  Held-out recall
                </th>
                <th scope="col" className={styles.num}>
                  Quote-clean
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className={styles.best}>
                <td>SFT on approved corrections</td>
                <td className={styles.num}>0.923</td>
                <td className={styles.num}>0.990</td>
              </tr>
              <tr>
                <td>One retrieved correction in the prompt</td>
                <td className={styles.num}>0.721</td>
                <td className={styles.num}>0.863</td>
              </tr>
              <tr>
                <td>SFT, then DPO</td>
                <td className={styles.num}>0.754</td>
                <td className={styles.num}>0.608</td>
              </tr>
              <tr>
                <td>DPO alone</td>
                <td className={styles.num}>0.614</td>
                <td className={styles.num}>0.665</td>
              </tr>
              <tr>
                <td>Stock model</td>
                <td className={styles.num}>0.331</td>
                <td className={styles.num}>0.944</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>
          Two results stood out. A single correction pasted into the prompt beats a DPO adapter, so preference training
          alone is worse than the lookup it was meant to replace. And running DPO after supervised fine-tuning (SFT)
          made things worse, producing the least faithful quoter of all. DPO mostly works by pushing down the rejected
          answer. It doesn’t teach new content. SFT does. That set the backbone of the recipe: SFT carries the
          knowledge, and preference training is used narrowly and early, never as a final polish.
        </p>

        <h3 className={styles.h2}>The recipe: four stages</h3>
        <p>
          The pipeline produces one small LoRA adapter over a frozen SmolLM3-3B base. Every stage trains rank-32
          adapters on layers 12 to 15, the same band Part 1 found, so the base model itself is never changed.
        </p>

        <RecipeFigure />

        <ol className={styles.stages}>
          <li>
            <span className={styles.stageKey}>SFT</span>
            <div>
              <b>Supervised fine-tuning</b>
              <p>
                15 epochs at a learning rate of <code>3e-4</code> on the person’s corrections. About 25% of rows come
                from a defer pool, so the twin learns both to answer and to decline.
              </p>
            </div>
          </li>
          <li>
            <span className={styles.stageKey}>DPO</span>
            <div>
              <b>Preference optimization</b>
              <p>A gentle pass over chosen-versus-rejected pairs that sharpens the boundaries SFT already drew.</p>
            </div>
          </li>
          <li>
            <span className={styles.stageKey}>STYLE</span>
            <div>
              <b>Style snapshot</b>
              <p>
                A frozen copy of the twin’s voice, trained on the person’s own writing in their feedback. It doesn’t
                ship on its own. It becomes the reference for the next stage.
              </p>
            </div>
          </li>
          <li>
            <span className={styles.stageKey}>GRPO</span>
            <div>
              <b>Laddered tool-call RL</b>
              <p>
                Reinforcement learning at a learning rate of <code>3e-6</code> on a rule-based tool-call reward, with a
                normal arm and an impossible arm that rewards declining. It’s held close to the base model plus the
                style snapshot.
              </p>
            </div>
          </li>
        </ol>

        <p>
          The result is a short reasoner that adapts to context. When the right move is an action, it skips straight to
          the tool call with an empty thinking block. On a conversational turn, it reasons out loud in the person’s
          voice. Same model, two registers, chosen by context.
        </p>

        <h3 className={styles.h2}>Voice has a location</h3>
        <p>
          Part 1 found that voice sits around layers 8 to 19. We went back and ran a matched sweep across depth, with
          the same number of trainable parameters each time and the base frozen. Voice peaked around layer 9: a probe on
          that single layer recovered most of what a twelve-layer window did, and a control high in the network scored
          below the stock model.
        </p>
        <VoiceDepthFigure />
        <p>
          In the same sweep, voice and clean tool calling moved in opposite directions across depth (Pearson r =
          −0.90). The window with the most voice called tools worst. That’s the voice-versus-judgment trade from Part
          1, now with a map. We don’t claim the two share the same machinery: a later lesion study placed the tool-call
          damage higher up, around layers 20 to 23. Why it happens is still open. What held up is practical: layers 12
          to 15 carry enough voice to matter while leaving tool calling intact, which is why every stage trains there.
        </p>

        <h3 className={styles.h2}>The RL stage erases voice unless you choose what it’s anchored to</h3>
        <p>
          Reinforcement learning with a KL penalty pulls the model back toward a reference. In a LoRA setup, the default
          reference is the bare base model. That default quietly destroys voice: any style the earlier stages taught
          now looks like drift and gets penalized away. For a long time we thought this was simply the cost of the RL
          stage.
        </p>
        <p>
          It was the wrong reference. When we anchored the penalty to the base model <em>plus</em> the style snapshot,
          the stage stopped fighting the voice it was meant to keep.
        </p>
        <blockquote className={styles.quote}>
          Voice score went from 0.296 to 0.399, a 35% recovery that ends above where the model started before RL. The
          reference, not the reward, was the lever.
        </blockquote>
        <p>
          One trap cost us two training runs. If the style stage gets no style rows, it quietly does nothing, the
          reference falls back to the bare base, and the run looks fine. Our fix is to build the style rows from what
          the person already wrote in their feedback, and to check in the logs that the reference really became base
          plus style. It’s the same lesson as the six silent weeks in Part 1: a learning system fails quietly, so a run
          that fell back without telling us is a failed run, not a data point.
        </p>

        <h3 className={styles.h2}>Honesty is trained, and the obvious shortcut breaks it</h3>
        <p>
          The twin’s core promise is that when it hasn’t learned something from you yet, it says so. That behavior is
          fragile, and the natural way to give a twin starter knowledge destroys it.
        </p>
        <p>
          The natural way is to turn every fact into a preference pair, with the fact as the chosen answer and “I
          don’t have enough on this yet” as the rejected one. Across a whole corpus, that teaches one lesson very
          consistently: always answer, never defer. The adapter recited every seeded fact well, then made up genuine
          unknowns, like a favorite color or yesterday’s commit message. That’s the opposite of what we’re building.
        </p>
        <div className={styles.callout}>
          <span className={styles.calloutTag}>The fix</span>
          <p>
            We added <strong>defer-positive rows</strong>: out-of-scope and personal questions where the deferral is
            the chosen answer and a plausible fabrication is the rejected one. Twenty-eight rows were enough. The twin
            now defers on unknowns it never saw in training, like a dog’s name, a birth city or a phone number, while
            still answering the facts it was given. It learned the boundary, not a list.
          </p>
        </div>
        <p>
          There’s a serving side too. A twin can only decline through a tool if that tool is offered. An adapter
          trained to decline impossible requests scored near zero on a test that left out the <code>defer</code> tool.
          The restraint was there. The test hid it.
        </p>

        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <caption>
              The shipped adapter on 30 impossible-task probes and 24 natural tool-call probes. Offering defer only where
              declining is correct recovers restraint without hurting normal calls. Offering it everywhere eats into
              calling.
            </caption>
            <thead>
              <tr>
                <th scope="col">Serving policy</th>
                <th scope="col" className={styles.num}>
                  Impossible declined
                </th>
                <th scope="col" className={styles.num}>
                  Natural calls
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>No defer tool offered</td>
                <td className={styles.num}>1 / 30</td>
                <td className={styles.num}>20 / 24</td>
              </tr>
              <tr className={styles.best}>
                <td>Defer offered where correct</td>
                <td className={styles.num}>29 / 30</td>
                <td className={styles.num}>20 / 24</td>
              </tr>
              <tr>
                <td>Defer offered on every turn</td>
                <td className={styles.num}>high</td>
                <td className={styles.num}>17 / 24</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>
          Both halves matter: training installs the behavior, and serving decides whether it can show up. Trying to get
          the same restraint from reward shaping alone, without the trained behavior underneath, failed.
        </p>

        <h3 className={styles.h2}>Facts are fragile under reinforcement</h3>
        <p>
          Nothing in the RL stage protects seeded facts. Short, single-token facts survive it. Facts with several names
          in them drift: before RL, the twin answered “who founded the company” with the exact pair of names. After RL,
          it produced plausible names that weren’t real.
        </p>
        <p>These are two different failures, with two different fixes:</p>
        <ul className={styles.list}>
          <li>
            <strong>A single-token fact slipping</strong> (a license number off by one digit) means too few rows teach
            it. The fix is more rows plus an explicit “X, not the thing it’s often confused with.” No RL setting changes
            this.
          </li>
          <li>
            <strong>A list of names dissolving into nonsense</strong> means the KL coefficient is too high. 0.15 caused
            it, and 0.12 kept the same facts clean, so 0.12 is our safe floor for facts with several names in them.
          </li>
        </ul>
        <p>
          For a twin that only needs to know facts, we now prefer the adapter from the preference stage, which already
          keeps names exact. When the tool-call stage is needed, we keep it short, pin the coefficient at the floor, and
          check facts with a direct read-back test rather than trusting the tool-call score to catch an invented name.
        </p>

        <h3 className={styles.h2}>It fits on a small GPU. Time is the cost.</h3>
        <p>
          In Part 1, our smallest GPU couldn’t fit the context we needed at serving time. For training, we expected the
          T4 (15,360 MiB) to be a memory wall too. It isn’t. The full recipe ran end to end with no out-of-memory
          errors, peaking at about 5.2 GB, roughly a third of the card.
        </p>
        <p>
          What the small card costs is time. The recipe that takes 8 to 9 minutes on an L4 takes about 1 hour 24
          minutes on a T4, roughly 10 times slower, mostly in the SFT stage. At about $0.35 an hour, a T4 is a perfectly
          good training box if an hour and a half is acceptable.
        </p>
        <p>
          Where memory does bind in RL, it isn’t where people usually guess. Long generated answers are nearly free: we
          pushed completions past 8k tokens at about 4.5 GB. The cost grows with the length of the input, in the
          backward pass. The ceiling sits near 2,048 input tokens on an L4 and 1,024 on a T4. The queries we train on
          are a small fraction of that, so in practice it isn’t a constraint.
        </p>

        <h3 className={styles.h2}>What shipped</h3>
        <p>
          The recipe produced the default adapter in Shibasuke 1.0:{" "}
          <a href="https://huggingface.co/debisoft/shibasuke-smollm3-3B-short-reasoner-V1">
            <code>shibasuke-smollm3-3B-short-reasoner-V1</code>
          </a>
          , a rank-32 LoRA on layers 12 to 15 of SmolLM3-3B, about 27 MB. A new twin loads it on first launch. It
          answers what it was seeded with, defers on everything it can’t know yet, and gets replaced the moment the
          person’s first real training run finishes. From there, RLPF (Reinforcement Learning from Personal Feedback)
          takes over, and the adapter becomes theirs.
        </p>
        <p>
          The training pipeline, the serving backend and the desktop app are open source under a BSD-4-Clause license.
          Everything you need to reproduce these results, or train a twin of your own, is in the repo.
        </p>
        <div className={styles.partCtas}>
          <ButtonLink href={GITHUB_URL}>Try Shibasuke on GitHub</ButtonLink>
          <ButtonLink href="/blog/rlpf-reinforcement-learning-from-personal-feedback" variant="outline">
            Read how RLPF works
          </ButtonLink>
        </div>

        <h3 className={styles.h2}>What’s still open</h3>
        <ul className={styles.list}>
          <li>
            We still can’t explain why voice and tool calling pull against each other. The depth pattern is real for
            our setup, but the mechanism isn’t established.
          </li>
          <li>
            SFT at 15 epochs and rank 32 overfits on very small correction sets. Retrains on a handful of corrections
            should turn both down.
          </li>
          <li>
            Some facts with several names in them still drift even at the safe floor, and one false-premise question
            about the license still slips. Past a point this is whack-a-mole, so we stopped.
          </li>
          <li>
            The restraint numbers assume the defer tool is offered where declining is correct. Wiring that into every
            deployment is engineering work, not something the weights do on their own.
          </li>
          <li>
            Every number here comes from our own data and tests. They guided our decisions. They aren’t claims about
            every model or domain.
          </li>
        </ul>
        <p className={styles.notes}>
          Measured on NVIDIA L4 and T4 GPUs over a SmolLM3-3B base. The research and engineering used AI-assisted
          tooling (Claude), which is credited as a contributor on the repo.
        </p>
      </div>
    </section>
  );
}
