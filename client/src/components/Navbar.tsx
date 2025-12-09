import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/skills', label: 'Skills' },
  { href: '/experience', label: 'Experience' },
  { href: '/projects', label: 'Projects' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-background/80 backdrop-blur-lg border-b border-neon-pink/20' 
          : 'bg-transparent'
      }`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link 
            href="/"
            className="font-mono text-lg md:text-xl font-bold text-neon-cyan neon-glow-cyan"
            data-testid="link-logo"
          >
            &lt;PK /&gt;
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                className={`relative px-4 py-2 font-mono text-sm uppercase tracking-wider transition-colors group ${
                  location === link.href
                    ? 'text-neon-lime'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
                data-testid={`link-nav-${link.label.toLowerCase()}`}
              >
                {link.label}
                <span 
                  className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-neon-lime transition-all duration-300 ${
                    location === link.href ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </Link>
            ))}
          </div>

          {/* Profile avatar (desktop) */}
          <div className="hidden md:flex items-center ml-4">
            <Link href="/about" className="flex items-center gap-3">
              <img
                src="/profile.jpg"
                alt="Pankaj Kumar"
                onError={(e) => {
                  // hide image if it fails to load (user may not have added it yet)
                  (e.currentTarget as HTMLImageElement).style.display = 'none';
                }}
                className="w-10 h-10 rounded-full object-cover ring-2 ring-neon-cyan"
                data-testid="img-profile"
              />
              <span className="hidden lg:inline font-mono text-sm text-foreground">Pankaj</span>
            </Link>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            data-testid="button-mobile-menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>
      </div>

      <div 
        className={`fixed inset-0 top-16 md:hidden bg-background/95 backdrop-blur-xl transition-all duration-300 ${
          isOpen 
            ? 'opacity-100 pointer-events-auto' 
            : 'opacity-0 pointer-events-none'
        }`}
        style={{
          background: isOpen 
            ? 'linear-gradient(180deg, hsl(var(--background)) 0%, hsl(var(--background) / 0.95) 50%, hsl(var(--neon-pink) / 0.05) 100%)'
            : undefined
        }}
      >
        <div className="flex flex-col items-center justify-center h-full gap-6 pb-20">
          {navLinks.map((link, index) => (
            <Link 
              key={link.href} 
              href={link.href}
              className={`font-mono text-2xl uppercase tracking-widest transition-all duration-300 ${
                location === link.href
                  ? 'text-neon-lime neon-glow-lime'
                  : 'text-muted-foreground hover:text-neon-cyan'
              }`}
              style={{
                animationDelay: `${index * 50}ms`,
              }}
              data-testid={`link-mobile-nav-${link.label.toLowerCase()}`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
