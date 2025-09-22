import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, Monitor, CheckCircle, AlertTriangle } from "lucide-react";
import appleLogo from "@/assets/apple-logo.svg";
import windowsLogo from "@/assets/windows-logo.svg";

interface DownloadModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const DownloadModal = ({ open, onOpenChange }: DownloadModalProps) => {
  const [selectedOS, setSelectedOS] = useState<string | null>(null);
  const [showWindowsWarning, setShowWindowsWarning] = useState(false);

  const operatingSystems = [
    {
      id: "macos",
      name: "macOS",
      description: "For Mac computers with Intel or Apple Silicon",
      logo: appleLogo,
      version: "v1.0.0",
      size: "6.5 MB",
      recommended: true,
    },
    {
      id: "windows",
      name: "Windows",
      description: "For Windows 10 and Windows 11",
      logo: windowsLogo,
      version: "v1.0.0",
      size: "Coming Soon",
      recommended: false,
      comingSoon: true,
    },
  ];

  const handleDownload = (osId: string) => {
    if (osId === "windows") {
      setShowWindowsWarning(true);
      return;
    }
    
    setSelectedOS(osId);
    
    if (osId === "macos") {
      // Download the DMG file
      const link = document.createElement('a');
      link.href = '/releases/AnvilX Dashboard_1.0.0_universal.dmg';
      link.download = 'AnvilX Dashboard_1.0.0_universal.dmg';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
    
    // Close modal after a short delay
    setTimeout(() => {
      onOpenChange(false);
      setSelectedOS(null);
    }, 1000);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-sm bg-background border border-border rounded-xl shadow-xl p-0 overflow-hidden">
        {/* Header */}
        <div className="p-6 text-center border-b border-border">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10">
            <Download className="h-6 w-6 text-brand" />
          </div>
          <DialogTitle className="text-lg font-semibold text-foreground">
            Download AnvilX
          </DialogTitle>
        </div>
        
        {/* Download Options */}
        <div className="p-4 space-y-2">
          {operatingSystems.map((os) => (
            <div
              key={os.id}
              className={`group cursor-pointer rounded-lg border p-4 transition-all duration-200 ${
                selectedOS === os.id
                  ? "border-brand bg-brand/5"
                  : os.comingSoon
                  ? "border-orange-200 bg-orange-50/50 hover:border-orange-300"
                  : "border-border hover:border-brand/50 hover:bg-muted/50"
              }`}
              onClick={() => handleDownload(os.id)}
            >
              <div className="flex items-center gap-3">
                <div className={`flex h-8 w-8 items-center justify-center rounded-md p-1.5 ${
                  os.comingSoon ? "bg-orange-100" : "bg-muted"
                }`}>
                  <img 
                    src={os.logo as string} 
                    alt={`${os.name} logo`} 
                    className={`h-full w-full object-contain ${
                      os.comingSoon ? "opacity-60" : ""
                    }`}
                  />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className={`font-medium ${
                      os.comingSoon ? "text-orange-700" : "text-foreground"
                    }`}>{os.name}</h3>
                    {os.recommended && (
                      <Badge className="text-xs px-1.5 py-0.5 bg-brand/10 text-brand border-0">
                        Recommended
                      </Badge>
                    )}
                    {os.comingSoon && (
                      <Badge className="text-xs px-1.5 py-0.5 bg-orange-100 text-orange-700 border-0">
                        Coming Soon
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`text-xs ${
                      os.comingSoon ? "text-orange-600" : "text-muted-foreground"
                    }`}>{os.version}</span>
                    <span className={`text-xs ${
                      os.comingSoon ? "text-orange-600" : "text-muted-foreground"
                    }`}>•</span>
                    <span className={`text-xs ${
                      os.comingSoon ? "text-orange-600" : "text-muted-foreground"
                    }`}>{os.size}</span>
                  </div>
                </div>
                
                {selectedOS === os.id ? (
                  <CheckCircle className="h-5 w-5 text-brand" />
                ) : os.comingSoon ? (
                  <AlertTriangle className="h-4 w-4 text-orange-500" />
                ) : (
                  <Download className="h-4 w-4 text-muted-foreground group-hover:text-brand transition-colors" />
                )}
              </div>
            </div>
          ))}
        </div>
        
        {/* Windows Warning */}
        {showWindowsWarning && (
          <div className="p-4 bg-orange-50 border-t border-orange-200">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-orange-500 mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <h4 className="text-sm font-medium text-orange-800 mb-1">
                  Windows Version Coming Soon
                </h4>
                <p className="text-xs text-orange-700 mb-3">
                  We're working hard to bring AnvilX to Windows. Stay tuned for updates!
                </p>
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="text-xs h-7 px-3 border-orange-300 text-orange-700 hover:bg-orange-100"
                  onClick={() => setShowWindowsWarning(false)}
                >
                  Got it
                </Button>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default DownloadModal;