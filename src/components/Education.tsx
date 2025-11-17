import { GraduationCap, BookOpen, Award } from "lucide-react";

const Education = () => {
  const mbaCoursework = [
    "SEO & SEM",
    "Digital Project Management",
    "Social Media Marketing",
    "Web & Digital Analytics",
    "Website Planning",
    "Integrated Marketing Communication",
    "AI & Neuromarketing",
    "Content Marketing",
    "Marketing Research",
    "Optimization Techniques",
  ];

  return (
    <section id="education" className="relative py-20 overflow-hidden bg-gradient-to-b from-transparent to-muted/20">
      <div className="absolute inset-0 cyber-grid opacity-20"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12 animate-slide-up">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4 gradient-text">
            Education
          </h2>
          <div className="h-1 w-24 bg-gradient-primary mx-auto glow-primary"></div>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {/* MBA */}
          <div className="glass-panel p-8 rounded-2xl animate-slide-up hover:glow-primary transition-all duration-300">
            <div className="flex items-start gap-4 mb-6">
              <div className="p-4 rounded-xl bg-gradient-primary glow-primary">
                <GraduationCap className="h-8 w-8 text-foreground" />
              </div>
              <div className="flex-1">
                <h3 className="font-display text-2xl font-bold text-foreground mb-2">
                  MBA – Digital Marketing
                </h3>
                <p className="text-lg text-primary font-semibold mb-1">
                  VTU Centre for Post Graduate Studies, Mysuru
                </p>
                <p className="text-sm text-muted-foreground mb-2">2023 – 2025</p>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 border border-accent/30">
                  <Award className="h-4 w-4 text-accent" />
                  <span className="text-sm font-semibold text-foreground">Aggregate (Till Sem 3): 73.9%</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-accent" />
                Relevant Coursework
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {mbaCoursework.map((course, index) => (
                  <span
                    key={course}
                    className="text-sm px-3 py-2 rounded-lg bg-muted/50 text-foreground/90 hover:bg-primary/20 hover:text-primary transition-colors animate-slide-in"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* BSc */}
          <div className="glass-panel p-8 rounded-2xl animate-slide-up hover:glow-accent transition-all duration-300">
            <div className="flex items-start gap-4">
              <div className="p-4 rounded-xl bg-gradient-accent glow-accent">
                <GraduationCap className="h-8 w-8 text-foreground" />
              </div>
              <div className="flex-1">
                <h3 className="font-display text-2xl font-bold text-foreground mb-2">
                  B.Sc – Physics, Mathematics, Computer Science
                </h3>
                <p className="text-lg text-accent font-semibold mb-1">
                  Bengaluru North University
                </p>
                <p className="text-sm text-muted-foreground mb-2">2020 – 2023</p>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 border border-accent/30">
                  <Award className="h-4 w-4 text-accent" />
                  <span className="text-sm font-semibold text-foreground">CGPA: 8.01/10 (Distinction)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Earlier Education */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="glass-panel p-6 rounded-xl animate-slide-in hover:scale-105 transition-transform">
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                PUC (Science)
              </h3>
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-primary" />
                <span className="text-lg font-bold text-primary">78.17%</span>
              </div>
            </div>

            <div className="glass-panel p-6 rounded-xl animate-slide-in hover:scale-105 transition-transform" style={{ animationDelay: '0.1s' }}>
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                SSLC (10th)
              </h3>
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-accent" />
                <span className="text-lg font-bold text-accent">93.44% (A+)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
