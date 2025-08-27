import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface PreloaderProps {
  onComplete: () => void;
}

const Preloader = ({ onComplete }: PreloaderProps) => {
  const preloaderRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const percentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline();
    
    // Initial setup
    gsap.set([logoRef.current, percentRef.current], {
      opacity: 0,
      y: 30,
      filter: 'blur(10px)'
    });
    
    gsap.set(progressBarRef.current, {
      width: '0%'
    });

    // Animation sequence
    tl.to([logoRef.current, percentRef.current], {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      duration: 1,
      stagger: 0.2,
      ease: 'power2.out'
    })
    .to(progressBarRef.current, {
      width: '100%',
      duration: 2.5,
      ease: 'power2.out',
      onUpdate: function() {
        const progress = Math.round(this.progress() * 100);
        if (percentRef.current) {
          percentRef.current.textContent = `${progress}%`;
        }
      }
    })
    .to([logoRef.current, percentRef.current], {
      opacity: 0,
      y: -30,
      filter: 'blur(10px)',
      duration: 0.6,
      delay: 0.3
    })
    .to(preloaderRef.current, {
      opacity: 0,
      scale: 0.9,
      duration: 0.8,
      ease: 'power2.inOut',
      onComplete: () => {
        onComplete();
      }
    });

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div 
      ref={preloaderRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-background"
    >
      <div className="flex flex-col items-center space-y-8">
        {/* Animated Logo */}
        <div 
          ref={logoRef}
          className="text-6xl font-bold text-gradient neon-glow"
        >
          <span className="block text-center">FORGE</span>
        </div>
        
        {/* Progress Bar Container */}
        <div className="w-80 h-1 bg-muted rounded-full overflow-hidden">
          <div 
            ref={progressBarRef}
            className="h-full bg-gradient-primary neon-glow transition-all duration-100"
          />
        </div>
        
        {/* Percentage */}
        <div 
          ref={percentRef}
          className="text-2xl font-light text-foreground/80"
        >
          0%
        </div>
        
        {/* Floating Orbs */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-primary rounded-full opacity-60 animate-float" />
          <div className="absolute top-3/4 right-1/4 w-6 h-6 bg-accent rounded-full opacity-40 animate-float-delayed" />
          <div className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-secondary rounded-full opacity-50 animate-float" />
        </div>
      </div>
    </div>
  );
};

export default Preloader;