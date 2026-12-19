import type { Metadata } from "next";
import Link from "next/link";
import { Newsreader } from "next/font/google";
import OrdreFaq from "./OrdreFaq";

const newsreader = Newsreader({ subsets: ["latin"], weight: ["600"], display: "swap" });

const DUSK =
  "radial-gradient(circle at 0 100%,rgba(255,214,150,.85) 0,rgba(255,194,122,.45) 22vmax,rgba(255,194,122,0) 42vmax),radial-gradient(circle at 100% 0,rgba(236,239,247,.7) 0,rgba(214,220,236,.32) 18vmax,rgba(214,220,236,0) 36vmax),linear-gradient(to top right,#F7A866 0%,#D97268 30%,#5A4482 60%,#1B2A4E 100%)";
const SKY = "linear-gradient(to top right,#F8D9C4 0%,#F0D3D6 40%,#DCD5EE 100%)";
const SYS = "-apple-system, system-ui, 'Segoe UI', sans-serif";

const APP_URL = "https://ordre.creategoodnow.com";
const PAGE_URL = "https://creategoodnow.com/ordre";

export const metadata: Metadata = {
  title: "Ordre: A Calm Daily Planner for Your Roles, Rhythms and Goals | Create Good",
  description:
    "Ordre is a daily planner from Create Good. See the one next thing, keep the rhythms that matter, and move your goals a step at a time across every role you live. Works on your phone, no app store.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Ordre: a calm daily planner for your roles, rhythms and goals",
    description:
      "See the one next thing, keep the rhythms that matter, and move your goals a step at a time. From Create Good.",
    url: PAGE_URL,
    images: [{ url: "/ordre/ordre-share.png", width: 1200, height: 630, alt: "Ordre, a calm daily planner from Create Good" }],
  },
  twitter: { card: "summary_large_image", images: ["/ordre/ordre-share.png"] },
};

const views = [
  {
    src: "/ordre/ordre-days.webp",
    alt: "Ordre's Days tab showing the current task with a focus timer, the next rhythm, and what comes after",
    label: "Days",
    title: "One next thing.",
    body: "Your day opens on what is now and what is next, not a wall of to-dos. Start a focus timer on it with one tap.",
  },
  {
    src: "/ordre/ordre-timeline.webp",
    alt: "Ordre's day timeline: the hours of the day down the left side with timed tasks marked on it, and untimed tasks in a list beside it",
    label: "Days, as a timeline",
    title: "The whole day, hour by hour.",
    body: "Prefer to see time? Switch Days to a timeline. Drag anything onto the hours and it holds its place; whatever has no time waits beside it.",
  },
  {
    src: "/ordre/ordre-life.webp",
    alt: "Ordre's Life tab showing life roles such as Disciple, Healthy, Entrepreneur and Family",
    label: "Life",
    title: "Every role in view.",
    body: "Disciple, spouse, parent, maker, friend. See which parts of your life moved this week and which could use a moment.",
  },
  {
    src: "/ordre/ordre-week.webp",
    alt: "Ordre's Week tab showing what was finished on each day of the week",
    label: "Week",
    title: "A week you can read.",
    body: "A quiet review of what you finished each day, so you can see the climb over time.",
  },
];

const notes = [
  {
    title: "Rhythms, not streaks",
    body: "Daily and weekly rhythms like Scripture, prayer, training and rest sit beside your tasks. Miss one and nothing breaks; there is no scoreboard and no guilt.",
  },
  {
    title: "Goals, a step at a time",
    body: "Break a goal into steps and Ordre brings the next step into your day, so long work keeps moving.",
  },
  {
    title: "Yours, and private",
    body: "No ads. Your days are never sold or used for advertising.",
  },
];

