import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  children: ReactNode;
  className?: string;
  glass?: boolean;
  hover?: boolean;
}

const Card = ({
  children,
  className = '',
  glass = false,
  hover = true,
}: CardProps) => {
  const baseClasses = 'rounded-2xl overflow-hidden';
  const glassClasses = glass
    ? 'bg-dark-800/60 backdrop-blur-md border border-dark-600/50 shadow-glass'
    : 'bg-dark-800 border border-dark-700';
  const hoverClasses = hover
    ? 'transition-all duration-300 hover:shadow-lg hover:border-dark-500'
    : '';

  return (
    <motion.div
      className={`${baseClasses} ${glassClasses} ${hoverClasses} ${className}`}
      whileHover={hover ? { y: -5 } : {}}
    >
      {children}
    </motion.div>
  );
};

export default Card;