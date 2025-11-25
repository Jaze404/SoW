"use client";

import DomeGallery from "@/components/DomeGallery";

const artistImages = [
  {
    src: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=1200&fit=crop",
    alt: "Konkani classical vocalist performing"
  },
  {
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=1200&fit=crop",
    alt: "Traditional Konkani musician"
  },
  {
    src: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&h=1200&fit=crop",
    alt: "Konkani folk dancer"
  },
  {
    src: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&h=1200&fit=crop",
    alt: "Konkani tabla player"
  },
  {
    src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&h=1200&fit=crop",
    alt: "Konkani DJ performing"
  },
  {
    src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&h=1200&fit=crop",
    alt: "Konkani band performing live"
  },
  {
    src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=1200&fit=crop",
    alt: "Konkani cultural performer"
  },
  {
    src: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=800&h=1200&fit=crop",
    alt: "Konkani artist showcase"
  },
  {
    src: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=1200&fit=crop",
    alt: "Konkani traditional artist"
  },
  {
    src: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=800&h=1200&fit=crop",
    alt: "Konkani contemporary performer"
  },
  {
    src: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=800&h=1200&fit=crop",
    alt: "Konkani cultural event performer"
  },
  {
    src: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=800&h=1200&fit=crop",
    alt: "Konkani music ensemble"
  },
];

export function ArtistsSection() {
  return (
    <section className="bg-[#030303] py-20 sm:py-24 md:py-32">
      <div className="mx-auto w-full max-w-[1700px] px-2 sm:px-4">
        <div className="mb-12 text-center sm:mb-16">
          <h2 className="mb-4 text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-5xl">
            Discover Our Talented Artists
          </h2>
          <p className="mx-auto max-w-3xl text-base text-white/70 sm:text-lg md:text-xl">
            Explore a vibrant community of Konkani artists, musicians, dancers, and performers from around the world.
            Each artist brings unique talent and cultural richness to our platform.
          </p>
        </div>

        <div className="relative mx-auto h-[520px] w-full max-w-[1600px] sm:h-[680px] lg:h-[820px]">
          <DomeGallery
            images={artistImages}
            fit={0.75}
            fitBasis="width"
            minRadius={520}
            maxRadius={950}
            padFactor={0.12}
            overlayBlurColor="#030303"
            maxVerticalRotationDeg={10}
            dragSensitivity={24}
            enlargeTransitionMs={450}
            segments={38}
            dragDampening={2}
            openedImageWidth="560px"
            openedImageHeight="560px"
            imageBorderRadius="20px"
            openedImageBorderRadius="36px"
            grayscale={false}
          />
        </div>

        <div className="mt-12 text-center sm:mt-16">
          <p className="text-sm text-white/60 sm:text-base">
            Drag to explore • Click to view full profile
          </p>
        </div>
      </div>
    </section>
  );
}

