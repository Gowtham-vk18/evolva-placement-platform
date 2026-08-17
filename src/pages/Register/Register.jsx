import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { 
  User, 
  School, 
  Hash, 
  GitBranch, 
  Calendar, 
  Phone, 
  Mail, 
  Sparkles, 
  AlertCircle, 
  CheckCircle2,
  Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import { useAuth } from '../../hooks/useAuth';
import AuthCard from '../../components/Authentication/AuthCard/AuthCard';
import InputField from '../../components/Authentication/InputField/InputField';
import PasswordInput from '../../components/Authentication/PasswordInput/PasswordInput';
import SocialLogin from '../../components/Authentication/SocialLogin/SocialLogin';

// Validation Schema
const registerSchema = z.object({
  fullName: z.string().min(1, 'Full Name is required'),
  collegeName: z.string().min(1, 'College Name is required'),
  usn: z.string().min(1, 'USN / Registration Number is required'),
  branch: z.string().min(1, 'Branch is required'),
  academicYear: z.string().min(1, 'Academic Year is required'),
  phoneNumber: z.string()
    .min(10, 'Phone Number must be at least 10 digits')
    .max(15, 'Phone Number cannot exceed 15 digits')
    .regex(/^[0-9+]+$/, 'Must contain only digits and optional "+"'),
  email: z.string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
  password: z.string()
    .min(1, 'Password is required')
    .min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string().min(1, 'Confirm Password is required'),
  acceptTerms: z.boolean().refine(val => val === true, 'You must accept the terms & conditions'),
}).refine(data => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword']
});

