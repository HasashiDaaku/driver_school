import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
 
// Cache for Intl formatters to improve performance in repetitive calls
const currencyFormatterCache = new Map<string, Intl.NumberFormat>();
const dateFormatterCache = new Map<string, Intl.DateTimeFormat>();

/**
 * Merges Tailwind CSS classes with proper conflict resolution.
 * Wraps clsx + tailwind-merge for safe dynamic className building.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Formats a price in cents to a human-readable currency string.
 * @param cents - Price in cents (e.g. 29900 => "$299.00")
 * @param currency - ISO currency code (default: "USD")
 */
export function formatCurrency(cents: number, currency = "USD"): string {
  if (!currencyFormatterCache.has(currency)) {
    currencyFormatterCache.set(
      currency,
      new Intl.NumberFormat("en-US", {
        style: "currency",
        currency,
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      })
    );
  }
  return currencyFormatterCache.get(currency)!.format(cents / 100);
}

/**
 * Formats a date string to a human-readable date.
 * @param dateString - ISO date string
 */
export function formatDate(dateString: string): string {
  const cacheKey = "default";
  if (!dateFormatterCache.has(cacheKey)) {
    dateFormatterCache.set(
      cacheKey,
      new Intl.DateTimeFormat("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
      })
    );
  }
  return dateFormatterCache.get(cacheKey)!.format(new Date(dateString));
}

/**
 * Formats a time slot string ("09:00") to "9:00 AM" format.
 */
export function formatTime(timeSlot: string): string {
  const [hours, minutes] = timeSlot.split(":").map(Number);
  const ampm = hours >= 12 ? "PM" : "AM";
  const displayHours = hours % 12 || 12;
  return `${displayHours}:${String(minutes).padStart(2, "0")} ${ampm}`;
}

/**
 * Generates the next N weekdays starting from a given date.
 * Used by the booking calendar to show available dates.
 */
export function getNextWeekdays(startDate: Date, count: number): Date[] {
  const days: Date[] = [];
  const current = new Date(startDate);
  while (days.length < count) {
    const day = current.getDay();
    if (day !== 0 && day !== 6) {
      days.push(new Date(current));
    }
    current.setDate(current.getDate() + 1);
  }
  return days;
}

/**
 * Calculates percentage as a rounded integer.
 */
export function calcPercentage(value: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((value / total) * 100);
}

/**
 * Truncates a string to a max length with ellipsis.
 */
export function truncate(str: string, maxLength: number): string {
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength - 3) + "...";
}

/**
 * Generates a mock payment link for split payment preview.
 * In production this would be a real Stripe payment link.
 */
export function generateMockPaymentLink(packageId: string, amount: number): string {
  const token = Math.random().toString(36).substring(2, 10).toUpperCase();
  return `${process.env.NEXT_PUBLIC_APP_URL}/pay/${packageId}?token=${token}&amount=${amount}`;
}

/**
 * Derives "X min ago" / "in X min" relative time string.
 */
export function relativeTime(dateString: string): string {
  const diff = Date.now() - new Date(dateString).getTime();
  const minutes = Math.abs(Math.round(diff / 60000));
  const hours = Math.abs(Math.round(diff / 3600000));
  const days = Math.abs(Math.round(diff / 86400000));

  if (minutes < 60) return `${minutes} min ago`;
  if (hours < 24) return `${hours}h ago`;
  return `${days}d ago`;
}
