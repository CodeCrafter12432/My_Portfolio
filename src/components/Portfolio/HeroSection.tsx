import { useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

const HeroSection = () => {
  const [displayText, setDisplayText] = useState('');
  const fullText = 'Passionate about building innovative and scalable web solutions.';

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      setDisplayText(fullText.slice(0, index));
      index++;
      if (index > fullText.length) {
        clearInterval(timer);
      }
    }, 50);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-card to-background"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.1)_0%,transparent_70%)]"></div>
      
      {/* Subtle Floating Elements */}
      <div className="absolute top-20 left-20 w-2 h-2 bg-primary/50 rounded-full animate-pulse"></div>
      <div className="absolute top-40 right-32 w-1.5 h-1.5 bg-accent/50 rounded-full animate-pulse delay-1000"></div>
      <div className="absolute bottom-32 left-1/4 w-2 h-2 bg-primary/50 rounded-full animate-pulse delay-500"></div>
      <div className="absolute top-60 right-1/4 w-1 h-1 bg-accent/50 rounded-full animate-pulse delay-300"></div>
      
      {/* Main Content */}
      <div className="relative z-10 text-center px-8 max-w-4xl mx-auto">
        <div className="animate-fade-in">
          <h1 className="text-6xl md:text-8xl font-bold mb-6">
            <span className="text-gradient">Satham</span>{' '}
            <span className="text-foreground">Lahari</span>
          </h1>
          
          <div className="mb-8">
            <p className="text-xl md:text-2xl text-muted-foreground mb-4">
              Full-Stack Web Developer
            </p>
            <p className="text-lg md:text-xl text-muted-foreground min-h-[1.5rem]">
              {displayText}
              <span className="animate-pulse">|</span>
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-glow bg-gradient-to-r from-primary to-accent text-primary-foreground px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(0,255,255,0.5)]"
            >
              View My Work
            </button>
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="border border-primary text-primary px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:bg-primary hover:text-primary-foreground hover:scale-105"
            >
              Get In Touch
            </button>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-6 h-6 text-primary" />
      </div>
    </section>
  );
};

export default HeroSection;