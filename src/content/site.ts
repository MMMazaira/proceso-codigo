// Todo el contenido editable del sitio vive aquí.
// Cambia el nombre de marca, textos o datos de contacto sin tocar los componentes.

export const site = {
  name: "Armartech",
  tagline: "Lean, automatización con IA y desarrollo web",
  url: "https://www.armartechweb.com",
  // Descripción para Google y redes (máximo unos 155 caracteres)
  description:
    "Automatizaciones con IA para talleres, instaladores y pymes del Anoia y Barcelona: presupuestos, citas, facturas y cobros. Diagnóstico gratuito.",
  location: "Piera (Barcelona) · Anoia, Baix Llobregat y Barcelona",
  locale: "es_ES",
  // Correo único de empresa. Provisional: cámbialo cuando tengas el dominio y el buzón creados.
  email: "info@armartechweb.com",
  // Teléfono de contacto: el mismo que en el Perfil de Empresa de Google
  phone: "656 33 25 68",
  phoneHref: "tel:+34656332568",
  whatsapp: "https://wa.me/34656332568?text=Hola%20Marianela%2C%20quiero%20informaci%C3%B3n%20sobre%20el%20diagn%C3%B3stico%20gratuito",
  // Perfiles en redes (para Google)
  sameAs: [
    "https://www.instagram.com/armartechweb",
    "https://www.linkedin.com/in/marianela-mar%C3%ADn-mazaira",
  ],
  // Imagen que se ve al compartir la web en LinkedIn, WhatsApp, etc. (1200 x 630 px)
  ogImage: "/og-armartech.png",
  // Microsoft Clarity (mapas de calor). Solo se carga si el visitante acepta las cookies.
  clarityId: "zj3w59zr9c",
};

// Imágenes de fondo opcionales. Si el archivo existe en /public se usa;
// si no, se muestra un fondo azul con trama técnica. Formato recomendado: JPG horizontal de 1920 px.
export const images = {
  pageHeader: "images/cabecera.jpg",
};

// Menú principal (todas las páginas)
export const nav = [
  { href: "/consultoria", label: "Consultoría" },
  { href: "/formacion", label: "Formación" },
  { href: "/administracion", label: "Administración" },
  { href: "/#sobre-mi", label: "Sobre mí" },
  { href: "/contacto", label: "Contacto" },
];
export const navCta = { href: "/contacto", label: "Reunión gratis" };

// Pie de página (Blog y QR salen del menú y van aquí)
export const footer = {
  lema: "Tú trabajas, tu negocio contesta",
  zona: "Piera (Barcelona) · Anoia y Baix Llobregat",
  enlaces: [
    { href: "/blog", label: "Blog" },
    { href: "/herramientas/qr-resenas", label: "QR de reseñas gratis" },
    { href: "/equipo", label: "Sobre mí" },
    { href: "/aviso-legal", label: "Aviso legal" },
    { href: "/privacidad", label: "Privacidad" },
  ],
};

// Acción principal de toda la web: pedir el diagnóstico gratuito
export const diagnosticoTema = "Diagnóstico gratuito";
export const ctaDiagnostico = { href: "/contacto?tema=diagnostico", label: "Diagnóstico gratuito" };

export type Pillar = {
  id: string;
  name: string;
  summary: string;
  title: string;
  body: string;
  items: string[];
  // Pasos numerados (se muestran en lugar de las etiquetas cuando existen)
  steps?: string[];
  motto?: string;
  image: string;
  // Encuadre de la foto en franjas estrechas (por defecto, centrada)
  imagePosition?: string;
  // Enlaces a las páginas de detalle del servicio
  links?: { href: string; label: string }[];
  // Servicio principal: aparece en la portada
  destacado?: boolean;
};

