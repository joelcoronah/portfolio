import type { Locale } from "./paths";

export type ExperienceItem = {
  title: string;
  company: string;
  period: string;
  location: string;
  description: string;
  skills: string[];
  companyLinkedIn: string | null;
};

export type EducationItem = {
  degree: string;
  institution: string;
  period: string;
  location: string;
  description: string;
  institutionLinkedIn: string | null;
};

export type TestimonialItem = {
  id: string;
  quote: string;
  name: string;
  role: string;
};

export type ProjectItem = {
  title: string;
  description: string;
  imageAlt: string;
  tech: string[];
  link: string;
  gradient: string;
  imageKey:
    | "daloop"
    | "escapate"
    | "docflow"
    | "invoiceSplitter"
    | "bcvApi"
    | "chatRealTime";
};

export type SiteContent = {
  locale: Locale;
  htmlLang: string;
  brand: string;
  nav: {
    about: string;
    work: string;
    reviews: string;
    contact: string;
    languageSwitch: string;
    languageSwitchHrefLang: string;
    languageSwitchLang: string;
    toggleMenu: string;
    closeMenu: string;
  };
  hero: {
    greeting: string;
    role: string;
    summary: string;
    photoAlt: string;
    emailAria: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    experience: string;
    education: string;
    techStack: string;
    showMore: (count: number) => string;
    showLess: string;
    summaryBefore: string;
    summaryHighlight: string;
    summaryAfter: string;
    experienceItems: ExperienceItem[];
    educationItems: EducationItem[];
    skills: string[];
  };
  projects: {
    eyebrow: string;
    heading: string;
    previousSlide: string;
    nextSlide: string;
    items: ProjectItem[];
  };
  testimonials: {
    eyebrow: string;
    heading: string;
    readMore: string;
    readLess: string;
    previousSlide: string;
    nextSlide: string;
    items: TestimonialItem[];
  };
  contact: {
    eyebrow: string;
    heading: string;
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
