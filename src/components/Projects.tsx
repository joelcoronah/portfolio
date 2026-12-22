import { ArrowUpRight } from "lucide-react";
import { Badge } from "./ui/badge";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";
import invoiceSplitter from "../assets/invoice-splitter.webp";
import docflow from "../assets/docflow.webp";
import bcvApi from "../assets/BCV-LOGO.jpg";
import chatRealTime from "../assets/real-time-chat.webp";
import escapate from "../assets/escapate.jpg";
import daloop from "../assets/daloop.webp";
import { useLocale } from "../i18n";
import type { ProjectItem } from "../i18n/types";

const projectImages: Record<ProjectItem["imageKey"], string> = {
  daloop,
  escapate,
  docflow,
  invoiceSplitter,
  bcvApi,
  chatRealTime,
};

const Projects = () => {
  const { t } = useLocale();

  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-6">
        <p className="text-accent font-medium mb-3">{t.projects.eyebrow}</p>
        <h2 className="font-display text-4xl md:text-5xl font-semibold mb-16">
          {t.projects.heading}
        </h2>

        {/* Carousel Container */}
        <div className="relative px-8 md:px-0">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {t.projects.items.map((project, index) => (
                <CarouselItem
                  key={index}
                  className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3"
                >
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block bg-card rounded-2xl overflow-hidden shadow-soft card-hover h-full"
                  >
                    {/* Image/Gradient */}
                    <div className={`relative h-48 overflow-hidden`}>
                      <img
                        src={projectImages[project.imageKey]}
                        alt={project.imageAlt}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-white/20 text-6xl font-bold">
                          {project.title.charAt(0)}
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-3">
                        <h3 className="text-lg font-semibold text-foreground group-hover:text-accent transition-colors">
                          {project.title}
                        </h3>
                        <ArrowUpRight className="w-5 h-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                      </div>

                      <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((tech) => (
                          <Badge
                            key={tech}
                            variant="outline"
                            className="text-xs rounded-full"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </a>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious
              className="hidden md:flex -left-4 lg:-left-12"
              label={t.projects.previousSlide}
            />
            <CarouselNext
              className="hidden md:flex -right-4 lg:-right-12"
              label={t.projects.nextSlide}
            />
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default Projects;
