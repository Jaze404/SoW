"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export type Layout = "center" | "split"

export type Slide = {
  id: string
  layout: Layout
  side?: "left" | "right" // only for "split" layout
  category: string // e.g. "TECH", "EDUCATION", "MUSIC", "DESIGN"
  title: string
  subtitle?: string
  description?: string
  ctaLabel: string
  ctaHref: string
  accentColor?: string // e.g. "#7DD3FC", "#FFFFFF"
  images: string[] // tall portrait images
}

interface HeroJobsCarouselProps {
  slides: Slide[]
  autoPlayInterval?: number
}

// Center Layout Card Component
function CenterCard({ slide, isActive, position, onClick }: { slide: Slide; isActive: boolean; position: "left" | "center" | "right"; onClick: () => void }) {
  const getXOffset = () => {
    if (position === "center") return 0
    if (position === "left") return -380
    return 380
  }

  const getRotateY = () => {
    if (position === "left") return 8
    if (position === "right") return -8
    return 0
  }

  return (
    <motion.div
      initial={false}
      animate={{
        x: getXOffset(),
        y: isActive ? -8 : 0,
        scale: isActive ? 1 : 0.85,
        opacity: isActive ? 1 : 0.6,
      }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      onClick={onClick}
      className={`absolute flex-shrink-0 cursor-pointer ${
        isActive ? "w-[90vw] sm:w-[85vw] md:w-[650px] lg:w-[750px]" : "w-[380px] sm:w-[420px] md:w-[480px]"
      } h-[500px] sm:h-[600px] md:h-[650px] lg:h-[700px] left-1/2 -translate-x-1/2`}
      style={{
        transformStyle: "preserve-3d",
        transformOrigin: "center center",
        zIndex: isActive ? 30 : 10,
      }}
      whileHover={isActive ? { y: -12, scale: 1.02 } : { y: -4, scale: 0.88 }}
    >
      <motion.div
        className={`relative w-full h-full rounded-[32px] overflow-hidden ${isActive ? "shadow-2xl" : "shadow-lg"}`}
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateY: getRotateY() }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        {isActive ? (
          // Center Card - Content
          <div
            className="relative w-full h-full p-8 sm:p-10 md:p-12 lg:p-16 flex flex-col justify-between text-black"
            style={{ backgroundColor: slide.accentColor || "#7DD3FC" }}
          >
            <div>
              <span className="text-xs uppercase tracking-[0.2em] mb-4 block font-semibold text-black/70">
                {slide.category}
              </span>
              <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 leading-tight">
                {slide.title}
              </h2>
              {slide.subtitle && (
                <p className="text-xl sm:text-2xl md:text-3xl text-black/80 font-medium mb-6">
                  {slide.subtitle}
                </p>
              )}
              {slide.description && (
                <p className="text-base sm:text-lg text-black/70 mb-8 max-w-2xl">
                  {slide.description}
                </p>
              )}
            </div>
            <div className="mt-auto pt-8">
              <Link href={slide.ctaHref}>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-black text-white px-8 py-4 rounded-full text-base sm:text-lg font-semibold flex items-center gap-3 group hover:bg-black/90 transition-all shadow-lg"
                >
                  {slide.ctaLabel}
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </motion.button>
              </Link>
            </div>
          </div>
        ) : (
          // Side Cards - Image
          <div className="relative w-full h-full group">
            {slide.images[0] ? (
              <Image
                src={slide.images[0]}
                alt={slide.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-gray-800 via-gray-900 to-black" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <span className="text-xs uppercase tracking-[0.2em] mb-2 block font-semibold text-white/70">
                {slide.category}
              </span>
              <p className="text-xl sm:text-2xl font-bold line-clamp-2">{slide.title}</p>
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  )
}

// Split Layout Component
function SplitLayout({ slide }: { slide: Slide }) {
  const contentSide = slide.side || "right"
  const imagesSide = contentSide === "left" ? "right" : "left"

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-center min-h-[600px] lg:min-h-[700px]">
      {/* Content Card */}
      <motion.div
        initial={{ opacity: 0, x: contentSide === "left" ? -20 : 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className={`order-2 ${
          contentSide === "left" ? "lg:order-1 lg:pr-8" : "lg:order-2 lg:pl-8"
        }`}
      >
        <div
          className="rounded-[32px] p-8 sm:p-10 md:p-12 lg:p-16 text-black shadow-2xl"
          style={{ backgroundColor: slide.accentColor || "#FFFFFF" }}
        >
          <span className="text-xs uppercase tracking-[0.2em] mb-4 block font-semibold text-black/70">
            {slide.category}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
            {slide.title}
          </h2>
          {slide.subtitle && (
            <p className="text-xl sm:text-2xl md:text-3xl text-black/80 font-medium mb-6">
              {slide.subtitle}
            </p>
          )}
          {slide.description && (
            <p className="text-base sm:text-lg text-black/70 mb-8">
              {slide.description}
            </p>
          )}
          <div className="mt-8">
            <Link href={slide.ctaHref}>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-black text-white px-8 py-4 rounded-full text-base sm:text-lg font-semibold flex items-center gap-3 group hover:bg-black/90 transition-all shadow-lg"
              >
                {slide.ctaLabel}
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </motion.button>
            </Link>
          </div>
        </div>
      </motion.div>

      {/* Image Strips */}
      <motion.div
        initial={{ opacity: 0, x: imagesSide === "left" ? -20 : 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className={`order-1 ${
          imagesSide === "left" ? "lg:order-1 lg:pr-8" : "lg:order-2 lg:pl-8"
        } flex gap-3 lg:gap-4 h-[600px] lg:h-[700px]`}
      >
        {slide.images.slice(0, 4).map((image, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
            className="flex-1 rounded-2xl overflow-hidden relative group"
            whileHover={{ scale: 1.02 }}
          >
            <Image
              src={image}
              alt={`${slide.title} - Image ${index + 1}`}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 25vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}

export default function HeroJobsCarousel({ slides, autoPlayInterval }: HeroJobsCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [touchStart, setTouchStart] = useState<number | null>(null)
  const [touchEnd, setTouchEnd] = useState<number | null>(null)
  const carouselRef = useRef<HTMLDivElement>(null)

  const minSwipeDistance = 50

  const goToPrevious = useCallback(() => {
    setActiveIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1))
  }, [slides.length])

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1))
  }, [slides.length])

  const goToSlide = useCallback((index: number) => {
    setActiveIndex(index)
  }, [])

  // Touch handlers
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
    if (distance > minSwipeDistance) goToNext()
    if (distance < -minSwipeDistance) goToPrevious()
  }

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") goToPrevious()
      else if (e.key === "ArrowRight") goToNext()
    }
    window.addEventListener("keydown", handleKeyPress)
    return () => window.removeEventListener("keydown", handleKeyPress)
  }, [goToNext, goToPrevious])

  // Auto-play
  useEffect(() => {
    if (!autoPlayInterval) return
    const interval = setInterval(goToNext, autoPlayInterval)
    return () => clearInterval(interval)
  }, [autoPlayInterval, goToNext])

  const currentSlide = slides[activeIndex]

  return (
    <div
      className="relative w-full bg-black"
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      ref={carouselRef}
    >
      {currentSlide.layout === "center" ? (
        // CENTER CAROUSEL LAYOUT
        <div
          className="relative w-full"
          style={{ perspective: "1000px", perspectiveOrigin: "center center" }}
        >
          <div className="relative w-full flex items-center justify-center overflow-visible px-4 sm:px-6 md:px-8 py-8 sm:py-12">
            <div
              className="relative flex items-center justify-center w-full max-w-7xl"
              style={{ height: "700px", transformStyle: "preserve-3d" }}
            >
              <AnimatePresence mode="sync">
                {(() => {
                  const prevIndex = activeIndex === 0 ? slides.length - 1 : activeIndex - 1
                  const nextIndex = activeIndex === slides.length - 1 ? 0 : activeIndex + 1
                  return [
                    { slide: slides[prevIndex], position: "left" as const, index: prevIndex },
                    { slide: slides[activeIndex], position: "center" as const, index: activeIndex },
                    { slide: slides[nextIndex], position: "right" as const, index: nextIndex },
                  ].map(({ slide, position, index }) => (
                    <CenterCard
                      key={`${slide.id}-${index}-${position}`}
                      slide={slide}
                      isActive={position === "center"}
                      position={position}
                      onClick={() => goToSlide(index)}
                    />
                  ))
                })()}
              </AnimatePresence>
            </div>
          </div>

          {/* Navigation Arrows */}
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
        </div>
      ) : (
        // SPLIT LAYOUT
        <div className="w-full py-8 sm:py-12 md:py-16 lg:py-20">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <SplitLayout slide={currentSlide} />
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows for Split Layout */}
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
        </div>
      )}

      {/* Dot Indicators */}
      <div className="flex justify-center gap-2 mt-8 sm:mt-10 pb-4">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              activeIndex === index ? "w-8 bg-white" : "w-2 bg-white/30 hover:bg-white/50"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
