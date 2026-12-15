import type { Metadata } from "next";
import PageShell, { PageIntro } from "@/components/PageShell";
import Contact from "@/components/Contact";
import { contact } from "@/content/site";

export const metadata: Metadata = { title: "Contacto", description: contact.body };

// ?tema=… deja preseleccionado el tema correspondiente (contact.temasPorEnlace en site.ts)
export default async function ContactoPage({
  searchParams,
}: {
  searchParams: Promise<{ tema?: string }>;
}) {
  const { tema } = await searchParams;
  const defaultTopic = (tema && Object.hasOwn(contact.temasPorEnlace, tema) && contact.temasPorEnlace[tema]) || "";
  return (
    <PageShell>
      <PageIntro
        antetitulo={contact.antetitulo}
        title={contact.heading}
        tituloDestacado={contact.headingDestacado}
        intro={contact.body}
      />
      <Contact defaultTopic={defaultTopic} />
    </PageShell>
  );
}
