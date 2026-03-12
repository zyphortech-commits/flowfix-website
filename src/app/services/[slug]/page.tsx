import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Phone, CheckCircle2, Clock } from "lucide-react";
import Link from "next/link";

const servicesData = {
  "plumbing-repairs": {
    title: "Professional Plumbing Repairs",
    description:
      "Expert repair services for all your plumbing issues, preventing water damage and restoring your home’s functionality.",
    overview:
      "From a dripping faucet that keeps you awake at night to a burst pipe that threatens your property, our plumbing repair services cover everything. We deploy fully equipped technicians to address issues promptly and permanently.",
    commonProblems: [
      "Leaking or dripping faucets",
      "Running toilets",
      "Low water pressure",
      "Burst pipes",
      "Faulty water heaters",
    ],
    process: [
      "Thorough inspection of the reported issue",
      "Isolation of water supply if necessary to prevent further damage",
      "Detailed explanation of the problem and proposed solution",
      "Execution of repair using high-quality replacement parts",
      "Post-repair testing to ensure system integrity",
    ],
    time: "1 to 3 hours",
  },
  "leak-detection": {
    title: "Advanced Leak Detection",
    description:
      "Non-destructive leak detection using state-of-the-art acoustic and thermal imaging equipment.",
    overview:
      "Hidden leaks can cause catastrophic structural damage and massive utility bills if left unchecked. Our advanced leak detection service finds the exact source of hidden water leaks behind walls or under floors without unnecessary demolition.",
    commonProblems: [
      "Unexplained high water bills",
      "Damp patches on walls or ceilings",
      "Musty odors",
      "Sound of running water when fixtures are off",
    ],
    process: [
      "Initial visual inspection of the property",
      "Use of acoustic listening devices to trace water flow",
      "Thermal imaging to identify moisture pockets behind structures",
      "Pinpointing the exact leak location",
      "Providing a detailed repair plan",
    ],
    time: "2 to 4 hours",
  },
  "drain-cleaning": {
    title: "Professional Drain Cleaning",
    description:
      "Powerful clearing of stubborn blockages in sinks, showers, and main sewer lines.",
    overview:
      "A clogged drain is more than a nuisance; it is a health hazard. We use professional-grade drain snakes and hydro-jetting equipment to clear severe blockages and clean the inner walls of your pipes.",
    commonProblems: [
      "Slow draining sinks or tubs",
      "Gurgling sounds from drains",
      "Foul odors emitting from pipes",
      "Water backing up out of drains",
    ],
    process: [
      "Camera inspection of the pipe to identify the blockage type",
      "Selection of appropriate clearing method (snaking or hydro-jetting)",
      "Clearing the blockage and cleaning the pipe walls",
      "Final camera inspection to verify complete clearing",
      "Application of bio-friendly drain treatments if required",
    ],
    time: "1 to 2 hours",
  },
  "bathroom-installation": {
    title: "Complete Bathroom Installation",
    description:
      "Seamless installation of bathroom fixtures, piping, and complete renovations.",
    overview:
      "Whether you are upgrading a single vanity or completely gutting and renovating your bathroom, our expert plumbers ensure all water and waste lines are correctly installed for long-lasting, leak-free performance.",
    commonProblems: [
      "Outdated fixtures needing replacement",
      "Poor water pressure in showers",
      "Leaking bathtubs or shower pans",
      "Improperly pitched drainage",
    ],
    process: [
      "Consultation and measurement of the space",
      "Safe removal of old fixtures and capping of lines",
      "Rough-in plumbing for new layout (if altering design)",
      "Installation of new tubs, showers, toilets, and sinks",
      "Comprehensive leak testing and flow pressure checks",
    ],
    time: "1 to 3 days (depending on scope)",
  },
  "water-tank-installation": {
    title: "Water Tank Installation & Servicing",
    description:
      "Expert installation and maintenance of overhead syntax tanks and underground reservoirs.",
    overview:
      "A reliable water supply is crucial in Mumbai/Thane. We install, repair, and replace residential and commercial water tanks, ensuring proper float valve operation, overflow prevention, and secure piping connections.",
    commonProblems: [
      "Overflowing tanks",
      "Faulty float/ball valves",
      "Cracks or leaks in the tank body",
      "Low pressure from gravity feed",
    ],
    process: [
      "Sizing assessment based on household daily usage",
      "Preparation of a level, load-bearing base",
      "Hoisting and positioning of the new tank",
      "Connection to main supply lines and distribution pipes",
      "Installation and calibration of automated level controllers",
    ],
    time: "4 to 8 hours",
  },
  "general-repairs": {
    title: "General Home Repairs",
    description:
      "Versatile handyman and repair services to keep your home in top condition.",
    overview:
      "In addition to specialized plumbing, FlowFix provides reliable general repair services. From fixing broken hinges to aligning doors and minor carpentry fixes, our team handles those nagging household issues efficiently.",
    commonProblems: [
      "Stuck or misaligned doors",
      "Broken cabinet hardware",
      "Loose wall fixtures",
      "Minor tiling repairs",
      "Sealing gaps around windows/doors",
    ],
    process: [
      "Assessment of the repair requirements",
      "Procurement of matching hardware or materials",
      "Precision repair or replacement of the faulty component",
      "Alignment and adjustment",
      "Cleanup of the work area",
    ],
    time: "1 to 4 hours",
  },
};

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}) {
  const service = servicesData[params.slug as keyof typeof servicesData];
  if (!service) return { title: "Service Not Found | FlowFix" };

  return {
    title: `${service.title} | FlowFix Home Services`,
    description: service.description,
  };
}

