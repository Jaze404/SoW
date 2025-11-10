'use client';

import { ArrowRight, Calendar, Music, Play, Users, MapPin, User } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import ProfileCard from '@/components/ProfileCard';
import TiltedCard from '@/components/TiltedCard';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Home() {
  const { t } = useLanguage();
  const featuredArtists = [
    {
      id: 1,
      name: "Priya Naik",
      specialty: "Classical Vocalist",
      image: "/api/placeholder/300/300",
      bio: "Renowned Konkani classical vocalist with over 15 years of experience",
      experience: "15+ years",
      languages: ["Konkani", "Hindi", "English"],
      verified: true,
      rating: 4.9,
      reviews: 127,
      location: "Mumbai",
      price: "₹5,000",
    },
    {
      id: 2,
      name: "Rajesh Pai",
      specialty: "Folk Musician",
      image: "/api/placeholder/300/300",
      bio: "Traditional Konkani folk music specialist and instrument player",
      experience: "12+ years",
      languages: ["Konkani", "Tulu"],
      verified: true,
      rating: 4.8,
      reviews: 89,
      location: "Mangalore",
      price: "₹4,500",
    },
    {
      id: 3,
      name: "Sunita Kerkar",
      specialty: "Dance Performer",
      image: "/api/placeholder/300/300",
      bio: "Expert in traditional Konkani dance forms and cultural performances",
      experience: "10+ years",
      languages: ["Konkani", "Hindi"],
      verified: true,
      rating: 4.9,
      reviews: 156,
      location: "Goa",
      price: "₹6,000",
    },
  ];

  const upcomingEvents = [
    {
      id: 1,
      title: "Konkani Cultural Festival",
      date: "March 15, 2024",
      location: "Mumbai",
      attendees: 500,
      image: "/api/placeholder/400/250",
      description: "A grand celebration of Konkani culture featuring traditional music, dance, and cuisine from across the Konkan coast.",
      category: "Festival",
      price: "₹1,500",
      status: "Popular",
    },
    {
      id: 2,
      title: "Traditional Music Concert",
      date: "March 22, 2024",
      location: "Goa",
      attendees: 300,
      image: "/api/placeholder/400/250",
      description: "Experience the soulful melodies of traditional Konkani music performed by renowned artists in a beautiful outdoor setting.",
      category: "Concert",
      price: "₹800",
      status: "Limited",
    },
    {
      id: 3,
      title: "Dance Workshop Series",
      date: "March 28, 2024",
      location: "Bangalore",
      attendees: 150,
      image: "/api/placeholder/400/250",
      description: "Learn traditional Konkani dance forms from expert instructors in this immersive 3-day workshop series.",
      category: "Workshop",
      price: "₹1,200",
      status: "Early Bird",
    },
  ];

  const stats = [
    { number: "500+", label: "Talented Artists", icon: Users },
    { number: "200+", label: "Events Hosted", icon: Calendar },
    { number: "10K+", label: "Community Members", icon: Users },
    { number: "50+", label: "Cities Covered", icon: MapPin },
  ];

  return (
    <div className="min-h-screen">
      {/* Combined Hero and Artists Parallax Section */}
      <section className="parallax-hero-full">
        <div className="parallax-content-full">
          <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
            {/* Hero Content */}
            <div className="text-center py-20 sm:py-24 lg:py-32">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="mb-6 sm:mb-8"
              >
                <div className="inline-flex items-center px-4 sm:px-6 py-2 sm:py-3 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white text-xs sm:text-sm font-medium mb-6 sm:mb-8">
                  <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white rounded-full mr-2 sm:mr-3 animate-pulse"></span>
                  <span className="hidden sm:inline">Join 10,000+ artists and event organizers</span>
                  <span className="sm:hidden">Join 10,000+ artists</span>
                </div>
              </motion.div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-bold text-white mb-6 sm:mb-8 leading-tight font-kelly-heading">
                <span className="block bg-gradient-to-r from-white to-yellow-200 bg-clip-text text-transparent">
                  {t.hero.title}
                </span>
              </h1>

              <p className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl text-white/90 mb-8 sm:mb-10 lg:mb-12 max-w-3xl sm:max-w-4xl mx-auto leading-relaxed font-kelly-default px-2">
                {t.hero.subtitle}
              </p>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center px-2"
              >
                <Link href="/artists">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="group px-6 sm:px-8 py-3 sm:py-4 bg-white text-orange-600 rounded-xl hover:bg-orange-50 transition-all duration-200 font-semibold text-base sm:text-lg flex items-center space-x-2 sm:space-x-3 shadow-lg cursor-pointer w-full sm:w-auto"
                  >
                    <span>{t.hero.cta.explore}</span>
                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform duration-200" />
                  </motion.button>
                </Link>
              <Link href="/events">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group px-6 sm:px-8 py-3 sm:py-4 bg-white/20 backdrop-blur-sm border border-white/30 text-white rounded-xl hover:bg-white/30 transition-all duration-200 font-semibold text-base sm:text-lg flex items-center space-x-2 sm:space-x-3 cursor-pointer w-full sm:w-auto"
                >
                  <Play className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span>{t.hero.cta.watch}</span>
                </motion.button>
              </Link>
              <Link href="/pricing">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group px-6 sm:px-8 py-3 sm:py-4 bg-konkani-gold-500 text-white rounded-xl hover:bg-konkani-gold-600 transition-all duration-200 font-semibold text-base sm:text-lg flex items-center space-x-2 sm:space-x-3 shadow-lg cursor-pointer w-full sm:w-auto"
                >
                  <span>View Pricing</span>
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform duration-200" />
                </motion.button>
              </Link>
              </motion.div>
            </div>

            {/* Stats Section */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 max-w-6xl mx-auto mb-20 sm:mb-24 lg:mb-32"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1 + index * 0.1 }}
                  className="text-center p-4 sm:p-6 bg-white/20 backdrop-blur-sm border border-white/30 rounded-2xl hover:bg-white/30 transition-all duration-300"
                >
                  <div className="flex justify-center mb-4">
                    <stat.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2">
                    {stat.number}
                  </div>
                  <div className="text-white/80 font-medium text-sm sm:text-base">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Featured Artists Section - Seamlessly integrated */}
            <div className="text-center mb-16">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white text-sm font-medium mb-8">
                <Music className="w-4 h-4 mr-2" />
                {t.sections.featuredArtists}
              </div>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
                {t.stats.artists}
              </h2>
              <p className="text-xl text-white/90 max-w-3xl mx-auto">
                {t.sections.joinCommunity}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {featuredArtists.map((artist, index) => (
                <motion.div
                  key={artist.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <ProfileCard artist={artist} />
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mt-16"
            >
              <Link href="/artists">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center space-x-3 text-white hover:text-orange-200 font-semibold text-lg transition-colors duration-300 px-8 py-4 bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl hover:shadow-lg cursor-pointer"
                >
                  <span>{t.buttons.viewAllArtists}</span>
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Upcoming Events Section */}
        <div className="parallax-content-full">
          <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-20 sm:py-24 lg:py-32">
            <div className="text-center mb-16">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white text-sm font-medium mb-8">
                <Calendar className="w-4 h-4 mr-2" />
                {t.sections.upcomingEvents}
              </div>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
                {t.sections.culturalEvents}
              </h2>
              <p className="text-xl text-white/90 max-w-3xl mx-auto hero-text">
                {t.sections.joinCommunity}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {upcomingEvents.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <TiltedCard event={event} />
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mt-16"
            >
              <Link href="/events">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center space-x-3 text-white hover:text-orange-200 font-semibold text-lg transition-colors duration-300 px-8 py-4 bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl hover:shadow-lg"
                >
                  <span>{t.buttons.viewAllEvents}</span>
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="parallax-content-full">
          <div className="max-w-6xl mx-auto px-3 sm:px-4 lg:px-8 py-20 sm:py-24 lg:py-32">
            <div className="text-center">
              <div className="inline-flex items-center px-6 py-3 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white text-sm font-medium mb-8">
                <span className="w-2 h-2 bg-white rounded-full mr-3 animate-pulse"></span>
                Join 10,000+ community members
              </div>

              <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight">
                {t.sections.readyToStart}
              </h2>
              
              <p className="text-xl sm:text-2xl text-white/90 mb-12 max-w-4xl mx-auto leading-relaxed hero-text">
                {t.sections.joinCommunity}
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 justify-center items-center px-2 max-w-5xl mx-auto">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full"
                >
                  <Link
                    href="/submit-event"
                    className="group px-6 sm:px-8 lg:px-10 py-3 sm:py-4 lg:py-5 bg-white text-orange-600 rounded-2xl hover:bg-orange-50 transition-all duration-300 font-bold text-base sm:text-lg flex items-center justify-center space-x-2 sm:space-x-3 shadow-lg w-full"
                  >
                    <Calendar className="w-5 h-5 sm:w-6 sm:h-6 group-hover:scale-110 transition-transform" />
                    <span>Post Your Event</span>
                  </Link>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full"
                >
                  <Link
                    href="/artists"
                    className="group px-6 sm:px-8 lg:px-10 py-3 sm:py-4 lg:py-5 bg-white/20 backdrop-blur-sm border-2 border-white/30 text-white rounded-2xl hover:bg-white/30 transition-all duration-300 font-bold text-base sm:text-lg flex items-center justify-center space-x-2 sm:space-x-3 w-full"
                  >
                    <Music className="w-5 h-5 sm:w-6 sm:h-6 group-hover:scale-110 transition-transform" />
                    <span>Join Artist Directory</span>
                  </Link>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full"
                >
                  <Link
                    href="/join-us"
                    className="group px-6 sm:px-8 lg:px-10 py-3 sm:py-4 lg:py-5 bg-konkani-gold-500 text-white rounded-2xl hover:bg-konkani-gold-600 transition-all duration-300 font-bold text-base sm:text-lg flex items-center justify-center space-x-2 sm:space-x-3 shadow-lg w-full"
                  >
                    <Users className="w-5 h-5 sm:w-6 sm:h-6 group-hover:scale-110 transition-transform" />
                    <span>Submit a Profile</span>
                  </Link>
                </motion.div>
              </div>

              {/* Trust indicators */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
                className="mt-16 flex flex-wrap justify-center items-center gap-8 text-white/70 text-sm"
              >
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>Free to join</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>Secure platform</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>24/7 support</span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}