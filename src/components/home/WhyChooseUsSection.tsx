import { Rocket, Check, ShieldCheck, Clock, Globe, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import Section from '../ui/Section';

const reasons = [
  {
    icon: <ShieldCheck size={32} />, // Larger icon for the featured item
    title: 'Enterprise Security',
    description: 'Bank-grade security protocols and compliance frameworks to protect sensitive data.',
    className: 'lg:col-span-2 lg:row-span-2', // Spans 2 columns and 2 rows on large screens
  },
  {
    icon: <Rocket size={24} />,
    title: 'Innovative Solutions',
    description: 'Cutting-edge technology and a forward-thinking approach.',
    className: '',
  },
  {
    icon: <Clock size={24} />,
    title: 'Rapid Deployment',
    description: 'Agile methodologies ensuring fast and efficient delivery.',
    className: '',
  },
  {
    icon: <Zap size={24} />,
    title: 'Scalable Architecture',
    description: 'Future-proof solutions designed to grow with your business.',
    className: '',
  },
  {
    icon: <Globe size={24} />,
    title: 'Global Expertise',
    description: 'An international team with deep domain knowledge.',
    className: '',
  },
];

const WhyChooseUsSection = () => {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { scale: 0.95, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  return (
    <Section
      title="Why Choose SFON Technologies"
      subtitle="We combine deep industry expertise with cutting-edge technology to deliver exceptional results."
    >
      <motion.div
        className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:grid-rows-3"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        {reasons.map((reason) => (
          <motion.div
            key={reason.title}
            className={`group relative overflow-hidden rounded-xl border border-white/10 bg-dark-900/50 p-6 backdrop-blur-sm ${reason.className}`}
            variants={itemVariants}
          >
            {/* Hover Gradient Glow */}
            <div className="absolute left-0 top-0 h-full w-full bg-gradient-to-br from-white/10 via-transparent to-white/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <div className="relative z-10 flex h-full flex-col">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary-900/50 text-primary-400">
                {reason.icon}
              </div>
              <h3 className="mb-2 text-xl font-semibold">{reason.title}</h3>
              <p className="text-gray-400">{reason.description}</p>
            </div>
          </motion.div>
        ))}
         {/* The last item is rendered separately to fit the grid */}
         <motion.div
            className="group relative overflow-hidden rounded-xl border border-white/10 bg-dark-900/50 p-6 backdrop-blur-sm lg:col-start-2"
            variants={itemVariants}
          >
            <div className="absolute left-0 top-0 h-full w-full bg-gradient-to-br from-white/10 via-transparent to-white/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <div className="relative z-10 flex h-full flex-col">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary-900/50 text-primary-400">
                <Check size={24}/>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Dedicated Support</h3>
              <p className="text-gray-400">24/7 technical assistance and continuous improvement.</p>
            </div>
          </motion.div>
      </motion.div>
    </Section>
  );
};

export default WhyChooseUsSection;