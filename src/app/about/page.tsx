import Link from "next/link";
import { Button } from "@/components/ui/button";
import JsonLd from "@/components/JsonLd";

export const metadata = {
  title: "About Us | FlowFix Home Services",
  description:
    "Learn about our mission, team standards, and why FlowFix is the most trusted repair service in Mumbai.",
};

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    mainEntity: {
      "@type": "LocalBusiness",
      name: "FlowFix Home Services",
      description: "Professional plumbing and home repair services.",
    },
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <section className="bg-slate-50 py-16 md:py-24 border-b">
        <div className="container max-w-[1200px] mx-auto px-4 text-center space-y-6">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900">
            About FlowFix
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto">
            Restoring peace of mind to Mumbai and Thane homeowners, one repair
            at a time.
          </p>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container max-w-[1200px] mx-auto px-4 space-y-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold">Our Story</h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                FlowFix was born out of a simple frustration: finding a
                reliable, punctual, and transparent plumber in Mumbai was
                incredibly difficult. In 2018, we set out to change that by
                building a company based on professionalism, rapid response
                times, and honest communication.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed">
                Today, we serve thousands of households across Thane, Dombivli,
                Kalyan, and Navi Mumbai. We've grown from a single van to a
                dedicated fleet of fully-equipped rapid response vehicles.
              </p>
            </div>
            <div className="bg-slate-200 rounded-2xl aspect-video md:aspect-square overflow-hidden shadow-lg relative">
              <img
                src="https://images.unsplash.com/photo-1542013936693-884638332954?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="FlowFix Team"
                className="object-cover w-full h-full"
              />
            </div>
          </div>

          <div className="bg-primary/5 rounded-3xl p-8 md:p-12 text-center max-w-4xl mx-auto space-y-6">
            <h2 className="text-3xl font-bold text-primary">Our Mission</h2>
            <p className="text-xl italic text-slate-700 leading-relaxed">
              "To provide immediate relief to homeowners facing plumbing and
              repair emergencies, ensuring their homes remain safe, dry, and
              fully functional through expert craftsmanship and unwavering
              integrity."
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="bg-slate-200 rounded-2xl aspect-video md:aspect-[4/3] overflow-hidden shadow-lg order-2 md:order-1 relative">
              <img
                src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Lead Technician"
                className="object-cover w-full h-full"
              />
            </div>
            <div className="space-y-6 order-1 md:order-2">
              <h2 className="text-3xl font-bold">Meet Our Lead Technician</h2>
              <h3 className="text-xl text-primary font-semibold">
                Amit Mhatre
              </h3>
              <p className="text-lg text-slate-600 leading-relaxed">
                With over 15 years of deep industrial and residential plumbing
                experience, Amit leads our field training. His philosophy is
                simple: measure twice, cut once, and always leave the workspace
                cleaner than you found it. He ensures every FlowFix technician
                meets our rigorous technical and behavioral standards.
              </p>
            </div>
          </div>

          <div className="text-center space-y-12">
            <h2 className="text-3xl font-bold">Our Team Standards</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "Punctuality",
                  desc: "We respect your time. If we say we will be there at 10 AM, we will be there.",
                },
                {
                  title: "Cleanliness",
                  desc: "We wear shoe covers and use drop cloths. You will not have to clean up after us.",
                },
                {
                  title: "Transparency",
                  desc: "No jargon, no hidden fees. We explain the problem and the cost clearly before starting.",
                },
              ].map((std) => (
                <div
                  key={std.title}
                  className="bg-white border rounded-xl p-8 shadow-sm"
                >
                  <h3 className="text-xl font-bold text-primary mb-4">
                    {std.title}
                  </h3>
                  <p className="text-slate-600">{std.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-primary text-primary-foreground py-16 text-center">
        <div className="container max-w-[1200px] mx-auto px-4 space-y-6">
          <h2 className="text-3xl font-bold">
            Experience the FlowFix Difference
          </h2>
          <Button
            size="lg"
            variant="secondary"
            className="h-14 px-8 mt-4 text-lg"
            asChild
          >
            <Link href="/contact">Book a Service Now</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
