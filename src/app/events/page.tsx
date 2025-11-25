"use client";

import { useState, useEffect } from "react";
import { ArrowRight, Calendar, Clock, MapPin, Users } from "lucide-react";
import Link from "next/link";
import ReportButton from "@/components/ReportButton";

interface Event {
  id: number;
  title: string;
  description: string;
  date: string;
  location: string;
  address: string;
  maxAttendees: number;
  currentAttendees: number;
  price: number;
  category: string;
  status: string;
  featuredArtists: number[];
  tags: string[];
  images: string[];
  requirements: string[];
  isVerified: boolean;
}

const categoryClasses: Record<string, string> = {
  festival: "bg-orange-100 text-orange-700",
  concert: "bg-emerald-100 text-emerald-700",
  workshop: "bg-indigo-100 text-indigo-700",
  spiritual: "bg-purple-100 text-purple-700",
  family: "bg-pink-100 text-pink-700",
};

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({ category: "all", location: "all", status: "all" });

  useEffect(() => {
    const mockEvents: Event[] = [
      {
        id: 1,
        title: "Konkani Cultural Festival 2024",
        description:
          "A grand celebration of Konkani culture featuring traditional music, dance, and cuisine. Join us for an unforgettable evening of cultural performances and community bonding.",
        date: "2024-03-15T18:00:00Z",
        location: "Mumbai, Maharashtra",
        address: "Bandra Kurla Complex, Mumbai",
        maxAttendees: 500,
        currentAttendees: 350,
        price: 0,
        category: "festival",
        status: "upcoming",
        featuredArtists: [1, 2, 3],
        tags: ["cultural", "music", "dance", "community"],
        images: [
          "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&h=400&fit=crop",
          "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=400&fit=crop",
        ],
        requirements: ["Traditional attire encouraged", "All ages welcome"],
        isVerified: true,
      },
      {
        id: 2,
        title: "Traditional Music Concert",
        description:
          "An intimate evening of traditional Konkani music featuring renowned artists from Goa and Karnataka. Experience the soulful melodies of our cultural heritage.",
        date: "2024-03-22T19:30:00Z",
        location: "Goa, India",
        address: "Kala Academy, Panaji",
        maxAttendees: 200,
        currentAttendees: 120,
        price: 500,
        category: "concert",
        status: "upcoming",
        featuredArtists: [1, 2],
        tags: ["music", "traditional", "concert"],
        images: ["https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=400&fit=crop"],
        requirements: ["Advance booking required"],
        isVerified: true,
      },
      {
        id: 3,
        title: "Dance Workshop Series",
        description:
          "Learn traditional Konkani dance forms from expert instructors. Perfect for beginners and intermediate dancers. Includes costume and music.",
        date: "2024-03-28T10:00:00Z",
        location: "Bangalore, Karnataka",
        address: "Cultural Center, Koramangala",
        maxAttendees: 150,
        currentAttendees: 85,
        price: 1200,
        category: "workshop",
        status: "upcoming",
        featuredArtists: [3],
        tags: ["dance", "workshop", "learning"],
        images: ["https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=800&h=400&fit=crop"],
        requirements: ["Comfortable clothing", "Water bottle"],
        isVerified: true,
      },
      {
        id: 4,
        title: "Devotional Music Evening",
        description:
          "A spiritual evening of Konkani devotional songs and bhajans. Join us for prayers, music, and community fellowship.",
        date: "2024-04-05T18:30:00Z",
        location: "Mangalore, Karnataka",
        address: "Shri Venkataramana Temple, Car Street",
        maxAttendees: 300,
        currentAttendees: 180,
        price: 0,
        category: "spiritual",
        status: "upcoming",
        featuredArtists: [1, 5],
        tags: ["devotional", "spiritual", "community"],
        images: ["https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&h=400&fit=crop"],
        requirements: ["Traditional attire", "All ages welcome"],
        isVerified: true,
      },
      {
        id: 5,
        title: "Fusion Music Night",
        description:
          "Experience the perfect blend of traditional Konkani music with contemporary sounds. Featuring talented musicians and innovative arrangements.",
        date: "2024-04-12T20:00:00Z",
        location: "Pune, Maharashtra",
        address: "Bal Gandharva Rangmandir",
        maxAttendees: 400,
        currentAttendees: 250,
        price: 800,
        category: "concert",
        status: "upcoming",
        featuredArtists: [4, 6],
        tags: ["fusion", "contemporary", "music"],
        images: ["https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&h=400&fit=crop"],
        requirements: ["Advance booking required"],
        isVerified: true,
      },
      {
        id: 6,
        title: "Children's Cultural Program",
        description:
          "A fun-filled day of Konkani cultural activities for children. Includes storytelling, music, dance, and traditional games.",
        date: "2024-04-20T10:00:00Z",
        location: "Goa, India",
        address: "Children's Cultural Center, Panaji",
        maxAttendees: 100,
        currentAttendees: 45,
        price: 300,
        category: "family",
        status: "upcoming",
        featuredArtists: [3],
        tags: ["children", "family", "educational"],
        images: ["https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=800&h=400&fit=crop"],
        requirements: ["Children 5-12 years", "Parental supervision required"],
        isVerified: true,
      },
    ];

    setTimeout(() => {
      setEvents(mockEvents);
      setLoading(false);
    }, 500);
  }, []);

  const categoryOptions = ["all", ...Array.from(new Set(events.map((event) => event.category)))];
  const locationOptions = ["all", ...Array.from(new Set(events.map((event) => event.location)))];
  const statusOptions = ["all", ...Array.from(new Set(events.map((event) => event.status)))];

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesCategory = filters.category === "all" || event.category === filters.category;
    const matchesLocation = filters.location === "all" || event.location === filters.location;
    const matchesStatus = filters.status === "all" || event.status === filters.status;

    return matchesSearch && matchesCategory && matchesLocation && matchesStatus;
  });

  const stats = [
    { label: "Events live", value: filteredEvents.length },
    { label: "Cities", value: new Set(events.map((event) => event.location)).size },
    { label: "Categories", value: new Set(events.map((event) => event.category)).size },
    { label: "Verified", value: events.filter((event) => event.isVerified).length },
  ];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "UTC",
    });
  };

  return (
    <div className="bg-[#050505] text-white min-h-screen">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-white/50 mb-6">Event pipeline</p>
            <h1 className="text-4xl md:text-6xl font-light leading-tight">
              Program the perfect Konkani night, without the guesswork.
            </h1>
            <div className="mt-12 space-y-6">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-white/50 mb-3">Search schedule</p>
                <div className="bg-white/5 border border-white/10 rounded-3xl p-6 shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
                  <div className="flex items-center gap-4">
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder="Search events, cities, or themes"
                      className="flex-1 bg-transparent text-3xl md:text-4xl font-light placeholder-white/40 border-none outline-none"
                    />
                    <span className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center">
                      <ArrowRight className="w-5 h-5" />
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-white/60">Live filtering updates instantly.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-white/50 mb-2">Category</p>
                <select
                  value={filters.category}
                  onChange={(e) => setFilters({ ...filters, category: e.target.value })}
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
                <p className="text-xs uppercase tracking-[0.3em] text-white/50 mb-2">Location</p>
                <select
                  value={filters.location}
                  onChange={(e) => setFilters({ ...filters, location: e.target.value })}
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
                <p className="text-xs uppercase tracking-[0.3em] text-white/50 mb-2">Status</p>
                <select
                  value={filters.status}
                  onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                  className="w-full bg-transparent text-lg font-medium text-white border border-white/15 rounded-xl px-3 py-2 focus:outline-none focus:border-white"
                >
                  {statusOptions.map((option) => (
                    <option key={option} value={option} className="text-gray-900">
                      {option === "all" ? "All statuses" : option}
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
              <p className="text-xs uppercase tracking-[0.4em] text-gray-400">Lineup</p>
              <h2 className="text-3xl font-semibold mt-2">{filteredEvents.length} curated events</h2>
            </div>
            <p className="text-sm text-gray-500">
              Verified events float to the top. Book or submit directly from each card.
            </p>
          </div>

          {loading ? (
            <div className="space-y-4">
              {[...Array(4)].map((_, index) => (
                <div
                  key={index}
                  className="border border-gray-100 rounded-[28px] p-8 animate-pulse bg-gray-50"
                >
                  <div className="h-6 bg-gray-200 rounded w-1/3 mb-4" />
                  <div className="h-4 bg-gray-200 rounded w-1/2 mb-2" />
                  <div className="h-4 bg-gray-200 rounded w-2/3" />
                </div>
              ))}
            </div>
          ) : filteredEvents.length === 0 ? (
            <div className="text-center py-20 border border-dashed border-gray-300 rounded-3xl">
              <div className="w-16 h-16 rounded-full bg-gray-100 mx-auto mb-6 flex items-center justify-center">
                <Calendar className="w-6 h-6 text-gray-500" />
              </div>
              <h3 className="text-2xl font-semibold mb-3">No events meet those filters</h3>
              <p className="text-gray-600">Adjust the filters to explore more of the calendar.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredEvents.map((event) => (
                <div
                  key={event.id}
                  className="bg-white border border-gray-200 rounded-[32px] px-6 py-6 md:px-8 md:py-8 flex flex-col gap-6"
                >
                  <div className="flex flex-col gap-4 md:flex-row md:justify-between">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-3">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            categoryClasses[event.category] || "bg-gray-100 text-gray-700"
                          }`}
                        >
                          {event.category}
                        </span>
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-700">
                          {event.status}
                        </span>
                        {event.isVerified && (
                          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700">
                            Verified
                          </span>
                        )}
                      </div>
                      <h3 className="text-2xl font-semibold text-gray-900">{event.title}</h3>
                      <p className="text-gray-600 text-sm max-w-3xl">{event.description}</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-600">
                        <span className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          {formatDate(event.date)}
                        </span>
                        <span className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          {event.location}
                        </span>
                        <span className="flex items-center gap-2">
                          <Users className="w-4 h-4" />
                          {event.currentAttendees}/{event.maxAttendees} attendees
                        </span>
                        <span className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          {event.address}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {event.tags.slice(0, 4).map((tag) => (
                          <span
                            key={`${event.id}-${tag}`}
                            className="px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-xs font-medium"
                          >
                            {tag}
                          </span>
                        ))}
                        {event.tags.length > 4 && (
                          <span className="px-3 py-1 rounded-full bg-gray-50 text-gray-500 text-xs">
                            +{event.tags.length - 4} more
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-col gap-4 items-start md:items-end">
                      <div className="text-right">
                        <p className="text-3xl font-semibold text-gray-900">
                          {event.price === 0 ? "Free" : `₹${event.price}`}
                        </p>
                        <p className="text-sm text-gray-500">Per entry • {event.status}</p>
                      </div>
                      <div className="flex flex-col md:flex-row gap-3">
                        <Link
                          href="/event-details"
                          className="px-6 py-3 rounded-full bg-gray-900 text-white font-semibold text-center hover:bg-gray-800"
                        >
                          View details
                        </Link>
                        <ReportButton eventId={event.id} eventTitle={event.title} variant="light" />
                      </div>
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
          <h2 className="text-3xl md:text-4xl font-light">Hosting something for the Konkani community?</h2>
          <p className="text-white/70 text-lg">
            Submit your event in minutes and let artists, organizers, and fans discover it instantly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/submit-event"
              className="px-6 py-3 rounded-full bg-white text-gray-900 font-semibold hover:bg-gray-100"
            >
              Submit an event
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3 rounded-full border border-white text-white font-semibold hover:bg-white/5"
            >
              Talk to our team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}