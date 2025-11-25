'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar,
  Music,
  Edit,
  Settings,
  LogOut,
  Heart,
  Star,
  Award,
  BookOpen,
  FileText,
  Camera,
  Users
} from 'lucide-react';

interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  role: 'artist' | 'viewer' | 'organizer';
  bio?: string;
  profileImage?: string;
  createdAt: string;
  // Artist specific
  specialties?: string[];
  priceRange?: string;
  rating?: number;
  reviewCount?: number;
  // Organizer specific
  eventsOrganized?: number;
  eventsUpcoming?: number;
  // Viewer specific
  eventsAttended?: number;
  eventsSaved?: number;
}

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    // TODO: Fetch actual user data from API
    // For now, use mock data based on URL param or localStorage
    // Check if there's a role param in URL to show different profiles
    const urlParams = new URLSearchParams(window.location.search);
    const roleParam = urlParams.get('role') || 'viewer'; // default to viewer
    
    let mockUser: UserProfile;
    
    if (roleParam === 'artist') {
      mockUser = {
        id: 'artist1',
        name: 'Priya Naik',
        email: 'artist@example.com',
        phone: '+91 98765 43210',
        location: 'Mumbai, Maharashtra',
        role: 'artist',
        bio: 'Passionate Konkani classical vocalist with over 15 years of experience',
        profileImage: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop&crop=face',
        createdAt: '2024-01-15T10:00:00Z',
        specialties: ['Classical Vocal', 'Konkani Folk', 'Devotional Songs'],
        priceRange: '₹15,000 - ₹25,000',
        rating: 4.8,
        reviewCount: 127
      };
    } else if (roleParam === 'organizer') {
      mockUser = {
        id: 'org1',
        name: 'Rajesh Kumar',
        email: 'organizer@example.com',
        phone: '+91 98765 43211',
        location: 'Goa, India',
        role: 'organizer',
        bio: 'Dedicated to promoting Konkani culture through organizing memorable cultural events',
        profileImage: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop&crop=face',
        createdAt: '2024-01-10T10:00:00Z',
        eventsOrganized: 45,
        eventsUpcoming: 8
      };
    } else {
      mockUser = {
        id: 'viewer1',
        name: 'Sunita Pai',
        email: 'viewer@example.com',
        phone: '+91 98765 43212',
        location: 'Bangalore, Karnataka',
        role: 'viewer',
        bio: 'Passionate about Konkani culture. Love attending cultural events and supporting local artists.',
        profileImage: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop&crop=face',
        createdAt: '2024-01-12T10:00:00Z',
        eventsAttended: 12,
        eventsSaved: 8
      };
    }
    
    setUser(mockUser);
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-konkani-coral-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Please log in to view your profile</p>
          <Link href="/login" className="text-konkani-coral-600 hover:text-konkani-coral-700">
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-gray-600 hover:text-gray-900">
              ← Back to Home
            </Link>
            <div className="flex space-x-4">
              <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg">
                <Settings className="w-5 h-5" />
              </button>
              <button className="p-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg">
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Header */}
      <div className="bg-gradient-to-r from-konkani-coral-500 to-konkani-gold-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-center md:items-end space-y-4 md:space-y-0 md:space-x-6">
            <div className="relative">
              <div className="w-32 h-32 rounded-full bg-white p-1 shadow-lg">
                <div className="w-full h-full rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                  {user.profileImage ? (
                    <img src={user.profileImage} alt={user.name} className="w-full h-full object-cover" />
                  ) : (
                    <User className="w-16 h-16 text-gray-400" />
                  )}
                </div>
              </div>
              <button className="absolute bottom-0 right-0 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100">
                <Camera className="w-4 h-4 text-gray-600" />
              </button>
            </div>
            
            <div className="flex-1 text-center md:text-left text-white">
              <div className="flex items-center justify-center md:justify-start space-x-3 mb-2">
                <h1 className="text-3xl font-bold">{user.name}</h1>
                {user.role === 'artist' && user.rating && (
                  <div className="flex items-center space-x-1">
                    <Star className="w-5 h-5 fill-current" />
                    <span className="font-semibold">{user.rating}</span>
                    <span className="text-sm opacity-75">({user.reviewCount})</span>
                  </div>
                )}
              </div>
              
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm opacity-90">
                <div className="flex items-center space-x-1">
                  <Mail className="w-4 h-4" />
                  <span>{user.email}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <MapPin className="w-4 h-4" />
                  <span>{user.location}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    user.role === 'artist' ? 'bg-konkani-coral-500 text-white' :
                    user.role === 'organizer' ? 'bg-green-500 text-white' :
                    'bg-blue-500 text-white'
                  }`}>
                    {user.role === 'artist' ? 'Artist' :
                     user.role === 'organizer' ? 'Organizer' :
                     'Community Viewer'}
                  </span>
                </div>
              </div>
            </div>

            <button className="px-6 py-3 bg-white text-konkani-coral-600 rounded-lg hover:bg-gray-50 font-medium flex items-center space-x-2">
              <Edit className="w-4 h-4" />
              <span>Edit Profile</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            {['overview', 'events', 'activity', 'settings'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-1 border-b-2 font-medium text-sm capitalize ${
                  activeTab === tab
                    ? 'border-konkani-coral-500 text-konkani-coral-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Bio */}
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">About</h2>
                <p className="text-gray-600">{user.bio || 'No bio available'}</p>
              </div>

              {/* Role-specific content */}
              {user.role === 'artist' && (
                <>
                  <div className="bg-white rounded-lg shadow p-6">
                    <h2 className="text-xl font-bold text-gray-900 mb-4">Specialties</h2>
                    <div className="flex flex-wrap gap-2">
                      {user.specialties?.map((spec, idx) => (
                        <span key={idx} className="px-3 py-1 bg-konkani-coral-100 text-konkani-coral-700 rounded-full text-sm">
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="bg-white rounded-lg shadow p-6">
                    <h2 className="text-xl font-bold text-gray-900 mb-4">Pricing</h2>
                    <p className="text-2xl font-bold text-gray-900">{user.priceRange || 'Contact for pricing'}</p>
                  </div>
                </>
              )}

              {user.role === 'organizer' && (
                <div className="bg-white rounded-lg shadow p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Organizing Stats</h2>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <div className="text-3xl font-bold text-konkani-coral-600">{user.eventsOrganized || 0}</div>
                      <div className="text-sm text-gray-600">Events Organized</div>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <div className="text-3xl font-bold text-green-600">{user.eventsUpcoming || 0}</div>
                      <div className="text-sm text-gray-600">Upcoming Events</div>
                    </div>
                  </div>
                </div>
              )}

              {user.role === 'viewer' && (
                <div className="bg-white rounded-lg shadow p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Your Activity</h2>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <div className="text-3xl font-bold text-blue-600">{user.eventsAttended || 0}</div>
                      <div className="text-sm text-gray-600">Events Attended</div>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <div className="text-3xl font-bold text-pink-600">{user.eventsSaved || 0}</div>
                      <div className="text-sm text-gray-600">Saved Events</div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Stats Card */}
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="font-bold text-gray-900 mb-4">Account Details</h3>
                <div className="space-y-3">
                  <div>
                    <div className="text-sm text-gray-500">Member Since</div>
                    <div className="font-medium">{new Date(user.createdAt).toLocaleDateString()}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Phone</div>
                    <div className="font-medium">{user.phone}</div>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="font-bold text-gray-900 mb-4">Quick Actions</h3>
                <div className="space-y-2">
                  {user.role === 'artist' && (
                    <Link href="/profile/artist" className="block p-3 bg-konkani-coral-50 text-konkani-coral-700 rounded-lg hover:bg-konkani-coral-100">
                      <div className="flex items-center space-x-2">
                        <Music className="w-5 h-5" />
                        <span className="font-medium">View Artist Profile</span>
                      </div>
                    </Link>
                  )}
                  {user.role === 'organizer' && (
                    <>
                      <Link href="/profile/organizer" className="block p-3 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 mb-2">
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-5 h-5" />
                          <span className="font-medium">View Organizer Profile</span>
                        </div>
                      </Link>
                      <Link href="/submit-event" className="block p-3 bg-green-50 text-green-700 rounded-lg hover:bg-green-100">
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-5 h-5" />
                          <span className="font-medium">Post New Event</span>
                        </div>
                      </Link>
                    </>
                  )}
                  {user.role === 'viewer' && (
                    <>
                      <Link href="/profile/viewer" className="block p-3 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 mb-2">
                        <div className="flex items-center space-x-2">
                          <Users className="w-5 h-5" />
                          <span className="font-medium">View Profile</span>
                        </div>
                      </Link>
                      <Link href="/events" className="block p-3 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100">
                        <div className="flex items-center space-x-2">
                          <Heart className="w-5 h-5" />
                          <span className="font-medium">Browse Events</span>
                        </div>
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'events' && (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              {user.role === 'organizer' ? 'My Events' :
               user.role === 'artist' ? 'Upcoming Performances' :
               'My Events'}
            </h2>
            <p className="text-gray-600">Event management content goes here</p>
          </div>
        )}

        {activeTab === 'activity' && (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Activity History</h2>
            <p className="text-gray-600">Activity history content goes here</p>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Account Settings</h2>
            <p className="text-gray-600">Settings content goes here</p>
          </div>
        )}
      </div>
    </div>
  );
}

