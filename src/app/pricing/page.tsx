'use client';

import { PricingCard } from '@/components/ui/dark-gradient-pricing';

type Tier = React.ComponentProps<typeof PricingCard>;

const tiers: Tier[] = [
  {
    tier: 'Community',
    price: 'Free',
    bestFor: 'Grassroots organisers & new artists',
    CTA: 'List your first show',
    benefits: [
      { text: 'Unlimited event listings', checked: true },
      { text: 'Artist roster placement', checked: true },
      { text: 'Manual anti-scam review', checked: true },
      { text: 'Poster watermarking', checked: false },
      { text: 'Homepage hero slots', checked: false },
      { text: 'Dedicated curator', checked: false },
    ],
  },
  {
    tier: 'Showrunner',
    price: '₹299 / month',
    bestFor: 'Teams running multi-city Konkani shows',
    CTA: 'Upgrade visibility',
    benefits: [
      { text: 'Priority discovery placement', checked: true },
      { text: 'Poster watermarking + share kit', checked: true },
      { text: 'Spotlight in SoW newsletter', checked: true },
      { text: 'Fraud & document concierge', checked: true },
      { text: 'Homepage hero slots', checked: false },
      { text: 'Dedicated curator', checked: false },
    ],
  },
  {
    tier: 'Enterprise Promo',
    price: 'Custom campaign',
    bestFor: 'Festival tours & global promoters',
    CTA: 'Design a promo sprint',
    benefits: [
      { text: 'Dedicated curator dashboard', checked: true },
      { text: 'Regional SMS + email boosts', checked: true },
      { text: 'Verified artist matchmaking', checked: true },
      { text: 'Hero banner takeovers', checked: true },
      { text: 'Compliance/NOC liaison', checked: true },
      { text: 'API & white-label options', checked: true },
    ],
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-[#030303] text-white">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-orange-500/10 via-transparent to-transparent" />
        <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-20 text-center md:py-28">
          <p className="text-xs uppercase tracking-[0.5em] text-white/50">SoW pricing</p>
          <h1 className="text-3xl font-light leading-tight md:text-5xl">
            Publish, protect, and promote every Konkani show from a single scope.
          </h1>
          <p className="mx-auto max-w-3xl text-base text-white/70 md:text-lg">
            Start with the community layer for free. Scale into SoW-grade promo packs when you&apos;re ready for
            regional pushes, verified artist matchmaking, and compliance concierge.
          </p>
        </div>
      </section>

      <section className="relative z-10 mx-auto grid max-w-5xl grid-cols-1 gap-6 px-4 pb-24 md:grid-cols-3 md:px-8">
        {tiers.map((tier) => (
          <PricingCard key={tier.tier} {...tier} />
        ))}
      </section>

      <section className="bg-gradient-to-br from-[#101012] to-[#050505] px-4 py-20 md:px-8">
        <div className="mx-auto flex max-w-5xl flex-col gap-8 rounded-3xl border border-white/5 bg-white/5 px-8 py-12 text-center backdrop-blur-xl">
          <h2 className="text-2xl font-semibold md:text-3xl">Need a custom stack for a festival run?</h2>
          <p className="text-white/70">
            We build bespoke layers (ticketing, microsites, artist pods, promo wars) for state associations and
            diaspora collectives. Share your brief and we&apos;ll scope it inside the SoW pipeline.
          </p>
          <div className="flex flex-col justify-center gap-4 md:flex-row">
            <a
              href="mailto:hello@konkanishow.com"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-white/80"
            >
              Talk to the SoW team
            </a>
            <a
              href="/contact"
              className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Share a brief
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}