export const services: {
  heading: string;
  intro: string;
  pillars: Pillar[];
  closing: string;
} = {
  heading: "Nuestros servicios",
  intro:
    "Primero simplificamos tus procesos, después automatizamos lo que se repite y desarrollamos las herramientas que te faltan. También formamos a tu equipo.",
  pillars: [
    {
      id: "automatizaciones",
      name: "Automatizaciones con IA",
      summary: "Tú das los datos una vez; el resto se hace solo",
      title: "Automatizaciones con IA",
      body: "Presupuestos en minutos, clientes atendidos por WhatsApp, citas en tu agenda y facturas que se cobran sin perseguir a nadie. Conectamos las herramientas que ya usas.",
      items: [
        "Presupuestos con IA",
        "Atención y citas por WhatsApp",
        "Facturas y cobros",
        "Datos sin copiar a mano",
        "Informes y avisos",
      ],
      image: "images/cabecera.jpg",
      destacado: true,
    },
    {
      id: "consultoria",
      name: "Consultoría Lean",
      summary: "Elimina lo que sobra en tus procesos y reduce costes",
      title: "Consultoría para optimizar",
      body: "Analizamos el trabajo real para convertir cada operación en un sistema más ágil, seguro y eficiente.",
      items: [
        "Procesos",
        "Lean Manufacturing",
        "Ergonomía",
        "Tiempos",
        "Derroches",
      ],
      steps: [
        "Procesos",
        "Lean Manufacturing",
        "Ergonomía",
        "Tiempos",
        "Derroches",
      ],
      motto: "Diagnosticar, simplificar, mejorar.",
      image: "images/consultoria.jpg",
      destacado: true,
      links: [
        {
          href: "/consultoria",
          label: "Ver consultoría",
        },
      ],
    },
    {
      id: "web",
      name: "Webs y aplicaciones",
      summary: "Webs y aplicaciones que trabajan para la empresa",
      title: "Webs, aplicaciones y digitalización",
      body: "Diseño, desarrollo y soporte continuo de webs y aplicaciones. También digitalizamos procesos de planta para dejar atrás el papel y las hojas de cálculo.",
      items: [
        "Creación de páginas web",
        "Mantenimiento web",
        "Aplicaciones a medida",
        "Partes de producción e incidencias",
        "Indicadores y costes",
        "Gestión documental",
      ],
      image: "images/web.jpg",
      destacado: true,
      links: [
        { href: "/diseno-web-barcelona", label: "Ver diseño web" },
        { href: "/aplicaciones-web-a-medida", label: "Ver aplicaciones a medida" },
        { href: "/digitalizacion-industrial", label: "Ver digitalización" },
      ],
    },
    {
      id: "formacion",
      name: "Formación",
      summary: "Áreas industriales, energéticas y tecnológicas",
      title: "Formación para avanzar",
      body: "Conocimiento técnico aplicado para convertir conceptos complejos en capacidades reales. Cursos in-company, adaptados a tu equipo y a tus instalaciones.",
      items: [
        "Lean",
        "Energía",
        "Electricidad",
        "Vehículo eléctrico",
        "Robótica y automatización",
      ],
      image: "images/formacion.jpg",
      imagePosition: "object-[50%_20%]",
      links: [{ href: "/formacion", label: "Ver formación" }],
    },
  ],
  closing:
    "Servicios complementarios para mejorar procesos, impulsar la presencia digital y desarrollar conocimiento técnico.",
};

// Paquetes con precio orientativo.
// show: false las oculta de la web (los datos se conservan para recuperarlas).
// draft: true muestra la etiqueta "Precios provisionales" hasta que fijéis los precios definitivos.
export type Package = {
  pillar: string;
  name: string;
  description: string;
  includes: string[];
  price: string;
  unit?: string;
  note?: string;
};

export const solutions: {
  heading: string;
  intro: string;
  show: boolean;
  draft: boolean;
  footnote: string;
  list: Package[];
} = {
  heading: "Soluciones",
  show: false,
  intro:
    "Servicios con alcance definido y precio de partida, para que sepas desde el principio de qué hablamos.",
  draft: true,
  footnote:
    "Precios orientativos sin IVA. El presupuesto final se cierra por escrito tras la primera reunión o el diagnóstico. Los servicios con cuota mensual se indican aparte.",
  list: [
    {
      pillar: "Consultoría",
      name: "Diagnóstico de procesos",
      description:
        "Visita a planta u oficina para detectar dónde se pierde tiempo, calidad o dinero.",
      includes: [
        "Observación del proceso real",
        "Medición de tiempos y desperdicios",
        "Informe con mejoras priorizadas",
      ],
      price: "750 €",
    },
    {
      pillar: "Consultoría",
      name: "Implantación Lean y 5S",
      description:
        "Acompañamiento para ordenar puestos y estandarizar el trabajo con el equipo.",
      includes: [
        "Plan de implantación",
        "Sesiones en planta con el equipo",
        "Estándares de trabajo documentados",
      ],
      price: "2.400 €",
    },
    {
      pillar: "Web y digitalización",
      name: "Web corporativa",
      description:
        "Web profesional para presentar la empresa y recibir contactos.",
      includes: [
        "Diseño adaptado a móvil",
        "SEO básico y accesibilidad",
        "Formulario de contacto y textos legales",
      ],
      price: "1.200 €",
      note: "Mantenimiento opcional desde 50 €/mes.",
    },
    {
      pillar: "Web y digitalización",
      name: "Digitalización de un proceso",
      description:
        "Aplicación a medida para sustituir papel y hojas de cálculo en un proceso concreto.",
      includes: [
        "Partes de producción, pedidos o incidencias",
        "Panel de indicadores y costes para dirección",
        "Formación a los usuarios",
      ],
      price: "2.500 €",
    },
    {
      pillar: "Web y digitalización",
      name: "Gestión documental",
      description:
        "Un único sitio, ordenado y con permisos, para procedimientos, manuales y expedientes.",
      includes: [
        "Acceso por roles: dirección, planta, clientes",
        "Versiones y búsqueda de documentos",
        "Flujos de aprobación y área de cliente",
      ],
      price: "2.000 €",
    },
    {
      pillar: "Formación",
      name: "Curso in-company",
      description:
        "Formación técnica adaptada a tu equipo y a tus instalaciones.",
      includes: [
        "Lean, 5S, riesgo eléctrico o vehículo eléctrico",
        "Material didáctico propio",
        "Evaluación y certificado de asistencia",
      ],
      price: "80 €",
      unit: "/hora",
      note: "Puede ser bonificable con el crédito de formación de la empresa (FUNDAE). Te ayudamos a comprobarlo.",
    },
  ],
};

