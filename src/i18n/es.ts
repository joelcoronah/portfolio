import { calculateExperienceYearsAndMonths } from "./duration";
import { testimonialsEs } from "./testimonials.es";
import type { SiteContent } from "./types";

export const es: SiteContent = {
  locale: "es",
  htmlLang: "es",
  brand: "Portafolio",
  nav: {
    about: "Sobre mí",
    work: "Proyectos",
    reviews: "Reseñas",
    contact: "Contacto",
    languageSwitch: "English version",
    languageSwitchHrefLang: "en",
    languageSwitchLang: "en",
    toggleMenu: "Abrir o cerrar menú",
    closeMenu: "Cerrar",
  },
  hero: {
    greeting: "Hola, soy",
    role: "Desarrollador de software full stack",
    summary:
      "Creo soluciones digitales elegantes con más de 7 años de experiencia. Me apasionan el código limpio, una UX intuitiva y construir productos que importan.",
    photoAlt: "Joel Corona, desarrollador full stack",
    emailAria: "Correo",
  },
  about: {
    eyebrow: "Sobre mí",
    heading: "Trayectoria y experiencia",
    experience: "Experiencia",
    education: "Formación",
    techStack: "Stack tecnológico",
    showMore: (count) => `Ver más (${count} más)`,
    showLess: "Ver menos",
    summaryBefore: "Con ",
    summaryHighlight: "más de 7 años",
    summaryAfter:
      " de experiencia, me especializo en construir aplicaciones rápidas y escalables. Creo en escribir código limpio y mantenible, y en crear experiencias de usuario intuitivas.",
    skills: [
      "TypeScript",
      "React",
      "Node.js",
      "Python",
      "PostgreSQL",
      "Docker",
      "AWS",
      "Git",
    ],
    experienceItems: [
      {
        title: "Ingeniero full stack",
        company: "Cumplo",
        period: `may 2025 — Actualidad · ${calculateExperienceYearsAndMonths("2025-05-01", "es")}`,
        location:
          "Gran Santiago, Región Metropolitana de Santiago, Chile · Remoto",
        description:
          "Trabajo como ingeniero full stack con Next.js, React.js, Strapi y Amazon Web Services (AWS).",
        skills: ["Nextjs", "React.js", "Strapi", "Amazon Web Services (AWS)"],
        companyLinkedIn: "https://www.linkedin.com/company/2747701/",
      },
      {
        title: "Desarrollador frontend",
        company: "Callao",
        period: "nov 2024 — may 2025 · 7 meses",
        location: "Panamá, Panamá · Remoto",
        description: "Desarrollo frontend con React.js y AWS.",
        skills: ["React.js", "Amazon Web Services (AWS)"],
        companyLinkedIn: "https://www.linkedin.com/company/11340253/",
      },
      {
        title: "Desarrollador full stack",
        company: "TALO",
        period: "jun 2023 — jul 2024 · 1 año 2 meses",
        location: "Santiago, Chile · Remoto",
        description:
          "Diseño e implementación de módulos con React.js y NestJS. Gestión de endpoints con calidad en el consumo y los tiempos de respuesta. Mantenimiento de la calidad del código.",
        skills: ["Node.js", "MySQL", "NestJS", "React.js"],
        companyLinkedIn: "https://www.linkedin.com/company/71896194/",
      },
      {
        title: "Desarrollador backend",
        company: "IncluIT powered by Avenga",
        period: "mar 2022 — feb 2023 · 1 año",
        location: "Córdoba, Argentina · Remoto",
        description:
          "Desarrollo backend con Node.js, AWS Lambda y Amazon Web Services.",
        skills: ["Node.js", "AWS Lambda", "Amazon Web Services (AWS)"],
        companyLinkedIn: "https://www.linkedin.com/company/52144789/",
      },
      {
        title: "Desarrollador full stack",
        company: "Wootic",
        period: "dic 2021 — ene 2023 · 1 año 2 meses",
        location: "Córdoba, Argentina · Remoto",
        description:
          "Maquetación y diseño con Angular/Ionic. Resolución de requerimientos con Serverless y NestJS.",
        skills: [
          "Node.js",
          "Principios SOLID",
          "Serverless",
          "Amazon Web Services (AWS)",
          "JSON",
          "NestJS",
          "PostgreSQL",
        ],
        companyLinkedIn: "https://www.linkedin.com/company/80416866/",
      },
      {
        title: "Desarrollador full stack",
        company: "Symmetrics Lab",
        period: "oct 2020 — dic 2021 · 1 año 3 meses",
        location: "Santiago, Chile · Remoto",
        description:
          "Responsable de analizar y desarrollar soluciones eficientes para asegurar la calidad del software. Gestión de API REST, diseño y soluciones eficientes con ReactJS, uso de serverless con AWS, buckets en AWS, soluciones con GraphQL y Strapi, maquetación y diseño con WordPress, soluciones con Angular2+, manejo y gestión de bases de datos relacionales (MySQL, PostgreSQL), autenticación con Cognito, Auth0 y JWT.",
        skills: [
          "AWS Lambda",
          "Redux.js",
          "Amazon Web Services (AWS)",
          "serverless",
          "PostgreSQL",
          "React.js",
        ],
        companyLinkedIn: "https://www.linkedin.com/company/64550241/",
      },
      {
        title: "Analista programador",
        company: "Waykka",
        period: "ene 2020 — oct 2020 · 10 meses",
        location: "Valencia, Carabobo, Venezuela · Híbrido",
        description:
          "A cargo del análisis y diseño en backend: API RESTful con NestJS, gestión de bases de datos con Postgres, metodología ágil, Git Flow y code review, comunicación en tiempo real con WebSocket, código limpio y arquitectura mantenible a largo plazo, con desarrollo documentado. También a cargo del diseño DevOps: CI/CD con Jenkins y Docker, Google Cloud y documentación de pipelines.",
        skills: ["NestJS", "Docker", "PostgreSQL", "Servicios web RESTful"],
        companyLinkedIn: null,
      },
      {
        title: "Desarrollador full stack",
        company: "Profy",
        period: "dic 2019 — feb 2020 · 3 meses",
        location: "Remoto",
        description: "Trabajo profesional independiente.",
        skills: [],
        companyLinkedIn: "https://www.linkedin.com/company/11695461/",
      },
      {
        title: "Desarrollador",
        company: "SOLIDWEB SpA",
        period: "may 2018 — ene 2020 · 1 año 9 meses",
        location: "Santiago, Chile · Remoto",
        description:
          "Gestión de APIs, diseño de aplicaciones con iSpring y desarrollo de mockups.",
        skills: ["HTML", "JavaScript", "Hojas de estilos en cascada (CSS)"],
        companyLinkedIn: "https://www.linkedin.com/company/33223257/",
      },
      {
        title: "Desarrollador de aplicaciones",
        company: "INTELIX C.A.",
        period: "may 2018 — feb 2019 · 10 meses",
        location: "Valencia, Carabobo, Venezuela · Presencial",
        description:
          "Desarrollo de software de calidad basado en metodología ágil. Gestión del ERP Compiere, Java SE y Java EE. Gestión de bases de datos relacionales DB2. Soporte a usuarios.",
        skills: ["Metodologías ágiles", "Java", "JPA"],
        companyLinkedIn: "https://www.linkedin.com/company/10138735/",
      },
      {
        title: "Analista programador",
        company: "Ferretería EPA",
        period: "ene 2018 — may 2018 · 5 meses",
        location: "Valencia, Carabobo, Venezuela · Presencial",
        description:
          "Desarrollo de software de calidad basado en metodología ágil. Gestión del ERP Compiere, Java SE y Java EE. Gestión de bases de datos relacionales DB2. Soporte a usuarios.",
        skills: ["Metodologías ágiles", "Java EE", "Trabajo en equipo", "Java"],
        companyLinkedIn: "https://www.linkedin.com/company/883330/",
      },
      {
        title: "Programador",
        company: "Programa de formacion de Programadores EPA",
        period: "jul 2017 — ene 2018 · 7 meses",
        location: "Valencia, Carabobo · Presencial",
        description:
          "Gestión de JAVA EE, Compiere y bases de datos. Metodología ágil y Scrum.",
        skills: ["Metodologías ágiles", "Scrum", "Java"],
        companyLinkedIn: null,
      },
      {
        title: "Tutor",
        company: "Universidad de Carabobo",
        period: "ago 2015 — nov 2017 · 2 años 4 meses",
        location: "Naguanagua, Carabobo · Presencial",
        description:
          "Tutor de Análisis Matemático I del Departamento de Matemática de la Facultad de Ingeniería. Impartía clases de ejercicios para reforzar la materia, además de consultas y tutorías sobre análisis de curvas, derivadas, límites, modelado y optimización de problemas matemáticos.",
        skills: ["Análisis", "Modelos matemáticos"],
        companyLinkedIn: "https://www.linkedin.com/company/377097/",
      },
    ],
    educationItems: [
      {
        degree: "Ingeniería en Telecomunicaciones",
        institution: "Universidad de Carabobo",
        period: "2025",
        location: "Valencia, Carabobo, Venezuela",
        description:
          "Especializado en desarrollo de software, sistemas de redes e infraestructura de telecomunicaciones. Tesis sobre detección de crisis epilépticas en señales de electroencefalografía mediante redes neuronales profundas.",
        institutionLinkedIn: "https://www.linkedin.com/company/377097/",
      },
    ],
  },
  projects: {
    eyebrow: "Portafolio",
    heading: "Proyectos destacados",
    previousSlide: "Diapositiva anterior",
    nextSlide: "Diapositiva siguiente",
    items: [
      {
        title: "Daloop",
        description:
          "Plataforma de intercambio local para regalar, truequear y prestar artículos en tu zona. Explora publicaciones en un mapa interactivo por estado y ciudad, con filtros, publicaciones, mensajería y ranking.",
        imageAlt:
          "Página de exploración de Daloop con publicaciones cercanas y un mapa de Carabobo",
        tech: ["Next.js", "TypeScript", "Tailwind CSS", "Leaflet"],
        link: "https://daloop.netlify.app/",
        gradient: "from-sky-500 to-blue-600",
        imageKey: "daloop",
      },
      {
        title: "Escápate",
        description:
          "Marketplace que conecta a viajeros con agencias locales verificadas. Busca tours, aventuras y experiencias únicas por actividad, fecha y ciudad de salida, con cancelación flexible.",
        imageAlt: "Escápate",
        tech: ["React", "Vite", "React Router", "REST API"],
        link: "https://www.somosescapate.com/",
        gradient: "from-orange-500 to-amber-600",
        imageKey: "escapate",
      },
      {
        title: "Docflow",
        description:
          "Sistema integral para consultorios: agenda de citas, historiales de pacientes y seguimiento clínico. Incluye vista de calendario, gestión de pacientes y notificaciones de citas.",
        imageAlt: "Docflow",
        tech: ["React", "Node.js", "PostgreSQL", "Railway"],
        link: "https://docflow-schedule-production.up.railway.app/",
        gradient: "from-teal-500 to-cyan-600",
        imageKey: "docflow",
      },
      {
        title: "Invoice Splitter",
        description:
          "Divide cuentas con cualquiera. Reparte gastos entre amigos con soporte para varias monedas, cálculo de impuestos y propinas. Incluye la tasa BCV en tiempo real.",
        imageAlt: "Invoice Splitter",
        tech: ["React", "TypeScript", "BCV API", "Netlify"],
        link: "https://invoice-splitter.netlify.app/",
        gradient: "from-blue-500 to-purple-600",
        imageKey: "invoiceSplitter",
      },
      {
        title: "BCV Rate API",
        description:
          "API RESTful para consultar las tasas de cambio diarias del Banco Central de Venezuela (BCV) en USD y EUR. Incluye un endpoint de health check y respuestas JSON claras.",
        imageAlt: "BCV Rate API",
        tech: ["Node.js", "Express", "REST API", "Netlify"],
        link: "https://bcv-api.netlify.app/",
        gradient: "from-green-500 to-teal-600",
        imageKey: "bcvApi",
      },
      {
        title: "Real-Time Chat",
        description:
          "Aplicación full stack de chat en tiempo real con WebSocket. Incluye mensajería instantánea, avisos cuando un usuario se une y una interfaz moderna y adaptable.",
        imageAlt: "Real-Time Chat",
        tech: ["WebSocket", "React", "Node.js", "Vercel"],
        link: "https://chat-real-time-mu.vercel.app/",
        gradient: "from-orange-500 to-pink-600",
        imageKey: "chatRealTime",
      },
    ],
  },
  testimonials: {
    eyebrow: "Recomendaciones",
    heading: "Lo que dicen de mí",
    readMore: "Leer más",
    readLess: "Leer menos",
    previousSlide: "Diapositiva anterior",
    nextSlide: "Diapositiva siguiente",
    items: testimonialsEs,
  },
  contact: {
    eyebrow: "Contacto",
    heading: "Trabajemos juntos",
    summary:
      "Siempre estoy abierto a conversar sobre nuevos proyectos, ideas creativas u oportunidades para formar parte de tu visión.",
    location: "Valencia, Venezuela",
  },
  footer: {
    rights: "Todos los derechos reservados.",
  },
  notFound: {
    title: "Esta página no existe",
    home: "Volver al inicio",
  },
};
