"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"
import HeroCard, { HeroSlide } from "./HeroCard"

// Re-export HeroSlide type for convenience
export type { HeroSlide }

interface HeroCarouselProps {
  slides: HeroSlide[]
  autoPlayInterval?: number // Optional auto-play in milliseconds
}

export default function HeroCarousel({ slides, autoPlayInterval }: HeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [touchStart, setTouchStart] = useState<number | null>(null)
  const [touchEnd, setTouchEnd] = useState<number | null>(null)
  const carouselRef = useRef<HTMLDivElement>(null)

  // Minimum swipe distance (in px)
  const minSwipeDistance = 50

  // Navigation handlers
  const goToPrevious = useCallback(() => {
    setActiveIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1))
  }, [slides.length])

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1))
  }, [slides.length])

  const goToSlide = useCallback((index: number) => {
    setActiveIndex(index)
  }, [])

  // Touch handlers for mobile swipe
  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null)
    setTouchStart(e.targetTouches[0].clientX)
  }

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX)
  }

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return
    
    const distance = touchStart - touchEnd
    const isLeftSwipe = distance > minSwipeDistance
    const isRightSwipe = distance < -minSwipeDistance

    if (isLeftSwipe) {
      goToNext()
    }
    if (isRightSwipe) {
      goToPrevious()
    }
  }

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        goToPrevious()
      } else if (e.key === "ArrowRight") {
        goToNext()
      }
    }

    window.addEventListener("keydown", handleKeyPress)
    return () => window.removeEventListener("keydown", handleKeyPress)
  }, [goToNext, goToPrevious])

  // Auto-play (optional)
  useEffect(() => {
    if (!autoPlayInterval) return

    const interval = setInterval(() => {
      goToNext()
    }, autoPlayInterval)

    return () => clearInterval(interval)
  }, [autoPlayInterval, goToNext])

  // Get visible slides (previous, current, next)
  const getVisibleSlides = () => {
    const visible: Array<{ slide: HeroSlide; position: "left" | "center" | "right"; index: number }> = []

    // Previous slide (left)
    const prevIndex = activeIndex === 0 ? slides.length - 1 : activeIndex - 1
    visible.push({
      slide: slides[prevIndex],
      position: "left",
      index: prevIndex,
    })

    // Current slide (center)
    visible.push({
      slide: slides[activeIndex],
      position: "center",
      index: activeIndex,
    })

    // Next slide (right)
    const nextIndex = activeIndex === slides.length - 1 ? 0 : activeIndex + 1
    visible.push({
      slide: slides[nextIndex],
      position: "right",
      index: nextIndex,
    })

    return visible
  }

  const visibleSlides = getVisibleSlides()

  return (
    <div
      className="relative w-full"
      style={{ perspective: "1000px", perspectiveOrigin: "center center" }}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      ref={carouselRef}
    >
      {/* Carousel Container */}
      <div className="relative w-full flex items-center justify-center overflow-visible px-4 sm:px-6 md:px-8 py-8 sm:py-12">
        <div
          className="relative flex items-center justify-center w-full max-w-7xl"
          style={{
            height: "700px",
            transformStyle: "preserve-3d",
          }}
        >
          <AnimatePresence mode="sync">
            {visibleSlides.map(({ slide, position, index }) => (
              <HeroCard
                key={`${slide.id}-${index}-${position}`}
                slide={slide}
                isActive={position === "center"}
                position={position}
                onClick={() => goToSlide(index)}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation Arrows - Desktop Only */}
      <div className="hidden md:flex absolute inset-y-0 left-4 right-4 pointer-events-none">
        <button
          onClick={goToPrevious}
          className="absolute left-0 top-1/2 -translate-y-1/2 pointer-events-auto z-30 p-3 rounded-full bg-black/50 hover:bg-black/70 text-white transition-all backdrop-blur-sm border border-white/10 hover:border-white/20"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={goToNext}
          className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-auto z-30 p-3 rounded-full bg-black/50 hover:bg-black/70 text-white transition-all backdrop-blur-sm border border-white/10 hover:border-white/20"
          aria-label="Next slide"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Dot Indicators - Mobile & Desktop */}
      <div className="flex justify-center gap-2 mt-8 sm:mt-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              activeIndex === index
                ? "w-8 bg-white"
                : "w-2 bg-white/30 hover:bg-white/50"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}


