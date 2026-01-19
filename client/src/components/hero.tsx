import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Sparkles } from "lucide-react";
import { SiReact, SiNodedotjs, SiTailwindcss, SiTypescript, SiPostgresql } from "react-icons/si";
import { AnimatedBackground } from "./animated-background";

const techBadges = [
  { icon: SiReact, label: "React" },
  { icon: SiNodedotjs, label: "Node.js" },
  { icon: SiTailwindcss, label: "Tailwind" },
  { icon: SiTypescript, label: "TypeScript" },
  { icon: SiPostgresql, label: "PostgreSQL" },
];

const rotatingWords = ["Rapid", "Modern", "Scalable", "Beautiful"];

export function Hero() {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentWordIndex((prev) => (prev + 1) % rotatingWords.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      <AnimatedBackground />

      <div className={`relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div className="text-center max-w-4xl mx-auto">
          <div className={`transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <Badge variant="secondary" className="mb-6 px-4 py-1.5">
              <Sparkles className="w-3.5 h-3.5 mr-2" />
              AI-Powered Web Development
            </Badge>
          </div>

          <h1 className={`font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <span className="inline-block min-w-[140px] sm:min-w-[180px] md:min-w-[240px] lg:min-w-[300px]">
              <span
                key={currentWordIndex}
                className="inline-block text-primary animate-word-rotate"
              >
                {rotatingWords[currentWordIndex]}
              </span>
            </span>
            <br className="sm:hidden" />
            <span className="whitespace-nowrap">Web Development</span>
            <br />
            <span className="text-muted-foreground">with </span>
            <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Replit
            </span>
            <span className="text-muted-foreground"> & </span>
            <span className="bg-gradient-to-r from-primary/80 to-accent bg-clip-text text-transparent">
              Modern Stack
            </span>
          </h1>

          <p className={`text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            Transform your ideas into stunning, functional websites. 
            I build portfolio sites, business websites, e-commerce solutions, 
            and custom web applications with modern technologies and AI-assisted development.
          </p>

          <div className={`flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 transition-all duration-700 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <div className="relative group">
              <div className="absolute inset-0 rounded-md overflow-hidden">
                <div className="absolute inset-[-100%] animate-beam-travel bg-[conic-gradient(from_0deg,transparent_0%,transparent_35%,theme(colors.cyan.400)_45%,theme(colors.white)_50%,theme(colors.cyan.400)_55%,transparent_65%,transparent_100%)]" />
              </div>
              <div className="absolute inset-[2px] rounded-[5px] bg-primary" />
              <Button
                size="lg"
                className="relative px-8 gap-2 bg-transparent hover:bg-transparent border-0"
                onClick={() => scrollToSection("#projects")}
                data-testid="button-view-projects"
              >
                View Projects
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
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

          <div className={`flex flex-wrap items-center justify-center gap-4 md:gap-6 transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            {techBadges.map((tech, index) => (
              <div
                key={tech.label}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-card border border-card-border hover:scale-105 hover:-translate-y-0.5 transition-transform"
                style={{ transitionDelay: `${600 + index * 100}ms` }}
              >
                <tech.icon className="w-5 h-5 text-muted-foreground" />
                <span className="text-sm font-medium">{tech.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className={`absolute bottom-8 left-1/2 -translate-x-1/2 transition-all duration-700 delay-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2 animate-bounce">
          <div className="w-1.5 h-3 bg-muted-foreground/50 rounded-full" />
        </div>
      </div>
    </section>
  );
}
