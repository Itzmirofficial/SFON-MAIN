import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Section from '../components/ui/Section';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { 
  CreditCard, 
  Building2, 
  Server, 
  Cloud, 
  ShieldCheck,
  Database,
  Clock,
  Code,
  ChevronRight,
  Brain,
  Globe,
  Smartphone,
  Cog,
  Rocket,
  Users,
  Briefcase,
  CheckCircle,
  HeartPulse,
  ShoppingBag,
  Factory,
  Plane,
  Car,
  GraduationCap,
  Zap,
  Workflow,
  Repeat,
  BookOpen,
  Settings,
  TrendingUp,
  Layers,
  ArrowRight,
  Search,
  Lightbulb,
  Award,
} from 'lucide-react';
import { Link } from 'react-router-dom';

// Services Data
const services = [
  {
    id: 'fintech',
    icon: <CreditCard size={24} />,
    title: 'FinTech Solutions',
    description: 'Comprehensive technology solutions for financial services, from payment processing to regulatory compliance.',
    items: [
      'Payment Gateway Integration',
      'Banking Infrastructure',
      'Regulatory Compliance Systems',
      'Fraud Detection & Prevention',
      'Financial Data Analytics',
      'Digital Wallet Solutions',
      'Blockchain Integration',
      'Open Banking APIs',
    ],
    image: 'https://images.pexels.com/photos/8370752/pexels-photo-8370752.jpeg?auto=compress&cs=tinysrgb&w=800',
    color: 'from-blue-500/20 to-indigo-600/20'
  },
  {
    id: 'healthcare',
    icon: <Building2 size={24} />,
    title: 'Healthcare Technology',
    description: 'Digital transformation solutions for healthcare providers, improving patient care and operational efficiency.',
    items: [
      'Electronic Medical Records (EMR)',
      'Telemedicine Platforms',
      'Healthcare Analytics',
      'Patient Engagement Systems',
      'Medical Billing Solutions',
      'HIPAA Compliance Tools',
      'Clinical Decision Support',
      'Remote Patient Monitoring',
    ],
    image: 'https://images.pexels.com/photos/7579831/pexels-photo-7579831.jpeg?auto=compress&cs=tinysrgb&w=800',
    color: 'from-teal-500/20 to-green-600/20'
  },
  {
    id: 'saas',
    icon: <Server size={24} />,
    title: 'SaaS Development',
    description: 'End-to-end development of scalable, secure, and user-friendly software-as-a-service applications.',
    items: [
      'Custom SaaS Platform Development',
      'Multi-tenant Architecture',
      'Subscription Management',
      'User Authentication & Security',
      'API Integration Services',
      'SaaS Analytics & Reporting',
      'White-label Solutions',
      'Marketplace Integration',
    ],
    image: 'https://images.pexels.com/photos/3183145/pexels-photo-3183145.jpeg?auto=compress&cs=tinysrgb&w=800',
    color: 'from-purple-500/20 to-pink-600/20'
  },
  {
    id: 'cloud',
    icon: <Cloud size={24} />,
    title: 'Cloud Services',
    description: 'Comprehensive cloud solutions for modern businesses, from migration to optimization and management.',
    items: [
      'Cloud Migration Strategy',
      'Multi-cloud Management',
      'Cloud Security Solutions',
      'Cost Optimization',
      'Serverless Architecture',
      'Cloud Native Development',
      'Disaster Recovery',
      'Performance Monitoring',
    ],
    image: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800',
    color: 'from-cyan-500/20 to-blue-600/20'
  },
  {
    id: 'ai',
    icon: <Brain size={24} />,
    title: 'AI & Machine Learning',
    description: 'Advanced AI solutions to automate processes, gain insights, and enhance decision-making capabilities.',
    items: [
      'Predictive Analytics',
      'Natural Language Processing',
      'Computer Vision Solutions',
      'Machine Learning Models',
      'AI-powered Automation',
      'Deep Learning Systems',
      'Recommendation Engines',
      'AI Model Training',
    ],
    image: 'https://images.pexels.com/photos/8386434/pexels-photo-8386434.jpeg?auto=compress&cs=tinysrgb&w=800',
    color: 'from-amber-500/20 to-orange-600/20'
  },
  {
    id: 'security',
    icon: <ShieldCheck size={24} />,
    title: 'Cybersecurity',
    description: 'Comprehensive security solutions to protect your digital assets and maintain data integrity.',
    items: [
      'Security Audits & Assessment',
      'Penetration Testing',
      'Incident Response',
      'Security Architecture',
      'Compliance Management',
      'Identity & Access Management',
      'Threat Detection & Response',
      'Security Training',
    ],
    image: 'https://images.pexels.com/photos/5380642/pexels-photo-5380642.jpeg?auto=compress&cs=tinysrgb&w=800',
    color: 'from-red-500/20 to-rose-600/20'
  },
  {
    id: 'devops',
    icon: <Cog size={24} />,
    title: 'DevOps & CI/CD',
    description: 'Streamline your development and deployment processes with modern DevOps practices.',
    items: [
      'CI/CD Pipeline Setup',
      'Infrastructure as Code',
      'Container Orchestration',
      'Microservices Architecture',
      'Automated Testing',
      'Monitoring & Logging',
      'Performance Optimization',
      'DevSecOps Integration',
    ],
    image: 'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=800',
    color: 'from-lime-500/20 to-green-600/20'
  },
  {
    id: 'mobile',
    icon: <Smartphone size={24} />,
    title: 'Mobile Development',
    description: 'Create powerful, user-friendly mobile applications for iOS and Android platforms.',
    items: [
      'Native App Development',
      'Cross-platform Solutions',
      'Mobile UI/UX Design',
      'App Store Optimization',
      'Mobile Security',
      'Offline Functionality',
      'Push Notifications',
      'Mobile Analytics',
    ],
    image: 'https://images.pexels.com/photos/193003/pexels-photo-193003.jpeg?auto=compress&cs=tinysrgb&w=800',
    color: 'from-sky-500/20 to-blue-600/20'
  },
];

