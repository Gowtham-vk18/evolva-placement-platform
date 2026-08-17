import React from 'react';
import { Star, Quote, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const Testimonials = () => {
  const testimonialsList = [
    {
      name: 'Aditya Sen',
      college: 'Dr. A.P.J. Abdul Kalam Technical University (AKTU)',
      review: 'EVOLVA completely restructured my approach to tech interviews. The mock interview engine gave me critical structural feedback, and the resume scanner scored me to 92%. Locked in a Senior Associate Placement at tech majors!',
      rating: 5,
      avatarColor: 'from-blue-500 to-indigo-500',
    },
    {
      name: 'Pooja Hegde',
      college: 'Vellore Institute of Technology (VIT)',
      review: 'The skill gap analyzer is pure magic. It highlighted the exact backend modules I was missing for Product Engineer roles, and built a custom course playlist that got me ready. Highly accurate placement forecasting!',
      rating: 5,
      avatarColor: 'from-purple-500 to-pink-500',
    },
    {
      name: 'Rohan Sharma',
      college: 'Birla Institute of Technology and Science (BITS), Pilani',
      review: 'A game changer for college campuses. Transitioned from zero mock practice to absolute confidence. The AI simulated exactly the behavioral questions that were asked in my Microsoft context interview. Highly recommended!',
      rating: 5,
      avatarColor: 'from-emerald-500 to-teal-500',
    },
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: (custom) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        delay: custom * 0.15,
        ease: 'easeOut',
      },
    }),
  };

  return (
    <section 
      id="testimonials" 
      className="py-24 bg-slate-50 relative overflow-hidden"
    >
      {/* Decorative Blob */}
      <div className="absolute top-1/2 left-[-10%] w-[350px] h-[350px] rounded-full bg-gradient-to-tr from-secondary/5 to-primary/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/5 border border-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="h-3 w-3" />
            <span>Success Stories</span>
          </div>
          
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight leading-tight mb-4">
            Real Placements. Real Feedback.
          </h2>
          
          <p className="text-lg text-slate-650 font-sans text-slate-655 text-slate-600">
            Hear from students who converted their career aspirations into actual dream placements.
          </p>
        </div>

        {/* Testimonial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonialsList.map((test, index) => (
            <motion.div
              key={index}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="bg-white rounded-3xl p-8 border border-slate-100/80 shadow-sm hover:shadow-xl hover:shadow-slate-200/40 transition-all duration-300 flex flex-col justify-between relative group"
            >
              {/* Quote Decorative Icon */}
              <Quote className="absolute top-6 right-8 h-10 w-10 text-slate-100 group-hover:text-primary/10 transition-colors pointer-events-none" />

              <div>
                {/* 5-Star Rating */}
                <div className="flex items-center gap-1 mb-6 text-amber-400">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="h-4.5 w-4.5 fill-current" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-slate-600 font-sans text-sm leading-relaxed mb-8 italic">
                  "{test.review}"
                </p>
              </div>

              {/* Student Identification Profile */}
              <div className="flex items-center gap-4 pt-6 border-t border-slate-50">
                {/* Circle Initials Gradient Avatar */}
                <div className={`w-12 h-12 rounded-full bg-gradient-to-tr ${test.avatarColor} text-white flex items-center justify-center font-heading font-bold text-sm shadow-md`}>
                  {test.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h4 className="font-heading font-bold text-slate-800 text-sm">
                    {test.name}
                  </h4>
                  <p className="text-[11px] text-slate-400 font-sans font-medium line-clamp-1">
                    {test.college}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
