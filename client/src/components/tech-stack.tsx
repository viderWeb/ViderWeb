import { SiReact, SiNodedotjs, SiExpress, SiTailwindcss, SiTypescript, SiPostgresql, SiMongodb, SiGit } from "react-icons/si";

const technologies = [
  { icon: SiReact, label: "React", color: "#61DAFB" },
  { icon: SiNodedotjs, label: "Node.js", color: "#339933" },
  { icon: SiExpress, label: "Express", color: "#000000" },
  { icon: SiTailwindcss, label: "Tailwind CSS", color: "#06B6D4" },
  { icon: SiTypescript, label: "TypeScript", color: "#3178C6" },
  { icon: SiPostgresql, label: "PostgreSQL", color: "#4169E1" },
  { icon: SiMongodb, label: "MongoDB", color: "#47A248" },
  { icon: SiGit, label: "Git", color: "#F05032" },
];

export function TechStack() {
  return (
    <section className="py-16 md:py-24 border-y border-border">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">
            Technology Stack
          </h2>
          <p className="text-muted-foreground">
            Modern technologies for building scalable, maintainable applications
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {technologies.map((tech) => (
            <div
              key={tech.label}
              className="flex flex-col items-center gap-3 group"
              data-testid={`tech-${tech.label.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="w-16 h-16 rounded-xl bg-card border border-card-border flex items-center justify-center group-hover:border-primary/50 transition-colors">
                <tech.icon className="w-8 h-8 text-muted-foreground group-hover:text-foreground transition-colors" />
              </div>
              <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                {tech.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
