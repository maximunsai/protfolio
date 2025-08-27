import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PaperPlaneTilt, GithubLogo, LinkedinLogo, EnvelopeSimple } from 'phosphor-react';
import { useToast } from '@/hooks/use-toast';

gsap.registerPlugin(ScrollTrigger);

const ContactSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const socialRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Set initial states
    gsap.set([titleRef.current, formRef.current, socialRef.current], {
      opacity: 0,
      y: 60,
      filter: 'blur(10px)'
    });

    gsap.set('.form-input', {
      opacity: 0,
      x: -50
    });

    gsap.set('.social-icon', {
      opacity: 0,
      scale: 0,
      rotation: 180
    });

    // Create timeline with ScrollTrigger
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 70%',
        end: 'bottom 30%',
        toggleActions: 'play none none reverse'
      }
    });

    tl.to(titleRef.current, {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      duration: 1.2,
      ease: 'power2.out'
    })
    .to(formRef.current, {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      duration: 1,
      ease: 'power2.out'
    }, '-=0.8')
    .to('.form-input', {
      opacity: 1,
      x: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: 'power2.out'
    }, '-=0.6')
    .to(socialRef.current, {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      duration: 1,
      ease: 'power2.out'
    }, '-=0.8')
    .to('.social-icon', {
      opacity: 1,
      scale: 1,
      rotation: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: 'back.out(1.7)'
    }, '-=0.5');

    // Floating particles animation
    gsap.to('.contact-particle', {
      y: -20,
      duration: 4,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut',
      stagger: 0.8
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Animate submit button
    const submitBtn = e.currentTarget.querySelector('.submit-btn');
    gsap.to(submitBtn, {
      scale: 1.1,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      ease: 'power2.out'
    });

    toast({
      title: "Message Sent!",
      description: "Thank you for reaching out. I'll get back to you soon.",
    });

    setFormData({ name: '', email: '', message: '' });
    setIsSubmitting(false);
  };

  const socialLinks = [
    {
      icon: GithubLogo,
      label: 'GitHub',
      href: 'https://github.com',
      color: 'hover:text-foreground'
    },
    {
      icon: LinkedinLogo,
      label: 'LinkedIn',
      href: 'https://linkedin.com',
      color: 'hover:text-blue-400'
    },
    {
      icon: EnvelopeSimple,
      label: 'Email',
      href: 'mailto:saireddy4080@gmail.com',
      color: 'hover:text-green-400'
    }
  ];

  return (
    <section 
      id="contact"
      ref={sectionRef}
      className="min-h-screen flex items-center py-20 relative overflow-hidden"
    >
      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="contact-particle absolute top-1/4 left-1/6 w-4 h-4 bg-primary/20 rounded-full blur-sm" />
        <div className="contact-particle absolute top-2/3 right-1/4 w-6 h-6 bg-accent/15 rounded-full blur-md" />
        <div className="contact-particle absolute bottom-1/4 left-1/3 w-3 h-3 bg-secondary/25 rounded-full blur-sm" />
        <div className="contact-particle absolute top-1/2 right-1/6 w-5 h-5 bg-primary/15 rounded-full blur-md" />
      </div>

      <div className="max-w-4xl mx-auto px-6 w-full">
        <h2 
          ref={titleRef}
          className="text-4xl md:text-5xl font-bold text-center mb-16"
        >
          Let's{' '}
          <span className="text-gradient">
            Connect
          </span>
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Contact Form */}
          <form 
            ref={formRef}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            <div className="form-input">
              <label htmlFor="name" className="block text-sm font-medium mb-2 text-foreground/90">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 glass-card bg-glass-bg border-glass-border text-foreground placeholder-foreground/50 focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth"
                placeholder="Your full name"
              />
            </div>

            <div className="form-input">
              <label htmlFor="email" className="block text-sm font-medium mb-2 text-foreground/90">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 glass-card bg-glass-bg border-glass-border text-foreground placeholder-foreground/50 focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth"
                placeholder="your.email@example.com"
              />
            </div>

            <div className="form-input">
              <label htmlFor="message" className="block text-sm font-medium mb-2 text-foreground/90">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                rows={6}
                className="w-full px-4 py-3 glass-card bg-glass-bg border-glass-border text-foreground placeholder-foreground/50 focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth resize-none"
                placeholder="Tell me about your project or just say hello!"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="submit-btn group w-full px-6 py-4 bg-gradient-primary text-primary-foreground rounded-lg font-semibold transition-smooth hover:shadow-glow-strong hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <PaperPlaneTilt size={20} />
                    Send Message
                  </>
                )}
              </span>
              <div className="absolute inset-0 bg-gradient-glow opacity-0 group-hover:opacity-50 transition-all duration-300" />
            </button>
          </form>

          {/* Contact Info & Social */}
          <div ref={socialRef} className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold mb-4 text-gradient">
                Get In Touch
              </h3>
              <p className="text-lg text-foreground/70 leading-relaxed mb-6">
                I'm always excited to work on new projects and collaborate with 
                amazing people. Whether you have a project in mind or just want 
                to chat about technology, feel free to reach out!
              </p>
              <p className="text-foreground/60">
                I typically respond within 24 hours.
              </p>
            </div>

            {/* Social Links */}
            <div>
              <h4 className="text-lg font-medium mb-4 text-foreground/90">
                Connect With Me
              </h4>
              <div className="flex gap-6">
                {socialLinks.map((social, index) => {
                  const IconComponent = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`social-icon w-12 h-12 glass-card flex items-center justify-center text-foreground/70 transition-smooth ${social.color} hover:shadow-glow hover:scale-110`}
                      aria-label={social.label}
                    >
                      <IconComponent size={24} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;