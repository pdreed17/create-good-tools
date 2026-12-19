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

const features = [
  {
    title: "One next thing",
    body: "Your day opens on what is now and what is next, not a wall of to-dos. Start a focus timer on it with one tap.",
  },
  {
    title: "Rhythms, not streaks",
    body: "Daily and weekly rhythms like Scripture, prayer, training and rest sit beside your tasks. Miss one and nothing breaks; there is no scoreboard and no guilt.",
  },
  {
    title: "Goals, a step at a time",
    body: "Break a goal into steps and Ordre brings the next step into your day, so long work keeps moving.",
  },
  {
    title: "Every role in view",
    body: "Disciple, spouse, parent, maker, friend. See which parts of your life moved this week and which could use a moment.",
  },
  {
    title: "A week you can read",
    body: "A quiet review of what you finished each day, so you can see the climb over time.",
  },
  {
    title: "Yours, and private",
    body: "No ads. Your days are never sold or used for advertising.",
  },
];

const shots = [
  { src: "/ordre/ordre-days.webp", alt: "Ordre's Days tab showing the current task, the next rhythm and what comes after", caption: "Days: now, next, then" },
  { src: "/ordre/ordre-life.webp", alt: "Ordre's Life tab showing life roles such as Disciple, Healthy, Entrepreneur and Family", caption: "Life: every role you carry" },
  { src: "/ordre/ordre-week.webp", alt: "Ordre's Week tab showing what was finished on each day of the week", caption: "Week: what you finished" },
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
  const label = "text-[13px] font-semibold tracking-[.08em] uppercase text-[#6E6880] mb-3 px-1";
  return (
    <div className="min-h-screen flex flex-col text-[#2B2A52]" style={{ background: "#F3E6E4", fontFamily: SYS }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* The front door: Dusk, like the icon and the sign-in screen */}
      <header className="text-white" style={{ background: DUSK }}>
        <div className="max-w-5xl mx-auto px-5 sm:px-6 py-4 flex items-center justify-between text-sm">
          <Link href="/tools" className="font-semibold text-white/90 hover:text-white transition-colors">
            Create Good
          </Link>
          <Link href="/tools" className="text-white/80 hover:text-white transition-colors">
            All Tools →
          </Link>
        </div>
        <div className="max-w-md mx-auto px-6 pt-14 pb-24 sm:pt-20 sm:pb-28 text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/ordre/ordre-wordmark.svg"
            alt="Ordre"
            width={220}
            height={63}
            className="mx-auto mb-2.5 w-[220px] h-auto"
            style={{ filter: "drop-shadow(0 2px 4px rgba(6,11,24,.45))" }}
          />
          <p className="text-[17px] text-white/90 mb-8">Your days, in order.</p>
          <h1 className={`${serif} text-[26px] sm:text-[30px] leading-[1.2] mb-8`}>
            A calm daily planner for your roles, rhythms and goals
          </h1>
          <a
            href={APP_URL}
            className="block w-full max-w-[320px] mx-auto rounded-[14px] bg-white py-[14px] text-[17px] font-semibold text-[#1B2A4E] hover:bg-white/90 transition-colors"
            style={{ boxShadow: "0 6px 18px rgba(27,42,78,.25)" }}
          >
            Open Ordre
          </a>
          <p className="mt-6 text-[13px] text-white/75">Works on iPhone and Android. No app store.</p>
        </div>
      </header>

      <main className="flex-1 w-full" style={{ background: SKY }}>
        <div className="max-w-5xl mx-auto px-5 sm:px-6 pt-14 pb-16">
          <p className={`${serif} text-[24px] sm:text-[28px] leading-[1.3] max-w-2xl mb-14`}>
            Ordre puts your day in order: the one next thing, the rhythms that keep you, and your goals a step at a
            time, across every role you carry.
          </p>

          {/* Screenshots */}
          <section className="mb-14" aria-label="A look inside Ordre">
            <h2 className={label}>A look inside</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {shots.map((s) => (
                <figure key={s.src} className="text-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={s.src}
                    alt={s.alt}
                    width={585}
                    height={930}
                    loading="lazy"
                    className="w-full max-w-[250px] mx-auto h-auto rounded-[30px] border-[6px] border-[#14172B]"
                    style={{ boxShadow: "0 18px 40px rgba(43,42,82,.22)" }}
                  />
                  <figcaption className="mt-4 text-[15px] font-semibold">{s.caption}</figcaption>
                </figure>
              ))}
            </div>
          </section>

          {/* What it does */}
          <section className="mb-14" aria-label="What Ordre does">
            <h2 className={label}>What it does</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {features.map((f) => (
                <div key={f.title} className="rounded-2xl bg-white/65 p-5">
                  <h3 className={`${serif} text-[21px] leading-[1.2] mb-1.5`}>{f.title}</h3>
                  <p className="text-[15px] leading-relaxed text-[#2B2A52]/75">{f.body}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Questions */}
          <section className="mb-14 max-w-2xl" aria-label="Frequently asked questions">
            <h2 className={label}>Questions</h2>
            <OrdreFaq items={faqs} />
          </section>

          {/* Start */}
          <section className="rounded-3xl px-6 py-12 text-center text-white mb-6" style={{ background: DUSK }} aria-label="Open Ordre">
            <h2 className={`${serif} text-[28px] leading-[1.2] mb-6`}>Your days, in order.</h2>
            <a
              href={APP_URL}
              className="block w-full max-w-[320px] mx-auto rounded-[14px] bg-white py-[14px] text-[17px] font-semibold text-[#1B2A4E] hover:bg-white/90 transition-colors"
              style={{ boxShadow: "0 6px 18px rgba(27,42,78,.25)" }}
            >
              Open Ordre
            </a>
          </section>

          {/* Stay Connected (Tally embed) */}
          <section className="rounded-3xl p-8 text-center bg-white/65" aria-label="Stay connected">
            <p className="text-[13px] font-semibold tracking-[.08em] uppercase text-[#6E6880] mb-3">Stay connected</p>
            <h2 className={`${serif} text-[26px] leading-[1.2] mb-2`}>Get updates from Create Good</h2>
            <p className="text-[15px] text-[#2B2A52]/75 mb-6 max-w-md mx-auto">
              New tools, resources, and opportunities, straight to your inbox.
            </p>
            <iframe
              src="https://tally.so/embed/EkJerB?alignLeft=0&hideTitle=1&transparentBackground=1&dynamicHeight=1"
              width="100%"
              height="320"
              frameBorder={0}
              title="Stay Connected"
              className="mx-auto max-w-md"
            />
            <p className="text-[13px] text-[#6E6880] mt-2">No spam. Unsubscribe any time.</p>
          </section>
        </div>
      </main>

      <footer className="border-t border-[#2B2A52]/10">
        <div className="max-w-5xl mx-auto px-5 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-[#6E6880]">
          <p>
            Made with care by{" "}
            <Link href="/tools" className="text-[#504C96] hover:underline font-medium">
              Create Good
            </Link>
          </p>
          <Link href="/tools" className="hover:text-[#504C96] transition-colors">
            ← Browse all tools
          </Link>
        </div>
      </footer>
    </div>
  );
}
