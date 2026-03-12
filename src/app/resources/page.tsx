import Link from "next/link";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, User } from "lucide-react";
import JsonLd from "@/components/JsonLd";

export const metadata = {
  title: "Blog & Resources | FlowFix Home Services",
  description:
    "Helpful tips, guides, and maintenance advice for Mumbai and Thane homeowners.",
};

const posts = [
  {
    slug: "identify-hidden-water-leaks",
    title: "How to Identify Hidden Water Leaks at Home",
    excerpt:
      "Hidden leaks can cause major structural damage before you even notice them. Learn the top signs to look for.",
    date: "Oct 12, 2024",
    author: "Amit Mhatre",
  },
  {
    slug: "signs-drain-needs-cleaning",
    title: "Signs Your Drain Needs Professional Cleaning",
    excerpt:
      "Is a plunger not enough? Discover the warning signs that your drains require professional hydro-jetting.",
    date: "Oct 05, 2024",
    author: "FlowFix Editorial",
  },
  {
    slug: "emergency-plumbing-tips",
    title: "Emergency Plumbing Tips Before the Technician Arrives",
    excerpt:
      "Don't panic during a plumbing emergency. Follow these critical steps to minimize water damage while you wait.",
    date: "Sep 28, 2024",
    author: "Amit Mhatre",
  },
  {
    slug: "bathroom-renovation-guide",
    title: "Bathroom Renovation Planning Guide",
    excerpt:
      "Planning to upgrade your bathroom? Here is a checklist of plumbing considerations you shouldn't ignore.",
    date: "Sep 15, 2024",
    author: "FlowFix Design Team",
  },
  {
    slug: "maintain-overhead-water-tanks",
    title: "How to Maintain Overhead Water Tanks",
    excerpt:
      "Ensure clean and consistent water supply by following this simple maintenance routine for overhead syntax tanks.",
    date: "Sep 02, 2024",
    author: "Rakesh Patil",
  },
  {
    slug: "common-plumbing-mistakes",
    title: "Common Plumbing Mistakes Homeowners Make",
    excerpt:
      "From chemical drain cleaners to ignoring small drips, avoid these costly DIY plumbing errors.",
    date: "Aug 20, 2024",
    author: "FlowFix Editorial",
  },
];

export default function ResourcesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "FlowFix Plumbing & Repair Blog",
    description: "Helpful tips, guides, and maintenance advice for homeowners.",
    url: "https://flowfix.com/resources",
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <section className="bg-slate-50 py-16 md:py-24 border-b">
        <div className="container max-w-[1200px] mx-auto px-4 text-center space-y-6">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900">
            Plumbing & Repair Resources
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto">
            Expert advice to help you maintain your home, prevent costly
            repairs, and know when to call a professional.
          </p>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container max-w-[1200px] mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <Card
                key={post.slug}
                className="flex flex-col h-full hover:shadow-lg transition-shadow"
              >
                <CardHeader>
                  <div className="flex items-center space-x-4 text-sm text-slate-500 mb-3">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1.5" />
                      {post.date}
                    </div>
                    <div className="flex items-center">
                      <User className="w-4 h-4 mr-1.5" />
                      {post.author}
                    </div>
                  </div>
                  <CardTitle className="text-xl md:text-2xl leading-tight hover:text-primary transition-colors">
                    <Link href={`/resources/${post.slug}`}>{post.title}</Link>
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-muted-foreground">{post.excerpt}</p>
                </CardContent>
                <CardFooter>
                  <Button
                    variant="ghost"
                    className="p-0 hover:bg-transparent text-primary hover:text-primary/80 font-semibold"
                    asChild
                  >
                    <Link
                      href={`/resources/${post.slug}`}
                      className="flex items-center"
                    >
                      Read Article <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
