import { useState } from "react";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Education from "@/components/Education";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import GridBackground from "@/components/GridBackground";
import Navigation from "@/components/Navigation";
import ScrollButtons from "@/components/ScrollButtons";
import DocumentViewer from "@/components/DocumentViewer";

const Index = () => {
  const [documentType, setDocumentType] = useState<string | null>(null);

  const handleDocumentView = (type: string) => {
    setDocumentType(type);
  };

  return (
    <div className="min-h-screen relative">
      <GridBackground />
      <Navigation onDocumentView={handleDocumentView} />
      <div className="relative z-10">
        <Hero onDocumentView={handleDocumentView} />
        <About />
        <Education />
        <Skills />
        <Projects onDocumentView={handleDocumentView} />
        <Certifications onDocumentView={handleDocumentView} />
        <Contact />
        <Footer />
      </div>
      <ScrollButtons />
      <DocumentViewer type={documentType} onClose={() => setDocumentType(null)} />
    </div>
  );
};

export default Index;
