import Image from "next/image";
import Link from "next/link";
import { navCta, site } from "@/content/site";
import MenuMovil from "./MenuMovil";
import NavLinks from "./NavLinks";

// Logotipo: símbolo + nombre. "light" usa el nombre en blanco para fondos oscuros.
export function Logo({ variant = "dark", className = "" }: { variant?: "dark" | "light"; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className={variant === "light" ? "rounded-md bg-bg p-1" : ""}>
        <Image
          src="/brand/armartech-mark.png"
          alt=""
          width={50}
          height={32}
          className={variant === "light" ? "h-6 w-auto" : "h-8 w-auto"}
        />
      </span>
      <Image
        src={variant === "light" ? "/brand/armartech-wordmark-light.png" : "/brand/armartech-wordmark.png"}
        alt={site.name}
        width={174}
        height={18}
        className="h-[1.05rem] w-auto sm:h-[1.15rem]"
      />
    </span>
  );
}

export default function Header() {
  return (
    <header className="sticky top-[env(safe-area-inset-top,0px)] z-40 border-b border-hairline bg-bg">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:bg-bg focus:px-3 focus:py-2"
      >
        Saltar al contenido
      </a>
      <div className="relative mx-auto flex h-[4.75rem] max-w-[75rem] items-center justify-between gap-6 px-4 sm:px-8">
        <Link href="/" aria-label={`${site.name}, inicio`} className="shrink-0">
          <Logo />
        </Link>

        <nav aria-label="Menú principal" className="hidden items-center gap-6 lg:flex">
          <NavLinks variant="desktop" />
          <Link
            href={navCta.href}
            className="whitespace-nowrap rounded-lg bg-primary px-5 py-3 text-[0.9375rem] font-semibold text-bg hover:bg-primary-dark"
          >
            {navCta.label}
          </Link>
        </nav>

        <MenuMovil />
      </div>
    </header>
  );
}
