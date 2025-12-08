import { useEffect, useState, useRef } from 'react';
import { Badge } from '@/components/ui/badge';
import type { Experience } from '@shared/schema';

interface TimelineProps {
  experiences: Experience[];
}

interface TimelineItemProps {
  experience: Experience;
  index: number;
  isLast: boolean;
}

function TimelineItem({ experience, index, isLast }: TimelineItemProps) {
  const [isVisible, setIsVisible] = useState(false);
  const itemRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (itemRef.current) {
      observer.observe(itemRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const isEven = index % 2 === 0;

  return (
    <div
      ref={itemRef}
      className={`relative flex items-start gap-6 md:gap-12 ${
        isEven ? 'md:flex-row' : 'md:flex-row-reverse'
      }`}
      data-testid={`timeline-item-${experience.id}`}
    >
      <div className="hidden md:block flex-1" />

      <div className="relative flex flex-col items-center">
        <div 
          className={`relative z-10 w-4 h-4 rounded-full bg-neon-cyan transition-all duration-500 ${
            isVisible ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
          }`}
          style={{
            boxShadow: '0 0 10px hsl(var(--neon-cyan) / 0.5), 0 0 20px hsl(var(--neon-cyan) / 0.3)',
          }}
        >
          <div className="absolute inset-0 rounded-full bg-neon-cyan animate-ping opacity-30" />
        </div>
        
        {!isLast && (
          <div 
            className="w-0.5 flex-1 min-h-[200px] bg-gradient-to-b from-neon-cyan to-neon-pink"
            style={{
              opacity: isVisible ? 1 : 0,
              transition: 'opacity 0.5s ease-out 0.3s',
            }}
          />
        )}
      </div>

      <div 
        className={`flex-1 pb-12 transition-all duration-700 ${
          isVisible 
            ? 'opacity-100 translate-x-0' 
            : `opacity-0 ${isEven ? '-translate-x-8' : 'translate-x-8'}`
        }`}
        style={{ transitionDelay: `${index * 100 + 200}ms` }}
      >
        <div className="bg-card border border-border rounded-lg p-6 relative">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-neon-pink rounded-l-lg" />
          
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="font-mono text-xs text-neon-lime">
              {experience.startDate} - {experience.endDate}
            </span>
            <span className="text-muted-foreground text-xs">|</span>
            <span className="text-muted-foreground text-xs">
              {experience.location}
            </span>
          </div>

          <h3 className="font-mono text-lg font-semibold text-neon-cyan mb-1">
            {experience.role}
          </h3>
          <p className="text-foreground font-medium mb-4">
            {experience.company}
          </p>

          <ul className="space-y-2 mb-4">
            {experience.description.map((item, i) => (
              <li 
                key={i} 
                className="text-muted-foreground text-sm flex items-start gap-2"
              >
                <span className="text-neon-pink mt-1.5 text-xs">+</span>
                {item}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2">
            {experience.technologies.map((tech) => (
              <Badge 
                key={tech} 
                variant="secondary" 
                className="font-mono text-xs"
              >
                {tech}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Timeline({ experiences }: TimelineProps) {
  return (
    <div className="relative">
      {experiences.map((experience, index) => (
        <TimelineItem
          key={experience.id}
          experience={experience}
          index={index}
          isLast={index === experiences.length - 1}
        />
      ))}
    </div>
  );
}
