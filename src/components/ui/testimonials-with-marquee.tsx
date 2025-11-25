"use client";

import { cn } from "@/lib/utils";
import { TestimonialAuthor, TestimonialCard } from "@/components/ui/testimonial-card";
import type { CSSProperties } from "react";

interface TestimonialsSectionProps {
  title: string;
  description: string;
  testimonials: Array<{
    author: TestimonialAuthor;
    text: string;
    href?: string;
  }>;
  className?: string;
}

export function TestimonialsSection({ title, description, testimonials, className }: TestimonialsSectionProps) {
  // Create two identical tracks for seamless infinite loop
  const marqueeDuration = 50;
  const track1 = [...testimonials];
  const track2 = [...testimonials];
  
  const trackStyle = {
    "--duration": `${marqueeDuration}s`,
  } as CSSProperties;

  return (
    <section
      className={cn(
        "bg-[#030303] text-white",
        "py-12 px-0 sm:py-24 md:py-32",
        className,
      )}
    >
      <div className="mx-auto flex max-w-container flex-col items-center gap-4 text-center sm:gap-16">
        <div className="flex flex-col items-center gap-4 px-4 sm:gap-8">
          <h2 className="max-w-[720px] text-3xl font-semibold leading-tight text-white sm:text-5xl sm:leading-tight uppercase tracking-tight">
            {title}
          </h2>
          <p className="max-w-[600px] text-base font-medium text-white/70 sm:text-xl">{description}</p>
        </div>

        <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
          <div className="group flex flex-row overflow-hidden p-2 [--gap:1.25rem]">
            <div
              className="flex shrink-0 flex-row [gap:var(--gap)] animate-marquee-infinite group-hover:[animation-play-state:paused]"
              style={trackStyle}
            >
              {/* First track */}
              {track1.map((testimonial, index) => (
                <TestimonialCard key={`track1-${index}`} {...testimonial} />
              ))}
              {/* Second identical track for seamless loop */}
              {track2.map((testimonial, index) => (
                <TestimonialCard key={`track2-${index}`} {...testimonial} />
              ))}
            </div>
          </div>
          <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-1/3 bg-gradient-to-r from-[#030303] sm:block" />
          <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/3 bg-gradient-to-l from-[#030303] sm:block" />
        </div>
      </div>
    </section>
  );
}

