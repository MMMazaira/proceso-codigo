// Todo el contenido editable del sitio vive aquí.
// Cambia el nombre de marca, textos o datos de contacto sin tocar los componentes.

// Zona de trabajo: la misma en toda la web. ZONA para la línea de ubicación y frases sueltas; ZONA_TEXTO dentro de una frase.
// La dirección real (Piera, Barcelona) se mantiene solo donde es una dirección: ubicación, aviso legal y datos para Google.
export const ZONA = "Anoia y Baix Llobregat";
// Dentro de una frase («en el …», «del …»)
export const ZONA_TEXTO = "Anoia y el Baix Llobregat";

// Llamadas al final de las páginas de servicio y de los artículos del blog
export const llamadaZona = {
  servicio: `Diagnóstico gratuito y sin compromiso, en tu negocio en el ${ZONA_TEXTO} u online.`,
  blog: `Pide tu diagnóstico gratuito y te decimos cuánto tiempo podrías ahorrar. Sin compromiso, en tu negocio en el ${ZONA_TEXTO} u online.`,
};

export const site = {
  name: "Armartech",
  tagline: "Gestión administrativa y tecnológica por horas",
  url: "https://www.armartechweb.com",
  // Descripción para Google y redes (máximo unos 155 caracteres)
  description:
    "Administrativa externa por horas para autónomos y pymes del Anoia y el Baix Llobregat: facturas, cobros y tecnología al día. Primera reunión gratis.",
  location: `Piera (Barcelona) · ${ZONA}`,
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

// Menú principal (todas las páginas)
export const nav = [
  { href: "/administracion", label: "Administración" },
  { href: "/consultoria", label: "Consultoría" },
  { href: "/formacion", label: "Formación" },
  { href: "/#sobre-mi", label: "Sobre mí" },
  { href: "/contacto", label: "Contacto" },
];

// Pie de página (Blog y QR salen del menú y van aquí)
export const footer = {
  lema: "Gestión administrativa y tecnológica por horas",
  zona: `Piera (Barcelona) · ${ZONA}`,
  enlaces: [
    { href: "/blog", label: "Blog" },
    { href: "/herramientas/qr-resenas", label: "QR de reseñas gratis" },
    { href: "/equipo", label: "Sobre mí" },
    { href: "/aviso-legal", label: "Aviso legal" },
    { href: "/privacidad", label: "Privacidad" },
  ],
};

// Acción principal de toda la web: pedir el diagnóstico gratuito
export const diagnosticoTema = "Primera reunión gratis";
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
        "Ejercicios prácticos y seguimiento",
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
      name: "Marianela Marín",
      role: "Gestión administrativa y tecnológica para pymes y autónomos",
      // Guarda tu foto con este nombre en /public; mientras no exista se muestran las iniciales.
      photo: "/marianela-marin-mazaira.jpg",
      initials: "MM",
      bio: "Licenciada en Contabilidad y Finanzas, con experiencia en contabilidad y control de costes en la industria. Técnica superior en Desarrollo de Aplicaciones Web, con prácticas en Volkswagen Group Services. Ahora estoy cursando el certificado de Gestión contable y gestión administrativa para auditoría (nivel 3). He impartido clases de marketing y de mejora de negocio para empresas.",
    },
  ] satisfies Person[],
  // Segundo párrafo de la página «Sobre mí» (/equipo)
  bio2: "Por eso llevo tu oficina con criterio de contable y la simplifico con tecnología: facturas, cobros y presupuestos al día, y lo que se repite, automatizado. Trabajo en el Anoia y el Baix Llobregat, en persona o en remoto.",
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

// Tarjeta con precio (planes, consultoría y talleres)
export type Oferta = {
  antetitulo?: string;
  titulo: string;
  precio: number;
  unidad: string;
  // «desde» delante del precio
  desde?: boolean;
  texto: string;
  destacado?: boolean;
  etiqueta?: string;
  remate?: string;
  listas?: { titulo: string; items: string[] }[];
  // Texto pequeño debajo de «Incluye» (volumen del plan)
  volumen?: string;
  nota?: string;
  enlace?: Enlace;
};

