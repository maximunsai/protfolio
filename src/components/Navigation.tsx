import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { List, X } from 'phosphor-react';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initial navigation animation
    gsap.fromTo(navRef.current, 
      { 
        y: -100, 
        opacity: 0 
      },
      { 
        y: 0, 
        opacity: 1, 
        duration: 1, 
        delay: 3.5, 
        ease: 'power2.out' 
      }
    );
  }, []);

  useEffect(() => {
    if (isOpen && mobileMenuRef.current) {
      gsap.fromTo(mobileMenuRef.current,
        {
          opacity: 0,
          x: '100%'
        },
        {
          opacity: 1,
          x: '0%',
          duration: 0.5,
          ease: 'power2.out'
        }
      );
    }
  }, [isOpen]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  const navItems = [
    { label: 'Home', id: 'hero' },
    { label: 'About', id: 'about' },
    { label: 'Projects', id: 'projects' },
    { label: 'Contact', id: 'contact' }
  ];

  return (
    <>
      <nav 
        ref={navRef}
        className="fixed top-0 left-0 right-0 z-40 px-6 py-4"
      >
        <div className="max-w-7xl mx-auto">
          <div className="glass-card px-6 py-3 flex items-center justify-between">
            {/* Logo */}
            <div 
              ref={logoRef}
              className="text-2xl font-bold text-gradient cursor-pointer"
              onClick={() => scrollToSection('hero')}
            >
              FORGE
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-foreground/80 hover:text-foreground transition-smooth hover:neon-glow"
                >
                  {item.label}
                </button>
              ))}
              <button 
                onClick={() => scrollToSection('contact')}
                className="px-6 py-2 bg-gradient-primary text-primary-foreground rounded-lg font-medium transition-smooth hover:shadow-glow hover:scale-105"
              >
                Hire Me
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 text-foreground/80 hover:text-foreground transition-smooth"
            >
              <List size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div 
          ref={mobileMenuRef}
          className="fixed inset-0 z-50 md:hidden"
        >
          <div className="glass-card h-full p-6 flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between mb-12">
              <div className="text-2xl font-bold text-gradient">
                FORGE
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 text-foreground/80 hover:text-foreground transition-smooth"
              >
                <X size={24} />
              </button>
            </div>

            {/* Menu Items */}
            <div className="flex flex-col space-y-8">
              {navItems.map((item, index) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-left text-2xl font-light text-foreground/80 hover:text-foreground transition-smooth"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {item.label}
                </button>
              ))}
              <button 
                onClick={() => scrollToSection('contact')}
                className="self-start px-8 py-3 bg-gradient-primary text-primary-foreground rounded-lg font-medium transition-smooth hover:shadow-glow hover:scale-105 mt-8"
              >
                Hire Me
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navigation;