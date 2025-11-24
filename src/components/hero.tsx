"use client"

import Image from "next/image"
import Link from "next/link"
import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowRight, Calendar, Music, Users } from "lucide-react"

const stats = [
  { label: "artists verified", value: "500+" },
  { label: "events curated", value: "200+" },
  { label: "cities connected", value: "50+" },
]

export default function Hero() {
  const containerRef = useRef<HTMLElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  })
  const y = useTransform(scrollYProgress, [0, 1], ["0vh", "20vh"])

  return (
    <section
      ref={containerRef}
      className="relative isolate flex min-h-screen items-center overflow-hidden bg-[#040404] text-white"
    >
      <motion.div style={{ y }} className="absolute inset-0">
        <Image
          src="/yvette-de-wit-NYrVisodQ2M-unsplash.jpg"
          fill
          priority
          alt="Concert crowd celebrating Konkani culture"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/20" />
      </motion.div>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-10 px-5 pt-32 pb-24 lg:flex-row lg:items-center lg:gap-16 lg:pt-40">
        <div className="space-y-8 lg:w-2/3">
          <p className="text-[12px] tracking-[0.4em] uppercase text-white/70">KONKANI CULTURAL PLATFORM</p>
          <h1 className="text-5xl font-semibold leading-tight md:text-6xl lg:text-7xl">Konkani Artists</h1>
          <p className="text-lg text-white/80 md:text-xl lg:max-w-2xl">Connect with talented Konkani artists and discover amazing cultural events in your community.</p>

          <div className="flex flex-wrap gap-6 text-sm uppercase tracking-[0.2em] text-white/60">
            <span className="hover:text-white transition-colors cursor-pointer">ARTISTS</span>
            <span className="hover:text-white transition-colors cursor-pointer">EVENTS</span>
            <span className="hover:text-white transition-colors cursor-pointer">VENUES</span>
            <span className="hover:text-white transition-colors cursor-pointer">COMMUNITY</span>
          </div>

          <div className="flex flex-wrap gap-4">
            <Link href="/submit-event">
              <button className="group flex items-center gap-3 border border-white/40 bg-white text-black px-6 py-3 text-sm font-semibold tracking-wide transition-colors duration-300 hover:bg-white/90">
                <Calendar className="h-4 w-4" />
                Post Your Event
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </Link>
            <Link href="/artists">
              <button className="flex items-center gap-3 border border-white/30 bg-[#2a2a2a] px-6 py-3 text-sm font-semibold tracking-wide text-white transition-colors duration-300 hover:bg-[#3a3a3a]">
                <Music className="h-4 w-4" />
                Browse Artists
              </button>
            </Link>
            <Link href="/profile?role=organizer">
              <button className="flex items-center gap-3 border border-white/30 bg-[#2a2a2a] px-6 py-3 text-sm font-semibold tracking-wide text-white transition-colors duration-300 hover:bg-[#3a3a3a]">
                <Users className="h-4 w-4" />
                Organizer Hub
              </button>
            </Link>
          </div>
        </div>

        <div className="grid gap-6 text-left lg:w-1/3">
          {stats.map((stat) => (
            <div key={stat.label} className="border border-white/10 bg-white/5 backdrop-blur-md p-6">
              <p className="text-5xl font-semibold mb-2">{stat.value}</p>
              <p className="text-sm uppercase tracking-[0.3em] text-white/60">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

