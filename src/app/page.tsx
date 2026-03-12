import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Phone,
  MessageCircle,
  Clock,
  ShieldCheck,
  CreditCard,
  Zap,
  Wrench,
  Droplet,
  Bath,
  Settings,
  Home as HomeIcon,
  Star,
} from "lucide-react";
import ServiceCard from "@/components/ui/ServiceCard";
import BookingForm from "@/components/forms/BookingForm";
import JsonLd from "@/components/JsonLd";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: "FlowFix Home Services",
    image: "https://flowfix.com/logo.png",
    "@id": "https://flowfix.com",
    url: "https://flowfix.com",
    telephone: "+919876543210",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Thane West",
      addressLocality: "Thane",
      addressRegion: "Maharashtra",
      postalCode: "400601",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 19.1973,
      longitude: 72.9644,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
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
      description:
        "Complete bathroom renovations and new fixture installations.",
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
      href: "/services",
      icon: <HomeIcon className="w-6 h-6" />,
    },
  ];

  return (
    <>
      <JsonLd data={jsonLd} />

      {/* HERO SECTION */}
      <section className="relative bg-slate-50 border-b overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 pattern-grid-lg"></div>
        <div className="container max-w-[1200px] mx-auto px-4 py-20 md:py-32 relative z-10">
          <div className="max-w-3xl space-y-8">
            <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 leading-tight">
              Emergency Plumbing & Home Repairs —{" "}
              <span className="text-primary">
                Quick Response, Honest Pricing
              </span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed">
              From leaking pipes to complete bathroom installations, FlowFix
              delivers reliable service across Mumbai and Thane with trained
              professionals and transparent estimates.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
              <Button
                size="lg"
                variant="destructive"
                className="w-full sm:w-auto text-lg h-14 px-8"
                asChild
              >
                <a href="tel:+919876543210">
                  <Phone className="mr-2 h-5 w-5" />
                  Emergency Call
                </a>
              </Button>
              <Button
                size="lg"
                className="w-full sm:w-auto text-lg h-14 px-8"
                asChild
              >
                <Link href="#book">Book Service</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto text-lg h-14 px-8 border-green-500 text-green-600 hover:bg-green-50 hover:text-green-700"
                asChild
              >
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle className="mr-2 h-5 w-5" />
                  WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP SECTION */}
      <section className="bg-primary text-primary-foreground py-8">
        <div className="container max-w-[1200px] mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-x divide-primary-foreground/20">
            <div className="flex flex-col items-center justify-center space-y-2 px-4">
              <Clock className="h-8 w-8 text-secondary mb-2" />
              <span className="font-semibold">24/7 Emergency Support</span>
            </div>
            <div className="flex flex-col items-center justify-center space-y-2 px-4">
              <ShieldCheck className="h-8 w-8 text-secondary mb-2" />
              <span className="font-semibold">Certified Technicians</span>
            </div>
            <div className="flex flex-col items-center justify-center space-y-2 px-4">
              <CreditCard className="h-8 w-8 text-secondary mb-2" />
              <span className="font-semibold">Transparent Pricing</span>
            </div>
            <div className="flex flex-col items-center justify-center space-y-2 px-4">
              <Zap className="h-8 w-8 text-secondary mb-2" />
              <span className="font-semibold">Same-Day Service</span>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES GRID SECTION */}
      <section className="py-20 bg-background">
        <div className="container max-w-[1200px] mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold">
              Our Professional Services
            </h2>
            <p className="text-muted-foreground text-lg">
              We handle everything from minor repairs to major installations
              with guaranteed quality.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section className="py-20 bg-slate-50 border-t border-b">
        <div className="container max-w-[1200px] mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold">How It Works</h2>
            <p className="text-muted-foreground text-lg">
              Four simple steps to get your home back in working order.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: "Call or Book Online",
                desc: "Reach out to us via phone, WhatsApp, or our booking form.",
              },
              {
                step: "2",
                title: "Technician Visit & Diagnosis",
                desc: "Our expert arrives promptly to inspect and diagnose the issue.",
              },
              {
                step: "3",
                title: "Transparent Quote",
                desc: "We provide a clear upfront estimate with no hidden charges.",
              },
              {
                step: "4",
                title: "Repair & Quality Check",
                desc: "We fix the problem efficiently and ensure everything works perfectly.",
              },
            ].map((item, index) => (
              <div
                key={item.step}
                className="relative flex flex-col items-center text-center space-y-4"
              >
                <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold z-10 shadow-lg">
                  {item.step}
                </div>
                {index !== 3 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-[2px] bg-primary/20"></div>
                )}
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE FLOWFIX SECTION */}
      <section className="py-20 bg-background">
        <div className="container max-w-[1200px] mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2 space-y-8">
              <h2 className="text-3xl md:text-4xl font-bold">
                Why Choose FlowFix?
              </h2>
              <p className="text-lg text-muted-foreground">
                We are committed to delivering the highest quality plumbing and
                home repair services. Here is why thousands of homes trust us:
              </p>
              <ul className="space-y-4">
                {[
                  "No hidden charges",
                  "Fast response time",
                  "Professional tools & equipment",
                  "Clean & respectful service team",
                  "Service warranty on select repairs",
                ].map((point, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <CheckCircle className="text-secondary w-6 h-6 flex-shrink-0" />
                    <span className="font-medium text-lg">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:w-1/2 w-full">
              <div className="relative aspect-square md:aspect-video lg:aspect-square bg-slate-200 rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1581561515458-3e5f472017ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                  alt="Professional Plumber"
                  className="object-cover w-full h-full"
                />
                <div className="absolute inset-0 bg-primary/10 mix-blend-multiply"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="py-20 bg-slate-50 border-t">
        <div className="container max-w-[1200px] mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              What Our Clients Say
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                text: "Had a massive pipe leak at 2 AM. FlowFix arrived within an hour, stopped the flooding, and fixed it quietly without waking up the whole building. Highly recommended for Thane residents.",
                author: "Rajesh Joshi",
                location: "Thane West",
              },
              {
                text: "Transparent pricing exactly as promised. The technicians wore shoe covers, cleaned up the mess after installing the new bathroom fittings, and were very polite.",
                author: "Priya Deshmukh",
                location: "Dombivli",
              },
              {
                text: "I was struggling with low water pressure for months. Their leak detection tech found a block in minutes. Very professional and equipped with modern tools.",
                author: "Vikram Singh",
                location: "Navi Mumbai",
              },
            ].map((t, idx) => (
              <div
                key={idx}
                className="bg-white p-8 rounded-2xl shadow-sm border space-y-6"
              >
                <div className="flex space-x-1 text-yellow-400">
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                </div>
                <p className="italic text-slate-600">"{t.text}"</p>
                <div>
                  <p className="font-bold">{t.author}</p>
                  <p className="text-sm text-muted-foreground">{t.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICE AREAS SECTION */}
      <section className="py-20 bg-primary text-primary-foreground text-center">
        <div className="container max-w-[1200px] mx-auto px-4 space-y-8">
          <h2 className="text-3xl md:text-4xl font-bold">Areas We Serve</h2>
          <p className="text-lg md:text-xl text-primary-foreground/80 max-w-3xl mx-auto">
            Our technicians are strategically located to provide rapid response
            across:
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-xl font-medium mt-8">
            <span className="px-6 py-2 bg-primary-foreground/10 rounded-full">
              Thane
            </span>
            <span className="px-6 py-2 bg-primary-foreground/10 rounded-full">
              Dombivli
            </span>
            <span className="px-6 py-2 bg-primary-foreground/10 rounded-full">
              Kalyan
            </span>
            <span className="px-6 py-2 bg-primary-foreground/10 rounded-full">
              Navi Mumbai
            </span>
            <span className="px-6 py-2 bg-primary-foreground/10 rounded-full">
              Mulund
            </span>
          </div>
        </div>
      </section>

      {/* BOOKING FORM SECTION */}
      <section id="book" className="py-20 bg-background">
        <div className="container max-w-[1200px] mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-3xl md:text-4xl font-bold">Book a Service</h2>
              <p className="text-muted-foreground text-lg">
                Fill out the form below and we will get back to you immediately
                to confirm your appointment.
              </p>
            </div>
            <div className="bg-white p-8 md:p-10 rounded-2xl shadow-xl border">
              <BookingForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

// Simple missing CheckCircle icon for Why Choose Us
function CheckCircle(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}
