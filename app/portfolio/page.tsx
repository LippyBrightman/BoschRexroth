import Link from "next/link";

const projects = [
  {
    slug: "bosch-rexroth",
    eyebrow: "Industrial Automation · 2026",
    title: "Bosch Rexroth — Placement Interview",
    summary:
      "An 11-slide pitch arguing for ctrlX automation through a working irrigation demo built on Bosch Rexroth's open-source stack — sized in the configurator, programmed in PLC Engineering, controlled from Python. Outcome: placement offered, starting 6 July 2026.",
    tags: ["ctrlX CORE", "PLC", "Python", "MS2N servo", "Smart Function Kit"],
  },
];

export default function PortfolioIndex() {
  return (
    <section className="border-b border-line-soft py-24">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-muted">
          Portfolio
        </p>
        <h1 className="mt-4 text-5xl font-medium tracking-tight text-ink sm:text-6xl">
          Case studies.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
          Long-form write-ups of the projects I&apos;m most proud of — what the
          brief was, how I broke it down, and what the working artefact looks
          like today.
        </p>

        <ul className="mt-16 space-y-6">
          {projects.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/portfolio/${p.slug}`}
                className="group block overflow-hidden rounded-3xl border border-line bg-paper transition hover:border-accent/60 hover:shadow-lg"
              >
                <div className="grid gap-0 lg:grid-cols-[1.1fr_1fr]">
                  <div className="p-10">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">
                      {p.eyebrow}
                    </p>
                    <h2 className="mt-4 text-3xl font-semibold text-ink">
                      {p.title}
                    </h2>
                    <p className="mt-5 leading-relaxed text-ink-soft">
                      {p.summary}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {p.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-line px-3 py-1 text-xs font-medium text-ink-soft"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="mt-8 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-accent">
                      Read case study
                      <span className="transition group-hover:translate-x-1">
                        →
                      </span>
                    </div>
                  </div>
                  <div
                    className="relative min-h-[260px] bg-ink p-10"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle at 75% 25%, rgba(46,91,255,0.55), transparent 55%)",
                    }}
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.28em] text-paper/60">
                      Slide 01 / 11 · Cover
                    </p>
                    <p className="mt-6 text-3xl font-medium leading-[1.05] tracking-tight text-paper sm:text-4xl">
                      Automation,
                      <br />
                      from first principles.
                    </p>
                    <p className="mt-6 text-sm text-paper/70">
                      Prepared for Bosch Rexroth · 9 April 2026
                    </p>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
