"use client"

import { ShieldCheck, Stamp, TicketPercent, UsersRound } from "lucide-react"
import { motion } from "framer-motion"
import Link from "next/link"

const features = [
  {
    title: "Multi-step vetting",
    copy: "Artists and organizers submit identity, LoA, and venue proof before they ever go live.",
    icon: ShieldCheck,
  },
  {
    title: "Anti-fraud documents",
    copy: "Poster uploads, venue confirmations, and legal declarations are required for every event submission.",
    icon: Stamp,
  },
  {
    title: "Live approval queue",
    copy: "Admins review, approve, or reject listings with context-rich controls and audit notes.",
    icon: TicketPercent,
  },
  {
    title: "Role-aware profiles",
    copy: "Artists, organizers, and viewers each see tailored dashboards, quick actions, and onboarding.",
    icon: UsersRound,
  },
]

export default function Featured() {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#050505] via-[#080808] to-[#111] px-5 py-24 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.08),_transparent_55%)]" />
      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-[1fr_0.8fr]">
        <div className="space-y-6">
          <p className="text-[12px] uppercase tracking-[0.4em] text-white/60">Platform pillars</p>
          <h2 className="text-3xl font-semibold leading-tight md:text-4xl">
            Engineered for trust, designed for the Konkani spotlight
          </h2>
          <p className="text-base text-white/70">
            Every interaction mirrors the v0 reference design—bold imagery, cinematic typography, and tactile surfaces—
            while preserving the powerful flows we already built.
          </p>
          <Link href="/admin">
            <button className="mt-4 border border-white/30 px-6 py-3 text-sm font-semibold tracking-[0.2em] transition-colors hover:bg-white hover:text-black">
              View Approval Tools
            </button>
          </Link>
        </div>

        <div className="grid gap-4">
          {features.map((feature, idx) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              viewport={{ once: true }}
              className="border border-white/10 bg-white/[0.04] p-5 backdrop-blur"
            >
              <feature.icon className="mb-3 h-5 w-5 text-white/80" />
              <p className="text-lg font-semibold">{feature.title}</p>
              <p className="text-sm text-white/70">{feature.copy}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
