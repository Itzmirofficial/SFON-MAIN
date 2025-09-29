import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import Section from '../ui/Section';

const testimonials = [
  {
    id: 1,
    content: "SFON Technologies transformed our banking infrastructure with their innovative fintech solutions. Their approach to security and compliance was impressive.",
    author: "Sarah Johnson",
    position: "CTO, Financial Services Inc.",
    avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150",
  },
  {
    id: 2,
    content: "Working with SFON on our healthcare management system was a game-changer. They understood our unique challenges and delivered a solution that exceeded expectations.",
    author: "Dr. Michael Chen",
    position: "Director of IT, Regional Hospital Network",
    avatar: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150",
  },
  {
    id: 3,
    content: "The SaaS platform SFON built for us has been instrumental in our growth. Their attention to detail and focus on user experience set them apart from other developers.",
    author: "Alex Rivera",
    position: "Founder, TechStart",
    avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150",
  },
];

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);

  const next = () => {
    setCurrent((current + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrent((current - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <Section className="bg-gradient-to-br from-dark-800 to-dark-900">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block text-primary-400 mb-2">Testimonials</span>
          <h2 className="text-3xl md:text-4xl font-bold">What Our Clients Say</h2>
        </div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="glass-card p-8 md:p-10"
            >
              <Quote 
                className="text-primary-400/30 w-16 h-16 mb-6" 
                strokeWidth={1}
              />
              
              <p className="text-lg md:text-xl mb-8 text-gray-300">
                "{testimonials[current].content}"
              </p>
              
              <div className="flex items-center">
                <img
                  src={testimonials[current].avatar}
                  alt={testimonials[current].author}
                  className="w-14 h-14 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-semibold">{testimonials[current].author}</h4>
                  <p className="text-sm text-gray-400">{testimonials[current].position}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === current ? 'bg-primary-400' : 'bg-gray-600'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

          <button
            onClick={prev}
            className="absolute top-1/2 -left-4 md:-left-6 -translate-y-1/2 w-10 h-10 rounded-full bg-dark-800 border border-dark-600 flex items-center justify-center text-gray-400 hover:text-white hover:border-primary-600 transition-colors"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={20} />
          </button>
          
          <button
            onClick={next}
            className="absolute top-1/2 -right-4 md:-right-6 -translate-y-1/2 w-10 h-10 rounded-full bg-dark-800 border border-dark-600 flex items-center justify-center text-gray-400 hover:text-white hover:border-primary-600 transition-colors"
            aria-label="Next testimonial"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </Section>
  );
};

export default TestimonialsSection;