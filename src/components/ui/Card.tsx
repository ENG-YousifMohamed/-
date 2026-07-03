'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export const Card = ({ children, className, hover = true }: CardProps) => {
  return (
    <motion.div
      whileHover={hover ? { y: -5, transition: { duration: 0.3 } } : {}}
      className={cn(
        'bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden',
        'hover:border-gold-400/30 hover:shadow-gold transition-all duration-300',
        className
      )}
    >
      {children}
    </motion.div>
  );
};