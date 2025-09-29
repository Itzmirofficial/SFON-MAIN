import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface GradientButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

const GradientButton = ({ children, onClick, className = '', type = 'button' }: GradientButtonProps) => {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={`relative group overflow-hidden rounded-lg ${className}`}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <span className="absolute inset-0 bg-gradient-to-r from-primary-600 via-secondary-600 to-accent-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <span className="relative z-10 bg-primary-600 text-white px-6 py-3 rounded-lg group-hover:bg-transparent transition-colors duration-300 flex items-center justify-center">
        {children}
      </span>
    </motion.button>
  );
};

export default GradientButton;