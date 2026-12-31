import { ArrowUpRight, Download } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { CopyButton } from "@/components/CopyButton";

export function ContactSection() {
  const { contact } = portfolioData;

  return (
    <section id="contact" aria-labelledby="contact-heading">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-14 lg:px-10 lg:py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-[#8EF0C0]/25 bg-[#8EF0C0]/8 px-3 py-1 font-mono text-[11px] font-medium text-[#8EF0C0]">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#8EF0C0]"
                aria-hidden="true"
              />
              {contact.availabilityLabel}
            </p>

            <h2
              id="contact-heading"
              className="mt-5 font-display text-3xl leading-[1.1] font-bold tracking-[-0.025em] text-[#F2F2EE] sm:text-4xl lg:text-[3rem]"
            >
              {contact.heading}
            </h2>

            <p className="mt-4 text-base text-[#9A9DA3] sm:text-lg">
              {contact.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={contact.primaryCta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F2F2EE] px-6 py-3 text-sm font-semibold text-[#0A0A0C] transition-opacity hover:opacity-90"
              >
                {contact.primaryCta.label}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={contact.secondaryCta.href}
                download={contact.secondaryCta.download}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#26262B] bg-[#0F0F11] px-6 py-3 text-sm font-semibold text-[#F2F2EE] transition-colors hover:border-[#8EF0C0]/45 hover:bg-[#141418]"
              >
                <Download className="h-4 w-4 text-[#9A9DA3]" aria-hidden="true" />
                {contact.secondaryCta.label}
              </a>
            </div>
          </div>

          <div className="border-t border-[#26262B]">
            <ul className="divide-y divide-[#26262B]">
              {contact.links.map((item) => (
                <li
                  key={item.label}
                  className="flex flex-col items-start gap-2 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                >
                  <span className="shrink-0 text-sm text-[#9A9DA3]">
                    {item.label}
                  </span>

                  <div className="flex w-full min-w-0 items-center justify-between gap-2.5 sm:w-auto sm:justify-end">
                    <a
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      className="group inline-flex min-w-0 items-center gap-1.5 font-mono text-xs text-[#F2F2EE] transition-colors hover:text-[#8EF0C0] sm:text-sm"
                    >
                      <span className="break-all sm:break-normal">
                        {item.display}
                      </span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 text-[#9A9DA3] transition-colors group-hover:text-[#8EF0C0]"
                        aria-hidden="true"
                      />
                    </a>
                    {"copyValue" in item && item.copyValue ? (
                      <CopyButton
                        value={item.copyValue}
                        label={item.label}
                        compact
                      />
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
