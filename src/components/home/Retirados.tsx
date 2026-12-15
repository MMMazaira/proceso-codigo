import Image from "next/image";
import Link from "next/link";
import { contact, diagnosticoTema, home, site, team } from "@/content/site";
import { publicAsset } from "@/lib/assets";
import ContactForm from "../ContactForm";
import { IconoCheck } from "../secciones/base";

// Bloques que estaban en la portada anterior. Ahora están ocultos:
// se muestran solo si en site.ts pones home.sobreMi.show, home.resenas.show, home.clientes.show
// o home.diagnostico.show a true.

export function SobreMi() {
  const s = home.sobreMi;
  const foto = publicAsset(team.people[0].photo);
  return (
    <section aria-labelledby="sobre-mi-title" className="bg-bg">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-16 sm:flex-row sm:px-6 md:py-20">
        {foto && (
          <Image
            src={foto}
            alt={`Retrato de ${team.people[0].name}`}
            width={224}
            height={280}
            className="h-35 w-28 shrink-0 rounded-md object-cover object-top"
          />
        )}
        <div className="max-w-3xl">
          <h2 id="sobre-mi-title" className="text-3xl font-extrabold tracking-tight text-primary">
            {s.titulo}
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-muted">{s.texto}</p>
          <Link href={s.enlace.href} className="mt-4 inline-block font-semibold text-accent underline-offset-4 hover:underline">
            {s.enlace.label} →
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Resenas() {
  const r = home.resenas;
  return (
    <section aria-labelledby="resenas-title" className="bg-paper">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 md:py-20">
        <h2 id="resenas-title" className="text-3xl font-extrabold tracking-tight text-primary">
          {r.titulo}
        </h2>
        {r.citas.map((c) => (
          <figure key={c.autor} className="mt-6">
            <p aria-label="5 de 5 estrellas" className="text-lg tracking-widest text-[#f4b400]">
              ★★★★★
            </p>
            <blockquote className="mt-2 text-lg leading-relaxed text-ink">«{c.texto}»</blockquote>
            <figcaption className="mt-2 text-sm text-muted">{c.autor}</figcaption>
          </figure>
        ))}
        <a
          href={r.enlace}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-block text-sm font-semibold text-accent underline-offset-4 hover:underline"
        >
          Ver todas las reseñas en Google →
        </a>
      </div>
    </section>
  );
}

// Reseñas de clientes reales (home.clientes). Solo aparece con show: true y al menos una reseña.
export function ResenasClientes() {
  const c = home.clientes;
  if (c.lista.length === 0) return null;
  return (
    <section aria-labelledby="clientes-title" className="bg-bg">
      <div className="mx-auto flex max-w-[75rem] flex-col gap-10 px-4 py-16 sm:px-8 md:py-22">
        <h2 id="clientes-title" className="text-[clamp(1.9rem,4vw,2.5rem)] font-bold leading-[1.15] text-primary">
          {c.titulo}
        </h2>
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {c.lista.map((r) => (
            <li key={`${r.nombre}-${r.negocio}`}>
              <figure className="flex h-full flex-col gap-4 rounded-2xl border border-hairline bg-card p-6 sm:p-8">
                <blockquote className="text-lg leading-relaxed text-deep">«{r.texto}»</blockquote>
                <figcaption className="mt-auto text-[0.9375rem] text-copy">
                  <span className="font-semibold text-primary">{r.nombre}</span>
                  <br />
                  {r.negocio} · {r.localidad}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Diagnostico() {
  const d = home.diagnostico;
  return (
    <section id="diagnostico" aria-labelledby="diag-title" className="scroll-mt-28 bg-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:py-20 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div>
          <h2 id="diag-title" className="text-3xl font-extrabold tracking-tight text-primary md:text-4xl">
            {d.titulo}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">{d.texto}</p>
          <ul className="mt-6 space-y-3">
            {d.incluye.map((item) => (
              <li key={item} className="flex gap-3 leading-relaxed text-ink">
                <IconoCheck />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 rounded-md border-l-4 border-teal bg-bg px-4 py-3 font-semibold leading-relaxed text-ink">
            {d.garantia}
          </p>
          <p className="mt-8 leading-relaxed text-ink">
            ¿Prefieres hablar? Llámame al{" "}
            <a href={site.phoneHref} className="font-semibold text-accent underline-offset-4 hover:underline">
              {site.phone}
            </a>
            .
          </p>
        </div>
        <div className="rounded-lg border border-line bg-bg p-6 sm:p-8">
          <ContactForm
            topics={contact.topics}
            defaultTopic={diagnosticoTema}
            submitLabel="Pedir diagnóstico gratuito"
            messageLabel="¿Qué tarea te gustaría no volver a hacer a mano?"
            messagePlaceholder="Por ejemplo: somos un taller de 4 personas y tardamos días en enviar los presupuestos."
          />
        </div>
      </div>
    </section>
  );
}
