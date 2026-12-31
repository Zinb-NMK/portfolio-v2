import { portfolioData } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-[#26262B]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-5 py-8 text-xs text-[#9A9DA3] sm:flex-row sm:items-center sm:px-8 lg:px-10">
        <p>
          © {portfolioData.site.footerYear} {portfolioData.hero.name}
        </p>

        <div className="flex items-center gap-5">
          <span>{portfolioData.site.footerRole}</span>
          <a
            href="#home"
            className="font-mono text-[#D7D9DC] transition-colors hover:text-[#8EF0C0]"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
