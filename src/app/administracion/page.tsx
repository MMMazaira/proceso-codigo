import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { Encabezado, Lista, Seccion, euros } from "@/components/secciones/base";
import { CabeceraPagina, CierreContacto, Comparativa, TarjetaOferta } from "@/components/secciones/bloques";
import { administracion as a, notaIva } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: a.seo.title },
  description: a.seo.description,
  alternates: { canonical: "/administracion" },
};

export default function AdministracionPage() {
  return (
    <PageShell>
      <CabeceraPagina antetitulo={a.hero.antetitulo} titulo={a.hero.titulo} texto={a.hero.texto} botones={a.hero.botones} />

      <Seccion id="servicios" tono="marino" labelledBy="servicios-titulo" className="flex flex-col gap-10">
        <Encabezado id="servicios-titulo" antetitulo={a.servicios.antetitulo} titulo={a.servicios.titulo} tono="marino" />
        <div className="grid gap-6 md:grid-cols-2">
          {a.servicios.tarjetas.map((t) => (
            <div key={t.titulo} className="flex flex-col gap-4 rounded-2xl bg-primary-soft p-6 sm:p-8">
              <h3 className="text-[1.625rem] font-bold">{t.titulo}</h3>
              <p className="leading-relaxed text-haze">{t.texto}</p>
              <Lista items={t.items} icono="punto" className="text-bg" />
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
        <p className="text-[0.9375rem] text-copy">
          {a.bonos.precioHora !== null && (
            <>
              {a.bonos.notaHoras} {euros(a.bonos.precioHora)}/hora.{" "}
            </>
          )}
          {notaIva}
        </p>
      </Seccion>

      <CierreContacto cierre={a.cierre} />
    </PageShell>
  );
}
