import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { Encabezado, EnlaceFlecha, Lista, Seccion, euros } from "@/components/secciones/base";
import {
  CabeceraPagina,
  CierreContacto,
  Comparativa,
  Pasos,
  PreguntasFrecuentes,
  TarjetaOferta,
  faqJsonLd,
} from "@/components/secciones/bloques";
import { administracion as a, notaIva } from "@/content/site";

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

      <Seccion id="bonos" tono="claro" labelledBy="bonos-titulo" className="flex flex-col gap-10">
        <Encabezado id="bonos-titulo" titulo={a.bonos.titulo} texto={a.bonos.texto} />
        <div className="grid gap-6 md:grid-cols-3">
          {a.bonos.lista.map((b) => (
            <TarjetaOferta key={b.titulo} oferta={b} />
          ))}
        </div>
        <p className="-mt-4 max-w-[54rem] text-sm leading-normal text-grey">{a.bonos.nota}</p>
        {/* Solo el panel, sin bono */}
        <div className="flex flex-col gap-3 rounded-2xl border border-hairline bg-bg p-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
          <div className="flex flex-col gap-1">
            <h3 className="text-lg font-bold text-primary">{a.bonos.soloPanel.titulo}</h3>
            <p className="leading-relaxed text-copy">{a.bonos.soloPanel.texto}</p>
          </div>
          <p className="shrink-0">
            <EnlaceFlecha href={a.bonos.soloPanel.enlace.href}>{a.bonos.soloPanel.enlace.label}</EnlaceFlecha>
          </p>
        </div>
        <p className="text-[0.9375rem] text-copy">
          {a.bonos.precioHora !== null && (
            <>
              {a.bonos.notaHoras} {euros(a.bonos.precioHora)}/hora.{" "}
            </>
          )}
          {notaIva}
        </p>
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
