"use client";

import { useState, useEffect } from "react";
import { ArrowRight, MapPin, Star, Users } from "lucide-react";
import Link from "next/link";

interface Artist {
  id: string;
  name: string;
  title: string;
  category: string;
  location: string;
  rating: number;
  reviewCount: number;
  priceRange: string;
  experience: string;
  languages: string[];
  specialties: string[];
  profileImage: string;
  coverImage: string;
  bio: string;
  portfolio: {
    type: "video" | "image";
    url: string;
    title: string;
  }[];
  contact: {
    phone: string;
    email: string;
    website?: string;
  };
  socialMedia: {
    platform: string;
    url: string;
  }[];
  verified: boolean;
  featured: boolean;
}

const sortOptions = [
  { id: "rating", name: "Highest Rated" },
  { id: "price-low", name: "Price: Low to High" },
  { id: "price-high", name: "Price: High to Low" },
  { id: "experience", name: "Most Experienced" },
  { id: "reviews", name: "Most Reviews" },
];

export default function ArtistsPage() {
  const [artists, setArtists] = useState<Artist[]>([]);
  const [filteredArtists, setFilteredArtists] = useState<Artist[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedLocation, setSelectedLocation] = useState("all");
  const [sortBy, setSortBy] = useState("rating");

  useEffect(() => {
    const mockArtists: Artist[] = [
      {
        id: "1",
        name: "Priya Naik",
        title: "Classical Vocalist & Konkani Folk Singer",
        category: "Vocalist",
        location: "Mumbai, Maharashtra",
        rating: 4.8,
        reviewCount: 127,
        priceRange: "₹15,000 - ₹25,000",
        experience: "15+ years",
        languages: ["Konkani", "Hindi", "Marathi", "English"],
        specialties: ["Classical Vocal", "Konkani Folk", "Devotional Songs", "Wedding Performances"],
        profileImage: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face",
        coverImage: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1200&h=600&fit=crop",
        bio: "Priya Naik is a renowned Konkani classical vocalist with over 15 years of experience in traditional Konkani music.",
        portfolio: [
          {
            type: "video",
            url: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=600&fit=crop",
            title: "Konkani Classical Performance",
          },
          {
            type: "image",
            url: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&h=600&fit=crop",
            title: "Wedding Performance",
          },
        ],
        contact: {
          phone: "+91 98765 43210",
          email: "priya.naik@example.com",
          website: "www.priyanaik.com",
        },
        socialMedia: [
          { platform: "YouTube", url: "https://youtube.com/priyanaik" },
          { platform: "Instagram", url: "https://instagram.com/priyanaik" },
        ],
        verified: true,
        featured: true,
      },
      {
        id: "2",
        name: "Rajesh Korgaonkar",
        title: "Tabla Master & Percussionist",
        category: "Instrumentalist",
        location: "Goa",
        rating: 4.9,
        reviewCount: 89,
        priceRange: "₹12,000 - ₹20,000",
        experience: "12+ years",
        languages: ["Konkani", "Hindi", "English"],
        specialties: ["Tabla", "Dholak", "Percussion", "Fusion Music"],
        profileImage: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=300&h=300&fit=crop&crop=face",
        coverImage: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1200&h=600&fit=crop",
        bio: "Expert tabla player specializing in Konkani folk rhythms and classical percussion.",
        portfolio: [
          {
            type: "video",
            url: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&h=600&fit=crop",
            title: "Tabla Solo Performance",
          },
          {
            type: "image",
            url: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=600&fit=crop",
            title: "Fusion Music Session",
          },
        ],
        contact: {
          phone: "+91 98765 43211",
          email: "rajesh.korgaonkar@example.com",
        },
        socialMedia: [{ platform: "YouTube", url: "https://youtube.com/rajeshkorgaonkar" }],
        verified: true,
        featured: false,
      },
      {
        id: "3",
        name: "Sunita Pai",
        title: "Folk Dancer & Choreographer",
        category: "Dancer",
        location: "Mangalore, Karnataka",
        rating: 4.7,
        reviewCount: 156,
        priceRange: "₹8,000 - ₹15,000",
        experience: "10+ years",
        languages: ["Konkani", "Kannada", "Hindi", "English"],
        specialties: ["Folk Dance", "Choreography", "Group Performances", "Cultural Events"],
        profileImage: "https://images.unsplash.com/photo-1521119989659-a83eee488004?w=300&h=300&fit=crop&crop=face",
        coverImage: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1200&h=600&fit=crop",
        bio: "Traditional Konkani folk dance performer and choreographer with expertise in regional dance forms.",
        portfolio: [
          {
            type: "video",
            url: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=800&h=600&fit=crop",
            title: "Folk Dance Performance",
          },
          {
            type: "image",
            url: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&h=600&fit=crop",
            title: "Group Dance",
          },
        ],
        contact: {
          phone: "+91 98765 43212",
          email: "sunita.pai@example.com",
        },
        socialMedia: [{ platform: "Instagram", url: "https://instagram.com/sunitapai" }],
        verified: true,
        featured: true,
      },
      {
        id: "4",
        name: "DJ Konkani Beats",
        title: "DJ & Music Producer",
        category: "DJ",
        location: "Dubai, UAE",
        rating: 4.6,
        reviewCount: 203,
        priceRange: "₹20,000 - ₹35,000",
        experience: "8+ years",
        languages: ["Konkani", "Hindi", "English", "Arabic"],
        specialties: ["DJ Sets", "Music Production", "Wedding Events", "Club Performances"],
        profileImage: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&h=300&fit=crop&crop=face",
        coverImage: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1200&h=600&fit=crop",
        bio: "International DJ specializing in Konkani and Bollywood music with modern electronic beats.",
        portfolio: [
          {
            type: "video",
            url: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&h=600&fit=crop",
            title: "DJ Set Performance",
          },
          {
            type: "image",
            url: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&h=600&fit=crop",
            title: "Wedding Event",
          },
        ],
        contact: {
          phone: "+971 50 123 4567",
          email: "dj.konkanibeats@example.com",
          website: "www.djkonkanibeats.com",
        },
        socialMedia: [
          { platform: "YouTube", url: "https://youtube.com/djkonkanibeats" },
          { platform: "Instagram", url: "https://instagram.com/djkonkanibeats" },
        ],
        verified: true,
        featured: false,
      },
      {
        id: "5",
        name: "Konkani Drama Troupe",
        title: "Theater Group & Drama Company",
        category: "Theater",
        location: "Mumbai, Maharashtra",
        rating: 4.5,
        reviewCount: 78,
        priceRange: "₹25,000 - ₹50,000",
        experience: "20+ years",
        languages: ["Konkani", "Hindi", "Marathi", "English"],
        specialties: ["Drama", "Theater", "Cultural Shows", "Educational Performances"],
        profileImage: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=300&h=300&fit=crop&crop=face",
        coverImage: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1200&h=600&fit=crop",
        bio: "Established theater group specializing in Konkani drama and cultural performances.",
        portfolio: [
          {
            type: "video",
            url: "https://images.unsplash.com/photo-1503095396549-807759245b35?w=800&h=600&fit=crop",
            title: "Drama Performance",
          },
          {
            type: "image",
            url: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&h=600&fit=crop",
            title: "Theater Show",
          },
        ],
        contact: {
          phone: "+91 98765 43213",
          email: "konkanidrama@example.com",
        },
        socialMedia: [{ platform: "Facebook", url: "https://facebook.com/konkanidrama" }],
        verified: true,
        featured: true,
      },
    ];

    setArtists(mockArtists);
    setFilteredArtists(mockArtists);
  }, []);

  const categoryOptions = ["all", ...Array.from(new Set(artists.map((artist) => artist.category)))];
  const locationOptions = ["all", ...Array.from(new Set(artists.map((artist) => artist.location)))];

  useEffect(() => {
    const filtered = artists.filter((artist) => {
      const matchesSearch =
        artist.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        artist.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        artist.specialties.some((s) => s.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchesCategory = selectedCategory === "all" || artist.category === selectedCategory;
      const matchesLocation = selectedLocation === "all" || artist.location === selectedLocation;

      return matchesSearch && matchesCategory && matchesLocation;
    });

    filtered.sort((a, b) => {
      switch (sortBy) {
        case "rating":
          return b.rating - a.rating;
        case "price-low":
          return (
            parseInt(a.priceRange.split(" - ")[0].replace("₹", "").replace(/,/g, ""), 10) -
            parseInt(b.priceRange.split(" - ")[0].replace("₹", "").replace(/,/g, ""), 10)
          );
        case "price-high":
          return (
            parseInt(b.priceRange.split(" - ")[0].replace("₹", "").replace(/,/g, ""), 10) -
            parseInt(a.priceRange.split(" - ")[0].replace("₹", "").replace(/,/g, ""), 10)
          );
        case "experience":
          return parseInt(b.experience, 10) - parseInt(a.experience, 10);
        case "reviews":
          return b.reviewCount - a.reviewCount;
        default:
          return 0;
      }
    });

    setFilteredArtists(filtered);
  }, [artists, searchTerm, selectedCategory, selectedLocation, sortBy]);

  const stats = [
    { label: "Artists", value: filteredArtists.length },
    { label: "Locations", value: new Set(artists.map((artist) => artist.location)).size },
    { label: "Categories", value: new Set(artists.map((artist) => artist.category)).size },
    { label: "Featured", value: artists.filter((artist) => artist.featured).length },
  ];

  return (
    <div className="bg-[#050505] text-white min-h-screen">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-white/50 mb-6">Artist roster</p>
            <h1 className="text-4xl md:text-6xl font-light leading-tight">
              Meet the artists driving the Konkani scene forward.
            </h1>
            <div className="mt-12 space-y-6">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-white/50 mb-3">Search roster</p>
                <div className="bg-white/5 border border-white/10 rounded-3xl p-6 shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
                  <div className="flex items-center gap-4">
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder="Try a genre, instrument, or city"
                      className="flex-1 bg-transparent text-3xl md:text-4xl font-light placeholder-white/40 border-none outline-none"
                    />
                    <span className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center">
                      <ArrowRight className="w-5 h-5" />
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-white/60">Live filtering updates automatically.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-white/50 mb-2">Location</p>
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full bg-transparent text-lg font-medium text-white border border-white/15 rounded-xl px-3 py-2 focus:outline-none focus:border-white"
                >
                  {locationOptions.map((option) => (
                    <option key={option} value={option} className="text-gray-900">
                      {option === "all" ? "All locations" : option}
                    </option>
                  ))}
                </select>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-white/50 mb-2">Category</p>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full bg-transparent text-lg font-medium text-white border border-white/15 rounded-xl px-3 py-2 focus:outline-none focus:border-white"
                >
                  {categoryOptions.map((option) => (
                    <option key={option} value={option} className="text-gray-900">
                      {option === "all" ? "All categories" : option}
                    </option>
                  ))}
                </select>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-white/50 mb-2">Sort</p>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full bg-transparent text-lg font-medium text-white border border-white/15 rounded-xl px-3 py-2 focus:outline-none focus:border-white"
                >
                  {sortOptions.map((option) => (
                    <option key={option.id} value={option.id} className="text-gray-900">
                      {option.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {stats.map((stat) => (
                <div key={stat.label} className="border border-white/10 rounded-2xl p-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-white/50">{stat.label}</p>
                  <p className="text-3xl font-light mt-3">{stat.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 bg-white text-gray-900 rounded-t-[32px] -mt-10 shadow-[0_-40px_120px_rgba(0,0,0,0.55)]">
        <div className="max-w-6xl mx-auto px-4 py-16 space-y-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-gray-400">Results</p>
              <h2 className="text-3xl font-semibold mt-2">{filteredArtists.length} artists ready to book</h2>
            </div>
            <p className="text-sm text-gray-500">
              Featured and verified artists surface to the top automatically.
            </p>
          </div>

          {filteredArtists.length === 0 ? (
            <div className="text-center py-20 border border-dashed border-gray-300 rounded-3xl">
              <div className="w-16 h-16 rounded-full bg-gray-100 mx-auto mb-6 flex items-center justify-center">
                <Users className="w-6 h-6 text-gray-500" />
              </div>
              <h3 className="text-2xl font-semibold mb-3">No artists match that filter set</h3>
              <p className="text-gray-600 mb-6">Reset the filters or try a different keyword.</p>
              <button
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("all");
                  setSelectedLocation("all");
                }}
                className="px-6 py-3 border border-gray-900 rounded-full text-gray-900 hover:bg-gray-50"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredArtists.map((artist) => (
                <div
                  key={artist.id}
                  className="bg-white border border-gray-200 rounded-[28px] px-6 py-6 md:px-8 md:py-8 flex flex-col gap-6 md:flex-row md:items-center hover:shadow-xl transition-shadow"
                >
                  <div className="flex flex-1 items-start gap-5">
                    <div className="relative">
                      <img
                        src={artist.profileImage}
                        alt={artist.name}
                        className="w-20 h-20 rounded-2xl object-cover"
                      />
                      {artist.featured && (
                        <span className="absolute -top-2 -right-2 px-2 py-1 text-xs font-semibold bg-black text-white rounded-full">
                          Featured
                        </span>
                      )}
                    </div>
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-2xl font-semibold text-gray-900">{artist.name}</h3>
                        {artist.verified && (
                          <span className="px-2 py-1 text-xs font-semibold bg-emerald-100 text-emerald-700 rounded-full">
                            Verified
                          </span>
                        )}
                      </div>
                      <p className="text-gray-600">{artist.title}</p>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                        <span className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-gray-400" />
                          {artist.location}
                        </span>
                        <span className="flex items-center gap-2">
                          <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                          {artist.rating} • {artist.reviewCount} reviews
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {artist.specialties.slice(0, 4).map((specialty) => (
                          <span
                            key={`${artist.id}-${specialty}`}
                            className="px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-xs font-medium"
                          >
                            {specialty}
                          </span>
                        ))}
                        {artist.specialties.length > 4 && (
                          <span className="px-3 py-1 rounded-full bg-gray-50 text-gray-500 text-xs">
                            +{artist.specialties.length - 4} more
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="w-full md:w-auto flex flex-col gap-4">
                    <div className="text-right">
                      <p className="text-3xl font-semibold text-gray-900">{artist.priceRange}</p>
                      <p className="text-sm text-gray-500">Per performance · {artist.experience}</p>
                    </div>
                    <div className="flex flex-col md:flex-row gap-3">
                      <Link
                        href={`/artist/${artist.id}`}
                        className="flex-1 text-center rounded-full bg-gray-900 text-white py-3 font-semibold hover:bg-gray-800"
                      >
                        View profile
                      </Link>
                      <Link
                        href={`/artist/${artist.id}?tab=contact`}
                        className="flex-1 text-center rounded-full border border-gray-900 py-3 font-semibold hover:bg-gray-50"
                      >
                        Contact
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="bg-[#050505] py-20">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-light">
            Are you building the next great Konkani performance?
          </h2>
          <p className="text-white/70 text-lg">
            Join the roster, keep your profile updated, and let organizers discover you instantly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/register"
              className="px-6 py-3 rounded-full bg-white text-gray-900 font-semibold hover:bg-gray-100"
            >
              Join as artist
            </Link>
            <Link
              href="/pricing"
              className="px-6 py-3 rounded-full border border-white text-white font-semibold hover:bg-white/5"
            >
              View pricing
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}