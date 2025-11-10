'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, User, Calendar, Music, Home } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  
  // Hide navigation on auth pages
  const isAuthPage = pathname === '/login' || pathname === '/register';
  const shouldShowNavigation = pathname !== '/login' && pathname !== '/register';
  
  // Debug: Log the current pathname
  console.log('Current pathname:', pathname, 'isAuthPage:', isAuthPage, 'shouldShowNavigation:', shouldShowNavigation);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigation = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Artists', href: '/artists', icon: Music },
    { name: 'Events', href: '/events', icon: Calendar },
    { name: 'Post Event', href: '/submit-event', icon: Calendar },
  ];

  const handleNavigation = (item: { name: string; href?: string; scrollTo?: string; icon: React.ComponentType<{ className?: string }> }) => {
    if (item.href) {
      window.location.href = item.href;
    } else if (item.scrollTo) {
      // Scroll to section on home page
      if (pathname === '/') {
        document.getElementById(item.scrollTo)?.scrollIntoView({ behavior: 'smooth' });
      } else {
        // Navigate to home and scroll
        window.location.href = `/#${item.scrollTo}`;
      }
    }
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200/20 transition-all duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link 
            href="/"
            className="flex items-center space-x-2 group"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 rounded-full gradient-konkani flex items-center justify-center"
            >
              <span className="text-white font-bold text-lg">K</span>
            </motion.div>
            <span className="text-xl lg:text-2xl font-bold text-gray-900 group-hover:text-orange-600 transition-colors">
              Konkani Platform {pathname === '/login' || pathname === '/register' ? '(AUTH MODE)' : ''}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className={`hidden lg:flex items-center space-x-6 ${pathname === '/login' || pathname === '/register' ? '!hidden' : ''}`} style={pathname === '/login' || pathname === '/register' ? { display: 'none !important' } : {}}>
            {navigation.map((item) => (
              item.href ? (
                <Link
                  key={item.name}
                  href={item.href}
                  className="p-2 text-gray-700 hover:text-orange-600 hover:bg-gray-100 rounded-lg transition-all duration-200 group"
                  title={item.name}
                >
                  <item.icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </Link>
              ) : (
                <button
                  key={item.name}
                  onClick={() => handleNavigation(item)}
                  className="p-2 text-gray-700 hover:text-orange-600 hover:bg-gray-100 rounded-lg transition-all duration-200 group"
                  title={item.name}
                >
                  <item.icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </button>
              )
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            <Link
              href="/profile"
              className="text-gray-700 hover:text-orange-600 transition-colors font-medium"
            >
              Profile
            </Link>
            <Link
              href="/login"
              className="text-gray-700 hover:text-orange-600 transition-colors font-medium"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="px-6 py-2 bg-orange-500 text-white rounded-full hover:bg-orange-600 transition-all duration-200 hover:shadow-lg font-medium"
            >
              Join Us
            </Link>
          </div>

          {/* Mobile menu button - COMPLETELY REMOVED ON AUTH PAGES */}
          {pathname !== '/login' && pathname !== '/register' && (
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-gray-700" />
              ) : (
                <Menu className="w-6 h-6 text-gray-700" />
              )}
            </button>
          )}
        </div>
      </div>

      {/* Mobile Navigation - COMPLETELY REMOVED ON AUTH PAGES */}
      <AnimatePresence>
        {pathname !== '/login' && pathname !== '/register' && isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white/95 backdrop-blur-md border-t border-gray-200/20"
          >
            <div className="px-4 py-6 space-y-4">
              {navigation.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  {item.href ? (
                    <Link
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center justify-center p-3 text-gray-700 hover:text-orange-600 hover:bg-gray-100 rounded-lg transition-all duration-200 w-full"
                      title={item.name}
                    >
                      <item.icon className="w-6 h-6" />
                    </Link>
                  ) : (
                    <button
                      onClick={() => {
                        handleNavigation(item);
                        setIsMobileMenuOpen(false);
                      }}
                      className="flex items-center justify-center p-3 text-gray-700 hover:text-orange-600 hover:bg-gray-100 rounded-lg transition-all duration-200 w-full"
                      title={item.name}
                    >
                      <item.icon className="w-6 h-6" />
                    </button>
                  )}
                </motion.div>
              ))}
              <div className="pt-4 border-t border-gray-200 space-y-3">
                <Link
                  href="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-gray-700 hover:text-orange-600 transition-colors font-medium"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full px-6 py-3 bg-orange-500 text-white rounded-full hover:bg-orange-600 transition-all duration-200 text-center font-medium"
                >
                  Join Us
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;

