import { useState } from 'react';
import { Button } from '@/components/ui/button';
import ProjectCard from '@/components/ProjectCard';
import { projects } from '@/lib/data';

const allTags = [...new Set(projects.flatMap(p => p.tags))];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [showFeatured, setShowFeatured] = useState(false);

  const filteredProjects = projects.filter(project => {
    if (showFeatured && !project.featured) return false;
    if (activeFilter === 'all') return true;
    return project.tags.includes(activeFilter);
  });

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="font-mono text-sm text-neon-lime tracking-widest uppercase">
            My Work
          </span>
          <h1 className="font-mono text-4xl md:text-5xl font-bold mt-4 text-neon-cyan neon-glow-cyan">
            Projects
          </h1>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            A selection of projects I've worked on, showcasing my skills in 
            full-stack development, UI/UX design, and creative coding.
          </p>
        </div>

        <div className="mb-8">
          <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
            <Button
              variant={!showFeatured ? 'default' : 'outline'}
              size="sm"
              onClick={() => setShowFeatured(false)}
              className="font-mono text-xs"
              data-testid="button-filter-all-projects"
            >
              All Projects
            </Button>
            <Button
              variant={showFeatured ? 'default' : 'outline'}
              size="sm"
              onClick={() => setShowFeatured(true)}
              className="font-mono text-xs"
              data-testid="button-filter-featured"
            >
              Featured Only
            </Button>
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            <Button
              variant={activeFilter === 'all' ? 'secondary' : 'ghost'}
              size="sm"
              onClick={() => setActiveFilter('all')}
              className="font-mono text-xs"
              data-testid="button-tag-all"
            >
              All
            </Button>
            {allTags.slice(0, 8).map((tag) => (
              <Button
                key={tag}
                variant={activeFilter === tag ? 'secondary' : 'ghost'}
                size="sm"
                onClick={() => setActiveFilter(tag)}
                className="font-mono text-xs"
                data-testid={`button-tag-${tag.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {tag}
              </Button>
            ))}
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="text-center py-20">
            <div className="font-mono text-6xl text-muted-foreground/30 mb-4">
              [ ]
            </div>
            <p className="text-muted-foreground">
              No projects match your current filters.
            </p>
            <Button
              variant="outline"
              className="mt-4 font-mono text-sm"
              onClick={() => {
                setActiveFilter('all');
                setShowFeatured(false);
              }}
              data-testid="button-clear-filters"
            >
              Clear Filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <ProjectCard 
                key={project.id} 
                project={project} 
                index={index}
              />
            ))}
          </div>
        )}

        <div className="mt-20 text-center">
          <p className="text-muted-foreground mb-4">
            Want to see more of my work?
          </p>
          <Button 
            variant="outline" 
            className="font-mono"
            asChild
          >
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="link-github-profile"
            >
              View GitHub Profile
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}