// Plan mensual de /administracion: una Oferta con el tope de documentos al mes
// que usa la calculadora de la portada para recomendarlo.
export type Plan = Oferta & { documentos: number };

// Paso numerado («Cómo empezamos», «Así empezamos») y pregunta frecuente
export type Resena = { nombre: string; negocio: string; localidad: string; texto: string };
export type Paso = { titulo: string; texto: string };
export type Pregunta = { pregunta: string; respuesta: string };

// ── /administracion ─────────────────────────────────────────────────────────
export const administracion = {
  seo: {
    title: "Administrativa externa para pymes: planes mensuales | Armartech",
    description:
      "Planes mensuales desde 180 €/mes para autónomos y pymes del Anoia y el Baix Llobregat: facturas, cobros, proveedores y tecnología, coordinado con tu gestoría.",
  },
  hero: {
    antetitulo: "Gestión administrativa y tecnológica",
    titulo: "Delega la oficina,",
    tituloDestacado: "no el control.",
    texto:
      "Facturas, cobros, presupuestos, proveedores y la parte digital de tu negocio, con un plan mensual según lo que quieras delegar. Cada mes recibes un informe y tus números. Para talleres, carpinterías, pequeños fabricantes, instaladores y autónomos.",
    botones: [{ href: "/contacto?tema=administracion", label: "Pide una reunión gratis" }] as Enlace[],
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
        nota: "Automatizaciones sueltas dentro de tu plan; si quieres dejar la oficina automatizada de una vez, mira la consultoría.",
        enlace: { href: "/consultoria#servicios", label: "Ver consultoría" },
        items: [
          "Web actualizada: textos, precios y fotos",
          "Correo, agenda y documentos en la nube",
          "Automatizaciones con IA para lo que se repite",
          "Programa de facturación, preparado para Verifactu",
          "Herramientas a medida cuando las necesites",
        ],
      },
    ],
  },
  ahorro: {
    titulo: "Lo que ahorras al no contratar",
    texto:
      "En la mayoría de autónomos y pymes, la gestión administrativa y tecnológica no llena una jornada. Con un plan mensual pagas el trabajo hecho, no un puesto.",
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
      titulo: "Armartech con un plan mensual",
      items: [
        "Una cuota fija según lo que delegas, con una factura al mes",
        "Sin contrato laboral ni costes sociales",
        "Experiencia en contabilidad desde el primer día",
        "Uso mis propias herramientas",
        "Administración y tecnología en una misma persona",
      ],
    },
  },
  planes: {
    titulo: "Planes mensuales",
    texto:
      "Eliges el plan según lo que quieres delegar. Cada plan tiene un volumen orientativo de documentos al mes; en la primera reunión vemos el tuyo y te digo cuál te encaja. Cada mes recibes un informe de lo que he hecho.",
    // texto: frase del cliente · remate: la promesa · listas: qué incluye · volumen: tope orientativo
    // documentos: tope que usa la calculadora de la portada (el último plan recoge todo lo que pase del anterior)
    lista: [
      {
        titulo: "Orden",
        desde: true,
        precio: 180,
        unidad: "/mes",
        documentos: 25,
        texto: "«Los papeles se me acumulan y la gestoría siempre me los pide a última hora.»",
        remate: "Todo registrado y listo para tu gestoría cada trimestre.",
        listas: [
          {
            titulo: "Incluye",
            items: [
              "Registro de facturas de proveedores y gastos",
              "Conciliación bancaria",
              "Documentación del trimestre preparada para tu gestoría",
              "Archivo digital ordenado",
            ],
          },
        ],
        volumen: "Hasta 25 documentos al mes · 1 cuenta bancaria · 1 visita al trimestre",
      },
      {
        titulo: "Cobro",
        desde: true,
        precio: 340,
        unidad: "/mes",
        documentos: 50,
        destacado: true,
        etiqueta: "El más elegido",
        texto: "«Facturo tarde y siempre hay alguien que no me ha pagado.»",
        remate: "Tus facturas salen el mismo día y se cobran.",
        listas: [
          {
            titulo: "Incluye",
            items: [
              "Todo lo del plan Orden",
              "Emisión de facturas y presupuestos",
              "Seguimiento de cobros y recordatorios automáticos",
              "Previsión de cobros del mes",
              "Web y correo al día",
            ],
          },
        ],
        volumen: "Hasta 50 documentos al mes · 2 cuentas bancarias · 1 visita al mes",
      },
      {
        titulo: "Control",
        desde: true,
        precio: 640,
        unidad: "/mes",
        documentos: 80,
        texto: "«Vendo, pero no sé qué productos ni qué clientes me dejan dinero.»",
        remate: "Sabes cuánto ganas con cada producto y con cada cliente.",
        listas: [
          {
            titulo: "Incluye",
            items: [
              "Todo lo del plan Cobro",
              "Coste real por producto o trabajo (escandallo)",
              "Panel de rentabilidad y previsión de caja",
              "Reunión mensual de resultados conmigo",
              "Coordinación con tu gestoría antes de cada cierre",
            ],
          },
        ],
        volumen: "Hasta 80 documentos al mes · 3 cuentas bancarias · 2 visitas al mes",
      },
    ] as Plan[],
    nota: "Precios sin IVA. Un documento es una factura emitida o recibida, o un gasto. Si durante tres meses seguidos tu volumen supera el de tu plan, te propongo el siguiente. Sin permanencia: avisas con 30 días.",
    gestoria: "No sustituyo a tu gestoría: le dejo el trabajo hecho y ordenado.",
    noIncluye: {
      titulo: "Qué no incluye ningún plan",
      items: [
        "Presentar impuestos y declaraciones (los presenta tu gestoría)",
        "Contabilidad oficial, cuentas anuales y nóminas",
        "Atención telefónica a tus clientes",
        "Trabajos fuera del plan: 40 €/hora o presupuesto cerrado, siempre avisando antes",
      ],
    },
    precioHora: 40,
    notaHoras: "Trabajos fuera del plan:",
    // Tarjeta pequeña debajo de los planes
    soloPanel: {
      titulo: "Solo el panel",
      texto: "¿No necesitas un plan y solo quieres ver tus números? Panel de rentabilidad mensual, sin plan: 49 €/mes.",
      enlace: { href: "/contacto?tema=administracion", label: "Pedir información" },
    },
  },
  gestoria: {
    titulo: "Lo que llevo yo y lo que sigue con tu gestoría",
    texto: "No sustituyo a tu gestoría: le dejo el trabajo hecho y ordenado.",
    antes: {
      titulo: "Lo llevo yo",
      items: [
        "Facturas, presupuestos y cobros",
        "Proveedores y pagos",
        "Archivo y documentación del día a día",
        "Web, correo y herramientas",
        "Automatizaciones de lo que se repite",
      ],
    },
    despues: {
      titulo: "Sigue con tu gestoría",
      items: [
        "Impuestos y declaraciones",
        "Contabilidad oficial y cuentas anuales",
        "Nóminas y Seguridad Social",
        "Trámites con Hacienda y la Administración",
      ],
    },
  },
  empezar: {
    titulo: "Cómo empezamos",
    pasos: [
      {
        titulo: "Reunión gratis",
        texto: "En tu negocio o por videollamada: vemos qué tareas te quitan más tiempo y qué plan te encaja.",
      },
      {
        titulo: "Primer mes: ordenar y conectar",
        texto:
          "Me das acceso de solo lectura al banco y a tu programa de facturación, y dejo todo ordenado y al día.",
      },
      {
        titulo: "Cada mes, cuentas claras",
        texto: "Te envío un informe de lo que he hecho, lo pendiente de cobro y, en el plan Control, tu panel de rentabilidad.",
      },
    ] as Paso[],
  },
  preguntas: {
    titulo: "Preguntas frecuentes",
    lista: [
      {
        pregunta: "¿Hay permanencia?",
        respuesta:
          "No. Avisas con 30 días y lo dejamos. Las condiciones quedan por escrito en una propuesta sencilla que firmamos antes de empezar.",
      },
      {
        pregunta: "¿Y si llevo meses de retraso?",
        respuesta:
          "Primero hacemos una puesta al día con presupuesto cerrado, aparte del plan, para que empieces con todo en orden.",
      },
      {
        pregunta: "¿Cómo te paso los documentos?",
        respuesta:
          "Con acceso de solo lectura al banco y al programa de facturación, o en una carpeta compartida. Nada de papeles sueltos ni contraseñas por WhatsApp.",
      },
      {
        pregunta: "¿Mis datos están seguros?",
        respuesta:
          "Firmamos un contrato de encargo de tratamiento de datos según el RGPD y solo accedo a lo que necesito para trabajar.",
      },
      {
        pregunta: "¿Puedo cambiar de plan?",
        respuesta: "Sí, de un mes para otro, según el trabajo que tengas.",
      },
    ] as Pregunta[],
  },
  cierre: cierreHoras,
};

