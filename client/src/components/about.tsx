import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Award, GraduationCap, Briefcase, Target } from "lucide-react";

const credentials = [
  {
    icon: GraduationCap,
    title: "BSc Software Engineering",
    subtitle: "Open International University",
  },
  {
    icon: Award,
    title: "Executive MBA",
    subtitle: "Asia e University, Malaysia",
  },
  {
    icon: Target,
    title: "Lean Six Sigma Black Belt",
    subtitle: "The Lean Six Sigma Company",
  },
  {
    icon: Briefcase,
    title: "15+ Years Experience",
    subtitle: "Industrial Engineering & IT",
  },
];

export function About() {
  return (
    <section id="about" className="py-16 md:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="order-2 lg:order-1">
            <Badge variant="secondary" className="mb-4">About Me</Badge>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Clarance Fernando
            </h2>
            <div className="space-y-4 text-muted-foreground">
              <p className="text-lg leading-relaxed">
                I'm a web developer and industrial engineer with a unique blend of technical expertise 
                and process optimization skills. My background in software engineering, combined with 
                years of experience in lean manufacturing, gives me a distinctive approach to building 
                efficient, well-structured web applications.
              </p>
              <p className="leading-relaxed">
                Using Replit's powerful platform and AI-assisted development, I deliver high-quality 
                websites rapidly without compromising on design or functionality. Whether you need a 
                portfolio site, business website, or custom web application, I bring systematic 
                problem-solving and attention to detail to every project.
              </p>
              <p className="leading-relaxed">
                Based in Sri Lanka, I work with clients globally through Fiverr and direct collaboration, 
                offering professional web development services with clear communication and reliable delivery.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {credentials.map((cred, index) => (
                <Card key={index} className="p-4" data-testid={`card-credential-${index}`}>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <cred.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm">{cred.title}</h4>
                      <p className="text-xs text-muted-foreground">{cred.subtitle}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <div className="order-1 lg:order-2 flex justify-center">
            <div className="relative">
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                <div className="w-56 h-56 md:w-72 md:h-72 rounded-xl bg-card border border-card-border flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="font-display text-3xl font-bold text-primary">CF</span>
                    </div>
                    <h3 className="font-display text-xl font-semibold">Clarance Fernando</h3>
                    <p className="text-sm text-muted-foreground">Web Developer</p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-xl bg-primary/10 border border-primary/20" />
              <div className="absolute -top-4 -left-4 w-16 h-16 rounded-lg bg-accent/20 border border-accent/30" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
