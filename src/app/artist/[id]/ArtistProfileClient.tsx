'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Star, 
  MapPin, 
  Calendar, 
  Clock, 
  Phone, 
  Mail, 
  Globe, 
  Music, 
  Users, 
  Award,
  Play,
  Heart,
  Share2,
  MessageCircle,
  Video,
  Image as ImageIcon,
  Download,
  ExternalLink
} from 'lucide-react';

interface Artist {
  id: string;
  name: string;
  title: string;
  location: string;
  rating: number;
  reviewCount: number;
  priceRange: string;
  experience: string;
  languages: string[];
  specialties: string[];
  bio: string;
  profileImage: string;
  coverImage: string;
  portfolio: {
    type: 'video' | 'image';
    url: string;
    title: string;
    description: string;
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
  reviews: {
    id: string;
    name: string;
    rating: number;
    comment: string;
    date: string;
    avatar: string;
  }[];
  upcomingEvents: {
    id: string;
    title: string;
    date: string;
    location: string;
    price: number;
  }[];
}

interface ArtistProfileClientProps {
  artist: Artist;
}

export default function ArtistProfileClient({ artist }: ArtistProfileClientProps) {
  const [activeTab, setActiveTab] = useState('about');
  const [selectedPortfolio, setSelectedPortfolio] = useState(0);

  // Check for tab parameter in URL
  React.useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const tab = urlParams.get('tab');
    if (tab && ['about', 'portfolio', 'reviews', 'contact'].includes(tab)) {
      setActiveTab(tab);
    }
  }, []);

  const tabs = [
    { id: 'about', label: 'About', icon: Users },
    { id: 'portfolio', label: 'Portfolio', icon: Play },
    { id: 'reviews', label: 'Reviews', icon: Star },
    { id: 'contact', label: 'Contact', icon: Phone }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative h-96 bg-gradient-to-br from-konkani-coral-500 to-konkani-gold-500">
        <img 
          src={artist.coverImage} 
          alt={artist.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        
        {/* Profile Section */}
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row items-start md:items-end space-y-4 md:space-y-0 md:space-x-6">
              <img 
                src={artist.profileImage} 
                alt={artist.name}
                className="w-32 h-32 rounded-full border-4 border-white shadow-lg"
              />
              <div className="flex-1 text-white">
                <div className="flex items-center space-x-3 mb-2">
                  <h1 className="text-4xl font-bold">{artist.name}</h1>
                  {artist.verified && (
                    <div className="flex items-center bg-green-500 px-2 py-1 rounded-full text-xs font-semibold">
                      <Award className="w-3 h-3 mr-1" />
                      Verified
                    </div>
                  )}
                  {artist.featured && (
                    <div className="flex items-center bg-konkani-gold-500 px-2 py-1 rounded-full text-xs font-semibold">
                      <Star className="w-3 h-3 mr-1" />
                      Featured
                    </div>
                  )}
                </div>
                <p className="text-2xl text-white/95 mb-3 font-semibold">{artist.title}</p>
                <div className="flex items-center space-x-6 text-base">
                  <div className="flex items-center">
                    <MapPin className="w-5 h-5 mr-2" />
                    <span className="font-medium">{artist.location}</span>
                  </div>
                  <div className="flex items-center">
                    <Star className="w-5 h-5 mr-2 text-yellow-400" fill="currentColor" />
                    <span className="font-medium">{artist.rating} ({artist.reviewCount} reviews)</span>
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-5 h-5 mr-2" />
                    <span className="font-medium">{artist.experience} experience</span>
                  </div>
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="flex space-x-3">
                <button className="p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors">
                  <Heart className="w-5 h-5" />
                </button>
                <button className="p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors">
                  <Share2 className="w-5 h-5" />
                </button>
                <button className="px-6 py-3 bg-konkani-coral-500 text-white rounded-lg font-semibold hover:bg-konkani-coral-600 transition-colors">
                  Contact Artist
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-sm mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'border-konkani-coral-500 text-konkani-coral-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === 'about' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">About {artist.name}</h3>
                  <p className="text-gray-700 leading-relaxed">{artist.bio}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Specialties</h4>
                    <div className="flex flex-wrap gap-2">
                      {artist.specialties.map((specialty, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-konkani-coral-100 text-konkani-coral-700 rounded-full text-sm font-medium"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Languages</h4>
                    <div className="flex flex-wrap gap-2">
                      {artist.languages.map((language, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium"
                        >
                          {language}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Pricing</h4>
                  <p className="text-2xl font-bold text-konkani-coral-600">{artist.priceRange}</p>
                  <p className="text-sm text-gray-600">per performance</p>
                </div>
              </div>
            )}

            {activeTab === 'portfolio' && (
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-gray-900">Portfolio</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {artist.portfolio.map((item, index) => (
                    <div key={index} className="bg-gray-100 rounded-lg overflow-hidden">
                      <div className="aspect-video bg-gray-200 flex items-center justify-center">
                        {item.type === 'video' ? (
                          <Play className="w-12 h-12 text-gray-400" />
                        ) : (
                          <ImageIcon className="w-12 h-12 text-gray-400" />
                        )}
                      </div>
                      <div className="p-4">
                        <h4 className="font-semibold text-gray-900 mb-1">{item.title}</h4>
                        <p className="text-sm text-gray-600">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold text-gray-900">Reviews</h3>
                  <div className="flex items-center space-x-2">
                    <Star className="w-5 h-5 text-yellow-400" fill="currentColor" />
                    <span className="text-lg font-semibold">{artist.rating}</span>
                    <span className="text-gray-600">({artist.reviewCount} reviews)</span>
                  </div>
                </div>

                <div className="space-y-4">
                  {artist.reviews.map((review) => (
                    <div key={review.id} className="bg-gray-50 rounded-lg p-4">
                      <div className="flex items-start space-x-3">
                        <img 
                          src={review.avatar} 
                          alt={review.name}
                          className="w-10 h-10 rounded-full"
                        />
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <h4 className="font-semibold text-gray-900">{review.name}</h4>
                            <div className="flex items-center">
                              {[...Array(5)].map((_, i) => (
                                <Star 
                                  key={i} 
                                  className={`w-4 h-4 ${i < review.rating ? 'text-yellow-400' : 'text-gray-300'}`} 
                                  fill={i < review.rating ? 'currentColor' : 'none'}
                                />
                              ))}
                            </div>
                            <span className="text-sm text-gray-500">{review.date}</span>
                          </div>
                          <p className="text-gray-700">{review.comment}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'contact' && (
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-gray-900">Contact Information</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Phone className="w-5 h-5 text-konkani-coral-500" />
                      <div>
                        <p className="font-medium text-gray-900">Phone</p>
                        <p className="text-gray-600">{artist.contact.phone}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <Mail className="w-5 h-5 text-konkani-coral-500" />
                      <div>
                        <p className="font-medium text-gray-900">Email</p>
                        <p className="text-gray-600">{artist.contact.email}</p>
                      </div>
                    </div>
                    
                    {artist.contact.website && (
                      <div className="flex items-center space-x-3">
                        <Globe className="w-5 h-5 text-konkani-coral-500" />
                        <div>
                          <p className="font-medium text-gray-900">Website</p>
                          <a 
                            href={artist.contact.website} 
                            className="text-konkani-coral-600 hover:underline"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {artist.contact.website}
                          </a>
                        </div>
                      </div>
                    )}
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Social Media</h4>
                    <div className="space-y-2">
                      {artist.socialMedia.map((social, index) => (
                        <a
                          key={index}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center space-x-2 text-konkani-coral-600 hover:underline"
                        >
                          <ExternalLink className="w-4 h-4" />
                          <span>{social.platform}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="bg-konkani-coral-50 border border-konkani-coral-200 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Upcoming Events</h4>
                  <div className="space-y-2">
                    {artist.upcomingEvents.map((event) => (
                      <div key={event.id} className="flex items-center justify-between py-2 border-b border-konkani-coral-100 last:border-b-0">
                        <div>
                          <p className="font-medium text-gray-900">{event.title}</p>
                          <p className="text-sm text-gray-600">{event.date} • {event.location}</p>
                        </div>
                        <p className="font-semibold text-konkani-coral-600">₹{event.price}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
