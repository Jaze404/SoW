'use client';

import { motion } from 'framer-motion';
import { 
  Facebook, 
  Instagram, 
  Twitter, 
  Youtube, 
  Mail, 
  Phone, 
  MapPin,
  Heart
} from 'lucide-react';
import Link from 'next/link';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    platform: [
      { name: 'About Us', href: '/about' },
      { name: 'How It Works', href: '/how-it-works' },
      { name: 'Pricing', href: '/pricing' },
      { name: 'Contact', href: '/contact' },
    ],
    artists: [
      { name: 'Browse Artists', href: '/artists' },
      { name: 'Artist Guidelines', href: '/artist-guidelines' },
      { name: 'Success Stories', href: '/success-stories' },
      { name: 'Join as Artist', href: '/register?type=artist' },
    ],
    events: [
      { name: 'Upcoming Events', href: '/events' },
      { name: 'Post Your Event', href: '/submit-event' },
      { name: 'Event Guidelines', href: '/event-guidelines' },
      { name: 'Event Calendar', href: '/calendar' },
    ],
    support: [
      { name: 'Help Center', href: '/help' },
      { name: 'Community Guidelines', href: '/guidelines' },
      { name: 'Privacy Policy', href: '/privacy' },
      { name: 'Terms of Service', href: '/terms' },
    ],
  };

  const socialLinks = [
    { name: 'Facebook', href: '#', icon: Facebook },
    { name: 'Instagram', href: '#', icon: Instagram },
    { name: 'Twitter', href: '#', icon: Twitter },
    { name: 'YouTube', href: '#', icon: Youtube },
  ];

  return (
    <footer className="bg-black/80 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8 lg:gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Link href="/" className="flex items-center space-x-3 mb-8 group">
                <motion.div
                  whileHover={{ scale: 1.05, rotate: 5 }}
                  className="w-12 h-12 rounded-2xl gradient-primary flex items-center justify-center shadow-lg"
                >
                  <span className="text-white font-bold text-xl">K</span>
                </motion.div>
                        <span className="text-xl sm:text-2xl font-bold text-white group-hover:text-duotone-primary-400 transition-colors">
                  Konkani Platform
                </span>
              </Link>
              
              <p className="text-white mb-6 sm:mb-8 max-w-md leading-relaxed text-base sm:text-lg">
                Connecting Konkani artists and event organizers worldwide. 
                Discover talent, create memorable events, and celebrate our rich cultural heritage.
              </p>

              {/* Contact Info */}
                      <div className="space-y-3 sm:space-y-4">
                <div className="flex items-center space-x-3 text-white hover:text-orange-400 transition-colors">
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-orange-500" />
                  <span className="font-medium text-sm sm:text-base">hello@konkaniplatform.com</span>
                </div>
                <div className="flex items-center space-x-3 text-white hover:text-orange-400 transition-colors">
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-orange-500" />
                  <span className="font-medium text-sm sm:text-base">+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-3 text-white hover:text-orange-400 transition-colors">
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-orange-500" />
                  <span className="font-medium text-sm sm:text-base">Mumbai, India</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Links Sections */}
          {Object.entries(footerLinks).map(([section, links], index) => (
            <motion.div
              key={section}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <h3 className="font-bold text-white mb-6 capitalize text-lg">
                {section}
              </h3>
              <ul className="space-y-4">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-white hover:text-orange-400 transition-colors duration-300 font-medium"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Newsletter Signup */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 pt-12 border-t border-reactbits-secondary-700"
        >
          <div className="max-w-lg">
            <h3 className="font-bold text-white mb-3 text-xl">
              Stay Updated
            </h3>
            <p className="text-white mb-6 text-lg">
              Get the latest news about Konkani events and artists.
            </p>
            <div className="flex space-x-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 bg-reactbits-secondary-800 border border-reactbits-secondary-600 rounded-xl text-white placeholder-reactbits-secondary-400 focus:outline-none focus:ring-2 focus:ring-reactbits-primary-500 focus:border-transparent transition-all duration-300"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 gradient-button text-white rounded-xl hover:gradient-button-hover transition-all duration-300 font-semibold shadow-lg hover:shadow-lg"
              >
                Subscribe
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 pt-8 border-t border-reactbits-secondary-700 flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0"
        >
          <div className="flex items-center space-x-2 text-white">
            <span className="text-lg">© {currentYear} Konkani Platform. Made with</span>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <Heart className="w-5 h-5 text-orange-500 fill-current" />
            </motion.div>
            <span className="text-lg">for the Konkani community.</span>
          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-4">
            {socialLinks.map((social) => (
              <motion.a
                key={social.name}
                href={social.href}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="p-3 rounded-xl bg-gray-800 hover:bg-orange-500 text-white hover:text-white transition-all duration-300 shadow-lg hover:shadow-lg"
              >
                <social.icon className="w-5 h-5" />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;

