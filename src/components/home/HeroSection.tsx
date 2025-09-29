import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Button from '../ui/Button'; // Assuming your Button component is here

// Custom hook to check screen size
const useMediaQuery = (query) => {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    if (media.matches !== matches) {
      setMatches(media.matches);
    }
    const listener = () => setMatches(media.matches);
    window.addEventListener('resize', listener);
    return () => window.removeEventListener('resize', listener);
  }, [matches, query]);

  return matches;
};


// Magnetic component (now handles hover state)
const Magnetic = ({ children }) => {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const { x, y } = position;
  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x, y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
    >
      {children}
    </motion.div>
  );
};


// The main Hero Section component
const HeroSectionAdvanced = () => {
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  const revealVariants = {
    hidden: { y: '100%' },
    visible: { y: '0%', transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
  };

  const ButtonWrapper = ({ children }) => 
    isDesktop ? <Magnetic>{children}</Magnetic> : <>{children}</>;

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-dark-950 px-4">
      {/* --- Animated Aurora Background --- */}
      <div className="absolute inset-0 z-0 opacity-40">
        <motion.div
          animate={{ x: ['-20%', '20%', '-20%'], rotate: [0, 15, 0] }}
          transition={{ duration: 40, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-1/4 -left-1/4 h-[50rem] w-[50rem] rounded-full bg-primary-500/40 blur-3xl"
        />
        <motion.div
          animate={{ y: ['-20%', '20%', '-20%'], rotate: [0, -15, 0] }}
          transition={{ duration: 35, repeat: Infinity, ease: 'easeInOut', delay: 5 }}
          className="absolute -bottom-1/4 -right-1/4 h-[50rem] w-[50rem] rounded-full bg-secondary-500/40 blur-3xl"
        />
        <motion.div
          animate={{ x: ['10%', '-10%', '10%'] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'easeInOut', delay: 10 }}
          className="absolute bottom-1/4 left-1/4 h-[40rem] w-[40rem] rounded-full bg-indigo-500/30 blur-3xl"
        />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 z-10 opacity-10"
        style={{
          backgroundImage: 'radial-gradient(circle at 25px 25px, rgba(255, 255, 255, 0.2) 2px, transparent 0)',
          backgroundSize: '50px 50px',
        }}
      />
      
      <div className="relative z-20 mx-auto text-center">
        <div className="mb-6 overflow-hidden">
          <motion.span 
            initial="hidden"
            animate="visible"
            variants={revealVariants}
            className="inline-block rounded-full border border-primary-700/50 bg-primary-900/30 px-4 py-2 text-sm font-medium text-primary-400 backdrop-blur-sm"
          >
            Future-Driven Technology Solutions
          </motion.span>
        </div>
        
        <div className="overflow-hidden">
          <motion.h1
            initial="hidden"
            animate="visible"
            variants={revealVariants}
            className="mb-8 text-4xl font-bold leading-tight sm:text-5xl md:text-7xl"
          >
            Transforming Industries With <span className="gradient-text">Innovative</span> Technology
          </motion.h1>
        </div>
        
        <div className="mx-auto max-w-3xl overflow-hidden">
          <motion.p
            initial="hidden"
            animate="visible"
            variants={revealVariants}
            transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mb-12 text-lg leading-relaxed text-gray-300 md:text-xl"
          >
            Specialized solutions for FinTech, Healthcare, SaaS, and comprehensive IT services that drive growth and efficiency in the digital age.
          </motion.p>
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8, ease: 'easeOut' }}
          className="flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          {/* CORRECTED BUTTON STRUCTURE */}
          <Link to="/contact">
            <ButtonWrapper>
              <Button variant="primary" size="lg" icon={<ArrowRight size={20} />} iconPosition="right">
                Contact Us
              </Button>
            </ButtonWrapper>
          </Link>
          <Link to="/services">
            <ButtonWrapper>
              <Button variant="outline" size="lg" className="backdrop-blur-sm hover:bg-dark-800/50">
                Explore Services
              </Button>
            </ButtonWrapper>
          </Link>
        </motion.div>
      </div>

      {/* --- SCROLL DOWN ARROW REMOVED --- */}

    </section>
  );
};

export default HeroSectionAdvanced;