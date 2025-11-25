"use client";

import { useEffect, useRef } from "react";

export function HeroEffectLayer() {
  const layerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const node = layerRef.current;
    if (!node) return;

    const handleMouseMove = (event: MouseEvent) => {
      if (!node) return;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);

      rafRef.current = requestAnimationFrame(() => {
        const rect = node.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;
        node.style.setProperty("--mouse-x", `${x}%`);
        node.style.setProperty("--mouse-y", `${y}%`);
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div ref={layerRef} className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#010103] via-transparent to-[#010103]" />
      <div
        className="absolute inset-0 opacity-70 transition-all duration-500 ease-out"
        style={{
          background:
            "radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 40%), rgba(255,255,255,0.14), transparent 45%)",
          filter: "blur(120px)",
        }}
      />
      <div className="absolute inset-0 mix-blend-screen opacity-30">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(59,130,246,0.3),transparent_45%),radial-gradient(circle_at_80%_25%,rgba(236,72,153,0.25),transparent_40%),radial-gradient(circle_at_55%_80%,rgba(248,250,252,0.18),transparent_50%)] blur-3xl" />
      </div>
    </div>
  );
}



