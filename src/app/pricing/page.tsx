import { CheckCircle2, AlertTriangle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";

export const metadata = {
  title: "Pricing & Estimates | FlowFix Home Services",
  description:
    "Honest, transparent pricing for all plumbing and home repair services in Mumbai and Thane.",
};

export default function PricingPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Pricing & Estimates",
    description: "Honest, transparent pricing for plumbing services in Mumbai.",
  };

  const tiers = [
    {
      title: "Quick Fix",
      description:
        "Minor repairs and simple replacements that take under an hour.",
      includes: [
        "Leaking faucet repair",
        "Showerhead replacement",
        "Minor drain unblocking",
        "Toilet flapper replacement",
        "Hinge/Knob tightening",
      ],
    },
    {
      title: "Standard Repair",
      description:
        "Diagnosing and fixing moderate issues requiring specialized tools.",
      includes: [
        "Leak detection",
        "Main line drain snaking",
        "Pipe patch repair",
        "Water heater thermostat fix",
        "Medium carpentry fixes",
      ],
    },
    {
      title: "Installation & Upgrade",
      description:
        "Major installations, replacements, and complete renovations.",
      includes: [
        "New bathroom fittings",
        "Overhead water tank installation",
        "Full pipe replacement",
        "Sewer line excavation",
        "Complete health-check",
      ],
    },
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <section className="bg-slate-50 py-16 md:py-24 border-b">
        <div className="container max-w-[1200px] mx-auto px-4 text-center space-y-6">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900">
            Transparent Pricing
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto">
            We believe in honest, upfront pricing. Our service categories below
            give you an idea of what to expect, but we always provide a firm
            quote before starting any work.
          </p>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container max-w-[1200px] mx-auto px-4">
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 mb-12 flex items-start max-w-4xl mx-auto">
            <AlertTriangle className="text-amber-500 w-6 h-6 mr-4 shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-amber-900 mb-2">
                Important Disclaimer regarding Pricing:
              </h3>
              <p className="text-amber-800/90 text-sm leading-relaxed">
                We do not list fixed prices online because every home and
                plumbing system is unique. The final cost of any repair or
                installation depends heavily on the on-site inspection, the
                complexity of the hidden issue, and the specific materials or
                spare parts required. Our technicians will inspect the problem
                and provide a detailed, written estimate before any work begins.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {tiers.map((tier) => (
              <div
                key={tier.title}
                className="bg-white border rounded-2xl p-8 shadow-sm flex flex-col hover:shadow-md transition-shadow"
              >
                <h2 className="text-2xl font-bold mb-4">{tier.title}</h2>
                <p className="text-muted-foreground mb-8 min-h-[48px]">
                  {tier.description}
                </p>
                <div className="space-y-4 flex-1">
                  <h4 className="font-semibold text-sm uppercase tracking-wider text-slate-500">
                    Includes:
                  </h4>
                  <ul className="space-y-3">
                    {tier.includes.map((item, idx) => (
                      <li key={idx} className="flex items-start">
                        <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mr-3" />
                        <span className="text-slate-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Button className="w-full mt-8 h-12" asChild>
                  <Link href={`/contact?service=${tier.title}`}>
                    Request Quote
                  </Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary text-primary-foreground text-center">
        <div className="container max-w-[1200px] mx-auto px-4 space-y-6">
          <h2 className="text-3xl font-bold">Need an immediate estimate?</h2>
          <p className="text-xl max-w-2xl mx-auto text-primary-foreground/90">
            Call us directly. Describe your problem, and our technicians can
            give you a rough estimate over the phone.
          </p>
          <Button
            size="lg"
            variant="destructive"
            className="h-14 px-8 mt-4 text-lg"
            asChild
          >
            <a href="tel:+919876543210">
              <Phone className="mr-2 h-5 w-5" /> Speak to a Technician Now
            </a>
          </Button>
        </div>
      </section>
    </>
  );
}
