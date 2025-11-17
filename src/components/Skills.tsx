import { Search, TrendingUp, BarChart3, PenTool, Share2, Mail, Sparkles, Target, ShoppingCart, Brain } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Skills = () => {
  const skillCategories = [
    {
      icon: Search,
      title: "Search Engine Optimization (SEO)",
      color: "primary",
      skills: [
        "Technical SEO (crawling, indexing, Core Web Vitals)",
        "On-Page SEO (metadata, schema, content optimization)",
        "Content-Led SEO (topic clusters, keyword mapping)",
        "Off-Page SEO (backlinks, authority building)",
        "SEO Audits using SEMrush, Screaming Frog, GSC, GA4",
      ],
    },
    {
      icon: TrendingUp,
      title: "Performance Marketing (PPC)",
      color: "accent",
      skills: [
        "Google Ads (Search, Display, Video)",
        "Meta Ads (traffic, engagement, conversion campaigns)",
        "Keyword and audience targeting",
        "CTR, CPC, CPA optimization through A/B testing",
        "Conversion tracking & attribution setup",
      ],
    },
    {
      icon: BarChart3,
      title: "Web & Digital Analytics",
      color: "secondary",
      skills: [
        "GA4 setup, event tracking, custom reports",
        "Search Console diagnostics & performance insights",
        "Looker Studio dashboard building",
        "User behavior, funnel, and acquisition analysis",
        "SPSS statistical analysis (chi-square, regression, Friedman, Kruskal-Wallis)",
      ],
    },
    {
      icon: PenTool,
      title: "Content Strategy & Marketing",
      color: "primary",
      skills: [
        "SEO-aligned content planning",
        "Brand storytelling & narrative design",
        "Social content calendars & engagement optimization",
        "Copywriting for blogs, ads, landing pages, email",
        "Content audits & performance improvement",
      ],
    },
    {
      icon: Share2,
      title: "Social Media Marketing",
      color: "accent",
      skills: [
        "Platform-specific strategy (Instagram, Facebook, LinkedIn, YouTube)",
        "Creative design using Canva & Adobe Express",
        "Social listening, engagement strategies",
        "Paid + organic growth planning",
      ],
    },
    {
      icon: Mail,
      title: "Email Marketing & Automation",
      color: "secondary",
      skills: [
        "Segmentation & personalization",
        "Automated workflows (Mailchimp, HubSpot)",
        "Template design, A/B testing",
        "Lead nurturing & lifecycle optimization",
      ],
    },
    {
      icon: Sparkles,
      title: "AI-Driven Digital Marketing",
      color: "primary",
      skills: [
        "AI SEO (keyword clustering, SERP analysis)",
        "AI content writing & optimization (ChatGPT, Jasper)",
        "Predictive insights & automation",
        "AI-assisted research and workflow acceleration",
      ],
    },
    {
      icon: Target,
      title: "Conversion Optimization & Lead Generation",
      color: "accent",
      skills: [
        "Landing page optimization",
        "CTA testing & messaging refinement",
        "Funnel analysis & CRO experiments",
        "Lead capture, nurturing, and scoring",
      ],
    },
    {
      icon: ShoppingCart,
      title: "E-Commerce & Website Optimization",
      color: "secondary",
      skills: [
        "WordPress website structure & performance",
        "Product page SEO (trust signals, UX, descriptions)",
        "PageSpeed Insights-based improvements",
        "User-flow & mobile-first optimization",
      ],
    },
    {
      icon: Brain,
      title: "Marketing Research & Consumer Insights",
      color: "primary",
      skills: [
        "Survey creation, sampling, data interpretation",
        "Behaviour & purchase-intent modelling",
        "Brand perception studies",
        "Competitor and industry benchmarking",
      ],
    },
  ];

  const tools = [
    "GA4", "GSC", "Tag Manager", "Looker Studio", "SEMrush", "Screaming Frog", 
    "WordPress", "Mailchimp", "HubSpot", "Canva", "Publer", "Excel", "SPSS", 
    "Meta Ads", "Google Ads", "ChatGPT", "Jasper", "Grammarly"
  ];

  return (
    <section id="skills" className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-20"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12 animate-slide-up">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4 gradient-text">
            Skills & Expertise
          </h2>
          <div className="h-1 w-24 bg-gradient-primary mx-auto glow-primary"></div>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            const glowClass = category.color === 'primary' ? 'glow-primary' : category.color === 'accent' ? 'glow-accent' : '';
            
            return (
              <div
                key={category.title}
                className="glass-panel p-6 rounded-xl hover:scale-105 transition-all duration-300 group animate-slide-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`inline-flex p-3 rounded-lg bg-gradient-${category.color} ${glowClass} mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="h-6 w-6 text-foreground" />
                </div>
                <h3 className="font-display text-xl font-bold text-foreground mb-4">
                  {category.title}
                </h3>
                <ul className="space-y-2">
                  {category.skills.map((skill) => (
                    <li key={skill} className="text-sm text-foreground/80 flex items-start">
                      <span className="mr-2 text-accent">▹</span>
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Technical Tools */}
        <div className="max-w-5xl mx-auto">
          <div className="glass-panel p-8 rounded-2xl animate-slide-up">
            <h3 className="font-display text-2xl font-bold text-center mb-6 gradient-text">
              Technical Tools
            </h3>
            <div className="flex flex-wrap justify-center gap-3">
              {tools.map((tool, index) => (
                <Badge
                  key={tool}
                  className="glass-panel px-4 py-2 text-sm font-medium border-primary/30 hover:border-primary hover:scale-105 transition-all animate-slide-in"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  {tool}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
