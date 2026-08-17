import React from 'react';
import { ChevronDown, ArrowRight, Play, Sparkles, Files, Briefcase, GraduationCap, BrainCircuit, LineChart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Hero = () => {
  const handleScrollToFeatures = () => {
    const targetElement = document.querySelector('#features');
    if (targetElement) {
      const offset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden bg-white"
    >
      {/* Background gradients and blob elements */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {/* Top-Right Soft Purple Glow */}
        <div className="absolute top-0 right-0 w-[50vw] h-[50vw] max-w-[600px] rounded-full bg-gradient-to-br from-secondary/10 to-primary/5 blur-[100px]" />
        
        {/* Center-Left Soft Cyan Glow */}
        <div className="absolute top-1/3 left-[-10%] w-[40vw] h-[40vw] max-w-[500px] rounded-full bg-gradient-to-br from-accent/10 to-primary/5 blur-[80px]" />
        
        {/* Subtle decorative grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-30 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        {/* Hero Left Content */}
        <div className="lg:col-span-7 text-center lg:text-left flex flex-col items-center lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/5 border border-primary/10 text-primary text-xs font-semibold mb-6"
          >
            <Sparkles className="h-3.5 w-3.5 animate-pulse" />
            <span>Next-Gen Placement Intelligence Platform</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight text-slate-900 leading-[1.1] mb-6"
          >
            Transform Your{' '}
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Skills
            </span>{' '}
            into Career Success with AI
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-slate-600 font-sans max-w-xl mb-8 leading-relaxed"
          >
            AI-powered placement preparation platform providing personalized learning path design, automated resume analysis, interactive mock interviews, skill gap assessments, and placement probability predictions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <Link to="/register" className="w-full sm:w-auto font-sans font-semibold bg-gradient-to-r from-primary to-secondary text-white py-3.5 px-8 rounded-2xl shadow-xl shadow-primary/20 hover:shadow-primary/30 transition-all duration-300 hover:scale-[1.03] flex items-center justify-center gap-2 group">
              Get Started Free
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <button className="w-full sm:w-auto font-sans font-semibold bg-slate-50 hover:bg-slate-100/80 text-slate-800 py-3.5 px-8 border border-slate-200/80 rounded-2xl transition-all duration-300 flex items-center justify-center gap-2 group">
              <Play className="h-4.5 w-4.5 text-secondary group-hover:scale-110 transition-transform" />
              Learn More
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-12 flex items-center gap-6 text-slate-500 text-xs font-semibold uppercase tracking-wider"
          >
            <span>Trusted by Tech Students</span>
            <div className="h-px w-12 bg-slate-200" />
            <span>AI-Driven Analysis</span>
          </motion.div>
        </div>

        {/* Hero Right Media */}
        <div className="lg:col-span-5 relative flex items-center justify-center mt-10 lg:mt-0">
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative w-full max-w-[440px] aspect-square flex items-center justify-center"
          >
            {/* Core Interactive Center AI Element */}
            <div className="absolute w-[240px] h-[240px] rounded-full bg-gradient-to-tr from-primary to-secondary opacity-20 blur-3xl animate-pulse-subtle" />
            
            {/* Ring Decoration */}
            <div className="absolute inset-0 rounded-full border border-dashed border-slate-200/80 animate-[spin_120s_linear_infinite]" />
            <div className="absolute inset-8 rounded-full border border-slate-100 animate-[spin_60s_linear_infinite]" />

            {/* Central Dashboard Card */}
            <div className="relative z-10 glass-panel shadow-2xl rounded-3xl p-6 border border-white/60 w-[300px] h-[340px] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-400" />
                    <span className="w-3 h-3 rounded-full bg-yellow-400" />
                    <span className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                    AI Active
                  </span>
                </div>

                <div className="border border-slate-100 rounded-xl p-3 bg-white/60 mb-3">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[11px] font-bold text-slate-700">Interview Score</span>
                    <span className="text-[11px] font-extrabold text-accent">88%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-accent h-full rounded-full" style={{ width: '88%' }} />
                  </div>
                </div>

                <div className="border border-slate-100 rounded-xl p-3 bg-white/60">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[11px] font-bold text-slate-700">Placement Prediction</span>
                    <span className="text-[11px] font-extrabold text-primary">Highly Likely</span>
                  </div>
                  <div className="flex items-center gap-1.5 mt-2">
                    <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
                    <span className="text-[10px] text-slate-500">Tier-1 Companies Matching</span>
                  </div>
                </div>
              </div>

              {/* Progress Chart Simulation */}
              <div className="mt-4 pt-3 border-t border-slate-100">
                <span className="text-[10px] font-bold text-slate-400 block mb-2">CAREER DYNAMICS</span>
                <div className="flex items-end justify-between h-14 px-1 gap-1">
                  <div className="bg-primary/30 w-full rounded-t-sm h-[30%]" />
                  <div className="bg-primary/50 w-full rounded-t-sm h-[40%]" />
                  <div className="bg-secondary/40 w-full rounded-t-sm h-[60%]" />
                  <div className="bg-secondary/80 w-full rounded-t-sm h-[80%]" />
                  <div className="bg-gradient-to-t from-primary to-accent w-full rounded-t-sm h-[100%]" />
                </div>
              </div>
            </div>

            {/* Floating Node 1: Resume Scanning */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute top-4 -left-6 z-20 glass-panel shadow-lg rounded-2xl p-3.5 flex items-center gap-3 border border-white/80 w-[160px]"
            >
              <div className="bg-accent/10 p-2 rounded-xl text-accent">
                <Files className="h-5 w-5" />
              </div>
              <div>
                <span className="text-[10px] font-medium text-slate-400 block">Resume Score</span>
                <span className="text-sm font-bold text-slate-800">92 / 100</span>
              </div>
            </motion.div>

            {/* Floating Node 2: Learning Courses */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
              className="absolute -bottom-2 -left-8 z-20 glass-panel shadow-lg rounded-2xl p-3.5 flex items-center gap-3 border border-white/80 w-[170px]"
            >
              <div className="bg-primary/10 p-2 rounded-xl text-primary">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <span className="text-[10px] font-medium text-slate-400 block">Next Course</span>
                <span className="text-xs font-bold text-slate-800 truncate block max-w-[100px]">System Design</span>
              </div>
            </motion.div>

            {/* Floating Node 3: AI Predictor */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="absolute top-1/3 -right-16 z-20 glass-panel shadow-lg rounded-2xl p-3.5 flex items-center gap-3 border border-white/80 w-[165px]"
            >
              <div className="bg-secondary/10 p-2 rounded-xl text-secondary">
                <BrainCircuit className="h-5 w-5" />
              </div>
              <div>
                <span className="text-[10px] font-medium text-slate-400 block">Skills Scanned</span>
                <span className="text-sm font-bold text-slate-800">14 Core Skills</span>
              </div>
            </motion.div>

            {/* Floating Icons */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
              className="absolute top-0 right-10 z-0 bg-white/70 p-2 rounded-full border border-slate-100 shadow-sm"
            >
              <LineChart className="h-4.5 w-4.5 text-slate-400" />
            </motion.div>
            
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
              className="absolute bottom-6 right-2 z-0 bg-white/70 p-2.5 rounded-full border border-slate-100 shadow-sm"
            >
              <Briefcase className="h-4.5 w-4.5 text-slate-400" />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5">
        <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase">Discover more</span>
        <button
          onClick={handleScrollToFeatures}
          className="bg-white hover:bg-slate-50 border border-slate-200/80 shadow-md p-2.5 rounded-full text-slate-500 hover:text-primary transition-all duration-300 hover:scale-105 cursor-pointer"
          aria-label="Scroll to features"
        >
          <ChevronDown className="h-5 w-5 animate-bounce" />
        </button>
      </div>
    </section>
  );
};

export default Hero;
