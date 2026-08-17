import React from 'react';

const Avatar = ({ name = 'Student', size = 'md', className = '' }) => {
  const initials = name
    .split(' ')
    .map((word) => word.charAt(0))
    .join('')
    .substring(0, 2)
    .toUpperCase();

  const sizeClasses = {
    sm: 'w-7 h-7 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-14 h-14 text-lg font-bold',
  };

  return (
    <div
      className={`rounded-full bg-gradient-to-tr from-primary to-secondary text-white font-bold flex items-center justify-center shadow-md select-none flex-shrink-0 ${
        sizeClasses[size] || sizeClasses.md
      } ${className}`}
      title={name}
    >
      {initials || 'S'}
    </div>
  );
};

export default Avatar;
