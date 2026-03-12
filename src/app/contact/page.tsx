import { Phone, Mail, MapPin, Clock } from "lucide-react";
import BookingForm from "@/components/forms/BookingForm";
import JsonLd from "@/components/JsonLd";

export const metadata = {
  title: "Contact Us & Book Service | FlowFix Home Services",
  description:
    "Get in touch with FlowFix for 24/7 plumbing repairs in Mumbai and Thane.",
};

export default function ContactPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    mainEntity: {
      "@type": "LocalBusiness",
      name: "FlowFix Home Services",
      telephone: "+919876543210",
      email: "support@flowfix.com",
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+919876543210",
        contactType: "customer service",
        availableLanguage: ["English", "Hindi", "Marathi"],
      },
    },
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <section className="bg-slate-50 py-16 md:py-24 border-b">
        <div className="container max-w-[1200px] mx-auto px-4 text-center space-y-6">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900">
            Contact Us
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto">
            Need emergency repairs or want to schedule an installation? We are
            here to help.
          </p>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container max-w-[1200px] mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-16">
            <div className="lg:w-1/3 space-y-8">
              <div>
                <h2 className="text-2xl font-bold mb-6">Get In Touch</h2>
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mr-4 shrink-0">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg">Call Us (24/7)</h4>
                      <a
                        href="tel:+919876543210"
                        className="text-slate-600 hover:text-primary transition-colors text-lg"
                      >
                        +91 98765 43210
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mr-4 shrink-0">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg">Email Us</h4>
                      <a
                        href="mailto:support@flowfix.com"
                        className="text-slate-600 hover:text-primary transition-colors text-lg"
                      >
                        support@flowfix.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mr-4 shrink-0">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg">Service Areas</h4>
                      <p className="text-slate-600 text-lg">
                        Thane, Dombivli, Kalyan, Navi Mumbai, Mulund
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mr-4 shrink-0">
                      <Clock className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg">Office Hours</h4>
                      <p className="text-slate-600 text-lg">
                        24/7 Emergency Dispatch
                        <br />
                        Mon-Sun: 8:00 AM - 9:00 PM
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:w-2/3">
              <div className="bg-white p-8 md:p-10 rounded-2xl shadow-xl border relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-[100px] -z-10"></div>
                <h3 className="text-2xl font-bold mb-6">
                  Book an Appointment Online
                </h3>
                <BookingForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
