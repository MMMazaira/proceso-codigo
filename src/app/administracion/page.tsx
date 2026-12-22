import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { Encabezado, EnlaceFlecha, Lista, Seccion, euros } from "@/components/secciones/base";
import {
  CabeceraPagina,
  CierreContacto,
  Comparativa,
  Pasos,
  PreguntasFrecuentes,
  RejillaOfertas,
  faqJsonLd,
} from "@/components/secciones/bloques";
import { administracion as a } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: a.seo.title },
  description: a.seo.description,
  alternates: { canonical: "/administracion" },
};

export default function AdministracionPage() {
  return (
    <PageShell>
      <CabeceraPagina
        antetitulo={a.hero.antetitulo}
        titulo={a.hero.titulo}
        tituloDestacado={a.hero.tituloDestacado}
        texto={a.hero.texto}
        botones={a.hero.botones}
      />

      <Seccion id="servicios" tono="marino" labelledBy="servicios-titulo" className="flex flex-col gap-10">
        <Encabezado id="servicios-titulo" antetitulo={a.servicios.antetitulo} titulo={a.servicios.titulo} tono="marino" />
        <div className="grid gap-6 md:grid-cols-2">
          {a.servicios.tarjetas.map((t) => (
            <div key={t.titulo} className="flex flex-col gap-4 rounded-2xl bg-primary-soft p-6 sm:p-8">
              <h3 className="text-[1.625rem] font-bold">{t.titulo}</h3>
              <p className="leading-relaxed text-haze">{t.texto}</p>
              <Lista items={t.items} icono="punto" className="text-bg" />
              {t.nota && <p className="mt-auto border-t border-primary pt-4 text-[0.9375rem] leading-relaxed text-haze">{t.nota}</p>}
              {t.enlace && (
                <p>
                  <EnlaceFlecha href={t.enlace.href} claro>
                    {t.enlace.label}
                  </EnlaceFlecha>
                </p>
              )}
            </div>
          ))}
        </div>
      </Seccion>

      <Seccion id="ahorro" labelledBy="ahorro-titulo" className="flex flex-col gap-10">
        <Encabezado id="ahorro-titulo" titulo={a.ahorro.titulo} texto={a.ahorro.texto} />
        <Comparativa antes={a.ahorro.antes} despues={a.ahorro.despues} iconos={false} />
      </Seccion>

      {/* Ancla antigua (#bonos) para no romper enlaces: lleva a los planes */}
      <span id="bonos" aria-hidden="true" className="block scroll-mt-24" />
      <Seccion id="planes" tono="claro" labelledBy="planes-titulo" className="flex flex-col gap-10">
        <Encabezado id="planes-titulo" titulo={a.planes.titulo} texto={a.planes.texto} />
        <RejillaOfertas ofertas={a.planes.lista} />
        <div className="-mt-4 flex max-w-[54rem] flex-col gap-2">
          <p className="text-sm leading-normal text-grey">{a.planes.nota}</p>
          <p className="text-[0.9375rem] font-semibold leading-normal text-deep">{a.planes.gestoria}</p>
        </div>
        {/* Lo que no entra en ningún plan */}
        <div className="flex flex-col gap-3 rounded-2xl border border-hairline bg-bg p-6 sm:p-8">
          <h3 className="text-lg font-bold text-primary">{a.planes.noIncluye.titulo}</h3>
          <Lista items={a.planes.noIncluye.items} icono="aspa" className="text-[0.9375rem] text-copy" />
        </div>
        {/* Solo el panel, sin plan */}
        <div className="flex flex-col gap-3 rounded-2xl border border-hairline bg-bg p-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
          <div className="flex flex-col gap-1">
            <h3 className="text-lg font-bold text-primary">{a.planes.soloPanel.titulo}</h3>
            <p className="leading-relaxed text-copy">{a.planes.soloPanel.texto}</p>
          </div>
          <p className="shrink-0">
            <EnlaceFlecha href={a.planes.soloPanel.enlace.href}>{a.planes.soloPanel.enlace.label}</EnlaceFlecha>
          </p>
        </div>
        {a.planes.precioHora !== null && (
          <p className="text-[0.9375rem] text-copy">
            {a.planes.notaHoras} {euros(a.planes.precioHora)}/hora.
          </p>
        )}
      </Seccion>

      {/* Lo que llevo yo y lo que sigue con la gestoría */}
      <Seccion id="gestoria" labelledBy="gestoria-titulo" className="flex flex-col gap-10">
        <Encabezado id="gestoria-titulo" titulo={a.gestoria.titulo} texto={a.gestoria.texto} />
        <Comparativa antes={a.gestoria.antes} despues={a.gestoria.despues} iconos={false} />
      </Seccion>

      <Seccion id="empezar" tono="claro" labelledBy="empezar-titulo" className="flex flex-col gap-10">
        <Encabezado id="empezar-titulo" titulo={a.empezar.titulo} />
        <Pasos pasos={a.empezar.pasos} />
      </Seccion>

      <Seccion id="preguntas" labelledBy="preguntas-titulo" className="flex flex-col gap-10">
        <Encabezado id="preguntas-titulo" titulo={a.preguntas.titulo} />
        <PreguntasFrecuentes preguntas={a.preguntas.lista} />
      </Seccion>

      <CierreContacto cierre={a.cierre} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(a.preguntas.lista)) }}
      />
    </PageShell>
  );
}
