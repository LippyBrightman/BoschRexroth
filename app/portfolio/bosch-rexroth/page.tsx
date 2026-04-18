import Link from "next/link";
import DeckEmbed from "./DeckEmbed";

export const metadata = {
  title: "Bosch Rexroth — Placement Interview · Zach Slater",
  description:
    "Case study: pitching ctrlX automation through a working irrigation rig demo. Built for Bosch Rexroth, April 2026.",
};

const slideIndex = [
  ["01", "Cover", "Automation, from first principles."],
  ["02", "About me", "Practical automation, learnt collaboratively."],
  ["03", "Project", "Plant waterer — the closed loop, scaled down."],
  ["04", "Solid Mechanics", "Why first-principles thinking shapes the demo."],
  ["05", "Product One", "MS2N servos + ctrlX drive for a dual-axis gantry."],
  ["06", "Configurator demo", "ctrlX configurator: motors, drive, apps."],
  [
    "07",
    "Architecture",
    "Python script ↔ Data Layer API ↔ PLC ↔ ctrlX CORE VM.",
  ],
  ["08", "Smart Function Kit", "Reprogrammable pressing, force-controlled."],
  ["09", "LinSelect demo", "Sizing the kit from real requirements."],
  ["10", "Moccamaster", "Flexibility made concrete: model-aware test rig."],
  [
    "11",
    "What I'm looking for",
    "Three things I'd take away. Three things I'd bring.",
  ],
];

const stack = [
  {
    label: "Hardware",
    items: [
      "MS2N servo motors (×2)",
      "ctrlX drive (single-unit, dual-axis)",
      "ctrlX CORE controller (virtualised)",
      "Smart Function Kit for Pressing",
    ],
  },
  {
    label: "Software",
    items: [
      "ctrlX configurator",
      "PLC Engineering",
      "ctrlX Data Layer API (REST)",
      "LinSelect (kit sizing)",
      "Python (host-side simulation)",
    ],
  },
  {
    label: "Build process",
    items: [
      "Sized motors + drive in configurator",
      "Wrote jog logic in PLC Engineering",
      "Bridged Python ↔ Data Layer over REST",
      "Ran the loop against a virtual ctrlX CORE",
    ],
  },
];

const takeaways = [
  {
    n: "01",
    title: "Real-world experience",
    body: "Engineering theory I'm being taught, applied to industrial kit — not just the worked example in the lecture.",
  },
  {
    n: "02",
    title: "A learning environment",
    body: "The Rexroth Academy and the depth of materials online are staggering. The fact I could pull this demo together from those resources alone says a lot.",
  },
  {
    n: "03",
    title: "Teamwork",
    body: "I do my best thinking out loud with other engineers. Pairing in tutorials is how I learn fastest.",
  },
];

