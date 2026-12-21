import { Badge } from "./ui/badge";
import { buttonVariants } from "./ui/button";
import { ExternalLink } from "lucide-react";
import { cn } from "../lib/utils";
import { useLocale } from "../i18n";
import type { ExperienceItem as ExperienceItemData } from "../i18n/types";

const ExperienceItem = ({ exp }: { exp: ExperienceItemData }) => (
  <div className="relative pl-8 border-l-2 border-border hover:border-accent transition-colors">
    <div className="absolute left-[-5px] top-1 w-2 h-2 rounded-full bg-accent" />
    <p className="text-xs text-accent font-medium mb-1 uppercase tracking-wider">
      {exp.period}
    </p>
    <h4 className="font-semibold text-foreground mb-2">
      {exp.title}
      {" · "}
      {exp.companyLinkedIn ? (
        <a
          href={exp.companyLinkedIn}
          target="_blank"
          rel="noopener noreferrer"
          className="text-muted-foreground font-medium hover:text-accent transition-colors inline-flex items-center gap-1 group"
        >
          {exp.company}
          <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
        </a>
      ) : (
        <span className="text-muted-foreground font-medium">{exp.company}</span>
      )}
    </h4>
    <p className="text-muted-foreground text-xs mb-2 italic">{exp.location}</p>
    <p className="text-muted-foreground text-sm mb-3">{exp.description}</p>
    {exp.skills && exp.skills.length > 0 && (
      <div className="flex flex-wrap gap-2 mt-3">
        {exp.skills.map((skill, skillIndex) => (
          <Badge
            key={skillIndex}
            variant="outline"
            className="text-xs rounded-full"
          >
            {skill}
          </Badge>
        ))}
      </div>
    )}
  </div>
);

const About = () => {
  const { t } = useLocale();
  const experience = t.about.experienceItems;
  const education = t.about.educationItems;
  const earlierExperience = experience.slice(5);

  return (
    <section id="about" className="py-24 bg-card">
      <div className="container mx-auto px-6">
        <p className="text-accent font-medium mb-3">{t.about.eyebrow}</p>
        <h2 className="font-display text-4xl md:text-5xl font-semibold mb-16">
          {t.about.heading}
        </h2>

        {/* Experience & Education Grid */}
        <div className="grid lg:grid-cols-2 gap-16 mb-16">
          {/* Experience */}
          <div>
            <h3 className="text-lg font-semibold mb-8">{t.about.experience}</h3>
            <div className="space-y-8">
              {experience.slice(0, 5).map((exp, index) => (
                <ExperienceItem key={index} exp={exp} />
              ))}
            </div>
            {earlierExperience.length > 0 && (
              <details className="group/more flex flex-col">
                <div className="order-1 mt-8 space-y-8">
                  {earlierExperience.map((exp, index) => (
                    <ExperienceItem key={index + 5} exp={exp} />
                  ))}
                </div>
                <summary
                  className={cn(
                    buttonVariants({ variant: "outline" }),
                    "order-2 mt-6 w-full cursor-pointer list-none [&::-webkit-details-marker]:hidden",
                  )}
                >
                  <span className="group-open/more:hidden">
                    {t.about.showMore(earlierExperience.length)}
                  </span>
                  <span className="hidden group-open/more:inline">
                    {t.about.showLess}
                  </span>
                </summary>
              </details>
            )}
          </div>

          {/* Education */}
          <div>
            <h3 className="text-lg font-semibold mb-8">{t.about.education}</h3>
            <div className="space-y-8">
              {education.map((edu, index) => (
                <div
                  key={index}
                  className="relative pl-8 border-l-2 border-border hover:border-accent transition-colors"
                >
                  <div className="absolute left-[-5px] top-1 w-2 h-2 rounded-full bg-accent" />
                  <p className="text-xs text-accent font-medium mb-1 uppercase tracking-wider">
                    {edu.period}
                  </p>
                  <h4 className="font-semibold text-foreground mb-1">
                    {edu.degree}
                  </h4>
                  <div className="flex items-center gap-2 mb-2">
                    {edu.institutionLinkedIn ? (
                      <a
                        href={edu.institutionLinkedIn}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground text-sm hover:text-accent transition-colors flex items-center gap-1 group"
                      >
                        {edu.institution}
                        <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </a>
                    ) : (
                      <p className="text-muted-foreground text-sm">
                        {edu.institution}
                      </p>
                    )}
                  </div>
                  <p className="text-muted-foreground text-xs mb-2 italic">
                    {edu.location}
                  </p>
                  {edu.description && (
                    <p className="text-muted-foreground text-sm">
                      {edu.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left column spacer */}
          <div></div>

          {/* Skills */}
          <div>
            <h3 className="text-lg font-semibold mb-8">{t.about.techStack}</h3>
            <div className="flex flex-wrap gap-3 mb-10">
              {t.about.skills.map((skill) => (
                <Badge
                  key={skill}
                  variant="secondary"
                  className="text-sm py-2 px-4 rounded-full"
                >
                  {skill}
                </Badge>
              ))}
            </div>

            <div className="p-8 bg-background rounded-2xl shadow-soft">
              <p className="text-muted-foreground leading-relaxed">
                {t.about.summaryBefore}
                <span className="text-accent font-semibold">
                  {t.about.summaryHighlight}
                </span>
                {t.about.summaryAfter}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
