'use client';

import { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  MapPin, 
  Star, 
  Music, 
  Users, 
  Calendar,
  Phone,
  Mail,
  Globe,
  Heart,
  Share2,
  Award,
  Clock,
  Play,
  Image as ImageIcon
} from 'lucide-react';
import Link from 'next/link';

interface Artist {
  id: string;
  name: string;
  title: string;
  category: string;
  location: string;
  rating: number;
  reviewCount: number;
  priceRange: string;
  experience: string;
  languages: string[];
  specialties: string[];
  profileImage: string;
  coverImage: string;
  bio: string;
  portfolio: {
    type: 'video' | 'image';
    url: string;
    title: string;
  }[];
  contact: {
    phone: string;
    email: string;
    website?: string;
  };
  socialMedia: {
    platform: string;
    url: string;
  }[];
  verified: boolean;
  featured: boolean;
}

export default function ArtistsPage() {
  const [artists, setArtists] = useState<Artist[]>([]);
  const [filteredArtists, setFilteredArtists] = useState<Artist[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [sortBy, setSortBy] = useState('rating');
  const [showFilters, setShowFilters] = useState(false);

  // Mock data - replace with actual data fetching
  useEffect(() => {
    const mockArtists: Artist[] = [
      {
        id: '1',
        name: 'Priya Naik',
        title: 'Classical Vocalist & Konkani Folk Singer',
        category: 'Vocalist',
        location: 'Mumbai, Maharashtra',
        rating: 4.8,
        reviewCount: 127,
        priceRange: '₹15,000 - ₹25,000',
        experience: '15+ years',
        languages: ['Konkani', 'Hindi', 'Marathi', 'English'],
        specialties: ['Classical Vocal', 'Konkani Folk', 'Devotional Songs', 'Wedding Performances'],
        profileImage: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face',
        coverImage: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&h=400&fit=crop',
        bio: 'Priya Naik is a renowned Konkani classical vocalist with over 15 years of experience in traditional Konkani music.',
        portfolio: [
          { type: 'video', url: '/api/placeholder/video1', title: 'Konkani Classical Performance' },
          { type: 'image', url: '/api/placeholder/image1', title: 'Wedding Performance' }
        ],
        contact: {
          phone: '+91 98765 43210',
          email: 'priya.naik@example.com',
          website: 'www.priyanaik.com'
        },
        socialMedia: [
          { platform: 'YouTube', url: 'https://youtube.com/priyanaik' },
          { platform: 'Instagram', url: 'https://instagram.com/priyanaik' }
        ],
        verified: true,
        featured: true
      },
      {
        id: '2',
        name: 'Rajesh Korgaonkar',
        title: 'Tabla Master & Percussionist',
        category: 'Instrumentalist',
        location: 'Goa',
        rating: 4.9,
        reviewCount: 89,
        priceRange: '₹12,000 - ₹20,000',
        experience: '12+ years',
        languages: ['Konkani', 'Hindi', 'English'],
        specialties: ['Tabla', 'Dholak', 'Percussion', 'Fusion Music'],
        profileImage: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face',
        coverImage: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&h=400&fit=crop',
        bio: 'Expert tabla player specializing in Konkani folk rhythms and classical percussion.',
        portfolio: [
          { type: 'video', url: '/api/placeholder/video2', title: 'Tabla Solo Performance' },
          { type: 'image', url: '/api/placeholder/image2', title: 'Fusion Music Session' }
        ],
        contact: {
          phone: '+91 98765 43211',
          email: 'rajesh.korgaonkar@example.com'
        },
        socialMedia: [
          { platform: 'YouTube', url: 'https://youtube.com/rajeshkorgaonkar' }
        ],
        verified: true,
        featured: false
      },
      {
        id: '3',
        name: 'Sunita Pai',
        title: 'Folk Dancer & Choreographer',
        category: 'Dancer',
        location: 'Mangalore, Karnataka',
        rating: 4.7,
        reviewCount: 156,
        priceRange: '₹8,000 - ₹15,000',
        experience: '10+ years',
        languages: ['Konkani', 'Kannada', 'Hindi', 'English'],
        specialties: ['Folk Dance', 'Choreography', 'Group Performances', 'Cultural Events'],
        profileImage: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face',
        coverImage: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&h=400&fit=crop',
        bio: 'Traditional Konkani folk dance performer and choreographer with expertise in regional dance forms.',
        portfolio: [
          { type: 'video', url: '/api/placeholder/video3', title: 'Folk Dance Performance' },
          { type: 'image', url: '/api/placeholder/image3', title: 'Group Dance' }
        ],
        contact: {
          phone: '+91 98765 43212',
          email: 'sunita.pai@example.com'
        },
        socialMedia: [
          { platform: 'Instagram', url: 'https://instagram.com/sunitapai' }
        ],
        verified: true,
        featured: true
      },
      {
        id: '4',
        name: 'DJ Konkani Beats',
        title: 'DJ & Music Producer',
        category: 'DJ',
        location: 'Dubai, UAE',
        rating: 4.6,
        reviewCount: 203,
        priceRange: '₹20,000 - ₹35,000',
        experience: '8+ years',
        languages: ['Konkani', 'Hindi', 'English', 'Arabic'],
        specialties: ['DJ Sets', 'Music Production', 'Wedding Events', 'Club Performances'],
        profileImage: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face',
        coverImage: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&h=400&fit=crop',
        bio: 'International DJ specializing in Konkani and Bollywood music with modern electronic beats.',
        portfolio: [
          { type: 'video', url: '/api/placeholder/video4', title: 'DJ Set Performance' },
          { type: 'image', url: '/api/placeholder/image4', title: 'Wedding Event' }
        ],
        contact: {
          phone: '+971 50 123 4567',
          email: 'dj.konkanibeats@example.com',
          website: 'www.djkonkanibeats.com'
        },
        socialMedia: [
          { platform: 'YouTube', url: 'https://youtube.com/djkonkanibeats' },
          { platform: 'Instagram', url: 'https://instagram.com/djkonkanibeats' }
        ],
        verified: true,
        featured: false
      },
      {
        id: '5',
        name: 'Konkani Drama Troupe',
        title: 'Theater Group & Drama Company',
        category: 'Theater',
        location: 'Mumbai, Maharashtra',
        rating: 4.5,
        reviewCount: 78,
        priceRange: '₹25,000 - ₹50,000',
        experience: '20+ years',
        languages: ['Konkani', 'Hindi', 'Marathi', 'English'],
        specialties: ['Drama', 'Theater', 'Cultural Shows', 'Educational Performances'],
        profileImage: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face',
        coverImage: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&h=400&fit=crop',
        bio: 'Established theater group specializing in Konkani drama and cultural performances.',
        portfolio: [
          { type: 'video', url: '/api/placeholder/video5', title: 'Drama Performance' },
          { type: 'image', url: '/api/placeholder/image5', title: 'Theater Show' }
        ],
        contact: {
          phone: '+91 98765 43213',
          email: 'konkanidrama@example.com'
        },
        socialMedia: [
          { platform: 'Facebook', url: 'https://facebook.com/konkanidrama' }
        ],
        verified: true,
        featured: true
      }
    ];

    setArtists(mockArtists);
    setFilteredArtists(mockArtists);
  }, []);

  const categories = [
    { id: 'all', name: 'All Categories' },
    { id: 'Vocalist', name: 'Vocalists' },
    { id: 'Instrumentalist', name: 'Instrumentalists' },
    { id: 'Dancer', name: 'Dancers' },
    { id: 'DJ', name: 'DJs' },
    { id: 'Theater', name: 'Theater Groups' },
    { id: 'Band', name: 'Bands' }
  ];

  const locations = [
    { id: 'all', name: 'All Locations' },
    { id: 'Mumbai', name: 'Mumbai' },
    { id: 'Goa', name: 'Goa' },
    { id: 'Mangalore', name: 'Mangalore' },
    { id: 'Dubai', name: 'Dubai' },
    { id: 'Bangalore', name: 'Bangalore' }
  ];

  const sortOptions = [
    { id: 'rating', name: 'Highest Rated' },
    { id: 'price-low', name: 'Price: Low to High' },
    { id: 'price-high', name: 'Price: High to Low' },
    { id: 'experience', name: 'Most Experienced' },
    { id: 'reviews', name: 'Most Reviews' }
  ];

  // Filter and search logic
  useEffect(() => {
    const filtered = artists.filter(artist => {
      const matchesSearch = artist.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           artist.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           artist.specialties.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesCategory = selectedCategory === 'all' || artist.category === selectedCategory;
      const matchesLocation = selectedLocation === 'all' || artist.location.includes(selectedLocation);
      
      return matchesSearch && matchesCategory && matchesLocation;
    });

    // Sort logic
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return b.rating - a.rating;
        case 'price-low':
          return parseInt(a.priceRange.split(' - ')[0].replace('₹', '').replace(',', '')) - 
                 parseInt(b.priceRange.split(' - ')[0].replace('₹', '').replace(',', ''));
        case 'price-high':
          return parseInt(b.priceRange.split(' - ')[0].replace('₹', '').replace(',', '')) - 
                 parseInt(a.priceRange.split(' - ')[0].replace('₹', '').replace(',', ''));
        case 'experience':
          return parseInt(b.experience) - parseInt(a.experience);
        case 'reviews':
          return b.reviewCount - a.reviewCount;
        default:
          return 0;
      }
    });

    setFilteredArtists(filtered);
  }, [artists, searchTerm, selectedCategory, selectedLocation, sortBy]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-konkani-coral-500 to-konkani-gold-500 text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Discover Konkani Artists
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
              Connect with talented Konkani artists, musicians, dancers, and performers from around the world
            </p>
          </div>

          {/* Search and Filters */}
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="flex flex-col md:flex-row gap-4 mb-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search artists, specialties, or locations..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-konkani-coral-500 focus:border-transparent"
                  />
                </div>
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="flex items-center justify-center px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Filter className="w-5 h-5 mr-2" />
                  Filters
                </button>
              </div>

              {showFilters && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-gray-200">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-konkani-coral-500 focus:border-transparent"
                    >
                      {categories.map(category => (
                        <option key={category.id} value={category.id}>{category.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                    <select
                      value={selectedLocation}
                      onChange={(e) => setSelectedLocation(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-konkani-coral-500 focus:border-transparent"
                    >
                      {locations.map(location => (
                        <option key={location.id} value={location.id}>{location.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-konkani-coral-500 focus:border-transparent"
                    >
                      {sortOptions.map(option => (
                        <option key={option.id} value={option.id}>{option.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Results Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900">
            {filteredArtists.length} Artists Found
          </h2>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600">Featured artists appear first</span>
          </div>
        </div>

        {/* Artists Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArtists.map((artist) => (
            <div key={artist.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              {/* Cover Image */}
              <div className="relative h-48 bg-gradient-to-r from-konkani-coral-500 to-konkani-gold-500">
                <img 
                  src={artist.coverImage} 
                  alt={artist.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/30" />
                
                {/* Badges */}
                <div className="absolute top-4 left-4 flex space-x-2">
                  {artist.featured && (
                    <span className="bg-konkani-gold-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                      Featured
                    </span>
                  )}
                  {artist.verified && (
                    <span className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                      Verified
                    </span>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="absolute top-4 right-4 flex space-x-2">
                  <button className="p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors">
                    <Heart className="w-4 h-4" />
                  </button>
                  <button className="p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors">
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Profile Image */}
                <div className="absolute -bottom-8 left-6">
                  <img 
                    src={artist.profileImage} 
                    alt={artist.name}
                    className="w-16 h-16 rounded-full border-4 border-white shadow-lg"
                  />
                </div>
              </div>

              {/* Artist Info */}
              <div className="p-6 pt-12">
                <div className="mb-4">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{artist.name}</h3>
                  <p className="text-lg text-konkani-coral-600 font-semibold mb-3">{artist.title}</p>
                  <div className="flex items-center text-gray-700 text-base mb-3">
                    <MapPin className="w-5 h-5 mr-2 text-konkani-coral-500" />
                    <span className="font-medium">{artist.location}</span>
                  </div>
                  <div className="flex items-center mb-4">
                    <div className="flex items-center mr-3">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-5 h-5 ${i < Math.floor(artist.rating) ? 'text-yellow-400' : 'text-gray-300'}`} 
                          fill={i < Math.floor(artist.rating) ? 'currentColor' : 'none'}
                        />
                      ))}
                    </div>
                    <span className="text-base text-gray-700 font-semibold">
                      {artist.rating} ({artist.reviewCount} reviews)
                    </span>
                  </div>
                </div>

                {/* Specialties */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {artist.specialties.slice(0, 3).map((specialty, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-konkani-coral-100 text-konkani-coral-700 rounded-full text-xs font-medium"
                      >
                        {specialty}
                      </span>
                    ))}
                    {artist.specialties.length > 3 && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium">
                        +{artist.specialties.length - 3} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Price and Experience */}
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <p className="text-xl font-bold text-konkani-coral-600">{artist.priceRange}</p>
                    <p className="text-sm text-gray-600 font-medium">per performance</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-gray-900">{artist.experience}</p>
                    <p className="text-sm text-gray-600 font-medium">experience</p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-2">
                  <Link href={`/artist/${artist.id}`} className="flex-1">
                    <button className="w-full bg-konkani-coral-500 text-white py-2 px-4 rounded-lg font-semibold hover:bg-konkani-coral-600 transition-colors">
                      View Profile
                    </button>
                  </Link>
                  <Link href={`/artist/${artist.id}?tab=contact`}>
                    <button className="px-4 py-2 border border-konkani-coral-500 text-konkani-coral-600 rounded-lg font-semibold hover:bg-konkani-coral-50 transition-colors">
                      Contact
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More Button */}
        {filteredArtists.length > 0 && (
          <div className="text-center mt-12">
            <button className="bg-konkani-coral-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-konkani-coral-600 transition-colors">
              Load More Artists
            </button>
          </div>
        )}

        {/* No Results */}
        {filteredArtists.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No artists found</h3>
            <p className="text-gray-600 mb-6">Try adjusting your search criteria or filters</p>
            <button 
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
                setSelectedLocation('all');
              }}
              className="bg-konkani-coral-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-konkani-coral-600 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-konkani-coral-500 to-konkani-gold-500 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Are You a Konkani Artist?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join our platform and showcase your talent to the global Konkani community
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register">
              <button className="bg-white text-konkani-coral-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Join as Artist
              </button>
            </Link>
            <Link href="/pricing">
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors">
                View Pricing
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}