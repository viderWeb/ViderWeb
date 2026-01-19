import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  Globe, 
  Briefcase, 
  ShoppingCart, 
  Code, 
  Cpu,
  Palette
} from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Portfolio Websites",
    description: "Showcase your work with a stunning, professional portfolio. Perfect for freelancers, artists, photographers, and professionals.",
  },
  {
    icon: Briefcase,
    title: "Business Websites",
    description: "Establish your online presence with a modern, responsive business website that converts visitors into customers.",
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce Solutions",
    description: "Launch your online store with secure payment processing, inventory management, and beautiful product displays.",
  },
  {
    icon: Palette,
    title: "Travel & Restaurant Sites",
    description: "Engaging websites for travel agencies and restaurants with booking systems, menus, and stunning imagery.",
  },
  {
    icon: Code,
    title: "Custom Web Applications",
    description: "Tailored web applications built to solve your specific business needs with modern, scalable architecture.",
  },
  {
    icon: Cpu,
    title: "Replit Development",
    description: "Rapid prototyping and development using Replit's powerful cloud platform for faster delivery and collaboration.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-16 md:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Services
          </h2>
          <p className="text-lg text-muted-foreground">
            From concept to launch, I deliver complete web solutions tailored to your needs. 
            Every project is built with modern technologies and best practices.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => (
            <Card
              key={service.title}
              className="hover-elevate group transition-all duration-300"
              data-testid={`card-service-${index}`}
            >
              <CardHeader className="p-6 md:p-8">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="w-7 h-7 text-primary" />
                </div>
                <CardTitle className="text-xl font-semibold mb-2">
                  {service.title}
                </CardTitle>
                <CardDescription className="text-muted-foreground leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
