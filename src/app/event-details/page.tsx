'use client';

import { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Users, 
  Star, 
  Heart, 
  Share2, 
  Play,
  Image as ImageIcon,
  Music,
  Camera,
  Download,
  ExternalLink,
  Phone,
  Mail,
  Globe,
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  XCircle,
  AlertCircle
} from 'lucide-react';
import Link from 'next/link';
import ReportButton from '@/components/ReportButton';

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
    coordinates?: { lat: number; lng: number };
  };
  price: {
    general: number;
    vip?: number;
    earlyBird?: number;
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
    bio: string;
  }[];
  schedule: {
    time: string;
    activity: string;
    description: string;
    artist?: string;
  }[];
  requirements: string[];
  included: string[];
  notIncluded: string[];
  cancellationPolicy: string;
  status: 'upcoming' | 'live' | 'completed' | 'cancelled';
}

export default function EventDetailsPage() {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedImage, setSelectedImage] = useState(0);
  const [isRegistered, setIsRegistered] = useState(false);

  // Mock data - replace with actual data fetching
  const event: Event = {
    id: "1",
    title: "Konkani Cultural Festival 2024",
    description: "Join us for an unforgettable celebration of Konkani culture featuring traditional music, dance, food, and art. This grand festival brings together renowned Konkani artists from across the globe for a day of cultural immersion and community bonding.",
    date: "2024-03-15",
    time: "10:00 AM",
    duration: "8 hours",
    location: {
      name: "Mumbai Cultural Center",
      address: "123 Cultural Street, Bandra West",
      city: "Mumbai, Maharashtra",
      coordinates: { lat: 19.0760, lng: 72.8777 }
    },
    price: {
      general: 1500,
      vip: 3000,
      earlyBird: 1200,
      currency: "INR"
    },
    capacity: 500,
    registered: 342,
    category: "Cultural Festival",
    tags: ["Konkani", "Traditional", "Music", "Dance", "Food", "Art"],
    images: [
      "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&h=400&fit=crop",
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=400&fit=crop",
      "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=800&h=400&fit=crop",
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&h=400&fit=crop"
    ],
    organizer: {
      name: "Konkani Cultural Society",
      email: "info@konkanicultural.org",
      phone: "+91 98765 43210",
      website: "www.konkanicultural.org"
    },
    artists: [
      {
        id: "1",
        name: "Priya Naik",
        role: "Classical Vocalist",
        image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
        bio: "Renowned Konkani classical vocalist with 15+ years of experience"
      },
      {
        id: "2",
        name: "Rajesh Korgaonkar",
        role: "Tabla Master",
        image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
        bio: "Expert tabla player specializing in Konkani folk rhythms"
      },
      {
        id: "3",
        name: "Sunita Pai",
        role: "Folk Dancer",
        image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
        bio: "Traditional Konkani folk dance performer and choreographer"
      }
    ],
    schedule: [
      {
        time: "10:00 AM",
        activity: "Welcome & Registration",
        description: "Registration and welcome drinks",
        artist: "Event Team"
      },
      {
        time: "10:30 AM",
        activity: "Opening Ceremony",
        description: "Traditional lamp lighting and welcome speech",
        artist: "Cultural Society"
      },
      {
        time: "11:00 AM",
        activity: "Classical Music Performance",
        description: "Traditional Konkani classical ragas",
        artist: "Priya Naik"
      },
      {
        time: "12:00 PM",
        activity: "Folk Dance Show",
        description: "Traditional Konkani folk dances",
        artist: "Sunita Pai & Group"
      },
      {
        time: "1:00 PM",
        activity: "Lunch Break",
        description: "Traditional Konkani cuisine",
        artist: "Catering Team"
      },
      {
        time: "2:30 PM",
        activity: "Tabla Performance",
        description: "Rhythmic tabla compositions",
        artist: "Rajesh Korgaonkar"
      },
      {
        time: "3:30 PM",
        activity: "Interactive Session",
        description: "Learn traditional Konkani instruments",
        artist: "All Artists"
      },
      {
        time: "5:00 PM",
        activity: "Grand Finale",
        description: "All artists perform together",
        artist: "All Artists"
      }
    ],
    requirements: [
      "Valid ID proof required",
      "Dress code: Traditional or semi-formal",
      "No outside food or beverages",
      "Children under 5 free with adult ticket"
    ],
    included: [
      "Entry to all performances",
      "Traditional Konkani lunch",
      "Welcome kit with cultural information",
      "Parking facilities",
      "Cultural merchandise discount"
    ],
    notIncluded: [
      "Transportation to venue",
      "Personal expenses",
      "Additional food and beverages",
      "Photography services"
    ],
    cancellationPolicy: "Cancellation allowed up to 48 hours before event. 50% refund for cancellations within 48 hours.",
    status: 'upcoming'
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: ImageIcon },
    { id: 'artists', label: 'Artists', icon: Music },
    { id: 'schedule', label: 'Schedule', icon: Clock },
    { id: 'location', label: 'Location', icon: MapPin }
  ];

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(price);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming': return 'text-blue-600 bg-blue-100';
      case 'live': return 'text-green-600 bg-green-100';
      case 'completed': return 'text-gray-600 bg-gray-100';
      case 'cancelled': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative">
        {/* Main Image */}
        <div className="relative h-96 md:h-[500px] overflow-hidden">
          <img 
            src={event.images[selectedImage] || event.images[0]} 
            alt={event.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
          
          {/* Navigation Arrows */}
          {event.images.length > 1 && (
            <>
              <button 
                onClick={() => setSelectedImage(prev => prev > 0 ? prev - 1 : event.images.length - 1)}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors"
              >
                <ArrowLeft className="w-6 h-6" />
              </button>
              <button 
                onClick={() => setSelectedImage(prev => prev < event.images.length - 1 ? prev + 1 : 0)}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors"
              >
                <ArrowRight className="w-6 h-6" />
              </button>
            </>
          )}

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
            <ReportButton eventId={event.id} eventTitle={event.title} />
          </div>

          {/* Event Info Overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center space-x-2 mb-2">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(event.status)}`}>
                  {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
                </span>
                <span className="text-sm">{event.category}</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold mb-4">{event.title}</h1>
              <div className="flex flex-wrap items-center gap-4 text-sm">
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-1" />
                  <span>{event.date}</span>
                </div>
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-1" />
                  <span>{event.time}</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-1" />
                  <span>{event.location.city}</span>
                </div>
                <div className="flex items-center">
                  <Users className="w-4 h-4 mr-1" />
                  <span>{event.registered}/{event.capacity} registered</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Image Thumbnails */}
        {event.images.length > 1 && (
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
            {event.images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`w-16 h-10 rounded overflow-hidden border-2 ${
                  selectedImage === index ? 'border-white' : 'border-white/50'
                }`}
              >
                <img src={image} alt={`${event.title} ${index + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Event Info Card */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
              {/* Tabs */}
              <div className="border-b border-gray-200">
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
              <div className="p-6">
                {activeTab === 'overview' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-4">About This Event</h3>
                      <p className="text-gray-700 leading-relaxed">{event.description}</p>
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-4">Event Tags</h3>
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

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3">What&apos;s Included</h4>
                        <ul className="space-y-2">
                          {event.included.map((item, index) => (
                            <li key={index} className="flex items-center text-gray-700">
                              <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3">Not Included</h4>
                        <ul className="space-y-2">
                          {event.notIncluded.map((item, index) => (
                            <li key={index} className="flex items-center text-gray-700">
                              <XCircle className="w-4 h-4 text-red-500 mr-2 flex-shrink-0" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Requirements</h4>
                      <ul className="space-y-2">
                        {event.requirements.map((requirement, index) => (
                          <li key={index} className="flex items-center text-gray-700">
                            <AlertCircle className="w-4 h-4 text-blue-500 mr-2 flex-shrink-0" />
                            {requirement}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Cancellation Policy</h4>
                      <p className="text-gray-700">{event.cancellationPolicy}</p>
                    </div>
                  </div>
                )}

                {activeTab === 'artists' && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-semibold text-gray-900">Featured Artists</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {event.artists.map((artist) => (
                        <div key={artist.id} className="bg-gray-50 rounded-lg p-6">
                          <div className="flex items-start space-x-4">
                            <img 
                              src={artist.image} 
                              alt={artist.name}
                              className="w-16 h-16 rounded-full object-cover"
                            />
                            <div className="flex-1">
                              <h4 className="font-semibold text-gray-900">{artist.name}</h4>
                              <p className="text-konkani-coral-600 font-medium">{artist.role}</p>
                              <p className="text-sm text-gray-600 mt-2">{artist.bio}</p>
                            </div>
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
                            <p className="text-gray-700">{item.description}</p>
                            {item.artist && (
                              <p className="text-sm text-konkani-coral-600 mt-1">by {item.artist}</p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'location' && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-semibold text-gray-900">Event Location</h3>
                    <div className="bg-gray-50 rounded-lg p-6">
                      <h4 className="font-semibold text-gray-900 mb-2">{event.location.name}</h4>
                      <p className="text-gray-700 mb-4">{event.location.address}</p>
                      <p className="text-gray-600 mb-4">{event.location.city}</p>
                      
                      {/* Map placeholder */}
                      <div className="w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center">
                        <div className="text-center">
                          <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                          <p className="text-gray-600">Interactive Map</p>
                          <p className="text-sm text-gray-500">Click to view directions</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Pricing Card */}
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Ticket Pricing</h3>
              
              <div className="space-y-4">
                {event.price.vip && (
                  <div className="border-2 border-konkani-coral-200 rounded-lg p-4 bg-konkani-coral-50">
                    <div className="flex justify-between items-center">
                      <div>
                        <h4 className="font-semibold text-gray-900">VIP</h4>
                        <p className="text-sm text-gray-600">Premium seating & benefits</p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-konkani-coral-600">
                          {formatPrice(event.price.vip)}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 className="font-semibold text-gray-900">General</h4>
                      <p className="text-sm text-gray-600">Standard admission</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-gray-900">
                        {formatPrice(event.price.general)}
                      </div>
                    </div>
                  </div>
                </div>

                {event.price.earlyBird && (
                  <div className="border border-green-200 rounded-lg p-4 bg-green-50">
                    <div className="flex justify-between items-center">
                      <div>
                        <h4 className="font-semibold text-gray-900">Early Bird</h4>
                        <p className="text-sm text-gray-600">Limited time offer</p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-green-600">
                          {formatPrice(event.price.earlyBird)}
                        </div>
                        <div className="text-sm text-gray-500 line-through">
                          {formatPrice(event.price.general)}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <button 
                onClick={() => setIsRegistered(!isRegistered)}
                className={`w-full mt-6 py-3 rounded-lg font-semibold transition-colors ${
                  isRegistered 
                    ? 'bg-green-500 text-white hover:bg-green-600' 
                    : 'bg-konkani-coral-500 text-white hover:bg-konkani-coral-600'
                }`}
              >
                {isRegistered ? 'Registered ✓' : 'Register Now'}
              </button>
            </div>

            {/* Event Stats */}
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Event Details</h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Date</span>
                  <span className="font-medium">{event.date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Time</span>
                  <span className="font-medium">{event.time}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Duration</span>
                  <span className="font-medium">{event.duration}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Capacity</span>
                  <span className="font-medium">{event.capacity} people</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Registered</span>
                  <span className="font-medium">{event.registered}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div 
                    className="bg-konkani-coral-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(event.registered / event.capacity) * 100}%` }}
                  />
                </div>
                <p className="text-sm text-gray-600 text-center">
                  {Math.round((event.registered / event.capacity) * 100)}% sold
                </p>
              </div>
            </div>

            {/* Organizer Info */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Organizer</h3>
              <div className="space-y-3">
                <div>
                  <h4 className="font-semibold text-gray-900">{event.organizer.name}</h4>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-600">{event.organizer.phone}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-600">{event.organizer.email}</span>
                </div>
                {event.organizer.website && (
                  <div className="flex items-center space-x-2">
                    <Globe className="w-4 h-4 text-gray-500" />
                    <a href={event.organizer.website} className="text-sm text-konkani-coral-600 hover:underline">
                      {event.organizer.website}
                    </a>
                  </div>
                )}
                <div className="pt-4 border-t border-gray-200">
                  <ReportButton eventId={event.id} eventTitle={event.title} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}






