import { motion } from 'framer-motion';
import Section from '../ui/Section';

const clients = [
  { name: 'Client 1', logo: 'https://via.placeholder.com/150x60?text=Client+1' },
  { name: 'Client 2', logo: 'https://via.placeholder.com/150x60?text=Client+2' },
  { name: 'Client 3', logo: 'https://via.placeholder.com/150x60?text=Client+3' },
  { name: 'Client 4', logo: 'https://via.placeholder.com/150x60?text=Client+4' },
  { name: 'Client 5', logo: 'https://via.placeholder.com/150x60?text=Client+5' },
  { name: 'Client 6', logo: 'https://via.placeholder.com/150x60?text=Client+6' },
];

const ClientsSection = () => {
  return (
    <Section className="bg-dark-800/50">
      <div className="text-center mb-10">
        <h3 className="text-lg text-gray-400 mb-2">Trusted by industry leaders</h3>
        <h2 className="text-2xl font-bold">Our Valued Partners</h2>
      </div>
      
      <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
        {clients.map((client, index) => (
          <motion.div
            key={index}
            className="grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <img
              src={client.logo}
              alt={client.name}
              className="h-10 md:h-12"
            />
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default ClientsSection;