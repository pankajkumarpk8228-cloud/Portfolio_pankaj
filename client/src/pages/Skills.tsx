import { useState } from 'react';
import { Button } from '@/components/ui/button';
import SkillChart from '@/components/SkillChart';
import { skills } from '@/lib/data';

type Category = 'all' | 'frontend' | 'backend' | 'tools';

const categories: { value: Category; label: string }[] = [
  { value: 'all', label: 'All Skills' },
  { value: 'frontend', label: 'Frontend' },
  { value: 'backend', label: 'Backend' },
  { value: 'tools', label: 'Tools' },
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<Category>('all');

  const filteredSkills = activeCategory === 'all' 
    ? skills 
    : skills.filter(skill => skill.category === activeCategory);

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="font-mono text-sm text-neon-lime tracking-widest uppercase">
            Technical Expertise
          </span>
          <h1 className="font-mono text-4xl md:text-5xl font-bold mt-4 text-neon-cyan neon-glow-cyan">
            My Skills
          </h1>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            A comprehensive overview of my technical skills and proficiency levels 
            across different technologies and tools.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <Button
              key={category.value}
              variant={activeCategory === category.value ? 'default' : 'outline'}
              onClick={() => setActiveCategory(category.value)}
              className={`font-mono text-sm ${
                activeCategory === category.value 
                  ? '' 
                  : 'border-border hover:border-neon-cyan/50'
              }`}
              data-testid={`button-filter-${category.value}`}
            >
              {category.label}
            </Button>
          ))}
        </div>

        <div className="relative">
          <div 
            className="absolute inset-0 pointer-events-none scanlines opacity-30"
            aria-hidden="true"
          />
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
            {filteredSkills.map((skill, index) => (
              <SkillChart 
                key={skill.name} 
                skill={skill} 
                index={index} 
              />
            ))}
          </div>
        </div>

        <div className="mt-20">
          <h2 className="font-mono text-2xl font-bold text-foreground mb-8 text-center">
            Additional Competencies
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Development Practices',
                items: ['Agile/Scrum', 'Test-Driven Development', 'Code Review', 'CI/CD Pipelines'],
              },
              {
                title: 'Soft Skills',
                items: ['Team Leadership', 'Technical Writing', 'Problem Solving', 'Mentoring'],
              },
              {
                title: 'Currently Learning',
                items: ['Rust', 'Web3/Blockchain', 'Machine Learning', 'System Design'],
              },
            ].map((section, index) => (
              <div
                key={section.title}
                className="bg-card border border-border rounded-lg p-6"
                style={{
                  animation: 'fade-up 0.6s ease-out forwards',
                  animationDelay: `${0.3 + index * 0.1}s`,
                  opacity: 0,
                }}
                data-testid={`card-competency-${index}`}
              >
                <h3 className="font-mono text-lg font-semibold text-neon-cyan mb-4">
                  {section.title}
                </h3>
                <ul className="space-y-3">
                  {section.items.map((item) => (
                    <li 
                      key={item}
                      className="flex items-center gap-3 text-muted-foreground text-sm"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-neon-lime" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
