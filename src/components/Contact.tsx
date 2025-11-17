import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Initialize EmailJS
      emailjs.init("SqURn0imyteHZU0Fe");

      // Send email using EmailJS
      await emailjs.send(
        "service_bxn0kb5",
        "template_rcvzdca",
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          to_name: "Rakesh G",
        }
      );

      setIsSuccess(true);
      toast({
        title: "Message Sent Successfully!",
        description: "Thank you for reaching out. I'll get back to you within 24 hours!",
      });

      // Reset form after 3 seconds
      setTimeout(() => {
        setFormData({ name: "", email: "", message: "" });
        setIsSuccess(false);
      }, 3000);
    } catch (error) {
      console.error("EmailJS error:", error);
      toast({
        title: "Failed to Send",
        description: "There was an error sending your message. Please try again or contact me directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: Phone,
      label: "Phone",
      value: "+91 8618216832",
      href: "tel:+918618216832",
    },
    {
      icon: Mail,
      label: "Email",
      value: "rakeshgcontact@gmail.com",
      href: "mailto:rakeshgcontact@gmail.com",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Chikkaballapur, Karnataka, India",
      href: null,
    },
  ];

  return (
    <section id="contact" className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-20"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12 animate-slide-up">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4 gradient-text">
            Get In Touch
          </h2>
          <div className="h-1 w-24 bg-gradient-primary mx-auto glow-primary"></div>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Let's discuss how I can help grow your digital presence
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-8">
          {/* Contact Info */}
          <div className="space-y-6 animate-slide-in">
            <div className="glass-panel p-8 rounded-2xl">
              <h3 className="font-display text-2xl font-bold text-foreground mb-6">
                Contact Information
              </h3>
              <div className="space-y-6">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon;
                  const content = (
                    <div className="flex items-start gap-4 p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                      <div className="p-3 rounded-lg bg-gradient-primary glow-primary">
                        <Icon className="h-5 w-5 text-foreground" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">{info.label}</p>
                        <p className="text-foreground font-medium">{info.value}</p>
                      </div>
                    </div>
                  );

                  return info.href ? (
                    <a
                      key={info.label}
                      href={info.href}
                      className="block animate-slide-in"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      {content}
                    </a>
                  ) : (
                    <div
                      key={info.label}
                      className="animate-slide-in"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      {content}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="glass-panel p-8 rounded-2xl">
              <h3 className="font-display text-xl font-bold text-foreground mb-4">
                Quick Facts
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-2 text-foreground/80">
                  <span className="text-accent">▹</span>
                  <span>Available for freelance projects</span>
                </li>
                <li className="flex items-start gap-2 text-foreground/80">
                  <span className="text-accent">▹</span>
                  <span>Open to full-time opportunities</span>
                </li>
                <li className="flex items-start gap-2 text-foreground/80">
                  <span className="text-accent">▹</span>
                  <span>Response time: Within 24 hours</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Form */}
          <div className="glass-panel p-8 rounded-2xl animate-slide-in" style={{ animationDelay: '0.2s' }}>
            {isSuccess ? (
              <div className="flex flex-col items-center justify-center py-12 space-y-4 animate-fade-in">
                <div className="w-20 h-20 rounded-full bg-gradient-primary glow-primary flex items-center justify-center">
                  <CheckCircle2 className="h-10 w-10 text-foreground" />
                </div>
                <h3 className="font-display text-2xl font-bold gradient-text text-center">
                  Thank You!
                </h3>
                <p className="text-foreground/80 text-center max-w-md">
                  Your message has been sent successfully. I'll respond within 24 hours!
                </p>
              </div>
            ) : (
              <>
                <h3 className="font-display text-2xl font-bold text-foreground mb-6">
                  Send a Message
                </h3>
                <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Input
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="glass-panel border-primary/30 focus:border-primary focus:glow-primary transition-all"
                />
              </div>
              <div>
                <Input
                  type="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="glass-panel border-primary/30 focus:border-primary focus:glow-primary transition-all"
                />
              </div>
              <div>
                <Textarea
                  placeholder="Your Message"
                  rows={6}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="glass-panel border-primary/30 focus:border-primary focus:glow-primary transition-all resize-none"
                />
              </div>
                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full gradient-primary glow-primary hover:scale-105 transition-transform duration-300 font-semibold group disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send className="mr-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
