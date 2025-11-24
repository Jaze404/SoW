'use client';

import { useState, FormEvent } from 'react';
import { Search, ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface SearchBarProps {
  placeholder?: string;
  onSearch?: (query: string) => void;
  defaultQuery?: string;
  className?: string;
}

export default function SearchBar({ 
  placeholder = "Search events and artists", 
  onSearch,
  defaultQuery = '',
  className = ''
}: SearchBarProps) {
  const [query, setQuery] = useState(defaultQuery);
  const router = useRouter();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      if (onSearch) {
        onSearch(query.trim());
      } else {
        // Default behavior: navigate to search results
        router.push(`/search?q=${encodeURIComponent(query.trim())}`);
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className={`w-full max-w-4xl mx-auto ${className}`}>
      <div className="relative flex items-center bg-white rounded-full shadow-lg overflow-hidden">
        {/* Search Icon */}
        <div className="absolute left-6 z-10">
          <Search className="w-5 h-5 text-gray-400" />
        </div>
        
        {/* Input */}
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-14 pr-20 py-4 md:py-5 text-base md:text-lg text-gray-900 placeholder-gray-400 bg-transparent border-none outline-none focus:outline-none"
        />
        
        {/* Submit Button */}
        <button
          type="submit"
          className="absolute right-2 w-10 h-10 md:w-12 md:h-12 rounded-full bg-black text-white flex items-center justify-center hover:bg-gray-800 transition-colors focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2"
          aria-label="Search"
        >
          <ArrowRight className="w-5 h-5 md:w-6 md:h-6" />
        </button>
      </div>
    </form>
  );
}




