import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import JsonLd from "@/components/JsonLd";

export const metadata = {
  title: "Frequently Asked Questions | FlowFix Home Services",
  description:
    "Find answers to common questions about our plumbing services, pricing, and availability.",
};

export default function FAQPage() {
  const faqs = [
    {
      q: "Do you provide 24/7 service?",
      a: "Yes, we provide 24/7 emergency repair services for critical plumbing issues like burst pipes, major leaks, and overflowing drains across our primary service areas.",
    },
    {
      q: "How quickly can a technician arrive?",
      a: "For emergency calls within Thane, Dombivli, and Kalyan, our technicians typically arrive within 45 to 60 minutes. Standard bookings usually happen on the same day or scheduled at your convenience.",
    },
    {
      q: "Do you charge inspection fees?",
      a: "We charge a nominal diagnostic fee to cover travel and inspection time. However, if you proceed with the repair work with us, this inspection fee is completely waived and adjusted into the final bill.",
    },
    {
      q: "Are parts included in the estimate?",
      a: "Our estimates clearly separate the cost of labor from the cost of materials. We use high-quality, branded parts, but if you prefer to purchase the parts yourself, we are happy to charge only for labor.",
    },
    {
      q: "Do you provide a warranty on repairs?",
      a: "Yes, we provide a 30-day service warranty on minor repairs and up to a 1-year warranty on major new installations (like bathroom fittings or water tanks), excluding material defects covered by the manufacturer.",
    },
    {
      q: "What payment methods do you accept?",
      a: "We accept UPI (Google Pay, PhonePe, Paytm), credit/debit cards, and cash upon completion of the service. Bank transfers are also accepted for larger commercial projects.",
    },
    {
      q: "Can I schedule an advance booking?",
      a: "Absolutely. You can schedule non-emergency services days or even weeks in advance using our online booking form or via a phone call.",
    },
    {
      q: "Do you handle apartment society permissions?",
      a: "While the homeowner is primarily responsible for obtaining formal permissions from the housing society, our technicians are well-behaved and carry ID cards to smoothly comply with all society entry and security protocols.",
    },
    {
      q: "What areas exactly do you serve?",
      a: "We currently serve Thane West, Thane East, Mulund, Bhandup, Navi Mumbai (Airoli to Vashi), Dombivli, and Kalyan areas. If you are slightly outside these bounds, call us to check availability.",
    },
    {
      q: "How do I prevent plumbing emergencies?",
      a: "Avoid pouring grease down the kitchen sink, use drain catchers for hair in showers, never flush sanitary products, and schedule an annual plumbing inspection to catch hidden leaks early.",
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <section className="bg-slate-50 py-16 md:py-24 border-b">
        <div className="container max-w-[1200px] mx-auto px-4 text-center space-y-6">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900">
            Frequently Asked Questions
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto">
            Everything you need to know about our services, pricing, and
            process.
          </p>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container max-w-[800px] mx-auto px-4">
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-white border rounded-xl px-6"
              >
                <AccordionTrigger className="text-left font-semibold text-lg py-6 hover:no-underline hover:text-primary">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-slate-600 text-base leading-relaxed pb-6">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </>
  );
}
