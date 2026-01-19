import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Globe, ShoppingBag, Utensils, Plane, LayoutDashboard, Briefcase } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Travel Agency Website",
    description: "Modern travel booking platform with destination showcases, tour packages, and inquiry system.",
    tags: ["React", "Node.js", "Tailwind"],
    icon: Plane,
    color: "from-blue-500/20 to-cyan-500/20",
    status: "Completed",
  },
  {
    id: 2,
    title: "Restaurant Platform",
    description: "Elegant restaurant website with online menu, reservations, and location integration.",
    tags: ["React", "Express", "PostgreSQL"],
    icon: Utensils,
    color: "from-orange-500/20 to-red-500/20",
    status: "Completed",
  },
  {
    id: 3,
    title: "E-Commerce Store",
    description: "Full-featured online store with product catalog, cart functionality, and secure checkout.",
    tags: ["React", "Stripe", "Node.js"],
    icon: ShoppingBag,
    color: "from-purple-500/20 to-pink-500/20",
    status: "Completed",
  },
  {
    id: 4,
    title: "Business Dashboard",
    description: "Analytics dashboard for small businesses to track sales, customers, and inventory.",
    tags: ["React", "Charts", "API"],
    icon: LayoutDashboard,
    color: "from-green-500/20 to-emerald-500/20",
    status: "In Progress",
  },
  {
    id: 5,
    title: "Portfolio Website",
    description: "Creative portfolio for showcasing photography and design work with gallery features.",
    tags: ["React", "Framer Motion", "Tailwind"],
    icon: Globe,
    color: "from-indigo-500/20 to-violet-500/20",
    status: "Completed",
  },
  {
    id: 6,
    title: "Corporate Website",
    description: "Professional corporate site with team profiles, services, and contact management.",
    tags: ["React", "TypeScript", "Node.js"],
    icon: Briefcase,
    color: "from-slate-500/20 to-gray-500/20",
    status: "Coming Soon",
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-16 md:py-24 lg:py-32 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-muted-foreground">
            A selection of web projects built with modern technologies. 
            Each project demonstrates clean code, responsive design, and user-focused functionality.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {projects.map((project) => (
            <Card
              key={project.id}
              className="group overflow-visible hover-elevate transition-all duration-300"
              data-testid={`card-project-${project.id}`}
            >
              <div className={`relative h-48 rounded-t-xl bg-gradient-to-br ${project.color} flex items-center justify-center`}>
                <project.icon className="w-16 h-16 text-foreground/20" />
                <Badge 
                  variant={project.status === "Completed" ? "default" : project.status === "In Progress" ? "secondary" : "outline"}
                  className="absolute top-4 right-4"
                >
                  {project.status}
                </Badge>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full gap-2"
                  disabled={project.status === "Coming Soon"}
                  data-testid={`button-view-project-${project.id}`}
                >
                  <ExternalLink className="w-4 h-4" />
                  View on Replit
                </Button>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            More projects coming soon. Stay tuned for updates!
          </p>
        </div>
      </div>
    </section>
  );
}
