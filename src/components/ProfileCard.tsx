'use client';

import { motion } from 'framer-motion';
import { Star, MapPin, Music, User, CheckCircle2 } from 'lucide-react';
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
        <div className="group relative overflow-hidden rounded-2xl bg-[#2a2a2a] border border-white/5 hover:border-white/10 hover:shadow-2xl transition-all duration-300 cursor-pointer h-full">
          {/* Content */}
          <div className="relative z-10 p-6 flex flex-col h-full">
            {/* Avatar */}
            <div className="relative mx-auto mb-5 w-20 h-20">
              <div className="w-20 h-20 rounded-xl bg-gradient-to-b from-pink-500 to-orange-500 flex items-center justify-center shadow-lg">
                <User className="w-10 h-10 text-white" />
              </div>
              {artist.verified && (
                <div className="absolute -top-1 -right-1 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center border-2 border-[#2a2a2a]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                </div>
              )}
            </div>

            {/* Artist Name */}
            <h3 className="text-xl font-bold text-white mb-2 text-center">{artist.name}</h3>
            
            {/* Specialty */}
            <p className="text-orange-500 font-semibold text-sm mb-4 text-center">{artist.specialty}</p>
            
            {/* Rating */}
            <div className="flex items-center justify-center space-x-1.5 mb-3">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              <span className="text-white text-sm font-medium">{artist.rating}</span>
            </div>

            {/* Location */}
            <div className="flex items-center justify-center space-x-2 text-white mb-4">
              <MapPin className="w-4 h-4 text-white" />
              <span className="text-sm">{artist.location}</span>
            </div>

            {/* Bio */}
            {artist.bio && (
              <p className="text-gray-400 text-sm leading-relaxed mb-4 text-center min-h-[3rem]">{artist.bio}</p>
            )}

            {/* Experience */}
            {artist.experience && (
              <div className="flex items-center justify-center space-x-2 mb-4">
                <Music className="w-4 h-4 text-white" />
                <span className="text-white text-sm">{artist.experience}</span>
              </div>
            )}

            {/* Languages */}
            {artist.languages && artist.languages.length > 0 && (
              <div className="mb-5">
                <div className="flex flex-wrap justify-center gap-2">
                  {artist.languages.map((lang, index) => (
                    <span key={index} className="px-2.5 py-1 bg-amber-100 text-amber-900 text-xs rounded-md font-medium">
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Price and Button */}
            <div className="space-y-4 mt-auto">
              {artist.price && (
                <div className="text-center">
                  <p className="text-gray-400 text-xs mb-1">Starting from</p>
                  <p className="text-white font-bold text-xl">{artist.price}</p>
                </div>
              )}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full px-6 py-3 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-xl hover:from-orange-600 hover:to-pink-600 transition-all duration-300 font-semibold shadow-lg"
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