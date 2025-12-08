import { useEffect, useState, useRef } from 'react';
import type { Skill } from '@shared/schema';

interface SkillChartProps {
  skill: Skill;
  index: number;
}

export default function SkillChart({ skill, index }: SkillChartProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [animatedLevel, setAnimatedLevel] = useState(0);
  const chartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (chartRef.current) {
      observer.observe(chartRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const delay = index * 100;
    const timer = setTimeout(() => {
      const duration = 1000;
      const startTime = Date.now();
      
      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        
        setAnimatedLevel(Math.round(skill.level * eased));
        
        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };
      
      requestAnimationFrame(animate);
    }, delay);

    return () => clearTimeout(timer);
  }, [isVisible, skill.level, index]);

  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (animatedLevel / 100) * circumference;

  const getCategoryColor = () => {
    switch (skill.category) {
      case 'frontend':
        return 'from-neon-cyan to-neon-pink';
      case 'backend':
        return 'from-neon-pink to-neon-lime';
      case 'tools':
        return 'from-neon-lime to-neon-cyan';
      default:
        return 'from-neon-cyan to-neon-pink';
    }
  };

  return (
    <div
      ref={chartRef}
      className="relative flex flex-col items-center p-4 group"
      data-testid={`skill-chart-${skill.name.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="relative w-28 h-28 md:w-32 md:h-32">
        <svg
          className="w-full h-full -rotate-90"
          viewBox="0 0 100 100"
        >
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="hsl(var(--muted))"
            strokeWidth="6"
            className="opacity-30"
          />
          
          <defs>
            <linearGradient id={`gradient-${skill.name}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--neon-cyan))" />
              <stop offset="100%" stopColor="hsl(var(--neon-pink))" />
            </linearGradient>
          </defs>
          
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke={`url(#gradient-${skill.name})`}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-1000 ease-out"
            style={{
              filter: 'drop-shadow(0 0 6px hsl(var(--neon-cyan) / 0.5))',
            }}
          />
        </svg>

        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-sans text-2xl md:text-3xl font-bold text-foreground">
            {animatedLevel}
            <span className="text-sm text-muted-foreground">%</span>
          </span>
        </div>
      </div>

      <div className="mt-4 text-center">
        <h3 className="font-mono text-sm md:text-base font-semibold text-neon-lime">
          {skill.name}
        </h3>
        <span className="text-xs text-muted-foreground capitalize">
          {skill.category}
        </span>
      </div>

      <div 
        className={`absolute inset-0 rounded-lg bg-gradient-to-br ${getCategoryColor()} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
      />
    </div>
  );
}
