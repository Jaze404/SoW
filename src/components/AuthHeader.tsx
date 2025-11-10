'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const AuthHeader = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  
  console.log('AuthHeader is being rendered');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-neutral-200' 
          : 'bg-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 rounded-full gradient-konkani flex items-center justify-center"
            >
              <span className="text-white font-bold text-lg">K</span>
            </motion.div>
            <span className="text-xl lg:text-2xl font-bold text-neutral-900 group-hover:text-konkani-coral-600 transition-colors">
              Konkani Platform (AUTH)
            </span>
          </Link>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            <Link
              href="/login"
              className="text-neutral-700 hover:text-konkani-coral-600 transition-colors font-medium"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="px-6 py-2 bg-konkani-coral-500 text-white rounded-full hover:bg-konkani-coral-600 transition-all duration-200 hover:shadow-konkani font-medium"
            >
              Join Us
            </Link>
          </div>
        </div>
      </div>
    </motion.header>
  );
};

export default AuthHeader;
