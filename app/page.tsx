import Link from "next/link";

const skills = {
  Languages: ["C#", "C++", "MATLAB", "Python", "x86 Assembly", "SystemVerilog"],
  Tools: ["Autodesk Inventor", "KiCad", "Cadence OrCAD & PSPICE", "Unity"],
};

const projects = [
  {
    slug: "bosch-rexroth",
    title: "Bosch Rexroth — Placement Interview",
    eyebrow: "Industrial Automation · 2026",
    summary:
      "An 11-slide deck arguing for ctrlX automation through a working irrigation demo built on Bosch Rexroth's open-source stack.",
    tags: ["ctrlX CORE", "PLC", "Python", "MS2N servo", "Smart Function Kit"],
    href: "/portfolio/bosch-rexroth",
  },
];

const otherProjects = [
  {
    title: "Unity 2D physics game",
    eyebrow: "Personal · 2025",
    summary:
      "A 2D platformer in Unity with a movement-meets-combat spell system. PID-controlled weapon physics; spring-board level mechanics derived from free-body diagrams.",
    tags: ["C#", "Unity", "Game design"],
  },
  {
    title: "Automatic plant waterer",
    eyebrow: "Personal · 2025",
    summary:
      "Arduino + H-bridge + soil-moisture sensor on a 30-minute control loop, tuned over 3-day MATLAB sweeps. CAD-printed plant support and spray nozzle.",
    tags: ["C++", "Arduino", "MATLAB", "CAD"],
  },
  {
    title: "Modular weather display",
    eyebrow: "Group · 2025",
    summary:
      "PCB designed in KiCad with mixed through-hole and SMD soldering. Arduino fetches live weather and lights a panel of LED-backed symbols. Authored the technical report.",
    tags: ["KiCad", "Arduino", "PCB"],
  },
];

const education = [
  {
    period: "2024 — 2027",
    school: "University of Bath",
    qualification: "BEng Integrated Mechanical & Electrical Engineering",
    detail: "Working towards a 2.1 (1st-year average 68%).",
    grades: [
      ["Solid Mechanics 1", "85%"],
      ["Fundamentals of Engineering Analysis", "83%"],
      ["Thermodynamics & Fluid Mechanics 1", "66%"],
    ],
  },
  {
    period: "2018 — 2024",
    school: "Claremont Fan Court School",
    qualification: "A-Levels & GCSEs",
    detail:
      "Maths (A), Computer Science (A), Physics (B), Further Maths AS (A). 10 GCSEs — five 9s, five 8s.",
    grades: [],
  },
];

