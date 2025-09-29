import { useRef, useEffect, useState } from 'react';
import { 
  Facebook, 
  Twitter, 
  Linkedin, 
  Instagram, 
  Mail, 
  Phone, 
  MapPin,
  ChevronRight,
  ArrowUpRight
} from 'lucide-react';
import { ReactNode } from 'react';
import sfonLogo from '../../assets/1n11.png';

// Define props for the Link component
interface LinkProps {
  to: string;
  children: ReactNode;
  className?: string;
  [key: string]: any; // For additional props like aria-label
} 

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  // Intersection Observer for fade-in animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.2 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const Link = ({ to, children, className, ...props }: LinkProps) => (
    <a
      href={to}
      className={`transition-all duration-300 ${className || ''}`}
      rel="noopener noreferrer"
      {...props}
    >
      {children}
    </a>
  );

  return (
    <footer
      ref={containerRef}
      className="relative bg-gray-950 text-gray-200 overflow-hidden"
    >
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-indigo-950 to-gray-950 animate-gradient" />

      {/* SFON Watermark */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <span
          className="text-[24rem] font-extrabold text-transparent select-none animate-pulse-slow"
          style={{
            WebkitTextStroke: '1.5px rgba(138, 92, 246, 0.77)',
            opacity: 0.25,
            letterSpacing: '0.05em',
          }}
        >
          SFON
        </span>
      </div>

            <div className="relative z-10 container mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* --- COMPANY INFO (MODIFIED SECTION) --- */}
          <div className={`space-y-6 transition-all duration-700 ease-out ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
            <Link to="/" className="inline-flex items-center gap-3 group">
              {/* 2. ADDED THE LOGO IMAGE */}
              <img
                src={sfonLogo}
                alt="SFON Technologies Logo"
                className="h-9 w-auto" // Consistent height
              />
              <span className="gradient-text">SFON</span> Technologies LLP
            </Link>
            <p className="text-gray-300 text-sm leading-relaxed max-w-xs font-light">
              Pioneering innovative solutions for fintech, healthcare, SaaS, and comprehensive IT services.
            </p>
            <div className="flex space-x-4">
              {[
                { Icon: Facebook, label: 'Facebook', href: '#', color: 'hover:text-blue-400' },
                { Icon: Twitter, label: 'Twitter', href: '#', color: 'hover:text-sky-400' },
                { Icon: Linkedin, label: 'LinkedIn', href: '#', color: 'hover:text-blue-500' },
                { Icon: Instagram, label: 'Instagram', href: '#', color: 'hover:text-pink-400' }
              ].map(({ Icon, label, href, color }) => (
                <Link
                  key={label}
                  to={href}
                  aria-label={`Visit our ${label} page`}
                  className={`text-gray-400 ${color} hover:scale-110 transition-all duration-300 hover:shadow-lg`}
                >
                  <Icon size={22} />
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className={`space-y-6 transition-all duration-700 delay-100 ease-out ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
            <h3 className="text-xl font-semibold text-white tracking-tight">Quick Links</h3>
            <ul className="space-y-3">
              {['About', 'Services', 'Contact'].map((item, index) => (
                <li key={item} style={{ transitionDelay: `${index * 100}ms` }}>
                  <Link
                    to={`/${item.toLowerCase()}`}
                    className="text-gray-300 hover:text-white flex items-center group"
                  >
                    <ChevronRight className="h-4 w-4 mr-2 text-indigo-400 group-hover:text-white transition-colors duration-300" />
                    <span className="relative text-sm font-medium">
                      {item}
                      <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-indigo-400 group-hover:w-full transition-all duration-300" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className={`space-y-6 transition-all duration-700 delay-200 ease-out ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
            <h3 className="text-xl font-semibold text-white tracking-tight">Our Services</h3>
            <ul className="space-y-3">
              {[
                { name: 'FinTech Solutions', path: '/services#fintech' },
                { name: 'Healthcare Tech', path: '/services#healthcare' },
                { name: 'SaaS Development', path: '/services#saas' },
                { name: 'Cloud Services', path: '/services#cloud' },
                { name: 'DevOps & CI/CD', path: '/services#devops' },
                { name: 'Cybersecurity', path: '/services#security' },
                { name: 'AI & ML Solutions', path: '/services#ai' },
                { name: 'IT Consulting', path: '/services#consulting' },
              ].map((service, index) => (
                <li key={service.name} style={{ transitionDelay: `${index * 50}ms` }}>
                  <Link
                    to={service.path}
                    className="text-gray-300 hover:text-white flex items-center group"
                  >
                    <ChevronRight className="h-4 w-4 mr-2 text-indigo-400 group-hover:text-white transition-colors duration-300" />
                    <span className="relative text-sm font-medium">
                      {service.name}
                      <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-indigo-400 group-hover:w-full transition-all duration-300" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className={`space-y-6 transition-all duration-700 delay-300 ease-out ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
            <h3 className="text-xl font-semibold text-white tracking-tight">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start group">
                <MapPin className="h-5 w-5 text-indigo-400 mr-3 mt-1 group-hover:text-white transition-colors duration-300" />
                <span className="text-gray-300 text-sm leading-relaxed font-light group-hover:text-white">
                  #8-1-347 to 351, Unit 5, 4th Floor, Shaikpet Road, Tolichowki, Hyderabad, Telangana -500008
                </span>
              </li>
              <li className="flex items-center group">
                <Phone className="h-5 w-5 text-indigo-400 mr-3 group-hover:text-white transition-colors duration-300" />
                <Link
                  to="tel:04045087316"
                  className="text-gray-300 hover:text-white relative font-medium"
                >
                  040-45087316
                  <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-indigo-400 group-hover:w-full transition-all duration-300" />
                </Link>
              </li>
              <li className="flex items-center group">
                <Mail className="h-5 w-5 text-indigo-400 mr-3 group-hover:text-white transition-colors duration-300" />
                <Link
                  to="mailto:info@sfontechnologies.com"
                  className="text-gray-300 hover:text-white relative font-medium"
                >
                  info@sfontechnologies.com
                  <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-indigo-400 group-hover:w-full transition-all duration-300" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700/50 my-10" />

        {/* Bottom Section */}
        <div className={`flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 transition-all duration-700 delay-400 ease-out ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <p className="text-gray-400 text-sm font-light">
            © {currentYear} <span className="text-white font-medium">SFON Technologies LLP</span>. All rights reserved.
          </p>
          <div className="flex space-x-6">
            {[
              { name: 'Privacy Policy', path: '/privacy' },
              { name: 'Terms of Service', path: '/terms' },
              // { name: 'Cookie Policy', path: '/cookies' }
            ].map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="text-gray-400 hover:text-white text-sm font-medium relative group"
              >
                <span className="flex items-center">
                  {item.name}
                  <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </span>
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-indigo-400 group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Custom Tailwind Animation */}
      <style>{`
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 15s ease infinite;
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.25; }
          50% { opacity: 0.35; }
        }
        .animate-pulse-slow {
          animation: pulse-slow 6s ease-in-out infinite;
        }
      `}</style>
    </footer>
  );
};

export default Footer;