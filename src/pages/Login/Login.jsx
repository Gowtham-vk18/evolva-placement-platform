import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, Sparkles, AlertCircle, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import { useAuth } from '../../hooks/useAuth';
import AuthCard from '../../components/Authentication/AuthCard/AuthCard';
import InputField from '../../components/Authentication/InputField/InputField';
import PasswordInput from '../../components/Authentication/PasswordInput/PasswordInput';
import SocialLogin from '../../components/Authentication/SocialLogin/SocialLogin';

// Validation Schema
const loginSchema = z.object({
  email: z.string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
  password: z.string()
    .min(1, 'Password is required')
    .min(8, 'Password must be at least 8 characters'),
  rememberMe: z.boolean().optional(),
});

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { register, handleSubmit, formState: { errors }, watch } = useForm({
    resolver: zodResolver(loginSchema),
    mode: 'onTouched',
  });

  const passwordValue = watch('password', '');

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    setErrorMessage('');
    setSuccessMessage('');
    try {
      await login(data.email, data.password);
      setSuccessMessage('Logged in successfully! Redirecting...');
      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);
    } catch (err) {
      setErrorMessage(err.message || 'Verification failed. Try again.');
      setIsSubmitting(false);
    }
  };

  const handleGoogleLogin = () => {
    setIsSubmitting(true);
    setErrorMessage('');
    setSuccessMessage('');
    setTimeout(async () => {
      try {
        await login('google_user@evolva.ai', 'google_verified_pass');
        setSuccessMessage('Successfully connected with Google!');
        setTimeout(() => {
          navigate('/dashboard');
        }, 1500);
      } catch (err) {
        setErrorMessage('Google authentication failed.');
        setIsSubmitting(false);
      }
    }, 1200);
  };

  return (
    <AuthCard>
      <div className="flex flex-col font-sans select-none">
        
        {/* Card Header info */}
        <div className="mb-8 text-center sm:text-left">
          <h2 className="font-heading font-extrabold text-2xl text-slate-900 tracking-tight flex items-center justify-center sm:justify-start gap-2">
            Sign In
            <Sparkles className="h-5 w-5 text-accent animate-pulse" />
          </h2>
          <p className="text-sm font-medium text-slate-500 mt-1">
            Access your skills profile and resume score dashboards.
          </p>
        </div>

        {/* Notifications / Banners */}
        <AnimatePresence>
          {errorMessage && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl flex items-center gap-2 mb-6 text-sm font-semibold overflow-hidden"
            >
              <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0" />
              <span>{errorMessage}</span>
            </motion.div>
          )}

          {successMessage && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-3 rounded-xl flex items-center gap-2 mb-6 text-sm font-semibold overflow-hidden"
            >
              <CheckCircle2 className="h-5 w-5 text-emerald-500 flex-shrink-0" />
              <span>{successMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Form elements */}
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
          {/* Email input */}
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

          {/* Password input */}
          <PasswordInput
            label="Password"
            name="password"
            placeholder="Type your password"
            error={errors.password}
            disabled={isSubmitting}
            required
            {...register('password')}
          />

          {/* Remember Me / Forgot links */}
          <div className="flex items-center justify-between text-xs font-semibold select-none">
            <label className="flex items-center gap-2 text-slate-600 hover:text-slate-800 cursor-pointer">
              <input
                type="checkbox"
                disabled={isSubmitting}
                className="w-4 h-4 rounded border-slate-300 text-primary focus:ring-4 focus:ring-primary/20 accent-primary"
                {...register('rememberMe')}
              />
              <span>Remember Me</span>
            </label>
            
            <Link 
              to="/forgot-password" 
              className="text-primary hover:text-secondary hover:underline transition-colors"
            >
              Forgot Password?
            </Link>
          </div>

          {/* Action Login button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 bg-gradient-to-r from-primary to-secondary hover:from-primary/95 hover:to-secondary/95 text-white font-bold text-sm rounded-xl shadow-lg shadow-primary/10 hover:shadow-primary/20 transition-all duration-200 hover:scale-[1.01] active:scale-[0.99] cursor-pointer flex items-center justify-center gap-2 disabled:bg-slate-300 disabled:from-slate-350 disabled:to-slate-350 disabled:shadow-none disabled:pointer-events-none"
          >
            {isSubmitting ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <span>Sign In</span>
            )}
          </button>
        </form>

        {/* Social logins */}
        <SocialLogin onClick={handleGoogleLogin} disabled={isSubmitting} />

        {/* Card Footer toggle */}
        <div className="mt-8 text-center text-xs font-semibold text-slate-500">
          <span>Don't have an account? </span>
          <Link 
            to="/register" 
            className="text-primary hover:text-secondary hover:underline transition-colors font-bold"
          >
            Register Now
          </Link>
        </div>

      </div>
    </AuthCard>
  );
};

export default Login;
