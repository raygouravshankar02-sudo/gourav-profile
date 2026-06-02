import React from 'react';
import { cn } from '../../lib/utils';
import { motion, HTMLMotionProps } from 'motion/react';

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export function Button({ variant = 'primary', size = 'md', className, children, ...props }: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center rounded-lg font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:pointer-events-none disabled:opacity-50 tracking-normal";
  
  const variants = {
    primary: "bg-[#0F172A] text-white hover:bg-black",
    secondary: "border border-[#E5E7EB] text-[#0F172A] bg-transparent hover:bg-white",
    outline: "border border-[#E5E7EB] bg-transparent hover:bg-white text-[#0F172A]",
    ghost: "bg-transparent hover:bg-[#F1F5F9] text-[#0F172A]",
  };
  
  const sizes = {
    sm: "px-6 py-3 text-xs",
    md: "px-8 py-4 text-sm",
    lg: "px-8 py-4 text-sm",
  };

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </motion.button>
  );
}
