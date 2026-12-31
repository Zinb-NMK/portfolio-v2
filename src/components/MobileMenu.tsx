"use client";

import { useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import type { NavLink } from "@/data/portfolio";

interface MobileMenuProps {
  links: readonly NavLink[];
}

export function MobileMenu({ links }: MobileMenuProps) {
  const detailsRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const details = detailsRef.current;
    if (!details) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && details.open) {
        details.open = false;
        details.querySelector("summary")?.focus();
      }
    };

    const handlePointerDown = (event: MouseEvent) => {
      if (details.open && !details.contains(event.target as Node)) {
        details.open = false;
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768 && details.open) {
        details.open = false;
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    window.addEventListener("resize", handleResize);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const closeMenu = () => {
    if (detailsRef.current) {
      detailsRef.current.open = false;
    }
  };

  return (
    <details ref={detailsRef} className="nav-disclosure relative md:hidden">
      <summary
        aria-label="Toggle navigation menu"
        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#26262B] bg-[#0F0F11] text-[#F2F2EE] transition-colors hover:border-[#36363E] hover:bg-[#141418]"
      >
        <Menu className="icon-open h-5 w-5" aria-hidden="true" />
        <X className="icon-close h-5 w-5" aria-hidden="true" />
      </summary>

      <nav
        aria-label="Mobile navigation"
        className="absolute right-0 mt-3 w-56 rounded-2xl border border-[#26262B] bg-[#0F0F11] p-2 shadow-2xl shadow-black/60"
      >
        <ul className="flex flex-col gap-1">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={closeMenu}
                className="block rounded-xl px-4 py-2.5 text-sm font-medium text-[#9A9DA3] transition-colors hover:bg-[#151519] hover:text-[#F2F2EE]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </details>
  );
}
