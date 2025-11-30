import { Project, Skill, SocialLink } from './types';

export const PORTFOLIO_OWNER = "Alex Sterling";
export const PORTFOLIO_ROLE = "Senior Frontend Engineer & AI Specialist";

export const ABOUT_ME = `
I am a passionate Senior Frontend Engineer with over 8 years of experience building scalable web applications. 
Recently, I have been focusing on integrating Large Language Models (LLMs) into web interfaces to create next-generation user experiences.
My philosophy is simple: clean code, intuitive design, and performance first.
`;

export const SKILLS: Skill[] = [
  { name: 'React / Next.js', level: 95, category: 'Frontend' },
  { name: 'TypeScript', level: 90, category: 'Frontend' },
  { name: 'Tailwind CSS', level: 95, category: 'Frontend' },
  { name: 'Node.js', level: 80, category: 'Backend' },
  { name: 'GraphQL', level: 85, category: 'Backend' },
  { name: 'Gemini API', level: 90, category: 'AI' },
  { name: 'Docker', level: 75, category: 'Tools' },
  { name: 'Git / CI/CD', level: 85, category: 'Tools' },
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Nebula Analytics Dashboard',
    description: 'A high-performance real-time analytics dashboard for visualizing complex datasets. Features include customizable widgets, dark mode, and exportable reports.',
    techStack: ['React', 'D3.js', 'TypeScript', 'WebSockets'],
    imageUrl: 'https://picsum.photos/800/600?random=1',
    demoUrl: '#',
    repoUrl: '#'
  },
  {
    id: '2',
    title: 'Quantum E-Commerce',
    description: 'A headless e-commerce storefront built for speed. Integrated with Stripe for payments and a custom CMS for inventory management.',
    techStack: ['Next.js', 'Tailwind', 'Stripe API', 'Zustand'],
    imageUrl: 'https://picsum.photos/800/600?random=2',
    demoUrl: '#',
    repoUrl: '#'
  },
  {
    id: '3',
    title: 'AI Code Assistant',
    description: 'A VS Code extension that uses Generative AI to suggest code improvements and refactoring patterns in real-time.',
    techStack: ['Electron', 'Gemini API', 'Node.js'],
    imageUrl: 'https://picsum.photos/800/600?random=3',
    demoUrl: '#',
    repoUrl: '#'
  }
];

export const SOCIAL_LINKS: SocialLink[] = [
  { platform: 'GitHub', url: 'https://github.com', icon: 'Github' },
  { platform: 'LinkedIn', url: 'https://linkedin.com', icon: 'Linkedin' },
  { platform: 'Twitter', url: 'https://twitter.com', icon: 'Twitter' },
  { platform: 'Email', url: 'mailto:alex@example.com', icon: 'Mail' },
];

// System instruction for the AI Chatbot
export const AI_SYSTEM_INSTRUCTION = `
You are the AI Assistant for ${PORTFOLIO_OWNER}'s portfolio website. 
Your goal is to answer questions about Alex's professional background, skills, and projects based strictly on the following data:

Bio: ${ABOUT_ME}
Role: ${PORTFOLIO_ROLE}
Skills: ${SKILLS.map(s => s.name).join(', ')}
Projects: ${PROJECTS.map(p => `${p.title}: ${p.description}`).join('; ')}

Tone: Professional, friendly, and concise.
Constraint: If asked about contact info, refer them to the Contact section or mention ${SOCIAL_LINKS.find(l => l.platform === 'Email')?.url}.
Constraint: Do not hallucinate experiences not listed here. If you don't know, politely say you don't have that information.
`;
