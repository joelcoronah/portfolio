import type { Locale } from "./locale";

export type Messages = {
  brand: string;
  nav: {
    about: string;
    work: string;
    reviews: string;
    contact: string;
    languageSwitch: string;
    toggleMenu: string;
    closeMenu: string;
  };
  hero: {
    greeting: string;
    role: string;
    summary: string;
    photoAlt: string;
    email: string;
  };
  about: {
    eyebrow: string;
    title: string;
    experience: string;
    education: string;
    techStack: string;
    summaryBefore: string;
    summaryHighlight: string;
    summaryAfter: string;
    showMore: (count: number) => string;
    showLess: string;
  };
  projects: {
    eyebrow: string;
    title: string;
    previousSlide: string;
    nextSlide: string;
  };
  testimonials: {
    eyebrow: string;
    title: string;
    readMore: string;
    readLess: string;
    previousSlide: string;
    nextSlide: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    summary: string;
    location: string;
  };
  footer: {
    rights: string;
  };
  notFound: {
    title: string;
    home: string;
  };
};

export const messages: Record<Locale, Messages> = {
  en: {
    brand: "Portfolio",
    nav: {
      about: "About",
      work: "Work",
      reviews: "Reviews",
      contact: "Contact",
      languageSwitch: "Versión en español",
      toggleMenu: "Toggle menu",
      closeMenu: "Close",
    },
    hero: {
      greeting: "Hello, I'm",
      role: "Full-Stack Software Developer",
      summary:
        "Crafting elegant digital solutions with 7+ years of experience. Passionate about clean code, intuitive UX, and building products that matter.",
      photoAlt: "Joel Corona, full-stack developer",
      email: "Email",
    },
    about: {
      eyebrow: "About Me",
      title: "Career & Expertise",
      experience: "Experience",
      education: "Education",
      techStack: "Tech Stack",
      summaryBefore: "With ",
      summaryHighlight: "7+ years",
      summaryAfter:
        " of experience, I specialize in building performant, scalable applications. I believe in writing clean, maintainable code and creating intuitive user experiences.",
      showMore: (count) => `Show More (${count} more)`,
      showLess: "Show Less",
    },
    projects: {
      eyebrow: "Portfolio",
      title: "Featured Work",
      previousSlide: "Previous slide",
      nextSlide: "Next slide",
    },
    testimonials: {
      eyebrow: "Recommendations",
      title: "What People Say",
      readMore: "Read more",
      readLess: "Read less",
      previousSlide: "Previous slide",
      nextSlide: "Next slide",
    },
    contact: {
      eyebrow: "Get In Touch",
      title: "Let's Work Together",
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
  },
  es: {
    brand: "Portafolio",
    nav: {
      about: "Sobre mí",
      work: "Proyectos",
      reviews: "Opiniones",
      contact: "Contacto",
      languageSwitch: "English version",
      toggleMenu: "Abrir menú",
      closeMenu: "Cerrar",
    },
    hero: {
      greeting: "Hola, soy",
      role: "Desarrollador de software full stack",
      summary:
        "Creo soluciones digitales claras y bien cuidadas, con más de 7 años de experiencia. Me importa el código limpio, una UX intuitiva y construir productos que de verdad se usan.",
      photoAlt: "Joel Corona, desarrollador full stack",
      email: "Correo",
    },
    about: {
      eyebrow: "Sobre mí",
      title: "Trayectoria y experiencia",
      experience: "Experiencia",
      education: "Educación",
      techStack: "Stack técnico",
      summaryBefore: "Con ",
      summaryHighlight: "más de 7 años",
      summaryAfter:
        " de experiencia, me especializo en construir aplicaciones rápidas y escalables. Creo en escribir código limpio y fácil de mantener, y en crear experiencias de usuario intuitivas.",
      showMore: (count) => `Ver más (${count} más)`,
      showLess: "Ver menos",
    },
    projects: {
      eyebrow: "Portafolio",
      title: "Proyectos destacados",
      previousSlide: "Proyecto anterior",
      nextSlide: "Proyecto siguiente",
    },
    testimonials: {
      eyebrow: "Recomendaciones",
      title: "Lo que dicen de mí",
      readMore: "Leer más",
      readLess: "Leer menos",
      previousSlide: "Opinión anterior",
      nextSlide: "Opinión siguiente",
    },
    contact: {
      eyebrow: "Contacto",
      title: "Trabajemos juntos",
      summary:
        "Siempre estoy abierto a conversar sobre proyectos nuevos, ideas creativas u oportunidades para sumarme a tu visión.",
      location: "Valencia, Carabobo, Venezuela",
    },
    footer: {
      rights: "Todos los derechos reservados.",
    },
    notFound: {
      title: "Esta página no existe",
      home: "Volver al inicio",
    },
  },
};
