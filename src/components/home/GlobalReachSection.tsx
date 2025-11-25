const regions = [
  { name: "India", cities: "Goa, Karavali, Mumbai, Kerala" },
  { name: "Middle East", cities: "UAE, Oman, Qatar, Bahrain" },
  { name: "Western circuit", cities: "USA, UK, Canada, Australia" },
  { name: "Anywhere", cities: "Diaspora hubs with active Konkani communities" },
];

export function GlobalReachSection() {
  return (
    <section className="bg-black py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-4 text-left">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-400">Global coverage</p>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">Built for the entire Konkani diaspora.</h2>
          <p className="text-lg text-slate-300">
            Filters, outreach, and moderation teams are configured for every geography mentioned in the Scope of Work so regional nuances are respected.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {regions.map((region) => (
            <div key={region.name} className="rounded-2xl border border-white/10 bg-gradient-to-r from-[#0f0f12] to-[#1b0d07] p-6">
              <p className="text-sm uppercase tracking-[0.35em] text-orange-300">{region.name}</p>
              <p className="mt-3 text-xl font-semibold text-white">{region.cities}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}



