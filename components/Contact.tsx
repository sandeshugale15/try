import React from 'react';
import { SOCIAL_LINKS } from '../constants';
import { Github, Linkedin, Twitter, Mail, ArrowUp } from 'lucide-react';

const Contact: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Github': return <Github className="w-6 h-6" />;
      case 'Linkedin': return <Linkedin className="w-6 h-6" />;
      case 'Twitter': return <Twitter className="w-6 h-6" />;
      case 'Mail': return <Mail className="w-6 h-6" />;
      default: return null;
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="bg-secondary pt-20 pb-10 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 mb-12">
          <div>
            <h2 className="text-3xl font-bold text-white mb-6">Let's Connect</h2>
            <p className="text-slate-400 text-lg mb-8 max-w-md">
              I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>
            <div className="flex gap-4">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.platform}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-primary p-3 rounded-full text-slate-400 hover:text-white hover:bg-slate-700 transition-all border border-slate-800 hover:border-accent"
                  aria-label={link.platform}
                >
                  {getIcon(link.icon)}
                </a>
              ))}
            </div>
          </div>
          
          <div className="bg-primary p-8 rounded-2xl border border-slate-800">
             <h3 className="text-xl font-semibold text-white mb-4">Send a Message</h3>
             <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
               <div>
                 <label htmlFor="email" className="block text-sm font-medium text-slate-400 mb-1">Email</label>
                 <input type="email" id="email" className="w-full bg-secondary border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-accent transition-colors" placeholder="your@email.com" />
               </div>
               <div>
                 <label htmlFor="message" className="block text-sm font-medium text-slate-400 mb-1">Message</label>
                 <textarea id="message" rows={4} className="w-full bg-secondary border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-accent transition-colors" placeholder="Hello..." />
               </div>
               <button className="w-full bg-accent text-white font-medium py-2 rounded-lg hover:bg-accentHover transition-colors">
                 Send Message
               </button>
             </form>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Alex Sterling. Built with React, Tailwind & Gemini API.
          </p>
          <button 
            onClick={scrollToTop}
            className="flex items-center gap-2 text-slate-400 hover:text-accent transition-colors text-sm font-medium"
          >
            Back to Top <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Contact;