import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="relative bg-surface/50 backdrop-blur-xl border-t border-border/20">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/5 to-transparent" />
      
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        {/* Main Footer Content */}
        <div className="flex justify-center mb-8 sm:mb-12">
          {/* Logo & Description */}
          <div className="text-center max-w-2xl">
            <div className="flex items-center justify-center space-x-2 sm:space-x-3 mb-4 sm:mb-6">
              <img 
                src="/2a84493b-227c-4221-8015-44bbe82ff939.png" 
                alt="AnvilX" 
                className="h-6 sm:h-8 w-auto"
              />
              <span className="text-xl sm:text-2xl font-audiowide font-normal text-text-primary tracking-wide">AnvilX</span>
            </div>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed px-4">
              The ultimate blockchain development platform. Build, deploy, and manage your applications with enterprise-grade tools and unmatched developer experience.
            </p>
          </div>
        </div>
        
        {/* Bottom Section */}
        <div className="pt-6 sm:pt-8 border-t border-border/20">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="text-text-muted text-xs sm:text-sm order-2 md:order-1">
              © {new Date().getFullYear()} AnvilX. All rights reserved.
            </div>
            
            {/* Legal Links */}
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs sm:text-sm order-1 md:order-2">
              <Link to="/privacy-policy" className="text-text-muted hover:text-text-primary transition-colors">Privacy Policy</Link>
              <Link to="/terms-of-service" className="text-text-muted hover:text-text-primary transition-colors">Terms of Service</Link>
              <Link to="/cookie-policy" className="text-text-muted hover:text-text-primary transition-colors">Cookie Policy</Link>
            </div>
            
            {/* X Logo and Built By */}
            <div className="flex items-center space-x-2 sm:space-x-3 order-3">
              <a href="https://x.com/Siddh_eth" target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-brand-primary transition-colors">
                <svg className="w-4 sm:w-5 h-4 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <span className="text-text-muted text-xs sm:text-sm">Built By Siddharth</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;