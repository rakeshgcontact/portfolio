import { Briefcase, ExternalLink, Award, TrendingUp, Eye, Download } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface ProjectsProps {
  onDocumentView: (type: string) => void;
}

const Projects = ({ onDocumentView }: ProjectsProps) => {
  const majorProject = {
    title: "Data-Driven SEO & Content Strategy for Kalaburagi Rotti",
    type: "Major MBA Project",
    description: "Comprehensive SEO and content strategy to enhance brand visibility and organic growth for a regional food brand",
    tools: ["GA4", "GSC", "SEMrush", "Screaming Frog", "SPSS"],
    highlights: [
      "Full website technical SEO audit",
      "Consumer & stakeholder research",
      "Statistical analysis using SPSS",
      "Trust-building content strategy",
      "Projected 30–40% organic traffic uplift",
      "Regional language SEO implementation",
    ],
    impact: "30-40% projected organic growth",
  };

  const internshipProjects = [
    {
      title: "SEO Audit & Optimization",
      description: "Comprehensive website audit and implementation of technical SEO improvements",
      outcome: "Improved site health score and search visibility",
    },
    {
      title: "Google Ads & Meta Ads Campaigns",
      description: "Campaign setup, targeting refinement, and performance optimization",
      outcome: "Enhanced CTR and reduced CPC",
    },
    {
      title: "Email Automation Project",
      description: "Designed and implemented automated email workflows in Mailchimp",
      outcome: "Increased email engagement and conversions",
    },
    {
      title: "Data Studio Dashboards",
      description: "Created custom analytics dashboards for client reporting",
      outcome: "Streamlined reporting and data visualization",
    },
    {
      title: "Social Media Creative Campaign",
      description: "Canva-based creative design project with engagement focus",
      outcome: "25% boost in engagement metrics",
    },
  ];

  const mbaProjects = [
    "Digital project management simulation",
    "Social media campaign planning",
    "SEO & SEM lab execution",
    "SPSS research modeling",
    "Content marketing strategy",
  ];

  return (
    <section id="projects" className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-20"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12 animate-slide-up">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4 gradient-text">
            Projects & Case Studies
          </h2>
          <div className="h-1 w-24 bg-gradient-primary mx-auto glow-primary"></div>
        </div>

        {/* Major Project */}
        <div className="max-w-5xl mx-auto mb-12">
          <Card className="glass-panel border-primary/30 glow-primary animate-slide-up">
            <CardHeader>
              <div className="flex items-start justify-between flex-wrap gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Award className="h-5 w-5 text-accent" />
                    <Badge className="bg-gradient-primary text-foreground">
                      {majorProject.type}
                    </Badge>
                  </div>
                  <CardTitle className="font-display text-2xl text-foreground mb-2">
                    {majorProject.title}
                  </CardTitle>
                  <CardDescription className="text-base">
                    {majorProject.description}
                  </CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => onDocumentView("major-project-report")}
                    className="border-primary/30 hover:border-primary hover:bg-primary/10"
                  >
                    <Eye className="h-4 w-4 mr-2" />
                    View Report
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => onDocumentView("project-certificate")}
                    className="border-accent/30 hover:border-accent hover:bg-accent/10"
                  >
                    <Award className="h-4 w-4 mr-2" />
                    Certificate
                  </Button>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mt-4">
                {majorProject.tools.map((tool) => (
                  <Badge key={tool} variant="outline" className="border-accent/50 text-foreground">
                    {tool}
                  </Badge>
                ))}
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                {majorProject.highlights.map((highlight, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-2 animate-slide-in"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <span className="text-accent mt-1">▹</span>
                    <span className="text-sm text-foreground/80">{highlight}</span>
                  </div>
                ))}
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 border border-accent/30">
                <TrendingUp className="h-4 w-4 text-accent" />
                <span className="text-sm font-semibold text-foreground">
                  Impact: {majorProject.impact}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Internship Projects */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
            <h3 className="font-display text-2xl font-bold text-foreground flex items-center gap-2">
              <Briefcase className="h-6 w-6 text-primary" />
              Internship Projects at Digisnare Technologies
            </h3>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => onDocumentView("internship-report")}
                className="border-primary/30 hover:border-primary hover:bg-primary/10"
              >
                <Eye className="h-4 w-4 mr-2" />
                View Report
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => onDocumentView("internship-certificate")}
                className="border-accent/30 hover:border-accent hover:bg-accent/10"
              >
                <Award className="h-4 w-4 mr-2" />
                Certificate
              </Button>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {internshipProjects.map((project, index) => (
              <Card
                key={project.title}
                className="glass-panel border-primary/20 hover:border-primary/50 hover:scale-105 transition-all duration-300 animate-slide-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <CardTitle className="font-display text-lg text-foreground">
                    {project.title}
                  </CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 text-sm text-accent font-medium">
                    <ExternalLink className="h-4 w-4" />
                    {project.outcome}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* MBA Mini Projects */}
        <div className="max-w-3xl mx-auto">
          <h3 className="font-display text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
            <Award className="h-6 w-6 text-accent" />
            MBA Academic Projects
          </h3>
          <div className="glass-panel p-6 rounded-xl">
            <div className="grid md:grid-cols-2 gap-4">
              {mbaProjects.map((project, index) => (
                <div
                  key={project}
                  className="flex items-start gap-2 animate-slide-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <span className="text-primary mt-1">▹</span>
                  <span className="text-sm text-foreground/80">{project}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
