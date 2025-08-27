import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GithubLogo, LinkedinLogo, EnvelopeSimple, Heart } from 'phosphor-react';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    // Set initial states
    gsap.set(contentRef.current, {
      opacity: 0,
      y: 60,
      filter: 'blur(10px)'
    });

    gsap.set('.footer-particle', {
      opacity: 0,
      scale: 0
    });

    // Animation timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: footer,
        start: 'top 90%',
        toggleActions: 'play none none reverse'
      }
    });

    tl.to(contentRef.current, {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      duration: 1.2,
      ease: 'power2.out'
    })
    .to('.footer-particle', {
      opacity: 1,
      scale: 1,
      duration: 0.8,
      stagger: 0.2,
      ease: 'back.out(1.7)'
    }, '-=0.6');

    // Floating particles animation
    gsap.to('.footer-particle', {
      y: -15,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut',
      stagger: 0.5
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navItems = [
    { label: 'Home', id: 'hero' },
    { label: 'About', id: 'about' },
    { label: 'Projects', id: 'projects' },
    { label: 'Contact', id: 'contact' }
  ];

  const socialLinks = [
    {
      icon: GithubLogo,
      href: 'https://github.com',
      label: 'GitHub'
    },
    {
      icon: LinkedinLogo,
      href: 'https://linkedin.com',
      label: 'LinkedIn'
    },
    {
      icon: EnvelopeSimple,
      href: 'mailto:contact@example.com',
      label: 'Email'
    }
  ];

  return (
    <footer 
      ref={footerRef}
      className="relative py-16 border-t border-glass-border overflow-hidden"
    >
      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="footer-particle absolute top-1/4 left-1/6 w-3 h-3 bg-primary/30 rounded-full" />
        <div className="footer-particle absolute top-1/2 right-1/4 w-4 h-4 bg-accent/20 rounded-full" />
        <div className="footer-particle absolute bottom-1/3 left-1/3 w-2 h-2 bg-secondary/40 rounded-full" />
        <div className="footer-particle absolute top-3/4 right-1/6 w-5 h-5 bg-primary/15 rounded-full" />
        <div className="footer-particle absolute bottom-1/4 left-2/3 w-3 h-3 bg-accent/25 rounded-full" />
      </div>

      <div 
        ref={contentRef}
        className="max-w-7xl mx-auto px-6 relative z-10"
      >
        <div className="grid md:grid-cols-3 gap-8 items-start">
          {/* Logo & Description */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-gradient">
              FORGE
            </h3>
            <p className="text-foreground/70 leading-relaxed">
              Crafting digital experiences that inspire and engage through 
              innovative design and cutting-edge technology.
            </p>
          </div>

          {/* Navigation */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-foreground/90">
              Quick Links
            </h4>
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-left text-foreground/70 hover:text-foreground transition-smooth hover:neon-glow"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Social Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-foreground/90">
              Connect
            </h4>
            <div className="flex gap-4">
              {socialLinks.map((social) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 glass-card flex items-center justify-center text-foreground/70 hover:text-foreground transition-smooth hover:shadow-glow hover:scale-110"
                    aria-label={social.label}
                  >
                    <IconComponent size={20} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-glass-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-foreground/60 text-sm">
            © 2024 Sai Kiran. All rights reserved.
          </p>
          <p className="text-foreground/60 text-sm flex items-center gap-1">
            Made with <Heart size={16} className="text-red-400" /> using React & GSAP
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;