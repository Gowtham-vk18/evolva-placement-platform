import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Sparkles, Files, Video, Target, BrainCircuit } from 'lucide-react';
import { motion } from 'framer-motion';

const AuthLayout = () => {
  const highlights = [
    { icon: <Files className="h-4 w-4" />, text: 'Resume ATS Optimizer' },
    { icon: <Video className="h-4 w-4" />, text: 'Conversational Mock Interviews' },
    { icon: <Target className="h-4 w-4" />, text: 'Realtime Skill Gap Analysis' },
    { icon: <BrainCircuit className="h-4 w-4" />, text: 'Placement Prediction Analytics' },
  ];

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-slate-50 font-sans">
      {/* Left Column / Top Section */}
      <div className="lg:w-1/2 bg-gradient-to-tr from-primary via-slate-900 to-secondary text-white relative overflow-hidden flex flex-col justify-between p-6 sm:p-12 lg:p-16">
        
        {/* Soft Background Glares */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[-10%] right-[-10%] w-[300px] h-[300px] bg-accent/20 rounded-full blur-[100px] animate-pulse-subtle" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[350px] h-[350px] bg-primary/20 rounded-full blur-[100px]" />
          {/* Subtle grid */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:3rem_3rem]" />
        </div>

        {/* Top bar with logo */}
        <div className="relative z-10 select-none">
          <Link to="/" className="flex items-center gap-2 group w-max">
            <div className="bg-white/10 backdrop-blur-md p-2 rounded-xl text-white border border-white/10 group-hover:scale-105 transition-transform duration-300">
              <Sparkles className="h-5 w-5 text-accent" />
            </div>
            <span className="font-heading font-bold text-xl tracking-tight text-white">
              EVOLVA
            </span>
          </Link>
        </div>

        {/* Center: Title & Illustration */}
        <div className="relative z-10 my-10 lg:my-0 flex flex-col items-center lg:items-start text-center lg:text-left">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl leading-tight tracking-tight mb-4"
          >
            Welcome to <span className="bg-gradient-to-r from-accent via-blue-300 to-white bg-clip-text text-transparent">EVOLVA</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-slate-350 text-sm sm:text-base text-slate-300 max-w-md mb-8 lg:mb-12 font-medium"
          >
            AI-powered placement preparation platform translating skill improvements into corporate placement credentials.
          </motion.p>

          {/* Interactive Illustration Simulation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative w-full max-w-[340px] aspect-square flex items-center justify-center mb-8 lg:mb-0 select-none"
          >
            {/* Center Glowing Logo */}
            <div className="absolute w-20 h-20 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-lg flex items-center justify-center shadow-xl animate-float-medium z-10">
              <Sparkles className="h-10 w-10 text-accent" />
            </div>
            
            {/* Floating circular glow rings */}
            <div className="absolute w-[200px] h-[200px] rounded-full border border-dashed border-white/15 animate-[spin_40s_linear_infinite]" />
            <div className="absolute w-[280px] h-[280px] rounded-full border border-white/5 animate-[spin_85s_linear_infinite]" />

            {/* Orbiting shapes */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute top-4 left-6 bg-white/5 border border-white/10 backdrop-blur-md py-1.5 px-3 rounded-full text-xs font-semibold flex items-center gap-1.5 shadow-sm"
            >
              <Files className="h-3.5 w-3.5 text-blue-400" />
              <span>Resume Scanner</span>
            </motion.div>
            
            <motion.div 
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
              className="absolute bottom-6 right-2 bg-white/5 border border-white/10 backdrop-blur-md py-1.5 px-3 rounded-full text-xs font-semibold flex items-center gap-1.5 shadow-sm"
            >
              <Target className="h-3.5 w-3.5 text-accent" />
              <span>Skill Evaluator</span>
            </motion.div>

            <motion.div 
              animate={{ y: [0, -12, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute bottom-10 left-0 bg-white/5 border border-white/10 backdrop-blur-md py-1.5 px-3 rounded-full text-xs font-semibold flex items-center gap-1.5 shadow-sm"
            >
              <Video className="h-3.5 w-3.5 text-pink-400" />
              <span>Mock AI Interview</span>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Feature Details List */}
        <div className="relative z-10 hidden sm:flex flex-wrap items-center gap-x-6 gap-y-3 mt-4 justify-center lg:justify-start">
          {highlights.map((h, i) => (
            <div key={i} className="flex items-center gap-2 text-xs font-semibold text-slate-350 text-slate-300">
              <div className="w-5 h-5 rounded-md bg-white/10 flex items-center justify-center text-accent">
                {h.icon}
              </div>
              <span>{h.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right Column / Bottom Form Section */}
      <div className="lg:w-1/2 flex items-center justify-center p-6 sm:p-12 lg:p-16 relative overflow-hidden bg-slate-50 min-h-[500px]">
        {/* Soft Background Glow for Form column */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] bg-primary/5 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-secondary/5 rounded-full blur-[120px]" />
        </div>
        
        {/* Render nested Auth page views (Login/Register/Forgot) within AuthCard */}
        <div className="w-full flex items-center justify-center relative z-10 py-8">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
