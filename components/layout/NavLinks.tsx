"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/lib/nav";

interface NavLinksProps {
  onNavigate?: () => void;
  className?: string;
  linkClassName?: string;
  activeLinkClassName?: string;
}

export default function NavLinks({
  onNavigate,
  className = "flex items-center gap-8",
  linkClassName = "font-body text-base text-ink/75 hover:text-brand transition-colors duration-200",
  activeLinkClassName = "font-body text-base text-brand font-semibold",
}: NavLinksProps) {
  const pathname = usePathname();

  return (
    <nav className={className} aria-label="Navegación principal">
      {NAV_LINKS.map((link) => {
        const isActive = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            onClick={onNavigate}
            className={isActive ? activeLinkClassName : linkClassName}
            aria-current={isActive ? "page" : undefined}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
