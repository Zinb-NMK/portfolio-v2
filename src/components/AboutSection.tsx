import { ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function AboutSection() {
  const { about } = portfolioData;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[#26262B]/70"
    >
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-12 lg:px-10 lg:py-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-12">
          {/* Left column: narrative profile + key numbers */}
          <div className="flex flex-col">
            <span className="font-mono text-[11px] font-medium tracking-[0.1em] text-[#8EF0C0] uppercase">
              {about.eyebrow}
            </span>

            <h2
              id="about-heading"
              className="mt-2.5 font-display text-3xl font-bold tracking-[-0.025em] text-[#F2F2EE] sm:text-4xl lg:text-[2.6rem]"
            >
              {about.heading}
            </h2>

            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-[#D7D9DC] sm:text-base sm:leading-7">
              {about.paragraphs.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={index === 2 ? "text-[#9A9DA3]" : undefined}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <dl className="about-surface mt-7 grid grid-cols-1 divide-y divide-[#26262B]/80 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {about.highlights.map((item, idx) => (
                <div key={item.label} className="p-4 sm:p-5">
                  <dt className="text-[11px] leading-snug text-[#9A9DA3]">
                    {item.label}
                  </dt>
                  <dd
                    className={`mt-1.5 font-display text-2xl font-bold tracking-tight ${
                      idx === 0
                        ? "text-[#8EF0C0]"
                        : idx === 1
                          ? "text-[#7DD3FC]"
                          : "text-[#F2F2EE]"
                    }`}
                  >
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            <a
              href={about.certification.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="skill-card-sky group mt-5 flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:p-5"
            >
              <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[#26262B] bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={about.certification.badgeImage}
                  alt={about.certification.badgeAlt}
                  width={340}
                  height={340}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-medium tracking-[0.08em] text-[#7DD3FC] uppercase">
                    Certification
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[#8EF0C0] transition-colors group-hover:text-[#F2F2EE]">
                    Verify on Credly
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </span>
                </div>

                <h3 className="mt-1.5 font-display text-base font-semibold tracking-tight text-[#F2F2EE] sm:text-lg">
                  {about.certification.title}
                </h3>

                <p className="mt-0.5 text-xs font-medium text-[#D7D9DC]">
                  {about.certification.issuer}
                </p>

                <p className="mt-1.5 text-xs leading-relaxed text-[#9A9DA3]">
                  {about.certification.summary}
                </p>
              </div>
            </a>
          </div>

          {/* Right column: vertical career & education timeline */}
          <div className="flex flex-col">
            <h3 className="font-mono text-[11px] font-medium tracking-[0.1em] text-[#9A9DA3] uppercase">
              {about.timelineHeading}
            </h3>

            <ol className="relative mt-5 space-y-4 pl-6">
              <span
                aria-hidden="true"
                className="absolute top-3 bottom-3 left-[7px] w-px bg-gradient-to-b from-[#8EF0C0] via-[#7DD3FC]/45 to-[#26262B]"
              />

              {about.timeline.map((entry) => {
                const isMint = entry.current || entry.kind === "Experience";

                return (
                  <li key={entry.id} className="relative">
                    <span
                      aria-hidden="true"
                      className={`absolute top-5 -left-6 h-3.5 w-3.5 rounded-full border-2 ${
                        entry.current
                          ? "border-[#8EF0C0] bg-[#8EF0C0]"
                          : isMint
                            ? "border-[#8EF0C0] bg-[#0A0A0C]"
                            : "border-[#7DD3FC]/80 bg-[#0A0A0C]"
                      }`}
                    />

                    <article className="about-surface p-4 sm:p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`font-mono text-[10px] font-medium tracking-[0.08em] uppercase ${
                            isMint ? "text-[#8EF0C0]" : "text-[#7DD3FC]"
                          }`}
                        >
                          {entry.kind}
                        </span>

                        <div className="flex items-center gap-2">
                          {entry.badge ? (
                            <span
                              className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium ${
                                entry.current
                                  ? "border-[#8EF0C0]/40 bg-[#8EF0C0]/12 text-[#8EF0C0]"
                                  : "border-[#26262B] bg-[#151519] text-[#D7D9DC]"
                              }`}
                            >
                              {entry.badge}
                            </span>
                          ) : null}
                          <span className="font-mono text-[11px] font-medium text-[#9A9DA3]">
                            {entry.period}
                          </span>
                        </div>
                      </div>

                      <h4 className="mt-2 font-display text-lg font-semibold tracking-tight text-[#F2F2EE]">
                        {entry.title}
                      </h4>

                      <p className="mt-0.5 text-sm font-medium text-[#D7D9DC]">
                        {entry.organization}
                        {entry.location ? (
                          <span className="font-normal text-[#9A9DA3]">
                            {`, ${entry.location}`}
                          </span>
                        ) : null}
                      </p>

                      <p className="mt-2 text-xs leading-relaxed text-[#9A9DA3] sm:text-[13px]">
                        {entry.summary}
                      </p>
                    </article>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
