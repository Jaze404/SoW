'use client';

import { motion } from 'framer-motion';
import { Calendar, MapPin, Users, Clock, ArrowRight } from 'lucide-react';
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
      <div className="relative w-full h-full transform-style-preserve-3d transition-transform duration-300 group-hover:rotate-y-5">
        {/* Main Card */}
        <div className="relative bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500">
          {/* Background Gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 via-pink-500/20 to-yellow-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          {/* Card Header */}
          <div className="relative p-6 pb-4">
            {/* Category Badge */}
            {event.category && (
              <div className="inline-flex items-center px-3 py-1 bg-orange-500/20 border border-orange-400/30 rounded-full mb-4">
                <span className="text-orange-300 text-xs font-semibold">{event.category}</span>
              </div>
            )}
            
            {/* Event Title */}
            <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-orange-200 transition-colors leading-tight font-kelly-heading">
              {event.title}
            </h3>
            
            {/* Event Description */}
            {event.description && (
              <p className="text-white/80 text-sm leading-relaxed mb-4 font-kelly-default">
                {event.description}
              </p>
            )}
          </div>
          
          {/* Card Content */}
          <div className="relative px-6 pb-4">
            {/* Event Details */}
            <div className="space-y-3 mb-6">
              {/* Date */}
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-orange-500/20 rounded-xl flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-orange-400" />
                </div>
                <div>
                  <p className="text-white/60 text-xs font-kelly-default">Date</p>
                  <p className="text-white font-semibold text-sm font-kelly-default">{event.date}</p>
                </div>
              </div>
              
              {/* Location */}
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-pink-500/20 rounded-xl flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-pink-400" />
                </div>
                <div>
                  <p className="text-white/60 text-xs font-kelly-default">Location</p>
                  <p className="text-white font-semibold text-sm font-kelly-default">{event.location}</p>
                </div>
              </div>
              
              {/* Attendees */}
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-yellow-500/20 rounded-xl flex items-center justify-center">
                  <Users className="w-5 h-5 text-yellow-400" />
                </div>
                <div>
                  <p className="text-white/60 text-xs font-kelly-default">Attendees</p>
                  <p className="text-white font-semibold text-sm font-kelly-default">{event.attendees} people</p>
                </div>
              </div>
            </div>
            
            {/* Price and Status */}
            <div className="flex items-center justify-between mb-6">
              {event.price && (
                <div className="text-right">
                  <p className="text-white/60 text-xs font-kelly-default">Starting from</p>
                  <p className="text-white font-bold text-lg font-kelly-heading">{event.price}</p>
                </div>
              )}
              
              {event.status && (
                <div className="px-3 py-1 bg-green-500/20 border border-green-400/30 rounded-full">
                  <span className="text-green-300 text-xs font-semibold font-kelly-default">{event.status}</span>
                </div>
              )}
            </div>
            
            {/* CTA Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full flex items-center justify-center space-x-2 px-6 py-4 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-xl hover:from-orange-600 hover:to-pink-600 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl group font-kelly-nav"
            >
              <span>Learn More</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </div>
          
          {/* Hover Effect Border */}
          <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-orange-400/30 transition-colors duration-500 pointer-events-none" />
          
          {/* Tilt Effect Shadow */}
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        </div>
        
        {/* Tilted Shadow Effect */}
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-orange-500/10 via-pink-500/10 to-yellow-500/10 transform rotate-x-5 rotate-y-5 translate-z-10 opacity-0 group-hover:opacity-50 transition-opacity duration-300 pointer-events-none" />
      </div>
    </motion.div>
    </Link>
  );
}