export default function BoschRexrothCaseStudy() {
  return (
    <article>
      {/* HERO */}
      <header className="relative overflow-hidden border-b border-line-soft bg-ink text-paper">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-50"
          style={{
            backgroundImage:
              "radial-gradient(circle at 80% 20%, rgba(46,91,255,0.55), transparent 55%), radial-gradient(circle at 10% 90%, rgba(27,58,138,0.45), transparent 50%)",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-20 lg:pt-28">
          <Link
            href="/portfolio"
            className="text-xs font-semibold uppercase tracking-[0.22em] text-paper/60 transition hover:text-paper"
          >
            ← All projects
          </Link>

          <div className="mt-10 inline-flex items-center gap-3 rounded-full border border-accent/40 bg-accent/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-paper">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Outcome — placement offered. Starts 6 July 2026.
          </div>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.28em] text-paper/60">
            Placement Interview · 9 April 2026 · Bosch Rexroth
          </p>
          <h1 className="mt-6 text-5xl font-medium leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
            Automation,
            <br />
            <span className="text-paper/80">from first principles.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-paper/80">
            An 11-slide pitch built end-to-end on Bosch Rexroth&apos;s
            open-source stack. Same closed loop as my plant waterer — moisture
            in, water out — but driven by{" "}
            <span className="text-paper">ctrlX CORE</span>, sized in the
            configurator, programmed in PLC Engineering, and orchestrated from
            Python.
          </p>

          <dl className="mt-12 grid gap-6 border-t border-paper/15 pt-10 sm:grid-cols-3">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.22em] text-paper/50">
                Role
              </dt>
              <dd className="mt-2 text-base font-medium">
                Author, designer, builder
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.22em] text-paper/50">
                Audience
              </dt>
              <dd className="mt-2 text-base font-medium">
                Bosch Rexroth — placement interview panel
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.22em] text-paper/50">
                Output
              </dt>
              <dd className="mt-2 text-base font-medium">
                11-slide deck · live virtual-machine demo · placement offer
              </dd>
            </div>
          </dl>
        </div>
      </header>

      {/* DECK EMBED */}
      <section className="border-b border-line-soft bg-bg/50 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-muted">
                The deck
              </p>
              <h2 className="mt-3 text-3xl font-medium tracking-tight text-ink sm:text-4xl">
                All eleven slides, interactive.
              </h2>
              <p className="mt-3 max-w-xl text-sm text-muted">
                Use the arrow keys, click the navigation arrows, or open in
                fullscreen. The deck is the original 1920×1080 design — scaled
                to fit the viewport.
              </p>
            </div>
            <a
              href="/decks/bosch-rexroth.html"
              target="_blank"
              rel="noopener"
              className="hidden rounded-full border border-ink px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-ink transition hover:bg-ink hover:text-paper sm:inline-block"
            >
              Open fullscreen ↗
            </a>
          </div>

          <DeckEmbed src="/decks/bosch-rexroth.html" />
        </div>
      </section>

      {/* SLIDE INDEX */}
      <section className="border-b border-line-soft py-20">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-muted">
            Slide index
          </p>
          <h2 className="mt-3 text-3xl font-medium tracking-tight text-ink">
            How the argument is structured.
          </h2>
          <ol className="mt-10 divide-y divide-line-soft border-y border-line-soft">
            {slideIndex.map(([n, label, headline]) => (
              <li
                key={n}
                className="grid grid-cols-[60px_1fr_2fr] items-baseline gap-6 py-5"
              >
                <span className="font-mono text-sm font-semibold tracking-wide text-accent">
                  {n}
                </span>
                <span className="text-sm font-semibold uppercase tracking-[0.18em] text-muted">
                  {label}
                </span>
                <span className="text-base text-ink">{headline}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* STACK */}
      <section className="border-b border-line-soft bg-bg/50 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-muted">
            Stack
          </p>
          <h2 className="mt-3 text-3xl font-medium tracking-tight text-ink">
            What it&apos;s actually built on.
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {stack.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-line bg-paper p-7"
              >
                <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">
                  {s.label}
                </h3>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-ink">
                  {s.items.map((i) => (
                    <li key={i} className="flex gap-3">
                      <span
                        aria-hidden
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span>{i}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TAKEAWAYS */}
      <section className="bg-ink py-20 text-paper">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-paper/60">
            Closing
          </p>
          <h2 className="mt-3 text-3xl font-medium tracking-tight sm:text-4xl">
            Three things I&apos;d bring, and three things I&apos;d take away.
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {takeaways.map((t) => (
              <div key={t.n} className="border-t border-paper/20 pt-6">
                <p className="font-mono text-xs font-bold tracking-[0.22em] text-accent">
                  {t.n}
                </p>
                <h3 className="mt-4 text-2xl font-semibold">{t.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-paper/75">
                  {t.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 flex flex-col items-start gap-4 border-t border-paper/15 pt-10 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-base text-paper/80">
              Thanks. Questions welcome —{" "}
              <a
                className="text-paper underline-offset-4 hover:underline"
                href="mailto:zs828@bath.ac.uk"
              >
                zs828@bath.ac.uk
              </a>
              .
            </p>
            <Link
              href="/portfolio"
              className="rounded-full border border-paper px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] transition hover:bg-paper hover:text-ink"
            >
              Back to portfolio
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
