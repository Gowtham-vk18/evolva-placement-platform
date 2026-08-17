import {
  BookOpen,
  Target,
  TrendingUp,
  Zap
} from 'lucide-react';

// ─── Target Roles ────────────────────────────────────────────────────────────

export const targetRoles = [
  'Software Engineer',
  'Data Scientist',
  'AI/ML Engineer',
  'Data Analyst',
  'Frontend Developer',
  'Backend Developer',
];

// ─── Skill Summary Cards ─────────────────────────────────────────────────────

export const skillSummaryCards = [
  {
    id: 'current',
    title: 'Current Skills',
    value: '18',
    description: 'Skills you already possess',
    icon: BookOpen,
    colorClass: 'text-blue-500 bg-blue-50 dark:bg-blue-950/30',
  },
  {
    id: 'required',
    title: 'Required Skills',
    value: '24',
    description: 'Skills needed for your target role',
    icon: Target,
    colorClass: 'text-indigo-500 bg-indigo-50 dark:bg-indigo-950/30',
  },
  {
    id: 'missing',
    title: 'Missing Skills',
    value: '6',
    description: 'Skills you need to develop',
    icon: Zap,
    colorClass: 'text-amber-500 bg-amber-50 dark:bg-amber-950/30',
  },
  {
    id: 'match',
    title: 'Skill Match',
    value: '75%',
    description: 'Your current placement readiness',
    icon: TrendingUp,
    colorClass: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/30',
  },
];

// ─── Radar Chart Data (by role) ───────────────────────────────────────────────

export const radarDataByRole = {
  'Software Engineer': [
    { skill: 'Python', current: 85, required: 90 },
    { skill: 'SQL', current: 75, required: 85 },
    { skill: 'DSA', current: 55, required: 85 },
    { skill: 'React', current: 70, required: 80 },
    { skill: 'ML', current: 40, required: 60 },
    { skill: 'Communication', current: 65, required: 80 },
  ],
  'Data Scientist': [
    { skill: 'Python', current: 85, required: 95 },
    { skill: 'SQL', current: 75, required: 90 },
    { skill: 'DSA', current: 55, required: 70 },
    { skill: 'Statistics', current: 60, required: 90 },
    { skill: 'ML', current: 40, required: 90 },
    { skill: 'Communication', current: 65, required: 75 },
  ],
  'AI/ML Engineer': [
    { skill: 'Python', current: 85, required: 95 },
    { skill: 'Mathematics', current: 65, required: 90 },
    { skill: 'DSA', current: 55, required: 75 },
    { skill: 'Deep Learning', current: 35, required: 85 },
    { skill: 'ML', current: 40, required: 95 },
    { skill: 'Research', current: 50, required: 80 },
  ],
  'Data Analyst': [
    { skill: 'Python', current: 85, required: 80 },
    { skill: 'SQL', current: 75, required: 90 },
    { skill: 'Excel', current: 70, required: 85 },
    { skill: 'Tableau', current: 40, required: 80 },
    { skill: 'Statistics', current: 60, required: 85 },
    { skill: 'Communication', current: 65, required: 85 },
  ],
  'Frontend Developer': [
    { skill: 'React', current: 70, required: 90 },
    { skill: 'JavaScript', current: 80, required: 95 },
    { skill: 'CSS', current: 75, required: 85 },
    { skill: 'TypeScript', current: 50, required: 80 },
    { skill: 'DSA', current: 55, required: 70 },
    { skill: 'Communication', current: 65, required: 75 },
  ],
  'Backend Developer': [
    { skill: 'Python', current: 85, required: 90 },
    { skill: 'SQL', current: 75, required: 90 },
    { skill: 'DSA', current: 55, required: 90 },
    { skill: 'System Design', current: 45, required: 85 },
    { skill: 'Docker', current: 30, required: 75 },
    { skill: 'Communication', current: 65, required: 70 },
  ],
};

// ─── Skill Comparison Bars (by role) ─────────────────────────────────────────

