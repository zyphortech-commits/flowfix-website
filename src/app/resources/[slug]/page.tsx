import { notFound } from "next/navigation";
import Link from "next/link";
import { Calendar, User, ArrowLeft, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import JsonLd from "@/components/JsonLd";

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

const postContent: Record<string, string> = {
  "identify-hidden-water-leaks": `
## The Silent Threat of Hidden Water Leaks

Most homeowners in Mumbai and Thane only call a plumber when they see water pooling on the floor or dripping from the ceiling. However, some of the most destructive plumbing issues occur out of sight—behind walls, under floors, or beneath the foundation.

Hidden water leaks can rot wooden structures, encourage dangerous mold growth, and skyrocket your water bills. Because they aren't immediately visible, they often cause significant damage before they're finally addressed.

### 5 Signs You Have a Hidden Leak

1. **Unexplained Spikes in Water Bills**: If your water usage habits haven't changed but your latest bill is unusually high, a hidden leak is the most likely culprit.
2. **Musty Odors**: Water accumulating in dark, enclosed spaces creates the perfect breeding ground for mold and mildew. A persistent musty smell is a strong indicator of hidden moisture.
3. **Changes in Wall or Floor Textures**: Bubbling, peeling, or flaking paint and wallpaper are often caused by moisture behind the drywall. Similarly, warped floorboards or damp spots on carpets point to leaks underneath.
4. **The Sound of Running Water**: If you hear a faint hissing or running water sound when all taps and appliances are turned off, water is actively escaping from a pressurized pipe.
5. **A Constantly Running Water Meter**: To test this, turn off all water sources in your home (don't forget the washing machine and ice maker). Check your water meter. If the dial is still moving, you definitely have a leak.

### What Should You Do?

If you suspect a hidden leak, **do not attempt to break open walls or floors yourself**. Modern plumbing requires non-destructive leak detection.

At FlowFix, we use advanced acoustic sensors and thermal imaging cameras to pinpoint the exact location of the leak without causing unnecessary damage to your property. This saves you money on post-repair masonry and painting work.

**If you notice any of these signs, don't wait. A small drip today becomes a major flood tomorrow.**
  `,
};

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}) {
  const post = posts.find((p) => p.slug === params.slug);
  if (!post) return { title: "Post Not Found | FlowFix" };

  return {
    title: `${post.title} | FlowFix Blog`,
    description: post.excerpt,
  };
}

export default function BlogPost({ params }: { params: { slug: string } }) {
  const post = posts.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  const content =
    postContent[params.slug] ||
    `
    Content for this post is currently being updated. Please check back later for detailed insights on ${post.title.toLowerCase()}.
    
    If you're facing an immediate plumbing issue related to this topic, don't hesitate to contact our emergency hotline.
  `;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    author: {
      "@type": "Person",
      name: post.author,
    },
    datePublished: new Date(post.date).toISOString(),
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <article className="py-16 md:py-24 bg-background">
        <div className="container max-w-[800px] mx-auto px-4">
          <div className="mb-8">
            <Link
              href="/resources"
              className="inline-flex items-center text-sm font-medium text-primary hover:underline mb-8"
            >
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Resources
            </Link>
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight mb-6">
              {post.title}
            </h1>
            <div className="flex items-center space-x-6 text-slate-500 border-b pb-8">
              <div className="flex items-center">
                <Calendar className="w-5 h-5 mr-2" />
                {post.date}
              </div>
              <div className="flex items-center">
                <User className="w-5 h-5 mr-2" />
                {post.author}
              </div>
            </div>
          </div>

          <div
            className="prose prose-lg prose-slate max-w-none prose-headings:font-bold prose-headings:text-slate-900 prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-li:marker:text-primary"
            dangerouslySetInnerHTML={{
              __html: content
                .replace(/\n\n/g, "<br/><br/>")
                .replace(/## (.*)/g, "<h2>$1</h2>")
                .replace(/### (.*)/g, "<h3>$1</h3>")
                .replace(/\*\*(.*)\*\*/g, "<strong>$1</strong>")
                .replace(/1\. /g, '<ul><li class="mt-2"><strong>1. ')
                .replace(/2\. /g, '</strong></li><li class="mt-2"><strong>2. ')
                .replace(/3\. /g, '</strong></li><li class="mt-2"><strong>3. ')
                .replace(/4\. /g, '</strong></li><li class="mt-2"><strong>4. ')
                .replace(/5\. /g, '</strong></li><li class="mt-2"><strong>5. ')
                .replace(
                  /The Sound of Running Water\*\*/g,
                  "The Sound of Running Water**</strong></li></ul>",
                ),
            }}
          />

          <div className="mt-16 bg-slate-50 border p-8 rounded-2xl text-center space-y-6">
            <h3 className="text-2xl font-bold">
              Need Professional Plumbing Help?
            </h3>
            <p className="text-slate-600">
              Our certified technicians are available across Mumbai and Thane
              for rapid response.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
              <Button size="lg" asChild className="h-12 px-8">
                <Link href="/contact">Book Service</Link>
              </Button>
              <Button
                size="lg"
                variant="destructive"
                asChild
                className="h-12 px-8"
              >
                <a href="tel:+919876543210">
                  <Phone className="mr-2 h-5 w-5" /> Call Now
                </a>
              </Button>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
