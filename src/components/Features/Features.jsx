import React from 'react';
import { 
  FileText, 
  Target, 
  BookOpen, 
  Video, 
  Sparkles, 
  BarChart3 
} from 'lucide-react';
import { motion } from 'framer-motion';

const Features = () => {
  const featuresList = [
    {
      icon: <FileText className="h-6 w-6" />,
      title: 'AI Resume Analyzer',
      description: 'Instant structural analysis and ATS compatibility scoring. Receive specific modular advice to optimize your resume for Fortune 500 tech roles.',
      color: 'from-blue-500 to-indigo-500',
      bgColor: 'bg-blue-50',
      accentColor: 'text-blue-600',
    },
    {
      icon: <Target className="h-6 w-6" />,
      title: 'Skill Gap Analysis',
      description: 'Evaluate your skillset against real-time industry demands. Identify missing technical competencies and receive targeted recommendations.',
      color: 'from-emerald-500 to-teal-500',
      bgColor: 'bg-emerald-50',
      accentColor: 'text-emerald-600',
    },
    {
      icon: <BookOpen className="h-6 w-6" />,
      title: 'Learning Courses',
      description: 'Access curated learning paths configured dynamically based on your skill gaps. Track your progress with modular micro-credentials.',
      color: 'from-amber-500 to-orange-500',
      bgColor: 'bg-amber-50',
      accentColor: 'text-amber-600',
    },
    {
      icon: <Video className="h-6 w-6" />,
      title: 'Mock Interviews',
      description: 'Practice virtual interviews with our conversational AI. Receive behavioral assessment, posture feedback, and code structure reviews.',
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-50',
      accentColor: 'text-purple-600',
    },
    {
      icon: <Sparkles className="h-6 w-6" />,
      title: 'Placement Prediction',
      description: 'Machine learning forecasting models process your performance data to predict job offer probability and match you with companies.',
      color: 'from-primary to-secondary',
      bgColor: 'bg-blue-50',
      accentColor: 'text-primary',
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      title: 'Progress Dashboard',
      description: 'Single analytical console visualizing resume score progression, interview history, courseload growth, and mock assessment metrics.',
      color: 'from-rose-500 to-red-500',
      bgColor: 'bg-rose-50',
      accentColor: 'text-rose-600',
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    },
  };

  return (
    <section 
      id="features" 
      className="py-24 bg-slate-50 relative overflow-hidden"
    >
      {/* Decorative Blob */}
      <div className="absolute top-1/2 right-[-10%] w-[350px] h-[350px] rounded-full bg-gradient-to-tr from-accent/5 to-primary/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/5 border border-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-4"
          >
            <Sparkles className="h-3 w-3" />
            <span>Power Features</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight leading-tight mb-4"
          >
            Prepare Smart. Get Hired Faster.
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-slate-650 font-sans text-slate-600"
          >
            Access our integrated ecosystem of AI services designed to build, review, challenge, and certify your path into top-tier tech careers.
          </motion.p>
        </div>

        {/* Feature Cards Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {featuresList.map((feature, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ 
                y: -10, 
                transition: { duration: 0.3 }
              }}
              className="bg-white rounded-3xl p-8 border border-slate-100 hover:border-slate-200/80 shadow-sm hover:shadow-xl hover:shadow-slate-200/40 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Icon Container */}
                <div className={`w-14 h-14 rounded-2xl ${feature.bgColor} flex items-center justify-center ${feature.accentColor} mb-8 group-hover:scale-110 transition-transform duration-300 shadow-sm`}>
                  {feature.icon}
                </div>

                {/* Title */}
                <h3 className="font-heading font-bold text-xl text-slate-900 mb-3 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-slate-600 font-sans text-sm leading-relaxed mb-6">
                  {feature.description}
                </p>
              </div>

              {/* Bottom Card CTA */}
              <div className="pt-4 border-t border-slate-50 flex items-center justify-between text-xs font-semibold text-slate-400 group-hover:text-primary transition-colors">
                <span>EXPLORE MODULE</span>
                <div className="w-6 h-6 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
