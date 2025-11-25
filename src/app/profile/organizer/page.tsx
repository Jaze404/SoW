'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  Calendar,
  MapPin,
  Users,
  Mail,
  Phone,
  TrendingUp,
  Award,
  Edit,
  Plus,
  CheckCircle,
  Clock,
  XCircle
} from 'lucide-react';

interface OrganizerProfile {
  id: string;
  name: string;
  organizationName: string;
  email: string;
  phone: string;
  location: string;
  bio: string;
  profileImage: string;
  stats: {
    eventsOrganized: number;
    upcomingEvents: number;
    totalAttendees: number;
    successRate: number;
  };
  recentEvents: {
    id: string;
    title: string;
    date: string;
    status: 'upcoming' | 'completed' | 'cancelled';
    attendees: number;
  }[];
}

export default function OrganizerProfilePage() {
  const [organizer] = useState<OrganizerProfile>({
    id: 'org1',
    name: 'Rajesh Kumar',
    organizationName: 'Konkani Cultural Society',
    email: 'rajesh@konkanicultural.org',
    phone: '+91 98765 43211',
    location: 'Goa, India',
    bio: 'Dedicated to promoting Konkani culture through organizing memorable cultural events and festivals.',
    profileImage: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop&crop=face',
    stats: {
      eventsOrganized: 45,
      upcomingEvents: 8,
      totalAttendees: 12500,
      successRate: 95
    },
    recentEvents: [
      { id: '1', title: 'Konkani Cultural Festival', date: '2024-03-15', status: 'upcoming', attendees: 500 },
      { id: '2', title: 'Traditional Music Concert', date: '2024-02-10', status: 'completed', attendees: 350 },
      { id: '3', title: 'Dance Workshop Series', date: '2024-01-28', status: 'completed', attendees: 120 }
    ]
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'upcoming':
        return <Clock className="w-4 h-4 text-blue-600" />;
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'cancelled':
        return <XCircle className="w-4 h-4 text-red-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming':
        return 'bg-blue-100 text-blue-700';
      case 'completed':
        return 'bg-green-100 text-green-700';
      case 'cancelled':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-500 to-green-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Link href="/profile" className="absolute top-4 left-4 text-white hover:text-gray-200">
            ← Back to Profile
          </Link>
          <div className="flex items-center space-x-6">
            <div className="w-32 h-32 rounded-full bg-white p-1 shadow-xl">
              <div className="w-full h-full rounded-full bg-gray-200 overflow-hidden flex items-center justify-center">
                {organizer.profileImage ? (
                  <img src={organizer.profileImage} alt={organizer.name} className="w-full h-full object-cover" />
                ) : (
                  <Users className="w-16 h-16 text-gray-400" />
                )}
              </div>
            </div>
            <div className="flex-1 text-white">
              <h1 className="text-3xl font-bold mb-2">{organizer.name}</h1>
              <p className="text-lg opacity-90 mb-2">{organizer.organizationName}</p>
              <div className="flex items-center space-x-4 text-sm">
                <div className="flex items-center space-x-1">
                  <MapPin className="w-4 h-4" />
                  <span>{organizer.location}</span>
                </div>
                <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-medium">
                  Event Organizer
                </span>
              </div>
            </div>
            <Link
              href="/submit-event"
              className="px-6 py-3 bg-white text-green-600 rounded-lg hover:bg-gray-100 font-medium flex items-center space-x-2"
            >
              <Plus className="w-5 h-5" />
              <span>Post New Event</span>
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
              <h2 className="text-xl font-bold text-gray-900 mb-4">Organizing Statistics</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-3xl font-bold text-green-600">{organizer.stats.eventsOrganized}</div>
                  <div className="text-sm text-gray-600 mt-1">Events Organized</div>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-3xl font-bold text-blue-600">{organizer.stats.upcomingEvents}</div>
                  <div className="text-sm text-gray-600 mt-1">Upcoming</div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-3xl font-bold text-purple-600">{organizer.stats.totalAttendees.toLocaleString()}</div>
                  <div className="text-sm text-gray-600 mt-1">Total Attendees</div>
                </div>
                <div className="text-center p-4 bg-orange-50 rounded-lg">
                  <div className="text-3xl font-bold text-orange-600">{organizer.stats.successRate}%</div>
                  <div className="text-sm text-gray-600 mt-1">Success Rate</div>
                </div>
              </div>
            </div>

            {/* Bio */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">About</h2>
              <p className="text-gray-600">{organizer.bio}</p>
            </div>

            {/* Recent Events */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900">Recent Events</h2>
                <Link href="/events" className="text-konkani-coral-600 hover:text-konkani-coral-700 text-sm font-medium">
                  View All →
                </Link>
              </div>
              <div className="space-y-4">
                {organizer.recentEvents.map((event) => (
                  <Link key={event.id} href={`/event/${event.id}`} className="block p-4 border border-gray-200 rounded-lg hover:border-green-500 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          {getStatusIcon(event.status)}
                          <h3 className="font-semibold text-gray-900">{event.title}</h3>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(event.status)}`}>
                            {event.status}
                          </span>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <div className="flex items-center space-x-1">
                            <Calendar className="w-4 h-4" />
                            <span>{new Date(event.date).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Users className="w-4 h-4" />
                            <span>{event.attendees} attendees</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Event Management Tools */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Event Management</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link href="/submit-event" className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-green-500 hover:bg-green-50 transition-colors text-center">
                  <Plus className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <div className="font-medium text-gray-900">Post New Event</div>
                  <div className="text-sm text-gray-600 mt-1">Create and publish a new event</div>
                </Link>
                <Link href="/admin" className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-green-500 hover:bg-green-50 transition-colors text-center">
                  <TrendingUp className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <div className="font-medium text-gray-900">View Analytics</div>
                  <div className="text-sm text-gray-600 mt-1">Track event performance</div>
                </Link>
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
                  <span className="text-gray-700 text-sm">{organizer.email}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-700 text-sm">{organizer.phone}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-700 text-sm">{organizer.location}</span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="font-bold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <Link href="/submit-event" className="block w-full text-left p-3 bg-green-50 text-green-700 hover:bg-green-100 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Plus className="w-5 h-5" />
                    <span className="font-medium">Post New Event</span>
                  </div>
                </Link>
                <button className="w-full text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Edit className="w-5 h-5 text-gray-600" />
                    <span className="font-medium">Edit Profile</span>
                  </div>
                </button>
                <Link href="/admin" className="block w-full text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Award className="w-5 h-5 text-gray-600" />
                    <span className="font-medium">Admin Panel</span>
                  </div>
                </Link>
              </div>
            </div>

            {/* Verification Badge */}
            <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-lg shadow p-6 text-white">
              <div className="flex items-center space-x-2 mb-2">
                <Award className="w-6 h-6" />
                <span className="font-bold">Verified Organizer</span>
              </div>
              <p className="text-sm opacity-90">Your organizer account is verified and active</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}







