import { CabeceraPagina } from "./secciones/bloques";
import Header from "./Header";
import Footer from "./Footer";
import WhatsAppButton from "./WhatsAppButton";

// Estructura común de todas las páginas: cabecera, contenido y pie.
export default function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main id="contenido">{children}</main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}

// Cabecera de cada página interior: el mismo aspecto que CabeceraPagina (fondo claro, sin foto).
// «image» se mantiene para no romper las llamadas, pero ya no se usa.
export function PageIntro({
  title,
  tituloDestacado,
  intro,
  antetitulo,
}: {
  title: string;
  tituloDestacado?: string;
  intro?: string;
  antetitulo?: string;
  image?: string;
}) {
  return <CabeceraPagina antetitulo={antetitulo} titulo={title} tituloDestacado={tituloDestacado} texto={intro} />;
}
