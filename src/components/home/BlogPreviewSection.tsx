import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Section from '../ui/Section';
import Card from '../ui/Card';
import Button from '../ui/Button';

const blogPosts = [
  {
    id: 1,
    title: "The Future of Banking: Embedded Finance Revolution",
    excerpt: "How embedded finance is transforming the banking industry and creating new opportunities for businesses.",
    image: "https://images.pexels.com/photos/8370752/pexels-photo-8370752.jpeg?auto=compress&cs=tinysrgb&w=600",
    date: "Apr 12, 2025",
    category: "FinTech",
  },
  {
    id: 2,
    title: "Healthcare Interoperability: Breaking Down Data Silos",
    excerpt: "Exploring solutions to the healthcare industry's biggest data challenge and how it improves patient outcomes.",
    image: "https://images.pexels.com/photos/7579831/pexels-photo-7579831.jpeg?auto=compress&cs=tinysrgb&w=600",
    date: "Mar 28, 2025",
    category: "Healthcare",
  },
  {
    id: 3,
    title: "Building SaaS for Scale: Architecture Decisions that Matter",
    excerpt: "Critical architectural choices that determine the success and scalability of modern SaaS applications.",
    image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600",
    date: "Mar 15, 2025",
    category: "SaaS",
  },
];

const BlogPreviewSection = () => {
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
    <Section
      title="Latest from Our Blog"
      subtitle="Insights, news, and expert perspectives on technology and innovation."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogPosts.map((post, index) => (
          <motion.div key={post.id} variants={itemVariants}>
            <Card className="h-full overflow-hidden">
              <div className="aspect-video overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 bg-primary-900/30 text-primary-400 text-xs rounded-full">
                    {post.category}
                  </span>
                  <span className="text-xs text-gray-500">{post.date}</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">{post.title}</h3>
                <p className="text-gray-400 mb-4">{post.excerpt}</p>
                <Link
                  to={`/blog/${post.id}`}
                  className="text-primary-400 hover:text-primary-300 flex items-center font-medium"
                >
                  Read more
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
      
      <div className="mt-10 text-center">
        <Link to="/blog">
          <Button variant="outline">
            View All Posts
          </Button>
        </Link>
      </div>
    </Section>
  );
};

export default BlogPreviewSection;