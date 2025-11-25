import EventDetailsClient from './EventDetailsClient';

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

export async function generateStaticParams() {
  // Generate static params for the most popular events
  return [
    { id: '1' },
    { id: '2' },
    { id: '3' },
    { id: '4' },
    { id: '5' }
  ];
}

export default async function EventDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  // Mock data - replace with actual data fetching
  const event: Event = {
    id: id,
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
        image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face"
      },
      {
        id: "2",
        name: "Rajesh Korgaonkar",
        role: "Tabla Master",
        image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face"
      },
      {
        id: "3",
        name: "Sunita Pai",
        role: "Folk Dancer",
        image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face"
      }
    ],
    schedule: [
      {
        time: "10:00 AM",
        activity: "Welcome & Inauguration",
        description: "Traditional welcome ceremony and festival inauguration"
      },
      {
        time: "11:00 AM",
        activity: "Classical Music Performance",
        description: "Konkani classical vocal performance by Priya Naik"
      },
      {
        time: "12:30 PM",
        activity: "Folk Dance Show",
        description: "Traditional Konkani folk dance performance"
      },
      {
        time: "2:00 PM",
        activity: "Lunch Break",
        description: "Traditional Konkani cuisine available"
      },
      {
        time: "3:30 PM",
        activity: "Tabla Performance",
        description: "Percussion performance by Rajesh Korgaonkar"
      },
      {
        time: "5:00 PM",
        activity: "Cultural Workshop",
        description: "Interactive session on Konkani culture and traditions"
      },
      {
        time: "6:30 PM",
        activity: "Closing Ceremony",
        description: "Final performances and vote of thanks"
      }
    ],
    requirements: [
      "Valid ID required for entry",
      "Dress code: Traditional or semi-formal attire preferred",
      "No outside food or beverages allowed",
      "Children under 12 must be accompanied by an adult"
    ],
    cancellationPolicy: "Tickets can be cancelled up to 48 hours before the event for a full refund. Cancellations within 48 hours will receive a 50% refund.",
    status: "upcoming"
  };

  return <EventDetailsClient event={event} />;
}