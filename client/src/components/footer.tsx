import { SiFacebook, SiLinkedin } from "react-icons/si";
import logoImage from "@assets/generated_images/viderweb_professional_logo_design.png";

const footerLinks = {
  quickLinks: [
    { label: "Services", href: "#services" },
    { label: "Projects", href: "#projects" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],
  connect: [
    { label: "Facebook", href: "https://web.facebook.com/clarance.fernando8", icon: SiFacebook },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/clarance-fernando/", icon: SiLinkedin },
  ],
};

export function Footer() {
  const scrollToSection = (href: string) => {
    if (href.startsWith("#")) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <footer className="border-t border-border py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          <div>
            <a 
              href="#" 
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="block mb-4"
            >
              <img 
                src={logoImage} 
                alt="ViderWeb" 
                className="h-24 w-auto"
              />
            </a>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              Professional web development services using Replit and modern technologies. 
              Building fast, beautiful, and functional websites.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    data-testid={`link-footer-${link.label.toLowerCase()}`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <div className="flex gap-3">
              {footerLinks.connect.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-card border border-card-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-border transition-colors"
                  data-testid={`link-footer-social-${link.label.toLowerCase()}`}
                >
                  <link.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              clarance.fernando8@gmail.com
            </p>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} ViderWeb. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Built with Replit & React
          </p>
        </div>
      </div>
    </footer>
  );
}