export default function ServiceDetail({
  params,
}: {
  params: { slug: string };
}) {
  const service = servicesData[params.slug as keyof typeof servicesData];

  if (!service) {
    notFound();
  }

  return (
    <div>
      {/* HEADER */}
      <section className="bg-slate-50 py-16 md:py-24 border-b">
        <div className="container max-w-[1200px] mx-auto px-4">
          <div className="max-w-3xl space-y-4">
            <Link
              href="/services"
              className="text-sm font-medium text-primary hover:underline mb-4 inline-block"
            >
              &larr; Back to all services
            </Link>
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900">
              {service.title}
            </h1>
            <p className="text-lg md:text-xl text-slate-600">
              {service.description}
            </p>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="py-16 bg-background">
        <div className="container max-w-[1200px] mx-auto px-4 flex flex-col lg:flex-row gap-12">
          <div className="lg:w-2/3 space-y-12">
            <div>
              <h2 className="text-2xl font-bold mb-4">Overview</h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                {service.overview}
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4">
                Common Problems We Fix
              </h2>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {service.commonProblems.map((prob, idx) => (
                  <li key={idx} className="flex items-start">
                    <CheckCircle2 className="w-6 h-6 text-secondary shrink-0 mr-3" />
                    <span className="text-slate-700">{prob}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4">Our Repair Process</h2>
              <div className="space-y-6 relative border-l-2 border-primary/20 ml-3">
                {service.process.map((step, idx) => (
                  <div key={idx} className="relative pl-8">
                    <div className="absolute w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-bold -left-[13px] top-0 ring-4 ring-white">
                      {idx + 1}
                    </div>
                    <p className="text-lg text-slate-700 pt-0.5">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:w-1/3">
            <div className="bg-slate-50 p-8 rounded-2xl border sticky top-24 space-y-6">
              <h3 className="text-xl font-bold border-b pb-4">
                Service Details
              </h3>

              <div className="flex items-center text-slate-600">
                <Clock className="w-5 h-5 mr-3 text-primary" />
                <span>
                  <strong className="text-slate-900">Est. Time:</strong>{" "}
                  {service.time}
                </span>
              </div>

              <div className="bg-primary/10 p-4 rounded-lg">
                <p className="text-sm text-primary font-medium">
                  Note: Final pricing depends on inspection and materials
                  required. We always provide an upfront quote before starting
                  work.
                </p>
              </div>

              <div className="pt-4 space-y-4">
                <Button className="w-full text-lg h-12" asChild>
                  <Link href={`/contact?service=${params.slug}`}>
                    Book This Service
                  </Link>
                </Button>
                <Button
                  variant="destructive"
                  className="w-full text-lg h-12"
                  asChild
                >
                  <a href="tel:+919876543210">
                    <Phone className="mr-2 h-5 w-5" /> Emergency Call
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