// Our Approach Data
interface ApproachStep {
  id: string;
  icon: JSX.Element;
  title: string;
  // description: string;
  color: string;
}

const approachSteps: ApproachStep[] = [
  {
    id: 'discovery',
    icon: <Search size={24} />,
    title: 'Discovery & Analysis',
    // description: 'We begin by understanding your business objectives, challenges, and technical requirements through in-depth consultations and research.',
    color: 'from-blue-600 to-indigo-700',
  },
  {
    id: 'planning',
    icon: <Lightbulb size={24} />,
    title: 'Strategic Planning',
    // description: 'Our experts develop a comprehensive roadmap that outlines project timelines, deliverables, technology stack, and resource allocation.',
    color: 'from-violet-600 to-purple-700',
  },
  {
    id: 'design',
    icon: <Layers size={24} />,
    title: 'Design & Architecture',
    // description: 'We create detailed system architectures and user experience designs that align with your vision and user needs.',
    color: 'from-pink-600 to-rose-700',
  },
  {
    id: 'development',
    icon: <Code size={24} />,
    title: 'Agile Development',
    // description: 'Our development teams work in iterative cycles, delivering working software early and often while maintaining constant communication.',
    color: 'from-orange-600 to-amber-700',
  },
  {
    id: 'testing',
    icon: <CheckCircle size={24} />,
    title: 'Rigorous Testing',
    // description: 'We employ comprehensive testing methodologies including automated testing, performance testing, and security validation.',
    color: 'from-green-600 to-emerald-700',
  },
  {
    id: 'deployment',
    icon: <Rocket size={24} />,
    title: 'Deployment & Integration',
    // description: 'Our DevOps practices ensure smooth deployment with minimal disruption to your existing systems and operations.',
    color: 'from-cyan-600 to-teal-700',
  },
  {
    id: 'support',
    icon: <Repeat size={24} />,
    title: 'Ongoing Support & Evolution',
    // description: 'We provide continuous support, monitoring, and incremental improvements to ensure your solution remains effective and relevant.',
    color: 'from-red-600 to-rose-700',
  },
];

