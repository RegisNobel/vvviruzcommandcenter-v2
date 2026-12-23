"use client";

import Link from "next/link";
import {usePathname} from "next/navigation";

import {PublicDesktopMoreNav} from "@/components/public-desktop-more-nav";

type NavItem = {
  href: string;
  label: string;
};

function isActiveRoute(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function PublicDesktopNav({
  moreItems,
  moreLabel,
  primaryItems
}: {
  moreItems: NavItem[];
  moreLabel: string;
  primaryItems: NavItem[];
}) {
  const pathname = usePathname();

  return (
    <nav aria-label="Public navigation" className="hidden items-center gap-1.5 lg:flex">
      {primaryItems.map((item) => {
        const isActive = isActiveRoute(pathname, item.href);
        return (
          <Link
            aria-current={isActive ? "page" : undefined}
            className={`public-nav-link ${isActive ? "public-nav-link-active" : ""}`}
            href={item.href}
            key={item.href}
          >
            {item.label}
          </Link>
        );
      })}
      {moreItems.length ? (
        <PublicDesktopMoreNav items={moreItems} label={moreLabel} />
      ) : null}
    </nav>
  );
}
