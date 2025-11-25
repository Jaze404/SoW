'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  Star, 
  MapPin, 
  Calendar, 
  Phone, 
  Mail, 
  Globe, 
  Music, 
  Users, 
  Award,
  Edit,
  Camera,
  Share2,
  Heart
} from 'lucide-react';

interface ArtistProfile {
  id: string;
  name: string;
  title: string;
  location: string;
  email: string;
  phone: string;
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
  }[];
  upcomingEvents: {
    id: string;
    title: string;
    date: string;
    location: string;
  }[];
  stats: {
    eventsPerformed: number;
    totalBookings: number;
    repeatClients: number;
  };
}

export default function ArtistProfilePage() {
  const [artist] = useState<ArtistProfile>({
    id: 'artist1',
    name: 'Priya Naik',
    title: 'Classical Vocalist & Konkani Folk Singer',
    location: 'Mumbai, Maharashtra',
    email: 'priya.naik@example.com',
    phone: '+91 98765 43210',
    rating: 4.8,
    reviewCount: 127,
    priceRange: '₹15,000 - ₹25,000',
    specialties: ['Classical Vocal', 'Konkani Folk', 'Devotional Songs', 'Wedding Performances'],
    languages: ['Konkani', 'Hindi', 'Marathi', 'English'],
    experience: '15+ years',
    bio: 'Priya Naik is a renowned Konkani classical vocalist with over 15 years of experience in traditional Konkani music. She specializes in classical ragas, folk songs, and devotional music.',
    profileImage: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face',
    coverImage: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1200&h=400&fit=crop',
    portfolio: [
      { type: 'video', url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=600&fit=crop', title: 'Konkani Classical Performance' },
      { type: 'image', url: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&h=600&fit=crop', title: 'Festival Performance' }
    ],
    upcomingEvents: [
      { id: '1', title: 'Konkani Cultural Festival', date: '2024-03-15', location: 'Mumbai' },
      { id: '2', title: 'Traditional Music Concert', date: '2024-03-22', location: 'Goa' }
    ],
    stats: {
      eventsPerformed: 156,
      totalBookings: 89,
      repeatClients: 45
    }
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Cover Image */}
      <div className="relative h-64 bg-gradient-to-r from-konkani-coral-500 to-konkani-gold-500">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-end pb-8">
          <Link href="/profile" className="absolute top-4 left-4 text-white hover:text-gray-200">
            ← Back to Profile
          </Link>
          <div className="flex items-end space-x-6 w-full">
            <div className="w-32 h-32 rounded-full bg-white p-1 shadow-xl -mb-8">
              <div className="w-full h-full rounded-full bg-gray-200 overflow-hidden">
                <img src={artist.profileImage} alt={artist.name} className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="flex-1 text-white pb-2">
              <h1 className="text-3xl font-bold mb-2">{artist.name}</h1>
              <p className="text-lg opacity-90 mb-2">{artist.title}</p>
              <div className="flex items-center space-x-4 text-sm">
                <div className="flex items-center space-x-1">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="font-semibold">{artist.rating}</span>
                  <span className="opacity-75">({artist.reviewCount} reviews)</span>
                </div>
                <div className="flex items-center space-x-1">
                  <MapPin className="w-4 h-4" />
                  <span>{artist.location}</span>
                </div>
              </div>
            </div>
            <div className="flex space-x-3">
              <button className="px-4 py-2 bg-white/20 backdrop-blur-sm border border-white/30 text-white rounded-lg hover:bg-white/30">
                <Edit className="w-5 h-5" />
              </button>
              <button className="px-4 py-2 bg-white/20 backdrop-blur-sm border border-white/30 text-white rounded-lg hover:bg-white/30">
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Stats */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-konkani-coral-50 rounded-lg">
                  <div className="text-3xl font-bold text-konkani-coral-600">{artist.stats.eventsPerformed}</div>
                  <div className="text-sm text-gray-600 mt-1">Events Performed</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-3xl font-bold text-green-600">{artist.stats.totalBookings}</div>
                  <div className="text-sm text-gray-600 mt-1">Total Bookings</div>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-3xl font-bold text-blue-600">{artist.stats.repeatClients}</div>
                  <div className="text-sm text-gray-600 mt-1">Repeat Clients</div>
                </div>
              </div>
            </div>

            {/* Bio */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">About</h2>
              <p className="text-gray-600 mb-4">{artist.bio}</p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-gray-500 mb-1">Experience</div>
                  <div className="font-medium">{artist.experience}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500 mb-1">Price Range</div>
                  <div className="font-medium">{artist.priceRange}</div>
                </div>
              </div>
            </div>

            {/* Specialties */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Specialties</h2>
              <div className="flex flex-wrap gap-2 mb-4">
                {artist.specialties.map((spec, idx) => (
                  <span key={idx} className="px-3 py-1 bg-konkani-coral-100 text-konkani-coral-700 rounded-full text-sm">
                    {spec}
                  </span>
                ))}
              </div>
              <div>
                <div className="text-sm text-gray-500 mb-2">Languages</div>
                <div className="flex flex-wrap gap-2">
                  {artist.languages.map((lang, idx) => (
                    <span key={idx} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Portfolio */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Portfolio</h2>
              <div className="grid grid-cols-2 gap-4">
                {artist.portfolio.map((item, idx) => (
                  <div key={idx} className="aspect-video bg-gray-200 rounded-lg overflow-hidden">
                    <div className="w-full h-full flex items-center justify-center">
                      <Music className="w-12 h-12 text-gray-400" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Events */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Upcoming Performances</h2>
              <div className="space-y-4">
                {artist.upcomingEvents.map((event) => (
                  <Link key={event.id} href={`/event/${event.id}`} className="block p-4 border border-gray-200 rounded-lg hover:border-konkani-coral-500 transition-colors">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-900">{event.title}</h3>
                        <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                          <div className="flex items-center space-x-1">
                            <Calendar className="w-4 h-4" />
                            <span>{new Date(event.date).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <MapPin className="w-4 h-4" />
                            <span>{event.location}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Card */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="font-bold text-gray-900 mb-4">Contact Information</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-700">{artist.email}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-700">{artist.phone}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-700">{artist.location}</span>
                </div>
              </div>
              <button className="w-full mt-4 px-4 py-2 bg-konkani-coral-500 text-white rounded-lg hover:bg-konkani-coral-600">
                Book Performance
              </button>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="font-bold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <button className="w-full text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Edit className="w-5 h-5 text-gray-600" />
                    <span className="font-medium">Edit Profile</span>
                  </div>
                </button>
                <button className="w-full text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Camera className="w-5 h-5 text-gray-600" />
                    <span className="font-medium">Upload Portfolio</span>
                  </div>
                </button>
                <Link href="/submit-event" className="block w-full text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-5 h-5 text-gray-600" />
                    <span className="font-medium">View Bookings</span>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}







