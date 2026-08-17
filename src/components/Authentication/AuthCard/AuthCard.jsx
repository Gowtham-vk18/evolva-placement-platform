import React from 'react';
import { motion } from 'framer-motion';

const AuthCard = ({ children, className = '' }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 15 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: 15 }}
      transition={{ duration: 0.4, type: 'spring', damping: 25, stiffness: 200 }}
      className={`w-full max-w-[480px] bg-white border border-slate-100 rounded-3xl p-6 sm:p-10 shadow-2xl shadow-slate-200/40 relative z-10 ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default AuthCard;
