'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  className?: string;
  onClick?: () => void;
}

export function Button({
  children,
  variant = 'primary',
  className = '',
  onClick,
}: ButtonProps) {
  const variants: Record<string, string> = {
    primary:
      'bg-indigo-500 text-white hover:bg-indigo-600 shadow-lg hover:shadow-xl',
    secondary:
      'bg-gray-100 text-gray-900 hover:bg-gray-200 shadow-md hover:shadow-lg',
    outline:
      'border border-gray-300 text-gray-900 hover:border-gray-400 hover:bg-gray-50',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`px-6 py-3 rounded-lg font-semibold transition-all ${variants[variant]} ${className}`}
    >
      {children}
    </motion.button>
  );
}
