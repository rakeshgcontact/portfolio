import { X, Download, FileText, Award, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";

interface DocumentViewerProps {
  type: string | null;
  onClose: () => void;
}

const DocumentViewer = ({ type, onClose }: DocumentViewerProps) => {
  if (!type) return null;

  const documents = {
    resume: {
      title: "Resume",
      icon: FileText,
      description: "Professional Resume - Rakesh G",
      downloadUrl: "#",
    },
    certificates: {
      title: "Certifications",
      icon: Award,
      description: "Professional Certifications & Courses",
      downloadUrl: "#",
    },
    "internship-certificate": {
      title: "Internship Certificate",
      icon: Briefcase,
      description: "Internship Certificate from Digisnare Technologies LLP",
      downloadUrl: "#",
    },
    "project-certificate": {
      title: "Project Certificate",
      icon: Award,
      description: "Major Project Certificate from College",
      downloadUrl: "#",
    },
    "major-project-report": {
      title: "Major Project Report",
      icon: FileText,
      description: "Data-Driven SEO & Content Strategy for Kalaburagi Rotti",
      downloadUrl: "#",
    },
    "internship-report": {
      title: "Internship Report",
      icon: Briefcase,
      description: "Internship Experience Report from Digisnare Technologies",
      downloadUrl: "#",
    },
  };

  const doc = documents[type as keyof typeof documents];
  if (!doc) return null;

  const Icon = doc.icon;

  const handleDownload = () => {
    // Implement actual download logic
    console.log(`Downloading ${type}`);
    // window.open(doc.downloadUrl, '_blank');
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-6xl h-[90vh] mx-4 glass-panel rounded-2xl border border-primary/30 glow-primary overflow-hidden animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border/50 bg-card/50">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-gradient-primary glow-primary">
              <Icon className="h-6 w-6 text-foreground" />
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold gradient-text">
                {doc.title}
              </h2>
              <p className="text-sm text-muted-foreground">{doc.description}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              onClick={handleDownload}
              variant="outline"
              size="sm"
              className="border-primary/30 hover:border-primary hover:bg-primary/10"
            >
              <Download className="h-4 w-4 mr-2" />
              Download
            </Button>
            <Button
              onClick={onClose}
              variant="ghost"
              size="icon"
              className="hover:bg-muted/30"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Content Area */}
        <div className="p-6 h-[calc(100%-88px)] overflow-auto">
          <div className="flex items-center justify-center h-full">
            <div className="text-center space-y-4">
              <div className="w-24 h-24 mx-auto rounded-full bg-gradient-primary glow-primary flex items-center justify-center">
                <Icon className="h-12 w-12 text-foreground" />
              </div>
              <h3 className="font-display text-xl font-bold text-foreground">
                Document Preview
              </h3>
              <p className="text-muted-foreground max-w-md">
                Upload your {doc.title.toLowerCase()} as a PDF to the project's public folder,
                then update the documentUrl to display it here. You can use an iframe
                or PDF viewer library.
              </p>
              <Button
                onClick={handleDownload}
                className="gradient-primary glow-primary hover:scale-105 transition-transform"
              >
                <Download className="h-4 w-4 mr-2" />
                Download {doc.title}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DocumentViewer;
