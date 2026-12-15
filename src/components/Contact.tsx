import { contact, diagnosticoTema, site } from "@/content/site";
import ContactForm from "./ContactForm";

export default function Contact({ defaultTopic = "" }: { defaultTopic?: string }) {
  const diagnostico = defaultTopic === diagnosticoTema;
  return (
    <section className="bg-bg">
      <div className="mx-auto grid max-w-[75rem] gap-12 px-4 py-14 sm:px-8 md:py-20 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div>
          <h2 className="text-[1.375rem] font-bold text-primary">Datos de contacto</h2>
          <dl className="mt-5 space-y-4">
            <div>
              <dt className="text-sm text-grey">Correo</dt>
              <dd>
                <a href={`mailto:${site.email}`} className="font-medium text-accent underline-offset-4 hover:underline">
                  {site.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-grey">Teléfono y WhatsApp</dt>
              <dd className="flex flex-wrap gap-x-4">
                <a href={site.phoneHref} className="font-medium text-accent underline-offset-4 hover:underline">
                  {site.phone}
                </a>
                <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="font-medium text-accent underline-offset-4 hover:underline">
                  Escribir por WhatsApp
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-grey">Ubicación</dt>
              <dd className="font-medium text-copy">{site.location}</dd>
            </div>
          </dl>
        </div>

        <div className="rounded-2xl border border-hairline bg-paper p-6 text-copy sm:p-8">
          <ContactForm
            topics={contact.topics}
            defaultTopic={defaultTopic}
            submitLabel={diagnostico ? "Pedir diagnóstico gratuito" : "Enviar mensaje"}
          />
        </div>
      </div>
    </section>
  );
}