const faqs = [
  {
    q: "Is it in the App Store or Google Play?",
    a: "No. Ordre runs on the web and lives on your Home Screen like any other app. Open it in Safari on iPhone and choose Share, then Add to Home Screen. On Android, open it in Chrome and choose Add to Home screen.",
  },
  {
    q: "Do I need an account?",
    a: "You sign in so your days are saved and follow you from one device to the next.",
  },
  {
    q: "Who is it for?",
    a: "People who carry several roles and want to be faithful in each of them without living in their phone. It was built for Christ-centered creatives, and it works for anyone who wants a calmer way to plan.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: "Ordre",
      url: APP_URL,
      applicationCategory: "ProductivityApplication",
      operatingSystem: "Web, iOS, Android",
      description:
        "A calm daily planner for your roles, rhythms and goals. See the one next thing, keep the rhythms that matter, and move goals a step at a time.",
      publisher: { "@type": "Organization", name: "Create Good", url: "https://creategoodnow.com" },
      image: "https://creategoodnow.com/ordre/ordre-share.png",
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function OrdrePage() {
  const serif = newsreader.className;
  const eyebrow = "text-[12px] font-semibold tracking-[.14em] uppercase text-[#6E6880]";
  const button =
    "block w-full max-w-[300px] mx-auto rounded-[14px] bg-white py-[14px] text-[17px] font-semibold text-[#1B2A4E] hover:bg-white/90 transition-colors";
  return (
    <div className="min-h-screen flex flex-col text-[#2B2A52]" style={{ background: "#F3E6E4", fontFamily: SYS }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* The front door: Dusk, like the icon and the sign-in screen */}
      <header className="text-white" style={{ background: DUSK }}>
        <div className="max-w-5xl mx-auto px-6 py-5 flex items-center justify-between text-[14px]">
          <Link href="/tools" className="font-semibold text-white/90 hover:text-white transition-colors">
            Create Good
          </Link>
          <a href={APP_URL} className="text-white/85 hover:text-white transition-colors">
            Open Ordre
          </a>
        </div>
        <div className="max-w-xl mx-auto px-6 pt-16 pb-24 sm:pt-24 sm:pb-32 text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/ordre/ordre-wordmark.svg"
            alt="Ordre"
            width={240}
            height={68}
            className="mx-auto mb-3 w-[200px] sm:w-[240px] h-auto"
            style={{ filter: "drop-shadow(0 2px 4px rgba(6,11,24,.45))" }}
          />
          <p className="text-[17px] text-white/90">Your days, in order.</p>
          <h1 className={`${serif} text-[30px] sm:text-[40px] leading-[1.15] mt-12 mb-10 text-balance`}>
            A calm daily planner for your roles, rhythms and goals
          </h1>
          <a href={APP_URL} className={button} style={{ boxShadow: "0 6px 18px rgba(27,42,78,.25)" }}>
            Open Ordre
          </a>
          <p className="mt-5 text-[13px] text-white/75">Works on iPhone and Android. No app store.</p>
        </div>
      </header>

      <main className="flex-1 w-full" style={{ background: SKY }}>
        <div className="max-w-5xl mx-auto px-6">
          <p className={`${serif} text-[24px] sm:text-[32px] leading-[1.3] text-center max-w-2xl mx-auto py-20 sm:py-28 text-balance`}>
            Ordre puts your day in order: the one next thing, the rhythms that keep you, and your goals a step at a
            time, across every role you carry.
          </p>

          {/* The views, one at a time */}
          {views.map((v, i) => (
            <div key={v.src}>
              {i === 1 && (
                <div className="flex items-center gap-5 max-w-md mx-auto my-14 sm:my-20" role="separator" aria-label="or">
                  <span className="h-px flex-1 bg-[#2B2A52]/15" />
                  <span className={`${serif} italic text-[22px] text-[#504C96]`}>or</span>
                  <span className="h-px flex-1 bg-[#2B2A52]/15" />
                </div>
              )}
              <section
                aria-label={v.label}
                className={`grid md:grid-cols-2 items-center gap-10 md:gap-16 ${i > 1 ? "mt-24 sm:mt-36" : ""}`}
              >
                <div className={`text-center md:text-left max-w-md mx-auto md:mx-0 ${i % 2 ? "md:order-2 md:justify-self-start" : "md:justify-self-end"}`}>
                  <p className={eyebrow}>{v.label}</p>
                  <h2 className={`${serif} text-[32px] sm:text-[40px] leading-[1.12] mt-3 mb-4 text-balance`}>{v.title}</h2>
                  <p className="text-[17px] leading-[1.6] text-[#2B2A52]/75">{v.body}</p>
                </div>
                <div className={i % 2 ? "md:order-1 md:justify-self-end" : "md:justify-self-start"}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={v.src}
                    alt={v.alt}
                    width={624}
                    height={1152}
                    loading="lazy"
                    className="block w-[260px] sm:w-[290px] mx-auto h-auto rounded-[34px] ring-1 ring-white/70"
                    style={{ boxShadow: "0 30px 60px -20px rgba(43,42,82,.35), 0 10px 24px rgba(43,42,82,.12)" }}
                  />
                </div>
              </section>
            </div>
          ))}

          {/* Quiet notes */}
          <section aria-label="More about Ordre" className="grid md:grid-cols-3 gap-x-10 gap-y-10 mt-28 sm:mt-40">
            {notes.map((n) => (
              <div key={n.title} className="border-t border-[#2B2A52]/15 pt-5">
                <h3 className={`${serif} text-[22px] leading-[1.2] mb-2`}>{n.title}</h3>
                <p className="text-[15px] leading-[1.6] text-[#2B2A52]/75">{n.body}</p>
              </div>
            ))}
          </section>

          {/* Questions */}
          <section className="max-w-2xl mx-auto mt-28 sm:mt-40" aria-label="Frequently asked questions">
            <h2 className={`${serif} text-[32px] sm:text-[36px] leading-[1.15] text-center mb-8`}>Questions</h2>
            <OrdreFaq items={faqs} />
          </section>

          {/* Stay Connected (Tally embed) */}
          <section className="max-w-2xl mx-auto mt-28 sm:mt-40 mb-24 sm:mb-32 text-center" aria-label="Stay connected">
            <p className={eyebrow}>Stay connected</p>
            <h2 className={`${serif} text-[28px] sm:text-[32px] leading-[1.2] mt-3 mb-2`}>Get updates from Create Good</h2>
            <p className="text-[15px] text-[#2B2A52]/75 mb-6">New tools, resources, and opportunities, straight to your inbox.</p>
            <div className="rounded-3xl bg-white/65 px-6 pt-8 pb-5">
              <iframe
                src="https://tally.so/embed/EkJerB?alignLeft=0&hideTitle=1&transparentBackground=1&dynamicHeight=1"
                width="100%"
                height="300"
                frameBorder={0}
                title="Stay Connected"
                className="mx-auto max-w-md"
              />
              <p className="text-[13px] text-[#6E6880]">No spam. Unsubscribe any time.</p>
            </div>
          </section>
        </div>
      </main>

      {/* The way out is the way in: Dusk again */}
      <footer className="text-white" style={{ background: DUSK }}>
        <div className="max-w-xl mx-auto px-6 pt-20 pb-16 sm:pt-28 sm:pb-20 text-center">
          <h2 className={`${serif} text-[32px] sm:text-[40px] leading-[1.15] mb-9`}>Your days, in order.</h2>
          <a href={APP_URL} className={button} style={{ boxShadow: "0 6px 18px rgba(27,42,78,.25)" }}>
            Open Ordre
          </a>
        </div>
        <div className="max-w-5xl mx-auto px-6 pb-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-[14px] text-white/75">
          <p>
            Made with care by{" "}
            <Link href="/tools" className="text-white hover:underline font-medium">
              Create Good
            </Link>
          </p>
          <Link href="/tools" className="hover:text-white transition-colors">
            Browse all tools →
          </Link>
        </div>
      </footer>
    </div>
  );
}
