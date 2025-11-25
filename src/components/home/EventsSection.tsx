import { Gallery4, type Gallery4Props } from "@/components/ui/gallery4";

const eventsData: Gallery4Props = {
  title: "Event Capsules",
  description: "Featured gigs and cultural showcases lined up for the next quarter.",
  items: [
    {
      id: "panjim-street",
      title: "Panjim Street Sessions",
      description: "Open-air manddo and indie bands lighting up the Latin quarter on full moon nights.",
      href: "/events",
      image: "https://images.unsplash.com/photo-1470229538611-16ba8c7ffbd7?auto=format&fit=crop&w=1200&q=80",
    },
    {
      id: "dubai-diaspora",
      title: "Dubai Diaspora Remix",
      description: "Gulf-based DJs and percussionists remixing folk hooks with electronic textures.",
      href: "/events",
      image: "https://images.unsplash.com/photo-1464375117522-1311d6a5b81f?auto=format&fit=crop&w=1200&q=80",
    },
    {
      id: "satellite-stories",
      title: "Satellite Stories, Toronto",
      description: "Storytelling, projection art, and live looping celebrating Konkani journeys abroad.",
      href: "/events",
      image: "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1200&q=80",
    },
    {
      id: "shoreline-music",
      title: "Shoreline Music Camp",
      description: "Weekend residency in Gokarna pairing coastal cuisine with songwriting labs.",
      href: "/events",
      image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1200&q=80",
    },
    {
      id: "bethany-choirs",
      title: "Bethany Choirs Union",
      description: "150-voice choir across parishes rehearsing sacred Konkani compositions.",
      href: "/events",
      image: "https://images.unsplash.com/photo-1536735561749-fc87494598cb?auto=format&fit=crop&w=1200&q=80",
    },
  ],
};

export function EventsSection() {
  return (
    <div className="bg-[#030303]">
      <Gallery4 {...eventsData} />
    </div>
  );
}



