import { ArrowDown, ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { CodeCard } from "@/components/CodeCard";

export function HeroSection() {
  const { hero } = portfolioData;

  return (
    <section
      id="home"
      className="hero-glow relative border-b border-[#26262B]/70"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-5 py-10 sm:px-8 sm:py-12 lg:grid-cols-[minmax(0,0.98fr)_minmax(0,1.02fr)] lg:gap-10 lg:px-10 lg:py-12 xl:gap-14 xl:py-16">
        <div className="max-w-xl">
          <p className="font-display text-base font-semibold tracking-tight text-[#F2F2EE] sm:text-lg">
            {hero.name}
          </p>

          <h1 className="mt-3 font-display text-[clamp(2rem,4.1vw,3.55rem)] leading-[1.08] font-bold tracking-[-0.03em] text-[#F2F2EE]">
            {hero.headlineBefore}
            <span className="bg-gradient-to-r from-[#8EF0C0] to-[#7DD3FC] bg-clip-text text-transparent">
              {hero.headlineAccent}
            </span>
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <p className="text-base text-[#9A9DA3] sm:text-lg">
              {hero.subtitle}
            </p>
            <a
              href={hero.certPill.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#8EF0C0]/30 bg-[#8EF0C0]/10 px-3 py-1 font-mono text-[11px] font-medium text-[#8EF0C0] transition-colors hover:border-[#8EF0C0]/60 hover:bg-[#8EF0C0]/15"
            >
              {hero.certPill.label}
              <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={hero.primaryCta.href}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F2F2EE] px-5 py-2.5 text-sm font-semibold text-[#0A0A0C] transition-opacity hover:opacity-90"
            >
              {hero.primaryCta.label}
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={hero.secondaryCta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#26262B] bg-[#0F0F11] px-5 py-2.5 text-sm font-semibold text-[#F2F2EE] transition-colors hover:border-[#8EF0C0]/45 hover:bg-[#141418]"
            >
              {hero.secondaryCta.label}
              <ArrowUpRight className="h-4 w-4 text-[#9A9DA3]" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="w-full min-w-0">
          <CodeCard />
        </div>
      </div>
    </section>
  );
}
