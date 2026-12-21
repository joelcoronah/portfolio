import type { Locale } from "./locale";
import invoiceSplitter from "../assets/invoice-splitter.webp";
import docflow from "../assets/docflow.webp";
import bcvApi from "../assets/BCV-LOGO.jpg";
import chatRealTime from "../assets/real-time-chat.webp";
import escapate from "../assets/escapate.jpg";

export type ProjectItem = {
  title: string;
  description: string;
  tech: string[];
  link: string;
  gradient: string;
  image: string;
};

const projectsEn: ProjectItem[] = [
  {
    title: "Escápate",
    description:
      "Marketplace that connects travelers with verified local agencies. Search tours, adventures, and unique experiences by activity, date, and departure city, with flexible cancellation.",
    tech: ["React", "Vite", "React Router", "REST API"],
    link: "https://www.somosescapate.com/",
    gradient: "from-orange-500 to-amber-600",
    image: escapate,
  },
  {
    title: "Docflow",
    description:
      "Comprehensive medical practice management system for scheduling appointments, managing patient records, and tracking medical history. Features calendar view, patient management, and appointment notifications.",
    tech: ["React", "Node.js", "PostgreSQL", "Railway"],
    link: "https://docflow-schedule-production.up.railway.app/",
    gradient: "from-teal-500 to-cyan-600",
    image: docflow,
  },
  {
    title: "Invoice Splitter",
    description:
      "Divvy up bills with anyone. Split bills easily among friends with support for multiple currencies, tax calculations, and tip distribution. Features real-time BCV exchange rate integration.",
    tech: ["React", "TypeScript", "BCV API", "Netlify"],
    link: "https://invoice-splitter.netlify.app/",
    gradient: "from-blue-500 to-purple-600",
    image: invoiceSplitter,
  },
  {
    title: "BCV Rate API",
    description:
      "RESTful API to get daily exchange rates from the Venezuelan Central Bank (BCV) for USD and EUR. Includes health check endpoint and clean JSON responses.",
    tech: ["Node.js", "Express", "REST API", "Netlify"],
    link: "https://bcv-api.netlify.app/",
    gradient: "from-green-500 to-teal-600",
    image: bcvApi,
  },
  {
    title: "Real-Time Chat",
    description:
      "Full-stack real-time chat application with WebSocket support. Features instant messaging, user join notifications, and a modern, responsive interface.",
    tech: ["WebSocket", "React", "Node.js", "Vercel"],
    link: "https://chat-real-time-mu.vercel.app/",
    gradient: "from-orange-500 to-pink-600",
    image: chatRealTime,
  },
];

const projectsEs: ProjectItem[] = [
  {
    title: "Escápate",
    description:
      "Marketplace que conecta a viajeros con agencias locales verificadas. Permite buscar tours, aventuras y experiencias por actividad, fecha y ciudad de salida, con cancelación flexible.",
    tech: ["React", "Vite", "React Router", "REST API"],
    link: "https://www.somosescapate.com/",
    gradient: "from-orange-500 to-amber-600",
    image: escapate,
  },
  {
    title: "Docflow",
    description:
      "Sistema para gestionar un consultorio: agenda de citas, fichas de pacientes e historial médico. Incluye vista de calendario, administración de pacientes y avisos de citas.",
    tech: ["React", "Node.js", "PostgreSQL", "Railway"],
    link: "https://docflow-schedule-production.up.railway.app/",
    gradient: "from-teal-500 to-cyan-600",
    image: docflow,
  },
  {
    title: "Invoice Splitter",
    description:
      "Para dividir cuentas entre varias personas. Soporta varias monedas, impuestos y propina, e integra la tasa BCV en tiempo real.",
    tech: ["React", "TypeScript", "BCV API", "Netlify"],
    link: "https://invoice-splitter.netlify.app/",
    gradient: "from-blue-500 to-purple-600",
    image: invoiceSplitter,
  },
  {
    title: "BCV Rate API",
    description:
      "API REST con las tasas diarias del Banco Central de Venezuela (BCV) para USD y EUR. Incluye un endpoint de health check y respuestas JSON claras.",
    tech: ["Node.js", "Express", "REST API", "Netlify"],
    link: "https://bcv-api.netlify.app/",
    gradient: "from-green-500 to-teal-600",
    image: bcvApi,
  },
  {
    title: "Chat en tiempo real",
    description:
      "Aplicación full stack de chat en tiempo real con WebSocket. Mensajería instantánea, avisos cuando alguien entra y una interfaz moderna y adaptable.",
    tech: ["WebSocket", "React", "Node.js", "Vercel"],
    link: "https://chat-real-time-mu.vercel.app/",
    gradient: "from-orange-500 to-pink-600",
    image: chatRealTime,
  },
];

export function getProjects(locale: Locale): ProjectItem[] {
  switch (locale) {
    case "en":
      return projectsEn;
    case "es":
      return projectsEs;
    default: {
      const exhaustive: never = locale;
      return exhaustive;
    }
  }
}
