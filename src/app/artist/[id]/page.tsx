import ArtistProfileClient from './ArtistProfileClient';

interface Artist {
  id: string;
  name: string;
  title: string;
  location: string;
  rating: number;
  reviewCount: number;
  priceRange: string;
  experience: string;
  languages: string[];
  specialties: string[];
  bio: string;
  profileImage: string;
  coverImage: string;
  portfolio: {
    type: 'video' | 'image';
    url: string;
    title: string;
    description: string;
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
  reviews: {
    id: string;
    name: string;
    rating: number;
    comment: string;
    date: string;
    avatar: string;
  }[];
  upcomingEvents: {
    id: string;
    title: string;
    date: string;
    location: string;
    price: number;
  }[];
}

export async function generateStaticParams() {
  // Generate static params for the most popular artists
  return [
    { id: '1' },
    { id: '2' },
    { id: '3' },
    { id: '4' },
    { id: '5' }
  ];
}

export default async function ArtistProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  // Mock data - replace with actual data fetching
  const artist: Artist = {
    id: id,
    name: "Priya Naik",
    title: "Classical Vocalist & Konkani Folk Singer",
    location: "Mumbai, Maharashtra",
    rating: 4.8,
    reviewCount: 127,
    priceRange: "₹15,000 - ₹25,000",
    experience: "15+ years",
    languages: ["Konkani", "Hindi", "Marathi", "English"],
    specialties: ["Classical Vocal", "Konkani Folk", "Devotional Songs", "Wedding Performances"],
    bio: "Priya Naik is a renowned Konkani classical vocalist with over 15 years of experience in traditional Konkani music. She has performed at numerous cultural festivals and has been recognized for her contribution to preserving and promoting Konkani musical heritage.",
    profileImage: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face",
    coverImage: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&h=400&fit=crop",
    portfolio: [
      {
        type: "video",
        url: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop",
        title: "Konkani Classical Performance",
        description: "Traditional Konkani classical music performance at cultural festival"
      },
      {
        type: "image",
        url: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=300&fit=crop",
        title: "Wedding Performance",
        description: "Live performance at a traditional Konkani wedding ceremony"
      }
    ],
    contact: {
      phone: "+91 98765 43210",
      email: "priya.naik@example.com",
      website: "www.priyanaik.com"
    },
    socialMedia: [
      { platform: "YouTube", url: "https://youtube.com/priyanaik" },
      { platform: "Instagram", url: "https://instagram.com/priyanaik" }
    ],
    verified: true,
    featured: true,
    reviews: [
      {
        id: "1",
        name: "Rajesh Kumar",
        rating: 5,
        comment: "Exceptional performance! Priya's voice is truly mesmerizing and her understanding of Konkani music is remarkable.",
        date: "2024-01-15",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face"
      },
      {
        id: "2",
        name: "Sunita Pai",
        rating: 5,
        comment: "Professional, talented, and a joy to work with. Highly recommended for any cultural event.",
        date: "2024-01-10",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face"
      }
    ],
    upcomingEvents: [
      {
        id: "1",
        title: "Konkani Cultural Festival 2024",
        date: "2024-03-15",
        location: "Mumbai Cultural Center",
        price: 20000
      }
    ]
  };

  return <ArtistProfileClient artist={artist} />;
}