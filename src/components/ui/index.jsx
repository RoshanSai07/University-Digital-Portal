import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Reusable Button component for the University Portal.
 * Supports variants: primary, secondary, outline, ghost, dark.
 */
export const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className, 
  icon,
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center rounded-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-maroon/20 active:scale-95 disabled:opacity-50 disabled:pointer-events-none";
  
  const variants = {
    primary: "bg-brand-maroon text-white hover:bg-brand-maroon/90 shadow-sm",
    secondary: "bg-brand-gold text-white hover:bg-brand-gold/90 shadow-sm",
    dark: "bg-brand-navy text-white hover:bg-brand-navy/90 shadow-sm",
    outline: "border-2 border-brand-maroon text-brand-maroon hover:bg-brand-maroon/5",
    ghost: "text-slate-600 hover:bg-slate-100",
  };
  
  const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-6 py-2.5 text-sm",
    lg: "px-8 py-3.5 text-base",
  };

  return (
    <button 
      className={twMerge(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {icon && <span className="material-symbols-outlined mr-2 text-[18px]">{icon}</span>}
      {children}
    </button>
  );
};

export const Badge = ({ children, variant = 'primary', className }) => {
  const variants = {
    primary: "bg-brand-gold/10 text-brand-gold border border-brand-gold/20",
    success: "bg-emerald-50 text-emerald-700 border border-emerald-100",
    danger: "bg-rose-50 text-rose-700 border border-rose-100",
    warning: "bg-amber-50 text-amber-700 border border-amber-100",
    info: "bg-sky-50 text-sky-700 border border-sky-100",
  };

  return (
    <span className={twMerge("px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider", variants[variant], className)}>
      {children}
    </span>
  );
};
