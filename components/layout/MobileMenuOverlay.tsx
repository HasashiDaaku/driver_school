"use client";

import { motion, Variants } from "framer-motion";
import { Link } from "next-view-transitions";
import { X, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface MobileMenuOverlayProps {
  onClose: () => void;
  pathname: string;
}

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/instructors", label: "Instructors" },
  { href: "/book", label: "Book" },
  { href: "/dashboard", label: "My Progress" },
  { href: "/packages", label: "Packages" },
];

const overlayVariants: Variants = {
  hidden: {
    clipPath: "circle(0% at calc(100% - 2.5rem) 2rem)",
    opacity: 0.5,
    transition: {
      duration: 0.4,
      ease: [0.4, 0, 0.2, 1],
      when: "afterChildren",
    },
  },
  visible: {
    clipPath: "circle(150% at calc(100% - 2.5rem) 2rem)",
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
      delayChildren: 0.1,
      staggerChildren: 0.08,
    },
  },
};

const linkItemVariants: Variants = {
  hidden: { y: 30, opacity: 0, skewY: 4 },
  visible: { 
    y: 0, 
    opacity: 1, 
    skewY: 0,
    transition: { duration: 0.5, ease: [0.25, 1, 0.5, 1] } 
  },
};

export default function MobileMenuOverlay({ onClose, pathname }: MobileMenuOverlayProps) {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      exit="hidden"
      variants={overlayVariants}
      className="fixed inset-0 z-[60] bg-navy-dark/98 backdrop-blur-2xl flex flex-col pt-24 px-6 overflow-hidden"
    >
      {/* ── Liquid Light Orbs (Continuous Background physics) ── */}
      <motion.div
        className="absolute top-[-10%] right-[-10%] w-[400px] h-[400px] pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(245,166,35,0.08) 0%, transparent 70%)",
          filter: "blur(50px)",
        }}
        animate={{
          scale: [1, 1.1, 0.95, 1],
          borderRadius: ["40% 60% 50% 50%", "50% 40% 60% 40%", "40% 50% 40% 60%", "40% 60% 50% 50%"],
          rotate: [0, 45, -20, 0],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      />

      <motion.div
        className="absolute bottom-[-10%] left-[-10%] w-[350px] h-[350px] pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(6,182,212,0.06) 0%, transparent 70%)",
          filter: "blur(50px)",
        }}
        animate={{
          scale: [0.95, 1.05, 1, 0.95],
          borderRadius: ["50% 50% 40% 60%", "40% 60% 50% 40%", "60% 40% 40% 60%", "50% 50% 40% 60%"],
          rotate: [0, -40, 30, 0],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
      />

      {/* ── Top bar close layout trigger inside ── */}
      <div className="absolute top-4 right-4 z-10">
        <button
          onClick={onClose}
          className="p-2 rounded-xl bg-white/4 border border-white/8 text-gray-300 hover:text-white transition-all duration-200"
          aria-label="Close menu"
        >
          <X className="w-5.5 h-5.5" />
        </button>
      </div>

      {/* ── Navigation Stack ── */}
      <nav className="flex flex-col gap-5 justify-center items-start flex-1 mb-16 pl-4">
        {navLinks.map((link, index) => {
          const isActive = pathname === link.href;
          const counter = String(index + 1).padStart(2, '0');
          
          return (
            <motion.div key={link.href} variants={linkItemVariants} className="relative group">
              <Link
                href={link.href}
                onClick={onClose}
                className={cn(
                  "flex items-baseline gap-3 text-3xl sm:text-4xl font-black font-display tracking-tight transition-all duration-200",
                  isActive 
                    ? "text-gradient" 
                    : "text-white/60 hover:text-white"
                )}
              >
                <span className="text-[10px] font-bold font-sans text-amber/60 tracking-widest uppercase">
                  {counter}
                </span>
                {link.label}
              </Link>
            </motion.div>
          );
        })}

        <motion.div variants={linkItemVariants} className="w-full max-w-xs mt-4">
          <Link
            href="/book"
            onClick={onClose}
            className="btn-primary w-full flex items-center justify-center gap-2 text-base py-3.5 rounded-xl shadow-[0_8px_30px_rgb(245,166,35,0.15)]"
          >
            Book Now
            <ChevronRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </nav>

      {/* ── Bottom footer micro-copy ── */}
      <motion.div 
        variants={linkItemVariants}
        className="border-t border-white/4 pt-4 pb-6 px-4 flex justify-between items-center text-gray-500 text-xs"
      >
        <span>Apex Drive Academy</span>
        <span>© {new Date().getFullYear()}</span>
      </motion.div>
    </motion.div>
  );
}
