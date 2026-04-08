/**
 * lib/data/packages.ts — Lesson Package Seed Data
 *
 * 3 lesson packages available for purchase at Apex Drive Academy.
 * Prices are in cents (USD). In production, stored in Stripe Product catalog.
 */

export interface LessonPackage {
  id: string;
  name: string;
  tagline: string;
  lessonCount: number;
  price: number;          // in cents
  depositMin: number;     // minimum deposit for split payment (in cents)
  features: string[];
  popular: boolean;
  color: string;          // tailwind bg color class
  iconName: string;       // Lucide icon name
}

export const lessonPackages: LessonPackage[] = [
  {
    id: "package-starter",
    name: "Starter",
    tagline: "Perfect for those who already have some experience",
    lessonCount: 5,
    price: 14900,         // $149
    depositMin: 3000,     // $30 minimum deposit
    popular: false,
    color: "bg-brand-slate",
    iconName: "Zap",
    features: [
      "5 one-hour driving lessons",
      "Access to student dashboard",
      "Rubric progress tracker",
      "Email lesson reminders",
      "Standard cancellation policy",
    ],
  },
  {
    id: "package-standard",
    name: "Standard",
    tagline: "Most popular — the complete beginner package",
    lessonCount: 10,
    price: 29900,         // $299
    depositMin: 5000,     // $50 minimum deposit
    popular: true,
    color: "bg-brand-orange",
    iconName: "Star",
    features: [
      "10 one-hour driving lessons",
      "Access to student dashboard",
      "Full rubric progress tracker",
      "Theory sync pop-quizzes",
      "Priority instructor matching",
      "SMS lesson reminders",
      "1 free reschedule per month",
    ],
  },
  {
    id: "package-elite",
    name: "Elite",
    tagline: "Guaranteed test-readiness with first-time pass support",
    lessonCount: 20,
    price: 49900,         // $499
    depositMin: 10000,    // $100 minimum deposit
    popular: false,
    color: "bg-brand-slate-light",
    iconName: "Trophy",
    features: [
      "20 one-hour driving lessons",
      "All Standard features",
      "Dedicated instructor (same instructor every lesson)",
      "Mock road test included",
      "In-car exam day support",
      "Free lesson if you don't pass first attempt",
      "Priority waitlist access",
      "Flexible cancellation policy",
    ],
  },
];

/** Get a package by its id */
export function getPackageById(id: string): LessonPackage | undefined {
  return lessonPackages.find((p) => p.id === id);
}
