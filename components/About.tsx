import React from 'react';
import { ABOUT_ME, SKILLS } from '../constants';
import { Cpu, Globe, Database, PenTool } from 'lucide-react';

const About: React.FC = () => {
  const categories = Array.from(new Set(SKILLS.map(s => s.category)));

  const getIcon = (category: string) => {
    switch (category) {
      case 'Frontend': return <Globe className="h-6 w-6 text-accent" />;
      case 'Backend': return <Database className="h-6 w-6 text-purple-400" />;
      case 'AI': return <Cpu className="h-6 w-6 text-pink-400" />;
      default: return <PenTool className="h-6 w-6 text-green-400" />;
    }
  };

  return (
    <section id="about" className="py-20 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold text-white mb-6">About Me</h2>
            <div className="prose prose-lg prose-invert text-slate-400 mb-8">
              {ABOUT_ME.split('\n').map((paragraph, idx) => (
                paragraph.trim() && <p key={idx} className="mb-4">{paragraph}</p>
              ))}
            </div>
            
            <div className="grid grid-cols-2 gap-4">
               <div className="p-4 bg-primary rounded-lg border border-slate-800">
                  <h3 className="text-2xl font-bold text-white mb-1">8+</h3>
                  <p className="text-sm text-slate-400">Years Experience</p>
               </div>
               <div className="p-4 bg-primary rounded-lg border border-slate-800">
                  <h3 className="text-2xl font-bold text-white mb-1">50+</h3>
                  <p className="text-sm text-slate-400">Projects Completed</p>
               </div>
            </div>
          </div>

          <div id="skills" className="mt-12 lg:mt-0">
            <h2 className="text-3xl font-bold text-white mb-8">Tech Stack</h2>
            <div className="space-y-8">
              {categories.map(category => (
                <div key={category}>
                  <div className="flex items-center gap-2 mb-3">
                    {getIcon(category)}
                    <h3 className="text-lg font-medium text-white">{category}</h3>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {SKILLS.filter(s => s.category === category).map(skill => (
                      <div key={skill.name} className="bg-primary/50 border border-slate-700/50 rounded px-3 py-2 flex justify-between items-center group hover:border-accent/50 transition-colors">
                        <span className="text-slate-300">{skill.name}</span>
                        <div className="w-16 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-accent rounded-full" 
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;