import React, { useState } from 'react';
import { ChevronDown, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQItem = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className="border-b border-slate-100 last:border-b-0 py-5">
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between text-left py-2 font-heading font-semibold text-slate-800 hover:text-primary transition-colors focus:outline-none group"
      >
        <span className="text-base sm:text-lg pr-4">{question}</span>
        <div className={`w-8 h-8 rounded-full border border-slate-205 flex items-center justify-center text-slate-400 group-hover:text-primary group-hover:border-primary/30 transition-all duration-300 ${
          isOpen ? 'rotate-180 bg-primary/5 text-primary border-primary/20' : 'bg-slate-50'
        }`}>
          <ChevronDown className="h-4 w-4" />
        </div>
      </button>
      
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="text-slate-600 font-sans text-sm sm:text-base leading-relaxed pt-2 pb-4 pr-12 text-slate-600">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqData = [
    {
      question: 'What is EVOLVA?',
      answer: 'EVOLVA is an intelligent, integrated SaaS learning and placement preparation platform. By combining AI analysis of your resume and technical capability profile, EVOLVA curates customized learning modules, conducts conversational AI interview dry-runs, and tracks placement probabilities for target tech companies.',
    },
    {
      question: 'How does AI resume analysis work?',
      answer: 'Our analyzer uses natural language processing models to scan your resume. It parses content formatting, sections, project descriptions, and technical keywords. It cross-references your resume with actual applicant tracking systems (ATS) guidelines and calculates a custom compatibility score alongside specific, module-by-module feedback.',
    },
    {
      question: 'Can I prepare for specific companies?',
      answer: 'Yes! EVOLVA aggregates recruitment patterns, hiring structures, and question archives from major global tech institutions, including FAANG and top product startups. You configure your profile for specific companies to focus your learning metrics, mock interviews, and assessment standards accordingly.',
    },
    {
      question: 'Will I receive certificates?',
      answer: 'Absolutely. Upon course completion, milestone diagnostics, or masterclass graduation, you receive verifiable technical badges and completion certificates that can be instantly synced with your LinkedIn profile or embedded inside your resume.',
    },
    {
      question: 'Is placement prediction accurate?',
      answer: 'Our placement prediction algorithm utilizes historical training models containing thousands of student placement journeys. It calculates probability scores based on core competencies, resume scores, interview assessment scores, and dynamic problem-solving metrics, serving as a highly reliable benchmark for your hiring readiness.',
    },
  ];

  const handleToggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section 
      id="faq" 
      className="py-24 bg-white relative overflow-hidden"
    >
      {/* Decorative Blob */}
      <div className="absolute bottom-10 right-[-10%] w-[350px] h-[350px] bg-secondary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/5 border border-accent/10 text-accent text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="h-3 w-3" />
            <span>Support</span>
          </div>
          
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight leading-tight mb-4">
            Frequently Asked Questions
          </h2>
          
          <p className="text-lg text-slate-650 font-sans text-slate-600">
            Got questions about how EVOLVA helps you accelerate your placement prep? We have answers.
          </p>
        </div>

        {/* FAQ Accordion List Card */}
        <motion.div 
          viewport={{ once: true, margin: '-50px' }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-slate-50/50 border border-slate-100 rounded-3xl p-6 sm:p-10 shadow-sm"
        >
          {faqData.map((item, index) => (
            <FAQItem
              key={index}
              question={item.question}
              answer={item.answer}
              isOpen={activeIndex === index}
              onClick={() => handleToggle(index)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
