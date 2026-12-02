import type { IconName } from '../components/Icon.astro';

export const SITE = {
  name: 'Arjun Salyan',
  title: 'Arjun Salyan — DevOps & platform consultancy and mentorship',
  description:
    'Arjun Salyan has built the apps and run the infrastructure under them at internet scale. DevOps and platform engineering consultancy for teams, mentorship for engineers.',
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
    body: 'Designing infrastructure from scratch, running Kubernetes in production, and untangling the networking, load balancing and cloud bills that come with it.',
    tools: 'AWS · GCP · Kubernetes',
  },
  {
    icon: 'layers',
    title: 'Developer platforms',
    body: 'CI/CD pipelines and internal tools that make deploying a service boring, in the good way. AI-assisted workflows included, where they genuinely save time.',
    tools: 'CI/CD · Developer experience · Automation',
  },
  {
    icon: 'pulse',
    title: 'Production reliability & AIOps',
    body: 'Making systems observable before they break, handling incidents when they do, and putting AI to work on the alerts and repeat offenders nobody enjoys digging through.',
    tools: 'Observability · SRE · AIOps',
  },
  {
    icon: 'code',
    title: 'Full-stack development',
    body: 'I built web applications and APIs before I ran the infrastructure under them. So I know what an application team needs from a platform, because I’ve been that team.',
    tools: 'Django · React · Express · System design',
  },
  {
    icon: 'chip',
    title: 'AI, agents & MLOps',
    body: 'Databases, lakehouses and ML infrastructure. Getting models and agents into production with evaluation, monitoring, and dependable access to the tools and data they need.',
    tools: 'Agents · MLOps · Model serving · Data platforms',
  },
  {
    icon: 'shield',
    title: 'Infrastructure security',
    body: 'Zero-trust architecture, vulnerability management, and compliance checks that run themselves. That includes deciding what an AI agent is allowed to touch.',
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
      'Flaky deploys, a cloud bill growing faster than your traffic, a platform your developers work around. I’ve met these problems as the developer waiting on the pipeline and as the engineer running it, so we fix them where they actually start. Putting models or AI agents into production? Bring those decisions too.',
    tags: ['Platform & DevEx', 'Reliability & SRE', 'AI & MLOps'],
    cardCta: 'Talk through your project',
    summary: 'Your infrastructure, platform or AI systems, with someone who has run them in production.',
    stepTitle: 'Start the conversation',
    promptTitle: 'Three things worth telling me.',
    promptIntro:
      'The more specific you are, the more useful my first reply will be. We’ll work out the scope together, and I’ll say so plainly if I’m not the right fit.',
    prompts: [
      'What you’re building, and the stack it runs on.',
      'Where it hurts: reliability, cloud costs, your developer platform, or AI and agent infrastructure.',
      'What “done” looks like, and when you need it.',
    ],
    starterMessage:
      'Hi Arjun, I’m looking for consultancy for our team. We’re building [product] on [stack]. We’d like help with [problem or project], and we’re aiming for [timeframe]. Are you open to a conversation?',
    linkedinCta: 'Message me on LinkedIn',
  },
  {
    id: 'mentorship',
    icon: 'mentorship',
    name: 'Mentorship',
    audience: 'For you',
    pitch:
      'Bring a project, a system design question, or a career decision you keep going back and forth on. I taught myself to program and moved from full-stack development to running infrastructure at internet scale, so I can help with the path as well as the tech: DevOps, platform engineering, and how AI systems are built and run.',
    tags: ['DevOps & platforms', 'AI systems', 'Career direction'],
    cardCta: 'Ask me about mentorship',
    summary: 'One-to-one help with a project, a design question or a career decision, from someone who went from dev to ops.',
    stepTitle: 'Start the conversation',
    promptTitle: 'Three things worth telling me.',
    promptIntro:
      'Come with a real question or something you’re stuck on, even a half-formed one. It tells me what kind of guidance will actually help you.',
    prompts: [
      'Where you are now: your role and experience so far.',
      'What you want help with: DevOps, system design, AI systems, or a career decision.',
      'The project or question on your mind, if there is one.',
    ],
    starterMessage:
      'Hi Arjun, I’m interested in mentorship. I’m currently [role or experience], and I’d like help with [topic, project or career question]. The part I’m stuck on is [specific thing]. Could we talk about working together?',
    linkedinCta: 'Message me on LinkedIn',
  },
];
