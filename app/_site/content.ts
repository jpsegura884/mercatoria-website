export type Lang = "en" | "es";

export const CONTACT = {
  email: "jp@mercatoria.mx",
  phone: "+1 (804) 499-9061",
  phoneHref: "+18044999061",
  whatsapp: "https://wa.me/18044999061",
};

// Set to a number (e.g. 94) once measured on pagespeed.web.dev, and paste the report link.
// Until then the Proof card links to a live test instead of showing a score.
export const PAGESPEED: { score: number | null; reportUrl: string } = {
  score: null,
  reportUrl: "https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fwww.mercatoria.mx%2F&form_factor=mobile",
};

export type Concept = {
  id: string;
  name: string;
  url: string;
  kind: Record<Lang, string>;
  place: Record<Lang, string>;
};

// Every site below is an unsolicited concept. None of these businesses are clients.
export const concepts: Concept[] = [
  {
    id: "tres-machos",
    name: "Tres Machos",
    url: "https://tresmachos.vercel.app/",
    kind: { en: "Mexican restaurant", es: "Restaurante mexicano" },
    place: { en: "Richmond, VA", es: "Richmond, Virginia" },
  },
  {
    id: "sacred-cow",
    name: "Sacred Cow Tavern",
    url: "https://sacredcowtavern.vercel.app/",
    kind: { en: "Neighborhood bar", es: "Bar de barrio" },
    place: { en: "Cedar Rapids, IA", es: "Cedar Rapids, Iowa" },
  },
  {
    id: "beans-bites",
    name: "Bean’s Bites",
    url: "https://beans-bites-demo.vercel.app/",
    kind: { en: "Custom cake bakery", es: "Pastelería por encargo" },
    place: { en: "Home bakery", es: "Repostería en casa" },
  },
  {
    id: "life-time-fence",
    name: "Life Time Fence Co.",
    url: "https://lifetime-fence-concept.vercel.app/",
    kind: { en: "Fence contractor", es: "Instalación de cercas" },
    place: { en: "Eastern Iowa", es: "Este de Iowa" },
  },
  {
    id: "athletic-applications",
    name: "Athletic Applications",
    url: "https://athletic-applications.vercel.app/",
    kind: { en: "Sports field services", es: "Mantenimiento de campos deportivos" },
    place: { en: "Phoenix, AZ", es: "Phoenix, Arizona" },
  },
];

