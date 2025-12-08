import { MapPin, Briefcase, GraduationCap } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { aboutData, education } from '@/lib/data';

export default function About() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="font-mono text-sm text-neon-lime tracking-widest uppercase">
            Get to Know Me
          </span>
          <h1 className="font-mono text-4xl md:text-5xl font-bold mt-4 text-neon-cyan neon-glow-cyan">
            About Me
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <div 
            className="space-y-6"
            style={{
              animation: 'fade-up 0.6s ease-out forwards',
            }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-neon-pink to-neon-cyan flex items-center justify-center">
                <span className="font-mono text-2xl font-bold text-white">
                  {aboutData.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <div>
                <h2 className="font-mono text-2xl font-bold text-foreground" data-testid="text-about-name">
                  {aboutData.name}
                </h2>
                <p className="text-neon-lime font-mono text-sm" data-testid="text-about-title">
                  {aboutData.title}
                </p>
              </div>
            </div>

            {aboutData.bio.map((paragraph, index) => (
              <p 
                key={index} 
                className="text-muted-foreground leading-relaxed"
                data-testid={`text-bio-${index}`}
              >
                {paragraph}
              </p>
            ))}

            <div className="flex flex-wrap gap-4 pt-4">
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="w-4 h-4 text-neon-cyan" />
                <span className="text-sm">{aboutData.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-neon-lime" />
                <Badge variant="outline" className="border-neon-lime/50 text-neon-lime">
                  {aboutData.availability}
                </Badge>
              </div>
            </div>
          </div>

          <div 
            className="relative"
            style={{
              animation: 'fade-up 0.6s ease-out forwards',
              animationDelay: '0.2s',
              opacity: 0,
            }}
          >
            <div className="aspect-square max-w-md mx-auto relative">
              <div className="absolute inset-0 bg-gradient-to-br from-neon-pink/20 to-neon-cyan/20 rounded-lg" />
              <div className="absolute inset-4 bg-card border border-border rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <div className="font-mono text-6xl text-neon-cyan mb-4 neon-glow-cyan">
                    5+
                  </div>
                  <p className="text-muted-foreground">Years of Experience</p>
                </div>
              </div>
              
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-neon-pink/10 rounded-full blur-xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-neon-cyan/10 rounded-full blur-xl" />
            </div>
          </div>
        </div>

        <div className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <GraduationCap className="w-6 h-6 text-neon-cyan" />
            <h2 className="font-mono text-2xl font-bold text-foreground">
              Education
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {education.map((edu, index) => (
              <Card
                key={edu.id}
                className="p-6 bg-card border-border"
                style={{
                  animation: 'fade-up 0.6s ease-out forwards',
                  animationDelay: `${0.3 + index * 0.1}s`,
                  opacity: 0,
                }}
                data-testid={`card-education-${edu.id}`}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-neon-cyan/10 flex items-center justify-center shrink-0">
                    <GraduationCap className="w-6 h-6 text-neon-cyan" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-mono text-lg font-semibold text-neon-cyan">
                      {edu.degree}
                    </h3>
                    <p className="text-foreground font-medium mt-1">
                      {edu.institution}
                    </p>
                    <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
                      <span>{edu.location}</span>
                      <span>|</span>
                      <span className="font-mono text-neon-lime">{edu.year}</span>
                    </div>
                    {edu.description && (
                      <p className="mt-3 text-sm text-muted-foreground">
                        {edu.description}
                      </p>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-mono text-2xl font-bold text-foreground mb-8">
            Core Values
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Clean Code', description: 'Writing maintainable, readable, and scalable code.' },
              { title: 'User First', description: 'Prioritizing user experience in every decision.' },
              { title: 'Continuous Learning', description: 'Staying updated with the latest technologies.' },
              { title: 'Collaboration', description: 'Building great products through teamwork.' },
            ].map((value, index) => (
              <div
                key={value.title}
                className="group p-6 bg-card border border-border rounded-lg transition-all duration-300 hover:border-neon-pink/50"
                style={{
                  animation: 'fade-up 0.6s ease-out forwards',
                  animationDelay: `${0.5 + index * 0.1}s`,
                  opacity: 0,
                }}
                data-testid={`card-value-${index}`}
              >
                <div className="w-2 h-2 rounded-full bg-neon-lime mb-4" />
                <h3 className="font-mono text-base font-semibold text-foreground mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
