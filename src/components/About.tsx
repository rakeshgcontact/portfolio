import { Sparkles, Brain, TrendingUp, Target } from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: Brain,
      title: "Analytical Foundation",
      description: "B.Sc in Physics, Mathematics & Computer Science with MBA in Digital Marketing",
    },
    {
      icon: TrendingUp,
      title: "Real-World Experience",
      description: "Internship at Digisnare Technologies with hands-on SEO, analytics & campaigns",
    },
    {
      icon: Target,
      title: "Data-Driven Approach",
      description: "Advanced proficiency in GA4, GSC, SEMrush, Screaming Frog & SPSS",
    },
    {
      icon: Sparkles,
      title: "AI-Powered Marketing",
      description: "Expertise in neuromarketing, consumer psychology & brand storytelling",
    },
  ];

  return (
    <section id="about" className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-20"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12 animate-slide-up">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4 gradient-text">
            About Me
          </h2>
          <div className="h-1 w-24 bg-gradient-primary mx-auto glow-primary"></div>
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Main Bio */}
          <div className="glass-panel p-8 rounded-2xl mb-8 animate-slide-up hover:scale-[1.02] transition-transform duration-300">
            <p className="text-foreground/90 leading-relaxed mb-4">
              Rakesh is an <span className="text-primary font-semibold">MBA Digital Marketing candidate</span> at 
              VTU CPGS Mysuru (2023–2025) with a B.Sc in Physics, Mathematics & Computer Science, developing strong 
              analytical and technical foundations.
            </p>
            <p className="text-foreground/90 leading-relaxed mb-4">
              His academic journey integrates <span className="text-accent font-semibold">data-driven thinking</span>, 
              consumer behaviour insights, and multi-channel digital marketing skills.
            </p>
            <p className="text-foreground/90 leading-relaxed mb-4">
              Internship at <span className="text-primary font-semibold">Digisnare Technologies LLP</span> included 
              real execution in SEO, analytics, content optimization, paid campaigns, and email automation.
            </p>
            <p className="text-foreground/90 leading-relaxed">
              <span className="text-accent font-semibold">Major project:</span> "A Data-Driven SEO & Content Strategy 
              for Enhancing Brand Visibility and Organic Growth for Kalaburagi Rotti." Demonstrated advanced proficiency 
              in GA4, GSC, SEMrush, Screaming Frog, SPSS, and regional-language SEO, with projected 30–40% organic uplift.
            </p>
          </div>

          {/* Highlights Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="glass-panel p-6 rounded-xl hover:glow-primary transition-all duration-300 group animate-slide-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-gradient-primary glow-primary group-hover:scale-110 transition-transform">
                      <Icon className="h-6 w-6 text-foreground" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold mb-2 text-foreground">
                        {item.title}
                      </h3>
                      <p className="text-sm text-foreground/80 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interests */}
          <div className="glass-panel p-6 rounded-xl mt-8 animate-slide-up">
            <h3 className="font-display text-xl font-semibold mb-4 text-foreground flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-accent" />
              Interests & Focus Areas
            </h3>
            <p className="text-sm text-foreground/80 leading-relaxed">
              SEO • Analytics • Paid Ads • Content Strategy • AI Marketing • Social Media • Email Automation • E-Commerce Optimization • Neuromarketing • Performance Marketing
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
