import { portfolioData } from "@/data/portfolio";
import { MobileMenu } from "@/components/MobileMenu";

export function Navbar() {
  const { site, navLinks } = portfolioData;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#26262B] bg-[#0A0A0C]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <a
          href="#home"
          aria-label={`${portfolioData.hero.name} — Home`}
          className="font-mono text-lg font-bold tracking-tight text-[#F2F2EE] transition-opacity hover:opacity-85"
        >
          <span className="text-[#8EF0C0]">{"{"}</span>
          <span className="mx-0.5">{site.brand.replace(/[{}]/g, "")}</span>
          <span className="text-[#7DD3FC]">{"}"}</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden md:block">
          <ul className="flex items-center gap-7">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-[#9A9DA3] transition-colors hover:text-[#F2F2EE]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <MobileMenu links={navLinks} />
      </div>
    </header>
  );
}
