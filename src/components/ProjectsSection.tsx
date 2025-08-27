import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, GithubLogo } from 'phosphor-react';
import project1 from '../assets/project-1.jpg';
import project2 from '../assets/project-2.jpg';
import project3 from '../assets/project-3.jpg';
import project4 from '../assets/project-4.jpg';
import project5 from '../assets/project-5.jpg';
import project6 from '../assets/project-6.jpg';

gsap.registerPlugin(ScrollTrigger);

const ProjectsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const projects = [
    {
      id: 1,
      title: 'Web Animation Tools',
      description: 'Advanced animation toolkit with GSAP integration and real-time preview capabilities.',
      image: project1,
      tech: ['React', 'GSAP', 'TypeScript'],
      github: '#',
      live: '#'
    },
    {
      id: 2,
      title: '3D Portfolio Platform',
      description: 'Interactive 3D portfolio showcasing modern web technologies and immersive experiences.',
      image: project2,
      tech: ['Three.js', 'React', 'Spline'],
      github: '#',
      live: '#'
    },
    {
      id: 3,
      title: 'Developer Email Service',
      description: 'Professional email service designed specifically for developers with API integration.',
      image: project3,
      tech: ['Node.js', 'React', 'API'],
      github: '#',
      live: '#'
    },
    {
      id: 4,
      title: 'Gaming Interface Hub',
      description: 'Modern gaming platform interface with character management and real-time updates.',
      image: project4,
      tech: ['React', 'WebGL', 'Socket.io'],
      github: '#',
      live: '#'
    },
    {
      id: 5,
      title: 'User Management System',
      description: 'Secure authentication platform with advanced user management and role-based access.',
      image: project5,
      tech: ['React', 'Auth0', 'PostgreSQL'],
      github: '#',
      live: '#'
    },
    {
      id: 6,
      title: '3D Design Studio',
      description: 'Professional 3D design tool with collaborative features and cloud rendering.',
      image: project6,
      tech: ['WebGL', 'React', 'Cloud'],
      github: '#',
      live: '#'
    }
  ];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Set initial states
    gsap.set(titleRef.current, {
      opacity: 0,
      y: 50,
      filter: 'blur(10px)'
    });

    gsap.set('.project-card', {
      opacity: 0,
      y: 100,
      scale: 0.8
    });

    // Title animation
    gsap.to(titleRef.current, {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      duration: 1.2,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
        toggleActions: 'play none none reverse'
      }
    });

    // Cards stagger animation
    gsap.to('.project-card', {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.8,
      stagger: 0.15,
      ease: 'back.out(1.7)',
      scrollTrigger: {
        trigger: section,
        start: 'top 60%',
        toggleActions: 'play none none reverse'
      }
    });

    // Horizontal scroll for desktop
    const cards = gsap.utils.toArray('.project-card') as HTMLElement[];
    const scrollContainer = scrollContainerRef.current;
    
    if (scrollContainer && window.innerWidth >= 768) {
      const totalWidth = cards.length * 400; // card width + gap
      
      gsap.to(cards, {
        xPercent: -100 * (cards.length - 1),
        ease: 'none',
        scrollTrigger: {
          trigger: scrollContainer,
          pin: true,
          scrub: 1,
          snap: 1 / (cards.length - 1),
          end: () => `+=${totalWidth}`
        }
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section 
      id="projects"
      ref={sectionRef}
      className="min-h-screen py-20"
    >
      <div className="max-w-7xl mx-auto px-6">
        <h2 
          ref={titleRef}
          className="text-4xl md:text-5xl font-bold text-center mb-16"
        >
          Featured{' '}
          <span className="text-gradient">
            Projects
          </span>
        </h2>

        {/* Desktop Horizontal Scroll */}
        <div 
          ref={scrollContainerRef}
          className="hidden md:block overflow-hidden"
        >
          <div className="flex gap-8" style={{ width: `${projects.length * 400}px` }}>
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>

        {/* Mobile Vertical Stack */}
        <div className="md:hidden space-y-8">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

interface ProjectCardProps {
  project: {
    id: number;
    title: string;
    description: string;
    image: string;
    tech: string[];
    github: string;
    live: string;
  };
}

const ProjectCard = ({ project }: ProjectCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const handleMouseEnter = () => {
      gsap.to(card, {
        scale: 1.05,
        y: -10,
        duration: 0.3,
        ease: 'power2.out'
      });
      
      gsap.to(card.querySelector('.project-glow'), {
        opacity: 1,
        scale: 1.1,
        duration: 0.3
      });
    };

    const handleMouseLeave = () => {
      gsap.to(card, {
        scale: 1,
        y: 0,
        duration: 0.3,
        ease: 'power2.out'
      });
      
      gsap.to(card.querySelector('.project-glow'), {
        opacity: 0,
        scale: 1,
        duration: 0.3
      });
    };

    card.addEventListener('mouseenter', handleMouseEnter);
    card.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      card.removeEventListener('mouseenter', handleMouseEnter);
      card.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div 
      ref={cardRef}
      className="project-card relative w-full md:w-80 h-96 glass-card overflow-hidden cursor-pointer group"
    >
      {/* Glow Effect */}
      <div className="project-glow absolute inset-0 bg-gradient-glow opacity-0 -z-10" />
      
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img 
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        <h3 className="text-xl font-semibold text-gradient">
          {project.title}
        </h3>
        
        <p className="text-sm text-foreground/70 leading-relaxed">
          {project.description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span 
              key={tech}
              className="px-3 py-1 text-xs bg-muted/50 text-foreground/80 rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-4 pt-2">
          <a 
            href={project.github}
            className="flex items-center gap-2 text-sm text-foreground/70 hover:text-foreground transition-smooth hover:neon-glow"
          >
            <GithubLogo size={16} />
            Code
          </a>
          <a 
            href={project.live}
            className="flex items-center gap-2 text-sm text-foreground/70 hover:text-foreground transition-smooth hover:neon-glow"
          >
            <ArrowUpRight size={16} />
            Live Demo
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProjectsSection;