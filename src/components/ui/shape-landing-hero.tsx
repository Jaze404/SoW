"use client";

import { motion, type Variants } from "framer-motion";
import { Circle } from "lucide-react";

interface HeroGeometricProps {
  badge?: string;
  title1?: string;
  title2?: string;
}

function HeroGeometric({
  badge = "Design Collective",
  title1 = "Elevate Your Digital Vision",
  title2 = "Crafting Exceptional Websites",
}: HeroGeometricProps) {
  const fadeUpWithDelay = (index: number): Variants => ({
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        delay: 0.5 + index * 0.2,
        ease: [0.25, 0.4, 0.25, 1],
      },
    },
  });

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center px-4 text-center text-white md:px-6">
      <div className="space-y-8">
        <motion.div
          variants={fadeUpWithDelay(0)}
          initial="hidden"
          animate="visible"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1"
        >
          <Circle className="h-2 w-2 fill-rose-500/80" />
          <span className="text-sm tracking-wide text-white/70">{badge}</span>
        </motion.div>

        <motion.div variants={fadeUpWithDelay(1)} initial="hidden" animate="visible">
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
            <span className="bg-gradient-to-b from-white to-white/80 bg-clip-text text-transparent">{title1}</span>
            <br />
            <span className="bg-gradient-to-r from-indigo-300 via-white/90 to-rose-300 bg-clip-text text-transparent">
              {title2}
            </span>
          </h1>
        </motion.div>
      </div>
    </div>
  );
}

export { HeroGeometric };

