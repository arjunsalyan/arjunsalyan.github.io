import type { IconName } from '../components/Icon.astro';

export const SITE = {
  name: 'Arjun Salyan',
  title: 'Arjun Salyan — DevOps & platform engineering.',
  description:
    'Engineering mentorship and consultancy with Arjun Salyan. DevOps and platform engineering, backed by years of full-stack experience building and running internet-scale systems.',
  image: '/images/ArjunSalyan.jpg',
  linkedin: 'https://www.linkedin.com/in/arjunsalyan/',
  github: 'https://github.com/arjunsalyan',
};

export interface Skill {
  icon: IconName;
  title: string;
  body: string;
  tools: string;
}

export const SKILLS: Skill[] = [
  {
    icon: 'cloud',
    title: 'Cloud & infrastructure',
    body: 'Designing infrastructure, running Kubernetes, and working through networking, load balancing, and cloud costs.',
    tools: 'AWS · GCP · Kubernetes',
  },
  {
    icon: 'layers',
    title: 'Developer platforms',
    body: 'Building CI/CD pipelines and internal tools that make it easier for teams to deploy and manage their services, including AI-assisted workflows.',
    tools: 'CI/CD · Developer experience · Automation',
  },
  {
    icon: 'pulse',
    title: 'Production reliability & AIOps',
    body: 'Making systems observable, handling incidents, and using AI to help investigate alerts and recurring problems.',
    tools: 'Observability · SRE · AIOps',
  },
  {
    icon: 'code',
    title: 'Full-stack development',
    body: 'Building web applications and APIs. That background helps me understand what application teams need from a platform.',
    tools: 'Django · React · Express · System design',
  },
  {
    icon: 'chip',
    title: 'AI, agents & MLOps',
    body: 'Working with databases, lakehouses, and ML infrastructure. Deploying models and agents with evaluation, monitoring, and reliable access to tools and data.',
    tools: 'Agents · MLOps · Model serving · Data platforms',
  },
  {
    icon: 'shield',
    title: 'Infrastructure security',
    body: 'Working on zero-trust architecture, vulnerability management, and automating compliance checks, including permissions for AI agents.',
    tools: 'Zero trust · Access control · Compliance',
  },
];

export type ServiceId = 'consultancy' | 'mentorship';

export interface Service {
  id: ServiceId;
  icon: IconName;
  name: string;
  audience: string;
  /** Homepage card */
  pitch: string;
  tags: string[];
  cardCta: string;
  /** Contact page */
  summary: string;
  stepTitle: string;
  promptTitle: string;
  promptIntro: string;
  prompts: string[];
  starterMessage: string;
  linkedinCta: string;
}

export const SERVICES: Service[] = [
  {
    id: 'consultancy',
    icon: 'consultancy',
    name: 'Consultancy',
    audience: 'For your team',
    pitch:
      'Get help with infrastructure, unreliable deployments, or growing cloud bills. If you’re putting models or AI agents into production, we can work through the platform and operational decisions together.',
    tags: ['Platform & DevEx', 'Reliability & SRE', 'AI & MLOps'],
    cardCta: 'Discuss your project',
    summary: 'Help with your infrastructure, platform, or AI systems.',
    stepTitle: 'Start a project conversation',
    promptTitle: 'Tell me about your project.',
    promptIntro:
      'Share what your team is building and where you need help. We can discuss the scope and whether I’m a good fit.',
    prompts: [
      'What’s your product and current stack?',
      'What needs attention: reliability, cloud costs, your platform, or AI and agent infrastructure?',
      'What would you like to achieve, and by when?',
    ],
    starterMessage:
      'Hi Arjun, I’m looking for consultancy for our team. We’re building [product] using [stack]. We need help with [problem or project], and our timeline is [timeframe]. Would you be open to discussing it?',
    linkedinCta: 'Discuss consultancy on LinkedIn',
  },
  {
    id: 'mentorship',
    icon: 'mentorship',
    name: 'Mentorship',
    audience: 'For you',
    pitch:
      'Bring a project, a system design question, or a career decision. We can work through DevOps, platform engineering, or how to build and run AI systems, drawing on what I’ve learned in development and operations.',
    tags: ['DevOps & platforms', 'AI systems', 'Career direction'],
    cardCta: 'Ask about mentorship',
    summary: 'One-to-one help with learning, projects, and career decisions.',
    stepTitle: 'Start a mentorship conversation',
    promptTitle: 'Tell me what you’d like to work on.',
    promptIntro:
      'Bring a question or something you’re stuck on. We can discuss what kind of guidance would be useful for you.',
    prompts: [
      'What’s your current role or experience?',
      'What would you like help with: DevOps, system design, AI systems, or a career decision?',
      'Do you have a project or a specific question in mind?',
    ],
    starterMessage:
      'Hi Arjun, I’m interested in mentorship. I’m currently [role or experience], and I’d like help with [topic, project, or career question]. Could we discuss how to work together?',
    linkedinCta: 'Ask about mentorship on LinkedIn',
  },
];