// Trabajos realizados.
// tag "ejemplo": texto provisional que hay que sustituir por un caso real antes de publicar.
// tag "propio": proyecto propio o prototipo, no encargado por un cliente.
export type Case = {
  pillar: string;
  title: string;
  client: string;
  problem: string;
  solution: string;
  result: string;
  href?: string;
  tag?: "ejemplo" | "propio";
};

export const cases: { heading: string; intro: string; list: Case[] } = {
  heading: "Proyectos realizados",
  intro:
    "Algunos proyectos realizados. Pulsa en cada uno para ver el detalle.",
  list: [
    {
      pillar: "Formación",
      title: "Formación en Lean Manufacturing para el equipo de producción",
      client: "Altoplast, fabricante de embalajes para grandes empresas",
      problem:
        "El equipo necesitaba un método común para detectar desperdicios y proponer mejoras en planta.",
      solution:
        "Formación práctica en Lean Manufacturing adaptada a su planta y a sus procesos de producción.",
      result:
        "El equipo comparte un mismo lenguaje y unas herramientas para aplicar la mejora continua en su día a día.",
    },
    {
      pillar: "Web y digitalización",
      title: "Web de captación de clientes con blog y SEO local",
      client: "Armartech",
      problem:
        "Hacía falta una web que explicara los servicios con claridad y convirtiera las visitas en solicitudes de diagnóstico.",
      solution:
        "Web en Next.js con una página por servicio, blog de casos, formulario conectado al correo, dominio y correo propios, analítica de visitas, Google Search Console y Perfil de Empresa de Google.",
      result:
        "Una web rápida y publicada, con sus páginas indexadas en Google y lista para medir visitas y contactos.",
      tag: "propio",
    },
    {
      pillar: "Web y digitalización",
      title: "Rediseño web y posicionamiento local",
      client: "M-G White Services, empresa de limpieza en Austin (Texas)",
      problem:
        "Una web anticuada que no ayudaba a conseguir clientes en su zona.",
      solution:
        "Nueva web, optimización SEO y configuración del perfil de Google Business.",
      result:
        "Una presencia digital clara, preparada para captar clientes por búsqueda local.",
    },
    {
      pillar: "Web y digitalización",
      title: "Panel de indicadores para pymes de servicios",
      client: "ServiceFlow",
      problem:
        "Las pymes de servicios gestionan trabajos, clientes e ingresos en hojas de cálculo dispersas.",
      solution:
        "Panel web con métricas de actividad, clientes y facturación en un solo lugar.",
      result:
        "Una visión del negocio de un vistazo, sin rehacer informes a mano.",
      tag: "propio",
    },
  ],
};

export const method = {
  heading: "Cómo trabajamos",
  intro:
    "Cuatro pasos, siempre en el mismo orden, para que sepas en todo momento qué estamos haciendo y qué viene después.",
  steps: [
    {
      title: "Diagnóstico",
      body: "Visitamos la empresa, hablamos con el equipo y medimos dónde se pierde tiempo, calidad o dinero.",
    },
    {
      title: "Propuesta",
      body: "Alcance, plazos y presupuesto cerrados por escrito antes de empezar.",
    },
    {
      title: "Implantación",
      body: "Aplicamos las mejoras y desarrollamos las herramientas en entregas cortas que el equipo prueba.",
    },
    {
      title: "Formación y seguimiento",
      body: "Formamos a quien lo va a usar y dejamos documentación para que el cambio se mantenga.",
    },
  ],
};

export type Person = {
  name: string;
  role: string;
  photo?: string;
  initials: string;
  bio: string;
};

export const team = {
  heading: "Sobre mí",
  intro: "Hablas directamente conmigo: hago el trabajo, te lo explico y respondo si algo falla.",
  people: [
    {
      name: "Marianela Marín Mazaira",
      role: "Automatizaciones con IA, desarrollo web y finanzas",
      // Guarda tu foto con este nombre en /public; mientras no exista se muestran las iniciales.
      photo: "/marianela-marin-mazaira.jpg",
      initials: "MM",
      bio: "Licenciada en Económicas, con diez años en contabilidad y costes de producción en la industria. Técnica superior en Desarrollo de Aplicaciones Web, con prácticas de desarrollo en Volkswagen Group Services. He impartido clases de marketing y de mejora de negocio para empresas. Trabajo con Next.js, React, TypeScript, Node.js y Spring Boot para clientes en España y Estados Unidos.",
    },
  ] satisfies Person[],
  // Colaboradores sin nombre: se muestran debajo de la biografía.
  colaboracion:
    "En los proyectos de Lean Manufacturing y formación técnica trabajo con un ingeniero de procesos colaborador, con más de 30 años de experiencia en automoción. Yo coordino el proyecto y soy tu persona de contacto en todo momento.",
};

