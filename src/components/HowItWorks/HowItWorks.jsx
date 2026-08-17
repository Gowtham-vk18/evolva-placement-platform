import React from 'react';
import { UserPlus, FileSearch, GraduationCap, Video, Award, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';

const HowItWorks = () => {
  const stepsList = [
    {
      step: '01',
      icon: <UserPlus className="h-6 w-6" />,
      title: 'Register Profile',
      description: 'Create your account and select your target career paths, desired tech roles, and dream companies to customize the AI algorithm.',
      color: 'border-blue-200 text-blue-600 bg-blue-50/50',
    },
    {
      step: '02',
      icon: <FileSearch className="h-6 w-6" />,
      title: 'Analyze Resume',
      description: 'Upload your current resume. The AI scanner reviews content distribution, structural parsing, keywords, and ATS readiness.',
      color: 'border-emerald-200 text-emerald-600 bg-emerald-50/50',
    },
    {
      step: '03',
      icon: <GraduationCap className="h-6 w-6" />,
      title: 'Learn Recommended Skills',
      description: 'Dive into personalized learning programs generated directly based on the gaps identified in your skills assessment.',
      color: 'border-amber-200 text-amber-600 bg-amber-50/50',
    },
    {
      step: '04',
      icon: <Video className="h-6 w-6" />,
      title: 'Practice Face-to-Face',
      description: 'Conduct simulated mock interviews. AI tracks your answers, delivery metrics, keywords, and outputs a complete diagnostic report.',
      color: 'border-purple-200 text-purple-600 bg-purple-50/50',
    },
    {
      step: '05',
      icon: <Award className="h-6 w-6" />,
      title: 'Get Placement Ready',
      description: 'Receive matching job profiles, predictive probability updates, and unlock direct channels to recruiters looking for your skill profile.',
      color: 'border-rose-200 text-rose-600 bg-rose-50/50',
    },
  ];

  return (
    <section 
      id="how-it-works" 
      className="py-24 bg-white relative overflow-hidden"
    >
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-[20%] left-[-15%] w-[400px] h-[400px] rounded-full bg-gradient-to-br from-primary/5 to-secondary/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-15%] w-[400px] h-[400px] rounded-full bg-gradient-to-br from-accent/5 to-primary/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/5 border border-secondary/10 text-secondary text-xs font-semibold uppercase tracking-wider mb-4">
            <span>Roadmap</span>
          </div>
          
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight leading-tight mb-4">
            How EVOLVA Works
          </h2>
          
          <p className="text-lg text-slate-600 font-sans">
            Follow a proven, structured process that translates preparation checkpoints into direct placement results.
          </p>
        </div>

        {/* Timeline Path Container */}
        <div className="relative">
          {/* Central Connecting Vertical Line (Desktop only) */}
          <div className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-0.5 bg-slate-100 hidden lg:block" />

          {/* Steps */}
          <div className="flex flex-col gap-12 lg:gap-16">
            {stepsList.map((step, index) => {
              const isEven = index % 2 === 0;

              return (
                <div 
                  key={index}
                  className="flex flex-col lg:flex-row items-center justify-between w-full relative"
                >
                  {/* Timeline Badge (Desktop) */}
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 hidden lg:flex items-center justify-center">
                    <motion.div 
                      viewport={{ once: true }}
                      initial={{ scale: 0.8, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className="w-12 h-12 rounded-full bg-white border-2 border-slate-200/80 shadow-md flex items-center justify-center text-sm font-bold text-slate-700"
                    >
                      {step.step}
                    </motion.div>
                  </div>

                  {/* Left Column Spacer or Card depending on index parity */}
                  <div className={`w-full lg:w-[45%] flex ${isEven ? 'justify-end' : 'justify-start lg:order-2'}`}>
                    <motion.div
                      viewport={{ once: true, margin: '-50px' }}
                      initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, type: 'spring', bounce: 0.2 }}
                      className="w-full bg-slate-50 border border-slate-100 hover:border-slate-200 rounded-3xl p-8 shadow-sm hover:shadow-md transition-all duration-300 relative group"
                    >
                      {/* Floating Step Number for Mobile */}
                      <span className="lg:hidden absolute top-4 right-4 text-3xl font-extrabold text-slate-200/80">
                        {step.step}
                      </span>

                      {/* Icon */}
                      <div className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-6 shadow-2vw ${step.color}`}>
                        {step.icon}
                      </div>

                      {/* Title */}
                      <h3 className="font-heading font-bold text-xl text-slate-900 mb-3">
                        {step.title}
                      </h3>

                      {/* Description */}
                      <p className="text-slate-600 font-sans text-sm leading-relaxed">
                        {step.description}
                      </p>
                    </motion.div>
                  </div>

                  {/* Small spacing element for mobile timeline connection layout */}
                  {index < stepsList.length - 1 && (
                    <div className="h-8 lg:hidden flex flex-col items-center justify-center text-slate-350">
                      <ChevronDown className="h-5 w-5 text-slate-300 animate-bounce" />
                    </div>
                  )}

                  {/* Right Column Spacer or Card depending on index parity */}
                  <div className={`w-full lg:w-[45%] hidden lg:block ${isEven ? 'lg:order-2' : ''}`} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
