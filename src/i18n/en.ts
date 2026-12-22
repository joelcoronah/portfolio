import { calculateExperienceYearsAndMonths } from "./duration";
import { testimonialsEn } from "./testimonials.en";
import type { SiteContent } from "./types";

export const en: SiteContent = {
  locale: "en",
  htmlLang: "en",
  brand: "Portfolio",
  nav: {
    about: "About",
    work: "Work",
    reviews: "Reviews",
    contact: "Contact",
    languageSwitch: "Versión en español",
    languageSwitchHrefLang: "es",
    languageSwitchLang: "es",
    toggleMenu: "Toggle menu",
    closeMenu: "Close",
  },
  hero: {
    greeting: "Hello, I'm",
    role: "Full-Stack Software Developer",
    summary:
      "Crafting elegant digital solutions with 7+ years of experience. Passionate about clean code, intuitive UX, and building products that matter.",
    photoAlt: "Joel Corona, full-stack developer",
    emailAria: "Email",
  },
  about: {
    eyebrow: "About Me",
    heading: "Career & Expertise",
    experience: "Experience",
    education: "Education",
    techStack: "Tech Stack",
    showMore: (count) => `Show More (${count} more)`,
    showLess: "Show Less",
    summaryBefore: "With ",
    summaryHighlight: "7+ years",
    summaryAfter:
      " of experience, I specialize in building performant, scalable applications. I believe in writing clean, maintainable code and creating intuitive user experiences.",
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
        title: "Full Stack Engineer",
        company: "Cumplo",
        period: `May 2025 — Present · ${calculateExperienceYearsAndMonths("2025-05-01", "en")}`,
        location:
          "Gran Santiago, Región Metropolitana de Santiago, Chile · Remote",
        description:
          "Working as a full stack engineer with Next.js, React.js, Strapi, and Amazon Web Services (AWS).",
        skills: ["Nextjs", "React.js", "Strapi", "Amazon Web Services (AWS)"],
        companyLinkedIn: "https://www.linkedin.com/company/2747701/",
      },
      {
        title: "Developer Frontend",
        company: "Callao",
        period: "Nov 2024 — May 2025 · 7 months",
        location: "Panamá, Panamá · Remote",
        description: "Frontend development with React.js and AWS.",
        skills: ["React.js", "Amazon Web Services (AWS)"],
        companyLinkedIn: "https://www.linkedin.com/company/11340253/",
      },
      {
        title: "Full Stack Developer",
        company: "TALO",
        period: "Jun 2023 — Jul 2024 · 1 year 2 months",
        location: "Santiago, Chile · Remote",
        description:
          "Design and implementation modules with ReactJs and NestJs. Endpoint management with quality in consumption and response times. Maintenance in code quality.",
        skills: ["Node.js", "MySQL", "NestJS", "React.js"],
        companyLinkedIn: "https://www.linkedin.com/company/71896194/",
      },
      {
        title: "Backend Developer",
        company: "IncluIT powered by Avenga",
        period: "Mar 2022 — Feb 2023 · 1 year",
        location: "Córdoba, Argentina · Remote",
        description:
          "Backend development with Node.js, AWS Lambda, and Amazon Web Services.",
        skills: ["Node.js", "AWS Lambda", "Amazon Web Services (AWS)"],
        companyLinkedIn: "https://www.linkedin.com/company/52144789/",
      },
      {
        title: "Full Stack Developer",
        company: "Wootic",
        period: "Dec 2021 — Jan 2023 · 1 year 2 months",
        location: "Córdoba, Argentina · Remote",
        description:
          "Layout and design with Angular/Ionic. Requirements solution with Serverless and NestJS.",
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
        title: "Full Stack Developer",
        company: "Symmetrics Lab",
        period: "Oct 2020 — Dec 2021 · 1 year 3 months",
        location: "Santiago, Chile · Remote",
        description:
          "Responsible for analyzing and developing efficient solutions to ensure software quality. Rest API management, design and efficient solutions with ReactJS, use of serverless with AWS, bucket with AWS, solutions with Graphql and Strapi, layout and design with Wordpress, solutions with Angular2+, handling and management of relational databases (MySQL, PostgreSQL), authentication management with cognito, auth0, jwt.",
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
        title: "Programmer analyst",
        company: "Waykka",
        period: "Jan 2020 — Oct 2020 · 10 months",
        location: "Valencia, Carabobo, Venezuela · Hybrid",
        description:
          "In charge of analysis and design in BackEnd: RESTful API with NestJS, database management with Postgres, application of Agile methodology, Git Flow & Code review, real-time communication with websocket, clean code and long-term maintainable architecture, documented development and code specialist. In charge of design DevOps: CI/CD with Jenkins and Docker, Google Cloud, pipelines documentation specialist.",
        skills: ["NestJS", "Docker", "PostgreSQL", "Servicios web de RESTful"],
        companyLinkedIn: null,
      },
      {
        title: "Full Stack Developer",
        company: "Profy",
        period: "Dec 2019 — Feb 2020 · 3 months",
        location: "Remote",
        description: "Independent professional work.",
        skills: [],
        companyLinkedIn: "https://www.linkedin.com/company/11695461/",
      },
      {
        title: "Developer",
        company: "SOLIDWEB SpA",
        period: "May 2018 — Jan 2020 · 1 year 9 months",
        location: "Santiago, Chile · Remote",
        description:
          "API management, application design with ISpring, mockup developer.",
        skills: ["HTML", "JavaScript", "Hojas de estilos en cascada (CSS)"],
        companyLinkedIn: "https://www.linkedin.com/company/33223257/",
      },
      {
        title: "Application developer",
        company: "INTELIX C.A.",
        period: "May 2018 — Feb 2019 · 10 months",
        location: "Valencia, Carabobo, Venezuela · On-site",
        description:
          "Quality software development based on the Agile Methodology. Management of ERP Compiere, Java SE and Java EE. Management of relational DB2 databases. User support.",
        skills: ["Metodologías ágiles", "Java", "JPA"],
        companyLinkedIn: "https://www.linkedin.com/company/10138735/",
      },
      {
        title: "Programmer analyst",
        company: "Ferretería EPA",
        period: "Jan 2018 — May 2018 · 5 months",
        location: "Valencia, Carabobo, Venezuela · On-site",
        description:
          "Quality software development based on the Agile Methodology. Management of ERP Compiere, Java SE and Java EE. Management of relational databases DB2. User support.",
        skills: ["Metodologías ágiles", "java EE", "Trabajo en equipo", "Java"],
        companyLinkedIn: "https://www.linkedin.com/company/883330/",
      },
      {
        title: "Programmer",
        company: "Programa de formacion de Programadores EPA",
        period: "Jul 2017 — Jan 2018 · 7 months",
        location: "Valencia, Carabobo · On-site",
        description:
          "Management of JAVA EE, Compiere, Database. Agile Methodology, Scrum Methodology.",
        skills: ["Metodologías ágiles", "Scrum", "Java"],
        companyLinkedIn: null,
      },
      {
        title: "Tutor",
        company: "Universidad de Carabobo",
        period: "Aug 2015 — Nov 2017 · 2 years 4 months",
        location: "Naguanagua, Carabobo · On-site",
        description:
          "Tutor of the subject Mathematical Analysis I of the Department of Mathematics of the Faculty of Engineering. In charge of teaching exercise classes to reinforce knowledge of the subject. Consultations and tutorials regarding the analysis of curves, derivatives, limits, modeling and optimization of mathematical problems.",
        skills: ["Analisis", "Modelos matemáticos"],
        companyLinkedIn: "https://www.linkedin.com/company/377097/",
      },
    ],
    educationItems: [
      {
        degree: "Telecommunications Engineering",
        institution: "Universidad de Carabobo",
        period: "2025",
        location: "Valencia, Carabobo, Venezuela",
        description:
          "Specialized in software development, network systems, and telecommunications infrastructure. Completed thesis on detection of epileptic seizures in electroencephalography signals using deep neural networks.",
        institutionLinkedIn: "https://www.linkedin.com/company/377097/",
      },
    ],
  },
  projects: {
    eyebrow: "Portfolio",
    heading: "Featured Work",
    previousSlide: "Previous slide",
    nextSlide: "Next slide",
    items: [
      {
        title: "Daloop",
        description:
          "Local exchange platform for gifting, swapping, and lending items nearby. Browse listings on an interactive map by state and city, with filters, posts, messaging, and rankings.",
        imageAlt:
          "Daloop explore page with nearby listings and a map of Carabobo",
        tech: ["Next.js", "TypeScript", "Tailwind CSS", "Leaflet"],
        link: "https://daloop.netlify.app/",
        gradient: "from-sky-500 to-blue-600",
        imageKey: "daloop",
      },
      {
        title: "Escápate",
        description:
          "Marketplace that connects travelers with verified local agencies. Search tours, adventures, and unique experiences by activity, date, and departure city, with flexible cancellation.",
        imageAlt: "Escápate",
        tech: ["React", "Vite", "React Router", "REST API"],
        link: "https://www.somosescapate.com/",
        gradient: "from-orange-500 to-amber-600",
        imageKey: "escapate",
      },
      {
        title: "Docflow",
        description:
          "Comprehensive medical practice management system for scheduling appointments, managing patient records, and tracking medical history. Features calendar view, patient management, and appointment notifications.",
        imageAlt: "Docflow",
        tech: ["React", "Node.js", "PostgreSQL", "Railway"],
        link: "https://docflow-schedule-production.up.railway.app/",
        gradient: "from-teal-500 to-cyan-600",
        imageKey: "docflow",
      },
      {
        title: "Invoice Splitter",
        description:
          "Divvy up bills with anyone. Split bills easily among friends with support for multiple currencies, tax calculations, and tip distribution. Features real-time BCV exchange rate integration.",
        imageAlt: "Invoice Splitter",
        tech: ["React", "TypeScript", "BCV API", "Netlify"],
        link: "https://invoice-splitter.netlify.app/",
        gradient: "from-blue-500 to-purple-600",
        imageKey: "invoiceSplitter",
      },
      {
        title: "BCV Rate API",
        description:
          "RESTful API to get daily exchange rates from the Venezuelan Central Bank (BCV) for USD and EUR. Includes health check endpoint and clean JSON responses.",
        imageAlt: "BCV Rate API",
        tech: ["Node.js", "Express", "REST API", "Netlify"],
        link: "https://bcv-api.netlify.app/",
        gradient: "from-green-500 to-teal-600",
        imageKey: "bcvApi",
      },
      {
        title: "Real-Time Chat",
        description:
          "Full-stack real-time chat application with WebSocket support. Features instant messaging, user join notifications, and a modern, responsive interface.",
        imageAlt: "Real-Time Chat",
        tech: ["WebSocket", "React", "Node.js", "Vercel"],
        link: "https://chat-real-time-mu.vercel.app/",
        gradient: "from-orange-500 to-pink-600",
        imageKey: "chatRealTime",
      },
    ],
  },
  testimonials: {
    eyebrow: "Recommendations",
    heading: "What People Say",
    readMore: "Read more",
    readLess: "Read less",
    previousSlide: "Previous slide",
    nextSlide: "Next slide",
    items: testimonialsEn,
  },
  contact: {
    eyebrow: "Get In Touch",
    heading: "Let's Work Together",
    summary:
      "I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.",
    location: "Valencia, Venezuela",
  },
  footer: {
    rights: "All rights reserved.",
  },
  notFound: {
    title: "Oops! Page not found",
    home: "Return to Home",
  },
};
