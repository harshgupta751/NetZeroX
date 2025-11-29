import React from 'react';

export const Button = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  className = '',
  disabled = false,
  ...props 
}) => {
  const baseStyles = 'px-8 py-4 rounded-full font-semibold text-lg transition-all transform shadow-2xl inline-flex items-center gap-2';
  
  const variants = {
    primary: 'bg-gradient-to-r from-emerald-600 to-emerald-700 text-white hover:from-emerald-500 hover:to-emerald-600 hover:scale-110',
    secondary: 'bg-gray-800 text-emerald-400 hover:bg-gray-700 hover:scale-105',
    card: 'w-full py-3 bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-lg hover:from-emerald-500 hover:to-emerald-600 hover:scale-105',
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      {...props}
    >
      {children}
    </button>
  );
};
