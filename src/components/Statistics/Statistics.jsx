import React, { useState, useEffect, useRef } from 'react';
import { Users, BookOpen, GraduationCap, Video, BrainCircuit, ShieldCheck, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const CountUp = ({ to, duration = 1500, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    let start = 0;
    const end = parseFloat(to);
    if (isNaN(end)) return;

    const startTime = performance.now();

    const updateCount = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease out quad formula
      const easeProgress = progress * (2 - progress);
      const currentVal = Math.floor(easeProgress * end);

      setCount(currentVal);

      if (progress < 1) {
        requestAnimationFrame(updateCount);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(updateCount);
  }, [hasStarted, to, duration]);

  const formatNumber = (num) => {
    return num.toLocaleString();
  };

  return <span ref={elementRef}>{formatNumber(count)}{suffix}</span>;
};

const Statistics = () => {
  const statsList = [
    {
      icon: <Users className="h-5 w-5" />,
      title: 'Active Students',
      target: '25000',
      suffix: '+',
      description: 'Learners preparing for placements.',
    },
    {
      icon: <BookOpen className="h-5 w-5" />,
      title: 'Learning Courses',
      target: '150',
      suffix: '+',
      description: 'Skill programs curated from experts.',
    },
    {
      icon: <ShieldCheck className="h-5 w-5" />,
      title: 'Resume Analyses',
      target: '42000',
      suffix: '+',
      description: 'Resumes parsed and score-optimized.',
    },
    {
      icon: <Video className="h-5 w-5" />,
      title: 'Mock Interviews',
      target: '18000',
      suffix: '+',
      description: 'AI verbal diagnostics completed.',
    },
    {
      icon: <BrainCircuit className="h-5 w-5" />,
      title: 'Placement Predictions',
      target: '35000',
      suffix: '+',
      description: 'Offer probability scans computed.',
    },
    {
      icon: <GraduationCap className="h-5 w-5" />,
      title: 'Success Rate',
      target: '96',
      suffix: '%',
      description: 'Students locked into desired roles.',
    },
  ];

  return (
    <section 
      id="statistics" 
      className="py-20 relative overflow-hidden bg-slate-900 text-white"
    >
      {/* Background gradients */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-[350px] h-[350px] bg-primary/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[350px] h-[350px] bg-secondary/15 rounded-full blur-[120px]" />
        
        {/* Gridded overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#334155_1px,transparent_1px),linear-gradient(to_bottom,#334155_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-15" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-primary text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="h-3 w-3 text-secondary" />
            <span>Operational Scale</span>
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl tracking-tight leading-tight text-white mb-4">
            EVOLVA in Numbers
          </h2>
          <p className="text-sm sm:text-base text-slate-400 font-sans">
            Metrics tracking active preparation milestones completed by university nodes worldwide.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-6 sm:gap-8">
          {statsList.map((stat, index) => (
            <motion.div
              key={index}
              viewport={{ once: true, margin: '-50px' }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="glass-panel-dark rounded-3xl p-5 border border-white/5 text-center flex flex-col items-center justify-between min-h-[180px] hover:border-white/15 transition-all duration-300 hover:scale-[1.02]"
            >
              {/* Icon */}
              <div className="w-10 h-10 rounded-xl bg-white/5 text-primary flex items-center justify-center mb-4">
                {stat.icon}
              </div>

              {/* Number */}
              <div>
                <span className="block font-heading font-extrabold text-2xl sm:text-3xl text-white tracking-tight mb-1">
                  <CountUp to={stat.target} suffix={stat.suffix} />
                </span>
                <span className="block font-heading font-semibold text-xs text-slate-350 text-slate-200">
                  {stat.title}
                </span>
              </div>

              {/* Description */}
              <p className="text-[10px] text-slate-400 font-sans mt-3 leading-normal max-w-[120px] mx-auto">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Statistics;
