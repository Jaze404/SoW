"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import Image from "next/image"

export interface HeroSlide {
  id: number
  title: string
  subtitle: string
  description?: string
  type: string // e.g., "COMMUNITY", "MUSIC", "EDUCATION", "TECH"
  ctaLabel: string
  ctaHref: string
  imageUrl?: string // Optional background image for side cards
  bgColor?: string // Optional background color for center card (e.g., "#7DD3FC")
}

interface HeroCardProps {
  slide: HeroSlide
  isActive: boolean
  position: "left" | "center" | "right"
  index?: number
  totalSlides?: number
  onClick?: () => void
}

export default function HeroCard({ slide, isActive, position, onClick }: HeroCardProps) {
  // Calculate x offset for side cards (in pixels)
  const getXOffset = () => {
    if (position === "center") return 0
    if (position === "left") return -320 // Move left
    return 320 // Move right
  }

  // Calculate rotation for 3D effect
  const getRotateY = () => {
    if (position === "left") return 8
    if (position === "right") return -8
    return 0
  }

  // Determine z-index for layering
  const getZIndex = () => {
    if (isActive) return 30
    return 10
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
      transition={{
        duration: 0.4,
        ease: "easeOut",
      }}
      onClick={onClick}
      className={`
        absolute flex-shrink-0 cursor-pointer
        ${isActive ? "w-[90vw] sm:w-[85vw] md:w-[650px] lg:w-[750px]" : "w-[380px] sm:w-[420px] md:w-[480px]"}
        h-[500px] sm:h-[600px] md:h-[650px] lg:h-[700px]
        left-1/2 -translate-x-1/2
      `}
      style={{
        transformStyle: "preserve-3d",
        transformOrigin: "center center",
        zIndex: getZIndex(),
      }}
      whileHover={isActive ? { y: -12, scale: 1.02 } : { y: -4, scale: 0.88 }}
    >
      <motion.div
        className={`
          relative w-full h-full rounded-[32px] overflow-hidden
          ${isActive ? "shadow-2xl" : "shadow-lg"}
        `}
        style={{
          transformStyle: "preserve-3d",
        }}
        animate={{
          rotateY: getRotateY(),
        }}
        transition={{
          duration: 0.4,
          ease: "easeOut",
        }}
      >
        {/* Center Card - Bold Color Block */}
        {isActive ? (
          <div
            className="relative w-full h-full p-8 sm:p-10 md:p-12 lg:p-16 flex flex-col justify-between text-black"
            style={{
              backgroundColor: slide.bgColor || "#7DD3FC", // Default light blue, customizable
            }}
          >
            {/* Type Label */}
            <div>
              <span className="text-xs uppercase tracking-[0.2em] mb-4 block font-semibold text-black/70">
                {slide.type}
              </span>
              
              {/* Title */}
              <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 leading-tight">
                {slide.title}
              </h2>
              
              {/* Subtitle */}
              <p className="text-xl sm:text-2xl md:text-3xl text-black/80 font-medium mb-6">
                {slide.subtitle}
              </p>
              
              {/* Description (optional) */}
              {slide.description && (
                <p className="text-base sm:text-lg text-black/70 mb-8 max-w-2xl">
                  {slide.description}
                </p>
              )}
            </div>

            {/* CTA Button */}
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
          /* Side Cards - Image Background */
          <div className="relative w-full h-full group">
            {slide.imageUrl ? (
              <Image
                src={slide.imageUrl}
                alt={slide.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-gray-800 via-gray-900 to-black" />
            )}
            
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            
            {/* Subtle Content Preview (optional) */}
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <span className="text-xs uppercase tracking-[0.2em] mb-2 block font-semibold text-white/70">
                {slide.type}
              </span>
              <p className="text-xl sm:text-2xl font-bold line-clamp-2">
                {slide.title}
              </p>
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  )
}


