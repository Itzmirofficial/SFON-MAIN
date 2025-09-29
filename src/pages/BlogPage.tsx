import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, Clock, Tag } from 'lucide-react';
import Section from '../components/ui/Section';
import Card from '../components/ui/Card';

const blogPosts = [
  {
    id: 1,
    title: "The Future of Banking: Embedded Finance Revolution",
    excerpt: "How embedded finance is transforming the banking industry and creating new opportunities for businesses.",
    image: "https://images.pexels.com/photos/8370752/pexels-photo-8370752.jpeg?auto=compress&cs=tinysrgb&w=800",
    date: "Apr 12, 2025",
    readTime: "8 min read",
    category: "FinTech",
    author: {
      name: "Sarah Johnson",
      avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150"
    }
  },
  {
    id: 2,
    title: "Healthcare Interoperability: Breaking Down Data Silos",
    excerpt: "Exploring solutions to the healthcare industry's biggest data challenge and how it improves patient outcomes.",
    image: "https://images.pexels.com/photos/7579831/pexels-photo-7579831.jpeg?auto=compress&cs=tinysrgb&w=800",
    date: "Mar 28, 2025",
    readTime: "6 min read",
    category: "Healthcare",
    author: {
      name: "Dr. Michael Chen",
      avatar: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150"
    }
  },
  {
    id: 3,
    title: "Building SaaS for Scale: Architecture Decisions that Matter",
    excerpt: "Critical architectural choices that determine the success and scalability of modern SaaS applications.",
    image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800",
    date: "Mar 15, 2025",
    readTime: "10 min read",
    category: "SaaS",
    author: {
      name: "Alex Rivera",
      avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150"
    }
  },
  {
    id: 4,
    title: "AI in Financial Services: Beyond the Hype",
    excerpt: "A practical guide to implementing AI solutions in financial services with real-world case studies.",
    image: "https://images.pexels.com/photos/7567443/pexels-photo-7567443.jpeg?auto=compress&cs=tinysrgb&w=800",
    date: "Mar 10, 2025",
    readTime: "7 min read",
    category: "FinTech",
    author: {
      name: "James Wilson",
      avatar: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150"
    }
  },
  {
    id: 5,
    title: "The Rise of Edge Computing in Healthcare",
    excerpt: "How edge computing is revolutionizing healthcare delivery and patient monitoring systems.",
    image: "https://images.pexels.com/photos/3825586/pexels-photo-3825586.jpeg?auto=compress&cs=tinysrgb&w=800",
    date: "Mar 5, 2025",
    readTime: "5 min read",
    category: "Healthcare",
    author: {
      name: "Emma Thompson",
      avatar: "https://images.pexels.com/photos/3796217/pexels-photo-3796217.jpeg?auto=compress&cs=tinysrgb&w=150"
    }
  },
  {
    id: 6,
    title: "DevOps Best Practices for Modern Teams",
    excerpt: "Essential DevOps practices and tools that every development team should implement.",
    image: "https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800",
    date: "Feb 28, 2025",
    readTime: "9 min read",
    category: "DevOps",
    author: {
      name: "Chris Martinez",
      avatar: "https://images.pexels.com/photos/937481/pexels-photo-937481.jpeg?auto=compress&cs=tinysrgb&w=150"
    }
  }
];

const categories = [
  { name: 'All', count: 15 },
  { name: 'FinTech', count: 6 },
  { name: 'Healthcare', count: 4 },
  { name: 'SaaS', count: 3 },
  { name: 'DevOps', count: 2 },
];

const BlogPage = () => {
  useEffect(() => {
    document.title = 'Blog | SFON Technologies';
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-hero-pattern bg-cover bg-center">
        <div className="absolute inset-0 bg-gradient-to-br from-dark-950/80 to-dark-900/40 z-0"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Tech Insights & News</h1>
            <p className="text-xl text-gray-300">Stay updated with the latest trends, insights, and innovations in technology.</p>
          </div>
        </div>
      </section>

      <Section>
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Content */}
          <div className="lg:w-3/4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {blogPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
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
                        <div className="flex items-center text-xs text-gray-500">
                          <Calendar className="w-4 h-4 mr-1" />
                          {post.date}
                        </div>
                      </div>
                      <h3 className="text-xl font-semibold mb-3">{post.title}</h3>
                      <p className="text-gray-400 mb-4">{post.excerpt}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <img
                            src={post.author.avatar}
                            alt={post.author.name}
                            className="w-8 h-8 rounded-full mr-2"
                          />
                          <div className="text-sm">
                            <p className="text-gray-300">{post.author.name}</p>
                            <div className="flex items-center text-gray-500">
                              <Clock className="w-3 h-3 mr-1" />
                              {post.readTime}
                            </div>
                          </div>
                        </div>
                        <button className="text-primary-400 hover:text-primary-300 flex items-center text-sm font-medium">
                          Read more
                          <ArrowRight className="ml-1 h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-12 flex justify-center">
              <nav className="flex items-center space-x-2">
                <button className="px-4 py-2 border border-dark-600 rounded-lg hover:border-primary-600 text-gray-400 hover:text-primary-400">
                  Previous
                </button>
                <button className="px-4 py-2 bg-primary-600 text-white rounded-lg">1</button>
                <button className="px-4 py-2 border border-dark-600 rounded-lg hover:border-primary-600 text-gray-400 hover:text-primary-400">2</button>
                <button className="px-4 py-2 border border-dark-600 rounded-lg hover:border-primary-600 text-gray-400 hover:text-primary-400">3</button>
                <button className="px-4 py-2 border border-dark-600 rounded-lg hover:border-primary-600 text-gray-400 hover:text-primary-400">
                  Next
                </button>
              </nav>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:w-1/4">
            {/* Categories */}
            <Card className="p-6 mb-8">
              <h3 className="text-xl font-semibold mb-4">Categories</h3>
              <div className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category.name}
                    className="flex items-center justify-between w-full p-2 rounded-lg hover:bg-dark-800 transition-colors"
                  >
                    <span className="flex items-center">
                      <Tag className="w-4 h-4 mr-2 text-primary-400" />
                      {category.name}
                    </span>
                    <span className="text-sm text-gray-500">{category.count}</span>
                  </button>
                ))}
              </div>
            </Card>

            {/* Newsletter */}
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-4">Newsletter</h3>
              <p className="text-gray-400 mb-4">
                Subscribe to our newsletter to get the latest updates and insights.
              </p>
              <form className="space-y-4">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-2 bg-dark-700 border border-dark-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-transparent"
                />
                <button
                  type="submit"
                  className="w-full px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                >
                  Subscribe
                </button>
              </form>
            </Card>
          </div>
        </div>
      </Section>
    </>
  );
};

export default BlogPage;