// ─────────────────────────────────────────────────────────────────────────────
// Páginas principales: portada, administración, consultoría y formación.
// Los precios son números en euros, sin IVA.
// ─────────────────────────────────────────────────────────────────────────────

export type Enlace = { href: string; label: string };

// Foto de Marianela (portada y «Quién hay detrás»)
export const fotoMarianela = {
  src: "/images/fotoportada.png",
  alt: "Marianela Marín, administrativa externa de Armartech en Piera (Barcelona)",
  width: 640,
  height: 640,
};

// Llamada final con teléfono y correo (se repite en varias páginas)
export type Cierre = { antetitulo?: string; titulo: string; texto: string };
export const contactoDirecto = {
  telefono: { href: "tel:+34656332568", label: "Llamar al 656 33 25 68" },
  email: { href: "mailto:info@armartechweb.com", label: "info@armartechweb.com" },
};
const cierreHoras: Cierre = {
  titulo: "¿Cuántas horas a la semana se te van en facturas y llamadas?",
  texto: "Cuéntamelo en una primera reunión sin compromiso y te digo cuánto puedes ahorrar.",
};

// Tarjeta con precio (bonos, consultoría y talleres)
export type Oferta = {
  antetitulo?: string;
  titulo: string;
  precio: number;
  unidad: string;
  texto: string;
  horas?: string;
  destacado?: boolean;
  etiqueta?: string;
  remate?: string;
  listas?: { titulo: string; items: string[] }[];
  nota?: string;
  enlace?: Enlace;
};

// ── /administracion ─────────────────────────────────────────────────────────
export const administracion = {
  seo: {
    title: "Gestión administrativa por horas para pymes | Armartech",
    description:
      "Bonos de horas desde 180 €/mes: facturas, cobros, presupuestos, proveedores y la parte digital de tu negocio, sin contratar a nadie.",
  },
  hero: {
    antetitulo: "Gestión administrativa y tecnológica",
    titulo: "Delega la oficina, no el control.",
    texto:
      "Facturas, cobros, presupuestos, proveedores y la parte digital de tu negocio, por horas. Pagas solo lo que usas y cada mes recibes tus números.",
    botones: [{ href: "/contacto", label: "Pide una reunión gratis" }] as Enlace[],
  },
  servicios: {
    antetitulo: "Qué hago por ti",
    titulo: "Administración y tecnología en una misma persona",
    tarjetas: [
      {
        titulo: "Administración al día",
        texto: "Las tareas que te quitan tiempo cada semana, hechas y ordenadas.",
        items: [
          "Facturación y control de cobros",
          "Recordatorios a clientes que no pagan",
          "Presupuestos el mismo día",
          "Proveedores, pedidos y pagos",
          "Documentación lista para tu gestoría",
        ],
      },
      {
        titulo: "Gestión tecnológica",
        texto: "La parte digital de tu negocio, en manos de una desarrolladora.",
        items: [
          "Web actualizada: textos, precios y fotos",
          "Correo, agenda y documentos en la nube",
          "Automatizaciones con IA para lo que se repite",
          "Programa de facturación y adaptación a Verifactu",
          "Herramientas a medida cuando las necesites",
        ],
      },
    ],
  },
  ahorro: {
    titulo: "Lo que ahorras al no contratar",
    texto:
      "En la mayoría de autónomos y pymes, la gestión administrativa y tecnológica no llena una jornada. Con un bono de horas pagas el trabajo hecho, no un puesto.",
    antes: {
      titulo: "Contratar a alguien",
      items: [
        "Nómina y Seguridad Social cada mes, haya trabajo o no",
        "Vacaciones, bajas y sustituciones",
        "Selección, contrato y formación",
        "Ordenador, programas y puesto de trabajo",
        "Y la web, el correo y las herramientas siguen sin dueño",
      ],
    },
    despues: {
      titulo: "Armartech por horas",
      items: [
        "Solo pagas las horas que usas, con una factura al mes",
        "Sin contrato laboral ni costes sociales",
        "Experiencia en contabilidad desde el primer día",
        "Uso mis propias herramientas",
        "Administración y tecnología en una misma persona",
      ],
    },
  },
  bonos: {
    titulo: "Bonos de horas al mes",
    texto:
      "Eliges las horas, y si un mes necesitas más, las añadimos. Las horas se reparten entre administración y tecnología como te convenga.",
    lista: [
      {
        titulo: "Básico",
        precio: 180,
        unidad: "/mes",
        horas: "5 horas al mes",
        texto: "Para autónomos: facturas, cobros y la web al día.",
      },
      {
        titulo: "Negocio",
        precio: 350,
        unidad: "/mes",
        horas: "10 horas al mes",
        texto: "Para pequeñas empresas con proveedores y clientes fijos.",
        destacado: true,
        etiqueta: "El más elegido",
      },
      {
        titulo: "Empresa",
        precio: 650,
        unidad: "/mes",
        horas: "20 horas al mes",
        texto:
          "Para medianas empresas: administración completa, automatizaciones y panel de rentabilidad mensual (margen real, cobros y previsión de caja).",
      },
    ] as Oferta[],
    precioHora: 35,
    notaHoras: "Horas sueltas:",
  },
  cierre: cierreHoras,
};

