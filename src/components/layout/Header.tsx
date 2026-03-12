import Link from "next/link";
import { Phone, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function Header() {
  const navLinks = [
    { name: "Services", href: "/services" },
    { name: "Pricing", href: "/pricing" },
    { name: "About", href: "/about" },
    { name: "FAQ", href: "/faq" },
    { name: "Resources", href: "/resources" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container max-w-[1200px] mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <span className="text-xl font-bold text-primary">FlowFix</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="transition-colors hover:text-primary text-foreground/80"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center space-x-4">
          <div className="hidden sm:flex items-center space-x-2">
            <Button variant="destructive" asChild className="hidden lg:flex">
              <a href="tel:+919876543210">
                <Phone className="mr-2 h-4 w-4" />
                Emergency Call
              </a>
            </Button>
            <Button asChild>
              <Link href="/contact">Book Service</Link>
            </Button>
          </div>

          {/* Mobile Phone CTA always visible */}
          <Button
            variant="destructive"
            size="icon"
            asChild
            className="lg:hidden rounded-full"
          >
            <a href="tel:+919876543210">
              <Phone className="h-4 w-4" />
              <span className="sr-only">Emergency Call</span>
            </a>
          </Button>

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <nav className="flex flex-col space-y-4 mt-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="text-lg font-medium hover:text-primary"
                  >
                    {link.name}
                  </Link>
                ))}
                <div className="pt-4 flex flex-col space-y-2">
                  <Button
                    variant="destructive"
                    asChild
                    className="w-full justify-start"
                  >
                    <a href="tel:+919876543210">
                      <Phone className="mr-2 h-4 w-4" />
                      Emergency Call (+91 98765 43210)
                    </a>
                  </Button>
                  <Button asChild className="w-full justify-start">
                    <Link href="/contact">Book Service</Link>
                  </Button>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
