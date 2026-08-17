export const summaryCardsData = [
  {
    id: 's1',
    title: 'Resume Score',
    value: '87/100',
    unit: '',
    trend: '+5 pts from last scan',
    trendType: 'positive',
    description: 'Strong overall alignment with placement expectations',
    colorClass: 'text-primary bg-primary/10',
    iconName: 'Award'
  },
  {
    id: 's2',
    title: 'ATS Score',
    value: '91%',
    unit: '',
    trend: 'Top 10% candidate pool',
    trendType: 'positive',
    description: 'Excellent parsing compatibility with corporate ATS software',
    colorClass: 'text-emerald-500 bg-emerald-500/10',
    iconName: 'CheckCircle2'
  },
  {
    id: 's3',
    title: 'Skills Found',
    value: '18',
    unit: 'skills',
    trend: 'High keyword density',
    trendType: 'positive',
    description: 'Verified technical competencies identified in resume',
    colorClass: 'text-indigo-500 bg-indigo-500/10',
    iconName: 'Sparkles'
  },
  {
    id: 's4',
    title: 'Missing Skills',
    value: '6',
    unit: 'gaps',
    trend: 'Action required',
    trendType: 'warning',
    description: 'Recommended industry skills missing from target profiles',
    colorClass: 'text-amber-500 bg-amber-500/10',
    iconName: 'AlertTriangle'
  }
];

export const atsScoreData = {
  score: 91,
  status: 'Excellent',
  explanation: 'Your resume is ATS-friendly. Structure and fonts parse cleanly without layout errors.'
};

export const skillsFoundData = [
  'Python',
  'SQL',
  'React',
  'Java',
  'Machine Learning',
  'Git',
  'HTML',
  'CSS',
  'Problem Solving',
  'Communication',
  'Data Structures',
  'Tailwind CSS',
  'REST APIs',
  'Node.js',
  'OOP',
  'DBMS',
  'Software Engineering',
  'Agile'
];

export const missingSkillsData = [
  'Docker',
  'AWS',
  'Redis',
  'System Design',
  'CI/CD',
  'Linux'
];

export const keywordAnalysisData = {
  goodKeywords: [
    { word: 'Optimized', count: 4, type: 'Action Verb' },
    { word: 'Leadership', count: 2, type: 'Soft Skill' },
    { word: 'Teamwork', count: 3, type: 'Soft Skill' },
    { word: 'Python', count: 6, type: 'Tech Keyword' },
    { word: 'SQL', count: 5, type: 'Tech Keyword' },
    { word: 'Projects', count: 4, type: 'Section' }
  ],
  needsImprovement: [
    { word: 'Worked', suggestion: 'Engineered / Architected' },
    { word: 'Made', suggestion: 'Developed / Implemented' },
    { word: 'Did', suggestion: 'Executed / Spearheaded' },
    { word: 'Helped', suggestion: 'Collaborated / Facilitated' }
  ]
};

export const grammarFeedbackData = {
  grammarScore: '94%',
  formatting: 'Excellent',
  suggestions: [
    'Reduce passive voice phrasing in project bullet points.',
    'Keep consistent line spacing between company roles.',
    'Use bullet points for all project descriptions instead of paragraphs.'
  ]
};

export const projectsReviewData = [
  {
    id: 'p1',
    name: 'Community Helper Directory',
    techStack: ['React', 'Node.js', 'MongoDB', 'Tailwind'],
    rating: 4.0,
    suggestion: 'Add deployment live link & quantify active user metrics.'
  },
  {
    id: 'p2',
    name: 'Placement Predictor ML Model',
    techStack: ['Python', 'Scikit-Learn', 'Flask', 'Pandas'],
    rating: 4.5,
    suggestion: 'Highlight model accuracy score (89%) directly in the first bullet point.'
  },
  {
    id: 'p3',
    name: 'Real-time Chat Application',
    techStack: ['Socket.io', 'Express', 'React', 'Redis'],
    rating: 4.0,
    suggestion: 'Specify concurrency scale and WebSocket protocol details.'
  }
];

export const educationReviewData = {
  score: '90%',
  suggestions: [
    'Mention CGPA explicitly (e.g., 8.8 / 10.0)',
    'Mention expected graduation year (e.g., May 2026)',
    'List relevant CS coursework (DSA, Operating Systems, DBMS)'
  ]
};

export const strengthsData = [
  'Strong technical skills match for Software Development roles',
  'Good project experience with full stack technology stacks',
  'ATS-friendly single column formatting with clean fonts',
  'Clear resume section hierarchy and readable typography'
];

export const weaknessesData = [
  'Missing cloud infrastructure technologies (AWS / Azure)',
  'No formal industry certifications listed',
  'Limited corporate internship experience documented'
];

export const aiSuggestionsData = [
  {
    id: 'a1',
    title: 'Learn Docker & Containerization',
    desc: 'Adding Docker experience increases DevOps & backend profile matches by 35%.'
  },
  {
    id: 'a2',
    title: 'Build a Full Stack Project',
    desc: 'Deploy an end-to-end full stack application to showcase system integration.'
  },
  {
    id: 'a3',
    title: 'Improve System Design Concepts',
    desc: 'Review scalable architecture principles for Tier-1 technical interviews.'
  },
  {
    id: 'a4',
    title: 'Add Active GitHub Portfolio Link',
    desc: 'Include GitHub profile link at top header for recruiter verification.'
  },
  {
    id: 'a5',
    title: 'Mention Measurable Achievements',
    desc: 'Quantify project results (e.g., reduced load time by 40%).'
  }
];