// ── /consultoria ────────────────────────────────────────────────────────────
export const consultoria = {
  seo: {
    title: "Consultoría de procesos para pymes | Armartech",
    description:
      "Mini-auditoría, optimización de procesos y Lean en planta para pymes del Anoia y el Baix Llobregat. Precio cerrado.",
  },
  hero: {
    antetitulo: "Consultoría",
    titulo: "Que tu negocio funcione aunque no estés encima de todo.",
    texto:
      "Si todo pasa por ti, cada día que faltas se nota. Ordeno cómo se trabaja en tu empresa para que puedas delegar con tranquilidad y tu equipo sepa resolver solo. Voy a tu negocio en el Anoia y el Baix Llobregat, porque hay cosas que solo se ven en persona.",
    botones: [{ href: "/contacto", label: "Pide una reunión gratis" }] as Enlace[],
  },
  servicios: {
    antetitulo: "Servicios de consultoría",
    titulo: "Elige por dónde empezar",
    texto:
      "Proyectos a precio cerrado para ordenar la oficina, el equipo y las herramientas. Trabajo con el método Lean: quitar lo que no aporta antes de invertir en nada nuevo.",
    lista: [
      {
        antetitulo: "Primer paso",
        titulo: "Mini-auditoría de procesos",
        precio: 290,
        unidad: "pago único",
        texto:
          "Reviso contigo un proceso clave (facturar, presupuestar, cobrar, comprar…) y te entrego por escrito las mejoras prioritarias para aplicar ya.",
        remate: "Si después contratas la optimización completa, partimos de aquí.",
      },
      {
        antetitulo: "Proyecto",
        titulo: "Optimización de procesos",
        precio: 950,
        unidad: "pago único",
        destacado: true,
        texto: "De «cada uno lo hace a su manera» a una forma de trabajar escrita, que todo el equipo entiende y sigue.",
        listas: [
          {
            titulo: "Es para ti si…",
            items: [
              "Todo pasa por una o dos personas",
              "Hay esperas, paradas o tareas que se repiten o se pierden",
              "Tienes varias herramientas y ninguna habla con las demás",
            ],
          },
          {
            titulo: "Qué obtienes",
            items: [
              "Un mapa de cómo trabajáis hoy",
              "Dónde se pierde tiempo y dinero, y por qué",
              "Los procesos escritos y un plan de mejoras con responsables y plazos",
              "Qué conviene automatizar, y con qué herramienta",
            ],
          },
        ],
        enlace: { href: "/contacto", label: "Pedir propuesta" },
      },
      {
        antetitulo: "Plan anual",
        titulo: "Plan formativo del equipo",
        precio: 290,
        unidad: "/año",
        texto: "Tu equipo aprende lo que de verdad necesita, con un plan y aprovechando el crédito FUNDAE.",
        listas: [
          {
            titulo: "Es para ti si…",
            items: [
              "Tu equipo necesita ponerse al día en IA, herramientas digitales o Lean",
              "Formas a la gente «cuando se puede», sin un plan",
              "Tienes crédito FUNDAE que no llegas a usar",
            ],
          },
          {
            titulo: "Qué obtienes",
            items: [
              "Diagnóstico de lo que necesita cada puesto",
              "Calendario anual de formación",
              "Orientación para usar tu crédito FUNDAE",
            ],
          },
        ],
        nota: "Los cursos y talleres a medida se presupuestan aparte.",
        enlace: { href: "/formacion#plan", label: "Ver formación" },
      },
    ] as Oferta[],
    lean: {
      antetitulo: "Para talleres y plantas",
      titulo: "Lean Manufacturing en producción",
      texto:
        "Paradas, tiempos de cambio, orden del puesto (5S) y desperdicios en planta. Junto a un ingeniero de procesos colaborador, con experiencia en automoción.",
      boton: { href: "/contacto", label: "Pedir presupuesto" },
    },
  },
  cierre: cierreHoras,
};

// ── /formacion ──────────────────────────────────────────────────────────────
// Recursos gratuitos: pon show: true y la url cuando estén listos.
// Si ninguno es visible, se ocultan la sección y el botón «Ver recursos gratuitos».
export type Recurso = { show: boolean; url: string; tipo: string; titulo: string; texto: string; accion: string };

