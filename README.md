# FlowFix Home Services

Fast, Reliable Plumbing & Home Repairs — When You Need It Most.

A production-ready website built for a local plumbing and home repair business serving the Mumbai/Thane region. Features a robust booking system, fully responsive UI, modern design, and highly optimized Local SEO configuration.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **UI Components**: shadcn/ui
- **Icons**: lucide-react
- **Forms**: react-hook-form + Zod

## Getting Started

1. **Install Dependencies**

   ```bash
   npm install
   ```

2. **Run the Development Server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

3. **Build for Production**
   ```bash
   npm run build
   npm run start
   ```

## Vercel Deployment Instructions

FlowFix is designed to be easily deployed to Vercel string out of the box with zero additional configuration needed.

1. Push your code to a GitHub repository.
2. Go to [Vercel](https://vercel.com/) and log in.
3. Click "Add New..." -> "Project".
4. Import your GitHub repository.
5. Vercel will automatically detect that it is a Next.js project. You do not need to alter any Build or Output Settings.
6. Under Environment Variables, add `NEXT_PUBLIC_APP_URL` matching your production naked domain (e.g., `https://flowfix.com`).
7. Click **Deploy**.

The build will complete in approximately 1-2 minutes, and your site will be live.

## Features Included

- ✅ Complete Mobile-First Responsive Design (Max width 1200px)
- ✅ Floating sticky header with Click-to-Call
- ✅ Advanced, accessible booking form with fast client-side validation
- ✅ Backend `/api/book-service` handler ready out-of-the-box
- ✅ Rich aesthetic tailored to "Trust & Urgency"
- ✅ Dynamic programmatic SEO mapping (Sitemap & Robots.txt)
- ✅ Included `application/ld+json` Schema components for LocalBusiness representation
