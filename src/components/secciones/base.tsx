import Image from "next/image";
import Link from "next/link";
import { fotoMarianela } from "@/content/site";

// Piezas compartidas por la portada y las páginas de servicio.

export type Tono = "blanco" | "claro" | "marino";

const fondos: Record<Tono, string> = {
  blanco: "bg-bg text-deep",
  claro: "bg-paper text-deep",
  marino: "bg-primary text-bg",
};

// Sección a todo el ancho con contenedor centrado. Con id, deja hueco para la cabecera fija al saltar.
export function Seccion({
  id,
  tono = "blanco",
  labelledBy,
  className = "",
  children,
}: {
  id?: string;
  tono?: Tono;
  labelledBy?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`scroll-mt-24 ${fondos[tono]}`}>
      <div className={`mx-auto max-w-[75rem] px-4 py-16 sm:px-8 md:py-22 ${className}`}>{children}</div>
    </section>
  );
}

export function Antetitulo({ children, tono = "blanco" }: { children: React.ReactNode; tono?: Tono }) {
  return (
    <p className={`text-sm font-semibold uppercase tracking-[0.06em] ${tono === "marino" ? "text-teal" : "text-accent"}`}>
      {children}
    </p>
  );
}

// Titular en dos partes: la segunda en turquesa oscuro (sin cursiva). Sin segunda parte, se ve igual que siempre.
export function TituloDosPartes({ titulo, destacado }: { titulo: string; destacado?: string }) {
  if (!destacado) return <>{titulo}</>;
  return (
    <>
      {titulo} <span className="text-accent">{destacado}</span>
    </>
  );
}

// Antetítulo + título (h2) + texto de entrada
export function Encabezado({
  id,
  antetitulo,
  titulo,
  texto,
  tono = "blanco",
  className = "max-w-3xl",
}: {
  id: string;
  antetitulo?: string;
  titulo: string;
  texto?: string;
  tono?: Tono;
  className?: string;
}) {
  const oscuro = tono === "marino";
  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      {antetitulo && <Antetitulo tono={tono}>{antetitulo}</Antetitulo>}
      <h2
        id={id}
        className={`text-[clamp(1.9rem,4vw,2.5rem)] font-bold leading-[1.15] ${oscuro ? "text-bg" : "text-primary"}`}
      >
        {titulo}
      </h2>
      {texto && <p className={`text-lg leading-relaxed ${oscuro ? "text-haze" : "text-copy"}`}>{texto}</p>}
    </div>
  );
}

type Variante = "principal" | "borde" | "turquesa" | "bordeClaro";

const variantes: Record<Variante, string> = {
  principal: "bg-accent text-bg hover:bg-accent-dark",
  borde: "border-[1.5px] border-primary bg-bg text-primary hover:bg-paper",
  turquesa: "bg-teal font-bold text-primary hover:bg-bg",
  bordeClaro: "border-[1.5px] border-bg text-bg hover:bg-bg hover:text-primary",
};

// Enlace: Link para rutas internas; <a> para anclas, teléfono, correo y webs externas.
export function Enlace({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  const externo = href.startsWith("http");
  return (
    <a href={href} className={className} {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
    </a>
  );
}

export function Boton({
  href,
  variante = "principal",
  className = "",
  children,
}: {
  href: string;
  variante?: Variante;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Enlace
      href={href}
      className={`inline-block rounded-[10px] px-6 py-4 text-center text-[1.0625rem] font-semibold transition-colors ${variantes[variante]} ${className}`}
    >
      {children}
    </Enlace>
  );
}

// Enlace de texto con flecha («Ver formación →»)
export function EnlaceFlecha({ href, children, claro = false }: { href: string; children: React.ReactNode; claro?: boolean }) {
  return (
    <Enlace
      href={href}
      className={`font-semibold underline-offset-4 hover:underline ${claro ? "text-teal" : "text-accent hover:text-primary"}`}
    >
      {children} →
    </Enlace>
  );
}

export function IconoCheck({ className = "text-accent", size = 20 }: { className?: string; size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={`mt-0.5 shrink-0 ${className}`}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function IconoAspa({ className = "text-cross", size = 20 }: { className?: string; size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={`mt-0.5 shrink-0 ${className}`}>
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

// Lista con icono (check o aspa) o con viñetas normales
export function Lista({
  items,
  icono = "check",
  className = "text-deep",
}: {
  items: string[];
  icono?: "check" | "aspa" | "punto";
  className?: string;
}) {
  if (icono === "punto") {
    return (
      <ul className={`flex list-disc flex-col gap-2 pl-5 leading-normal ${className}`}>
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    );
  }
  return (
    <ul className={`flex flex-col gap-3.5 leading-normal ${className}`}>
      {items.map((i) => (
        <li key={i} className="flex items-start gap-3">
          {icono === "check" ? <IconoCheck /> : <IconoAspa />}
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}

const formato = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
export const euros = (n: number) => formato.format(n);

// Precio grande con unidad pequeña («180 € /mes»)
export function Precio({
  precio,
  unidad,
  desde = false,
  claro = false,
  className = "text-[2rem]",
}: {
  precio: number;
  unidad?: string;
  // «desde» pequeño delante del importe
  desde?: boolean;
  claro?: boolean;
  className?: string;
}) {
  return (
    <p className={`font-display font-bold leading-tight ${claro ? "text-bg" : "text-primary"} ${className}`}>
      {desde && <span className={`text-[0.95rem] font-medium ${claro ? "text-haze" : "text-grey"}`}>desde </span>}
      {euros(precio)}
      {unidad && <span className={`text-[0.95rem] font-medium ${claro ? "text-haze" : "text-grey"}`}> {unidad}</span>}
    </p>
  );
}

// Foto redonda de Marianela con aro turquesa claro
export function FotoAro({ priority = false, sizes, className = "" }: { priority?: boolean; sizes: string; className?: string }) {
  return (
    <div className={`rounded-full bg-ring p-3 sm:p-3.5 ${className}`}>
      <Image
        src={fotoMarianela.src}
        alt={fotoMarianela.alt}
        width={fotoMarianela.width}
        height={fotoMarianela.height}
        priority={priority}
        sizes={sizes}
        className="block aspect-square h-auto w-full rounded-full object-cover"
      />
    </div>
  );
}
