import type { Metadata } from "next";
import dynamic from "next/dynamic";
import HeroSection from "@/components/home/HeroSection";
import FeaturesSection from "@/components/home/FeaturesSection";
import HowItWorksSection from "@/components/home/HowItWorksSection";

// Dynamically import below-the-fold sections to reduce initial JS bundle size
// while maintaining SSR for SEO.
const InstructorPreviewSection = dynamic(() => import("@/components/home/InstructorPreviewSection"), {
  ssr: true,
});
const TestimonialsSection = dynamic(() => import("@/components/home/TestimonialsSection"), {
  ssr: true,
});
const CTABannerSection = dynamic(() => import("@/components/home/CTABannerSection"), {
  ssr: true,
});

export const metadata: Metadata = {
  title: "Apex Drive Academy — Smart Driving Lessons",
  description:
    "Learn to drive with Apex Drive Academy. AI-powered scheduling, transparent rubric tracking, split payments, and matched instructors.",
};

export default function HomePage() {
  return (
    <div className="relative">
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <InstructorPreviewSection />
      <TestimonialsSection />
      <CTABannerSection />
    </div>
  );
}
