import { ArtistsSection } from "@/components/home/ArtistsSection";
import { EventsSection } from "@/components/home/EventsSection";
import { CTASection } from "@/components/home/CTASection";
import { GlobalReachSection } from "@/components/home/GlobalReachSection";
import { MetricsSection } from "@/components/home/MetricsSection";
import { TestimonialsSection } from "@/components/ui/testimonials-with-marquee";
import { HeroGeometric } from "@/components/ui/shape-landing-hero";
import { HeroEffectLayer } from "@/components/ui/hero-effect-layer";

const testimonials = [
  {
    author: {
      name: "Rhea D'Souza",
      handle: "Founder, Karavali Collective",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face"
    },
    text: "We can finally archive Goa's theatre calendar and DJ circuit in one place. Konkanishow's moderation makes sponsors take us seriously.",
  },
  {
    author: {
      name: "Melroy Fernandes",
      handle: "Program Director, Gulf Konkani Forum",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
    },
    text: "The submission flow covers OTP, LoA uploads, and venue proofs so my team doesn't chase paperwork on WhatsApp anymore.",
  },
  {
    author: {
      name: "Anusha Pai",
      handle: "Creative Producer, Nachom-ia Kumpasar Tour",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face"
    },
    text: "Admins watermark our posters, auto-expire events, and notify us about reports. It's the first platform that treats Konkani shows like a real industry.",
  },
];

export default function Home() {
  return (
    <div className="relative overflow-hidden">
      <HeroEffectLayer />
      <section className="relative z-10 mx-auto w-full max-w-6xl px-4 pt-32 pb-12 sm:px-6 sm:pt-36 lg:px-8">
        <div className="rounded-[36px] border border-white/15 bg-black/40 px-4 py-10 shadow-[0_50px_140px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:px-10 sm:py-14">
          <HeroGeometric
            badge="Konkani Cultural Platform"
            title1="Konkanishow.com"
            title2="Digitizing Every Konkani Show"
          />
        </div>
      </section>
      <div className="relative z-10">
        <MetricsSection />
        <ArtistsSection />
        <EventsSection />
        <GlobalReachSection />
        <TestimonialsSection
          title="COMMUNITY VOICE"
          description="Built with cultural leaders across Goa, Gulf, and beyond."
          testimonials={testimonials}
        />
        <CTASection />
      </div>
    </div>
  );
}
