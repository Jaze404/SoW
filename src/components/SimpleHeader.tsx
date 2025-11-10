'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import LanguageSwitcher from './LanguageSwitcher';
import { useLanguage } from '@/contexts/LanguageContext';

const SimpleHeader = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { t } = useLanguage();
  const pathname = usePathname();
  
  // Hide buttons on auth pages
  const isAuthPage = pathname === '/login' || pathname === '/register';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled 
            ? 'backdrop-blur-xl shadow-lg border-b border-white/20' 
            : 'bg-transparent'
        }`}
        style={{
          background: isScrolled 
            ? 'linear-gradient(135deg, rgba(254, 234, 240, 0.9) 0%, rgba(240, 148, 16, 0.9) 100%)'
            : 'transparent'
        }}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2 sm:space-x-3 group">
              <div className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 rounded-lg sm:rounded-xl bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-sm sm:text-lg lg:text-xl">K</span>
              </div>
              <span className={`text-base sm:text-lg lg:text-xl xl:text-2xl font-bold transition-colors duration-200 font-kelly-heading ${
                isScrolled 
                  ? 'text-white' 
                  : 'text-black'
              }`}>
                <span className="hidden sm:inline">Konkani Platform</span>
                <span className="sm:hidden">Konkani</span>
              </span>
            </Link>


            {/* Right-aligned group: CTA Buttons, Mobile Menu Button, and Language Switcher */}
            <div className="flex items-center space-x-2 sm:space-x-4">
              {/* Desktop CTA Buttons - Hidden on auth pages */}
              {!isAuthPage && (
                <div className="hidden lg:flex items-center space-x-6">
                <Link
                  href="/login"
                  className={`transition-colors font-medium text-sm px-4 py-2 rounded-lg transition-all duration-200 font-kelly-nav ${
                    isScrolled
                      ? 'text-white/90 hover:text-white hover:bg-white/20'
                      : 'text-duotone-neutral-600 hover:text-duotone-primary-500 hover:bg-duotone-neutral-100'
                  }`}
                >
                  {t.navigation.login}
                </Link>
                <Link
                  href="/register"
                  className={`px-6 py-3 text-white rounded-xl transition-all duration-200 hover:shadow-lg font-medium text-sm flex items-center space-x-2 group font-kelly-nav ${
                    isScrolled 
                      ? 'bg-white/20 backdrop-blur-sm border border-white/30 hover:bg-white/30' 
                      : 'bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600'
                  }`}
                >
                  <span className="whitespace-nowrap">{t.navigation.register}</span>
                  <span className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200">
                    →
                  </span>
                </Link>
                </div>
              )}

              {/* Mobile Menu Button - Hidden on auth pages */}
              {!isAuthPage && (
                <button
                  onClick={toggleMobileMenu}
                  className={`lg:hidden p-1.5 sm:p-2 rounded-lg transition-colors ${
                    isScrolled 
                      ? 'text-white/90 hover:text-white hover:bg-white/20' 
                      : 'text-duotone-neutral-600 hover:text-duotone-primary-500 hover:bg-duotone-neutral-100'
                  }`}
                  aria-label="Toggle mobile menu"
                >
                  <motion.div
                    animate={{ rotate: isMobileMenuOpen ? 90 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {isMobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
                  </motion.div>
                </button>
              )}

              {/* Language Switcher - Always visible, positioned at the far right */}
              <div className="flex items-center">
                <LanguageSwitcher />
              </div>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu - Hidden on auth pages */}
      {!isAuthPage && (
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="fixed top-14 sm:top-16 left-0 right-0 z-40 backdrop-blur-xl border-b border-white/20 shadow-lg lg:hidden"
              style={{
                background: 'linear-gradient(135deg, rgba(254, 234, 240, 0.95) 0%, rgba(240, 148, 16, 0.95) 100%)'
              }}
            >
              <div className="px-3 sm:px-4 py-4 sm:py-6 space-y-3 sm:space-y-4">
                <Link
                  href="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full text-center px-4 sm:px-6 py-2.5 sm:py-3 text-white/90 hover:text-white hover:bg-white/20 rounded-xl transition-colors font-medium text-sm sm:text-base"
                >
                  {t.navigation.login}
                </Link>
                <Link
                  href="/register"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full text-center px-4 sm:px-6 py-2.5 sm:py-3 bg-white/20 backdrop-blur-sm border border-white/30 text-white rounded-xl hover:bg-white/30 transition-all duration-300 font-medium text-sm sm:text-base"
                >
                  {t.navigation.register}
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </>
  );
};

export default SimpleHeader;
