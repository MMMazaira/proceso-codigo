import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { Antetitulo, Boton, Encabezado, EnlaceFlecha, Precio, Seccion } from "@/components/secciones/base";
import {
  CabeceraPagina,
  CierreContacto,
  Pasos,
  PreguntasFrecuentes,
  TarjetaOferta,
  faqJsonLd,
} from "@/components/secciones/bloques";
import { formacion as f, recursosVisibles } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: f.seo.title },
  description: f.seo.description,
  alternates: { canonical: "/formacion" },
};

export default function FormacionPage() {
  // Sin recursos visibles se ocultan la sección y su botón
  const hayRecursos = recursosVisibles.length > 0;
  const botones = [
    f.hero.boton,
    ...(hayRecursos ? [{ ...f.hero.botonRecursos, variante: "borde" as const }] : []),
  ];

  return (
    <PageShell>
      <CabeceraPagina antetitulo={f.hero.antetitulo} titulo={f.hero.titulo} tituloDestacado={f.hero.tituloDestacado} texto={f.hero.texto} botones={botones} />

      <Seccion id="talleres" labelledBy="talleres-titulo" className="flex flex-col gap-9">
        <Encabezado id="talleres-titulo" antetitulo={f.talleres.antetitulo} titulo={f.talleres.titulo} texto={f.talleres.texto} />
        <div className="grid items-start gap-6 md:grid-cols-2">
          {f.talleres.lista.map((o) => (
            <TarjetaOferta key={o.titulo} oferta={o} />
          ))}
        </div>
      </Seccion>

      {/* Formación técnica: temas y cómo se prepara el curso */}
      <Seccion id="tecnica" tono="claro" labelledBy="tecnica-titulo" className="flex flex-col gap-10">
        <Encabezado
          id="tecnica-titulo"
          antetitulo={f.tecnica.antetitulo}
          titulo={f.tecnica.titulo}
          texto={f.tecnica.texto}
          className="max-w-[50rem]"
        />
        <ul className="grid gap-5 md:grid-cols-3">
          {f.tecnica.temas.map((t) => (
            <li key={t.titulo} className="flex flex-col gap-2 rounded-[14px] border border-hairline bg-bg p-6">
              <h3 className="text-[1.1875rem] font-bold text-primary">{t.titulo}</h3>
              <p className="text-[0.9375rem] leading-relaxed text-copy">{t.texto}</p>
            </li>
          ))}
        </ul>
        <Pasos pasos={f.tecnica.pasos} />
        <div>
          <Boton href={f.tecnica.boton.href}>{f.tecnica.boton.label}</Boton>
        </div>
      </Seccion>

      <Seccion id="plan" tono="marino" labelledBy="plan-titulo">
        <div className="flex flex-col gap-10 md:flex-row md:items-center">
          <div className="flex min-w-0 flex-1 flex-col gap-3.5">
            <Antetitulo tono="marino">{f.plan.antetitulo}</Antetitulo>
            <h2 id="plan-titulo" className="text-[clamp(1.8rem,4vw,2.25rem)] font-bold leading-[1.15]">
              {f.plan.titulo}
            </h2>
            <p className="text-[1.0625rem] leading-relaxed text-haze">{f.plan.texto}</p>
          </div>
          <div className="flex flex-col gap-3 md:w-72">
            <Precio precio={f.plan.precio} unidad={f.plan.unidad} claro className="text-[2.5rem]" />
            <Boton href={f.plan.boton.href} variante="turquesa">
              {f.plan.boton.label}
            </Boton>
          </div>
        </div>
      </Seccion>

      {hayRecursos && (
        <Seccion id="recursos" tono="claro" labelledBy="recursos-titulo" className="flex flex-col gap-9">
          <Encabezado id="recursos-titulo" antetitulo={f.recursos.antetitulo} titulo={f.recursos.titulo} texto={f.recursos.texto} />
          <ul className={`grid gap-6 ${recursosVisibles.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
            {recursosVisibles.map((r) => (
              <li key={r.titulo} className="flex flex-col gap-3 rounded-2xl bg-bg p-7">
                <p className="self-start rounded-full bg-chip px-2.5 py-1 text-[0.8125rem] font-semibold text-accent">{r.tipo}</p>
                <h3 className="text-xl font-bold text-primary">{r.titulo}</h3>
                <p className="text-[0.9375rem] leading-normal text-copy">{r.texto}</p>
                <p className="mt-auto">
                  <EnlaceFlecha href={r.url}>{r.accion}</EnlaceFlecha>
                </p>
              </li>
            ))}
          </ul>
        </Seccion>
      )}

      <Seccion className="grid gap-8 md:grid-cols-2 md:py-16!">
        {f.extra.map((e) => (
          <div key={e.titulo} className="flex flex-col gap-2">
            <h3 className="text-[1.375rem] font-bold text-primary">{e.titulo}</h3>
            <p className="leading-relaxed text-copy">{e.texto}</p>
            {e.enlace && (
              <p>
                <EnlaceFlecha href={e.enlace.href}>{e.enlace.label}</EnlaceFlecha>
              </p>
            )}
          </div>
        ))}
      </Seccion>

      <Seccion id="preguntas" tono="claro" labelledBy="preguntas-titulo" className="flex flex-col gap-10">
        <Encabezado id="preguntas-titulo" titulo={f.preguntas.titulo} />
        <PreguntasFrecuentes preguntas={f.preguntas.lista} />
      </Seccion>

      <CierreContacto cierre={f.cierre} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(f.preguntas.lista)) }}
      />
    </PageShell>
  );
}
