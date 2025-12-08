import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';

export default function TransitionLayer() {
  const [location] = useLocation();
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [direction, setDirection] = useState<'in' | 'out'>('in');

  useEffect(() => {
    setDirection('out');
    setIsTransitioning(true);

    const timer1 = setTimeout(() => {
      setDirection('in');
    }, 300);

    const timer2 = setTimeout(() => {
      setIsTransitioning(false);
    }, 600);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [location]);

  if (!isTransitioning) return null;

  return (
    <div 
      className="fixed inset-0 z-[100] pointer-events-none"
      aria-hidden="true"
    >
      <div
        className={`absolute inset-0 transition-transform duration-300 ease-in-out ${
          direction === 'out' 
            ? 'translate-x-0' 
            : 'translate-x-full'
        }`}
        style={{
          background: 'linear-gradient(135deg, hsl(var(--neon-pink) / 0.9), hsl(var(--neon-cyan) / 0.9))',
          transformOrigin: direction === 'out' ? 'left' : 'right',
        }}
      />
      
      <div
        className={`absolute inset-0 transition-transform duration-300 ease-in-out delay-75 ${
          direction === 'out' 
            ? 'translate-x-0' 
            : 'translate-x-full'
        }`}
        style={{
          background: 'hsl(var(--background))',
          transformOrigin: direction === 'out' ? 'left' : 'right',
        }}
      />
    </div>
  );
}
