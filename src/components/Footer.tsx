'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [expandedSections, setExpandedSections] = useState({
    communities: true,
    stayUpdated: true,
    career: true,
    equity: false,
  });

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerSections = {
    communities: {
      title: 'COMMUNITIES',
      links: [
        { name: 'Creators', href: '/creators' },
        { name: 'Developers', href: '/developers' },
        { name: 'Artists', href: '/artists' },
        { name: 'Engineering', href: '/engineering' },
        { name: 'Research', href: '/research' },
      ],
    },
    stayUpdated: {
      title: 'STAY UPDATED',
      links: [
        { name: 'Latest', href: '/latest' },
        { name: 'Instagram', href: 'https://instagram.com' },
        { name: 'LinkedIn', href: 'https://linkedin.com' },
        { name: 'Twitter', href: 'https://twitter.com' },
        { name: 'YouTube', href: 'https://youtube.com' },
        { name: 'Podcast', href: '/podcast' },
      ],
    },
    career: {
      title: 'CAREER',
      links: [
        { name: 'Locations', href: '/locations' },
        { name: 'Being Here', href: '/being-here' },
        { name: 'Students', href: '/students' },
        { name: 'How We Hire', href: '/how-we-hire' },
        { name: 'All Jobs', href: '/jobs' },
      ],
    },
    equity: {
      title: 'EQUITY, DIVERSITY & IMPACT',
      links: [
        { name: 'Our Inclusive Workplace', href: '/inclusive-workplace' },
        { name: 'Mental Health', href: '/mental-health' },
        { name: 'Social Impact', href: '/social-impact' },
        { name: 'Climate Action', href: '/climate-action' },
      ],
    },
  };

  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Accordion Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {Object.entries(footerSections).map(([key, section]) => {
            const isExpanded = expandedSections[key as keyof typeof expandedSections];
            return (
              <div key={key} className="border-b border-white/10 pb-4">
                <button
                  onClick={() => toggleSection(key as keyof typeof expandedSections)}
                  className="w-full flex items-center justify-between mb-4 text-left group"
                >
                  <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                    {section.title}
                  </h3>
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-white transition-transform" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-white transition-transform" />
                  )}
                </button>
                <AnimatePresence>
                  {isExpanded && (
                    <motion.ul
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-3 overflow-hidden"
                    >
                      {section.links.map((link) => (
                        <li key={link.name}>
                          <Link
                            href={link.href}
                            className="text-sm text-white/70 hover:text-white transition-colors duration-200 block"
                          >
                            {link.name}
                          </Link>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-wrap items-center gap-6 text-sm text-white/70">
            <span>© {currentYear} Konkani Platform</span>
            <Link href="/legal" className="hover:text-white transition-colors">
              Legal
            </Link>
            <Link href="/privacy-center" className="hover:text-white transition-colors">
              Privacy center
            </Link>
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy policy
            </Link>
            <Link href="/about-ads" className="hover:text-white transition-colors">
              About ads
            </Link>
          </div>

          {/* Scroll to Top Button */}
          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center transition-colors duration-200 ml-auto md:ml-0"
            aria-label="Scroll to top"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
