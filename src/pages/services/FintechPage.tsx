import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Section from '../../components/ui/Section';
import Button from '../../components/ui/Button';
import { CreditCard, Shield, LineChart, Database, Wallet, Ban as Bank, ArrowRight } from 'lucide-react';

const FintechPage = () => {
  useEffect(() => {
    document.title = 'FinTech Solutions | SFON Technologies';
    window.scrollTo(0, 0);
  }, []);

  const features = [
    {
      icon: <CreditCard size={24} />,
      title: 'Payment Processing',
      description: 'Secure and efficient payment processing solutions with support for multiple payment methods and currencies.',
    },
    {
      icon: <Shield size={24} />,
      title: 'Fraud Prevention',
      description: 'Advanced fraud detection and prevention systems using AI and machine learning.',
    },
    {
      icon: <LineChart size={24} />,
      title: 'Financial Analytics',
      description: 'Real-time financial analytics and reporting tools for data-driven decision making.',
    },
    {
      icon: <Database size={24} />,
      title: 'Core Banking',
      description: 'Modern core banking solutions built for the digital age.',
    },
    {
      icon: <Wallet size={24} />,
      title: 'Digital Wallets',
      description: 'Secure and user-friendly digital wallet solutions with advanced features.',
    },
    {
      icon: <Bank size={24} />,
      title: 'Open Banking',
      description: 'Open banking solutions that enable seamless integration with financial institutions.',
    },
  ];

  return (
    <>
      <section className="relative pt-32 pb-20 bg-hero-pattern bg-cover bg-center">
        <div className="absolute inset-0 bg-gradient-to-br from-dark-950/80 to-dark-900/40 z-0"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              FinTech Solutions
            </h1>
            <p className="text-xl text-gray-300">
              Transform your financial services with our cutting-edge FinTech solutions.
            </p>
          </motion.div>
        </div>
      </section>

      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-6 hover:border-primary-600/50 transition-colors"
            >
              <div className="w-12 h-12 rounded-full bg-primary-900/30 flex items-center justify-center text-primary-400 mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-gray-400 mb-4">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link to="/contact">
            <Button
              variant="primary"
              size="lg"
              icon={<ArrowRight size={20} />}
              iconPosition="right"
            >
              Get Started with FinTech Solutions
            </Button>
          </Link>
        </div>
      </Section>
    </>
  );
};

export default FintechPage;