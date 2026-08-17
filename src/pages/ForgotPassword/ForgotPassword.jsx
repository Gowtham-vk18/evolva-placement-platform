import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, CheckCircle2, ChevronLeft, Sparkles, KeyRound } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import AuthCard from '../../components/Authentication/AuthCard/AuthCard';
import InputField from '../../components/Authentication/InputField/InputField';

// Validation Schema
const forgotPasswordSchema = z.object({
  email: z.string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
});

const ForgotPassword = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(forgotPasswordSchema),
    mode: 'onTouched',
  });

  const onSubmit = (data) => {
    setIsSubmitting(true);
    // Simulate sending reset email
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);
    }, 1500);
  };

  return (
    <AuthCard>
      <div className="flex flex-col font-sans select-none">
        
        {/* Back Link */}
        <Link 
          to="/login"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 mb-6 w-max self-start transition-colors"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Back to Sign In</span>
        </Link>

        {/* Success State Visual Banner */}
        <AnimatePresence mode="wait">
          {success ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="text-center py-4 flex flex-col items-center"
            >
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-5">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h3 className="font-heading font-extrabold text-xl text-slate-900 tracking-tight">
                Reset Link Sent
              </h3>
              <p className="text-sm font-medium text-slate-500 mt-3 max-w-xs leading-relaxed">
                If this email exists in our records, a secure password reset link has been sent to your inbox.
              </p>
              <div className="mt-8 w-full">
                <Link
                  to="/login"
                  className="block w-full py-3.5 bg-slate-50 hover:bg-slate-100/80 border border-slate-205 text-slate-700 font-bold text-sm rounded-xl transition-all"
                >
                  Return to Sign In
                </Link>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Header Title info */}
              <div className="mb-8 text-center sm:text-left">
                <h2 className="font-heading font-extrabold text-2xl text-slate-900 tracking-tight flex items-center justify-center sm:justify-start gap-2">
                  Reset Password
                  <KeyRound className="h-5 w-5 text-accent animate-pulse" />
                </h2>
                <p className="text-sm font-medium text-slate-500 mt-1">
                  Enter your email address and we'll send you link instructions.
                </p>
              </div>

              {/* Form elements */}
              <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
                <InputField
                  label="Email Address"
                  name="email"
                  type="email"
                  placeholder="name@college.edu"
                  icon={<Mail />}
                  error={errors.email}
                  disabled={isSubmitting}
                  required
                  {...register('email')}
                />

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 bg-gradient-to-r from-primary to-secondary hover:from-primary/95 hover:to-secondary/95 text-white font-bold text-sm rounded-xl shadow-lg shadow-primary/10 hover:shadow-primary/20 transition-all duration-200 hover:scale-[1.01] active:scale-[0.99] cursor-pointer flex items-center justify-center gap-2 disabled:bg-slate-350 disabled:from-slate-350 disabled:to-slate-350 disabled:shadow-none disabled:pointer-events-none"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <span>Send Reset Link</span>
                  )}
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </AuthCard>
  );
};

export default ForgotPassword;
