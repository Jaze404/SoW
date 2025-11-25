import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const tiers = [
  {
    name: "Launch",
    price: "$48",
    cadence: "per seat / mo",
    tagline: "Perfect for emerging SaaS teams shipping weekly.",
    features: ["AI hero generator", "50 published pages", "Native integrations", "2 workspaces"],
  },
  {
    name: "Scale",
    price: "$320",
    cadence: "per seat / mo",
    tagline: "For growth teams orchestrating multi-market launches.",
    features: ["Unlimited pages", "Audience personalization", "Advanced analytics", "Priority support"],
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    cadence: "annual agreement",
    tagline: "Security, governance, and white-glove onboarding for global orgs.",
    features: ["SOC 2 + SSO/SAML", "Dedicated CSM", "Multi-region hosting", "Onsite enablement"],
  },
];

export function PricingPreviewSection() {
  return (
    <section className="bg-slate-950 py-24 text-white">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-indigo-300">
            Pricing
          </p>
          <h2 className="text-3xl font-semibold sm:text-4xl">One platform, three ways to grow.</h2>
          <p className="text-lg text-slate-300">
            Switch plans anytime. Usage-based add-ons billed only when activated.
          </p>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {tiers.map((tier) => (
            <Card
              key={tier.name}
              className={`flex flex-col gap-6 border-white/10 bg-white/5 p-8 backdrop-blur ${
                tier.highlighted ? "ring-2 ring-indigo-400" : ""
              }`}
            >
              <div className="space-y-3">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-300">{tier.name}</p>
                <div className="flex items-baseline gap-2">
                  <p className="text-4xl font-semibold">{tier.price}</p>
                  <p className="text-sm text-slate-400">{tier.cadence}</p>
                </div>
                <p className="text-slate-300">{tier.tagline}</p>
              </div>
              <ul className="space-y-2 text-sm text-slate-200">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button
                variant={tier.highlighted ? "default" : "secondary"}
                className={`rounded-full ${tier.highlighted ? "" : "bg-white/10 text-white hover:bg-white/20"}`}
              >
                {tier.highlighted ? "Start scale trial" : "Talk to sales"}
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}



