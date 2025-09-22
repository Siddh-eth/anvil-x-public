import { Button } from "@/components/ui/button";
import { Github, ExternalLink } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 relative overflow-hidden">
      {/* Enhanced Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/10 via-brand-secondary/5 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--brand-primary)_0%,_transparent_50%)] opacity-5" />
      
      <div className="max-w-7xl mx-auto relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="text-left">
            {/* Enhanced Headline */}
            <div className="mb-6 sm:mb-8">
              <span className="inline-block px-3 sm:px-4 py-2 bg-brand-primary/10 border border-brand-primary/20 rounded-full text-xs sm:text-sm font-medium text-brand-primary mb-4 sm:mb-6 backdrop-blur-sm">
                Enterprise Ready
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-text-primary mb-4 sm:mb-6 leading-tight">
                Accelerate Your Development Workflow
              </h2>
            </div>
            
            <p className="text-base sm:text-lg md:text-xl text-text-secondary mb-8 sm:mb-10 leading-relaxed">
              Trusted by leading development teams worldwide. Experience the power of streamlined blockchain development with enterprise-grade tools and support.
            </p>
            
            {/* Enhanced CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 mb-8 sm:mb-10">
              <Button variant="secondary" size="lg" className="px-6 sm:px-8 py-4 sm:py-5 text-base sm:text-lg font-medium border-2 hover:bg-surface-elevated transition-all duration-300">
                Explore Documentation
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="px-6 sm:px-8 py-4 sm:py-5 text-base sm:text-lg font-medium border-2 hover:bg-gray-50 transition-all duration-300 group"
                onClick={() => window.open('https://github.com/SiddharthFX/anvilx-dashboard', '_blank')}
              >
                <Github className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform duration-300" />
                View on GitHub
                <ExternalLink className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
            </div>
            
            {/* Enhanced Features List */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
              <div className="flex items-center space-x-2 sm:space-x-3 text-text-muted">
                <svg className="w-4 sm:w-5 h-4 sm:h-5 text-brand-primary flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span className="font-medium text-sm sm:text-base">Free Forever</span>
              </div>
              <button 
                className="flex items-center space-x-2 sm:space-x-3 text-text-muted hover:text-brand-primary transition-colors duration-200 group"
                onClick={() => window.open('https://github.com/SiddharthFX/anvilx-dashboard', '_blank')}
              >
                <svg className="w-4 sm:w-5 h-4 sm:h-5 text-brand-primary flex-shrink-0 group-hover:scale-110 transition-transform duration-200" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span className="font-medium text-sm sm:text-base group-hover:underline">Open Source</span>
                <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
              </button>
              <div className="flex items-center space-x-2 sm:space-x-3 text-text-muted">
                <svg className="w-4 sm:w-5 h-4 sm:h-5 text-brand-primary flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span className="font-medium text-sm sm:text-base">Enterprise Grade</span>
              </div>
            </div>
          </div>
          
          {/* Right Image */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative w-full max-w-lg lg:max-w-xl xl:max-w-2xl">
              <div className="absolute -inset-4 bg-gradient-to-r from-brand-primary/20 via-brand-primary/10 to-brand-primary/20 rounded-2xl blur-2xl opacity-30" />
              <img 
                src="/21508241-fd0f-4e50-b296-e73c6ef01534.png" 
                alt="Blockchain development workflow illustration with Ethereum, code terminal, anvil and dashboard"
                className="relative w-full h-auto object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;