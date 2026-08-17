import React from 'react';

const InputField = React.forwardRef(({
  label,
  error,
  icon,
  name,
  type = 'text',
  placeholder,
  disabled = false,
  required = false,
  className = '',
  id,
  ...rest
}, ref) => {
  const inputId = id || `input-${name}`;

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
        {icon && (
          <div className="absolute left-3.5 text-slate-400 pointer-events-none group-focus-within:text-primary transition-colors">
            {React.cloneElement(icon, { className: 'h-4 w-4 stroke-[2]' })}
          </div>
        )}
        <input
          id={inputId}
          ref={ref}
          name={name}
          type={type}
          placeholder={placeholder}
          disabled={disabled}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={error ? `${inputId}-error` : undefined}
          className={`w-full py-3 ${icon ? 'pl-10' : 'px-4'} pr-4 rounded-xl border text-slate-800 bg-white placeholder-slate-400/80 text-sm focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary disabled:bg-slate-50 disabled:text-slate-400 transition-all duration-200 ${
            error
              ? 'border-red-500 focus:ring-red-500/10 focus:border-red-500'
              : 'border-slate-200 hover:border-slate-300'
          }`}
          {...rest}
        />
      </div>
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

InputField.displayName = 'InputField';

export default InputField;
