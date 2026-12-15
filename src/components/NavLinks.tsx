"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/content/site";

// Enlaces del menú con la página actual marcada (aria-current).
export default function NavLinks({ variant, onNavigate }: { variant: "desktop" | "mobile"; onNavigate?: () => void }) {
  const pathname = usePathname();
  const isActive = (href: string) => !href.includes("#") && (pathname === href || pathname?.startsWith(`${href}/`));

  return (
    <ul
      className={
        variant === "desktop"
          ? "flex items-center gap-6 whitespace-nowrap text-[0.9375rem] font-medium"
          : "flex flex-col text-lg font-medium"
      }
    >
      {nav.map((item) => {
        const active = isActive(item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={
                variant === "desktop"
                  ? `border-b-2 pb-1 ${active ? "border-accent font-bold text-accent" : "border-transparent text-deep hover:text-accent"}`
                  : `block border-b border-hairline py-3.5 ${active ? "font-bold text-accent" : "text-deep"}`
              }
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