const en = {
  meta: {
    title: "Mercatoria — Websites for local businesses",
    description:
      "Mercatoria designs and builds websites for restaurants, contractors, bakeries and other local businesses. See a free preview of your new site before you pay anything.",
  },
  nav: { work: "Work", included: "What’s included", process: "How it works", faq: "FAQ", cta: "Free preview", home: "Mercatoria, home" },
  hero: {
    h1: "Websites for local businesses",
    intro: "We design and build websites for your business.",
    question: "Want to see what your brand could look like?",
    primary: "Get your free preview",
    whatsapp: "Message us on WhatsApp",
    facts: ["Based in Mexico", "We work in English and Spanish", "Serving the US and Mexico"],
    caption: "Shown: Tres Machos and Athletic Applications, two concept sites we built. Neither business is a client.",
  },
  label: { concept: "Concept", mockup: "Mock-up" },
  work: {
    kicker: "Concept work",
    h2: "Five sample sites, built around real local businesses",
    hint: "Hover to stop. Move left or right to browse.",
    hintTouch: "Swipe to browse.",
    note:
      "None of these businesses hired us, and we’re not affiliated with them. We built these sites on our own to show what a site from us looks like for different kinds of businesses.",
    open: "Open the concept site",
    desktopAlt: (name: string) => `Concept website for ${name}, desktop screenshot`,
    phoneAlt: (name: string) => `Concept website for ${name}, phone screenshot`,
  },
  included: {
    kicker: "What’s included",
    h2: "What you get",
    items: [
      {
        title: "A design made for your business",
        text: "Your photos, your colors, your words. We don’t start from a template, so your site won’t look like the shop down the street.",
      },
      {
        title: "Built for phones first",
        text: "Most people will find you on their phone. Every page is designed for a small screen first, then for a computer.",
      },
      {
        title: "Ready for Google",
        text: "Your name, hours, address and services are set up so search engines can read them, and the pages load fast.",
      },
      {
        title: "Hosting, domain and monthly updates",
        text: "We set up your web address and hosting, and make changes every month: new menu, new hours, new photos. Just send us a message.",
      },
    ],
  },
  proof: {
    kicker: "Proof",
    h2: "Check the work yourself",
    speed: {
      title: "Speed test",
      scoreLabel: "PageSpeed mobile score",
      textNoScore: "Run Google’s PageSpeed test on this website, mercatoria.mx. The link opens Google’s own report, run live.",
      textScore: "Google PageSpeed, mobile, for this website, mercatoria.mx. The link opens the full report.",
      link: "Open the PageSpeed report",
    },
    phone: {
      title: "On a phone",
      text: "The Sacred Cow Tavern concept on an iPhone-size screen. Screenshot taken December 2026.",
    },
    search: {
      title: "In search results",
      text: "How the Tres Machos concept’s title and description would look in Google. The concept itself is hidden from search.",
      resultTitle: "Tres Machos | Mexican Restaurant in Glen Allen & Richmond, VA",
      resultText:
        "Tres Machos Cantina & Cocina: sizzling fajitas, monster burritos, birria and famous margaritas at two Richmond-area locations: Glen Allen and Westwood.",
    },
  },
  process: {
    kicker: "How it works",
    h2: "From first message to a live site in three steps",
    steps: [
      { title: "Free preview", text: "Tell us about your business. We design your homepage and send you a link to look at it." },
      { title: "Changes together", text: "Tell us what to change. We adjust the design, words and photos until you’re happy with it." },
      { title: "Launch and upkeep", text: "We put the site live on your own web address and keep it updated every month." },
    ],
  },
  faq: {
    kicker: "FAQ",
    h2: "Common questions",
    items: [
      {
        q: "Is the preview really free?",
        a: "Yes. We build a preview of your homepage so you can see it before deciding anything. If it’s not for you, there’s no bill.",
      },
      {
        q: "How much does a website cost?",
        a: "Every business is different, so we quote once we understand what you need. You get a clear price before any work starts.",
      },
      {
        q: "Are the sites in your gallery your clients?",
        a: "No. They’re concept sites we built on our own to show what’s possible for different kinds of businesses. Those businesses haven’t hired us and we’re not affiliated with them.",
      },
      {
        q: "Do I need to know anything technical?",
        a: "No. We handle the domain, hosting, setup and updates. You just tell us about your business.",
      },
      {
        q: "Can you work with me in Spanish?",
        a: "Sí. We work in English and Spanish, and can build your site in both.",
      },
    ],
  },
  contact: {
    kicker: "Free preview",
    h2: "Ask for your free preview",
    text: "Fill in the form or message us on WhatsApp. Tell us your business name and what you do, and we’ll design a preview of your homepage.",
    whatsappPrompt: "Prefer WhatsApp?",
  },
  form: {
    title: "Request my free preview",
    steps: [
      { key: "email", label: "Your email", type: "email", placeholder: "you@yourbusiness.com", optional: false },
      { key: "name", label: "Your name", type: "text", placeholder: "First and last name", optional: false },
      { key: "phone", label: "Phone", type: "tel", placeholder: "Optional", optional: true },
      { key: "website", label: "Current website", type: "url", placeholder: "Optional · yourbusiness.com", optional: true },
      { key: "business", label: "What does your business do?", type: "textarea", placeholder: "Your business name and what you do: a family taco spot, a fencing crew, a home bakery…", optional: false },
    ],
    next: "Next",
    back: "Back",
    stepOf: (n: number, total: number) => `Step ${n} of ${total}`,
    invalidEmail: "Please enter a valid email.",
    required: "Please fill this in.",
    submit: "Request my free preview",
    sending: "Sending…",
    ready: "All set. Send it over and we’ll start on your preview.",
    success: "Got it! We’ll reply within one business day.",
    error: "Something went wrong. Please email us at",
    idle: "Free, with no obligation. We usually reply within one business day.",
    subject: "New free preview request",
  },
  footer: {
    tagline: "Websites for local businesses.",
    fine: "Sites in our gallery are concept sites, not client work. Business names belong to their owners.",
  },
  mobileCta: "Get your free preview",
};

