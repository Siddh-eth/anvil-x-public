import { useState } from "react";
import { Button } from "@/components/ui/button";
import DownloadModal from "@/components/DownloadModal";

const HeroSection = () => {
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-surface/20">
      {/* Premium Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.1),transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(34,197,94,0.08),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(168,85,247,0.08),transparent_50%)]" />
      </div>

      {/* Modern Animated Gradient Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-[1]">
        {/* Large Teal Orb */}
        <div className="absolute -top-32 -right-32 w-[28rem] h-[28rem] bg-gradient-to-br from-teal-400/40 via-teal-500/20 to-transparent rounded-full blur-[80px] animate-float" style={{ animationDelay: '0s' }} />
        
        
        {/* Small Blue Orb */}
        <div className="absolute top-1/4 right-1/5 w-56 h-56 bg-gradient-to-bl from-blue-400/35 via-blue-500/15 to-transparent rounded-full blur-[60px] animate-float" style={{ animationDelay: '1.5s' }} />
        
        {/* Tiny Pink Orb */}
        <div className="absolute top-3/4 left-1/4 w-40 h-40 bg-gradient-to-r from-pink-400/40 via-pink-500/20 to-transparent rounded-full blur-[48px] animate-float" style={{ animationDelay: '4.5s' }} />
        
        {/* Medium Blue-Violet Orb */}
        <div className="absolute top-1/2 left-1/6 w-64 h-64 bg-gradient-to-tr from-blue-500/30 via-violet-400/25 to-transparent rounded-full blur-[64px] animate-float" style={{ animationDelay: '2s' }} />
        
        {/* Extra Small Teal-Pink Orb */}
        <div className="absolute bottom-1/3 right-1/3 w-28 h-28 bg-gradient-to-bl from-teal-400/35 via-pink-400/20 to-transparent rounded-full blur-[44px] animate-float" style={{ animationDelay: '5s' }} />
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:4rem_4rem]" />

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-20 pt-20 sm:pt-32">
        {/* Badge */}
        <div className="flex justify-center mb-6 sm:mb-8">
          <div className="inline-flex items-center px-3 sm:px-4 py-2 rounded-full bg-brand-primary/10 border border-brand-primary/20 backdrop-blur-sm">
            <span className="text-xs sm:text-sm font-medium text-brand-primary">
              🚀 The Future of Blockchain Development
            </span>
          </div>
        </div>

        {/* Main Content */}
        <div className="text-center mb-12 sm:mb-16">
          {/* Headline */}
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-text-primary mb-4 leading-[0.9] tracking-tight px-2">
            <span className="bg-gradient-to-r from-text-primary via-brand-primary to-text-primary bg-clip-text text-transparent">
              Track Everything
            </span>
            <br />
            <span className="text-text-primary">In One Place</span>
          </h1>
          
          {/* Subtitle */}
          <p className="text-base sm:text-lg md:text-xl text-text-secondary max-w-3xl mx-auto mb-6 sm:mb-8 leading-relaxed font-light px-4">
            AnvilX gives developers a powerful, intuitive dashboard to explore, debug, and interact with their Foundry Anvil local blockchain
          </p>
          
          {/* CTA Section */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-8 sm:mb-12 px-4">
            <Button 
              variant="primary" 
              size="default" 
              className="px-4 sm:px-6 py-3 text-sm sm:text-base font-semibold shadow-xl hover:shadow-brand-primary/25 transition-all duration-300 hover:scale-105 w-full sm:w-auto"
              onClick={() => setDownloadModalOpen(true)}
            >
              Download Now
              <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            </Button>
            <Button 
              variant="outline" 
              size="default" 
              className="px-4 sm:px-6 py-3 text-sm sm:text-base font-semibold border-border/50 hover:border-brand-primary/50 backdrop-blur-sm w-full sm:w-auto"
            >
              Watch Demo
              <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h1m4 0h1" />
              </svg>
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mb-8 sm:mb-12 opacity-60 px-4">
            <div className="flex items-center gap-2 text-xs sm:text-sm text-text-secondary">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="hidden sm:inline">Trusted By ETH Developers</span>
              <span className="sm:hidden">ETH Trusted</span>
            </div>
            <div className="flex items-center gap-2 text-xs sm:text-sm text-text-secondary">
              <svg className="w-3 sm:w-4 h-3 sm:h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              Clean UI
            </div>
            <div className="flex items-center gap-2 text-xs sm:text-sm text-text-secondary">
              <svg className="w-3 sm:w-4 h-3 sm:h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Open source
            </div>
          </div>
        </div>

        {/* MacBook Dashboard Preview */}
        <div className="relative max-w-4xl mx-auto px-4">
          {/* Premium Glow Effect */}
          <div className="absolute -inset-2 sm:-inset-4 bg-gradient-to-r from-brand-primary/10 via-transparent to-accent/10 rounded-xl blur-xl opacity-30" />
          
          {/* MacBook Frame */}
          <div className="relative transform hover:scale-[1.02] transition-all duration-500 ease-out">
            {/* MacBook Body */}
            <div className="bg-gradient-to-b from-surface/80 to-border/60 rounded-lg p-2 sm:p-4 shadow-xl border border-border/20 backdrop-blur-sm">
              {/* MacBook Screen Bezel */}
              <div className="bg-background/95 rounded-md p-1 sm:p-2 shadow-inner border border-border/30">
                {/* MacBook Menu Bar */}
                <div className="flex items-center justify-between mb-1 px-1 sm:px-2 py-1">
                  <div className="flex items-center gap-1 sm:gap-1.5">
                    <div className="w-1.5 sm:w-2.5 h-1.5 sm:h-2.5 bg-red-500 rounded-full shadow-sm animate-pulse" style={{ animationDelay: '0s' }} />
                    <div className="w-1.5 sm:w-2.5 h-1.5 sm:h-2.5 bg-yellow-500 rounded-full shadow-sm animate-pulse" style={{ animationDelay: '0.5s' }} />
                    <div className="w-1.5 sm:w-2.5 h-1.5 sm:h-2.5 bg-green-500 rounded-full shadow-sm animate-pulse" style={{ animationDelay: '1s' }} />
                  </div>
                  <div className="text-xs text-text-secondary font-medium hidden sm:block">AnvilX</div>
                  <div className="w-4 sm:w-8"></div>
                </div>
                
                {/* Browser Interface */}
                <div className="bg-surface/60 rounded-sm p-1 sm:p-1.5 mb-1 sm:mb-1.5 border border-border/20">
                  <div className="flex items-center gap-1 sm:gap-1.5">
                    <div className="flex gap-0.5 sm:gap-1">
                      <div className="w-1 sm:w-1.5 h-1 sm:h-1.5 bg-red-400/60 rounded-full" />
                      <div className="w-1 sm:w-1.5 h-1 sm:h-1.5 bg-yellow-400/60 rounded-full" />
                      <div className="w-1 sm:w-1.5 h-1 sm:h-1.5 bg-green-400/60 rounded-full" />
                    </div>
                    <div className="flex-1 bg-background/40 rounded px-1 sm:px-2 py-0.5">
                      <span className="text-[10px] sm:text-xs text-text-secondary/70">localhost:8545</span>
                    </div>
                  </div>
                </div>
                
                {/* Dashboard Content */}
                <div className="relative rounded-sm overflow-hidden shadow-md group">
                  <img 
                    src="/c4ac7d94-73b6-49d1-9688-0d37870173bf.png"
                    alt="AnvilX Dashboard in MacBook"
                    className="w-full h-auto block transform group-hover:scale-[1.01] transition-transform duration-300"
                    style={{ aspectRatio: '16/10' }}
                  />
                </div>
              </div>
              
              {/* MacBook Base */}
              <div className="mt-2 h-1 bg-gradient-to-r from-transparent via-surface/40 to-transparent rounded-full" />
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background via-background/80 to-transparent pointer-events-none" />
      
      {/* Download Modal */}
      <DownloadModal 
        open={downloadModalOpen} 
        onOpenChange={setDownloadModalOpen} 
      />
    </section>
  );
};

export default HeroSection;