const experience = [
  {
    period: "2021 — 2024",
    role: "Young Leader",
    org: "Scouts (Beavers section)",
    bullets: [
      "Planned and led weekly educational activities and games.",
      "Developed teaching technique and confident communication through responding to behavioural issues in the moment.",
    ],
  },
  {
    period: "2023",
    role: "Work experience placement",
    org: "Tenon Engineering",
    bullets: [
      "Worked alongside the design team — learnt how CAD is used in practice (tolerances, manufacturing trade-offs).",
      "Observed mill and lathe operation; assembled a rubber plastometer and wired a rheometer.",
    ],
  },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section
        id="about"
        className="relative overflow-hidden border-b border-line-soft bg-paper"
      >
        <div className="mx-auto grid max-w-6xl gap-16 px-6 pb-24 pt-20 lg:grid-cols-[1.4fr_1fr] lg:pt-28">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-muted">
              Engineer · University of Bath
            </p>
            <h1 className="mt-6 text-5xl font-medium leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-7xl">
              Zach Slater.
              <br />
              <span className="text-ink-soft">
                Practical automation,
                <br />
                from first principles.
              </span>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink-soft">
              I&apos;m a second-year Integrated Mechanical &amp; Electrical
              Engineering student at the University of Bath. I build small,
              real things — closed-loop irrigation rigs, custom PCBs, physics-y
              video games — and care about how engineering theory meets the
              workshop.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/portfolio"
                className="rounded-full bg-ink px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-paper transition hover:bg-accent"
              >
                See the work
              </Link>
              <a
                href="mailto:zs828@bath.ac.uk"
                className="rounded-full border border-ink px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-ink transition hover:border-accent hover:text-accent"
              >
                Get in touch
              </a>
            </div>
          </div>

          {/* contact panel */}
          <aside className="rounded-3xl border border-line bg-bg/60 p-8 lg:mt-4">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">
              Contact
            </p>
            <dl className="mt-6 space-y-5 text-sm">
              <div>
                <dt className="text-muted">Email</dt>
                <dd className="font-medium text-ink">
                  <a
                    className="hover:text-accent"
                    href="mailto:zs828@bath.ac.uk"
                  >
                    zs828@bath.ac.uk
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-muted">Phone</dt>
                <dd className="font-medium text-ink">07711 095427</dd>
              </div>
              <div>
                <dt className="text-muted">Studying</dt>
                <dd className="font-medium text-ink">
                  BEng IMEE · University of Bath
                </dd>
              </div>
              <div>
                <dt className="text-muted">Looking for</dt>
                <dd className="font-medium text-ink">
                  Summer 2026 placement in industrial automation, embedded
                  systems or mechatronics
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      {/* FEATURED */}
      <section
        id="featured"
        className="border-b border-line-soft bg-bg/40 py-24"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-muted">
                Featured project
              </p>
              <h2 className="mt-4 text-4xl font-medium tracking-tight text-ink sm:text-5xl">
                Bosch Rexroth — placement interview.
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="hidden text-sm font-semibold uppercase tracking-[0.18em] text-ink-soft transition hover:text-accent sm:inline"
            >
              All projects →
            </Link>
          </div>

          {projects.map((p) => (
            <Link
              key={p.slug}
              href={p.href}
              className="mt-10 block overflow-hidden rounded-3xl border border-line bg-paper transition hover:border-accent/60 hover:shadow-xl"
            >
              <div className="grid gap-0 lg:grid-cols-[1fr_1.2fr]">
                <div className="border-b border-line-soft p-10 lg:border-b-0 lg:border-r">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">
                    {p.eyebrow}
                  </p>
                  <h3 className="mt-4 text-2xl font-semibold text-ink">
                    {p.title}
                  </h3>
                  <p className="mt-4 leading-relaxed text-ink-soft">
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
                    Open case study →
                  </div>
                </div>
                <div className="relative aspect-[16/10] bg-ink">
                  <div className="absolute inset-0 flex items-center justify-center px-12">
                    <div className="w-full">
                      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-paper/60">
                        Placement Interview · 9 April 2026
                      </p>
                      <p className="mt-4 text-3xl font-medium leading-tight text-paper sm:text-4xl">
                        Automation,
                        <br />
                        from first principles.
                      </p>
                      <p className="mt-6 text-sm text-paper/70">
                        Prepared for Bosch Rexroth · Zach Slater
                      </p>
                    </div>
                  </div>
                  <div
                    className="pointer-events-none absolute inset-0 opacity-25"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle at 80% 20%, rgba(46,91,255,0.5), transparent 50%)",
                    }}
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* OTHER PROJECTS */}
      <section className="border-b border-line-soft py-24">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-muted">
            Selected projects
          </p>
          <h2 className="mt-4 text-3xl font-medium tracking-tight text-ink sm:text-4xl">
            Things I&apos;ve built.
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {otherProjects.map((p) => (
              <article
                key={p.title}
                className="rounded-2xl border border-line bg-paper p-7 transition hover:border-ink/40"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">
                  {p.eyebrow}
                </p>
                <h3 className="mt-3 text-xl font-semibold text-ink">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  {p.summary}
                </p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-bg px-2.5 py-1 text-xs text-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* EDUCATION + EXPERIENCE */}
      <section
        id="experience"
        className="border-b border-line-soft py-24"
      >
        <div className="mx-auto grid max-w-6xl gap-16 px-6 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-muted">
              Education
            </p>
            <h2 className="mt-4 text-3xl font-medium tracking-tight text-ink">
              Where I&apos;ve studied.
            </h2>
            <ol className="mt-10 space-y-10 border-l border-line pl-8">
              {education.map((e) => (
                <li key={e.school} className="relative">
                  <span className="absolute -left-[37px] top-1.5 h-3 w-3 rounded-full bg-ink" />
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                    {e.period}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-ink">
                    {e.school}
                  </h3>
                  <p className="text-sm font-medium text-ink-soft">
                    {e.qualification}
                  </p>
                  <p className="mt-3 text-sm text-ink-soft">{e.detail}</p>
                  {e.grades.length > 0 && (
                    <ul className="mt-4 space-y-1.5 text-sm">
                      {e.grades.map(([m, g]) => (
                        <li
                          key={m}
                          className="flex items-baseline justify-between border-b border-line-soft py-1.5"
                        >
                          <span className="text-ink-soft">{m}</span>
                          <span className="font-mono font-semibold text-ink">
                            {g}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ol>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-muted">
              Experience
            </p>
            <h2 className="mt-4 text-3xl font-medium tracking-tight text-ink">
              Outside the lecture theatre.
            </h2>
            <ol className="mt-10 space-y-10 border-l border-line pl-8">
              {experience.map((x) => (
                <li key={x.role} className="relative">
                  <span className="absolute -left-[37px] top-1.5 h-3 w-3 rounded-full bg-accent" />
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                    {x.period}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-ink">
                    {x.role}
                  </h3>
                  <p className="text-sm font-medium text-ink-soft">{x.org}</p>
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink-soft">
                    {x.bullets.map((b) => (
                      <li key={b} className="flex gap-3">
                        <span
                          aria-hidden
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* SKILLS + INTERESTS */}
      <section className="py-24">
        <div className="mx-auto grid max-w-6xl gap-16 px-6 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-muted">
              Toolkit
            </p>
            <h2 className="mt-4 text-3xl font-medium tracking-tight text-ink">
              Languages &amp; tools I reach for.
            </h2>
            <div className="mt-10 space-y-8">
              {Object.entries(skills).map(([heading, list]) => (
                <div key={heading}>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">
                    {heading}
                  </h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {list.map((s) => (
                      <li
                        key={s}
                        className="rounded-full border border-line bg-paper px-4 py-1.5 text-sm font-medium text-ink"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-muted">
              Outside engineering
            </p>
            <h2 className="mt-4 text-3xl font-medium tracking-tight text-ink">
              Music, scouting, and a brass band.
            </h2>
            <div className="mt-8 space-y-6 text-base leading-relaxed text-ink-soft">
              <p>
                I play trombone in the University of Bath big band and jazz
                band. At school I founded and played in the jazz band
                (2022–2024) and played in the orchestra and brass band.
              </p>
              <p>
                I&apos;ve been a member of the 1st Claygate Scout &amp; Guide
                Marching Band since 2014. Highlights: leading the Disneyland
                Paris marching parade twice, playing at the Menin Gate
                remembrance service in Ypres twice, and the Lord Mayor&apos;s
                Parade (broadcast on BBC1).
              </p>
              <p>
                Bronze, Silver and Gold Duke of Edinburgh awards. Eleven years
                in Scouts — including two as a Scout in Denmark when my family
                relocated. Scouting&apos;s values of preparedness and
                resilience changed how I approach almost everything.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