export type Copy = typeof en;

const es: Copy = {
  meta: {
    title: "Mercatoria — Páginas web para negocios locales",
    description:
      "Diseñamos y hacemos páginas web para restaurantes, contratistas, pastelerías y otros negocios locales. Te mostramos una vista previa gratis antes de que pagues algo.",
  },
  nav: { work: "Trabajos", included: "Qué incluye", process: "Cómo trabajamos", faq: "Preguntas", cta: "Vista previa gratis", home: "Mercatoria, inicio" },
  hero: {
    h1: "Páginas web para negocios locales",
    intro: "Diseñamos y hacemos la página web de tu negocio.",
    question: "¿Quieres ver cómo se vería tu marca?",
    primary: "Pide tu vista previa gratis",
    whatsapp: "Escríbenos por WhatsApp",
    facts: ["Estamos en México", "Trabajamos en español e inglés", "Atendemos negocios en México y EE. UU."],
    caption: "En la imagen: Tres Machos y Athletic Applications, dos sitios de muestra que hicimos. Ninguno de los dos negocios es cliente nuestro.",
  },
  label: { concept: "Muestra", mockup: "Maqueta" },
  work: {
    kicker: "Sitios de muestra",
    h2: "Cinco sitios de muestra, inspirados en negocios reales",
    hint: "Pasa el cursor para detenerlos. Muévelo a la izquierda o a la derecha para recorrerlos.",
    hintTouch: "Desliza para ver más.",
    note:
      "Ninguno de estos negocios nos contrató y no tenemos relación con ellos. Hicimos estos sitios por nuestra cuenta para enseñar cómo se ve una página nuestra para distintos tipos de negocio.",
    open: "Ver el sitio de muestra",
    desktopAlt: (name: string) => `Sitio de muestra para ${name}, captura en computadora`,
    phoneAlt: (name: string) => `Sitio de muestra para ${name}, captura en celular`,
  },
  included: {
    kicker: "Qué incluye",
    h2: "Lo que recibes",
    items: [
      {
        title: "Un diseño hecho para tu negocio",
        text: "Tus fotos, tus colores, tus palabras. No partimos de una plantilla, así que tu página no se va a parecer a la del negocio de al lado.",
      },
      {
        title: "Pensada primero para el celular",
        text: "La mayoría de tus clientes te va a encontrar desde el celular. Diseñamos cada página para pantalla chica primero y luego para computadora.",
      },
      {
        title: "Lista para Google",
        text: "Tu nombre, horario, dirección y servicios quedan configurados para que los buscadores los entiendan, y las páginas cargan rápido.",
      },
      {
        title: "Hosting, dominio y cambios cada mes",
        text: "Configuramos tu dirección web y el hosting, y hacemos cambios cada mes: menú nuevo, horario nuevo, fotos nuevas. Solo mándanos un mensaje.",
      },
    ],
  },
  proof: {
    kicker: "Pruebas",
    h2: "Revisa el trabajo tú mismo",
    speed: {
      title: "Prueba de velocidad",
      scoreLabel: "Calificación PageSpeed en celular",
      textNoScore: "Haz la prueba PageSpeed de Google en esta misma página, mercatoria.mx. El enlace abre el reporte de Google en vivo.",
      textScore: "Google PageSpeed, en celular, para esta misma página, mercatoria.mx. El enlace abre el reporte completo.",
      link: "Abrir el reporte de PageSpeed",
    },
    phone: {
      title: "En el celular",
      text: "El sitio de muestra de Sacred Cow Tavern en una pantalla del tamaño de un iPhone. Captura tomada en diciembre de 2026.",
    },
    search: {
      title: "En Google",
      text: "Así se verían el título y la descripción del sitio de muestra de Tres Machos en Google. El sitio de muestra no aparece en buscadores.",
      resultTitle: "Tres Machos | Mexican Restaurant in Glen Allen & Richmond, VA",
      resultText:
        "Tres Machos Cantina & Cocina: sizzling fajitas, monster burritos, birria and famous margaritas at two Richmond-area locations: Glen Allen and Westwood.",
    },
  },
  process: {
    kicker: "Cómo trabajamos",
    h2: "De tu primer mensaje a tu página publicada, en tres pasos",
    steps: [
      { title: "Vista previa gratis", text: "Cuéntanos de tu negocio. Diseñamos tu página de inicio y te mandamos un enlace para que la veas." },
      { title: "Ajustes juntos", text: "Dinos qué cambiar. Ajustamos el diseño, los textos y las fotos hasta que te guste." },
      { title: "Publicación y mantenimiento", text: "Publicamos la página en tu propio dominio y la mantenemos al día cada mes." },
    ],
  },
  faq: {
    kicker: "Preguntas",
    h2: "Preguntas frecuentes",
    items: [
      {
        q: "¿De verdad la vista previa es gratis?",
        a: "Sí. Hacemos una vista previa de tu página de inicio para que la veas antes de decidir. Si no te convence, no pagas nada.",
      },
      {
        q: "¿Cuánto cuesta una página web?",
        a: "Cada negocio es distinto, así que te damos el precio cuando entendemos lo que necesitas. Tienes una cifra clara antes de que empecemos.",
      },
      {
        q: "¿Los sitios de su galería son clientes?",
        a: "No. Son sitios de muestra que hicimos por nuestra cuenta para enseñar lo que se puede hacer para distintos negocios. Esos negocios no nos contrataron y no tenemos relación con ellos.",
      },
      {
        q: "¿Necesito saber de tecnología?",
        a: "Para nada. Nos encargamos del dominio, el hosting, la configuración y los cambios. Tú solo cuéntanos de tu negocio.",
      },
      {
        q: "¿Pueden trabajar conmigo en inglés?",
        a: "Yes. Trabajamos en español y en inglés, y podemos hacer tu página en los dos idiomas.",
      },
    ],
  },
  contact: {
    kicker: "Vista previa gratis",
    h2: "Pide tu vista previa gratis",
    text: "Llena el formulario o escríbenos por WhatsApp. Dinos cómo se llama tu negocio y a qué se dedica, y te diseñamos una vista previa de tu página de inicio.",
    whatsappPrompt: "¿Prefieres WhatsApp?",
  },
  form: {
    title: "Pide tu vista previa gratis",
    steps: [
      { key: "email", label: "Tu correo", type: "email", placeholder: "tu@tunegocio.com", optional: false },
      { key: "name", label: "Tu nombre", type: "text", placeholder: "Nombre y apellido", optional: false },
      { key: "phone", label: "Teléfono", type: "tel", placeholder: "Opcional", optional: true },
      { key: "website", label: "Página web actual", type: "url", placeholder: "Opcional · tunegocio.com", optional: true },
      { key: "business", label: "¿A qué se dedica tu negocio?", type: "textarea", placeholder: "El nombre de tu negocio y a qué se dedica: una taquería familiar, un equipo que instala cercas, una repostería en casa…", optional: false },
    ],
    next: "Siguiente",
    back: "Atrás",
    stepOf: (n: number, total: number) => `Paso ${n} de ${total}`,
    invalidEmail: "Escribe un correo válido, por favor.",
    required: "Llena este campo, por favor.",
    submit: "Pedir mi vista previa gratis",
    sending: "Enviando…",
    ready: "Todo listo. Envíalo y empezamos con tu vista previa.",
    success: "¡Listo! Te respondemos en un día hábil.",
    error: "Algo salió mal. Escríbenos a",
    idle: "Gratis y sin compromiso. Normalmente respondemos en un día hábil.",
    subject: "Nueva solicitud de vista previa gratis",
  },
  footer: {
    tagline: "Páginas web para negocios locales.",
    fine: "Los sitios de nuestra galería son de muestra, no trabajos para clientes. Los nombres de los negocios pertenecen a sus dueños.",
  },
  mobileCta: "Pide tu vista previa gratis",
};

export const copy: Record<Lang, Copy> = { en, es };
