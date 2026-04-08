import { TeachingStyleTag } from "@/lib/data/instructors";
import { cn } from "@/lib/utils";

interface StyleTagProps {
  label: TeachingStyleTag | string;
  size?: "sm" | "md";
}

const tagStyles: Record<string, { bg: string; text: string; border: string }> = {
  "Calm & Patient": {
    bg: "bg-blue-500/15",
    text: "text-blue-300",
    border: "border-blue-500/25",
  },
  "Strict & Test-Focused": {
    bg: "bg-red-500/15",
    text: "text-red-300",
    border: "border-red-500/25",
  },
  "Great for High-Anxiety Drivers": {
    bg: "bg-green-500/15",
    text: "text-green-300",
    border: "border-green-500/25",
  },
  "Fun & Encouraging": {
    bg: "bg-yellow-500/15",
    text: "text-yellow-300",
    border: "border-yellow-500/25",
  },
  "Expert Parallel Parking": {
    bg: "bg-purple-500/15",
    text: "text-purple-300",
    border: "border-purple-500/25",
  },
  "Highway Specialist": {
    bg: "bg-brand-orange/15",
    text: "text-brand-orange",
    border: "border-brand-orange/25",
  },
  "Teen-Friendly": {
    bg: "bg-pink-500/15",
    text: "text-pink-300",
    border: "border-pink-500/25",
  },
  "Senior-Friendly": {
    bg: "bg-teal-500/15",
    text: "text-teal-300",
    border: "border-teal-500/25",
  },
};

const defaultStyle = {
  bg: "bg-white/10",
  text: "text-gray-300",
  border: "border-white/15",
};

export default function StyleTag({ label, size = "sm" }: StyleTagProps) {
  const styles = tagStyles[label] ?? defaultStyle;

  return (
    <span
      className={cn(
        "inline-flex items-center border rounded-full font-medium",
        styles.bg,
        styles.text,
        styles.border,
        size === "sm" ? "text-[11px] px-2 py-0.5" : "text-xs px-2.5 py-1"
      )}
    >
      {label}
    </span>
  );
}