export const skillComparisonByRole = {
  'Software Engineer': [
    { skill: 'Python', current: 85, required: 90 },
    { skill: 'SQL', current: 75, required: 85 },
    { skill: 'DSA', current: 55, required: 85 },
    { skill: 'React', current: 70, required: 80 },
    { skill: 'Machine Learning', current: 40, required: 75 },
    { skill: 'Communication', current: 65, required: 80 },
  ],
  'Data Scientist': [
    { skill: 'Python', current: 85, required: 95 },
    { skill: 'SQL', current: 75, required: 90 },
    { skill: 'Statistics', current: 60, required: 90 },
    { skill: 'Machine Learning', current: 40, required: 90 },
    { skill: 'Data Visualization', current: 50, required: 80 },
    { skill: 'Communication', current: 65, required: 75 },
  ],
  'AI/ML Engineer': [
    { skill: 'Python', current: 85, required: 95 },
    { skill: 'Deep Learning', current: 35, required: 85 },
    { skill: 'Machine Learning', current: 40, required: 95 },
    { skill: 'Mathematics', current: 65, required: 90 },
    { skill: 'DSA', current: 55, required: 75 },
    { skill: 'Research Skills', current: 50, required: 80 },
  ],
  'Data Analyst': [
    { skill: 'SQL', current: 75, required: 90 },
    { skill: 'Excel', current: 70, required: 85 },
    { skill: 'Tableau', current: 40, required: 80 },
    { skill: 'Statistics', current: 60, required: 85 },
    { skill: 'Python', current: 85, required: 80 },
    { skill: 'Communication', current: 65, required: 85 },
  ],
  'Frontend Developer': [
    { skill: 'React', current: 70, required: 90 },
    { skill: 'JavaScript', current: 80, required: 95 },
    { skill: 'CSS/Tailwind', current: 75, required: 85 },
    { skill: 'TypeScript', current: 50, required: 80 },
    { skill: 'DSA', current: 55, required: 70 },
    { skill: 'Communication', current: 65, required: 75 },
  ],
  'Backend Developer': [
    { skill: 'Python', current: 85, required: 90 },
    { skill: 'SQL', current: 75, required: 90 },
    { skill: 'DSA', current: 55, required: 90 },
    { skill: 'System Design', current: 45, required: 85 },
    { skill: 'Docker', current: 30, required: 75 },
    { skill: 'Linux/Shell', current: 40, required: 70 },
  ],
};

// ─── Missing Skills (by role) ─────────────────────────────────────────────────