const industries = [
  {
    id: 'finance',
    icon: <Briefcase size={24} />,
    title: 'Financial Services',
    description: 'Digital banking, payment solutions, and compliance systems.',
    image: 'https://images.pexels.com/photos/534216/pexels-photo-534216.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'healthcare',
    icon: <HeartPulse size={24} />,
    title: 'Healthcare',
    description: 'Patient management, telemedicine, and analytics solutions.',
    image: 'https://images.pexels.com/photos/247786/pexels-photo-247786.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'retail',
    icon: <ShoppingBag size={24} />,
    title: 'Retail & E-commerce',
    description: 'Omnichannel platforms and inventory management.',
    image: 'https://images.pexels.com/photos/5632402/pexels-photo-5632402.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'manufacturing',
    icon: <Factory size={24} />,
    title: 'Manufacturing',
    description: 'IoT, supply chain, and predictive maintenance solutions.',
    image: 'https://images.pexels.com/photos/3822843/pexels-photo-3822843.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'travel',
    icon: <Plane size={24} />,
    title: 'Travel & Hospitality',
    description: 'Booking systems and customer experience platforms.',
    image: 'https://images.pexels.com/photos/2373201/pexels-photo-2373201.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'automotive',
    icon: <Car size={24} />,
    title: 'Automotive',
    description: 'Connected vehicles and dealership management systems.',
    image: 'https://images.pexels.com/photos/3807329/pexels-photo-3807329.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'education',
    icon: <GraduationCap size={24} />,
    title: 'Education',
    description: 'Learning management and student engagement tools.',
    image: 'https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'energy',
    icon: <Zap size={24} />,
    title: 'Energy & Utilities',
    description: 'Smart grid and energy management solutions.',
    image: 'https://images.pexels.com/photos/2559941/pexels-photo-2559941.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

// Features Data
const features = [
  {
    icon: <ShieldCheck size={24} />,
    title: 'Security-First Approach',
    description: 'Enterprise-grade security integrated into every solution we build.',
  },
  {
    icon: <Database size={24} />,
    title: 'Scalable Architecture',
    description: 'Systems designed to grow seamlessly with your business needs.',
  },
  {
    icon: <Clock size={24} />,
    title: 'Rapid Deployment',
    description: 'Accelerated development cycles to get you to market faster.',
  },
  {
    icon: <Code size={24} />,
    title: 'Custom Development',
    description: 'Tailored solutions built specifically for your unique requirements.',
  },
  {
    icon: <Globe size={24} />,
    title: 'Global Reach',
    description: 'Solutions that work across regions with localization support.',
  },
  {
    icon: <Users size={24} />,
    title: 'User-Centric Design',
    description: 'Intuitive interfaces that drive adoption and user satisfaction.',
  },
  {
    icon: <TrendingUp size={24} />,
    title: 'Future-Proof Technology',
    description: 'Forward-thinking architecture that adapts to evolving needs.',
  },
  {
    icon: <Award size={24} />,
    title: 'Best Practices',
    description: 'Industry standards and proven methodologies in every project.',
  },
];

// Key Differentiators
const differentiators = [
  {
    icon: <Rocket size={24} />,
    title: 'Innovation Labs',
    description: 'Our dedicated innovation teams constantly explore emerging technologies to bring cutting-edge solutions to our clients.',
  },
  {
    icon: <BookOpen size={24} />,
    title: 'Deep Domain Expertise',
    description: 'Our teams include industry veterans who understand the nuances of your business domain.',
  },
  {
    icon: <Workflow size={24} />,
    title: 'End-to-End Solutions',
    description: 'From strategy to implementation and support, we provide complete technology solutions.',
  },
  {
    icon: <Settings size={24} />,
    title: 'Technology Agnostic',
    description: 'We select the best technologies for your specific needs rather than forcing a one-size-fits-all approach.',
  },
];

const ServiceCard = ({ service, index }: { service: typeof services[0], index: number }) => {
  const isEven = index % 2 === 0;

  return (
    <section id={service.id} className="py-20">
      <div className="container mx-auto px-4">
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${isEven ? '' : 'lg:flex-row-reverse'}`}>
          <motion.div
            initial={{ opacity: 0, x: isEven ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center mb-4">
              <motion.div
                className={`w-12 h-12 rounded-full bg-gradient-to-r ${service.color} flex items-center justify-center text-white mr-4`}
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                {service.icon}
              </motion.div>
              <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-400 to-secondary-400">{service.title}</h2>
            </div>
            <p className="text-lg text-gray-400 mb-6">{service.description}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {service.items.map((item, idx) => (
                <motion.div
                  key={idx}
                  className="flex items-center"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ x: 10 }}
                >
                  <ChevronRight className="h-5 w-5 text-primary-400 mr-2" />
                  <span>{item}</span>
                </motion.div>
              ))}
            </div>
            
            <Link to={`/services/${service.id}`}>
              {/* <Button 
                variant="primary" 
                icon={<ChevronRight size={20} />} 
                iconPosition="right"
                className="group relative overflow-hidden"
              >
                <span className="relative z-10">Learn More</span>
                <motion.span
                  className="absolute inset-0 bg-gradient-to-r from-primary-600 to-secondary-600 -z-10"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '0%' }}
                  transition={{ duration: 0.3 }}
                />
              </Button> */}
            </Link>
          </motion.div>
          
          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="relative z-10 overflow-hidden rounded-xl"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <img
                src={service.image}
                alt={service.title}
                className="rounded-xl shadow-xl w-full brightness-75 hover:brightness-100 transition-all duration-300"
              />
              <motion.div 
                className="absolute inset-0 bg-gradient-to-tr from-dark-900/60 to-transparent pointer-events-none"
                initial={{ opacity: 0.8 }}
                whileHover={{ opacity: 0.4 }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
            <motion.div
              className={`absolute -bottom-4 -right-4 w-32 h-32 bg-gradient-to-r ${service.color} rounded-lg z-0 opacity-40`}
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 90, 0],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: "linear"
              }}
            />
            <motion.div
              className={`absolute -top-4 -left-4 w-48 h-48 bg-gradient-to-r ${service.color} rounded-lg z-0 opacity-20`}
              animate={{
                scale: [1, 1.1, 1],
                rotate: [0, -90, 0],
              }}
              transition={{
                duration: 15,
                repeat: Infinity,
                ease: "linear"
              }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const IndustryCard = ({ industry, index }: { industry: typeof industries[0], index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="relative group"
    >
      <div className="overflow-hidden rounded-xl bg-dark-800 h-full">
        <div className="relative h-48 overflow-hidden">
          <img 
            src={industry.image} 
            alt={industry.title} 
            className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900 to-dark-900/30" />
          <div className="absolute inset-0 bg-primary-500/20 opacity-0 group-hover:opacity-50 transition-opacity duration-300" />
          <div className="absolute bottom-4 left-4 right-4">
            <div className="flex items-center">
              <motion.div
                className="w-10 h-10 rounded-full bg-primary-600/80 backdrop-blur-sm flex items-center justify-center text-white mr-3"
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                {industry.icon}
              </motion.div>
              <h3 className="text-xl font-bold text-white">{industry.title}</h3>
            </div>
          </div>
        </div>
        <div className="p-5">
          <p className="text-gray-400 line-clamp-3">{industry.description}</p>
          <Link to={`/industries/${industry.id}`} className="mt-4 inline-flex items-center text-primary-400 hover:text-primary-300 transition-colors">
            {/* Learn more <ArrowRight size={16} className="ml-2" /> */}
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

const ApproachStep = ({ step, index, activeStep, setActiveStep }: { 
  step: ApproachStep, 
  index: number,
  activeStep: string,
  setActiveStep: (id: string) => void
}) => {
  const isActive = activeStep === step.id;
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onClick={() => setActiveStep(step.id)}
      className={`relative cursor-pointer p-4 rounded-lg ${isActive ? 'bg-dark-800' : 'hover:bg-dark-800/50'} transition-all duration-300`}
    >
      <motion.div
        className={`w-12 h-12 rounded-full bg-gradient-to-r ${step.color} flex items-center justify-center text-white mb-3`}
        animate={isActive ? { scale: [1, 1.1, 1] } : {}}
        transition={{ duration: 0.5, repeat: isActive ? Infinity : 0, repeatDelay: 2 }}
      >
        {step.icon}
      </motion.div>
      <h3 className="text-xl font-semibold mb-1">{step.title}</h3>
      {isActive && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* <p className="text-gray-400 mt-2">{step.description}</p> */}
        </motion.div>
      )}
      {isActive && (
        <motion.div 
          className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 to-secondary-500"
          layoutId="activeTab"
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        />
      )}
    </motion.div>
  );
};

const ServicesPage = () => {
  useEffect(() => {
    document.title = 'Services | SFON Technologies';
    window.scrollTo(0, 0);
  }, []);

  const [activeStep, setActiveStep] = useState('discovery');

  // Auto-rotate through approach steps
  useEffect(() => {
    const interval = setInterval(() => {
      const currentIndex = approachSteps.findIndex(step => step.id === activeStep);
      const nextIndex = (currentIndex + 1) % approachSteps.length;
      setActiveStep(approachSteps[nextIndex].id);
    }, 5000);
    
    return () => clearInterval(interval);
  }, [activeStep]);

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 bg-hero-pattern bg-cover bg-center">
        <div className="absolute inset-0 bg-gradient-to-br from-dark-950/90 to-dark-900/60 z-0"></div>
        <motion.div 
          className="absolute inset-0 bg-grid-pattern opacity-10 z-0"
          animate={{
            backgroundPosition: ['0px 0px', '100px 100px'],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <motion.div 
          className="container mx-auto px-4 relative z-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="max-w-3xl">
            <motion.div
              className="inline-block mb-3 px-4 py-1 rounded-full bg-primary-900/30 backdrop-blur-sm border border-primary-500/10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <span className="text-primary-400">Enterprise-Grade Solutions</span>
            </motion.div>
            <motion.h1 
              className="text-5xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-primary-200 to-secondary-300"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              Our Services
            </motion.h1>
            <motion.p 
              className="text-xl text-gray-300 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Comprehensive technology solutions designed to transform your business and drive innovation through cutting-edge technology and expert implementation.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link to="/contact">
                <Button 
                  variant="outline" 
                  size="lg"
                  className="group"
                >
                  <span>Schedule Consultation</span>
                  <motion.span
                    className="absolute inset-0 bg-gradient-to-r from-primary-500 to-secondary-500"
                    initial={{ scale: 0 }}
                    whileHover={{ scale: 1 }}
                    transition={{ duration: 0.3 }}
                    style={{ opacity: 0.1, borderRadius: 'inherit' }}
                  />
                </Button>
              </Link>
            </motion.div>
          </div>
        </motion.div>
        
        {/* Floating technology icons */}
        <div className="absolute top-1/4 right-10 w-96 h-96 opacity-20 pointer-events-none hidden lg:block">
          <motion.div
            className="absolute top-10 right-10"
            animate={{
              y: [0, -20, 0],
              rotate: [0, 10, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <Code size={64} className="text-primary-400" />
          </motion.div>
          <motion.div
            className="absolute top-40 right-60"
            animate={{
              y: [0, 20, 0],
              rotate: [0, -10, 0],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
          >
            <Cloud size={48} className="text-secondary-400" />
          </motion.div>
          <motion.div
            className="absolute top-80 right-20"
            animate={{
              y: [0, -15, 0],
              rotate: [0, 5, 0],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
          >
            <Brain size={56} className="text-primary-400" />
          </motion.div>
        </div>
      </section>

      {/* Service Overview */}
      <Section
        title="How We Help Businesses"
        subtitle="At SFON Technologies, we provide end-to-end technology solutions across multiple domains to help businesses innovate and scale in today's digital landscape."
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.slice(0, 4).map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <Card glass className="h-full p-6 relative overflow-hidden border border-white/5">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-primary-600/10 to-secondary-600/10"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 1 }}
                />
                <motion.div
                  className="w-12 h-12 rounded-full bg-primary-900/30 flex items-center justify-center text-primary-400 mb-4"
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  {feature.icon}
                </motion.div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.slice(4).map((feature, index) => (
            <motion.div
              key={index + 4}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <Card glass className="h-full p-6 relative overflow-hidden border border-white/5">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-secondary-600/10 to-primary-600/10"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 1 }}
                />
                <motion.div
                  className="w-12 h-12 rounded-full bg-secondary-900/30 flex items-center justify-center text-secondary-400 mb-4"
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  {feature.icon}
                </motion.div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Our Approach Section */}
      <section className="py-24 relative bg-dark-950">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <motion.div
          className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent"
          animate={{ 
            backgroundPosition: ['0% 0%', '100% 0%'],
            opacity: [0.3, 0.8, 0.3]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.h2 
              className="text-3xl md:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary-400 to-secondary-400"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Our Approach
            </motion.h2>
            <motion.p 
              className="text-lg text-gray-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              We follow a structured methodology that ensures successful project delivery, 
              quality outcomes, and long-term value for our clients.
            </motion.p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-2 mb-16">
            {approachSteps.map((step, index) => (
              <ApproachStep 
                key={step.id} 
                step={step} 
                index={index} 
                activeStep={activeStep} 
                setActiveStep={setActiveStep} 
              />
            ))}
          </div>

          <div className="bg-dark-800 rounded-xl border border-white/5 p-6 relative overflow-hidden">
            <AnimatePresence mode="wait">
              {approachSteps.map((step) => (
                step.id === activeStep && (
                  <motion.div
                    key={step.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    className="grid grid-cols-1 md:grid-cols-5 gap-8 items-center"
                  >
                    <div className="md:col-span-3">
                      <h3 className="text-2xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-secondary-200">
                        {step.title}
                      </h3>
                      <p className="text-gray-300 mb-6 text-lg">
                        {/* {step.description} */}
                      </p>
                      <div className="flex flex-col gap-4">
                        <div className="flex items-start gap-3">
                          <div className="mt-1">
                            <CheckCircle size={18} className="text-primary-400" />
                          </div>
                          <p className="text-gray-400">Structured methodology tailored to each project's unique requirements</p>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-1">
                            <CheckCircle size={18} className="text-primary-400" />
                          </div>
                          <p className="text-gray-400">Regular client communication ensuring alignment throughout the process</p>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-1">
                            <CheckCircle size={18} className="text-primary-400"/>
                          </div>
                          <p className="text-gray-400">Continuous improvement based on feedback and performance metrics</p>
                        </div>
                      </div>
                    </div>
                    <div className="md:col-span-2 relative">
                      <div className={`h-64 rounded-xl bg-gradient-to-br ${step.color} opacity-20 relative overflow-hidden`}>
                        <motion.div
                          className="absolute inset-0 bg-grid-pattern opacity-30"
                          animate={{
                            backgroundPosition: ['0px 0px', '100px 100px'],
                          }}
                          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        />
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <motion.div
                          className="w-32 h-32 rounded-full bg-gradient-to-r from-primary-500/20 to-secondary-500/20 backdrop-blur-xl flex items-center justify-center"
                          animate={{
                            scale: [1, 1.1, 1],
                            rotate: [0, 180, 360],
                          }}
                          transition={{
                            duration: 20,
                            repeat: Infinity,
                            ease: "linear"
                          }}
                        >
                          <motion.div
                            className="w-24 h-24 rounded-full bg-dark-900/80 flex items-center justify-center"
                            animate={{
                              rotate: [360, 0],
                            }}
                            transition={{
                              duration: 20,
                              repeat: Infinity,
                              ease: "linear"
                            }}
                          >
                            <motion.div 
                              className={`w-16 h-16 rounded-full bg-gradient-to-r ${step.color} flex items-center justify-center`}
                            >
                              {step.icon}
                            </motion.div>
                          </motion.div>
                        </motion.div>
                      </div>
                    </div>
                  </motion.div>
                )
              ))}
            </AnimatePresence>
            <motion.div
              className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-primary-500 to-secondary-500"
              animate={{
                scaleX: [0, 1, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "linear"
              }}
            />
          </div>
        </div>
      </section>

      {/* Key Differentiators */}
      <section className="py-20 bg-gradient-to-b from-dark-950 to-dark-900">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.h2 
              className="text-3xl md:text-4xl font-bold mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Our Differentiators
            </motion.h2>
            <motion.p 
              className="text-lg text-gray-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              What sets SFON Technologies apart from other service providers
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {differentiators.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-dark-800/50 backdrop-blur-sm border border-white/5 p-6 rounded-xl relative overflow-hidden group"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-primary-600/5 to-secondary-600/5"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '0%' }}
                  transition={{ duration: 0.6 }}
                />
                <div className="flex items-start gap-5">
                  <motion.div
                    className="w-14 h-14 rounded-lg bg-gradient-to-br from-primary-500/20 to-secondary-500/20 flex items-center justify-center text-primary-400 shrink-0"
                    whileHover={{ scale: 1.1, rotate: 10 }}
                    transition={{ duration: 0.3 }}
                  >
                    {item.icon}
                  </motion.div>
                  <div>
                    <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                    <p className="text-gray-400">{item.description}</p>
                  </div>
                </div>
                <motion.div
                  className="w-32 h-32 absolute -bottom-16 -right-16 rounded-full bg-primary-500/5"
                  animate={{
                    scale: [1, 1.3, 1],
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.div
              className="inline-block mb-3 px-4 py-1 rounded-full bg-primary-900/30 backdrop-blur-sm border border-primary-500/10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-primary-400">Domain Expertise</span>
            </motion.div>
            <motion.h2 
              className="text-3xl md:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary-400 to-secondary-400"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              Industries We Serve
            </motion.h2>
            <motion.p 
              className="text-lg text-gray-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              Our solutions are tailored to address the unique challenges and opportunities across diverse industries,
              leveraging our deep domain expertise and technological capabilities.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((industry, index) => (
              <IndustryCard key={industry.id} industry={industry} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Individual Services */}
      {services.map((service, index) => (
        <ServiceCard key={service.id} service={service} index={index} />
      ))}

      {/* Client Testimonial Banner */}
      <section className="py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900/30 to-secondary-900/30"></div>
        <motion.div
          className="absolute inset-0 bg-grid-pattern opacity-10"
          animate={{
            backgroundPosition: ['0px 0px', '100px 100px'],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto">
            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center mx-auto mb-6">
                <Briefcase size={32} className="text-primary-400" />
              </div>
              <div className="mb-6 text-4xl text-primary-300">"</div>
              {/* <p className="text-xl md:text-2xl italic text-white mb-6">
                SFON Technologies transformed our legacy systems into a modern, scalable platform that has dramatically improved our operational efficiency and customer experience. Their approach was methodical, their expertise unmatched, and their support exceptional.
              </p> */}
              {/* <div className="mb-2 font-semibold text-lg">Sarah Johnson</div>
              <div className="text-gray-400">CTO, Global Financial Services Inc.</div> */}
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-dark-950 via-dark-900 to-dark-950 relative overflow-hidden">
        <motion.div
          className="absolute w-96 h-96 rounded-full bg-primary-600/10 blur-3xl -top-48 -right-48"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute w-64 h-64 rounded-full bg-secondary-600/10 blur-2xl -bottom-32 -left-32"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            className="glass-card p-8 md:p-12 text-center max-w-3xl mx-auto relative overflow-hidden border border-white/10 rounded-xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-primary-600/10 via-secondary-600/10 to-primary-600/10"
              animate={{
                x: ['-100%', '100%'],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear"
              }}
            />
            <h2 className="text-3xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">Ready to Transform Your Business?</h2>
            <p className="text-gray-300 mb-8">
              Contact us today to discuss how our services can help you achieve your technology goals and drive business growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button 
                  variant="primary" 
                  size="lg"
                  className="relative overflow-hidden group"
                >
                  <span className="relative z-10">Get in Touch</span>
                  <motion.span
                    className="absolute inset-0 bg-white"
                    initial={{ x: '-100%' }}
                    whileHover={{ x: '100%' }}
                    transition={{ duration: 0.5 }}
                    style={{ opacity: 0.2 }}
                  />
                </Button>
              </Link>
              <Link to="/case-studies">
                {/* <Button 
                  variant="outline" 
                  size="lg"
                  className="relative overflow-hidden group"  
                >
                  <span className="relative z-10">View Case Studies</span>
                  <motion.span
                    className="absolute inset-0 bg-gradient-to-r from-primary-500 to-secondary-500"
                    initial={{ scale: 0 }}
                    whileHover={{ scale: 1 }}
                    transition={{ duration: 0.3 }}
                    style={{ opacity: 0.1, borderRadius: 'inherit' }}
                  />
                </Button> */}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.h2 
              className="text-3xl md:text-4xl font-bold mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Frequently Asked Questions
            </motion.h2>
            <motion.p 
              className="text-lg text-gray-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              Common questions about our services and approach
            </motion.p>
          </div>
          
          <div className="max-w-3xl mx-auto">
            {[
              {
                question: "How do you ensure the security of your solutions?",
                answer: "Security is integrated into every phase of our development process. We implement industry best practices, conduct regular security audits and penetration testing, and follow compliance requirements specific to your industry. Our security-first approach ensures that your data and systems are protected against evolving threats."
              },
              {
                question: "What is your typical project timeline?",
                answer: "Project timelines vary based on scope and complexity. Small to medium projects typically take 3-6 months from discovery to deployment, while enterprise-scale initiatives may extend to 12 months or more. We work with agile methodologies to deliver value incrementally, with initial deployments often possible within weeks of project kickoff."
              },
              {
                question: "Do you provide ongoing support after deployment?",
                answer: "Yes, we offer comprehensive post-deployment support through various service level agreements tailored to your needs. Our support includes maintenance, monitoring, performance optimization, security updates, and continuous improvements to ensure your solution remains effective and aligned with evolving business requirements."
              },
              {
                question: "How do you handle data migration during digital transformation?",
                answer: "Our data migration approach includes thorough assessment of existing data structures, cleaning and normalization processes, careful mapping to new systems, and rigorous validation protocols. We implement the migration in phases to minimize disruption, with rollback capabilities to ensure business continuity throughout the transition."
              }
            ].map((faq, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="mb-6"
              >
                <div className="bg-dark-800 rounded-lg p-6 border border-white/5 hover:border-primary-500/20 transition-colors duration-300">
                  <h3 className="text-xl font-semibold mb-3">{faq.question}</h3>
                  <p className="text-gray-400">{faq.answer}</p>
                </div>
              </motion.div>
            ))}
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="text-center mt-10"
            >
              {/* <Link to="/faq">
                <Button 
                  variant="outline" 
                  icon={<ChevronRight size={20} />} 
                  iconPosition="right"
                >
                  View All FAQs
                </Button>
              </Link> */}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ServicesPage;