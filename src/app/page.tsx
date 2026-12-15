import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import CalculadoraCostes from "@/components/CalculadoraCostes";
import {
  Antetitulo,
  Boton,
  Encabezado,
  EnlaceFlecha,
  FotoAro,
  IconoCheck,
  Seccion,
  TituloDosPartes,
  euros,
} from "@/components/secciones/base";
import { CierreContacto, Comparativa, Pasos } from "@/components/secciones/bloques";
import { Diagnostico, Resenas, ResenasClientes, SobreMi } from "@/components/home/Retirados";
import { home, notaIva, site } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: home.seo.title },
  description: home.seo.description,
  alternates: { canonical: "/" },
};

// Datos estructurados: el negocio y la persona que lo lleva
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${site.url}/#negocio`,
      name: "Armartech",
      url: site.url,
      telephone: "+34 656 33 25 68",
      email: "info@armartechweb.com",
      address: { "@type": "PostalAddress", addressLocality: "Piera", addressRegion: "Barcelona", addressCountry: "ES" },
      areaServed: [
        { "@type": "AdministrativeArea", name: "Anoia" },
        { "@type": "AdministrativeArea", name: "Baix Llobregat" },
      ],
      founder: { "@id": `${site.url}/#marianela` },
    },
    {
      "@type": "Person",
      "@id": `${site.url}/#marianela`,
      name: "Marianela Marín",
      worksFor: { "@id": `${site.url}/#negocio` },
    },
  ],
};