// ── /consultoria ────────────────────────────────────────────────────────────
export const consultoria = {
  seo: {
    title: "Rentabilidad y automatización para pymes | Armartech",
    description:
      "Radiografía de rentabilidad, oficina automatizada en 30 días y tus números cada mes, para pymes y autónomos del Anoia y el Baix Llobregat.",
  },
  hero: {
    antetitulo: "Consultoría",
    titulo: "De saber dónde se pierde el dinero",
    tituloDestacado: "a dejarlo resuelto.",
    texto:
      "Soy contable y desarrolladora: primero miro tus números y después dejo funcionando lo que te ahorra tiempo y dinero, con precio cerrado. Voy a tu negocio en el Anoia y el Baix Llobregat.",
    botones: [{ href: "/contacto?tema=consultoria", label: "Pide una reunión gratis" }] as Enlace[],
  },
  servicios: {
    antetitulo: "Proyectos con precio cerrado",
    titulo: "Entender tus números y dejarlo funcionando",
    texto:
      "Cada proyecto tiene principio, fin y precio cerrado. Cuando termina, lo usas tú o, si prefieres que lo lleve yo cada mes, pasas a un plan mensual.",
    lista: [
      {
        antetitulo: "1 · Entender tus números",
        titulo: "Radiografía de rentabilidad",
        precio: 290,
        unidad: "pago único",
        texto: "Facturas, pero no sabes qué productos, clientes o trabajos te dejan dinero y cuáles te lo quitan.",
        remate:
          "Analizo de 3 a 6 meses de facturas y gastos, calculo el coste real de lo que vendes y te explico, por escrito y en persona, dónde ganas, dónde pierdes y las 3 mejoras prioritarias.",
        nota: "Si contratas el plan Cobro o Control en los 30 días siguientes, te descuento los 290 €.",
        enlace: { href: "/contacto?tema=consultoria", label: "Quiero mi radiografía" },
      },
      {
        antetitulo: "2 · Dejarlo funcionando",
        titulo: "Oficina automatizada en 30 días",
        precio: 950,
        unidad: "pago único",
        destacado: true,
        texto: "Presupuestos que salen tarde, cobros que nadie reclama y datos que se copian dos veces.",
        remate:
          "Dejo escrito cómo trabajáis y funcionando 3 automatizaciones: presupuestos, recordatorios de cobro y citas por WhatsApp. Tu equipo sale sabiendo usarlas.",
        nota: "Después, mantenimiento desde 29 € al mes o dentro de tu plan mensual.",
        enlace: { href: "/contacto?tema=consultoria", label: "Pedir propuesta" },
      },
    ] as Oferta[],
    enlacePlanes: { href: "/administracion#planes", label: "¿Prefieres que lo lleve yo cada mes? Ver planes mensuales" },
    lean: {
      antetitulo: "Para talleres y plantas",
      titulo: "Lean Manufacturing en producción",
      texto:
        "Paradas, tiempos de cambio, orden del puesto (5S) y desperdicios en planta. Junto a un ingeniero de procesos colaborador, con experiencia en automoción.",
      boton: { href: "/contacto?tema=consultoria", label: "Pedir presupuesto" },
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
    title: "Formación técnica y talleres de IA para empresas | Armartech",
    description:
      "Cursos de Lean, riesgo eléctrico, vehículo eléctrico, energía y robótica, y talleres de IA para tu equipo. Adaptados a tu empresa y bonificables por FUNDAE.",
  },
  hero: {
    antetitulo: "Formación para empresas",
    titulo: "Tu equipo, al día",
    tituloDestacado: "con la técnica y con la IA.",
    texto:
      "Cursos técnicos y talleres prácticos en tu empresa, con tus instalaciones y tus casos reales. Para que el equipo resuelva sin tener que preguntarte cada cosa.",
    boton: { href: "/contacto", label: "Pide tu taller" },
    botonRecursos: { href: "#recursos", label: "Ver herramientas gratis" },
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
  tecnica: {
    antetitulo: "Formación técnica",
    titulo: "Para la planta, el taller y el mantenimiento",
    texto:
      "Las máquinas y las instalaciones cambian más rápido que la formación del equipo. Preparamos cursos técnicos sobre vuestras instalaciones y vuestro trabajo real, para que se apliquen desde el primer día. Los imparte un ingeniero de procesos colaborador, con experiencia en automoción.",
    temas: [
      { titulo: "Lean Manufacturing y 5S", texto: "Orden del puesto, desperdicios y tiempos de cambio, con ejercicios en vuestra planta." },
      {
        titulo: "Electricidad y riesgo eléctrico",
        texto: "Fundamentos y prevención del riesgo eléctrico, adaptados a los equipos de tu empresa.",
      },
      {
        titulo: "Vehículo eléctrico y alta tensión",
        texto: "Para talleres y flotas: cómo funciona, cómo se trabaja con seguridad y qué cambia en el mantenimiento.",
      },
      { titulo: "Energía", texto: "Eficiencia energética y control del consumo en la instalación." },
      {
        titulo: "Robótica y automatización",
        texto: "Fundamentos de robots y automatismos industriales para operarios y mantenimiento.",
      },
    ],
    pasos: [
      { titulo: "Vemos qué necesita el equipo", texto: "Hablamos con quien dirige el área y vemos el nivel de partida." },
      { titulo: "Adaptamos el programa", texto: "Contenidos y ejercicios sobre vuestras máquinas e instalaciones." },
      { titulo: "Impartimos el curso", texto: "En tu empresa o en un centro de formación." },
      {
        titulo: "Seguimiento",
        texto: "Comprobamos lo aprendido y resolvemos las dudas que salen al aplicarlo en el día a día.",
      },
    ] as Paso[],
    boton: { href: "/contacto?tema=formacion-tecnica", label: "Pide información" },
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
    antetitulo: "Herramientas gratis",
    titulo: "Pruébalas ahora, sin registrarte",
    texto: "Dos herramientas que ya puedes usar en tu negocio. Funcionan en tu navegador y no guardan ningún dato.",
    lista: [
      {
        show: true,
        url: "/#calculadora",
        tipo: "Calculadora",
        titulo: "¿Cuánto te cuesta tu oficina?",
        texto: "Pon tus números y mira las horas y el dinero que se van en presupuestos, facturas y cobros.",
        accion: "Usar la calculadora",
      },
      {
        show: true,
        url: "/herramientas/qr-resenas",
        tipo: "Cartel con QR",
        titulo: "Consigue más reseñas en Google",
        texto:
          "Crea un cartel A5 con código QR para que tus clientes te dejen su opinión. En castellano o catalán, listo para imprimir.",
        accion: "Crear mi cartel",
      },
    ] as Recurso[],
  },
  extra: [
    {
      titulo: "Adaptado a tu equipo",
      texto:
        "Cualquiera de estos temas se adapta a cómo trabajáis: practicamos con vuestras facturas, vuestros correos y las herramientas que ya usáis. En tu empresa o online en directo. Se puede incluir en el plan de formación anual.",
      enlace: { href: "/contacto?tema=formacion", label: "Pide una propuesta a medida" },
    },
    {
      titulo: "Experiencia",
      texto: "Formación técnica impartida en universidades, escuelas de negocio y empresas del sector. Precios sin IVA.",
    },
  ] as { titulo: string; texto: string; enlace?: Enlace }[],
  preguntas: {
    titulo: "Preguntas frecuentes",
    lista: [
      {
        pregunta: "¿Es bonificable?",
        respuesta:
          "Puede serlo con el crédito de formación de la empresa (FUNDAE). Te ayudamos a comprobarlo y a encajarlo en tu plan formativo.",
      },
      {
        pregunta: "¿Quién imparte los cursos?",
        respuesta:
          "Los cursos técnicos, un ingeniero de procesos colaborador con experiencia en automoción. Los talleres de IA y herramientas digitales los imparto yo, Marianela Marín.",
      },
      {
        pregunta: "¿Dónde se hacen?",
        respuesta:
          "En tu empresa, con tus equipos, o en un centro de formación. Los talleres de IA también se pueden hacer online en directo.",
      },
    ] as Pregunta[],
  },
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
    title: `Administrativa externa en el ${ZONA_TEXTO} | Armartech`,
    description:
      "Administrativa externa por horas para autónomos y pymes del Anoia y el Baix Llobregat: facturas, cobros y tecnología al día. Primera reunión gratis.",
  },
  hero: {
    antetitulo: "Gestión administrativa y tecnológica por horas",
    titulo: "Tu oficina al día,",
    tituloDestacado: "sin ampliar plantilla.",
    texto:
      "Para talleres, pequeños fabricantes, instaladores, autónomos y pymes del Anoia y el Baix Llobregat. Llevo tus facturas, cobros, presupuestos y proveedores, y me ocupo de la parte tecnológica de tu negocio. Pagas un plan mensual según lo que delegas: sin nóminas, sin Seguridad Social y sin contrato laboral.",
    botonPrincipal: { href: "/contacto", label: "Pide una primera reunión gratis" },
    botonSecundario: { href: "#servicios", label: "Ver servicios" },
    ventajas: ["Voy a tu negocio o trabajo en remoto", "Factura mensual, gasto deducible", "Sin permanencia"],
    tarjeta: {
      nombre: "Marianela Marín",
      texto: "Licenciada en Contabilidad y Finanzas. Desarrolladora web y de automatizaciones.",
    },
  },
  antes: {
    titulo: "Lo que cambia cuando la oficina deja de depender de ti",
    hoy: {
      titulo: "Hoy",
      items: [
        "Haces las facturas por la noche o el fin de semana",
        "Hay clientes que te deben y no tienes tiempo de reclamar",
        "Los presupuestos salen tarde y algún trabajo se pierde",
        "La web y el correo se quedan sin atender",
        "No sabes si un trabajo te ha salido rentable hasta mucho después",
      ],
    },
    con: {
      titulo: "Con Armartech",
      items: [
        "Las facturas salen al terminar cada trabajo",
        "Cada cobro tiene su recordatorio hasta que entra",
        "El presupuesto sale el mismo día",
        "La web, el correo y las herramientas, al día",
        "Cada mes sabes qué ganas con cada cliente",
      ],
    },
    remate:
      "Piensa en un viernes por la tarde: cierras a tu hora, las facturas de la semana ya están enviadas y los cobros pendientes tienen su recordatorio. Para eso trabajo.",
    enlace: { href: "#calculadora", label: "¿Cuánto te cuesta a ti? Calcúlalo" },
  },
  calculadora: {
    antetitulo: "Calculadora gratis",
    titulo: "¿Cuánto te cuesta tu oficina?",
    texto:
      "Pon los números de tu negocio y mira al momento las horas y el dinero que se te van en presupuestos, facturas y cobros.",
    // Textos y datos de la calculadora (src/components/CalculadoraCostes.tsx). No guarda ni envía nada.
    // Selector opcional: al elegir un sector se rellenan las casillas con sus datos de ejemplo
    sectorLabel: "¿Quieres ver un ejemplo?",
    sectorVacio: "Elige un sector",
    // Datos en el mismo orden que «campos». Las casillas vacías muestran en gris los de «Otros servicios».
    sectores: [
      { nombre: "Taller mecánico", datos: [35, 10, 15, 80, 4, 1, 250, 30] },
      { nombre: "Instalador o electricista", datos: [40, 8, 30, 30, 6, 2, 600, 60] },
      { nombre: "Inmobiliaria", datos: [40, 3, 45, 8, 10, 0.5, 3000, 15] },
      { nombre: "Pequeña fábrica", datos: [45, 6, 40, 50, 5, 3, 1500, 60] },
      { nombre: "Otros servicios", datos: [35, 5, 20, 25, 5, 1, 300, 30] },
    ],
    sectorPlaceholder: "Otros servicios",
    campos: [
      "Valor de tu hora (€/h)",
      "Presupuestos a la semana",
      "Minutos por presupuesto",
      "Facturas al mes",
      "Minutos por factura",
      "Horas a la semana reclamando pagos",
      "Importe medio por factura (€)",
      "Días que tardan en pagarte",
    ],
    resultado: {
      titulo: "Tu oficina te cuesta al mes",
      horas: "Horas al mes",
      horasAutomatizadas: "Con automatización",
      vacio: "Rellena tus datos y verás aquí lo que te cuesta tu oficina.",
      plan: "Plan que te encaja",
      // {N} = documentos al mes estimados: facturas emitidas × 2 (las recibidas no se piden)
      planNota: "Para unos {N} documentos al mes: tus facturas × 2, contando las recibidas.",
      pendiente: "Dinero sin cobrar en cada momento",
      // {X} se sustituye por lo que liberas cobrando 7 días antes (redondeado a la centena)
      semanaAntes: "Si cobras una semana antes, liberas {X}",
      boton: { href: "/contacto?tema=diagnostico&utm_source=calculadora", label: "Pide una primera reunión gratis" },
      aviso: "Estimación orientativa.",
    },
    // Planes con su tope de documentos y precio, sacados de /administracion
    planes: administracion.planes.lista.map((p) => ({ titulo: p.titulo, documentos: p.documentos, precio: p.precio })),
  },
  servicios: {
    antetitulo: "Servicios",
    titulo: "Tres formas de quitarte trabajo de encima",
    // El precio «desde» se calcula a partir de los precios de cada página
    tarjetas: [
      {
        titulo: "Gestión administrativa y tecnológica",
        texto:
          "Delega facturas, cobros, proveedores y la parte digital de tu negocio, sin contratar a nadie. Planes mensuales con lo que necesitas.",
        desde: desde(administracion.planes.lista),
        unidad: "/mes",
        enlace: { href: "/administracion#planes", label: "Ver planes" },
      },
      {
        titulo: "Rentabilidad y automatización",
        texto:
          "Un proyecto con precio cerrado para saber dónde ganas y dónde pierdes dinero, y dejarlo resuelto con herramientas que funcionan desde el primer mes.",
        // Solo los servicios de pago único (la cuota mensual no cuenta para el «desde»)
        desde: desde(consultoria.servicios.lista.filter((o) => o.unidad === "pago único")),
        unidad: "",
        enlace: { href: "/consultoria", label: "Ver consultoría" },
      },
      {
        titulo: "Formación",
        texto: "Para que tu equipo resuelva por su cuenta: cursos técnicos, talleres de IA y Lean en tu empresa, y plan formativo anual.",
        desde: Math.min(formacion.plan.precio, desde(formacion.talleres.lista)),
        unidad: "",
        enlace: { href: "/formacion", label: "Ver formación" },
      },
    ],
  },
  guia: {
    antetitulo: "Guía rápida",
    titulo: "¿Qué necesitas?",
    texto: "Busca la frase que más se parece a lo que te pasa y mira por dónde empezar.",
    frases: [
      { frase: "Los papeles se me acumulan para la gestoría.", servicio: "Plan Orden", href: "/administracion#planes" },
      { frase: "Cada mes me peleo con las facturas y no sé quién me debe.", servicio: "Plan Cobro", href: "/administracion#planes" },
      { frase: "Necesito ver los números del mes sin esperar al trimestre.", servicio: "Plan Control", href: "/administracion#planes" },
      { frase: "Mi web está desactualizada y el correo es un caos.", servicio: "Gestión tecnológica", href: "/administracion#servicios" },
      { frase: "Hago lo mismo a mano cada semana.", servicio: "Automatizaciones con IA", href: "/administracion#servicios" },
      { frase: "Vendo mucho, pero no sé cuánto gano con cada producto.", servicio: "Radiografía de rentabilidad", href: "/consultoria#servicios" },
      { frase: "Quiero que la oficina funcione sola en un mes.", servicio: "Oficina automatizada en 30 días", href: "/consultoria#servicios" },
      { frase: "Tengo crédito de formación y no sé en qué usarlo.", servicio: "Plan formativo del equipo", href: "/formacion#plan" },
      { frase: "Quiero que mi equipo use la IA sin riesgos.", servicio: "Taller Automatiza tu pyme con IA", href: "/formacion#talleres" },
      { frase: "Lo mío no encaja en ninguna de estas frases.", servicio: "Cuéntamelo y te preparo una propuesta", href: "/contacto" },
    ],
  },
  como: {
    antetitulo: "Cómo trabajo",
    titulo: "Así empezamos",
    pasos: [
      { titulo: "Reunión gratis", texto: "En tu negocio, sin prisas: me cuentas cómo trabajáis y qué te quita más tiempo." },
      { titulo: "Propuesta por escrito", texto: "Te digo qué haría, cuántas horas y cuánto cuesta. Sin letra pequeña." },
      { titulo: "Primer mes", texto: "Ordeno, conecto tus herramientas y dejo funcionando lo que más se repite." },
      {
        titulo: "Cada mes, menos trabajo para ti",
        texto: "Te paso un informe de lo que he hecho y tus números, y seguimos automatizando lo que se repite.",
      },
    ] as Paso[],
  },
  persona: {
    antetitulo: "En tu negocio",
    titulo: "Voy a verte a tu negocio",
    texto:
      "Trabajo en el Anoia y el Baix Llobregat. La primera reunión y la puesta en marcha las hago en tu taller, tu local o tu oficina; el día a día, en remoto.",
    tarjetas: [
      { titulo: "Siempre hablas conmigo", texto: "Sin centralitas ni cambios de persona: quien lleva tu oficina es quien te atiende." },
      {
        titulo: "Veo tu día a día",
        texto: "Entender cómo trabajáis en el taller o en la tienda me ayuda a proponer lo que de verdad sirve.",
      },
      { titulo: "Me adapto a tu horario", texto: "Visitas a primera hora o a media tarde, cuando a ti te va bien." },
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
    cita: "«Sé dónde se pierde el dinero en una oficina, y sé automatizarlo.»",
    parrafos: [
      "Soy Marianela Marín, licenciada en Contabilidad y Finanzas y desarrolladora web. Llevo tu oficina con criterio de contable y la simplifico con tecnología.",
      "Trabajo como administrativa externa para autónomos y pymes del Anoia y el Baix Llobregat: con orden, confidencialidad y tus números siempre a la vista.",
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
      "Desarrolladora de aplicaciones web y licenciada en Contabilidad y Finanzas, con experiencia en contabilidad y costes. Por eso no solo te digo cuántas horas pierdes: también cuánto dinero. Vivo en Piera y voy a verte a tu negocio.",
    enlace: { href: "/equipo", label: "Más sobre mí" },
  },
  // Reseñas de clientes reales. Añádelas aquí (tal cual las escriba el cliente) y pon show a true.
  // Mientras la lista esté vacía, la sección no aparece aunque show sea true.
  clientes: {
    show: false,
    titulo: "Lo que dicen mis clientes",
    lista: [] as Resena[],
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
  antetitulo: "Contacto",
  heading: "Hablemos",
  headingDestacado: "de tu oficina",
  body: "Cuéntame qué te quita tiempo y te propongo por dónde empezar. La primera reunión es gratis, en tu negocio o por videollamada. Te respondo en menos de 24 horas laborables.",
  topics: [
    "Primera reunión gratis",
    "Plan mensual de administración",
    "Rentabilidad y automatización",
    "Formación técnica",
    "Talleres de IA",
    "Web o aplicación",
    "Otro",
  ],
  // ?tema= de los enlaces a /contacto → tema preseleccionado en el formulario.
  // Un tema que no esté aquí deja el selector sin preseleccionar.
  temasPorEnlace: {
    diagnostico: "Primera reunión gratis",
    administracion: "Plan mensual de administración",
    consultoria: "Rentabilidad y automatización",
    "formacion-tecnica": "Formación técnica",
    formacion: "Talleres de IA",
    web: "Web o aplicación",
  } as Record<string, string>,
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
