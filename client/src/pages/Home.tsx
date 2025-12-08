import { lazy, Suspense } from 'react';
import { Link } from 'wouter';
import { ArrowDown, Github, Linkedin, Twitter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { aboutData, socialLinks } from '@/lib/data';

const Hero3D = lazy(() => import('@/components/Hero3D'));

export default function Home() {
  return (
    <div className="relative">
      <section 
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        aria-label="Hero section"
      >
        <Suspense fallback={
          <div className="absolute inset-0 bg-gradient-radial from-neon-pink/5 via-transparent to-transparent" />
        }>
          <Hero3D />
        </Suspense>

        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at center, transparent 0%, hsl(var(--background)) 70%)',
          }}
        />

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <div 
            className="mb-6 inline-block"
            style={{ animation: 'fade-up 0.8s ease-out forwards' }}
          >
            <span className="font-mono text-sm md:text-base text-neon-lime tracking-widest uppercase">
              Full Stack Developer
            </span>
          </div>

          <h1 
            className="font-mono text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-neon-cyan neon-glow-cyan"
            style={{ 
              animation: 'fade-up 0.8s ease-out forwards',
              animationDelay: '0.1s',
              opacity: 0,
            }}
            data-testid="text-hero-name"
          >
            {aboutData.name}
          </h1>

          <p 
            className="text-lg md:text-xl lg:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto"
            style={{ 
              animation: 'fade-up 0.8s ease-out forwards',
              animationDelay: '0.2s',
              opacity: 0,
            }}
            data-testid="text-hero-tagline"
          >
            {aboutData.tagline}
          </p>

          <div 
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
            style={{ 
              animation: 'fade-up 0.8s ease-out forwards',
              animationDelay: '0.3s',
              opacity: 0,
            }}
          >
            <Button 
              size="lg" 
              className="font-mono uppercase tracking-wider group"
              data-testid="button-view-work"
              asChild
            >
              <Link href="/projects">
                View My Work
                <ArrowDown className="ml-2 w-4 h-4 group-hover:translate-y-1 transition-transform" />
              </Link>
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="font-mono uppercase tracking-wider border-neon-pink/50 hover:border-neon-pink"
              data-testid="button-get-in-touch"
              asChild
            >
              <Link href="/contact">
                Get In Touch
              </Link>
            </Button>
          </div>

          <div 
            className="flex items-center justify-center gap-6"
            style={{ 
              animation: 'fade-up 0.8s ease-out forwards',
              animationDelay: '0.4s',
              opacity: 0,
            }}
          >
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-neon-cyan transition-colors"
              aria-label="GitHub Profile"
              data-testid="link-hero-github"
            >
              <Github className="w-6 h-6" />
            </a>
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-neon-cyan transition-colors"
              aria-label="LinkedIn Profile"
              data-testid="link-hero-linkedin"
            >
              <Linkedin className="w-6 h-6" />
            </a>
            <a
              href={socialLinks.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-neon-cyan transition-colors"
              aria-label="Twitter Profile"
              data-testid="link-hero-twitter"
            >
              <Twitter className="w-6 h-6" />
            </a>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ArrowDown className="w-6 h-6 text-muted-foreground" />
        </div>
      </section>

      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="font-mono text-sm text-neon-lime tracking-widest uppercase">
            What I Do
          </span>
          <h2 className="font-mono text-3xl md:text-4xl font-bold mt-4 text-neon-cyan neon-glow-cyan">
            Building Digital Excellence
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: 'Frontend Development',
              description: 'Creating responsive, accessible, and performant user interfaces with React, TypeScript, and modern CSS.',
              icon: '{ }',
            },
            {
              title: 'Backend Engineering',
              description: 'Building scalable APIs and services with Node.js, PostgreSQL, and cloud infrastructure.',
              icon: '< />',
            },
            {
              title: '3D & Creative',
              description: 'Crafting immersive experiences with Three.js, WebGL, and creative animations.',
              icon: '[ ]',
            },
          ].map((service, index) => (
            <div
              key={service.title}
              className="group relative bg-card border border-border rounded-lg p-8 transition-all duration-300 hover:border-neon-pink/50"
              style={{
                animation: 'fade-up 0.6s ease-out forwards',
                animationDelay: `${0.5 + index * 0.1}s`,
                opacity: 0,
              }}
              data-testid={`card-service-${index}`}
            >
              <div className="font-mono text-4xl text-neon-cyan mb-6 group-hover:neon-glow-cyan transition-all">
                {service.icon}
              </div>
              <h3 className="font-mono text-lg font-semibold mb-4 text-foreground">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm">
                {service.description}
              </p>
              
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-neon-pink to-neon-cyan opacity-0 group-hover:opacity-100 transition-opacity rounded-b-lg" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
