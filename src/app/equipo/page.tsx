import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { FotoAro, Seccion } from "@/components/secciones/base";
import { CabeceraPagina, CierreContacto } from "@/components/secciones/bloques";
import { home, team } from "@/content/site";

export const metadata: Metadata = {
  title: "Sobre mí",
  description: team.intro,
  alternates: { canonical: "/equipo" },
};

export default function EquipoPage() {
  const persona = team.people[0];
  return (
    <PageShell>
      <CabeceraPagina antetitulo={team.heading} titulo={persona.name} texto={team.intro} botones={[]} />

      {/* Foto arriba en móvil, a la izquierda en ordenador */}
      <Seccion id="presentacion" labelledBy="presentacion-titulo">
        <div className="flex flex-col items-center gap-12 md:flex-row md:items-start md:gap-14">
          <FotoAro sizes="(min-width: 768px) 320px, 70vw" className="w-full max-w-[17rem] shrink-0 md:max-w-[20rem]" />
          <div className="flex min-w-0 flex-col gap-4.5">
            <h2
              id="presentacion-titulo"
              className="text-[clamp(1.6rem,3.5vw,2rem)] font-bold leading-[1.2] text-primary"
            >
              {persona.role}
            </h2>
            <p className="text-lg leading-relaxed text-copy">{persona.bio}</p>
            <p className="text-lg leading-relaxed text-copy">{team.bio2}</p>
            <p className="rounded-xl border-l-4 border-accent bg-paper px-5 py-4 leading-relaxed text-deep">
              {team.colaboracion}
            </p>
          </div>
        </div>
      </Seccion>

      <CierreContacto cierre={home.cierre} />
    </PageShell>
  );
}
