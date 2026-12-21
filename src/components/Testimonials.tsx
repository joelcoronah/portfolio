import { useState } from "react";
import { Quote } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";
import { Button } from "./ui/button";
import marceloIacobucci from "../assets/testimonials/marcelo-iacobucci.jpg";
import manuelVillafane from "../assets/testimonials/manuel-villafane.jpg";
import josuePatricioTamayoSanchez from "../assets/testimonials/josue-patricio-tamayo-sanchez.jpg";
import juanLuisSequeraMartinez from "../assets/testimonials/juan-luis-sequera-martinez.jpg";
import jesusAlpino from "../assets/testimonials/jesus-alpino.jpg";
import nathalyPaillamillaOrtiz from "../assets/testimonials/nathaly-paillamilla-ortiz.jpg";
import mariaDeLosAngelesPicharaNazar from "../assets/testimonials/maria-de-los-angeles-pichara-nazar.jpg";
import francoCariqueoEspinoza from "../assets/testimonials/franco-cariqueo-espinoza.jpg";
import gabrielaSuazoEgana from "../assets/testimonials/gabriela-suazo-egana.jpg";
import sergioVera from "../assets/testimonials/sergio-vera.jpg";
import dignaRosaMarquezLuna from "../assets/testimonials/digna-rosa-marquez-luna.jpg";
import geraldineHerreraGarmendia from "../assets/testimonials/geraldine-herrera-garmendia.jpg";
import gabrielAlberione from "../assets/testimonials/gabriel-alberione.jpg";
import ennioGonzalez from "../assets/testimonials/ennio-gonzalez.jpg";
import marwilCamposOrtiz from "../assets/testimonials/marwil-campos-ortiz.jpg";
import franciscoHerreraPetit from "../assets/testimonials/francisco-herrera-petit.jpg";
import cesarGarcia from "../assets/testimonials/cesar-garcia.jpg";
import gabrielFalcon from "../assets/testimonials/gabriel-falcon.jpg";
import olindaLopez from "../assets/testimonials/olinda-lopez.jpg";
import vanessaCruz from "../assets/testimonials/vanessa-cruz.jpg";
import joelVillanueva from "../assets/testimonials/joel-villanueva.jpg";
import victorSanchez from "../assets/testimonials/victor-sanchez.jpg";
import { useLocale } from "../i18n";
import type { TestimonialItem } from "../i18n/types";

// Helper function to generate avatar initials from name
const getInitials = (name: string): string => {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  return name.substring(0, 2).toUpperCase();
};

const testimonialAvatars: Record<string, string | null> = {
  "marcelo-iacobucci": marceloIacobucci,
  "manuel-villafane": manuelVillafane,
  "josue-patricio-tamayo-sanchez": josuePatricioTamayoSanchez,
  "juan-luis-sequera-martinez": juanLuisSequeraMartinez,
  "jesus-alpino": jesusAlpino,
  "nathaly-paillamilla-ortiz": nathalyPaillamillaOrtiz,
  "maria-de-los-angeles-pichara-nazar": mariaDeLosAngelesPicharaNazar,
  "franco-cariqueo-espinoza": francoCariqueoEspinoza,
  "gabriela-suazo-egana": gabrielaSuazoEgana,
  "sergio-vera": sergioVera,
  "digna-rosa-marquez-luna": dignaRosaMarquezLuna,
  "geraldine-herrera-garmendia": geraldineHerreraGarmendia,
  "gabriel-alberione": gabrielAlberione,
  "ennio-gonzalez": ennioGonzalez,
  "marwil-campos-ortiz": marwilCamposOrtiz,
  "francisco-herrera-petit": franciscoHerreraPetit,
  // The LinkedIn CDN URL expired (403 as of 2026-01-22). Initials are the fallback.
  "ansony-alvarado": null,
  "cesar-garcia": cesarGarcia,
  "gabriel-falcon": gabrielFalcon,
  "olinda-lopez": olindaLopez,
  "vanessa-cruz": vanessaCruz,
  "joel-villanueva": joelVillanueva,
  "victor-sanchez": victorSanchez,
};

// Maximum characters before showing "read more"
const MAX_QUOTE_LENGTH = 200;

type TestimonialCardData = TestimonialItem & {
  avatar: string;
  avatarUrl: string | null;
};

// Component for individual testimonial card with read more functionality
const TestimonialCard = ({
  testimonial,
}: {
  testimonial: TestimonialCardData;
}) => {
  const { t } = useLocale();
  const [isExpanded, setIsExpanded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const shouldTruncate = testimonial.quote.length > MAX_QUOTE_LENGTH;
  const displayQuote =
    shouldTruncate && !isExpanded
      ? testimonial.quote.substring(0, MAX_QUOTE_LENGTH) + "..."
      : testimonial.quote;

  return (
    <div className="bg-background p-8 rounded-2xl shadow-soft card-hover relative h-full flex flex-col">
      <Quote className="w-10 h-10 text-accent/20 absolute top-6 right-6" />

      <div className="flex-1 mb-6 relative z-10">
        <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
          "{displayQuote}"
        </p>
        {shouldTruncate && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            className="mt-2 h-auto p-0 text-accent hover:text-accent/80 text-sm font-medium"
          >
            {isExpanded ? t.testimonials.readLess : t.testimonials.readMore}
          </Button>
        )}
      </div>

      <div className="flex items-center gap-4 mt-auto">
        <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 overflow-hidden">
          {testimonial.avatarUrl && !imageError ? (
            <img
              src={testimonial.avatarUrl}
              alt={testimonial.name}
              className="w-full h-full object-cover"
              onError={() => setImageError(true)}
            />
          ) : (
            <span className="text-accent font-semibold text-sm">
              {testimonial.avatar}
            </span>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-semibold text-foreground truncate">
            {testimonial.name}
          </p>
          <p className="text-sm text-muted-foreground line-clamp-2">
            {testimonial.role}
          </p>
        </div>
      </div>
    </div>
  );
};

const Testimonials = () => {
  const { t } = useLocale();
  const testimonials = t.testimonials.items.map((testimonial) => ({
    ...testimonial,
    avatar: getInitials(testimonial.name),
    avatarUrl: testimonialAvatars[testimonial.id] ?? null,
  }));

  return (
    <section id="testimonials" className="py-24 bg-card">
      <div className="container mx-auto px-6">
        <p className="text-accent font-medium mb-3">{t.testimonials.eyebrow}</p>
        <h2 className="font-display text-4xl md:text-5xl font-semibold mb-16">
          {t.testimonials.heading}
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
              {testimonials.map((testimonial) => (
                <CarouselItem
                  key={testimonial.id}
                  className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3"
                >
                  <TestimonialCard testimonial={testimonial} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious
              className="hidden md:flex -left-4 lg:-left-12"
              label={t.testimonials.previousSlide}
            />
            <CarouselNext
              className="hidden md:flex -right-4 lg:-right-12"
              label={t.testimonials.nextSlide}
            />
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
