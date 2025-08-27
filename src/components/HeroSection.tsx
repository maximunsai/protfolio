import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const HeroSection = () => {
  const heroRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const splineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 4 }); // Start after preloader

    // Set initial states
    gsap.set([headlineRef.current, subtitleRef.current, ctaRef.current], {
      opacity: 0,
      y: 50,
      filter: 'blur(10px)'
    });

    gsap.set(splineRef.current, {
      opacity: 0,
      x: 100,
      filter: 'blur(5px)'
    });

    // Animate elements in sequence
    tl.to(headlineRef.current, {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      duration: 1.2,
      ease: 'power2.out'
    })
    .to(subtitleRef.current, {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      duration: 1,
      ease: 'power2.out'
    }, '-=0.8')
    .to(ctaRef.current, {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      duration: 1,
      ease: 'back.out(1.7)'
    }, '-=0.6')
    .to(splineRef.current, {
      opacity: 1,
      x: 0,
      filter: 'blur(0px)',
      duration: 1.5,
      ease: 'power2.out'
    }, '-=1');

    // Floating orbs animation
    gsap.to('.hero-orb', {
      y: -20,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut',
      stagger: 0.5
    });

    return () => {
      tl.kill();
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Spline 3D */}
      <div 
        ref={splineRef}
        className="absolute inset-0 z-0"
      >
        <iframe 
          src='https://my.spline.design/chips-kRkCIKkfIpulYvqt8qiASTmj/' 
          frameBorder='0' 
          width='100%' 
          height='100%'
          className="scale-110"
        />
      </div>

      {/* Floating Orbs */}
      <div className="absolute inset-0 pointer-events-none z-10">
        <div className="hero-orb absolute top-1/4 left-1/4 w-8 h-8 bg-primary/30 rounded-full blur-sm animate-pulse-glow" />
        <div className="hero-orb absolute top-1/2 right-1/4 w-12 h-12 bg-accent/20 rounded-full blur-md animate-pulse-glow" />
        <div className="hero-orb absolute bottom-1/3 left-1/2 w-6 h-6 bg-secondary/40 rounded-full blur-sm animate-pulse-glow" />
        <div className="hero-orb absolute top-3/4 left-1/6 w-10 h-10 bg-primary/25 rounded-full blur-md animate-pulse-glow" />
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-4xl mx-auto px-6 text-center">
        <h1 
          ref={headlineRef}
          className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
        >
          Hi, I'm{' '}
          <span className="text-gradient neon-glow">
            Sai Kiran
          </span>
          <br />
          <span className="text-2xl md:text-4xl lg:text-5xl font-light text-foreground/80">
            Web Developer
          </span>
        </h1>

        <p 
          ref={subtitleRef}
          className="text-lg md:text-xl text-foreground/70 mb-8 max-w-2xl mx-auto leading-relaxed"
        >
          Crafting digital experiences that inspire and engage through innovative design 
          and cutting-edge technology.
        </p>

        <button 
          ref={ctaRef}
          onClick={() => scrollToSection('contact')}
          className="group px-8 py-4 bg-gradient-primary text-primary-foreground rounded-lg font-semibold text-lg transition-smooth hover:shadow-glow-strong hover:scale-105 relative overflow-hidden"
        >
          <span className="relative z-10">Hire Me</span>
          <div className="absolute inset-0 bg-gradient-glow opacity-0 group-hover:opacity-50 transition-all duration-300" />
        </button>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="w-6 h-10 border-2 border-foreground/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-foreground/50 rounded-full mt-2 animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;