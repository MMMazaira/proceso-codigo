import Link from "next/link";
import CookieSettingsLink from "./CookieSettingsLink";
import { footer, site } from "@/content/site";
import { Logo } from "./Header";

export default function Footer() {
  const year = new Date().getFullYear();
  const enlace = "hover:text-bg hover:underline underline-offset-4";
  return (
    <footer className="bg-night text-sm text-haze">
      <div className="mx-auto flex max-w-[75rem] flex-col gap-6 px-4 py-10 sm:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-3">
            <Link href="/" aria-label={`${site.name}, inicio`} className="self-start">
              <Logo variant="light" />
            </Link>
            <p>
              <strong className="text-bg">{site.name}</strong> · {footer.lema}
            </p>
          </div>
          <div className="flex flex-col gap-1 md:items-end">
            <p>{footer.zona}</p>
            <p>
              <a href={`mailto:${site.email}`} className={enlace}>
                {site.email}
              </a>{" "}
              ·{" "}
              <a href={site.phoneHref} className={enlace}>
                {site.phone}
              </a>
            </p>
          </div>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 border-t border-bg/15 pt-6">
          {footer.enlaces.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className={enlace}>
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <CookieSettingsLink className={enlace} />
          </li>
          <li>
            © {year} {site.name}
          </li>
        </ul>
      </div>
    </footer>
  );
}