export default function Home() {
  const { hero, antes, calculadora, servicios, guia, como, persona, equipo, quien } = home;
  const { antetitulo: calcAntetitulo, titulo: calcTitulo, texto: calcTexto, ...calcDatos } = calculadora;
  return (
    <PageShell>
      {/* Hero: texto a la izquierda, foto a la derecha (debajo en móvil) */}
      <section id="inicio" aria-labelledby="titulo-pagina" className="bg-paper">
        <div className="mx-auto grid max-w-[75rem] items-center gap-14 px-4 pb-20 pt-14 sm:px-8 md:pt-18 lg:grid-cols-[1.35fr_1fr]">
          <div className="flex min-w-0 flex-col gap-6">
            <Antetitulo>{hero.antetitulo}</Antetitulo>
            <h1
              id="titulo-pagina"
              className="text-[clamp(2.4rem,6.5vw,3.75rem)] font-bold leading-[1.05] tracking-[-0.02em] text-primary"
            >
              <TituloDosPartes titulo={hero.titulo} destacado={hero.tituloDestacado} />
            </h1>
            <p className="max-w-[35rem] text-lg leading-relaxed text-copy md:text-xl">{hero.texto}</p>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Boton href={hero.botonPrincipal.href}>{hero.botonPrincipal.label}</Boton>
              <Boton href={hero.botonSecundario.href} variante="borde">
                {hero.botonSecundario.label}
              </Boton>
            </div>
            <ul className="flex flex-col gap-2.5 text-[0.9375rem] text-copy sm:flex-row sm:flex-wrap sm:gap-x-5">
              {hero.ventajas.map((v) => (
                <li key={v} className="flex items-center gap-2">
                  <IconoCheck size={18} className="mt-0! text-accent" />
                  {v}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative mx-auto w-full max-w-[28.75rem]">
            <FotoAro priority sizes="(min-width: 1024px) 460px, 90vw" />
            <div className="absolute -bottom-6 left-0 max-w-[16.25rem] rounded-[14px] bg-bg px-5 py-4 shadow-[0_10px_30px_rgb(7_43_74/0.18)] sm:-left-4">
              <p className="font-bold text-primary">{hero.tarjeta.nombre}</p>
              <p className="mt-1 text-sm leading-snug text-copy">{hero.tarjeta.texto}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Hoy / Con Armartech */}
      <Seccion id="antes" labelledBy="antes-titulo" className="flex flex-col gap-10">
        <Encabezado id="antes-titulo" titulo={antes.titulo} />
        <Comparativa antes={antes.hoy} despues={antes.con} />
        <div className="flex max-w-[54rem] flex-col gap-4 border-t border-hairline pt-8">
          <p className="text-[1.1875rem] leading-relaxed text-copy">{antes.remate}</p>
          <p className="text-[0.9375rem]">
            <EnlaceFlecha href={antes.enlace.href}>{antes.enlace.label}</EnlaceFlecha>
          </p>
        </div>
      </Seccion>

      {/* Servicios */}
      <Seccion id="servicios" tono="marino" labelledBy="servicios-titulo" className="flex flex-col gap-10">
        <Encabezado id="servicios-titulo" antetitulo={servicios.antetitulo} titulo={servicios.titulo} tono="marino" />
        <ul className="grid gap-6 md:grid-cols-3">
          {servicios.tarjetas.map((t, i) => (
            <li key={t.titulo}>
              <Link
                href={t.enlace.href}
                className="group flex h-full flex-col gap-3.5 rounded-2xl bg-primary-soft p-6 text-bg transition-colors hover:bg-[#114672] sm:p-8"
              >
                <span className="font-display text-[1.75rem] font-bold text-teal">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-[1.625rem] font-bold leading-tight">{t.titulo}</h3>
                <span className="leading-relaxed text-haze">{t.texto}</span>
                <span className="mt-2 font-display text-xl font-bold">
                  Desde {euros(t.desde)}
                  {t.unidad}
                </span>
                <span className="mt-auto pt-2 font-semibold text-teal group-hover:underline underline-offset-4">
                  {t.enlace.label} →
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="text-[0.9375rem] text-haze">{notaIva}</p>
      </Seccion>

      {/* Calculadora de costes de la oficina */}
      <Seccion id="calculadora" labelledBy="calculadora-titulo" className="flex flex-col gap-10">
        <Encabezado id="calculadora-titulo" antetitulo={calcAntetitulo} titulo={calcTitulo} texto={calcTexto} />
        <CalculadoraCostes datos={calcDatos} />
      </Seccion>

      {/* Guía rápida */}
      <Seccion id="guia" tono="claro" labelledBy="guia-titulo" className="flex flex-col gap-10">
        <Encabezado id="guia-titulo" antetitulo={guia.antetitulo} titulo={guia.titulo} texto={guia.texto} />
        <ul className="grid gap-3.5 md:grid-cols-2 lg:grid-cols-3">
          {guia.frases.map((f) => (
            <li key={f.frase}>
              <Link
                href={f.href}
                className="group flex h-full flex-col gap-1.5 rounded-xl border border-hairline bg-bg px-6 py-5 hover:border-accent"
              >
                <span className="text-[1.0625rem] italic leading-snug text-deep">«{f.frase}»</span>
                <span className="text-[0.9375rem] font-semibold text-accent group-hover:underline underline-offset-4">
                  {f.servicio} →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Seccion>

      {/* Cómo trabajo */}
      <Seccion id="como" labelledBy="como-titulo" className="flex flex-col gap-10">
        <Encabezado id="como-titulo" antetitulo={como.antetitulo} titulo={como.titulo} />
        <Pasos pasos={como.pasos} />
      </Seccion>

      {/* En persona */}
      <Seccion id="persona" tono="marino" labelledBy="persona-titulo" className="flex flex-col gap-10">
        <Encabezado
          id="persona-titulo"
          antetitulo={persona.antetitulo}
          titulo={persona.titulo}
          texto={persona.texto}
          tono="marino"
          className="max-w-[50rem]"
        />
        <ul className="grid gap-5 md:grid-cols-3">
          {persona.tarjetas.map((t) => (
            <li key={t.titulo} className="flex flex-col gap-2 rounded-[14px] bg-primary-soft p-6">
              <h3 className="text-[1.1875rem] font-bold">{t.titulo}</h3>
              <p className="text-[0.9375rem] leading-relaxed text-haze">{t.texto}</p>
            </li>
          ))}
        </ul>
      </Seccion>

      {/* Todo coordinado */}
      <Seccion id="equipo" labelledBy="equipo-titulo" className="flex flex-col gap-10">
        <Encabezado
          id="equipo-titulo"
          antetitulo={equipo.antetitulo}
          titulo={equipo.titulo}
          texto={equipo.texto}
          className="max-w-[50rem]"
        />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {equipo.tarjetas.map((t) => (
            <li key={t.titulo} className="flex flex-col gap-2 rounded-[14px] border border-hairline p-6">
              <h3 className="text-[1.1875rem] font-bold text-primary">{t.titulo}</h3>
              <p className="text-[0.9375rem] leading-relaxed text-copy">{t.texto}</p>
              <p className="mt-1 text-sm font-semibold text-accent">{t.quien}</p>
            </li>
          ))}
        </ul>
      </Seccion>

      {/* Quién hay detrás: foto arriba en móvil, a la izquierda en ordenador */}
      <Seccion id="sobre-mi" tono="claro" labelledBy="sobre-mi-titulo">
        <div className="flex flex-col items-center gap-12 md:flex-row md:gap-14">
          <FotoAro sizes="(min-width: 768px) 320px, 70vw" className="w-full max-w-[17rem] shrink-0 md:max-w-[20rem]" />
          <div className="flex min-w-0 flex-col gap-4.5">
            <h2
              id="sobre-mi-titulo"
              className="font-sans text-sm font-semibold uppercase tracking-[0.06em] text-accent"
            >
              {quien.titulo}
            </h2>
            <p className="font-display text-[clamp(1.75rem,4vw,2.25rem)] font-bold leading-[1.2] text-primary">{quien.cita}</p>
            {quien.parrafos.map((t) => (
              <p key={t} className="text-lg leading-relaxed text-copy">
                {t}
              </p>
            ))}
            <p className="text-[1.0625rem]">
              <EnlaceFlecha href={quien.enlace.href}>{quien.enlace.label}</EnlaceFlecha>
            </p>
          </div>
        </div>
      </Seccion>

      {/* Bloques retirados (show: false en site.ts) */}
      {home.sobreMi.show && <SobreMi />}
      {home.resenas.show && <Resenas />}
      {home.clientes.show && home.clientes.lista.length > 0 && <ResenasClientes />}
      {home.diagnostico.show && <Diagnostico />}

      <CierreContacto cierre={home.cierre} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </PageShell>
  );
}
