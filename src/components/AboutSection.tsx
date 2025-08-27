import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  FileHtml, 
  FileCss, 
  FileJs, 
  Lightning, 
  Palette, 
  Database 
} from 'phosphor-react';
import profileImage from '../assets/profile.png';

gsap.registerPlugin(ScrollTrigger);

const AboutSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Set initial states
    gsap.set([imageRef.current, contentRef.current], {
      opacity: 0,
      y: 60,
      filter: 'blur(10px)'
    });

    gsap.set('.skill-icon', {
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

    tl.to(imageRef.current, {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      duration: 1.2,
      ease: 'power2.out'
    })
    .to(contentRef.current, {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      duration: 1,
      ease: 'power2.out'
    }, '-=0.8')
    .to('.skill-icon', {
      opacity: 1,
      scale: 1,
      rotation: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: 'back.out(1.7)'
    }, '-=0.5');

    // Image hover animation
    const image = imageRef.current;
    if (image) {
      image.addEventListener('mouseenter', () => {
        gsap.to(image, {
          scale: 1.05,
          rotate: 2,
          duration: 0.3,
          ease: 'power2.out'
        });
      });

      image.addEventListener('mouseleave', () => {
        gsap.to(image, {
          scale: 1,
          rotate: 0,
          duration: 0.3,
          ease: 'power2.out'
        });
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const skills = [
    { icon: FileHtml, name: 'HTML5', color: 'text-orange-400' },
    { icon: FileCss, name: 'CSS3', color: 'text-blue-400' },
    { icon: FileJs, name: 'JavaScript', color: 'text-yellow-400' },
    { icon: Lightning, name: 'React', color: 'text-cyan-400' },
    { icon: Palette, name: 'GSAP', color: 'text-green-400' },
    { icon: Database, name: 'Node.js', color: 'text-emerald-400' }
  ];

  return (
    <section 
      id="about"
      ref={sectionRef}
      className="min-h-screen flex items-center py-20"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Profile Image */}
          <div 
            ref={imageRef}
            className="relative flex justify-center md:justify-end"
          >
            <div className="relative w-80 h-80 rounded-full overflow-hidden glass-card neon-glow group cursor-pointer">
              <img 
                src={profileImage}
                alt="Sai Kiran - Web Developer"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-glow opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
            </div>
            
            {/* Floating elements around image */}
            <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary/30 rounded-full animate-float" />
            <div className="absolute -bottom-6 -left-6 w-12 h-12 bg-accent/20 rounded-full animate-float-delayed" />
            <div className="absolute top-1/2 -left-8 w-6 h-6 bg-secondary/40 rounded-full animate-float" />
          </div>

          {/* Content */}
          <div ref={contentRef}>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              About{' '}
              <span className="text-gradient">
                Me
              </span>
            </h2>
            
            <p className="text-lg text-foreground/70 mb-8 leading-relaxed">
              I'm a passionate web developer with expertise in modern technologies 
              and a keen eye for design. I specialize in creating immersive digital 
              experiences that combine stunning visuals with seamless functionality.
            </p>

            <p className="text-lg text-foreground/70 mb-12 leading-relaxed">
              My approach focuses on clean code, innovative solutions, and 
              user-centered design principles to deliver exceptional results 
              that exceed expectations.
            </p>

            {/* Skills Grid */}
            <div ref={skillsRef}>
              <h3 className="text-xl font-semibold mb-6 text-foreground/90">
                Technologies I Work With
              </h3>
              <div className="grid grid-cols-3 gap-6">
                {skills.map((skill, index) => {
                  const IconComponent = skill.icon;
                  return (
                    <div 
                      key={skill.name}
                      className="skill-icon flex flex-col items-center group cursor-pointer"
                    >
                      <div className="w-16 h-16 glass-card flex items-center justify-center mb-3 transition-smooth group-hover:shadow-glow group-hover:scale-110">
                        <IconComponent 
                          size={32} 
                          className={`${skill.color} transition-smooth group-hover:scale-125`}
                        />
                      </div>
                      <span className="text-sm text-foreground/70 font-medium">
                        {skill.name}
                      </span>
                    </div>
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

export default AboutSection;