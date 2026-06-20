"use client";

import Link from "next/link";
import { FOOTER_CATEGORIES, NAV_LINKS } from "@/lib/constants";
import { resolveNavHref } from "@/lib/nav";
import { useAuth } from "@/components/auth-provider";

export function FooterQuickLinks() {
  const { user } = useAuth();

  return (
    <ul className="space-y-2">
      {NAV_LINKS.map((link) => (
        <li key={link.href}>
          <Link
            href={resolveNavHref(link, !!user)}
            className="text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function FooterCategories() {
  return (
    <ul className="space-y-2">
      {FOOTER_CATEGORIES.map((cat) => (
        <li key={cat}>
          <Link
            href={`/lectures?category=${cat}`}
            className="text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            {cat}
          </Link>
        </li>
      ))}
    </ul>
  );
}