const Register = () => {
  const { register: authRegister } = useAuth();
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessOverlay, setShowSuccessOverlay] = useState(false);

  const { register, handleSubmit, formState: { errors }, watch } = useForm({
    resolver: zodResolver(registerSchema),
    mode: 'onTouched',
  });

  const passwordValue = watch('password', '');

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    setErrorMessage('');
    try {
      await authRegister(data);
      // Trigger success overlay animation
      setShowSuccessOverlay(true);
      setTimeout(() => {
        navigate('/dashboard');
      }, 2500);
    } catch (err) {
      setErrorMessage(err.message || 'Registration failed. Try again.');
      setIsSubmitting(false);
    }
  };

  const handleGoogleRegister = () => {
    setIsSubmitting(true);
    setErrorMessage('');
    setTimeout(async () => {
      try {
        await authRegister({
          fullName: 'Google User',
          email: 'google_user@evolva.ai',
          collegeName: 'Google Cloud Institute',
          usn: 'GOOG1234',
          branch: 'Engineering',
          academicYear: 'Final Year',
          phoneNumber: '9999988888',
        });
        setShowSuccessOverlay(true);
        setTimeout(() => {
          navigate('/dashboard');
        }, 2200);
      } catch (err) {
        setErrorMessage('Google registration failed.');
        setIsSubmitting(false);
      }
    }, 1200);
  };

  return (
    <div className="relative w-full max-w-[500px] flex justify-center">
      {/* Dynamic Success Overlay Modal */}
      <AnimatePresence>
        {showSuccessOverlay && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-white rounded-3xl z-30 p-10 flex flex-col items-center justify-center text-center shadow-xl border border-slate-100"
          >
            <motion.div
              initial={{ scale: 0.5, rotate: -45 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', damping: 10, delay: 0.1 }}
              className="w-20 h-20 rounded-full bg-accent/15 border-2 border-accent text-accent flex items-center justify-center mb-6"
            >
              <Check className="h-10 w-10 stroke-[3]" />
            </motion.div>
            
            <motion.h3
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="font-heading font-extrabold text-2xl text-slate-900 tracking-tight"
            >
              Account Created!
            </motion.h3>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-sm font-medium text-slate-500 mt-2 max-w-xs leading-relaxed"
            >
              Your EVOLVA profile is ready. Preparing dashboard access and AI nodes...
            </motion.p>

            <div className="w-12 h-1.5 bg-slate-100 rounded-full overflow-hidden mt-8">
              <motion.div 
                initial={{ left: '-100%' }}
                animate={{ left: '0%' }}
                transition={{ duration: 1.8, ease: 'easeInOut' }}
                className="bg-accent h-full w-full relative"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AuthCard className="max-w-[500px]">
        <div className="flex flex-col font-sans select-none">
          
          {/* Header */}
          <div className="mb-6 text-center sm:text-left">
            <h2 className="font-heading font-extrabold text-2xl text-slate-900 tracking-tight flex items-center justify-center sm:justify-start gap-2">
              Join EVOLVA
              <Sparkles className="h-5 w-5 text-accent animate-pulse" />
            </h2>
            <p className="text-sm font-medium text-slate-500 mt-1">
              Create your account to unlock AI assessments.
            </p>
          </div>

          {/* Validation Banner */}
          {errorMessage && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl flex items-center gap-2 mb-6 text-sm font-semibold">
              <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
            
            {/* Full Name */}
            <InputField
              label="Full Name"
              name="fullName"
              placeholder="Aditya Sen"
              icon={<User />}
              error={errors.fullName}
              disabled={isSubmitting}
              required
              {...register('fullName')}
            />

            {/* College Name */}
            <InputField
              label="College Name"
              name="collegeName"
              placeholder="Dr. A.P.J. Abdul Kalam Technical University"
              icon={<School />}
              error={errors.collegeName}
              disabled={isSubmitting}
              required
              {...register('collegeName')}
            />

            {/* Grid for Academic Identity */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* USN */}
              <InputField
                label="USN / Registration No."
                name="usn"
                placeholder="1AB20CS001"
                icon={<Hash />}
                error={errors.usn}
                disabled={isSubmitting}
                required
                {...register('usn')}
              />

              {/* Branch */}
              <InputField
                label="Branch / Major"
                name="branch"
                placeholder="CSE / ISE / ECE"
                icon={<GitBranch />}
                error={errors.branch}
                disabled={isSubmitting}
                required
                {...register('branch')}
              />
            </div>

            {/* Academic Year & Phone Number */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Academic Year Select element */}
              <div className="flex flex-col gap-1.5 w-full">
                <label htmlFor="academicYear" className="text-xs font-bold text-slate-700 tracking-wide select-none">
                  Academic Year <span className="text-red-500">*</span>
                </label>
                <div className="relative flex items-center group">
                  <div className="absolute left-3.5 text-slate-400 pointer-events-none group-focus-within:text-primary transition-colors">
                    <Calendar className="h-4 w-4 stroke-[2]" />
                  </div>
                  <select
                    id="academicYear"
                    disabled={isSubmitting}
                    aria-invalid={errors.academicYear ? "true" : "false"}
                    className={`w-full py-3 h-[46px] pl-10 pr-4 rounded-xl border text-slate-800 bg-white text-sm focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary disabled:bg-slate-50 disabled:text-slate-400 appearance-none hover:border-slate-300 transition-all duration-200 cursor-pointer ${
                      errors.academicYear ? 'border-red-500' : 'border-slate-200'
                    }`}
                    {...register('academicYear')}
                  >
                    <option value="">Select Year</option>
                    <option value="1st Year">1st Year</option>
                    <option value="2nd Year">2nd Year</option>
                    <option value="3rd Year">3rd Year</option>
                    <option value="Final Year">Final Year</option>
                  </select>
                  {/* Select arrow indicator */}
                  <div className="absolute right-3.5 pointer-events-none text-slate-400">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
                {errors.academicYear && (
                  <span className="text-xs font-semibold text-red-500">{errors.academicYear.message}</span>
                )}
              </div>

              {/* Phone Number */}
              <InputField
                label="Phone Number"
                name="phoneNumber"
                placeholder="9876543210"
                icon={<Phone />}
                error={errors.phoneNumber}
                disabled={isSubmitting}
                required
                {...register('phoneNumber')}
              />
            </div>

            {/* Email Address */}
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

            {/* Passwords */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <PasswordInput
                label="Password"
                name="password"
                placeholder="Password"
                error={errors.password}
                disabled={isSubmitting}
                showStrength
                value={passwordValue}
                required
                {...register('password')}
              />

              <PasswordInput
                label="Confirm Password"
                name="confirmPassword"
                placeholder="Confirm"
                error={errors.confirmPassword}
                disabled={isSubmitting}
                required
                {...register('confirmPassword')}
              />
            </div>

            {/* Terms and Conditions Checkbox */}
            <div className="flex flex-col gap-1 mt-2 select-none">
              <label className="flex items-start gap-2.5 text-xs font-semibold text-slate-600 hover:text-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  disabled={isSubmitting}
                  className="w-4.5 h-4.5 mt-0.5 rounded border-slate-300 text-primary focus:ring-4 focus:ring-primary/20 accent-primary"
                  {...register('acceptTerms')}
                />
                <span className="leading-normal">
                  I accept the <button type="button" className="text-primary hover:underline font-bold">Terms of Service</button> and <button type="button" className="text-primary hover:underline font-bold font-bold">Privacy Policy</button>.
                </span>
              </label>
              {errors.acceptTerms && (
                <span className="text-xs font-bold text-red-500 mt-1">{errors.acceptTerms.message}</span>
              )}
            </div>

            {/* Register button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 mt-2 bg-gradient-to-r from-primary to-secondary hover:from-primary/95 hover:to-secondary/95 text-white font-bold text-sm rounded-xl shadow-lg shadow-primary/10 hover:shadow-primary/20 transition-all duration-200 hover:scale-[1.01] active:scale-[0.99] cursor-pointer flex items-center justify-center gap-2 disabled:bg-slate-300 disabled:from-slate-350 disabled:to-slate-350 disabled:shadow-none disabled:pointer-events-none"
            >
              {isSubmitting ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <span>Register</span>
              )}
            </button>
          </form>

          {/* Social connections */}
          <SocialLogin 
            onClick={handleGoogleRegister} 
            label="Register with Google" 
            disabled={isSubmitting} 
          />

          {/* Footer trigger redirection */}
          <div className="mt-6 text-center text-xs font-semibold text-slate-500">
            <span>Already have an account? </span>
            <Link 
              to="/login" 
              className="text-primary hover:text-secondary hover:underline transition-colors font-bold"
            >
              Sign In
            </Link>
          </div>

        </div>
      </AuthCard>
    </div>
  );
};

export default Register;
