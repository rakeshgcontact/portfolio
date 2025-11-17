import { ArrowDown, Download, Briefcase, MessageCircle, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeroProps {
  onDocumentView: (type: string) => void;
}

const Hero = ({ onDocumentView }: HeroProps) => {
  const handleWhatsAppClick = () => {
    window.open('https://api.whatsapp.com/send/?phone=918618216832&text=Hello+Rakesh%0AI+visited+your+portfolio+and+would+like+to+know+if+you+are+open+to+job+or+internship+opportunities+in+digital+marketing.&type=phone_number&app_absent=0', '_blank');
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 cyber-grid opacity-30"></div>
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20"></div>
      
      {/* Floating Holographic Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-secondary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20 text-center">
        <div className="animate-slide-up">
          <p className="text-lg md:text-xl text-accent/90 mb-2 font-medium">Hi, I'm</p>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold mb-4 gradient-text">
            Rakesh G
          </h1>
          <div className="h-1 w-32 bg-gradient-primary mx-auto mb-6 glow-primary"></div>
          
          <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold mb-6 text-foreground/90">
            MBA - Digital Marketing
          </h2>
          
          <p className="text-base md:text-lg text-foreground/90 mb-6 max-w-3xl mx-auto leading-relaxed font-medium">
            I build data-driven digital marketing strategies that connect brands with people and transform clicks into meaningful growth.
          </p>

          <p className="text-sm md:text-base text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            I'm a results-focused Digital Marketing professional skilled in SEO, content strategy, social media marketing, paid advertising, analytics, and automation. I craft integrated marketing campaigns that boost visibility, drive engagement, and deliver measurable ROI. From optimizing websites with Google Analytics 4, SEMrush, and Ahrefs, to creating impactful campaigns through Meta Ads, HubSpot, and Mailchimp, I blend creative storytelling with data intelligence to make brands stand out and grow stronger online.
          </p>

          <p className="text-sm md:text-base text-accent/80 mb-8 max-w-2xl mx-auto italic">
            I believe effective marketing isn't about noise - it's about relevance, strategy, and measurable impact.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6">
            <Button
              size="lg"
              className="gradient-primary glow-primary hover:scale-105 transition-transform duration-300 text-base font-semibold group"
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <Briefcase className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
              View My Work
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => onDocumentView("resume")}
              className="glass-panel border-primary/50 hover:border-primary hover:bg-primary/10 transition-all duration-300 text-base font-semibold group"
            >
              <Download className="mr-2 h-5 w-5 group-hover:translate-y-1 transition-transform" />
              Download Resume
            </Button>
            <Button
              size="lg"
              onClick={handleWhatsAppClick}
              className="bg-[#25D366] hover:bg-[#20BA5A] text-white hover:scale-105 transition-transform duration-300 text-base font-semibold group"
            >
              <MessageCircle className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
              Chat on WhatsApp
            </Button>
          </div>

          {/* Scroll to Explore CTA */}
          <div className="mt-12 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <button
              onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
              className="group flex flex-col items-center gap-2 mx-auto hover:scale-105 transition-transform cursor-pointer"
            >
              <span className="text-sm text-muted-foreground group-hover:text-accent transition-colors">
                Scroll to explore my journey
              </span>
              <ChevronDown className="h-5 w-5 text-accent animate-bounce" />
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <ArrowDown className="h-6 w-6 text-accent animate-glow-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
