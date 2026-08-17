import React, { useState, useEffect } from 'react';
import { Eye, EyeOff, Lock } from 'lucide-react';

const PasswordInput = React.forwardRef(({
  label,
  error,
  name,
  placeholder = '••••••••',
  disabled = false,
  required = false,
  className = '',
  id,
  showStrength = false,
  value = '', // Parent can pass value to calculate strength
  ...rest
}, ref) => {
  const [showPassword, setShowPassword] = useState(false);
  const [strength, setStrength] = useState({ score: 0, text: '', color: 'bg-slate-200' });
  const inputId = id || `input-${name}`;

  // Evaluate strength whenever the value changes
  useEffect(() => {
    if (!showStrength) return;

    const val = value || '';
    if (!val) {
      setStrength({ score: 0, text: '', color: 'bg-slate-200' });
      return;
    }

    if (val.length < 6) {
      setStrength({ score: 1, text: 'Too Short ❌', color: 'bg-red-400' });
      return;
    }

    let score = 0;
    if (val.length >= 8) score += 1;
    if (/[a-z]/.test(val) && /[A-Z]/.test(val)) score += 1;
    if (/\d/.test(val)) score += 1;
    if (/[^A-Za-z0-9]/.test(val)) score += 1;

    if (score <= 1) {
      setStrength({ score: 1, text: 'Weak ⚠️', color: 'bg-red-450 bg-rose-500' });
    } else if (score === 2 || score === 3) {
      setStrength({ score: 2, text: 'Medium ⚡', color: 'bg-yellow-500' });
    } else {
      setStrength({ score: 3, text: 'Strong 💪', color: 'bg-accent' });
    }
  }, [value, showStrength]);

  const toggleVisibility = (e) => {
    e.preventDefault();
    setShowPassword(!showPassword);
  };

  return (
    <div className={`flex flex-col gap-1.5 w-full font-sans ${className}`}>
      {label && (
        <label 
          htmlFor={inputId}
          className="text-xs font-bold text-slate-700 tracking-wide select-none"
        >
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <div className="relative flex items-center group">
        <div className="absolute left-3.5 text-slate-400 pointer-events-none group-focus-within:text-primary transition-colors">
          <Lock className="h-4 w-4 stroke-[2]" />
        </div>
        <input
          id={inputId}
          ref={ref}
          name={name}
          type={showPassword ? 'text' : 'password'}
          placeholder={placeholder}
          disabled={disabled}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={error ? `${inputId}-error` : undefined}
          className={`w-full py-3 pl-10 pr-11 rounded-xl border text-slate-800 bg-white placeholder-slate-400/80 text-sm focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary disabled:bg-slate-50 disabled:text-slate-400 transition-all duration-200 ${
            error
              ? 'border-red-500 focus:ring-red-500/10 focus:border-red-500'
              : 'border-slate-200 hover:border-slate-300'
          }`}
          {...rest}
        />
        <button
          type="button"
          tabIndex="-1"
          onClick={toggleVisibility}
          disabled={disabled}
          className="absolute right-3.5 text-slate-400 hover:text-slate-600 transition-colors focus:outline-none"
          aria-label={showPassword ? "Hide password" : "Show password"}
        >
          {showPassword ? (
            <EyeOff className="h-4 w-4 stroke-[2]" />
          ) : (
            <Eye className="h-4 w-4 stroke-[2]" />
          )}
        </button>
      </div>

      {/* Password Strength Indicator */}
      {showStrength && value && (
        <div className="mt-1 flex flex-col gap-1 select-none">
          <div className="flex items-center justify-between text-[10px] font-bold text-slate-500">
            <span>Strength: <span className="text-slate-700 capitalize">{strength.text}</span></span>
          </div>
          <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden flex gap-0.5">
            <div className={`h-full transition-all duration-300 ${strength.color}`} style={{ 
              width: strength.score === 1 ? '33.3%' : strength.score === 2 ? '66.6%' : strength.score === 3 ? '100%' : '0%' 
            }} />
          </div>
        </div>
      )}

      {error && (
        <span 
          id={`${inputId}-error`}
          className="text-xs font-semibold text-red-500 flex items-center gap-1 select-none"
        >
          {error.message || error}
        </span>
      )}
    </div>
  );
});

PasswordInput.displayName = 'PasswordInput';

export default PasswordInput;
