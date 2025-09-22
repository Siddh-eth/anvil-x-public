import { Card } from "@/components/ui/card";

const FeaturesSection = () => {
  const features = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      title: "Live Anvil Monitoring",
      description: "Real-time visualization of your local Foundry Anvil chain with instant transaction tracking and network metrics."
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      ),
      title: "Smart Contract Explorer",
      description: "Deep dive into contract calls, state changes, and execution traces with our advanced debugging interface."
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: "Developer Optimized",
      description: "Built specifically for Foundry workflows with zero-config setup and seamless integration with your local development."
    }
  ];

  return (
    <section className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-surface-muted/20 to-background" />
      
      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-12 sm:mb-16 md:mb-20">
          <div className="inline-flex items-center px-3 sm:px-4 py-2 rounded-full bg-brand-primary/10 border border-brand-primary/20 mb-6 sm:mb-8">
            <span className="text-xs sm:text-sm font-medium text-brand-primary">Features</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary mb-6 sm:mb-8 leading-tight px-4">
            Everything You Need
            <span className="block bg-gradient-to-r from-brand-primary to-text-secondary bg-clip-text text-transparent">
              to Build Better
            </span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed px-4">
            A comprehensive suite of tools designed specifically for Foundry developers
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="group relative animate-fade-in" 
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Background glow effect */}
              <div className="absolute -inset-3 bg-gradient-to-r from-brand-primary/15 via-brand-primary/5 to-brand-primary/15 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-700" />
              
              <Card className="relative h-full p-6 sm:p-8 border-0 bg-surface/70 backdrop-blur-xl shadow-soft hover:shadow-elevated transition-all duration-500 group hover:-translate-y-2 rounded-xl border border-border/30">
                {/* Icon container */}
                <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br from-brand-primary/25 to-brand-primary/10 mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 text-brand-primary">
                  {feature.icon}
                </div>
                
                <h3 className="text-lg sm:text-xl font-bold text-text-primary mb-3 group-hover:text-brand-primary transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                  {feature.description}
                </p>
                
                {/* Hover indicator */}
                <div className="absolute top-6 right-6 w-1.5 h-1.5 rounded-full bg-brand-primary/50 opacity-0 group-hover:opacity-100 transition-all duration-300" />
                
                {/* Bottom accent line */}
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-brand-primary/30 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;