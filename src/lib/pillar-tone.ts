// Color de cada pilar, tomado del logotipo
export const pillarTone: Record<string, { overlay: string; chip: string }> = {
  automatizaciones: {
    overlay: "bg-gradient-to-t from-primary-dark via-primary/85 to-teal/40",
    chip: "bg-accent",
  },
  consultoria: {
    overlay: "bg-gradient-to-t from-primary-dark via-primary/85 to-blue/40",
    chip: "bg-blue",
  },
  web: {
    overlay: "bg-gradient-to-t from-primary-dark via-primary/85 to-accent/45",
    chip: "bg-accent",
  },
  formacion: {
    overlay: "bg-gradient-to-t from-primary-dark via-primary/85 to-slate/50",
    chip: "bg-slate",
  },
};
