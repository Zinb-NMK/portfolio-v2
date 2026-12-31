import { portfolioData } from "@/data/portfolio";

export function SkillsSection() {
  const { skills } = portfolioData;

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-[#26262B]/70"
    >
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-12 lg:px-10 lg:py-14">
        <div className="max-w-3xl">
          <h2
            id="skills-heading"
            className="font-display text-3xl font-bold tracking-[-0.025em] text-[#F2F2EE] sm:text-4xl lg:text-[2.6rem]"
          >
            {skills.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#9A9DA3]">
            {skills.intro}
          </p>
        </div>

        <div className="mt-8 space-y-9">
          {skills.categories.map((category) => {
            const isMint = category.tone === "mint";

            return (
              <div key={category.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 rounded-full ${
                        isMint ? "bg-[#8EF0C0]" : "bg-[#7DD3FC]"
                      }`}
                    />
                    <h3
                      className={`font-mono text-xs font-semibold tracking-[0.09em] uppercase ${
                        isMint ? "text-[#8EF0C0]" : "text-[#7DD3FC]"
                      }`}
                    >
                      {category.label}
                    </h3>
                  </div>

                  <p className="text-xs text-[#9A9DA3]">{category.subtitle}</p>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {category.groups.map((group, idx) => {
                    const isLast = idx === category.groups.length - 1;

                    return (
                      <article
                        key={group.id}
                        className={`flex flex-col p-6 ${
                          isMint ? "skill-card-mint" : "skill-card-sky"
                        } ${isLast ? "md:col-span-2 lg:col-span-1" : ""}`}
                      >
                        <h4 className="font-display text-lg font-semibold tracking-tight text-[#F2F2EE]">
                          {group.title}
                        </h4>

                        <ul className="mt-4 flex flex-wrap gap-2">
                          {group.skills.map((skill) => (
                            <li
                              key={skill}
                              className={`rounded-xl border px-3 py-1.5 font-mono text-xs transition-colors ${
                                isMint
                                  ? "border-[#8EF0C0]/20 bg-[#121917] text-[#E6F4ED] hover:border-[#8EF0C0]/55 hover:bg-[#16221E] hover:text-[#8EF0C0]"
                                  : "border-[#7DD3FC]/20 bg-[#11171D] text-[#E6F0F8] hover:border-[#7DD3FC]/55 hover:bg-[#15202A] hover:text-[#7DD3FC]"
                              }`}
                            >
                              {skill}
                            </li>
                          ))}
                        </ul>

                        {group.details ? (
                          <div className="mt-auto pt-5">
                            <p
                              className={`border-t pt-3.5 text-xs leading-relaxed text-[#9A9DA3] ${
                                isMint
                                  ? "border-[#8EF0C0]/12"
                                  : "border-[#7DD3FC]/12"
                              }`}
                            >
                              {group.details}
                            </p>
                          </div>
                        ) : null}
                      </article>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
