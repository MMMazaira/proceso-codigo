import { contactoDirecto, type Cierre, type Enlace as EnlaceT, type Oferta, type Paso, type Pregunta } from "@/content/site";
import { Antetitulo, Boton, EnlaceFlecha, Lista, Precio, Seccion, TituloDosPartes } from "./base";

// Bloques de sección que se repiten entre páginas.

// Cabecera de página: antetítulo, H1, texto y botones (fondo claro, columna estrecha).
// También la usa PageIntro en las páginas interiores (blog, contacto, servicios…).
export function CabeceraPagina({
  antetitulo,
  titulo,
  tituloDestacado,
  texto,
  botones = [],
}: {
  antetitulo?: string;
  titulo: string;
  tituloDestacado?: string;
  texto?: string;
  botones?: (EnlaceT & { variante?: "principal" | "borde" })[];
}) {
  return (
    <section aria-labelledby="titulo-pagina" className="bg-paper">
      <div className="mx-auto flex max-w-[55rem] flex-col gap-5 px-4 py-14 sm:px-8 md:py-18">
        {antetitulo && <Antetitulo>{antetitulo}</Antetitulo>}
        <h1
          id="titulo-pagina"
          className="text-[clamp(2.3rem,6vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.02em] text-primary"
        >
          <TituloDosPartes titulo={titulo} destacado={tituloDestacado} />
        </h1>
        {texto && <p className="text-lg leading-relaxed text-copy md:text-xl">{texto}</p>}
        {botones.length > 0 && (
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {botones.map((b) => (
              <Boton key={b.href} href={b.href} variante={b.variante ?? "principal"}>
                {b.label}
              </Boton>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

// Dos columnas: «antes» (gris, con aspas) y «después» (turquesa, con checks)
export function Comparativa({
  antes,
  despues,
  iconos = true,
}: {
  antes: { titulo: string; items: string[] };
  despues: { titulo: string; items: string[] };
  iconos?: boolean;
}) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="flex flex-col gap-4.5 rounded-2xl border border-hairline bg-card p-6 sm:p-8">
        <h3 className="text-[1.375rem] font-bold text-grey">{antes.titulo}</h3>
        <Lista items={antes.items} icono={iconos ? "aspa" : "punto"} className="text-copy" />
      </div>
      <div className="flex flex-col gap-4.5 rounded-2xl border-2 border-accent bg-accent-soft p-6 sm:p-8">
        <h3 className="text-[1.375rem] font-bold text-accent">{despues.titulo}</h3>
        <Lista items={despues.items} icono={iconos ? "check" : "punto"} className="text-deep" />
      </div>
    </div>
  );
}

// Tarjeta con precio: bonos, servicios de consultoría y talleres
export function TarjetaOferta({
  oferta,
  fondo = "blanco",
  fondoDestacado = "blanco",
}: {
  oferta: Oferta;
  fondo?: "blanco" | "gris";
  fondoDestacado?: "blanco" | "turquesa";
}) {
  const o = oferta;
  const caja = o.destacado
    ? `border-2 border-accent ${fondoDestacado === "turquesa" ? "bg-accent-soft" : "bg-bg"}`
    : `border border-hairline ${fondo === "gris" ? "bg-card" : "bg-bg"}`;
  return (
    <div className={`flex flex-col gap-3.5 rounded-2xl p-6 sm:p-8 ${caja}`}>
      {o.etiqueta && (
        <p className="self-start rounded-full bg-accent px-2.5 py-1 text-[0.8125rem] font-semibold text-bg">{o.etiqueta}</p>
      )}
      {o.antetitulo && (
        <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.06em] text-accent">{o.antetitulo}</p>
      )}
      <h3 className="text-2xl font-bold text-primary">{o.titulo}</h3>
      <Precio precio={o.precio} unidad={o.unidad} className={o.horas ? "text-4xl" : "text-[2rem]"} />
      {o.horas && <p className="font-semibold text-accent">{o.horas}</p>}
      <p className="leading-relaxed text-copy">{o.texto}</p>
      {o.remate && <p className="text-[0.9375rem] font-semibold leading-normal text-deep">{o.remate}</p>}
      {o.listas?.map((l) => (
        <div key={l.titulo} className="flex flex-col gap-2">
          <p className="text-[0.9375rem] font-bold text-primary">{l.titulo}</p>
          <Lista items={l.items} icono="punto" className="text-[0.9375rem] text-copy" />
        </div>
      ))}
      {o.nota && <p className="text-sm leading-normal text-grey">{o.nota}</p>}
      {o.enlace && (
        <p className="mt-auto pt-1">
          <EnlaceFlecha href={o.enlace.href}>{o.enlace.label}</EnlaceFlecha>
        </p>
      )}
    </div>
  );
}

// Llamada final: título y texto a la izquierda; teléfono y correo a la derecha
export function CierreContacto({ cierre }: { cierre: Cierre }) {
  return (
    <Seccion id="contacto" tono="marino" labelledBy="cierre-titulo">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex min-w-0 flex-col gap-3 lg:max-w-[42rem]">
          {cierre.antetitulo && <Antetitulo tono="marino">{cierre.antetitulo}</Antetitulo>}
          <h2 id="cierre-titulo" className="text-[clamp(1.8rem,4vw,2.375rem)] font-bold leading-[1.15]">
            {cierre.titulo}
          </h2>
          <p className="text-lg leading-normal text-haze">{cierre.texto}</p>
        </div>
        <div className="flex flex-col gap-3 lg:w-80">
          <Boton href={contactoDirecto.telefono.href} variante="turquesa">
            {contactoDirecto.telefono.label}
          </Boton>
          <Boton href={contactoDirecto.email.href} variante="bordeClaro" className="break-all">
            {contactoDirecto.email.label}
          </Boton>
        </div>
      </div>
    </Seccion>
  );
}

// Pasos numerados (01, 02…) en columnas; en móvil, uno debajo de otro
export function Pasos({ pasos }: { pasos: Paso[] }) {
  const columnas = pasos.length === 3 ? "md:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-4";
  return (
    <ol className={`grid gap-8 ${columnas}`}>
      {pasos.map((p, i) => (
        <li key={p.titulo} className="flex flex-col gap-2.5">
          <span aria-hidden="true" className="font-display text-[2rem] font-bold text-number">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="text-xl font-bold text-primary">{p.titulo}</h3>
          <p className="leading-relaxed text-copy">{p.texto}</p>
        </li>
      ))}
    </ol>
  );
}

// Preguntas frecuentes en lista de definiciones
export function PreguntasFrecuentes({ preguntas }: { preguntas: Pregunta[] }) {
  return (
    <dl className="grid gap-5 md:grid-cols-2">
      {preguntas.map((p) => (
        <div key={p.pregunta} className="flex flex-col gap-2 rounded-2xl border border-hairline bg-bg p-6 sm:p-7">
          <dt className="font-display text-[1.1875rem] font-bold text-primary">{p.pregunta}</dt>
          <dd className="leading-relaxed text-copy">{p.respuesta}</dd>
        </div>
      ))}
    </dl>
  );
}

// Datos estructurados FAQPage para las preguntas frecuentes
export function faqJsonLd(preguntas: Pregunta[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: preguntas.map((p) => ({
      "@type": "Question",
      name: p.pregunta,
      acceptedAnswer: { "@type": "Answer", text: p.respuesta },
    })),
  };
}
