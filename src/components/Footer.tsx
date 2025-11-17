import { Mail, Phone, MessageCircle } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { name: "Home", href: "#hero" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Services", href: "#services" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  const handleWhatsAppClick = () => {
    window.open('https://api.whatsapp.com/send/?phone=918618216832&text=Hello+Rakesh%0AI+visited+your+portfolio+and+would+like+to+know+if+you+are+open+to+job+or+internship+opportunities+in+digital+marketing.&type=phone_number&app_absent=0', '_blank');
  };

  return (
    <footer className="relative py-12 overflow-hidden border-t border-primary/20">
      <div className="absolute inset-0 cyber-grid opacity-10"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="font-display text-2xl font-bold gradient-text mb-4">
              Rakesh G
            </h3>
            <p className="text-sm text-muted-foreground">
              Digital Marketing Specialist crafting data-driven strategies for ethical brand growth
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-semibold text-foreground mb-4">
              Quick Links
            </h4>
            <nav className="space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg font-semibold text-foreground mb-4">
              Contact
            </h4>
            <div className="space-y-3">
              <a
                href="mailto:rakeshgcontact@gmail.com"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors"
              >
                <Mail className="h-4 w-4" />
                rakeshgcontact@gmail.com
              </a>
              <a
                href="tel:+918618216832"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors"
              >
                <Phone className="h-4 w-4" />
                +91 8618216832
              </a>
              <button
                onClick={handleWhatsAppClick}
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-[#25D366] transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-primary/10 text-center">
          <p className="text-sm text-muted-foreground">
            © {currentYear} Rakesh G. All rights reserved. Built with passion for digital excellence.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
