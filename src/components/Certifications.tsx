import { Award, CheckCircle2, Eye, Download } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface CertificationsProps {
  onDocumentView?: (type: string) => void;
}

const Certifications = ({ onDocumentView }: CertificationsProps) => {
  const certifications = [
    {
      provider: "Google",
      certs: [
        "Google Analytics (2025)",
        "Google Ads Video Certification",
        "Google Ads Search Certification",
        "Google Ads Display Certification",
        "GA4 Manage Data & Read Reports Certification",
        "GA4 Get Started Using Google Analytics Certification"
      ],
      color: "primary",
    },
    {
      provider: "HubSpot",
      certs: [
        "Digital Marketing",
        "Content Marketing",
        "Social Media",
        "SEO",
        "Email Marketing",
        "Reporting",
        "Digital Advertising",
      ],
      color: "accent",
    },
    {
      provider: "SEMrush",
      certs: [
        "Keyword Research Essentials",
        "Technical SEO & AI Search Essentials",
        "Content-Led SEO",
        "Become an AI-Powered Marketer",
        "Emoji Marketing Mini Course",
      ],
      color: "secondary",
    },
  ];

  return (
    <section id="certifications" className="relative py-20 overflow-hidden bg-gradient-to-b from-transparent to-muted/20">
      <div className="absolute inset-0 cyber-grid opacity-20"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12 animate-slide-up">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4 gradient-text">
            Tools & Certifications
          </h2>
          <div className="h-1 w-24 bg-gradient-primary mx-auto glow-primary"></div>
          <p className="text-muted-foreground mt-4">
            Industry-recognized certifications validating expertise
          </p>
        </div>

        <div className="max-w-5xl mx-auto space-y-8">
          {certifications.map((category, index) => {
            const glowClass = category.color === 'primary' ? 'glow-primary' : category.color === 'accent' ? 'glow-accent' : '';
            
            return (
              <div
                key={category.provider}
                className="glass-panel p-8 rounded-2xl hover:scale-[1.02] transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-lg bg-gradient-${category.color} ${glowClass}`}>
                      <Award className="h-6 w-6 text-foreground" />
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-bold text-foreground">
                        {category.provider} Certifications
                      </h3>
                      <Badge className={`mt-1 bg-${category.color}/20 text-foreground border-${category.color}/30`}>
                        {category.certs.length} Certifications
                      </Badge>
                    </div>
                  </div>
                  {onDocumentView && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => onDocumentView("certificates")}
                      className="border-primary/30 hover:border-primary hover:bg-primary/10"
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      View All
                    </Button>
                  )}
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  {category.certs.map((cert, certIndex) => (
                    <div
                      key={cert}
                      className="flex items-start gap-3 p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors animate-slide-in"
                      style={{ animationDelay: `${certIndex * 0.05}s` }}
                    >
                      <CheckCircle2 className={`h-5 w-5 text-${category.color} flex-shrink-0 mt-0.5`} />
                      <span className="text-sm text-foreground/90 font-medium">{cert}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional Note */}
        <div className="max-w-3xl mx-auto mt-8 space-y-6">
          {/* Internship & Project Certifications */}
          <div className="glass-panel p-6 rounded-xl animate-slide-up">
            <h3 className="font-display text-xl font-semibold mb-4 text-foreground flex items-center gap-2">
              <Award className="h-5 w-5 text-accent" />
              Academic Certifications
            </h3>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                variant="outline"
                onClick={() => onDocumentView("internship-certificate")}
                className="border-primary/30 hover:border-primary hover:bg-primary/10"
              >
                <Eye className="h-4 w-4 mr-2" />
                Internship Certificate (Digisnare)
              </Button>
              <Button
                variant="outline"
                onClick={() => onDocumentView("project-certificate")}
                className="border-accent/30 hover:border-accent hover:bg-accent/10"
              >
                <Eye className="h-4 w-4 mr-2" />
                Major Project Certificate
              </Button>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-xl text-center animate-slide-up">
            <p className="text-sm text-muted-foreground">
              Continuously updating skills through latest industry certifications and hands-on project experience
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
