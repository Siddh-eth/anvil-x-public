import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import DownloadModal from "@/components/DownloadModal";
import appleLogo from "/25449f27-afd0-47af-80d9-45f6575b4937.png";
import windowsLogo from "/ceade40d-a590-4ebb-9ee6-4255471b2fbb.png";

const Header = () => {
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);

  return (
    <header className="fixed top-3 md:top-6 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-6xl px-3 md:px-6">
      <div className="bg-background/60 backdrop-blur-2xl border border-border/30 rounded-xl md:rounded-2xl px-3 md:px-6 py-3 md:py-4 flex items-center justify-between shadow-[0_8px_32px_rgba(0,0,0,0.1)] backdrop-saturate-150">
        {/* Logo */}
        <div className="flex items-center space-x-2 md:space-x-3">
          <img 
            src="/2a84493b-227c-4221-8015-44bbe82ff939.png" 
            alt="AnvilX" 
            className="h-8 md:h-10 w-auto"
          />
          <span className="text-lg md:text-xl font-audiowide font-normal text-text-primary tracking-wide">AnvilX</span>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <Link 
            to="/documentation" 
            className="text-text-secondary hover:text-text-primary transition-colors duration-200 font-medium"
          >
            Documentation
          </Link>
        </nav>

        {/* CTA Button */}
        <Button 
          variant="primary" 
          size="sm" 
          className="shadow-soft text-sm md:text-base px-3 md:px-4"
          onClick={() => setDownloadModalOpen(true)}
        >
          <span className="hidden sm:inline">Download Now</span>
          <span className="sm:hidden">Download</span>
          <div className="ml-1 md:ml-2 flex space-x-1">
            <img src={appleLogo} alt="macOS" className="h-3 md:h-4 w-3 md:w-4 object-contain" />
            <img src={windowsLogo} alt="Windows" className="h-3 md:h-4 w-3 md:w-4 object-contain" />
          </div>
        </Button>
        
        {/* Download Modal */}
        <DownloadModal 
          open={downloadModalOpen} 
          onOpenChange={setDownloadModalOpen} 
        />
      </div>
    </header>
  );
};

export default Header;