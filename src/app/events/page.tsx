'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  Calendar, 
  MapPin, 
  Users, 
  Clock,
  SlidersHorizontal
} from 'lucide-react';
import Link from 'next/link';
import ReportButton from '@/components/ReportButton';

interface Event {
  id: number;
  title: string;
  description: string;
  date: string;
  location: string;
  address: string;
  maxAttendees: number;
  currentAttendees: number;
  price: number;
  category: string;
  status: string;
  featuredArtists: number[];
  tags: string[];
  images: string[];
  requirements: string[];
  isVerified: boolean;
}

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    category: '',
    location: '',
    minPrice: '',
    maxPrice: '',
    dateFrom: '',
    dateTo: ''
  });
  const [showFilters, setShowFilters] = useState(false);

  // Mock data for demo
  useEffect(() => {
    const mockEvents: Event[] = [
      {
        id: 1,
        title: 'Konkani Cultural Festival 2024',
        description: 'A grand celebration of Konkani culture featuring traditional music, dance, and cuisine. Join us for an unforgettable evening of cultural performances and community bonding.',
        date: '2024-03-15T18:00:00Z',
        location: 'Mumbai, Maharashtra',
        address: 'Bandra Kurla Complex, Mumbai',
        maxAttendees: 500,
        currentAttendees: 350,
        price: 0,
        category: 'festival',
        status: 'upcoming',
        featuredArtists: [1, 2, 3],
        tags: ['cultural', 'music', 'dance', 'community'],
        images: ['/images/festival1.jpg', '/images/festival2.jpg'],
        requirements: ['Traditional attire encouraged', 'All ages welcome'],
        isVerified: true
      },
      {
        id: 2,
        title: 'Traditional Music Concert',
        description: 'An intimate evening of traditional Konkani music featuring renowned artists from Goa and Karnataka. Experience the soulful melodies of our cultural heritage.',
        date: '2024-03-22T19:30:00Z',
        location: 'Goa, India',
        address: 'Kala Academy, Panaji',
        maxAttendees: 200,
        currentAttendees: 120,
        price: 500,
        category: 'concert',
        status: 'upcoming',
        featuredArtists: [1, 2],
        tags: ['music', 'traditional', 'concert'],
        images: ['/images/concert1.jpg'],
        requirements: ['Advance booking required'],
        isVerified: true
      },
      {
        id: 3,
        title: 'Dance Workshop Series',
        description: 'Learn traditional Konkani dance forms from expert instructors. Perfect for beginners and intermediate dancers. Includes costume and music.',
        date: '2024-03-28T10:00:00Z',
        location: 'Bangalore, Karnataka',
        address: 'Cultural Center, Koramangala',
        maxAttendees: 150,
        currentAttendees: 85,
        price: 1200,
        category: 'workshop',
        status: 'upcoming',
        featuredArtists: [3],
        tags: ['dance', 'workshop', 'learning'],
        images: ['/images/workshop1.jpg'],
        requirements: ['Comfortable clothing', 'Water bottle'],
        isVerified: true
      },
      {
        id: 4,
        title: 'Devotional Music Evening',
        description: 'A spiritual evening of Konkani devotional songs and bhajans. Join us for prayers, music, and community fellowship.',
        date: '2024-04-05T18:30:00Z',
        location: 'Mangalore, Karnataka',
        address: 'Shri Venkataramana Temple, Car Street',
        maxAttendees: 300,
        currentAttendees: 180,
        price: 0,
        category: 'spiritual',
        status: 'upcoming',
        featuredArtists: [1, 5],
        tags: ['devotional', 'spiritual', 'community'],
        images: ['/images/devotional1.jpg'],
        requirements: ['Traditional attire', 'All ages welcome'],
        isVerified: true
      },
      {
        id: 5,
        title: 'Fusion Music Night',
        description: 'Experience the perfect blend of traditional Konkani music with contemporary sounds. Featuring talented musicians and innovative arrangements.',
        date: '2024-04-12T20:00:00Z',
        location: 'Pune, Maharashtra',
        address: 'Bal Gandharva Rangmandir',
        maxAttendees: 400,
        currentAttendees: 250,
        price: 800,
        category: 'concert',
        status: 'upcoming',
        featuredArtists: [4, 6],
        tags: ['fusion', 'contemporary', 'music'],
        images: ['/images/fusion1.jpg'],
        requirements: ['Advance booking required'],
        isVerified: true
      },
      {
        id: 6,
        title: 'Children\'s Cultural Program',
        description: 'A fun-filled day of Konkani cultural activities for children. Includes storytelling, music, dance, and traditional games.',
        date: '2024-04-20T10:00:00Z',
        location: 'Goa, India',
        address: 'Children\'s Cultural Center, Panaji',
        maxAttendees: 100,
        currentAttendees: 45,
        price: 300,
        category: 'family',
        status: 'upcoming',
        featuredArtists: [3],
        tags: ['children', 'family', 'educational'],
        images: ['/images/children1.jpg'],
        requirements: ['Children 5-12 years', 'Parental supervision required'],
        isVerified: true
      }
    ];

    setTimeout(() => {
      setEvents(mockEvents);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCategory = !filters.category || event.category === filters.category;
    const matchesLocation = !filters.location || event.location.toLowerCase().includes(filters.location.toLowerCase());
    const matchesMinPrice = !filters.minPrice || event.price >= parseInt(filters.minPrice);
    const matchesMaxPrice = !filters.maxPrice || event.price <= parseInt(filters.maxPrice);
    const matchesDateFrom = !filters.dateFrom || new Date(event.date) >= new Date(filters.dateFrom);
    const matchesDateTo = !filters.dateTo || new Date(event.date) <= new Date(filters.dateTo);

    return matchesSearch && matchesCategory && matchesLocation && matchesMinPrice && matchesMaxPrice && matchesDateFrom && matchesDateTo;
  });

  const categories = [...new Set(events.map(event => event.category))];
  const locations = [...new Set(events.map(event => event.location))];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'UTC'
    });
  };

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      festival: 'bg-konkani-coral-100 text-konkani-coral-700',
      concert: 'bg-konkani-gold-100 text-konkani-gold-700',
      workshop: 'bg-konkani-warm-100 text-konkani-warm-700',
      spiritual: 'bg-purple-100 text-purple-700',
      family: 'bg-green-100 text-green-700'
    };
    return colors[category] || 'bg-neutral-100 text-neutral-700';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-konkani-warm-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-neutral-900 mb-4">
            Upcoming
            <span className="block gradient-konkani bg-clip-text text-transparent">
              Cultural Events
            </span>
          </h1>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto hero-text">
            Join our vibrant community at these exciting Konkani cultural gatherings and celebrations
          </p>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8"
        >
          <div className="bg-white rounded-2xl shadow-konkani p-6">
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Search */}
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-neutral-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search events, locations, or categories..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-konkani-coral-500 focus:border-transparent"
                />
              </div>

              {/* Filter Toggle */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="px-6 py-3 bg-konkani-coral-500 text-white rounded-xl hover:bg-konkani-coral-600 transition-colors duration-200 flex items-center space-x-2"
              >
                <SlidersHorizontal className="w-5 h-5" />
                <span>Filters</span>
              </button>
            </div>

            {/* Advanced Filters */}
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="mt-6 pt-6 border-t border-neutral-200"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">Category</label>
                    <select
                      value={filters.category}
                      onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                      className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-konkani-coral-500"
                    >
                      <option value="">All Categories</option>
                      {categories.map(category => (
                        <option key={category} value={category}>{category.charAt(0).toUpperCase() + category.slice(1)}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">Location</label>
                    <select
                      value={filters.location}
                      onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                      className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-konkani-coral-500"
                    >
                      <option value="">All Locations</option>
                      {locations.map(location => (
                        <option key={location} value={location}>{location}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">Min Price (₹)</label>
                    <input
                      type="number"
                      placeholder="0"
                      value={filters.minPrice}
                      onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
                      className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-konkani-coral-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">Max Price (₹)</label>
                    <input
                      type="number"
                      placeholder="No limit"
                      value={filters.maxPrice}
                      onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
                      className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-konkani-coral-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">From Date</label>
                    <input
                      type="date"
                      value={filters.dateFrom}
                      onChange={(e) => setFilters({ ...filters, dateFrom: e.target.value })}
                      className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-konkani-coral-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">To Date</label>
                    <input
                      type="date"
                      value={filters.dateTo}
                      onChange={(e) => setFilters({ ...filters, dateTo: e.target.value })}
                      className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-konkani-coral-500"
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Results Count */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-6"
        >
          <p className="text-neutral-600">
            Showing {filteredEvents.length} of {events.length} events
          </p>
        </motion.div>

        {/* Events Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-konkani p-6 animate-pulse">
                <div className="h-48 bg-neutral-200 rounded-xl mb-4"></div>
                <div className="h-4 bg-neutral-200 rounded mb-2"></div>
                <div className="h-4 bg-neutral-200 rounded w-3/4 mb-4"></div>
                <div className="h-8 bg-neutral-200 rounded"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-white rounded-2xl shadow-konkani hover:shadow-konkani-lg transition-all duration-300 overflow-hidden"
              >
                <div className="relative h-48 bg-gradient-to-br from-konkani-coral-100 to-konkani-gold-100">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Calendar className="w-16 h-16 text-konkani-coral-400" />
                  </div>
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-sm font-semibold text-konkani-coral-600">
                    {event.price === 0 ? 'Free' : `₹${event.price}`}
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(event.category)}`}>
                      {event.category.charAt(0).toUpperCase() + event.category.slice(1)}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-neutral-900 mb-3 group-hover:text-konkani-coral-600 transition-colors line-clamp-2">
                    {event.title}
                  </h3>
                  
                  <p className="text-neutral-600 text-sm mb-4 line-clamp-3">{event.description}</p>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center space-x-2 text-neutral-600">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm">{formatDate(event.date)}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-neutral-600">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm">{event.location}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-neutral-600">
                      <Users className="w-4 h-4" />
                      <span className="text-sm">{event.currentAttendees}/{event.maxAttendees} attendees</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {event.tags.slice(0, 3).map((tag, idx) => (
                      <span key={idx} className="px-2 py-1 bg-konkani-coral-100 text-konkani-coral-700 text-xs rounded-full">
                        {tag}
                      </span>
                    ))}
                    {event.tags.length > 3 && (
                      <span className="px-2 py-1 bg-neutral-100 text-neutral-600 text-xs rounded-full">
                        +{event.tags.length - 3} more
                      </span>
                    )}
                  </div>
                  
                  <div className="flex space-x-2">
                    <Link
                      href="/event-details"
                      className="flex-1 text-center py-3 bg-konkani-coral-500 text-white rounded-lg hover:bg-konkani-coral-600 transition-colors duration-200 font-medium"
                    >
                      Learn More
                    </Link>
                    <div className="flex items-center">
                      <ReportButton eventId={event.id} eventTitle={event.title} />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* No Results */}
        {!loading && filteredEvents.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center py-12"
          >
            <Calendar className="w-16 h-16 text-neutral-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-neutral-600 mb-2">No events found</h3>
            <p className="text-neutral-500">Try adjusting your search criteria or filters</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

