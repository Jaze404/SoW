const metrics = [
  { label: "Artists & crews on waitlist", value: "860+" },
  { label: "Verified cultural partners", value: "120" },
  { label: "Regions mapped for launch", value: "12" },
  { label: "Avg. approval turnaround", value: "18 hrs" },
];

export function MetricsSection() {
  return (
    <section className="bg-[#08090b] py-20">
      <div className="mx-auto max-w-5xl px-6">
        <div className="rounded-3xl border border-orange-500/30 bg-gradient-to-br from-black via-[#0b0b0f] to-[#1a120e] p-10 shadow-[0_20px_80px_rgba(0,0,0,0.6)]">
          <div className="grid grid-cols-2 gap-8 text-center sm:grid-cols-4">
            {metrics.map((metric) => (
              <div key={metric.label} className="space-y-3">
                <p className="text-3xl font-semibold text-orange-200 sm:text-4xl">
                  {metric.value}
                </p>
                <p className="text-xs uppercase tracking-[0.35em] text-slate-400">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

