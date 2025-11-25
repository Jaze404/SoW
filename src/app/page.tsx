"use client";

import { ArtistsSection } from "@/components/home/ArtistsSection";
import { EventsSection } from "@/components/home/EventsSection";
import { CTASection } from "@/components/home/CTASection";
import { GlobalReachSection } from "@/components/home/GlobalReachSection";
import { MetricsSection } from "@/components/home/MetricsSection";
import { TestimonialsSection } from "@/components/ui/testimonials-with-marquee";
import { HeroGeometric } from "@/components/ui/shape-landing-hero";
import { HeroEffectLayer } from "@/components/ui/hero-effect-layer";
import LiquidEtherHero from '@/components/LiquidEtherHero.tsx'

const testimonials = [
  {
    author: {
      name: "Priya Naik",
      handle: "@priyanaik",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
    },
    text: "The platform helped me connect with amazing event organizers. I've performed at 15+ events this year!",
  },
  {
    author: {
      name: "Rajesh Korgaonkar",
      handle: "@rajeshkorgaonkar",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    },
    text: "As a traditional musician, finding the right audience was challenging. This platform changed everything.",
  },
  {
    author: {
      name: "Sunita Pai",
      handle: "@sunitapai",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
    },
    text: "The community here is so supportive. I've learned so much from other artists and organizers.",
  },
  {
    author: {
      name: "Vikram Shenoy",
      handle: "@vikramshenoy",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    },
    text: "Organizing Konkani events has never been easier. The platform handles everything from artist discovery to ticket sales.",
  },
  {
    author: {
      name: "Meera Kamath",
      handle: "@meerakamath",
      avatar: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=150&h=150&fit=crop&crop=face",
    },
    text: "I love how this platform celebrates our culture while making it accessible to the next generation.",
  },
  {
    author: {
      name: "Anil Prabhu",
      handle: "@anilprabhu",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    },
    text: "The verification process ensures quality, and the community is genuinely passionate about preserving Konkani heritage.",
  },
];

export default function Home() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#030303]">
      <HeroEffectLayer />
      <HeroGeometric
        badge="Konkani Cultural Platform"
        title1="Konkanishow.com"
        title2="Digitizing Every Konkani Show"
      />
      <MetricsSection />
      <ArtistsSection />
      <EventsSection />
      <LiquidEtherHero />
      <GlobalReachSection />
      <TestimonialsSection
        title="Built with cultural leaders across Goa, Gulf, and beyond."
        description=""
        testimonials={testimonials}
      />
      <CTASection />
    </div>
  );
}

      
 
