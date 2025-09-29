import { useEffect } from 'react';
import { motion } from 'framer-motion';
import Section from '../components/ui/Section';
import Card from '../components/ui/Card';
import { Users, Medal, Lightbulb, Target } from 'lucide-react';

const AboutPage = () => {
  useEffect(() => {
    document.title = 'About Us | SFON Technologies';
    window.scrollTo(0, 0);
  }, []);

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

  const values = [
    {
      icon: <Users size={24} />,
      title: 'Client-Centric Approach',
      description: 'We put our clients at the center of everything we do, ensuring solutions that truly meet their needs and exceed expectations.',
    },
    {
      icon: <Medal size={24} />,
      title: 'Excellence in Delivery',
      description: 'We maintain the highest standards in every project, focusing on quality, efficiency, and attention to detail.',
    },
    {
      icon: <Lightbulb size={24} />,
      title: 'Continuous Innovation',
      description: 'We stay at the forefront of technology, constantly exploring new ideas and approaches to solve complex challenges.',
    },
    {
      icon: <Target size={24} />,
      title: 'Result-Oriented Focus',
      description: 'We measure our success by the tangible outcomes and value we create for our clients and their businesses.',
    },
  ];

  const team = [
    {
      // name: '',
      position: 'CEO & Founder',
      // bio: 'Former Tech Lead at Google with 15+ years in enterprise software development.',
      // image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=300',
    },
    {
      name: '',
      position: 'CTO',
      // bio: 'Ex-Microsoft architect specializing in scalable cloud solutions and fintech.',
      // image: 'https://images.pexels.com/photos/3796217/pexels-photo-3796217.jpeg?auto=compress&cs=tinysrgb&w=300',
    },
    {
      // name: '',
      position: 'Head of Product',
      // bio: 'Product strategist with experience at leading healthcare technology firms.',
      // image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=300',
    },
    {
      // name: '',
      position: 'Director of Operations',
      // bio: 'Operations expert with a background in scaling technology companies.',
     // image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=300',
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-about-pattern bg-cover bg-center">
        <div className="absolute inset-0 bg-gradient-to-br from-dark-950/80 to-dark-900/40 z-0"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About SFON Technologies</h1>
            <p className="text-xl text-gray-300">Pioneering technology solutions that drive innovation and transform industries.</p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold mb-6">Our Story</h2>
            <p className="text-gray-400 mb-4">
              Founded in 2025, SFON Technologies began with a vision to bridge the gap between complex technology and real-world business challenges. What started as a specialized fintech consulting firm quickly expanded into a comprehensive technology partner serving multiple industries.
            </p>
            <p className="text-gray-400 mb-4">
              Our journey has been marked by continuous innovation, strategic growth, and an unwavering commitment to excellence. Today, we proudly serve clients across the globe, helping them navigate the rapidly evolving digital landscape with confidence.
            </p>
            <p className="text-gray-400">
             
            </p>
          </motion.div>
          
          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative z-10">
              <img
                src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="SFON Technologies team"
                className="rounded-xl shadow-xl"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary-600/20 rounded-lg z-0"></div>
            <div className="absolute -top-4 -left-4 w-48 h-48 bg-secondary-600/10 rounded-lg z-0"></div>
          </motion.div>
        </div>
      </Section>

      {/* Mission & Vision */}
      <Section className="bg-dark-800/50">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="glass-card p-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-gray-400">
                To empower organizations with innovative technology solutions that drive efficiency, growth, and competitive advantage. We strive to be the bridge that connects cutting-edge technology with practical business applications, creating meaningful impact for our clients and the communities they serve.
              </p>
            </motion.div>
          </div>
          
          <div className="glass-card p-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-gray-400">
                To be the global leader in technology solutions that transform industries and shape the future of digital business. We envision a world where technology simplifies complexity, enhances human capabilities, and creates sustainable value for businesses and society at large.
              </p>
            </motion.div>
          </div>
        </div>
      </Section>

      {/* Our Values */}
      <Section
        title="Our Core Values"
        subtitle="The principles that guide everything we do at SFON Technologies."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="glass-card p-6"
            >
              <div className="w-12 h-12 rounded-full bg-primary-900/30 flex items-center justify-center text-primary-400 mb-4">
                {value.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
              <p className="text-gray-400">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Leadership Team */}
      <Section
        title="Leadership Team"
        subtitle="Meet the experts leading our mission to transform industries with technology."
        className="bg-dark-800/50"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
            >
              <Card className="overflow-hidden">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                  <p className="text-primary-400 mb-3">{member.position}</p>
                  <p className="text-gray-400">{member.bio}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Awards & Recognition
      <Section
        title="Awards & Recognition"
        subtitle="Our commitment to excellence has been recognized by industry leaders."
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              year: '2024',
              award: 'Best FinTech Solution Provider',
              organization: 'Finance Technology Awards',
            },
            {
              year: '2023',
              award: 'Top Healthcare Technology Innovator',
              organization: 'Healthcare Tech Summit',
            },
            {
              year: '2023',
              award: 'Excellence in SaaS Development',
              organization: 'Cloud Computing Association',
            },
          ].map((award, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-6"
            >
              <span className="text-primary-400 text-sm">{award.year}</span>
              <h3 className="text-xl font-semibold my-2">{award.award}</h3>
              <p className="text-gray-400">{award.organization}</p>
            </motion.div>
          ))}
        </div>
      </Section> */}
    </>
  );
};

export default AboutPage;