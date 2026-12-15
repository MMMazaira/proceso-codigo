"use client";

import Link from "next/link";
import { useState } from "react";
import { navCta } from "@/content/site";
import NavLinks from "./NavLinks";

// Menú hamburguesa para móvil y tableta (por debajo de 1024 px)
export default function MenuMovil() {
  const [abierto, setAbierto] = useState(false);
  const cerrar = () => setAbierto(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={abierto}
        aria-controls="menu-movil"
        aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
        onClick={() => setAbierto((v) => !v)}
        className="flex h-11 w-11 items-center justify-center rounded-lg text-primary hover:bg-paper"
      >
        <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          {abierto ? <path d="M18 6 6 18M6 6l12 12" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>

      <nav
        id="menu-movil"
        aria-label="Menú principal"
        hidden={!abierto}
        className="absolute inset-x-0 top-full border-b border-hairline bg-bg px-4 pb-6 shadow-[0_12px_24px_-12px_rgb(7_43_74/0.25)] sm:px-8"
      >
        <NavLinks variant="mobile" onNavigate={cerrar} />
        <Link
          href={navCta.href}
          onClick={cerrar}
          className="mt-5 block rounded-lg bg-primary px-5 py-3.5 text-center font-semibold text-bg hover:bg-primary-dark"
        >
          {navCta.label}
        </Link>
      </nav>
    </div>
  );
}