export const missingSkillsByRole = {
  'Software Engineer': [
    { skill: 'DSA', priority: 'High', current: 55, required: 85, gap: 30 },
    { skill: 'Machine Learning', priority: 'High', current: 40, required: 75, gap: 35 },
    { skill: 'AWS', priority: 'Medium', current: 20, required: 60, gap: 40 },
    { skill: 'Docker', priority: 'Medium', current: 30, required: 65, gap: 35 },
    { skill: 'System Design', priority: 'High', current: 45, required: 80, gap: 35 },
    { skill: 'Linux', priority: 'Low', current: 40, required: 60, gap: 20 },
  ],
  'Data Scientist': [
    { skill: 'Machine Learning', priority: 'High', current: 40, required: 90, gap: 50 },
    { skill: 'Statistics', priority: 'High', current: 60, required: 90, gap: 30 },
    { skill: 'Deep Learning', priority: 'High', current: 30, required: 80, gap: 50 },
    { skill: 'Data Visualization', priority: 'Medium', current: 50, required: 80, gap: 30 },
    { skill: 'Spark', priority: 'Medium', current: 20, required: 60, gap: 40 },
    { skill: 'R Language', priority: 'Low', current: 25, required: 55, gap: 30 },
  ],
  'AI/ML Engineer': [
    { skill: 'Deep Learning', priority: 'High', current: 35, required: 85, gap: 50 },
    { skill: 'Machine Learning', priority: 'High', current: 40, required: 95, gap: 55 },
    { skill: 'Mathematics', priority: 'High', current: 65, required: 90, gap: 25 },
    { skill: 'MLOps', priority: 'Medium', current: 20, required: 70, gap: 50 },
    { skill: 'Research Skills', priority: 'Medium', current: 50, required: 80, gap: 30 },
    { skill: 'Cloud AI Services', priority: 'Low', current: 25, required: 65, gap: 40 },
  ],
  'Data Analyst': [
    { skill: 'Tableau', priority: 'High', current: 40, required: 80, gap: 40 },
    { skill: 'Statistics', priority: 'High', current: 60, required: 85, gap: 25 },
    { skill: 'PowerBI', priority: 'Medium', current: 30, required: 70, gap: 40 },
    { skill: 'Advanced SQL', priority: 'High', current: 55, required: 90, gap: 35 },
    { skill: 'Business Acumen', priority: 'Medium', current: 45, required: 75, gap: 30 },
    { skill: 'R Language', priority: 'Low', current: 25, required: 55, gap: 30 },
  ],
  'Frontend Developer': [
    { skill: 'TypeScript', priority: 'High', current: 50, required: 80, gap: 30 },
    { skill: 'React Advanced', priority: 'High', current: 70, required: 90, gap: 20 },
    { skill: 'Testing (Jest)', priority: 'Medium', current: 30, required: 70, gap: 40 },
    { skill: 'Web Performance', priority: 'Medium', current: 40, required: 75, gap: 35 },
    { skill: 'Accessibility', priority: 'Low', current: 35, required: 65, gap: 30 },
    { skill: 'Next.js', priority: 'High', current: 40, required: 80, gap: 40 },
  ],
  'Backend Developer': [
    { skill: 'DSA', priority: 'High', current: 55, required: 90, gap: 35 },
    { skill: 'System Design', priority: 'High', current: 45, required: 85, gap: 40 },
    { skill: 'Docker', priority: 'High', current: 30, required: 75, gap: 45 },
    { skill: 'Linux/Shell', priority: 'Medium', current: 40, required: 70, gap: 30 },
    { skill: 'Kubernetes', priority: 'Medium', current: 15, required: 60, gap: 45 },
    { skill: 'Microservices', priority: 'Low', current: 25, required: 65, gap: 40 },
  ],
};

// ─── Priority Skills (top 3 per role) ────────────────────────────────────────

