import { Briefcase } from 'lucide-react';
import Timeline from '@/components/Timeline';
import { experiences } from '@/lib/data';

export default function Experience() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="font-mono text-sm text-neon-lime tracking-widest uppercase">
            Professional Journey
          </span>
          <h1 className="font-mono text-4xl md:text-5xl font-bold mt-4 text-neon-cyan neon-glow-cyan">
            Work Experience
          </h1>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            My professional journey through various roles and companies, 
            building impactful products and growing as a developer.
          </p>
        </div>

        <div className="flex items-center gap-3 mb-12">
          <Briefcase className="w-6 h-6 text-neon-cyan" />
          <h2 className="font-mono text-xl font-semibold text-foreground">
            Career Timeline
          </h2>
        </div>

        <Timeline experiences={experiences} />

        <div className="mt-20 bg-card border border-border rounded-lg p-8 text-center">
          <h3 className="font-mono text-xl font-semibold text-neon-cyan mb-4">
            Looking for Opportunities
          </h3>
          <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
            I'm always open to discussing new opportunities, interesting projects, 
            or just having a chat about technology.
          </p>
          <div className="inline-flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-status-online animate-pulse" />
            <span className="text-sm text-muted-foreground">
              Available for freelance and full-time positions
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
