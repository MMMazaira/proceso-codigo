"use client";

import Link from "next/link";
import { useId, useState } from "react";
import type { home } from "@/content/site";

// Calculadora de lo que cuesta la oficina al mes. Todo se calcula en el navegador:
// no guarda ni envía ningún dato. Textos y datos de ejemplo en site.ts (home.calculadora).

type Datos = Omit<typeof home.calculadora, "antetitulo" | "titulo" | "texto">;

const SEMANAS_MES = 4.33;
const AHORRO_AUTOMATIZACION = 0.25;
// La calculadora no pide las facturas recibidas: se estiman iguales a las emitidas
const DOCUMENTOS_POR_FACTURA = 2;

const eur = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
const num = new Intl.NumberFormat("es-ES", { maximumFractionDigits: 1 });

// Casilla vacía o no válida = 0
const leer = (v: string) => {
  const n = Number(v.replace(",", "."));
  return Number.isFinite(n) && n > 0 ? n : 0;
};

export default function CalculadoraCostes({ datos }: { datos: Datos }) {
  const id = useId();
  const vacias = datos.campos.map(() => "");
  const [sector, setSector] = useState("");
  const [valores, setValores] = useState<string[]>(vacias);
  const ejemplo = datos.sectores.find((s) => s.nombre === datos.sectorPlaceholder) ?? datos.sectores[0];

  const elegirSector = (nombre: string) => {
    setSector(nombre);
    const s = datos.sectores.find((x) => x.nombre === nombre);
    setValores(s ? s.datos.map(String) : vacias);
  };

  const [valorHora, presupuestos, minPresupuesto, facturas, minFactura, horasCobro, importe, dias] = valores.map(leer);

  const horas = ((presupuestos * minPresupuesto) / 60) * SEMANAS_MES + (facturas * minFactura) / 60 + horasCobro * SEMANAS_MES;
  const coste = horas * valorHora;
  const horasAuto = Math.max(1, horas * AHORRO_AUTOMATIZACION);
  // Plan por volumen de documentos: el primero cuyo tope lo cubre; si pasa de todos, el último
  const documentos = Math.round(facturas * DOCUMENTOS_POR_FACTURA);
  const plan = datos.planes.find((p) => documentos <= p.documentos) ?? datos.planes[datos.planes.length - 1];
  const cobroDiario = (facturas * importe) / 30;
  const pendiente = cobroDiario * dias;
  const semanaAntes = Math.round((cobroDiario * 7) / 100) * 100;

  // Sin valor de la hora o sin facturas ni presupuestos no hay nada que enseñar (nunca «0 €»)
  const listo = valorHora > 0 && (facturas > 0 || presupuestos > 0) && Math.round(coste) > 0;

  const r = datos.resultado;

  return (
    <div className="grid overflow-hidden rounded-2xl border border-hairline bg-bg lg:grid-cols-[1.35fr_1fr]">
      <div className="flex flex-col gap-5 p-6 sm:p-8">
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${id}-sector`} className="text-[0.9375rem] font-semibold text-primary">
            {datos.sectorLabel}
          </label>
          <select
            id={`${id}-sector`}
            value={sector}
            onChange={(e) => elegirSector(e.target.value)}
            className="rounded-[10px] border border-hairline bg-paper px-3.5 py-3 text-deep focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
          >
            <option value="">{datos.sectorVacio}</option>
            {datos.sectores.map((s) => (
              <option key={s.nombre} value={s.nombre}>
                {s.nombre}
              </option>
            ))}
          </select>
        </div>
        <div className="grid gap-x-5 gap-y-4 sm:grid-cols-2">
          {datos.campos.map((campo, i) => (
            <div key={campo} className="flex flex-col gap-1.5">
              <label htmlFor={`${id}-${i}`} className="text-sm leading-snug text-copy">
                {campo}
              </label>
              <input
                id={`${id}-${i}`}
                type="number"
                inputMode="decimal"
                min={0}
                step="any"
                value={valores[i]}
                placeholder={num.format(ejemplo.datos[i])}
                onChange={(e) => setValores((v) => v.map((x, j) => (j === i ? e.target.value : x)))}
                className="rounded-[10px] border border-hairline bg-bg px-3.5 py-2.5 text-deep placeholder:text-cross focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-5 bg-primary p-6 text-bg sm:p-8" aria-live="polite">
        {!listo ? (
          <p className="my-auto text-lg leading-relaxed text-haze">{r.vacio}</p>
        ) : (
          <>
            <div className="flex flex-col gap-1">
              <p className="text-[0.9375rem] font-semibold text-teal">{r.titulo}</p>
              <p className="font-display text-[clamp(2.4rem,6vw,3.25rem)] font-bold leading-none">{eur.format(coste)}</p>
            </div>
            <dl className="flex flex-col divide-y divide-primary-soft border-y border-primary-soft">
              <Fila label={r.horas} valor={`${num.format(horas)} h`} />
              <Fila label={r.horasAutomatizadas} valor={`${num.format(horasAuto)} h`} />
              {documentos > 0 && (
                <Fila
                  label={r.plan}
                  valor={`${plan.titulo} · desde ${eur.format(plan.precio)}/mes`}
                  nota={r.planNota.replace("{N}", num.format(documentos))}
                />
              )}
              {pendiente >= 1 && (
                <Fila
                  label={r.pendiente}
                  valor={eur.format(pendiente)}
                  nota={semanaAntes > 0 ? r.semanaAntes.replace("{X}", eur.format(semanaAntes)) : undefined}
                />
              )}
            </dl>
            <Link
              href={r.boton.href}
              className="mt-auto inline-block rounded-[10px] bg-teal px-6 py-4 text-center font-bold text-primary transition-colors hover:bg-bg"
            >
              {r.boton.label}
            </Link>
            <p className="text-sm text-haze">{r.aviso}</p>
          </>
        )}
      </div>
    </div>
  );
}

function Fila({ label, valor, nota }: { label: string; valor: string; nota?: string }) {
  return (
    <div className="grid items-baseline gap-x-4 gap-y-1 py-3 min-[420px]:grid-cols-[1fr_auto]">
      <dt className="text-[0.9375rem] text-haze">{label}</dt>
      <dd className="font-semibold min-[420px]:text-right">{valor}</dd>
      {nota && <dd className="col-span-full text-[0.8125rem] leading-snug text-haze">{nota}</dd>}
    </div>
  );
}
