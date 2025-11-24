'use client';

import { motion } from 'framer-motion';
import { Calendar, MapPin, Users, ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface TiltedCardProps {
  event: {
    id: number;
    title: string;
    date: string;
    location: string;
    attendees: number;
    image: string;
    description?: string;
    category?: string;
    price?: string;
    status?: string;
  };
  className?: string;
}

export default function TiltedCard({ event, className = '' }: TiltedCardProps) {
  // Determine background gradient based on event id or category
  const getBackgroundGradient = () => {
    if (event.id === 1) {
      return 'bg-gradient-to-b from-purple-900 via-purple-800 to-pink-900';
    }
    return 'bg-gradient-to-b from-gray-800 to-black';
  };

  return (
    <Link href={`/events/${event.id}`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        viewport={{ once: true }}
        whileHover={{ 
          scale: 1.02,
          transition: { duration: 0.2 }
        }}
        className={`group relative w-full h-full cursor-pointer ${className}`}
      >
        {/* Main Card */}
        <div className={`relative ${getBackgroundGradient()} rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 h-full`}>
          {/* Card Content */}
          <div className="relative p-6 flex flex-col h-full min-h-[500px]">
            {/* Category Badge */}
            {event.category && (
              <div className="inline-flex items-center px-3 py-1.5 bg-amber-700 rounded-md mb-5 w-fit">
                <span className="text-white text-xs font-semibold uppercase tracking-wide">{event.category}</span>
              </div>
            )}
            
            {/* Event Title */}
            <h3 className={`text-2xl font-bold mb-4 leading-tight ${event.id === 1 ? 'text-yellow-50' : 'text-white'}`}>
              {event.title}
            </h3>
            
            {/* Event Description */}
            {event.description && (
              <p className="text-gray-300 text-sm leading-relaxed mb-6 min-h-[3.5rem]">
                {event.description}
              </p>
            )}
          
            {/* Event Details */}
            <div className="space-y-3.5 mb-6">
              {/* Date */}
              <div className="flex items-center space-x-3">
                <Calendar className="w-5 h-5 text-orange-500 flex-shrink-0" />
                <span className="text-white text-sm">{event.date}</span>
              </div>
              
              {/* Location */}
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-orange-500 flex-shrink-0" />
                <span className="text-white text-sm">{event.location}</span>
              </div>
              
              {/* Attendees */}
              <div className="flex items-center space-x-3">
                <Users className="w-5 h-5 text-orange-500 flex-shrink-0" />
                <span className="text-white text-sm">{event.attendees} people</span>
              </div>
            </div>
            
            {/* Price and Status */}
            <div className="flex items-center justify-between mb-6 mt-auto">
              {event.price && (
                <div>
                  <p className="text-gray-400 text-xs mb-1">Starting from</p>
                  <p className="text-white font-bold text-xl">{event.price}</p>
                </div>
              )}
              
              {event.status && (
                <div className="px-3 py-1.5 bg-green-600 rounded-md">
                  <span className="text-white text-xs font-semibold">{event.status}</span>
                </div>
              )}
            </div>
            
            {/* CTA Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full flex items-center justify-center space-x-2 px-6 py-3.5 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-xl hover:from-orange-600 hover:to-pink-600 transition-all duration-300 font-semibold shadow-lg group"
            >
              <span>Learn More</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </div>
      </div>
    </motion.div>
    </Link>
  );
}



