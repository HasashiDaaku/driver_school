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
export function formatDate(dateString: string | null | undefined): string {
  if (!dateString) return "No date";
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return "Invalid date";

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
  return dateFormatterCache.get(cacheKey)!.format(date);
}

/**
 * Formats a time slot string ("09:00") to "9:00 AM" format.
 */
export function formatTime(timeSlot: string | null | undefined): string {
  if (!timeSlot || !timeSlot.includes(":")) return "TBD";
  try {
    const [hours, minutes] = timeSlot.split(":").map(Number);
    if (isNaN(hours) || isNaN(minutes)) return "TBD";
    const ampm = hours >= 12 ? "PM" : "AM";
    const displayHours = hours % 12 || 12;
    return `${displayHours}:${String(minutes).padStart(2, "0")} ${ampm}`;
  } catch (e) {
    return "TBD";
  }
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
/**
 * Calculates percentage as a rounded integer or with decimal precision.
 * @param value - Numerator
 * @param total - Denominator
 * @param precision - Number of decimal places (default: 0)
 */
export function calcPercentage(value: number, total: number, precision = 0): number {
  if (total <= 0) return 0;
  const factor = Math.pow(10, precision);
  return Math.round((value / total) * 100 * factor) / factor;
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
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const token = Math.random().toString(36).substring(2, 10).toUpperCase();
  return `${baseUrl}/pay/${packageId}?token=${token}&amount=${amount}`;
}

/**
 * Derives "X min ago" / "in X min" relative time string.
 */
export function relativeTime(dateString: string | null | undefined): string {
  if (!dateString) return "Recently";
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return "Recently";

  const diff = Date.now() - date.getTime();
  const absDiff = Math.abs(diff);
  const minutes = Math.round(absDiff / 60000);
  const hours = Math.round(absDiff / 3600000);
  const days = Math.round(absDiff / 86400000);

  const isFuture = diff < 0;

  if (minutes < 1) return isFuture ? "any moment" : "just now";
  
  if (minutes < 60) {
    return isFuture ? `in ${minutes} min` : `${minutes} min ago`;
  }
  if (hours < 24) {
    return isFuture ? `in ${hours}h` : `${hours}h ago`;
  }
  return isFuture ? `in ${days}d` : `${days}d ago`;
}

/**
 * Recursively freezes an object to ensure absolute immutability.
 * Useful for protecting core seed data from accidental mutation.
 */
export function deepFreeze<T>(obj: T): T {
  if (obj === null || typeof obj !== "object") {
    return obj;
  }

  Object.freeze(obj);

  Object.getOwnPropertyNames(obj).forEach((prop) => {
    const value = (obj as any)[prop];
    if (
      value !== null &&
      (typeof value === "object" || typeof value === "function") &&
      !Object.isFrozen(value)
    ) {
      deepFreeze(value);
    }
  });

  return obj;
}
