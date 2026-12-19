import type { Metadata } from "next";
import Link from "next/link";

const APP_URL = "https://ordre.creategoodnow.com";
const PAGE_URL = "https://creategoodnow.com/ordre";

export const metadata: Metadata = {
  title: "Ordre: A Calm Daily Planner for Your Roles, Rhythms and Goals | Create Good",
  description:
    "Ordre is a free daily planner from Create Good. See the one next thing, keep the rhythms that matter, and move your goals a step at a time across every role you live. Works on your phone, no app store.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Ordre: a calm daily planner for your roles, rhythms and goals",
    description:
      "See the one next thing, keep the rhythms that matter, and move your goals a step at a time. Free, from Create Good.",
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
    q: "Is Ordre free?",
    a: "Yes. Ordre is free to use.",
  },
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
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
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
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#FAFAF8" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="border-b border-stone-200 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <Link href="/tools" className="font-semibold text-stone-800 hover:text-[#0D6E6E] transition-colors text-sm">
            Create Good
          </Link>
          <a href={APP_URL} className="text-sm font-medium text-[#0D6E6E] hover:underline">
            Open Ordre
          </a>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 pb-20">
        <div className="pt-14 pb-10 text-center max-w-2xl mx-auto">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#D97706] mb-4">From Create Good</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-stone-900 mb-5 leading-tight">
            Ordre: a <span style={{ color: "#0D6E6E" }}>calm</span> planner for the roles you live
          </h1>
          <p className="text-lg text-stone-600 leading-relaxed" style={{ fontFamily: "Georgia, serif" }}>
            Ordre puts your day in order: the one next thing, the rhythms that keep you, and your goals a step at a
            time, across every role you carry.
          </p>
          <div className="mt-8">
            <a
              href={APP_URL}
              className="inline-block rounded-full bg-[#0D6E6E] px-8 py-3.5 text-base font-semibold text-white hover:bg-[#0A5858] transition-colors"
            >
              Open Ordre
            </a>
            <p className="mt-3 text-sm text-stone-500">Free. Works on iPhone and Android. No app store.</p>
          </div>
        </div>

        <section aria-label="Screenshots" className="mb-16">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {shots.map((s) => (
              <figure key={s.src} className="text-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={s.src}
                  alt={s.alt}
                  width={585}
                  height={930}
                  loading="lazy"
                  className="w-full max-w-[260px] mx-auto h-auto rounded-3xl border border-stone-200 shadow-md"
                />
                <figcaption className="mt-3 text-sm text-stone-500">{s.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section aria-label="What Ordre does" className="mb-16">
          <h2 className="text-xs font-semibold tracking-widest uppercase text-stone-400 mb-4">What it does</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((f) => (
              <div key={f.title} className="bg-white rounded-2xl border border-stone-200 p-6">
                <h3 className="font-semibold text-stone-900 mb-2 leading-snug">{f.title}</h3>
                <p className="text-sm text-stone-500 leading-relaxed">{f.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section aria-label="Questions" className="max-w-2xl mx-auto mb-16">
          <h2 className="text-xs font-semibold tracking-widest uppercase text-stone-400 mb-4">Questions</h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <div key={f.q} className="bg-white rounded-2xl border border-stone-200 p-6">
                <h3 className="font-semibold text-stone-900 mb-2 leading-snug">{f.q}</h3>
                <p className="text-sm text-stone-500 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="text-center">
          <a
            href={APP_URL}
            className="inline-block rounded-full bg-[#0D6E6E] px-8 py-3.5 text-base font-semibold text-white hover:bg-[#0A5858] transition-colors"
          >
            Open Ordre
          </a>
        </div>
      </main>

      <footer className="border-t border-stone-200 bg-white/60">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 text-center">
          <p className="text-sm text-stone-500">
            Made with care by{" "}
            <Link href="/tools" className="text-[#0D6E6E] hover:underline font-medium">
              Create Good
            </Link>{" "}
            — a community and newsletter for Christ-centered creatives
          </p>
        </div>
      </footer>
    </div>
  );
}
