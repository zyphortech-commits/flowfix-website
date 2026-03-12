import ServiceCard from "@/components/ui/ServiceCard";
import { Button } from "@/components/ui/button";
import {
  Phone,
  Wrench,
  Droplet,
  Zap,
  Bath,
  Settings,
  Home,
} from "lucide-react";

export const metadata = {
  title: "Our Plumbing & Repair Services | FlowFix Home Services",
  description:
    "Explore our wide range of professional plumbing and home repair services in Mumbai and Thane.",
};

const services = [
  {
    title: "Plumbing Repairs",
    description: "Fast fixes for leaks, broken pipes, and faulty fixtures.",
    href: "/services/plumbing-repairs",
    icon: <Wrench className="w-6 h-6" />,
  },
  {
    title: "Leak Detection",
    description:
      "Advanced equipment to find and fix hidden water leaks quickly.",
    href: "/services/leak-detection",
    icon: <Droplet className="w-6 h-6" />,
  },
  {
    title: "Drain Cleaning",
    description:
      "Effective solutions for clogged sink drains and main sewer lines.",
    href: "/services/drain-cleaning",
    icon: <Zap className="w-6 h-6" />,
  },
  {
    title: "Bathroom Installation",
    description: "Complete bathroom renovations and new fixture installations.",
    href: "/services/bathroom-installation",
    icon: <Bath className="w-6 h-6" />,
  },
  {
    title: "Water Tank Installation",
    description: "Expert overhead and underground water tank setup.",
    href: "/services/water-tank-installation",
    icon: <Settings className="w-6 h-6" />,
  },
  {
    title: "General Home Repairs",
    description: "Reliable repair services for everyday home maintenance.",
    href: "/services/general-repairs",
    icon: <Home className="w-6 h-6" />,
  },
];

export default function ServicesPage() {
  return (
    <div>
      <section className="bg-slate-50 py-16 md:py-24 border-b">
        <div className="container max-w-[1200px] mx-auto px-4 text-center space-y-6">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900">
            Our Services
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto">
            Professional plumbing and repair solutions tailored for homes and
            businesses. Quality workmanship guaranteed.
          </p>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container max-w-[1200px] mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary text-primary-foreground py-16">
        <div className="container max-w-[1200px] mx-auto px-4 text-center space-y-8">
          <h2 className="text-3xl font-bold">Have an Emergency?</h2>
          <p className="text-xl max-w-2xl mx-auto text-primary-foreground/90">
            Don't let a plumbing disaster ruin your day. Our teams are available
            24/7 for immediate dispatch to your location.
          </p>
          <div className="flex justify-center gap-4">
            <Button
              size="lg"
              variant="destructive"
              className="h-14 px-8 text-lg"
              asChild
            >
              <a href="tel:+919876543210">
                <Phone className="mr-2 h-5 w-5" /> Call Now +91 98765 43210
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