export const formacion = {
  seo: {
    title: "Formación para empresas en el Anoia y Baix Llobregat | Armartech",
    description:
      "Talleres de IA y Lean en tu empresa, plan formativo anual y orientación FUNDAE para pymes del Anoia y el Baix Llobregat.",
  },
  hero: {
    antetitulo: "Formación para empresas",
    titulo: "Tu equipo, al día con la IA y con sus procesos.",
    texto:
      "Talleres prácticos en tu empresa, con tus herramientas y tus casos reales. Para que el equipo resuelva sin tener que preguntarte cada cosa. En el Anoia y el Baix Llobregat, o en remoto.",
    boton: { href: "/contacto", label: "Pide tu taller" },
    botonRecursos: { href: "#recursos", label: "Ver recursos gratuitos" },
  },
  talleres: {
    antetitulo: "Talleres en tu empresa",
    titulo: "Tres horas que se notan al día siguiente",
    texto: "Presenciales o en remoto, hasta 10 personas, con ejercicios sobre el trabajo real de tu equipo.",
    lista: [
      {
        antetitulo: "Taller · 3 horas",
        titulo: "Automatiza tu pyme con IA",
        precio: 390,
        unidad: "por taller",
        texto:
          "Tu equipo usa la IA en las tareas de cada día con seguridad y criterio, y deja de perder tiempo en lo repetitivo.",
        listas: [
          {
            titulo: "Qué aprenderéis",
            items: [
              "Correos, presupuestos y resúmenes con IA, revisados con criterio",
              "Qué datos no se comparten y quién revisa el resultado",
              "Una primera automatización montada en el taller",
            ],
          },
        ],
      },
      {
        antetitulo: "Taller · 3 horas",
        titulo: "Lean en la oficina y el taller",
        precio: 390,
        unidad: "por taller",
        texto: "Aprende a ver dónde se pierde el tiempo y a quitarlo paso a paso, sin invertir en nada nuevo.",
        listas: [
          {
            titulo: "Qué aprenderéis",
            items: [
              "Detectar esperas, tareas duplicadas y desperdicios",
              "Ordenar el puesto de trabajo con el método 5S",
              "Escribir un proceso en una página para que cualquiera lo siga",
            ],
          },
        ],
        nota: "Con un ingeniero de procesos colaborador, con experiencia en automoción.",
      },
    ] as Oferta[],
  },
  plan: {
    antetitulo: "Plan anual",
    titulo: "Plan formativo del equipo",
    texto:
      "Diagnóstico de lo que necesita cada puesto, calendario anual de formación y orientación para usar tu crédito FUNDAE. Los talleres se pueden incluir en el plan.",
    precio: 290,
    unidad: "/año",
    boton: { href: "/contacto", label: "Quiero mi plan" },
  },
  recursos: {
    antetitulo: "Recursos gratuitos",
    titulo: "Empieza hoy, sin compromiso",
    texto: "Tres herramientas para ver dónde está tu empresa. Te enviamos el resultado por correo.",
    lista: [
      {
        show: false,
        url: "",
        tipo: "Calculadora",
        titulo: "¿Cuánto te cuestan los cobros atrasados?",
        texto: "Pon tus facturas pendientes y descubre cuánto dinero tienes parado cada mes.",
        accion: "Calcular ahora",
      },
      {
        show: false,
        url: "",
        tipo: "Test",
        titulo: "Autodiagnóstico Lean",
        texto: "Diez preguntas sobre cómo trabajáis y te decimos por dónde empezar a mejorar.",
        accion: "Hacer el test",
      },
      {
        show: false,
        url: "",
        tipo: "Plantilla",
        titulo: "Normas de uso de la IA en tu equipo",
        texto: "Qué datos no se comparten, qué herramientas usar y quién revisa. Lista para adaptar.",
        accion: "Descargar",
      },
    ] as Recurso[],
  },
  extra: [
    {
      titulo: "Formación a medida",
      texto:
        "¿Necesitas otro tema o un curso más largo? Cuéntanos qué necesita tu equipo y te preparamos una propuesta.",
    },
    {
      titulo: "Experiencia",
      texto: "Formación técnica impartida en universidades, escuelas de negocio y empresas del sector. Precios sin IVA.",
    },
  ],
  cierre: {
    titulo: "¿Qué le cuesta más a tu equipo ahora mismo?",
    texto: "Te propongo el taller que encaja, sin compromiso.",
  } as Cierre,
};

// Recursos que se muestran (los que tienen show: true y una url)
export const recursosVisibles = formacion.recursos.lista.filter((r) => r.show && r.url);

// ── / (portada) ─────────────────────────────────────────────────────────────
const desde = (lista: { precio: number }[]) => Math.min(...lista.map((x) => x.precio));

