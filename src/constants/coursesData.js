export const categoriesData = [
  'All',
  'Python',
  'Java',
  'DSA',
  'SQL',
  'AI/ML',
  'Cloud',
  'Aptitude',
  'Frontend',
  'Backend'
];

export const difficultyOptions = ['All', 'Beginner', 'Intermediate', 'Advanced'];

export const durationOptions = [
  { label: 'All Durations', value: 'All' },
  { label: 'Short (<5 hrs)', value: 'short' },
  { label: 'Medium (5-15 hrs)', value: 'medium' },
  { label: 'Long (>15 hrs)', value: 'long' }
];

export const ratingOptions = [
  { label: 'All Ratings', value: 'All' },
  { label: '4.5+ Rating', value: '4.5' },
  { label: '4.0+ Rating', value: '4.0' }
];

// Helper to generate 8 realistic modules per course
const generateDefaultModules = (title) => [
  { id: 'm1', number: 1, title: `Introduction to ${title}`, duration: '35 mins', status: 'Completed', isLocked: false },
  { id: 'm2', number: 2, title: 'Core Concepts & Setup Environment', duration: '50 mins', status: 'Completed', isLocked: false },
  { id: 'm3', number: 3, title: 'Fundamental Data Patterns & Syntax', duration: '1 hr 15 mins', status: 'In Progress', isLocked: false },
  { id: 'm4', number: 4, title: 'Intermediate Problem Solving & Logic', duration: '1 hr 45 mins', status: 'Not Started', isLocked: true },
  { id: 'm5', number: 5, title: 'Corporate Technical Round Questions', duration: '2 hrs 10 mins', status: 'Not Started', isLocked: true },
  { id: 'm6', number: 6, title: 'Optimization & Code Performance', duration: '1 hr 30 mins', status: 'Not Started', isLocked: true },
  { id: 'm7', number: 7, title: 'Real-world System Architecture Case Study', duration: '2 hrs 00 mins', status: 'Not Started', isLocked: true },
  { id: 'm8', number: 8, title: 'Placement Mock Assessment & Final Review', duration: '1 hr 20 mins', status: 'Not Started', isLocked: true },
];

