'use client';

import { Moon, Sun } from 'lucide-react';
import { useContext } from 'react';
import { ThemeContext } from '@/contexts/ThemeContext';

export default function ThemeToggle() {
  const context = useContext(ThemeContext);
  
  if (!context) {
    return null;
  }
  
  const { theme, toggleTheme } = context;

  return (
    <button
      onClick={toggleTheme}
      className="relative w-12 h-6 rounded-full bg-gray-300 dark:bg-gray-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2"
      aria-label="Toggle theme"
    >
      <div
        className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white dark:bg-gray-900 transition-transform duration-300 flex items-center justify-center ${
          theme === 'dark' ? 'translate-x-6' : 'translate-x-0'
        }`}
      >
        {theme === 'dark' ? (
          <Moon className="w-3 h-3 text-red-500" />
        ) : (
          <Sun className="w-3 h-3 text-orange-500" />
        )}
      </div>
    </button>
  );
}

