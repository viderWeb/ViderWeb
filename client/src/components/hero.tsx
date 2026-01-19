import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Sparkles } from "lucide-react";
import { SiReact, SiNodedotjs, SiTailwindcss, SiTypescript, SiPostgresql } from "react-icons/si";

const techBadges = [
  { icon: SiReact, label: "React" },
  { icon: SiNodedotjs, label: "Node.js" },
  { icon: SiTailwindcss, label: "Tailwind" },
  { icon: SiTypescript, label: "TypeScript" },
  { icon: SiPostgresql, label: "PostgreSQL" },
];

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/10" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
      
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24">
        <div className="text-center max-w-4xl mx-auto">
          <Badge variant="secondary" className="mb-6 px-4 py-1.5">
            <Sparkles className="w-3.5 h-3.5 mr-2" />
            AI-Powered Web Development
          </Badge>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
            Rapid Web Development with{" "}
            <span className="text-primary">Replit</span>{" "}
            <span className="text-muted-foreground">&</span>{" "}
            <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Modern Stack
            </span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Transform your ideas into stunning, functional websites. 
            I build portfolio sites, business websites, e-commerce solutions, 
            and custom web applications with modern technologies and AI-assisted development.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button
              size="lg"
              className="px-8 gap-2"
              onClick={() => scrollToSection("#projects")}
              data-testid="button-view-projects"
            >
              View Projects
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="px-8 backdrop-blur-md"
              onClick={() => scrollToSection("#contact")}
              data-testid="button-hero-contact"
            >
              Get Started
            </Button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
            {techBadges.map((tech) => (
              <div
                key={tech.label}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-card border border-card-border"
              >
                <tech.icon className="w-5 h-5 text-muted-foreground" />
                <span className="text-sm font-medium">{tech.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-muted-foreground/50 rounded-full" />
        </div>
      </div>
    </section>
  );
}
