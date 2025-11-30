import React from 'react';
import { PROJECTS } from '../constants';
import { ExternalLink, Github } from 'lucide-react';
import Button from './ui/Button';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">Featured Projects</h2>
          <p className="mt-4 text-xl text-slate-400">A selection of my recent work</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3 md:grid-cols-2">
          {PROJECTS.map((project) => (
            <div key={project.id} className="bg-secondary rounded-xl overflow-hidden border border-slate-800 hover:border-slate-600 transition-all hover:shadow-xl hover:-translate-y-1 flex flex-col">
              <div className="h-48 overflow-hidden">
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-semibold text-white mb-2">{project.title}</h3>
                <p className="text-slate-400 text-sm mb-4 flex-1">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.techStack.map(tech => (
                    <span key={tech} className="px-2 py-1 text-xs font-medium text-accent bg-accent/10 rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3 mt-auto">
                   <a href={project.demoUrl} className="flex-1">
                      <Button variant="primary" size="sm" className="w-full">
                        <ExternalLink className="w-4 h-4 mr-2" /> Live Demo
                      </Button>
                   </a>
                   <a href={project.repoUrl} className="flex-1">
                      <Button variant="secondary" size="sm" className="w-full">
                        <Github className="w-4 h-4 mr-2" /> Code
                      </Button>
                   </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;