import { formatExperienceDuration, type Locale } from "./locale";

export type ExperienceItemData = {
  title: string;
  company: string;
  period: string;
  location: string;
  description: string;
  skills: string[];
  companyLinkedIn: string | null;
};

export type EducationItemData = {
  degree: string;
  institution: string;
  period: string;
  location: string;
  description: string;
  institutionLinkedIn: string | null;
};

export const skills = [
  "TypeScript",
  "React",
  "Node.js",
  "Python",
  "PostgreSQL",
  "Docker",
  "AWS",
  "Git",
];

const experienceEn: ExperienceItemData[] = [
  {
    title: "Full Stack Engineer",
    company: "Cumplo",
    period: `May 2025 — Present · ${formatExperienceDuration("2025-05-01", "en")}`,
    location: "Gran Santiago, Región Metropolitana de Santiago, Chile · Remote",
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
];

const experienceEs: ExperienceItemData[] = [
  {
    title: "Ingeniero full stack",
    company: "Cumplo",
    period: `may 2025 — actualidad · ${formatExperienceDuration("2025-05-01", "es")}`,
    location:
      "Gran Santiago, Región Metropolitana de Santiago, Chile · Remoto",
    description:
      "Trabajo como ingeniero full stack con Next.js, React.js, Strapi y Amazon Web Services (AWS).",
    skills: ["Next.js", "React.js", "Strapi", "Amazon Web Services (AWS)"],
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
      "Diseño e implementación de módulos con React y NestJS. Gestión de endpoints cuidando la calidad del consumo y los tiempos de respuesta. Mantenimiento de la calidad del código.",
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
      "Análisis y desarrollo de soluciones eficientes para asegurar la calidad del software. Gestión de APIs REST, diseño e implementación con React, serverless y buckets en AWS, GraphQL y Strapi, maquetación con WordPress, Angular 2+, bases de datos relacionales (MySQL, PostgreSQL) y autenticación con Cognito, Auth0 y JWT.",
    skills: [
      "AWS Lambda",
      "Redux.js",
      "Amazon Web Services (AWS)",
      "Serverless",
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
      "Análisis y diseño de backend: API RESTful con NestJS, bases de datos con Postgres, metodología ágil, Git Flow y code review, comunicación en tiempo real con WebSocket, código limpio y arquitectura mantenible. También diseño DevOps: CI/CD con Jenkins y Docker, Google Cloud y documentación de pipelines.",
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
      "Desarrollo de software de calidad con metodología ágil. Manejo del ERP Compiere, Java SE y Java EE. Gestión de bases de datos relacionales DB2. Soporte a usuarios.",
    skills: ["Metodologías ágiles", "Java", "JPA"],
    companyLinkedIn: "https://www.linkedin.com/company/10138735/",
  },
  {
    title: "Analista programador",
    company: "Ferretería EPA",
    period: "ene 2018 — may 2018 · 5 meses",
    location: "Valencia, Carabobo, Venezuela · Presencial",
    description:
      "Desarrollo de software de calidad con metodología ágil. Manejo del ERP Compiere, Java SE y Java EE. Gestión de bases de datos relacionales DB2. Soporte a usuarios.",
    skills: ["Metodologías ágiles", "Java EE", "Trabajo en equipo", "Java"],
    companyLinkedIn: "https://www.linkedin.com/company/883330/",
  },
  {
    title: "Programador",
    company: "Programa de formación de Programadores EPA",
    period: "jul 2017 — ene 2018 · 7 meses",
    location: "Valencia, Carabobo · Presencial",
    description:
      "Manejo de Java EE, Compiere y bases de datos. Metodología ágil y Scrum.",
    skills: ["Metodologías ágiles", "Scrum", "Java"],
    companyLinkedIn: null,
  },
  {
    title: "Preparador",
    company: "Universidad de Carabobo",
    period: "ago 2015 — nov 2017 · 2 años 4 meses",
    location: "Naguanagua, Carabobo · Presencial",
    description:
      "Preparador de Análisis Matemático I en el Departamento de Matemática de la Facultad de Ingeniería. Dictaba clases de ejercicios para reforzar la materia, con consultas sobre análisis de curvas, derivadas, límites, modelado y optimización.",
    skills: ["Análisis", "Modelos matemáticos"],
    companyLinkedIn: "https://www.linkedin.com/company/377097/",
  },
];

const educationEn: EducationItemData[] = [
  {
    degree: "Telecommunications Engineering",
    institution: "Universidad de Carabobo",
    period: "2025",
    location: "Valencia, Carabobo, Venezuela",
    description:
      "Specialized in software development, network systems, and telecommunications infrastructure. Completed thesis on detection of epileptic seizures in electroencephalography signals using deep neural networks.",
    institutionLinkedIn: "https://www.linkedin.com/company/377097/",
  },
];

const educationEs: EducationItemData[] = [
  {
    degree: "Ingeniería en Telecomunicaciones",
    institution: "Universidad de Carabobo",
    period: "2025",
    location: "Valencia, Carabobo, Venezuela",
    description:
      "Formación orientada al desarrollo de software, sistemas de redes e infraestructura de telecomunicaciones. Tesis sobre detección de crisis epilépticas en señales de electroencefalograma con redes neuronales profundas.",
    institutionLinkedIn: "https://www.linkedin.com/company/377097/",
  },
];

export function getExperience(locale: Locale): ExperienceItemData[] {
  switch (locale) {
    case "en":
      return experienceEn;
    case "es":
      return experienceEs;
    default: {
      const exhaustive: never = locale;
      return exhaustive;
    }
  }
}

export function getEducation(locale: Locale): EducationItemData[] {
  switch (locale) {
    case "en":
      return educationEn;
    case "es":
      return educationEs;
    default: {
      const exhaustive: never = locale;
      return exhaustive;
    }
  }
}
