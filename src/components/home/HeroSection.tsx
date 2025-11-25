import { Button } from "@/components/ui/button";
import { ArrowRight, Newspaper } from "lucide-react";

const regions = ["Goa", "Karavali", "Mumbai", "Gulf", "Global"];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#050507] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,111,49,0.18),transparent_45%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,rgba(250,176,5,0.12),transparent_45%)]" />

      <div className="relative mx-auto flex max-w-6xl flex-col gap-16 px-6 pb-20 pt-28 lg:flex-row lg:items-center lg:gap-12">
        <div className="flex-1 space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-sm text-orange-200">
            <span className="h-2 w-2 rounded-full bg-orange-400" />
            Scope of Work · konkanishow.com
          </div>
          <div className="space-y-6">
            <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
              The digital home for every Konkani show, artist, and organizer.
            </h1>
            <p className="text-lg text-slate-200 sm:text-xl">
              Konkanishow.com is a cultural ops platform that documents, promotes, and safeguards Konkani events worldwide—bringing artists, crews, and audiences onto one trusted network.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="h-12 rounded-full bg-orange-500 px-6 text-white hover:bg-orange-400">
              Post your event <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="lg"
              className="h-12 rounded-full border border-white/15 bg-white/5 px-6 text-white hover:bg-white/10"
            >
              <Newspaper className="mr-2 h-4 w-4" />
              Download SoW
            </Button>
          </div>

          <div className="flex flex-wrap gap-10">
            <div>
              <p className="text-4xl font-semibold text-orange-300">4.2M+</p>
              <p className="text-sm text-slate-300">Konkani speakers worldwide</p>
            </div>
            <div>
              <p className="text-4xl font-semibold text-orange-300">60+</p>
              <p className="text-sm text-slate-300">Cities on launch roadmap</p>
            </div>
            <div>
              <p className="text-4xl font-semibold text-orange-300">24/7</p>
              <p className="text-sm text-slate-300">Human moderation & support</p>
            </div>
          </div>
        </div>

        <div className="flex-1 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur">
          <div className="rounded-2xl bg-gradient-to-br from-black via-slate-900 to-orange-900 p-6 shadow-inner">
            <div className="mb-8 flex items-center justify-between text-xs uppercase tracking-[0.25em] text-orange-200">
              <span>Platform Blueprint</span>
              <span>Konkanishow OS</span>
            </div>
            <div className="space-y-4 rounded-xl border border-white/10 bg-black/40 p-6 text-sm text-slate-200">
              <div className="flex flex-col gap-1">
                <p className="text-xs uppercase tracking-[0.35em] text-orange-300">Objectives</p>
                <p>Digitize every Konkani gig, talent roster, and service vendor with verified metadata.</p>
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-xs uppercase tracking-[0.35em] text-orange-300">Modules</p>
                <p>Frontend, submission flow, admin panel, verification, and multilingual layers.</p>
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-xs uppercase tracking-[0.35em] text-orange-300">Safeguards</p>
                <p>OTP, LoA uploads, venue proofs, poster watermarking, and blacklists.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative mx-auto max-w-5xl px-6 pb-12">
        <p className="text-center text-sm uppercase tracking-[0.4em] text-slate-400">Launching across</p>
        <div className="mt-6 grid grid-cols-2 gap-6 text-center text-base text-slate-200 sm:grid-cols-3 lg:grid-cols-5">
          {regions.map((region) => (
            <span key={region} className="font-semibold tracking-wide text-white/70">
              {region}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