export const home = {
  seo: {
    title: "Administrativa externa en el Anoia y Baix Llobregat | Armartech",
    description:
      "Administrativa externa por horas para autónomos y pymes del Anoia y el Baix Llobregat: facturas, cobros y tecnología al día. Primera reunión gratis.",
  },
  hero: {
    antetitulo: "Gestión administrativa y tecnológica por horas",
    titulo: "Tu oficina al día, sin ampliar plantilla.",
    texto:
      "Para autónomos, pequeñas y medianas empresas del Anoia y el Baix Llobregat, de cualquier sector. Llevo tus facturas, cobros, presupuestos y proveedores, y me ocupo de la parte tecnológica de tu negocio. Pagas solo las horas que necesitas: sin nóminas, sin Seguridad Social y sin contrato laboral.",
    botonPrincipal: { href: "/contacto", label: "Pide una primera reunión gratis" },
    botonSecundario: { href: "#servicios", label: "Ver servicios" },
    ventajas: ["Voy a tu negocio o trabajo en remoto", "Factura mensual, gasto deducible", "Sin permanencia"],
    tarjeta: {
      nombre: "Marianela Marín",
      texto: "Licenciada en Contabilidad y Finanzas. Desarrolladora web y de automatizaciones.",
    },
  },
  antes: {
    titulo: "De ir siempre con prisas a tener la oficina bajo control",
    hoy: {
      titulo: "Hoy",
      items: [
        "Persigues facturas que tendrías que haber cobrado hace semanas",
        "Los presupuestos salen tarde y algún cliente se va",
        "Si un día faltas, todo se para",
        "La web y el correo se quedan sin atender",
        "Te enteras de cómo va el negocio cuando ya es tarde",
      ],
    },
    con: {
      titulo: "Con Armartech",
      items: [
        "Cada factura con seguimiento hasta que se cobra",
        "Presupuestos enviados el mismo día",
        "Cada tarea está escrita y el equipo sabe hacerla",
        "La web, el correo y las herramientas, al día",
        "Cada mes ves qué ganas y qué te cuesta",
      ],
    },
    remate:
      "Piensa en un lunes cualquiera: abres el correo, los cobros de la semana están controlados, la gestoría ya tiene lo que necesita y sabes cómo cerró el mes. Para eso trabajo: para que tu negocio funcione mejor y lo puedas comprobar con números.",
  },
  servicios: {
    antetitulo: "Servicios",
    titulo: "Elige cómo quieres que te ayude",
    // El precio «desde» se calcula a partir de los precios de cada página
    tarjetas: [
      {
        titulo: "Gestión administrativa y tecnológica",
        texto:
          "Delega facturas, cobros, presupuestos y la parte digital de tu negocio, por horas y sin contratar a nadie.",
        desde: desde(administracion.bonos.lista),
        unidad: "/mes",
        enlace: { href: "/administracion", label: "Ver bonos de horas" },
      },
      {
        titulo: "Consultoría de procesos",
        texto:
          "Para cuando todo pasa por ti. Ordeno cómo se trabaja en tu empresa para que avance sin que tengas que estar encima de todo.",
        desde: desde(consultoria.servicios.lista),
        unidad: "",
        enlace: { href: "/consultoria", label: "Ver consultoría" },
      },
      {
        titulo: "Formación",
        texto: "Para que tu equipo resuelva por su cuenta: talleres de IA y Lean en tu empresa y plan formativo anual.",
        desde: Math.min(formacion.plan.precio, desde(formacion.talleres.lista)),
        unidad: "",
        enlace: { href: "/formacion", label: "Ver formación" },
      },
    ],
  },
  guia: {
    antetitulo: "Guía rápida",
    titulo: "¿Qué necesitas?",
    texto:
      "¿Te suena alguna de estas frases? Al lado tienes el servicio pensado para ella. Puedes combinar los que quieras.",
    frases: [
      { frase: "Las facturas, los pagos y los cobros se me acumulan.", servicio: "Bono de horas Básico o Negocio", href: "/administracion#bonos" },
      { frase: "Quiero saber de verdad si gano dinero y en qué se me va.", servicio: "Bono Empresa, con panel de rentabilidad", href: "/administracion#bonos" },
      { frase: "Mi web está desactualizada y el correo es un caos.", servicio: "Gestión tecnológica", href: "/administracion#servicios" },
      { frase: "Hago lo mismo a mano cada semana.", servicio: "Automatizaciones con IA", href: "/administracion#servicios" },
      { frase: "Todo pasa por mí y nada está escrito.", servicio: "Optimización de procesos", href: "/consultoria#servicios" },
      { frase: "Antes de nada, quiero probar con algo pequeño.", servicio: "Mini-auditoría de procesos", href: "/consultoria#servicios" },
      { frase: "Mi equipo necesita formarse y no aprovecho el crédito FUNDAE.", servicio: "Plan formativo del equipo", href: "/formacion#plan" },
      { frase: "Quiero que mi equipo use la IA sin riesgos.", servicio: "Taller Automatiza tu pyme con IA", href: "/formacion#talleres" },
      { frase: "Necesito algo que no está en esta lista.", servicio: "Hablemos y te preparo una propuesta", href: "/contacto" },
    ],
  },
  como: {
    antetitulo: "Cómo trabajo",
    titulo: "De la primera reunión a una oficina que funciona",
    pasos: [
      { titulo: "Reunión gratis", texto: "En tu negocio o por videollamada, 30 minutos para entender qué te está frenando." },
      { titulo: "Propuesta cerrada", texto: "Te propongo solo lo que necesitas, por escrito y con precio cerrado." },
      { titulo: "Puesta en marcha", texto: "Dejo los procesos funcionando con tus herramientas, en tu sede o en remoto." },
      { titulo: "Decides con datos", texto: "Cada mes recibes tus números y un resumen de lo hecho, y automatizo lo que se repite." },
    ],
  },
  persona: {
    antetitulo: "En tu negocio",
    titulo: "En persona cuando importa, en remoto cuando suma",
    texto:
      "Voy a ver a cada cliente a su negocio en el Anoia y el Baix Llobregat, y el día a día lo llevamos en remoto con tus herramientas.",
    tarjetas: [
      { titulo: "Sabes quién lleva tu oficina", texto: "Delegar es más fácil cuando conoces a la persona que se ocupa de tus números." },
      { titulo: "Veo cómo se trabaja de verdad", texto: "El espacio, el recorrido de cada papel y cómo se coordina el equipo." },
      { titulo: "Detecto lo que no sale en pantalla", texto: "Atascos y necesidades que en remoto pasan desapercibidos." },
    ],
  },
  equipo: {
    antetitulo: "Todo coordinado",
    titulo: "Administración, tecnología y procesos, en las mismas manos",
    texto:
      "Llevo yo la administración y la tecnología, y cuando hace falta algo más cuento con profesionales de confianza. Tú tienes un solo contacto.",
    tarjetas: [
      { titulo: "Administración", texto: "Facturas, cobros, presupuestos, proveedores y documentación para la gestoría.", quien: "Yo misma" },
      {
        titulo: "Tecnología y automatización",
        texto: "Web, correo, programa de facturación, automatizaciones con IA y herramientas a medida.",
        quien: "Yo misma, como desarrolladora",
      },
      { titulo: "Procesos Lean", texto: "Análisis de taller o planta, tiempos, desperdicios y mejora continua.", quien: "Ingeniero de procesos colaborador" },
      {
        titulo: "Tu gestoría",
        texto: "Impuestos, contabilidad oficial y nóminas siguen con ella. Me coordino para que reciba todo a tiempo.",
        quien: "En coordinación",
      },
    ],
  },
  quien: {
    titulo: "Quién hay detrás",
    cita: "«Quiero que tu oficina funcione aunque yo no esté.»",
    parrafos: [
      "Mi objetivo es dejar tus procesos tan ordenados y automatizados que cada mes necesites menos horas mías.",
      "Soy Marianela Marín. Tengo diez años de experiencia en contabilidad y costes de producción, y hoy desarrollo webs y automatizaciones con IA. Trabajo como administrativa externa para pymes y autónomos del Anoia y el Baix Llobregat: con orden, confidencialidad y tus números siempre a la vista.",
    ],
    enlace: { href: "/equipo", label: "Conóceme" },
  },
  cierre: {
    antetitulo: "Tu primer paso",
    titulo: "Una reunión gratis para ver por dónde empezar",
    texto: "30 minutos en tu negocio o por videollamada. Sales con una recomendación clara y sin compromiso de continuar.",
  } as Cierre,

  // Bloques retirados de la portada. Cambia show a true para volver a mostrarlos (antes del cierre).
  sobreMi: {
    show: false,
    titulo: "Soy Marianela",
    texto:
      "Desarrolladora de aplicaciones web y, antes, diez años en contabilidad y costes de producción. Por eso no solo te digo cuántas horas pierdes: también cuánto dinero. Vivo en Piera y voy a verte a tu negocio.",
    enlace: { href: "/equipo", label: "Más sobre mí" },
  },
  // Reseñas reales de Google, copiadas tal cual. Ocultas mientras el Perfil de Empresa esté suspendido.
  resenas: {
    show: false,
    titulo: "Lo que dicen en Google",
    enlace: "https://g.page/r/CYcjGJ2WY30PEBM",
    citas: [
      {
        texto:
          "Su calidad, profesionalismo, responsabilidad y compromiso con cada cliente hablan por sí solos. La calidad no es una promesa, sino su sello de identidad.",
        autor: "M-G White Services LLC (Estados Unidos)",
      },
    ],
  },
  diagnostico: {
    show: false,
    titulo: "Pide tu diagnóstico gratuito",
    texto:
      "Cuéntame a qué se dedica tu negocio y qué tarea te gustaría no volver a hacer a mano. Te respondo en 2 días laborables.",
    garantia: "Si no encuentro al menos 3 horas a la semana que ahorrarte, te lo digo y no te propongo nada.",
    incluye: [
      "Qué tareas y procesos se pueden simplificar o automatizar",
      "Cuántas horas al mes podrías ahorrar",
      "Una propuesta con plazo y precio, sin compromiso",
    ],
  },
};

// Nota común de precios
export const notaIva = "Precios sin IVA.";

export const contact = {
  heading: "Contacto",
  body: "Cuéntanos qué quieres mejorar y te preparamos un diagnóstico gratuito, sin compromiso. Trabajamos de forma presencial en toda Catalunya, híbrida u online.",
  topics: [
    "Diagnóstico gratuito",
    "Automatizaciones con IA",
    "Consultoría Lean / procesos",
    "Web o aplicación",
    "Formación técnica",
    "Otro",
  ],
};

// Datos legales: completa antes de publicar (LSSI-CE y RGPD).
// Datos del titular para el aviso legal y la política de privacidad.
// nif: déjalo vacío ("") para que no se muestre; si algún día lo añades, aparecerá solo.
export const legal = {
  holder: "Marianela Marín Mazaira",
  tradeName: "Armartech",
  nif: "",
  address: "Piera (Barcelona)",
  email: site.email,
  updated: "noviembre de 2026",
};