export const prioritySkillsByRole = {
  'Software Engineer': [
    {
      rank: 1,
      skill: 'Data Structures & Algorithms',
      reason: 'DSA is tested in every major tech company interview. Improving this score significantly boosts placement chances.',
      priority: 'High',
      estimatedTime: '8–10 weeks',
    },
    {
      rank: 2,
      skill: 'Machine Learning',
      reason: 'ML fundamentals are increasingly expected even for general software engineering roles.',
      priority: 'High',
      estimatedTime: '6–8 weeks',
    },
    {
      rank: 3,
      skill: 'Docker & Containerization',
      reason: 'Docker is a key DevOps skill required in most modern software engineering teams.',
      priority: 'Medium',
      estimatedTime: '2–3 weeks',
    },
  ],
  'Data Scientist': [
    {
      rank: 1,
      skill: 'Machine Learning',
      reason: 'Core foundation for any Data Science role. Improving this is your highest leverage action.',
      priority: 'High',
      estimatedTime: '8–10 weeks',
    },
    {
      rank: 2,
      skill: 'Deep Learning',
      reason: 'Deep learning knowledge differentiates junior and senior data scientists in interviews.',
      priority: 'High',
      estimatedTime: '6–8 weeks',
    },
    {
      rank: 3,
      skill: 'Data Visualization',
      reason: 'Communicating insights visually is a core expectation in data science roles.',
      priority: 'Medium',
      estimatedTime: '2–3 weeks',
    },
  ],
  'AI/ML Engineer': [
    {
      rank: 1,
      skill: 'Machine Learning',
      reason: 'The core requirement for all AI/ML positions. Mastery here unlocks all other skills.',
      priority: 'High',
      estimatedTime: '10–12 weeks',
    },
    {
      rank: 2,
      skill: 'Deep Learning',
      reason: 'Neural networks and frameworks like TensorFlow/PyTorch are essential for AI engineers.',
      priority: 'High',
      estimatedTime: '8–10 weeks',
    },
    {
      rank: 3,
      skill: 'MLOps',
      reason: 'Deploying and monitoring models is now a core competency for AI/ML engineering roles.',
      priority: 'Medium',
      estimatedTime: '4–5 weeks',
    },
  ],
  'Data Analyst': [
    {
      rank: 1,
      skill: 'Advanced SQL',
      reason: 'SQL is the #1 most tested skill in data analyst interviews. Master this first.',
      priority: 'High',
      estimatedTime: '4–5 weeks',
    },
    {
      rank: 2,
      skill: 'Tableau / PowerBI',
      reason: 'Data visualization tools are required in almost every analyst job description.',
      priority: 'High',
      estimatedTime: '3–4 weeks',
    },
    {
      rank: 3,
      skill: 'Statistics',
      reason: 'Statistical reasoning underpins all data analysis. Improving this elevates all your work.',
      priority: 'Medium',
      estimatedTime: '4–6 weeks',
    },
  ],
  'Frontend Developer': [
    {
      rank: 1,
      skill: 'TypeScript',
      reason: 'TypeScript is now a standard in production frontend codebases. Essential for all modern roles.',
      priority: 'High',
      estimatedTime: '4–5 weeks',
    },
    {
      rank: 2,
      skill: 'Next.js',
      reason: 'Next.js is the dominant React framework. Most frontend job listings mention it explicitly.',
      priority: 'High',
      estimatedTime: '3–4 weeks',
    },
    {
      rank: 3,
      skill: 'Testing (Jest)',
      reason: 'Writing tests demonstrates professional-grade engineering skills valued by senior teams.',
      priority: 'Medium',
      estimatedTime: '2–3 weeks',
    },
  ],
  'Backend Developer': [
    {
      rank: 1,
      skill: 'Data Structures & Algorithms',
      reason: 'DSA is tested in every backend engineering interview. Your highest-impact improvement.',
      priority: 'High',
      estimatedTime: '8–10 weeks',
    },
    {
      rank: 2,
      skill: 'System Design',
      reason: 'System design is assessed in every mid-to-senior backend interview. Critical skill gap.',
      priority: 'High',
      estimatedTime: '6–8 weeks',
    },
    {
      rank: 3,
      skill: 'Docker',
      reason: 'Containerization is a standard skill for any backend role in a modern tech environment.',
      priority: 'High',
      estimatedTime: '2–3 weeks',
    },
  ],
};

// ─── Learning Roadmap (by role) ───────────────────────────────────────────────

