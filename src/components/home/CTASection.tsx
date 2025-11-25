import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section className="bg-gradient-to-b from-black via-[#1b0a04] to-[#050505] py-24 text-white">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-300">Join the cultural ops beta</p>
        <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
          Help us document every Konkani performance with accuracy and pride.
        </h2>
        <p className="mt-4 text-lg text-white/80">
          Organizers, artists, and cultural service providers can request early access, upload portfolios, and co-build the next evolution of konkanishow.com.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button size="lg" className="h-12 rounded-full bg-orange-500 px-8 text-white hover:bg-orange-400">
            Request onboarding <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <Button
            variant="secondary"
            size="lg"
            className="h-12 rounded-full border border-white/30 bg-white/10 px-8 text-white hover:bg-white/20"
          >
            View Scope of Work
          </Button>
        </div>
      </div>
    </section>
  );
}