export const coursesData = [
  {
    id: 'c1',
    title: 'Python for Placement',
    description: 'Master core Python syntax, OOP concepts, data structures, and competitive coding fundamentals tailored for campus placement interviews.',
    about: 'Python for Placement is a dedicated corporate readiness track designed to elevate your programming fundamentals into placement credentials. You will learn syntax nuances, standard library utilities, algorithmic complexity, and top questions asked in Tier-1 technical interviews.',
    instructor: 'Dr. Aris Vance',
    duration: '4.5 hrs',
    durationCategory: 'short',
    difficulty: 'Beginner',
    rating: 4.9,
    studentsEnrolled: 4820,
    progress: 25,
    category: 'Python',
    gradient: 'from-blue-600 to-indigo-700',
    iconName: 'Code',
    language: 'English',
    certificateAvailable: true,
    outcomes: [
      'Write clean, pythonic code following PEP 8 guidelines',
      'Solve corporate coding assessment problems within time limits',
      'Master built-in data structures (Lists, Dicts, Sets, Tuples)',
      'Understand OOP principles, Decorators, and Generators',
      'Ace technical interview rounds with confidence'
    ],
    prerequisites: [
      'Basic computer literacy and logical thinking',
      'No prior programming experience required'
    ],
    skillsGained: ['Python 3', 'OOP', 'Data Structures', 'Problem Solving', 'Interview Prep'],
    modules: generateDefaultModules('Python for Placement')
  },
  {
    id: 'c2',
    title: 'Java Mastery',
    description: 'Deep dive into Object-Oriented Programming, Collection Framework, Multithreading, and Exception Handling with corporate coding challenges.',
    about: 'Java Mastery equips students with solid Object-Oriented Programming principles, JVM architecture insights, and memory management understanding required by enterprise tech recruiters.',
    instructor: 'Prof. Sarah Jenkins',
    duration: '14 hrs',
    durationCategory: 'medium',
    difficulty: 'Intermediate',
    rating: 4.8,
    studentsEnrolled: 3950,
    progress: 40,
    category: 'Java',
    gradient: 'from-orange-500 to-amber-600',
    iconName: 'Coffee',
    language: 'English',
    certificateAvailable: true,
    outcomes: [
      'Master Java Collections Framework & Generics',
      'Implement robust Multithreading & Concurrency',
      'Understand Garbage Collection & Memory Management',
      'Solve medium-to-hard interview coding challenges'
    ],
    prerequisites: ['Basic understanding of programming variables and loops'],
    skillsGained: ['Java 17', 'OOP', 'Collections', 'Multithreading', 'JVM Internals'],
    modules: generateDefaultModules('Java Mastery')
  },
  {
    id: 'c3',
    title: 'Complete DSA',
    description: 'Comprehensive guide covering Arrays, Trees, Graphs, Dynamic Programming, and algorithm optimization strategies for top tech companies.',
    about: 'The ultimate Data Structures and Algorithms masterclass. Designed specifically to take you from foundational arrays and linked lists to complex dynamic programming and graph algorithms.',
    instructor: 'Alex Rivera',
    duration: '28 hrs',
    durationCategory: 'long',
    difficulty: 'Advanced',
    rating: 4.95,
    studentsEnrolled: 8420,
    progress: 20,
    category: 'DSA',
    gradient: 'from-purple-600 to-indigo-800',
    iconName: 'Network',
    language: 'English',
    certificateAvailable: true,
    outcomes: [
      'Analyze time and space complexity with Big-O notation',
      'Implement Trees, Binary Search Trees, Heaps, and Graphs',
      'Master Dynamic Programming & Greedy algorithm paradigms',
      'Crack FAANG & top tier corporate technical rounds'
    ],
    prerequisites: ['Proficiency in at least one programming language (Python, C++, Java)'],
    skillsGained: ['Data Structures', 'Algorithms', 'Dynamic Programming', 'Graph Theory', 'Big-O'],
    modules: generateDefaultModules('Complete DSA')
  },
  {
    id: 'c4',
    title: 'SQL Essentials',
    description: 'Learn database design, complex joins, indexing, subqueries, and query optimization for backend developer and analyst assessments.',
    about: 'Master relational database querying with SQL. Learn to write performant SELECT queries, subqueries, window functions, and database schema normalizations.',
    instructor: 'Elena Rostova',
    duration: '4.0 hrs',
    durationCategory: 'short',
    difficulty: 'Beginner',
    rating: 4.75,
    studentsEnrolled: 2910,
    progress: 90,
    category: 'SQL',
    gradient: 'from-emerald-500 to-teal-700',
    iconName: 'Database',
    language: 'English',
    certificateAvailable: true,
    outcomes: [
      'Write complex SQL JOINs, GROUP BY aggregations, and CTEs',
      'Understand Database Normalization (1NF to 3NF)',
      'Optimize query execution using Indexing strategies',
      'Solve SQL interview test cases live'
    ],
    prerequisites: ['None. Beginners welcome.'],
    skillsGained: ['SQL', 'PostgreSQL', 'Database Design', 'Query Optimization', 'Joins'],
    modules: generateDefaultModules('SQL Essentials')
  },
  {
    id: 'c5',
    title: 'Machine Learning Basics',
    description: 'Introduction to Supervised Learning, Regression, Classification algorithms, Scikit-Learn, and Python data preprocessing techniques.',
    about: 'Explore fundamental Machine Learning algorithms, predictive modeling techniques, feature scaling, and evaluation metrics used in AI placement assessments.',
    instructor: 'Dr. Michael Chang',
    duration: '12.5 hrs',
    durationCategory: 'medium',
    difficulty: 'Intermediate',
    rating: 4.85,
    studentsEnrolled: 3150,
    progress: 0,
    category: 'AI/ML',
    gradient: 'from-pink-500 to-rose-700',
    iconName: 'Brain',
    language: 'English',
    certificateAvailable: true,
    outcomes: [
      'Implement Linear Regression, Decision Trees, and Random Forests',
      'Preprocess datasets with Pandas, NumPy, and Scikit-Learn',
      'Evaluate model performance using Confusion Matrix & ROC curves'
    ],
    prerequisites: ['Basic Python knowledge and basic Linear Algebra / Statistics'],
    skillsGained: ['Machine Learning', 'Python', 'Scikit-Learn', 'Pandas', 'Data Science'],
    modules: generateDefaultModules('Machine Learning Basics')
  },
  {
    id: 'c6',
    title: 'React Fundamentals',
    description: 'Build modern responsive UIs with React 19, Hooks, Context API, state management, component lifecycles, and Tailwind CSS integration.',
    about: 'Learn component-driven web development with modern React. Master state hooks, effect hooks, context management, and responsive styling.',
    instructor: 'Jessica Lin',
    duration: '8.5 hrs',
    durationCategory: 'medium',
    difficulty: 'Beginner',
    rating: 4.9,
    studentsEnrolled: 5240,
    progress: 60,
    category: 'Frontend',
    gradient: 'from-sky-500 to-blue-700',
    iconName: 'Layout',
    language: 'English',
    certificateAvailable: true,
    outcomes: [
      'Build reusable single-page applications with React',
      'Manage complex application state using Hooks & Context API',
      'Integrate REST APIs and render dynamic user interfaces'
    ],
    prerequisites: ['Basic HTML, CSS, and JavaScript (ES6+)'],
    skillsGained: ['React 19', 'JavaScript ES6+', 'Tailwind CSS', 'State Management', 'JSX'],
    modules: generateDefaultModules('React Fundamentals')
  },
  {
    id: 'c7',
    title: 'Cloud Computing',
    description: 'Explore AWS core services, EC2, S3, IAM, Serverless architecture, and cloud deployment pipelines essential for DevOps & SRE roles.',
    about: 'Understand cloud infrastructure paradigms. Gain hands-on exposure to AWS EC2 instances, S3 storage buckets, serverless Lambda functions, and IAM security.',
    instructor: 'David Miller',
    duration: '18 hrs',
    durationCategory: 'long',
    difficulty: 'Intermediate',
    rating: 4.7,
    studentsEnrolled: 1890,
    progress: 15,
    category: 'Cloud',
    gradient: 'from-cyan-500 to-blue-600',
    iconName: 'Cloud',
    language: 'English',
    certificateAvailable: true,
    outcomes: [
      'Deploy applications to AWS cloud infrastructure',
      'Configure Security Groups, IAM Policies, and VPCs',
      'Understand Cloud Architecture and Serverless Computing'
    ],
    prerequisites: ['Basic Linux command-line knowledge'],
    skillsGained: ['AWS', 'Cloud Architecture', 'EC2 & S3', 'DevOps', 'Serverless'],
    modules: generateDefaultModules('Cloud Computing')
  },
  {
    id: 'c8',
    title: 'Operating Systems',
    description: 'Master Process Scheduling, Memory Management, Paging, Deadlocks, and Virtualization principles tested in core CS technical rounds.',
    about: 'A core computer science fundamental course explaining process synchronization, semaphores, CPU scheduling algorithms, and memory paging.',
    instructor: 'Prof. Alan Turing',
    duration: '10 hrs',
    durationCategory: 'medium',
    difficulty: 'Intermediate',
    rating: 4.8,
    studentsEnrolled: 4120,
    progress: 0,
    category: 'Backend',
    gradient: 'from-slate-700 to-slate-900',
    iconName: 'Cpu',
    language: 'English',
    certificateAvailable: true,
    outcomes: [
      'Master CPU scheduling algorithms (FCFS, SJF, Round-Robin)',
      'Understand Deadlock conditions, prevention, and Banker algorithm',
      'Grasp Virtual Memory, Page replacement algorithms, and Thrashing'
    ],
    prerequisites: ['Basic understanding of C or C++ programming'],
    skillsGained: ['Operating Systems', 'Memory Management', 'Process Scheduling', 'Concurrency', 'Linux'],
    modules: generateDefaultModules('Operating Systems')
  },
  {
    id: 'c9',
    title: 'Computer Networks',
    description: 'Understand TCP/IP layers, HTTP/HTTPS, DNS routing, Socket programming, and network security protocols for software engineer technical rounds.',
    about: 'Deepen your knowledge of network communication protocols. Learn how data moves across the internet from application layer HTTP requests down to network IP routing.',
    instructor: 'Marcus Vance',
    duration: '9 hrs',
    durationCategory: 'medium',
    difficulty: 'Intermediate',
    rating: 4.65,
    studentsEnrolled: 3410,
    progress: 0,
    category: 'Backend',
    gradient: 'from-violet-600 to-purple-800',
    iconName: 'Wifi',
    language: 'English',
    certificateAvailable: true,
    outcomes: [
      'Understand OSI and TCP/IP 4-layer network models',
      'Explain HTTP/1.1 vs HTTP/2 vs HTTP/3, TLS handshakes',
      'Master Socket programming and DNS lookup sequences'
    ],
    prerequisites: ['Basic Computer Systems understanding'],
    skillsGained: ['Computer Networks', 'TCP/IP', 'HTTP/HTTPS', 'DNS', 'Network Security'],
    modules: generateDefaultModules('Computer Networks')
  },
  {
    id: 'c10',
    title: 'DBMS Essentials',
    description: 'Relational Model, Normalization (1NF to BCNF), ACID Properties, Transactions, and ER Diagram mapping for software developer rounds.',
    about: 'Comprehensive Database Management System theory and practical SQL schema design tailored for technical interviews.',
    instructor: 'Elena Rostova',
    duration: '3.5 hrs',
    durationCategory: 'short',
    difficulty: 'Beginner',
    rating: 4.85,
    studentsEnrolled: 3890,
    progress: 50,
    category: 'SQL',
    gradient: 'from-teal-600 to-emerald-800',
    iconName: 'Layers',
    language: 'English',
    certificateAvailable: true,
    outcomes: [
      'Design Entity-Relationship (ER) diagrams into relational schemas',
      'Perform database normalization up to BCNF',
      'Master Transaction management and Concurrency Control (2PL)'
    ],
    prerequisites: ['Basic SQL concepts'],
    skillsGained: ['DBMS', 'Database Normalization', 'Transactions & ACID', 'ER Diagrams', 'Data Modeling'],
    modules: generateDefaultModules('DBMS Essentials')
  },
  {
    id: 'c11',
    title: 'Aptitude Preparation',
    description: 'Shortcut tricks for Quantitative Reasoning, Logical Deduction, Data Interpretation, and Verbal Ability tests used in campus screening rounds.',
    about: 'Crack campus placement screening aptitude exams with speed and accuracy using mental math shortcuts, logical reasoning patterns, and time-management techniques.',
    instructor: 'Rohan Sharma',
    duration: '16 hrs',
    durationCategory: 'long',
    difficulty: 'Beginner',
    rating: 4.9,
    studentsEnrolled: 9200,
    progress: 85,
    category: 'Aptitude',
    gradient: 'from-amber-500 to-orange-600',
    iconName: 'Calculator',
    language: 'English',
    certificateAvailable: true,
    outcomes: [
      'Solve speed math & percentage/profit problems in under 30 seconds',
      'Master Logical deduction, Syllogisms, and Blood relation puzzles',
      'Interpret complex charts and data tables under test pressure'
    ],
    prerequisites: ['High school level mathematics'],
    skillsGained: ['Quantitative Aptitude', 'Logical Reasoning', 'Data Interpretation', 'Problem Solving'],
    modules: generateDefaultModules('Aptitude Preparation')
  },
  {
    id: 'c12',
    title: 'Interview Preparation',
    description: 'Systematic guide to Behavioral Interviews, STAR method response crafting, resume highlights, and mock technical interview simulations.',
    about: 'Prepare for non-technical, behavioral, and managerial placement interview rounds with structured answer framing techniques and corporate communication skills.',
    instructor: 'Dr. Aris Vance',
    duration: '4.8 hrs',
    durationCategory: 'short',
    difficulty: 'Advanced',
    rating: 4.95,
    studentsEnrolled: 6730,
    progress: 10,
    category: 'Aptitude',
    gradient: 'from-rose-600 to-pink-700',
    iconName: 'UserCheck',
    language: 'English',
    certificateAvailable: true,
    outcomes: [
      'Structure behavioral answers using the STAR method',
      'Answer "Tell me about yourself" and scenario questions with impact',
      'Handle salary negotiation and corporate etiquette professionally'
    ],
    prerequisites: ['An updated resume draft'],
    skillsGained: ['Interview Prep', 'STAR Method', 'Soft Skills', 'Communication', 'Career Strategy'],
    modules: generateDefaultModules('Interview Preparation')
  }
];

export const getCourseById = (id) => {
  return coursesData.find((course) => course.id === id) || coursesData[0];
};

export const getRelatedCourses = (currentId, category) => {
  const sameCategory = coursesData.filter(c => c.id !== currentId && c.category === category);
  if (sameCategory.length >= 3) {
    return sameCategory.slice(0, 3);
  }
  const remaining = coursesData.filter(c => c.id !== currentId && c.category !== category);
  return [...sameCategory, ...remaining].slice(0, 3);
};
