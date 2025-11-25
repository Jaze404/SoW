'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  Calendar,
  MapPin,
  Heart,
  Star,
  Mail,
  Phone,
  Clock,
  CheckCircle,
  Users,
  BookOpen
} from 'lucide-react';

interface ViewerProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  bio: string;
  profileImage: string;
  stats: {
    eventsAttended: number;
    eventsSaved: number;
    artistsFollowed: number;
    reviewsWritten: number;
  };
  savedEvents: {
    id: string;
    title: string;
    date: string;
    location: string;
    image: string;
  }[];
  attendedEvents: {
    id: string;
    title: string;
    date: string;
    location: string;
    rating: number;
  }[];
}

export default function ViewerProfilePage() {
  const [viewer] = useState<ViewerProfile>({
    id: 'viewer1',
    name: 'Sunita Pai',
    email: 'sunita.pai@example.com',
    phone: '+91 98765 43212',
    location: 'Bangalore, Karnataka',
    bio: 'Passionate about Konkani culture. Love attending cultural events and supporting local artists.',
    profileImage: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop&crop=face',
    stats: {
      eventsAttended: 12,
      eventsSaved: 8,
      artistsFollowed: 15,
      reviewsWritten: 9
    },
    savedEvents: [
      { id: '1', title: 'Konkani Cultural Festival', date: '2024-03-15', location: 'Mumbai', image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=300&h=200&fit=crop' },
      { id: '2', title: 'Traditional Music Concert', date: '2024-03-22', location: 'Goa', image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=200&fit=crop' }
    ],
    attendedEvents: [
      { id: '3', title: 'Dance Workshop Series', date: '2024-01-28', location: 'Bangalore', rating: 5 },
      { id: '4', title: 'Folk Music Night', date: '2024-01-15', location: 'Mumbai', rating: 4 }
    ]
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Link href="/profile" className="absolute top-4 left-4 text-white hover:text-gray-200">
            ← Back to Profile
          </Link>
          <div className="flex items-center space-x-6">
            <div className="w-32 h-32 rounded-full bg-white p-1 shadow-xl">
              <div className="w-full h-full rounded-full bg-gray-200 overflow-hidden flex items-center justify-center">
                {viewer.profileImage ? (
                  <img src={viewer.profileImage} alt={viewer.name} className="w-full h-full object-cover" />
                ) : (
                  <Users className="w-16 h-16 text-gray-400" />
                )}
              </div>
            </div>
            <div className="flex-1 text-white">
              <h1 className="text-3xl font-bold mb-2">{viewer.name}</h1>
              <p className="text-lg opacity-90 mb-2">{viewer.bio}</p>
              <div className="flex items-center space-x-4 text-sm">
                <div className="flex items-center space-x-1">
                  <MapPin className="w-4 h-4" />
                  <span>{viewer.location}</span>
                </div>
                <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-medium">
                  Community Viewer
                </span>
              </div>
            </div>
            <Link
              href="/events"
              className="px-6 py-3 bg-white text-blue-600 rounded-lg hover:bg-gray-100 font-medium flex items-center space-x-2"
            >
              <Calendar className="w-5 h-5" />
              <span>Browse Events</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Stats */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Your Activity</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-3xl font-bold text-blue-600">{viewer.stats.eventsAttended}</div>
                  <div className="text-sm text-gray-600 mt-1">Events Attended</div>
                </div>
                <div className="text-center p-4 bg-pink-50 rounded-lg">
                  <div className="text-3xl font-bold text-pink-600">{viewer.stats.eventsSaved}</div>
                  <div className="text-sm text-gray-600 mt-1">Saved Events</div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-3xl font-bold text-purple-600">{viewer.stats.artistsFollowed}</div>
                  <div className="text-sm text-gray-600 mt-1">Artists Followed</div>
                </div>
                <div className="text-center p-4 bg-orange-50 rounded-lg">
                  <div className="text-3xl font-bold text-orange-600">{viewer.stats.reviewsWritten}</div>
                  <div className="text-sm text-gray-600 mt-1">Reviews Written</div>
                </div>
              </div>
            </div>

            {/* Saved Events */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900 flex items-center space-x-2">
                  <Heart className="w-6 h-6 text-pink-500" />
                  <span>Saved Events</span>
                </h2>
                <Link href="/events" className="text-konkani-coral-600 hover:text-konkani-coral-700 text-sm font-medium">
                  Browse More →
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {viewer.savedEvents.map((event) => (
                  <Link key={event.id} href={`/event/${event.id}`} className="group border border-gray-200 rounded-lg overflow-hidden hover:border-pink-500 transition-colors">
                    <div className="aspect-video bg-gray-200 relative">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Calendar className="w-12 h-12 text-gray-400" />
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-gray-900 group-hover:text-pink-600 mb-2">{event.title}</h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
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
                  </Link>
                ))}
              </div>
            </div>

            {/* Attended Events */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900 flex items-center space-x-2">
                  <CheckCircle className="w-6 h-6 text-green-500" />
                  <span>Events Attended</span>
                </h2>
              </div>
              <div className="space-y-4">
                {viewer.attendedEvents.map((event) => (
                  <Link key={event.id} href={`/event/${event.id}`} className="block p-4 border border-gray-200 rounded-lg hover:border-blue-500 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-2">{event.title}</h3>
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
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
                      <div className="flex items-center space-x-1">
                        {[...Array(event.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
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
                  <span className="text-gray-700 text-sm">{viewer.email}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-700 text-sm">{viewer.phone}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-700 text-sm">{viewer.location}</span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="font-bold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <Link href="/events" className="block w-full text-left p-3 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-5 h-5" />
                    <span className="font-medium">Browse Events</span>
                  </div>
                </Link>
                <Link href="/artists" className="block w-full text-left p-3 bg-purple-50 text-purple-700 hover:bg-purple-100 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Users className="w-5 h-5" />
                    <span className="font-medium">Discover Artists</span>
                  </div>
                </Link>
                <button className="w-full text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <BookOpen className="w-5 h-5 text-gray-600" />
                    <span className="font-medium">My Reviews</span>
                  </div>
                </button>
              </div>
            </div>

            {/* Recommendations */}
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg shadow p-6 text-white">
              <div className="flex items-center space-x-2 mb-2">
                <Star className="w-6 h-6" />
                <span className="font-bold">Explore More</span>
              </div>
              <p className="text-sm opacity-90 mb-4">Discover new events and artists in your area</p>
              <Link href="/events" className="inline-block px-4 py-2 bg-white text-blue-600 rounded-lg hover:bg-gray-100 text-sm font-medium">
                Browse Events
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}







