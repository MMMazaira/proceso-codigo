import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { Antetitulo, Boton, Encabezado, EnlaceFlecha, Seccion } from "@/components/secciones/base";
import { CabeceraPagina, CierreContacto, TarjetaOferta } from "@/components/secciones/bloques";
import { consultoria as c, notaIva } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: c.seo.title },
  description: c.seo.description,
  alternates: { canonical: "/consultoria" },
};

export default function ConsultoriaPage() {
  const s = c.servicios;
  return (
    <PageShell>
      <CabeceraPagina antetitulo={c.hero.antetitulo} titulo={c.hero.titulo} tituloDestacado={c.hero.tituloDestacado} texto={c.hero.texto} botones={c.hero.botones} />

      <Seccion id="servicios" labelledBy="servicios-titulo" className="flex flex-col gap-10">
        <Encabezado id="servicios-titulo" antetitulo={s.antetitulo} titulo={s.titulo} texto={s.texto} />
        <div className="grid items-start gap-6 md:grid-cols-2">
          {s.lista.map((o) => (
            <TarjetaOferta key={o.titulo} oferta={o} fondo="gris" fondoDestacado="turquesa" />
          ))}
        </div>
        <p className="-mt-4 text-[1.0625rem]">
          <EnlaceFlecha href={s.enlaceBonos.href}>{s.enlaceBonos.label}</EnlaceFlecha>
        </p>

        {/* Lean en planta */}
        <div className="flex flex-col gap-6 rounded-2xl bg-primary px-6 py-7 text-bg sm:px-8 md:flex-row md:items-center md:justify-between">
          <div className="flex min-w-0 flex-col gap-2 md:max-w-[46rem]">
            <Antetitulo tono="marino">{s.lean.antetitulo}</Antetitulo>
            <h3 className="text-2xl font-bold">{s.lean.titulo}</h3>
            <p className="leading-relaxed text-haze">{s.lean.texto}</p>
          </div>
          <Boton href={s.lean.boton.href} variante="turquesa" className="shrink-0 py-3.5! text-base!">
            {s.lean.boton.label}
          </Boton>
        </div>
        <p className="text-[0.9375rem] text-copy">{notaIva}</p>
      </Seccion>

      <CierreContacto cierre={c.cierre} />
    </PageShell>
  );
}
