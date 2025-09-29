import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface SectionProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  className?: string;
  id?: string;
  fullWidth?: boolean;
  gradientTitle?: boolean;
}

const Section = ({
  children,
  title,
  subtitle,
  className = '',
  id,
  fullWidth = false,
  gradientTitle = false,
}: SectionProps) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section id={id} className={`py-16 md:py-24 ${className}`}>
      <div className={fullWidth ? 'w-full' : 'container mx-auto px-4'}>
        {(title || subtitle) && (
          <motion.div
            className="mb-12 text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={containerVariants}
          >
            {title && (
              <motion.h2 
                variants={itemVariants}
                className={`text-3xl md:text-4xl font-bold mb-4 ${gradientTitle ? 'gradient-text' : ''}`}
              >
                {title}
              </motion.h2>
            )}
            {subtitle && (
              <motion.p 
                variants={itemVariants}
                className="text-gray-400 max-w-2xl mx-auto"
              >
                {subtitle}
              </motion.p>
            )}
          </motion.div>
        )}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={containerVariants}
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
};

export default Section;