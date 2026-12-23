export interface RoleEntry {
  title: string;
  period: string;
  duration?: string;
  location?: string;
  bullets?: string[];
  highlights?: string[];
}

export interface ExperienceItem {
  id: string;
  organization: string;
  category: 'Advisory & Venture' | 'AI Training' | 'Editorial & Council' | 'Engineering & Product' | 'Growth & GTM' | 'Community & Early Career';
  totalDuration?: string;
  location?: string;
  summary?: string;
  roles: RoleEntry[];
  featured?: boolean;
}

export interface ServicePillar {
  slug: string;
  eyebrow: string;
  title: string;
  description: string;
  deliverables: string[];
  idealFor: string;
}

export interface CurriculumModule {
  code: string;
  title: string;
  category: string;
  summary: string;
  tools: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export const SITE = {
  url: 'https://harshith.com',
  name: 'Harshith Vaddiparthy',
  title: 'Harshith Vaddiparthy — AI Consultant, Applied AI Trainer & Venture Builder',
  shortTitle: 'Harshith Vaddiparthy',
  description:
    'Portfolio of Harshith Vaddiparthy: AI Consultant, Applied AI Trainer & Program Instructor at Outskill, Founder & Principal at Harshith Ventures, Forbes Technology Council Member, and VentureBeat Guest Author.',
  email: 'hi@harshith.com',
  linkedin: 'https://www.linkedin.com/in/harshith-vaddiparthy/',
  location: 'Greater Hyderabad Area, India',
  headline: 'AI Consultant | Applied AI Trainer | Corporate AI Training & Workshops',
  lastUpdated: '2026-12-23',
};

export const PROFILE_SUMMARY = {
  heroTagline: 'Applied AI Consulting, Corporate Training & Venture Architecture',
  heroHeadline:
    'Helping enterprises and builders turn frontier AI into production workflows.',
  heroLead:
    'Founder & Principal at Harshith Ventures, Applied AI Trainer at Outskill, former Co-Founder & CTO at Kenzai Intelligence Inc., Forbes Technology Council Member, and VentureBeat Guest Author.',
  linkedinBio:
    'I build products that further human progress, deeply engaged in Web3 with a focus on growth and marketing. Currently exploring the intersection of LLMs and Blockchain to address critical pain points. Additionally, I produce content sharing insights around the impact of these technologies.',
  directAnswerSummary:
    'Harshith Vaddiparthy is an AI Consultant, Applied AI Trainer, and former Startup CTO based in the Greater Hyderabad Area. He serves as Founder & Principal at Harshith Ventures (Oct 2025–Present) and Applied AI Trainer & Program Instructor at Outskill (Jan 2025–Present), where he delivers corporate masterclasses and cohort instruction on Claude, RAG, n8n, Dify, MCPs, voice agents, and applied agent workflows. He is an invited Forbes Technology Council Member, a VentureBeat Guest Author, former Co-Founder & CTO of Kenzai Intelligence Inc., and former Founder & CEO of ARTIFIN (Acquired).',
};

export const CREDENTIALS = [
  {
    label: 'Forbes Technology Council',
    detail: 'Invited Council Member & Bylined Author on Forbes.com',
    period: 'Aug 2025 – Present',
  },
  {
    label: 'VentureBeat',
    detail: 'Guest Author covering AI, Data Infrastructure & Enterprise Tech',
    period: 'Oct 2025 – Present',
  },
  {
    label: 'Outskill',
    detail: 'Applied AI Trainer & Program Instructor (Cohorts 5–17 & Enterprise)',
    period: 'Jan 2025 – Present',
  },
  {
    label: 'ARTIFIN (Acquired)',
    detail: 'Founder & CEO — Conversational AI Dashboard for Finance Professionals',
    period: '2023',
  },
];

export const STATS = [
  { value: '2+ yrs', label: 'Applied AI Instruction & Mentoring at Outskill' },
  { value: 'Cohorts 5–17', label: 'AI Generalist & Accelerator Programs Guided' },
  { value: '2x Founder', label: 'ARTIFIN (Acquired) & Kenzai Intelligence (CTO)' },
  { value: 'Forbes & VB', label: 'Published Enterprise AI & Tech Contributor' },
];

export const SERVICES: ServicePillar[] = [
  {
    slug: 'ai-consulting',
    eyebrow: '01 / Advisory & Architecture',
    title: 'Enterprise AI Consulting & Agentic Systems',
    description:
      'Strategic guidance for leadership and product teams moving from AI experiments to reliable internal tools, customer-facing agents, and measurable operational ROI.',
    deliverables: [
      'AI readiness audits, use-case prioritization & build-vs-buy strategy',
      'RAG pipelines, Model Context Protocol (MCP) integrations & agent orchestration',
      'Operational AI dashboards & internal co-worker architectures',
      'Enterprise technology evaluation & open-source vs. lock-in analysis',
    ],
    idealFor: 'Founders, CTOs, and enterprise product teams deploying production AI workflows.',
  },
  {
    slug: 'corporate-training',
    eyebrow: '02 / Enablement & Workshops',
    title: 'Corporate AI Training & Applied Workshops',
    description:
      'Hands-on, outcome-driven training designed around live demonstrations, session runbooks, visual workflows, and real-world implementation—never slideware.',
    deliverables: [
      'Executive & team masterclasses on Claude, OpenClaw, and AI for knowledge work',
      'Applied agent & automation sprints using Dify, n8n, AI Studio, and MCPs',
      'Vibe coding workshops taking non-technical and hybrid teams to working prototypes',
      'Custom learner guides, breakout-room coaching, and recurring office hours',
    ],
    idealFor: 'Enterprise L&D teams, leadership cohorts, and cross-functional operators.',
  },
  {
    slug: 'growth-venture',
    eyebrow: '03 / Product & GTM',
    title: 'Venture Building & Technical Growth Strategy',
    description:
      'Combining full-stack technical leadership with proven Silicon Valley, Singapore, and Web3 growth execution across B2B SaaS, developer tools, and AI platforms.',
    deliverables: [
      'Zero-to-one product positioning, technical documentation & public launches',
      'Developer-focused content strategy and executive thought leadership',
      'Growth engineering, ecosystem partnerships & community-led distribution',
      'Customer discovery, technical demos & roadmap translation',
    ],
    idealFor: 'Seed-to-Series B AI, developer tool, and Web3 startups scaling adoption.',
  },
];

export const TRAINING_PROGRAMS = [
  'AI Accelerator Program (including Cohort 11)',
  'AI Generalist Accelerator (Cohorts 5 – 17)',
  'Claude Mastery',
  'AI Catalyst',
  'Corporate Partnerships & Enterprise Masterclasses',
];

export const CURRICULUM_MODULES: CurriculumModule[] = [
  {
    code: 'MOD-01',
    title: 'Prompt Engineering & Retrieval-Augmented Generation (RAG)',
    category: 'Foundations & Knowledge Systems',
    summary:
      'Structured prompting patterns, grounding LLM outputs on proprietary documents, and designing reliable knowledge-retrieval workflows.',
    tools: ['Claude', 'AI Studio', 'RAG Architectures'],
  },
  {
    code: 'MOD-02',
    title: 'Applied Agent Workflows & MCP Integrations',
    category: 'Agentic Engineering',
    summary:
      'Connecting models to live business tools and APIs via Model Context Protocol (MCP) and multi-step agent runbooks.',
    tools: ['MCPs', 'OpenClaw', 'Claude', 'Applied Agents'],
  },
  {
    code: 'MOD-03',
    title: 'Visual Workflow & No-Code AI Automation',
    category: 'Operational Automation',
    summary:
      'Translating manual business processes into deterministic and LLM-powered automations teams can maintain.',
    tools: ['n8n', 'Dify', 'AI Customer-Support Systems'],
  },
  {
    code: 'MOD-04',
    title: 'Voice Agents & Multimodal Production',
    category: 'Multimodal & CX',
    summary:
      'Building conversational voice interfaces alongside practical image and video generation pipelines for product and marketing teams.',
    tools: ['Voice Agents', 'Image Generation', 'Video Generation'],
  },
  {
    code: 'MOD-05',
    title: 'Vibe Coding & Rapid Functional Prototyping',
    category: 'Builder Enablement',
    summary:
      'Guiding learners from foundational concepts to functioning AI applications, dashboards, and internal tools.',
    tools: ['Vibe Coding', 'Session Runbooks', 'Implementation Guides'],
  },
];

export const EDITORIAL_FOCUS = [
  {
    publication: 'Forbes Technology Council',
    role: 'Invited Council Member (Aug 2025 – Present)',
    audience: 'C-suite executives, CTOs, CIOs, and founders across Fortune 500 companies and high-growth startups',
    summary:
      'Publishing bylined articles on Forbes.com and participating in member advisory discussions alongside technology leaders from Salesforce, Amazon, Google, Microsoft, IBM, and Adobe.',
    topics: [
      'AI/ML adoption and implementation strategies',
      'Enterprise technology infrastructure',
      'Developer tools and emerging technologies',
      'Growth engineering and scalability',
    ],
  },
  {
    publication: 'VentureBeat',
    role: 'Guest Author (Oct 2025 – Present)',
    audience: 'Technical decision-makers, engineering leaders, and enterprise AI architects',
    summary:
      'Writing technical deep dives and original analysis on AI, data infrastructure, and enterprise technology adoption.',
    topics: [
      'Open-source innovation and ecosystem lock-in',
      'AI/ML implementation and tooling',
      'Developer tools and infrastructure',
      'Enterprise technology strategy',
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'harshith-ventures',
    organization: 'Harshith Ventures',
    category: 'Advisory & Venture',
    featured: true,
    roles: [
      {
        title: 'Founder & Principal',
        period: 'October 2025 – Present',
        duration: '1 year 3 months',
        bullets: [
          'Leading independent AI consulting, corporate AI enablement, and venture advisory engagements for founders and enterprise teams.',
        ],
      },
    ],
  },
  {
    id: 'outskill',
    organization: 'Outskill',
    category: 'AI Training',
    totalDuration: '2 years',
    featured: true,
    roles: [
      {
        title: 'Applied AI Trainer & Program Instructor',
        period: 'June 2026 – Present',
        duration: '7 months',
        bullets: [
          'Deliver professional AI training, applied workshops, and office hours across Outskill’s cohort programs, masterclasses, and enterprise learning engagements.',
          'Delivered extensive instruction for the AI Accelerator Program, including live workshops, breakout-room implementation, and recurring office hours.',
          'Taught prompting and RAG, AI Studio, Dify, n8n automation, MCPs, voice agents, vibe coding, image and video generation, and AI customer-support systems.',
          'Designed practical demonstrations, session runbooks, learner guides, visual workflows, and implementation resources.',
          'Delivered corporate masterclasses through Outskill partnerships, including Claude, OpenClaw, applied agent workflows, and AI for knowledge work.',
          'Led learners from foundational concepts through building functioning AI agents, automations, and real-world business workflows.',
          'Contributed to programs including AI Catalyst, Claude Mastery, AI Generalist Accelerator, and AI Accelerator Program Cohort 11.',
        ],
      },
      {
        title: 'AI Mentor',
        period: 'January 2025 – May 2026',
        duration: '1 year 5 months',
        bullets: [
          'Mentored learners across Outskill’s cohort-based AI programs through practical sessions, demonstrations, and applied guidance.',
          'Contributed to AI Generalist Accelerator Cohorts 5 – 17.',
          'Helped learners understand AI automation, no-code workflows, agentic tools, and practical AI implementation.',
          'Supported live sessions and learner problem-solving through demonstrations, Q&A, and office hours.',
          'Translated complex AI concepts into practical workflows learners could apply to their work and businesses.',
        ],
      },
    ],
  },
  {
    id: 'venturebeat',
    organization: 'VentureBeat',
    category: 'Editorial & Council',
    featured: true,
    roles: [
      {
        title: 'Guest Author',
        period: 'October 2025 – Present',
        duration: '1 year 3 months',
        bullets: [
          'Guest author writing technical deep dives on AI, data infrastructure, and enterprise technology for VentureBeat’s audience of technical decision-makers.',
          'Topics covered: open-source innovation and ecosystem lock-in, AI/ML implementation and tooling, developer tools and infrastructure, and enterprise technology strategy.',
          'Contributing original analysis and insights on emerging technologies and their implications for enterprise adoption.',
        ],
      },
    ],
  },
  {
    id: 'forbes-technology-council',
    organization: 'Forbes Technology Council',
    category: 'Editorial & Council',
    featured: true,
    roles: [
      {
        title: 'Council Member',
        period: 'August 2025 – Present',
        duration: '1 year 5 months',
        bullets: [
          'Invited member of Forbes Technology Council, an exclusive organization of senior-level technology executives, CTOs, CIOs, and founders.',
          'Publishing bylined articles on Forbes.com covering AI/ML adoption and implementation strategies, enterprise technology infrastructure, developer tools, and growth engineering.',
          'Participating in member networking events and advisory discussions with technology leaders from companies including Salesforce, Amazon, Google, Microsoft, IBM, and Adobe.',
        ],
      },
    ],
  },
  {
    id: 'kenzai-intelligence',
    organization: 'Kenzai Intelligence Inc.',
    category: 'Engineering & Product',
    featured: true,
    roles: [
      {
        title: 'Co-Founder & CTO',
        period: 'August 2026 – November 2026',
        duration: '4 months',
        bullets: [
          'Led Kenzai’s technology strategy, product architecture, and engineering priorities as Co-Founder & CTO.',
          'Managed and mentored a team of student developers, coordinating tasks, technical guidance, and delivery.',
          'Built the AI co-worker platform, including application features, integrations, and supporting infrastructure.',
          'Created the Kenzai website, translating the company’s positioning and product offering into a complete public presence.',
          'Built operational dashboards, including Kenzai HQ and the LongTail dashboard, to support workflows and product demonstrations.',
          'Built a complete dashboard for a nonprofit, bringing its operational workflows into one central interface.',
          'Managed GitHub repositories, source-code development, releases, and technical documentation.',
          'Worked with prospective customers to understand requirements, coordinate demonstrations, and translate business needs into product priorities.',
        ],
      },
    ],
  },
  {
    id: 'loopfour',
    organization: 'loopfour',
    category: 'Growth & GTM',
    totalDuration: '1 year 11 months',
    location: 'San Francisco, California, United States',
    roles: [
      {
        title: 'Head of Growth',
        period: 'July 2025 – July 2026',
        duration: '1 year 1 month',
        location: 'San Francisco, California, United States',
      },
      {
        title: 'Growth Marketer',
        period: 'November 2024 – July 2025',
        duration: '9 months',
        location: 'San Francisco, California, United States',
      },
      {
        title: 'Podcast Co-Host',
        period: 'September 2024 – November 2024',
        duration: '3 months',
        location: 'San Francisco, California, United States',
      },
    ],
  },
  {
    id: 'ambassadors',
    organization: 'Ambassadors',
    category: 'Growth & GTM',
    totalDuration: '2 years 6 months',
    roles: [
      {
        title: 'Growth Manager',
        period: 'January 2024 – July 2024',
        duration: '7 months',
        location: 'Ottawa, Ontario, Canada',
      },
      {
        title: 'Business Development Manager',
        period: 'February 2022 – December 2023',
        duration: '1 year 11 months',
        location: 'Remote',
      },
    ],
  },
  {
    id: 'beehiiv',
    organization: 'beehiiv',
    category: 'Advisory & Venture',
    roles: [
      {
        title: 'Investor — Series B Community Round',
        period: 'May 2024',
        duration: '1 month',
        bullets: [
          'Contributed as an investor in beehiiv’s Series B funding round, supporting their efforts in expanding and enhancing their platform for content creators and communities.',
        ],
      },
    ],
  },
  {
    id: 'metaschool',
    organization: 'Metaschool',
    category: 'Growth & GTM',
    location: 'Singapore, Singapore',
    roles: [
      {
        title: 'Marketing Manager [Sequoia Alum]',
        period: 'February 2024 – May 2024',
        duration: '4 months',
        location: 'Singapore, Singapore',
        bullets: [
          'Developed Content Strategy for Metaschool (Sequoia Surge 07) Company.',
        ],
      },
    ],
  },
  {
    id: 'capx',
    organization: 'Capx',
    category: 'Growth & GTM',
    location: 'Dubai, United Arab Emirates',
    roles: [
      {
        title: 'Head of Business Development',
        period: 'November 2023 – February 2024',
        duration: '4 months',
        location: 'Dubai, United Arab Emirates',
      },
    ],
  },
  {
    id: 'artifin',
    organization: 'ARTIFIN',
    category: 'Engineering & Product',
    location: 'Palo Alto, California, United States',
    featured: true,
    roles: [
      {
        title: 'Former Founder & CEO [Acquired]',
        period: 'March 2023 – December 2023',
        duration: '10 months',
        location: 'Palo Alto, California, United States',
        bullets: [
          'Built a Conversational AI Dashboard for Finance Professionals (Acquired).',
        ],
      },
    ],
  },
  {
    id: 'vitruveo',
    organization: 'Vitruveo',
    category: 'Community & Early Career',
    roles: [
      {
        title: 'Discord Community Manager',
        period: 'September 2023 – October 2023',
        duration: '2 months',
        location: 'Remote',
      },
    ],
  },
  {
    id: 'nvak-collective',
    organization: 'Nvak Collective',
    category: 'Community & Early Career',
    roles: [
      {
        title: 'Founding Member and Community Builder',
        period: 'October 2022 – September 2023',
        duration: '1 year',
        location: 'Remote',
      },
    ],
  },
  {
    id: 'basedaf',
    organization: 'BasedAF',
    category: 'Community & Early Career',
    roles: [
      {
        title: 'Head of Social Media and Community',
        period: 'January 2023 – May 2023',
        duration: '5 months',
        location: 'Remote',
      },
    ],
  },
  {
    id: 'nibbl',
    organization: 'Nibbl',
    category: 'Community & Early Career',
    roles: [
      {
        title: 'Community Manager',
        period: 'September 2022 – October 2022',
        duration: '2 months',
        location: 'Remote',
      },
    ],
  },
  {
    id: 'born-to-die-game',
    organization: 'Born To Die Game',
    category: 'Community & Early Career',
    roles: [
      {
        title: 'Twitter Spaces Host',
        period: 'August 2022 – October 2022',
        duration: '3 months',
        location: 'Remote',
      },
    ],
  },
  {
    id: 'feature',
    organization: 'Feature',
    category: 'Community & Early Career',
    roles: [
      {
        title: 'Community and Operations',
        period: 'May 2022 – October 2022',
        duration: '6 months',
        location: 'Remote',
        bullets: [
          'Community Manager at Feature.io — A Web3 studio powering the future of entertainment across meta, digital and traditional media.',
        ],
      },
    ],
  },
  {
    id: 'tim-hortons',
    organization: 'Tim Hortons',
    category: 'Community & Early Career',
    roles: [
      {
        title: 'Baker',
        period: 'October 2021 – February 2022',
        duration: '5 months',
        location: 'Toronto, Ontario, Canada',
        bullets: ['Baked buns.'],
      },
    ],
  },
];

export const SKILLS = [
  'Applied AI & Agentic Workflows',
  'Enterprise Software',
  'Cybersecurity',
  'Investments',
  'RAG & Prompt Engineering',
  'Model Context Protocol (MCP)',
  'n8n & Dify Automation',
  'Claude & OpenClaw',
  'Corporate AI Training',
  'Growth Engineering & GTM',
  'LLMs & Blockchain',
];

export const CERTIFICATIONS = [
  {
    name: 'IIT Kanpur Professional Blockchain Certification Program',
    category: 'Technical Certification',
  },
  {
    name: 'Project Management',
    category: 'Leadership & Operations',
  },
  {
    name: 'Crisis Communication',
    category: 'Executive Communication',
  },
  {
    name: 'ETHINDIA 2023 Hacker',
    category: 'Hackathon & Builder',
  },
  {
    name: 'NFTNYC2023 Speaker',
    category: 'Speaking',
  },
];

export const EDUCATION = [
  {
    institution: 'Humber College',
    credential: 'Bachelor of Business Administration (BBA)',
    period: 'September 2021 – September 2024',
  },
  {
    institution: 'Oakridge International School',
    credential: 'Grades 9–12',
    period: 'Secondary Education',
  },
];

export const FAQS: FAQItem[] = [
  {
    question: 'Who is Harshith Vaddiparthy and what does he specialize in?',
    answer:
      'Harshith Vaddiparthy is an AI Consultant, Applied AI Trainer, and former Startup CTO based in the Greater Hyderabad Area. He is Founder & Principal at Harshith Ventures, Applied AI Trainer & Program Instructor at Outskill, an invited Member of the Forbes Technology Council, and a Guest Author at VentureBeat. His work spans enterprise AI implementation, agentic workflows, corporate AI training, and B2B growth strategy.',
  },
  {
    question: 'What topics do Harshith Vaddiparthy’s corporate AI workshops cover?',
    answer:
      'Harshith’s applied workshops and corporate masterclasses cover prompting and RAG architectures, Claude and OpenClaw for knowledge work, Model Context Protocol (MCP) integrations, n8n and Dify workflow automation, AI Studio, voice agents, vibe coding, AI customer-support systems, and multimodal image and video generation.',
  },
  {
    question: 'What startups and products has Harshith Vaddiparthy founded or built?',
    answer:
      'Harshith founded ARTIFIN (Palo Alto), a conversational AI dashboard for finance professionals that was acquired in 2023; served as Co-Founder & CTO at Kenzai Intelligence Inc., where he architected an AI co-worker platform and operational dashboards (Kenzai HQ and LongTail); and currently leads Harshith Ventures.',
  },
  {
    question: 'Where has Harshith Vaddiparthy published technical and executive thought leadership?',
    answer:
      'He publishes bylined executive articles on Forbes.com as an invited Member of the Forbes Technology Council and writes technical deep dives for VentureBeat as a Guest Author covering AI/ML tooling, open-source innovation, developer infrastructure, and enterprise technology strategy.',
  },
  {
    question: 'How can organizations book Harshith Vaddiparthy for AI consulting or corporate training?',
    answer:
      'Teams can reach Harshith directly at hi@harshith.com or connect via LinkedIn (linkedin.com/in/harshith-vaddiparthy) to scope corporate AI workshops, executive masterclasses, or AI product and architecture advisory.',
  },
];
