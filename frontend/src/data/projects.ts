export const projectCategories = [
    'AI & Data',
    'Enterprise',
    'Web & Mobile',
    'Data Visualization',
] as const;

export type ProjectCategory = (typeof projectCategories)[number];

export type Project = {
    title: string;
    description: string;
    tags: string[];
    categories: ProjectCategory[];
    year?: string;
    href?: string;
    repo?: string;
    repoVisibility?: 'public' | 'private' | 'internal';
    highlight?: boolean;
};

export const projects: Project[] = [
    {
        title: 'Orbit — Innovation Management Platform',
        description:
            'Led the development of Innovation Orbit, an AI-enabled enterprise innovation management platform supporting idea generation, evaluation, and cross-team collaboration.',
        tags: ['React', 'TypeScript', 'Django REST', 'Azure AKS', 'GenAI'],
        categories: ['AI & Data', 'Enterprise'],
        year: '2026',
        repo: 'https://github.com/sasol-enterprise/enterprise-dgt-orbit-app',
        repoVisibility: 'internal',
        highlight: true,
    },
    {
        title: 'Sasol Visitor Management System',
        description:
            'Contributed to Sasol’s internal workplace application for managing visitor workflows, built with a React and TypeScript frontend and Django REST backend.',
        tags: ['React', 'TypeScript', 'Django REST', 'Azure AKS'],
        categories: ['Enterprise'],
        year: '2026',
        repo: 'https://github.com/sasol-enterprise/enterprise-workplace-app',
        repoVisibility: 'internal',
    },
    {
        title: 'Sasol Enterprise AI Platform',
        description:
            'Contributed to Sasol’s enterprise AI platform for AI chat, specialist agents, and enterprise connectors, with identity and policy controls.',
        tags: ['Python', 'Django', 'FastAPI', 'React', 'TypeScript', 'AI Agents'],
        categories: ['AI & Data', 'Enterprise'],
        year: '2026',
        repo: 'https://github.com/sasol-enterprise/enterprise-platform-ai',
        repoVisibility: 'internal',
    },
    {
        title: 'AI Knowledge Assistant (RAG)',
        description:
            'Retrieval-Augmented Generation system integrating vector search and LLMs — document ingestion, embeddings, grounding validation, and context-window-aware retrieval for long-document QA.',
        tags: ['Python', 'LangChain', 'LLMs', 'RAG', 'Vector DB'],
        categories: ['AI & Data'],
        year: '2025',
        repo: 'https://github.com/ritochabalala/context-window-aware_rag',
        repoVisibility: 'public',
        highlight: true,
    },
    {
        title: 'Stream Creamer',
        description:
            'Full-stack camera-rental and media-services platform with equipment discovery, availability checks, rental bookings, checkout, and dedicated web and Android experiences.',
        tags: ['Django REST', 'React', 'TypeScript', 'PostgreSQL', 'Capacitor'],
        categories: ['Web & Mobile'],
        year: '2026',
        repo: 'https://github.com/ritochabalala/stream-creamer',
        repoVisibility: 'private',
    },
    {
        title: 'TINO Studios',
        description:
            'Full-stack studio website for presenting creative services and portfolio work, with a production enquiry experience backed by a Django REST API.',
        tags: ['React', 'TypeScript', 'Django REST', 'Full-Stack'],
        categories: ['Web & Mobile'],
        year: '2026',
        repo: 'https://github.com/ritochabalala/tino-studios',
        repoVisibility: 'private',
    },
    {
        title: 'JUSTIFY — Podcast News Platform',
        description:
            'Journalism platform that turns podcast episodes into articles, interviews, and opinion pieces, with editorial review, publishing tools, and optional AI assistance.',
        tags: ['React', 'TypeScript', 'Django REST', 'PostgreSQL', 'Publishing'],
        categories: ['Web & Mobile'],
        year: '2026',
        repo: 'https://github.com/ritochabalala/justify-insight',
        repoVisibility: 'private',
    },
    {
        title: 'ML-Based OCR for Auditing',
        description:
            'Automated auditing workflow using ML-based OCR to extract, validate, and reconcile structured data from scanned documents — improving accuracy and compliance.',
        tags: ['Python', 'Computer Vision', 'OCR', 'ML', 'Automation'],
        categories: ['AI & Data'],
        year: '2024',
        highlight: true,
    },
    {
        title: 'Full-Stack Blog Application',
        description:
            'Built a Django REST + React-based blogging platform with authentication and full CRUD functionality.',
        tags: ['Django REST', 'React', 'Auth', 'CRUD'],
        categories: ['Web & Mobile'],
        year: '2024',
        repo: 'https://github.com/ritochabalala/Full-Stack-Blog-Platform',
        repoVisibility: 'private',
    },
    {
        title: 'Disease Prediction System',
        description:
            'Machine-learning model that predicts diseases from user-reported symptoms, using data preprocessing and predictive modelling techniques.',
        tags: ['Python', 'scikit-learn', 'ML', 'Healthcare'],
        categories: ['AI & Data'],
        year: '2023',
        repo: 'https://github.com/ritochabalala/Sefako-Makgatho-Campus-Clinic-SMCC',
        repoVisibility: 'private',
    },
    {
        title: 'University Online Admission System',
        description:
            'Designed and implemented an automated admissions system to improve efficiency and reduce manual processing for university intake.',
        tags: ['Web App', 'Workflow Automation', 'Databases'],
        categories: ['Web & Mobile'],
        year: '2022',
        repo: 'https://github.com/ritochabalala/chabalala-university',
        repoVisibility: 'private',
    },
    {
        title: 'E-Commerce Platform',
        description:
            'Full-stack web application supporting multi-brand product browsing, cart, and online transactions.',
        tags: ['Full-Stack', 'Web', 'Payments'],
        categories: ['Web & Mobile'],
        year: '2021',
        repo: 'https://github.com/ritochabalala/labe.com',
        repoVisibility: 'private',
    },
    {
        title: 'Render-Visualisations',
        description:
            'Earlier exploration of data rendering and visualisation techniques on the web.',
        tags: ['PHP', 'JavaScript', 'Data Viz'],
        categories: ['Data Visualization'],
        year: '2023',
        repo: 'https://github.com/ritochabalala/Render-Visualisations',
        repoVisibility: 'public',
    },
    {
        title: 'Portfolio Site',
        description:
            'This site — Next.js, Tailwind CSS, statically exported and deployed to GitHub Pages.',
        tags: ['Next.js', 'Tailwind', 'TypeScript'],
        categories: ['Web & Mobile'],
        year: '2026',
        repo: 'https://github.com/ritochabalala/ritochabalala.github.io',
        repoVisibility: 'public',
    },
];
