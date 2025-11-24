'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Users, 
  Star, 
  Play, 
  Camera, 
  Download, 
  ExternalLink,
  Heart,
  Share2,
  CheckCircle,
  XCircle,
  ArrowLeft,
  ArrowRight
} from 'lucide-react';
import Link from 'next/link';

interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  duration: string;
  location: {
    name: string;
    address: string;
    city: string;
    coordinates: { lat: number; lng: number };
  };
  price: {
    general: number;
    vip: number;
    earlyBird: number;
    currency: string;
  };
  capacity: number;
  registered: number;
  category: string;
  tags: string[];
  images: string[];
  organizer: {
    name: string;
    email: string;
    phone: string;
    website?: string;
  };
  artists: {
    id: string;
    name: string;
    role: string;
    image: string;
  }[];
  schedule: {
    time: string;
    activity: string;
    description: string;
  }[];
  requirements: string[];
  cancellationPolicy: string;
  status: 'upcoming' | 'live' | 'completed' | 'cancelled';
}

interface EventDetailsClientProps {
  event: Event;
}

export default function EventDetailsClient({ event }: EventDetailsClientProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedImage, setSelectedImage] = useState(0);
  const [isRegistered, setIsRegistered] = useState(false);

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Calendar },
    { id: 'artists', label: 'Artists', icon: Users },
    { id: 'schedule', label: 'Schedule', icon: Clock },
    { id: 'location', label: 'Location', icon: MapPin }
  ];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming': return 'bg-green-100 text-green-800';
      case 'live': return 'bg-red-100 text-red-800';
      case 'completed': return 'bg-gray-100 text-gray-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative h-96 bg-gradient-to-br from-konkani-coral-500 to-konkani-gold-500">
        <img 
          src={event.images[selectedImage]} 
          alt={event.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        
        {/* Navigation */}
        <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
          <Link href="/events">
            <button className="p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </button>
          </Link>
          <div className="flex space-x-2">
            <button className="p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors">
              <Heart className="w-5 h-5" />
            </button>
            <button className="p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors">
              <Share2 className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Image Navigation */}
        {event.images.length > 1 && (
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
            {event.images.map((_, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  selectedImage === index ? 'bg-white' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        )}

        {/* Event Info */}
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center space-x-3 mb-4">
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(event.status)}`}>
                {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
              </span>
              <span className="px-3 py-1 bg-konkani-coral-100 text-konkani-coral-700 rounded-full text-sm font-semibold">
                {event.category}
              </span>
            </div>
            <h1 className="text-4xl font-bold text-white mb-4">{event.title}</h1>
            <div className="flex items-center space-x-6 text-white">
              <div className="flex items-center">
                <Calendar className="w-5 h-5 mr-2" />
                <span>{formatDate(event.date)}</span>
              </div>
              <div className="flex items-center">
                <Clock className="w-5 h-5 mr-2" />
                <span>{event.time}</span>
              </div>
              <div className="flex items-center">
                <MapPin className="w-5 h-5 mr-2" />
                <span>{event.location.city}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Event Details */}
          <div className="lg:col-span-2">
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
                {activeTab === 'overview' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-4">About This Event</h3>
                      <p className="text-gray-700 leading-relaxed">{event.description}</p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Event Details</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="flex items-center space-x-3">
                          <Calendar className="w-5 h-5 text-konkani-coral-500" />
                          <div>
                            <p className="font-medium text-gray-900">Date & Time</p>
                            <p className="text-gray-600">{formatDate(event.date)} at {event.time}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <Clock className="w-5 h-5 text-konkani-coral-500" />
                          <div>
                            <p className="font-medium text-gray-900">Duration</p>
                            <p className="text-gray-600">{event.duration}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <MapPin className="w-5 h-5 text-konkani-coral-500" />
                          <div>
                            <p className="font-medium text-gray-900">Location</p>
                            <p className="text-gray-600">{event.location.name}</p>
                            <p className="text-sm text-gray-500">{event.location.address}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <Users className="w-5 h-5 text-konkani-coral-500" />
                          <div>
                            <p className="font-medium text-gray-900">Capacity</p>
                            <p className="text-gray-600">{event.registered}/{event.capacity} attendees</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Tags</h4>
                      <div className="flex flex-wrap gap-2">
                        {event.tags.map((tag, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-konkani-coral-100 text-konkani-coral-700 rounded-full text-sm font-medium"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {event.requirements.length > 0 && (
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3">Requirements</h4>
                        <ul className="space-y-2">
                          {event.requirements.map((requirement, index) => (
                            <li key={index} className="flex items-start">
                              <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                              <span className="text-gray-700">{requirement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'artists' && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-semibold text-gray-900">Featured Artists</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {event.artists.map((artist) => (
                        <div key={artist.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                          <img 
                            src={artist.image} 
                            alt={artist.name}
                            className="w-16 h-16 rounded-full object-cover"
                          />
                          <div>
                            <h4 className="font-semibold text-gray-900">{artist.name}</h4>
                            <p className="text-gray-600">{artist.role}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'schedule' && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-semibold text-gray-900">Event Schedule</h3>
                    <div className="space-y-4">
                      {event.schedule.map((item, index) => (
                        <div key={index} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                          <div className="flex-shrink-0 w-20 text-sm font-medium text-konkani-coral-600">
                            {item.time}
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900">{item.activity}</h4>
                            <p className="text-gray-600">{item.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'location' && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-semibold text-gray-900">Event Location</h3>
                    <div className="bg-gray-100 rounded-lg p-6">
                      <h4 className="font-semibold text-gray-900 mb-2">{event.location.name}</h4>
                      <p className="text-gray-600 mb-4">{event.location.address}</p>
                      <p className="text-gray-600 mb-4">{event.location.city}</p>
                      <div className="w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center">
                        <MapPin className="w-12 h-12 text-gray-400" />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Registration & Pricing */}
          <div className="space-y-6">
            {/* Pricing Card */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Pricing</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">General Admission</span>
                  <span className="font-semibold">₹{event.price.general}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">VIP</span>
                  <span className="font-semibold">₹{event.price.vip}</span>
                </div>
                <div className="flex justify-between items-center text-konkani-coral-600">
                  <span className="font-medium">Early Bird</span>
                  <span className="font-semibold">₹{event.price.earlyBird}</span>
                </div>
              </div>
              
              <button
                onClick={() => setIsRegistered(!isRegistered)}
                className={`w-full mt-6 py-3 px-4 rounded-lg font-semibold transition-colors ${
                  isRegistered
                    ? 'bg-green-500 text-white hover:bg-green-600'
                    : 'bg-konkani-coral-500 text-white hover:bg-konkani-coral-600'
                }`}
              >
                {isRegistered ? 'Registered ✓' : 'Register Now'}
              </button>
            </div>

            {/* Organizer Info */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Organizer</h3>
              <div className="space-y-3">
                <div>
                  <p className="font-medium text-gray-900">{event.organizer.name}</p>
                </div>
                <div className="flex items-center space-x-2 text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span>{event.organizer.email}</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-600">
                  <Clock className="w-4 h-4" />
                  <span>{event.organizer.phone}</span>
                </div>
                {event.organizer.website && (
                  <div className="flex items-center space-x-2 text-konkani-coral-600">
                    <ExternalLink className="w-4 h-4" />
                    <a href={event.organizer.website} target="_blank" rel="noopener noreferrer" className="hover:underline">
                      Visit Website
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Cancellation Policy */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Cancellation Policy</h3>
              <p className="text-gray-600 text-sm">{event.cancellationPolicy}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

























