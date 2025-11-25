'use client';

import { useState } from 'react';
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
  ExternalLink,
  ArrowLeft,
  CheckCircle,
  XCircle
} from 'lucide-react';
import Link from 'next/link';

interface Artist {
  id: string;
  name: string;
  title: string;
  location: string;
  rating: number;
  reviewCount: number;
  priceRange: string;
  specialties: string[];
  languages: string[];
  experience: string;
  bio: string;
  profileImage: string;
  coverImage: string;
  portfolio: {
    type: 'video' | 'image';
    url: string;
    title: string;
    description: string;
  }[];
  reviews: {
    id: string;
    name: string;
    rating: number;
    comment: string;
    date: string;
    event: string;
  }[];
  availability: {
    date: string;
    status: 'available' | 'booked' | 'unavailable';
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
  achievements: {
    title: string;
    year: string;
    description: string;
  }[];
}

export default function ArtistProfilePage() {
  const [activeTab, setActiveTab] = useState('about');

  // Mock data - replace with actual data fetching
  const artist: Artist = {
    id: "1",
    name: "Priya Naik",
    title: "Classical Vocalist & Konkani Folk Singer",
    location: "Mumbai, Maharashtra",
    rating: 4.8,
    reviewCount: 127,
    priceRange: "₹15,000 - ₹25,000",
    specialties: ["Classical Vocal", "Konkani Folk", "Devotional Songs", "Wedding Performances"],
    languages: ["Konkani", "Hindi", "Marathi", "English"],
    experience: "15+ years",
    bio: "Priya Naik is a renowned Konkani classical vocalist with over 15 years of experience in traditional Konkani music. She specializes in classical ragas, folk songs, and devotional music. Priya has performed at prestigious venues across India and has been featured in numerous cultural festivals. Her soulful renditions of Konkani folk songs have earned her recognition in the Konkani cultural community.",
    profileImage: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face",
    coverImage: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1200&h=400&fit=crop",
    portfolio: [
      {
        type: 'video',
        url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=600&fit=crop',
        title: 'Konkani Classical Performance',
        description: 'Traditional Konkani classical raga performance at Mumbai Cultural Center'
      },
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&h=600&fit=crop',
        title: 'Wedding Performance',
        description: 'Beautiful wedding ceremony performance in traditional Konkani attire'
      },
      {
        type: 'video',
        url: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=800&h=600&fit=crop',
        title: 'Folk Song Collection',
        description: 'Collection of traditional Konkani folk songs'
      }
    ],
    reviews: [
      {
        id: '1',
        name: 'Rajesh Korgaonkar',
        rating: 5,
        comment: 'Priya\'s performance at our wedding was absolutely magical. Her voice is divine and she made our special day even more memorable.',
        date: '2024-01-15',
        event: 'Wedding Ceremony'
      },
      {
        id: '2',
        name: 'Sunita Pai',
        rating: 5,
        comment: 'Professional, talented, and punctual. Priya\'s Konkani folk songs brought tears to our eyes. Highly recommended!',
        date: '2024-01-10',
        event: 'Cultural Festival'
      }
    ],
    availability: [
      { date: '2024-02-15', status: 'available' },
      { date: '2024-02-16', status: 'booked' },
      { date: '2024-02-17', status: 'available' }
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
    achievements: [
      {
        title: 'Konkani Cultural Excellence Award',
        year: '2023',
        description: 'Recognized for outstanding contribution to Konkani classical music'
      },
      {
        title: 'Best Folk Singer',
        year: '2022',
        description: 'Mumbai Cultural Festival - Best Folk Singer Award'
      }
    ]
  };

  const tabs = [
    { id: 'about', label: 'About', icon: Users },
    { id: 'portfolio', label: 'Portfolio', icon: ImageIcon },
    { id: 'reviews', label: 'Reviews', icon: Star },
    { id: 'availability', label: 'Availability', icon: Calendar }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Cover Image */}
      <div className="relative h-64 md:h-80 bg-gradient-to-r from-konkani-coral-500 to-konkani-gold-500">
        <img 
          src={artist.coverImage} 
          alt={artist.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30" />
        
        {/* Back Button */}
        <Link href="/" className="absolute top-4 left-4 p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors">
          <ArrowLeft className="w-6 h-6" />
        </Link>

        {/* Action Buttons */}
        <div className="absolute top-4 right-4 flex space-x-2">
          <button className="p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors">
            <Share2 className="w-5 h-5" />
          </button>
          <button className="p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors">
            <Heart className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-10">
        {/* Artist Info Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="p-6 md:p-8">
            <div className="flex flex-col md:flex-row md:items-start space-y-6 md:space-y-0 md:space-x-6">
              {/* Profile Image */}
              <div className="flex-shrink-0">
                <img 
                  src={artist.profileImage} 
                  alt={artist.name}
                  className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg"
                />
              </div>

              {/* Artist Details */}
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900">{artist.name}</h1>
                    <p className="text-lg text-konkani-coral-600 font-medium mt-1">{artist.title}</p>
                    <div className="flex items-center mt-2 text-gray-600">
                      <MapPin className="w-4 h-4 mr-1" />
                      <span>{artist.location}</span>
                    </div>
                  </div>

                  <div className="mt-4 sm:mt-0 text-right">
                    <div className="flex items-center justify-end">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className={`w-5 h-5 ${i < Math.floor(artist.rating) ? 'text-yellow-400' : 'text-gray-300'}`} 
                            fill={i < Math.floor(artist.rating) ? 'currentColor' : 'none'}
                          />
                        ))}
                      </div>
                      <span className="ml-2 text-sm text-gray-600">
                        {artist.rating} ({artist.reviewCount} reviews)
                      </span>
                    </div>
                    <p className="text-2xl font-bold text-konkani-coral-600 mt-2">{artist.priceRange}</p>
                    <p className="text-sm text-gray-500">per performance</p>
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-bold text-konkani-coral-600">{artist.experience}</div>
                    <div className="text-sm text-gray-600">Experience</div>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-bold text-konkani-coral-600">{artist.specialties.length}</div>
                    <div className="text-sm text-gray-600">Specialties</div>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-bold text-konkani-coral-600">{artist.portfolio.length}</div>
                    <div className="text-sm text-gray-600">Portfolio</div>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-bold text-konkani-coral-600">{artist.reviewCount}</div>
                    <div className="text-sm text-gray-600">Reviews</div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 mt-6">
                  <button className="flex-1 bg-konkani-coral-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-konkani-coral-600 transition-colors flex items-center justify-center">
                    <MessageCircle className="w-5 h-5 mr-2" />
                    Contact Artist
                  </button>
                  <button className="flex-1 border-2 border-konkani-coral-500 text-konkani-coral-600 px-6 py-3 rounded-lg font-semibold hover:bg-konkani-coral-50 transition-colors flex items-center justify-center">
                    <Calendar className="w-5 h-5 mr-2" />
                    Check Availability
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="border-t border-gray-200">
            <div className="flex overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center px-6 py-4 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'border-konkani-coral-500 text-konkani-coral-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <tab.icon className="w-4 h-4 mr-2" />
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-6 md:p-8">
            {activeTab === 'about' && (
              <div className="space-y-8">
                {/* Bio */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">About</h3>
                  <p className="text-gray-700 leading-relaxed">{artist.bio}</p>
                </div>

                {/* Specialties */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Specialties</h3>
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

                {/* Languages */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Languages</h3>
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

                {/* Achievements */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Achievements</h3>
                  <div className="space-y-4">
                    {artist.achievements.map((achievement, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <Award className="w-5 h-5 text-konkani-coral-500 mt-1 flex-shrink-0" />
                        <div>
                          <h4 className="font-semibold text-gray-900">{achievement.title}</h4>
                          <p className="text-sm text-gray-600">{achievement.year}</p>
                          <p className="text-gray-700">{achievement.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Contact Info */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Contact Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-3">
                      <Phone className="w-5 h-5 text-konkani-coral-500" />
                      <span>{artist.contact.phone}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Mail className="w-5 h-5 text-konkani-coral-500" />
                      <span>{artist.contact.email}</span>
                    </div>
                    {artist.contact.website && (
                      <div className="flex items-center space-x-3">
                        <Globe className="w-5 h-5 text-konkani-coral-500" />
                        <a href={artist.contact.website} className="text-konkani-coral-600 hover:underline">
                          {artist.contact.website}
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'portfolio' && (
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-gray-900">Portfolio</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {artist.portfolio.map((item, index) => (
                    <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                      <div className="relative aspect-video bg-gray-200">
                        {item.type === 'video' ? (
                          <div className="absolute inset-0 flex items-center justify-center bg-gray-800">
                            <Play className="w-12 h-12 text-white" />
                          </div>
                        ) : (
                          <img src={item.url} alt={item.title} className="w-full h-full object-cover" />
                        )}
                      </div>
                      <div className="p-4">
                        <h4 className="font-semibold text-gray-900 mb-2">{item.title}</h4>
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
                  <div className="flex items-center">
                    <div className="flex items-center mr-2">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-5 h-5 ${i < Math.floor(artist.rating) ? 'text-yellow-400' : 'text-gray-300'}`} 
                          fill={i < Math.floor(artist.rating) ? 'currentColor' : 'none'}
                        />
                      ))}
                    </div>
                    <span className="text-lg font-semibold">{artist.rating}</span>
                    <span className="text-gray-600 ml-1">({artist.reviewCount} reviews)</span>
                  </div>
                </div>

                <div className="space-y-4">
                  {artist.reviews.map((review) => (
                    <div key={review.id} className="bg-gray-50 rounded-lg p-6">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-semibold text-gray-900">{review.name}</h4>
                          <p className="text-sm text-gray-600">{review.event}</p>
                        </div>
                        <div className="flex items-center">
                          <div className="flex items-center mr-2">
                            {[...Array(5)].map((_, i) => (
                              <Star 
                                key={i} 
                                className={`w-4 h-4 ${i < review.rating ? 'text-yellow-400' : 'text-gray-300'}`} 
                                fill={i < review.rating ? 'currentColor' : 'none'}
                              />
                            ))}
                          </div>
                          <span className="text-sm text-gray-600">{review.date}</span>
                        </div>
                      </div>
                      <p className="text-gray-700">{review.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'availability' && (
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-gray-900">Availability</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {artist.availability.map((slot, index) => (
                    <div
                      key={index}
                      className={`p-4 rounded-lg border-2 ${
                        slot.status === 'available'
                          ? 'border-green-200 bg-green-50'
                          : slot.status === 'booked'
                          ? 'border-red-200 bg-red-50'
                          : 'border-gray-200 bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-gray-900">{slot.date}</p>
                          <p className={`text-sm ${
                            slot.status === 'available'
                              ? 'text-green-600'
                              : slot.status === 'booked'
                              ? 'text-red-600'
                              : 'text-gray-600'
                          }`}>
                            {slot.status === 'available' ? 'Available' : 
                             slot.status === 'booked' ? 'Booked' : 'Unavailable'}
                          </p>
                        </div>
                        {slot.status === 'available' && (
                          <button className="px-3 py-1 bg-konkani-coral-500 text-white text-sm rounded-full hover:bg-konkani-coral-600 transition-colors">
                            Book
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

























