// ================================================================
// Configuración central de la Tarjeta Digital de Roberto Espinoza
// Estilo: José Coello — dark + dorado animado
// ================================================================

export type LinkItem = {
  label: string;
  url: string;
  icon: string; // nombre lucide-react
  primary?: boolean;
  description?: string;
};

export const cardConfig = {
  name: "Roberto Espinoza",
  firstName: "Roberto",
  lastName: "Espinoza",
  title: "✦ Periodista Profesional ✦",
  quote:
    "La excelencia es mi estándar, la verdad es mi misión y la palabra es mi herramienta.",
  profession: "Periodista Profesional",
  location: "Guayaquil, Ecuador",

  // Foto de perfil (versión cuadrada recortada)
  profileImage: "/images/roberto-profile-square.jpg",
  profileImageAlt: "Foto profesional de Roberto Espinoza",

  // Datos de contacto reales
  whatsapp: "0980059867",
  whatsappMessage: "Hola Roberto, vi tu tarjeta digital y me gustaría conversar con usted.",
  phoneDisplay: "+593 98 005 9867",
  email: "roberto.espinoza@periodista.ec",
  website: "https://respinoza.jimbra.net",
  websiteDisplay: "respinoza.jimbra.net",

  // Redes sociales (placeholders hasta que Roberto envíe los reales)
  social: {
    linkedin: "https://linkedin.com/in/roberto-espinoza",
    instagram: "https://instagram.com/roberto.espinoza",
    twitter: "https://twitter.com/respinoza",
    tiktok: "https://tiktok.com/@roberto.espinoza",
    facebook: "https://facebook.com/roberto.espinoza.periodista",
  },

  // Lista de botones de enlace principales
  links: [
    {
      label: "WhatsApp",
      url: "https://wa.me/593980059867?text=Hola%20Roberto%2C%20vi%20tu%20tarjeta%20digital%20y%20me%20gustar%C3%ADa%20conversar%20con%20usted.",
      icon: "MessageCircle",
      primary: true,
      description: "Escríbeme directo",
    },
    {
      label: "Llamar ahora",
      url: "tel:+593980059867",
      icon: "Phone",
      description: "+593 98 005 9867",
    },
    {
      label: "Enviar Email",
      url: "mailto:roberto.espinoza@periodista.ec?subject=Contacto%20desde%20tarjeta%20digital",
      icon: "Mail",
      description: "roberto.espinoza@periodista.ec",
    },
    {
      label: "Sitio web / Blog",
      url: "https://respinoza.jimbra.net",
      icon: "Globe",
      description: "respinoza.jimbra.net",
    },
    {
      label: "LinkedIn",
      url: "https://linkedin.com/in/roberto-espinoza",
      icon: "Linkedin",
      description: "Perfil profesional",
    },
    {
      label: "Instagram",
      url: "https://instagram.com/roberto.espinoza",
      icon: "Instagram",
      description: "@roberto.espinoza",
    },
    {
      label: "Twitter / X",
      url: "https://twitter.com/respinoza",
      icon: "Twitter",
      description: "@respinoza",
    },
    {
      label: "TikTok",
      url: "https://tiktok.com/@roberto.espinoza",
      icon: "Music",
      description: "@roberto.espinoza",
    },
    {
      label: "Facebook",
      url: "https://facebook.com/roberto.espinoza.periodista",
      icon: "Facebook",
      description: "Página profesional",
    },
  ] as LinkItem[],

  // Servicios que ofrece
  services: [
    {
      title: "Redacción y edición de artículos",
      desc: "Artículos, columnas de opinión, reportajes y entrevistas con rigor periodístico.",
      icon: "PenLine",
    },
    {
      title: "Comunicación estratégica",
      desc: "Asesoría integral de comunicación para empresas, marcas y figuras públicas.",
      icon: "Megaphone",
    },
    {
      title: "Marketing digital y contenidos",
      desc: "Estrategias de contenido multicanal con foco en resultados medibles.",
      icon: "TrendingUp",
    },
    {
      title: "Consultoría en medios",
      desc: "Entrenamiento para entrevistas, manejo de crisis y relaciones con la prensa.",
      icon: "Newspaper",
    },
    {
      title: "Cobertura de eventos",
      desc: "Reporteo en vivo, crónicas y cobertura especializada de eventos.",
      icon: "Camera",
    },
    {
      title: "Producción de contenido multimedia",
      desc: "Podcasts, videos, infografías y piezas para redes sociales.",
      icon: "Clapperboard",
    },
  ],

  // Sección "Sobre mí"
  about: [
    "Periodista profesional con amplia trayectoria en medios de comunicación escritos, radiales y digitales del Ecuador.",
    "Especialista en comunicación estratégica, análisis de actualidad y producción de contenido periodístico de alto impacto.",
    "Comprometido con la verdad, la ética y el rigor informativo en cada proyecto.",
  ],

  // QR
  qrUrl: "https://respinoza.jimbra.net",
  qrLabel: "Escanea mi QR",

  // vCard
  vcard: {
    fn: "Roberto Espinoza",
    tel: "+593980059867",
    email: "roberto.espinoza@periodista.ec",
    url: "https://respinoza.jimbra.net",
    org: "Periodista Profesional",
    role: "Periodista / Comunicador Estratégico",
    adr: ";;;Guayaquil;Guayas;EC",
    note: "La excelencia es mi estándar, la verdad es mi misión y la palabra es mi herramienta.",
  },

  // Paleta — estilo José Coello
  colors: {
    primary: "#1A1A2E",
    secondary: "#16213E",
    accent: "#FFD700", // dorado
    accentSoft: "rgba(255, 215, 0, 0.18)",
    red: "#E94560",
    background: "#0A0A0A",
    text: "#FFFFFF",
    online: "#22C55E",
    quote: "#FFD700",
  },

  // PWA
  pwa: {
    name: "Roberto Espinoza — Periodista Profesional",
    shortName: "Roberto Esp.",
    description: "Tarjeta digital de Roberto Espinoza. Periodista profesional. La excelencia es mi estándar.",
    themeColor: "#0A0A0A",
    backgroundColor: "#0A0A0A",
    display: "standalone",
    startUrl: "/",
  },
} as const;
