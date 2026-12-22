import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { home, site, ZONA } from "@/content/site";

// Imagen que se ve al compartir la web en redes (LinkedIn, WhatsApp, X…).
// Colores del @theme de globals.css. Fuente por defecto de ImageResponse:
// la de la web (Space Grotesk / Inter) solo está en woff2, que ImageResponse no admite.

export const alt = "Armartech: gestión administrativa y tecnológica por horas";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const color = {
  paper: "#f3f7f9",
  primary: "#072b4a",
  accent: "#00707f",
  copy: "#33475b",
};

// El mismo logo que la cabecera: símbolo + nombre
async function imagen(archivo: string) {
  const datos = await readFile(join(process.cwd(), "public", "brand", archivo));
  return `data:image/png;base64,${datos.toString("base64")}`;
}

export default async function OpengraphImage() {
  const [simbolo, nombre] = await Promise.all([imagen("armartech-mark.png"), imagen("armartech-wordmark.png")]);
  const { titulo, tituloDestacado } = home.hero;
  const dominio = new URL(site.url).hostname.replace(/^www\./, "");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: color.paper,
          padding: "64px 80px",
        }}
      >
        {/* Logo arriba a la izquierda (símbolo 249×160, nombre 617×64) */}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={simbolo} width={87} height={56} alt="" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={nombre} width={328} height={34} alt="" />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 84,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
            }}
          >
            <span style={{ color: color.primary }}>{titulo}</span>
            <span style={{ color: color.accent }}>{tituloDestacado}</span>
          </div>
          <div style={{ fontSize: 36, color: color.copy }}>{site.tagline}</div>
        </div>

        <div style={{ fontSize: 28, color: color.copy }}>{`${ZONA} · ${dominio}`}</div>
      </div>
    ),
    size,
  );
}
