import { useState, useEffect } from "react";
import { ChevronUp, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const ScrollButtons = () => {
  const [showButtons, setShowButtons] = useState(false);
  const [isAtBottom, setIsAtBottom] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 300;
      setShowButtons(scrolled);

      const bottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 100;
      setIsAtBottom(bottom);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToBottom = () => {
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: "smooth",
    });
  };

  if (!showButtons) return null;

  return (
    <div className="fixed bottom-8 right-8 z-40 flex flex-col gap-2">
      {!isAtBottom && (
        <Button
          onClick={scrollToBottom}
          size="icon"
          className="w-12 h-12 rounded-full gradient-primary glow-primary hover:scale-110 transition-transform shadow-lg"
          aria-label="Scroll to bottom"
        >
          <ChevronDown className="h-6 w-6" />
        </Button>
      )}
      <Button
        onClick={scrollToTop}
        size="icon"
        className="w-12 h-12 rounded-full gradient-primary glow-primary hover:scale-110 transition-transform shadow-lg"
        aria-label="Scroll to top"
      >
        <ChevronUp className="h-6 w-6" />
      </Button>
    </div>
  );
};

export default ScrollButtons;
