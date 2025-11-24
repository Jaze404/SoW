"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import Link from "next/link"
import { ArrowRight, AlertCircle } from "lucide-react"

export default function Promo() {
  const container = useRef<HTMLElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "end start"],
  })
  const y = useTransform(scrollYProgress, [0, 1], ["-8vh", "8vh"])

  return (
    <section ref={container} className="relative isolate overflow-hidden bg-black py-24 text-white">
      <motion.div
        style={{ y }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.12),_transparent_55%)]"
      />
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-12 px-5 lg:flex-row lg:items-center">
        <div className="space-y-4 lg:w-3/5">
          <p className="text-[12px] uppercase tracking-[0.4em] text-white/60">scam shield</p>
          <h3 className="text-3xl font-semibold leading-tight md:text-4xl">
            Every listing is reviewable, reportable, and fully document-backed
          </h3>
          <p className="text-base text-white/70">
            Artists upload IDs, organizers provide venue confirmations, and viewers can flag anything suspicious. The
            admin queue keeps receipts for every decision so we never lose context.
          </p>
        </div>
        <div className="space-y-6 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur lg:w-2/5">
          <div className="flex items-center gap-3 text-sm uppercase tracking-[0.3em] text-white/70">
            <AlertCircle className="h-4 w-4" />
            incident ready
          </div>
          <p className="text-sm text-white/70">
            Reporting flows hook directly into backend endpoints (`/api/events/:id/report`) so the moderation team sees
            location, organizer, and supporting files before taking action.
          </p>
          <div className="flex flex-wrap gap-3 text-xs uppercase tracking-[0.3em] text-white/50">
            <span className="rounded-full border border-white/20 px-4 py-1.5">report buttons</span>
            <span className="rounded-full border border-white/20 px-4 py-1.5">blacklist todo</span>
            <span className="rounded-full border border-white/20 px-4 py-1.5">audit trail</span>
          </div>
          <Link href="/events">
            <button className="group flex w-full items-center justify-between border border-white/30 px-5 py-3 text-sm font-semibold uppercase tracking-[0.3em] hover:bg-white hover:text-black">
              Explore Listings
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </Link>
        </div>
      </div>
    </section>
  )
}
