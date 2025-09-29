import { Server, BrainCircuit, Shield, BarChart3, ArrowRight } from 'lucide-react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import React, { useRef } from 'react';
import Section from '../ui/Section'; // Assuming this is your Section component

// The feature data is unchanged
const features = [
  {
    icon: <Server size={24} />,
    title: 'FinTech Solutions',
    description: 'Secure payment processing, compliance tools, and banking infrastructure to power modern financial services.',
  },
  {
    icon: <BrainCircuit size={24} />,
    title: 'Healthcare Tech',
    description: 'Streamlined patient management, EMR integration, and healthcare analytics for better care delivery.',
  },
  {
    icon: <Shield size={24} />,
    title: 'SaaS Development',
    description: 'End-to-end development of scalable, secure, and user-friendly software-as-a-service applications.',
  },
  {
    icon: <BarChart3 size={24} />,
    title: 'IT Consulting',
    description: 'Strategic technology consulting, cloud migration, and digital transformation services for businesses.',
  },
];

// A single Spotlight Card component for reusability
const SpotlightCard = ({ icon, title, description }) => {
  const cardRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const { left, top } = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - left);
    mouseY.set(e.clientY - top);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className="group relative h-full rounded-xl border border-white/10 bg-dark-900/60 p-6 shadow-2xl shadow-black/20 backdrop-blur-sm"
    >
      {/* Spotlight effect */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: useTransform(
            [mouseX, mouseY],
            ([x, y]) => `radial-gradient(300px at ${x}px ${y}px, rgba(34, 211, 238, 0.15), transparent 80%)`
          ),
        }}
      />
      <div className="flex h-full flex-col">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary-900/50 text-primary-400">
          {icon}
        </div>
        <h3 className="mb-3 text-xl font-semibold">{title}</h3>
        <p className="mb-4 text-gray-400">{description}</p>
        <div className="mt-auto">
          <a
            href={`/services#${title.toLowerCase().replace(/\s+/g, '-')}`}
            className="group/link flex items-center font-medium text-primary-400 transition-colors hover:text-primary-300"
          >
            Learn more
            <ArrowRight size={16} className="ml-1 transition-transform duration-300 group-hover/link:translate-x-1" />
          </a>
        </div>
      </div>
    </div>
  );
};


const OverviewSection = () => {
  // Variants for the container to orchestrate staggered animations
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  // Variants for individual items
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <Section
      id="overview"
      title="Comprehensive Technology Solutions"
      subtitle="SFON Technologies provides industry-leading services across multiple domains to drive innovation and efficiency."
      gradientTitle
    >
      <motion.div
        className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }} // Trigger animation when 20% of the section is visible
      >
        {features.map((feature) => (
          <motion.div key={feature.title} variants={itemVariants}>
            <SpotlightCard {...feature} />
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
};

export default OverviewSection;