'use client';

import { motion } from 'framer-motion';
import { Star, MapPin, Music, User } from 'lucide-react';
import Link from 'next/link';

interface ProfileCardProps {
  artist: {
    id: number;
    name: string;
    specialty: string;
    location: string;
    rating: number;
    image: string;
    price: string;
    bio?: string;
    experience?: string;
    languages?: string[];
    verified?: boolean;
  };
  className?: string;
}

export default function ProfileCard({ artist, className = '' }: ProfileCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className={className}
    >
            <Link href={`/artists/${artist.id}`}>
              <div className="group relative overflow-hidden rounded-3xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl cursor-pointer h-[500px] w-full max-w-sm mx-auto">
          {/* Background Gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-pink-500/10 to-yellow-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          
          {/* Content */}
          <div className="relative z-10 p-6 text-center h-full flex flex-col justify-center">
            {/* Profile Image */}
            <div className="relative mx-auto mb-4 w-20 h-20">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center shadow-lg mx-auto">
                <User className="w-10 h-10 text-white" />
              </div>
              {artist.verified && (
                <div className="absolute -top-1 -right-1 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">✓</span>
                </div>
              )}
            </div>

                  {/* Artist Info */}
                  <h3 className="text-xl font-bold text-white mb-2 font-kelly-heading">{artist.name}</h3>
                  <p className="text-orange-300 font-semibold text-sm mb-3 font-kelly-default">{artist.specialty}</p>
            
            {/* Rating */}
            <div className="flex items-center justify-center space-x-1 mb-3">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              <span className="text-white text-sm font-medium">{artist.rating}</span>
            </div>

            {/* Location */}
            <div className="flex items-center justify-center space-x-2 text-white/80 mb-4">
              <MapPin className="w-4 h-4 text-orange-400" />
              <span className="text-sm">{artist.location}</span>
            </div>

            {/* Bio */}
            {artist.bio && (
              <p className="text-white/90 text-sm leading-relaxed mb-4 font-kelly-default">{artist.bio}</p>
            )}

            {/* Experience */}
            {artist.experience && (
              <div className="flex items-center justify-center space-x-2 mb-3">
                <Music className="w-4 h-4 text-orange-400" />
                <span className="text-white/80 text-sm font-kelly-default">{artist.experience}</span>
              </div>
            )}

            {/* Languages */}
            {artist.languages && artist.languages.length > 0 && (
              <div className="mb-4">
                <div className="flex flex-wrap justify-center gap-1">
                  {artist.languages.map((lang, index) => (
                    <span key={index} className="px-2 py-1 bg-orange-500/20 text-orange-300 text-xs rounded-full font-kelly-default">
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Price and Button */}
            <div className="space-y-3">
              {artist.price && (
                <div className="text-center">
                  <p className="text-white/60 text-xs font-kelly-default">Starting from</p>
                  <p className="text-white font-bold text-lg font-kelly-heading">{artist.price}</p>
                </div>
              )}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full px-6 py-3 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-xl hover:from-orange-600 hover:to-pink-600 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl font-kelly-nav"
              >
                View Profile
              </motion.button>
            </div>
          </div>
        </div>
            </Link>
    </motion.div>
  );
}