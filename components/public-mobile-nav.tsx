"use client";

import Link from "next/link";
import {Menu, X} from "lucide-react";
import {useEffect, useState} from "react";
import {usePathname} from "next/navigation";

type PublicNavItem = {
  href: string;
  label: string;
};

function isCurrentRoute(pathname: string, href: string) {
  return href === "/" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
}

export function PublicMobileNav({items}: {items: PublicNavItem[]}) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false);
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <div className="flex items-center gap-2 lg:hidden">
      <Link
        className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
          isCurrentRoute(pathname, "/music")
            ? "border-[rgba(242,200,91,0.55)] bg-[rgba(242,200,91,0.14)] text-[#f2c85b]"
            : "border-white/10 bg-white/[0.03] text-[#d4dae3]"
        }`}
        href="/music"
      >
        Music
      </Link>
      <Link
        className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
          isCurrentRoute(pathname, "/anime-rap")
            ? "border-[rgba(242,200,91,0.55)] bg-[rgba(242,200,91,0.14)] text-[#f2c85b]"
            : "border-white/10 bg-white/[0.03] text-[#d4dae3]"
        }`}
        href="/anime-rap"
      >
        Anime Rap
      </Link>
      <button
        aria-controls="public-mobile-drawer"
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#f5f3ee] transition hover:border-[rgba(242,200,91,0.45)] hover:text-[#f2c85b]"
        onClick={() => setIsOpen((current) => !current)}
        type="button"
      >
        {isOpen ? <X size={18} /> : <Menu size={18} />}
      </button>

      {isOpen ? (
        <div
          className="fixed inset-x-0 top-[61px] z-50 border-b border-white/10 bg-[#0b0d12]/98 px-4 py-5 shadow-2xl backdrop-blur-xl"
          id="public-mobile-drawer"
        >
          <nav aria-label="Mobile public navigation" className="mx-auto grid max-w-[1280px] grid-cols-2 gap-2">
            {items.map((item) => {
              const active = isCurrentRoute(pathname, item.href);
              return (
                <Link
                  aria-current={active ? "page" : undefined}
                  className={`rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                    active
                      ? "border-[rgba(242,200,91,0.55)] bg-[rgba(242,200,91,0.14)] text-[#f2c85b]"
                      : "border-white/[0.08] bg-[#101319] text-[#c5cbd4] hover:border-white/20 hover:text-[#f5f3ee]"
                  }`}
                  href={item.href}
                  key={item.href}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      ) : null}
    </div>
  );
}