export const roadmapByRole = {
  'Software Engineer': [
    { step: 1, label: 'Foundation', skill: 'Python & Core CS', status: 'completed' },
    { step: 2, label: 'Algorithms', skill: 'DSA', status: 'in-progress' },
    { step: 3, label: 'AI Basics', skill: 'Machine Learning', status: 'not-started' },
    { step: 4, label: 'Cloud', skill: 'AWS / Docker', status: 'not-started' },
    { step: 5, label: 'Architecture', skill: 'System Design', status: 'not-started' },
    { step: 6, label: 'Career Ready', skill: 'Interview Preparation', status: 'not-started' },
  ],
  'Data Scientist': [
    { step: 1, label: 'Foundation', skill: 'Python & Statistics', status: 'completed' },
    { step: 2, label: 'Data Skills', skill: 'SQL & Pandas', status: 'completed' },
    { step: 3, label: 'Machine Learning', skill: 'ML Algorithms', status: 'in-progress' },
    { step: 4, label: 'Deep Learning', skill: 'Neural Networks', status: 'not-started' },
    { step: 5, label: 'Visualization', skill: 'Tableau & PowerBI', status: 'not-started' },
    { step: 6, label: 'Career Ready', skill: 'Interview Preparation', status: 'not-started' },
  ],
  'AI/ML Engineer': [
    { step: 1, label: 'Foundation', skill: 'Python & Mathematics', status: 'completed' },
    { step: 2, label: 'Machine Learning', skill: 'ML Fundamentals', status: 'in-progress' },
    { step: 3, label: 'Deep Learning', skill: 'TensorFlow / PyTorch', status: 'not-started' },
    { step: 4, label: 'Production AI', skill: 'MLOps & Deployment', status: 'not-started' },
    { step: 5, label: 'Cloud AI', skill: 'AWS SageMaker / GCP', status: 'not-started' },
    { step: 6, label: 'Career Ready', skill: 'Research & Papers', status: 'not-started' },
  ],
  'Data Analyst': [
    { step: 1, label: 'Foundation', skill: 'Excel & Statistics', status: 'completed' },
    { step: 2, label: 'Databases', skill: 'SQL (Advanced)', status: 'in-progress' },
    { step: 3, label: 'Programming', skill: 'Python & Pandas', status: 'not-started' },
    { step: 4, label: 'Visualization', skill: 'Tableau / PowerBI', status: 'not-started' },
    { step: 5, label: 'Business', skill: 'Business Intelligence', status: 'not-started' },
    { step: 6, label: 'Career Ready', skill: 'Interview Preparation', status: 'not-started' },
  ],
  'Frontend Developer': [
    { step: 1, label: 'Foundation', skill: 'HTML, CSS & JS', status: 'completed' },
    { step: 2, label: 'Framework', skill: 'React Fundamentals', status: 'completed' },
    { step: 3, label: 'TypeScript', skill: 'TypeScript Mastery', status: 'in-progress' },
    { step: 4, label: 'Advanced', skill: 'Next.js & SSR', status: 'not-started' },
    { step: 5, label: 'Testing', skill: 'Jest & Testing Library', status: 'not-started' },
    { step: 6, label: 'Career Ready', skill: 'Interview Preparation', status: 'not-started' },
  ],
  'Backend Developer': [
    { step: 1, label: 'Foundation', skill: 'Python & Databases', status: 'completed' },
    { step: 2, label: 'Algorithms', skill: 'DSA', status: 'in-progress' },
    { step: 3, label: 'DevOps', skill: 'Docker & Linux', status: 'not-started' },
    { step: 4, label: 'Architecture', skill: 'System Design', status: 'not-started' },
    { step: 5, label: 'Scalability', skill: 'Microservices & K8s', status: 'not-started' },
    { step: 6, label: 'Career Ready', skill: 'Interview Preparation', status: 'not-started' },
  ],
};

// ─── AI Next Best Step (by role) ─────────────────────────────────────────────

export const nextBestStepByRole = {
  'Software Engineer': {
    message:
      'Focus on Data Structures & Algorithms next. Improving your DSA score from 55% to 85% could significantly increase your placement readiness and help you crack top-tier tech company coding rounds.',
    cta: 'Start Learning DSA',
  },
  'Data Scientist': {
    message:
      'Machine Learning is your biggest gap. Bridging this skill is the single highest-leverage action you can take to become a competitive data science candidate.',
    cta: 'Start Learning ML',
  },
  'AI/ML Engineer': {
    message:
      'Deep Learning is a core requirement for AI/ML roles. Start with PyTorch fundamentals — a 50-point improvement in this skill will dramatically expand your job opportunities.',
    cta: 'Start Learning Deep Learning',
  },
  'Data Analyst': {
    message:
      'Advanced SQL is the #1 skill hiring managers test for in data analyst interviews. Improving this skill alone can increase your interview callback rate by over 40%.',
    cta: 'Master Advanced SQL',
  },
  'Frontend Developer': {
    message:
      'TypeScript is now expected in nearly all modern frontend roles. Gaining TypeScript proficiency will make you a much stronger candidate for React-based engineering positions.',
    cta: 'Learn TypeScript Now',
  },
  'Backend Developer': {
    message:
      'Focus on Data Structures & Algorithms next. Improving your DSA score could significantly increase your placement readiness for any backend engineering interview.',
    cta: 'Start Learning DSA',
  },
};
