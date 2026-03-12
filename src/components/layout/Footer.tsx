import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t bg-slate-50">
      <div className="container max-w-[1200px] mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand & About */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-primary">FlowFix</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Fast, Reliable Plumbing & Home Repairs — When You Need It Most.
              Serving Mumbai & Thane with transparent pricing and expert
              technicians.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/about" className="hover:text-primary">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-primary">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-primary">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/resources" className="hover:text-primary">
                  Blog & Resources
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Our Services</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link
                  href="/services/plumbing-repairs"
                  className="hover:text-primary"
                >
                  Plumbing Repairs
                </Link>
              </li>
              <li>
                <Link
                  href="/services/leak-detection"
                  className="hover:text-primary"
                >
                  Leak Detection
                </Link>
              </li>
              <li>
                <Link
                  href="/services/bathroom-installation"
                  className="hover:text-primary"
                >
                  Bathroom Installation
                </Link>
              </li>
              <li>
                <Link
                  href="/services/drain-cleaning"
                  className="hover:text-primary"
                >
                  Drain Cleaning
                </Link>
              </li>
              <li>
                <Link
                  href="/services/water-tank-installation"
                  className="hover:text-primary"
                >
                  Water Tank Installation
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Areas */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Contact & Areas</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start">
                <MapPin className="h-4 w-4 mr-2 mt-0.5 shrink-0 text-primary" />
                <span>
                  Serving Thane, Dombivli, Kalyan, Navi Mumbai, Mulund
                </span>
              </li>
              <li className="flex items-center">
                <Phone className="h-4 w-4 mr-2 shrink-0 text-primary" />
                <a href="tel:+919876543210" className="hover:text-primary">
                  +91 98765 43210 (24/7)
                </a>
              </li>
              <li className="flex items-center">
                <Mail className="h-4 w-4 mr-2 shrink-0 text-primary" />
                <a
                  href="mailto:support@flowfix.com"
                  className="hover:text-primary"
                >
                  support@flowfix.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()} FlowFix Home Services. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
