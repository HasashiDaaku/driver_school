"use client";

import { Link } from "next-view-transitions";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Menu, X, ChevronRight } from "lucide-react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { AnimatePresence } from "framer-motion";
import MobileMenuOverlay from "./MobileMenuOverlay";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/instructors", label: "Instructors" },
  { href: "/book", label: "Book" },
  { href: "/dashboard", label: "My Progress" },
  { href: "/packages", label: "Packages" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 border-b transition-all duration-300",
        scrolled
          ? "border-white/8 bg-navy-dark/95 backdrop-blur-xl shadow-lg shadow-black/20"
          : "border-white/4 bg-navy/80 backdrop-blur-xl"
      )}
    >
      <div className="container-max flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-9 h-9 rounded-xl overflow-hidden border border-amber/30 group-hover:border-amber transition-colors duration-200 shadow-[0_0_12px_rgba(245,166,35,0.15)]">
            <Image
              src="/logo.png"
              alt="Apex Drive Academy"
              fill
              className="object-cover"
              sizes="36px"
              priority
            />
          </div>
          <div className="hidden sm:block">
            <span className="text-white font-black text-base leading-tight tracking-tight font-display">
              APEX DRIVE
            </span>
            <br />
            <span className="text-amber text-[10px] font-bold tracking-widest uppercase leading-tight">
              Academy
            </span>
          </div>
        </Link>


        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-0.5">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative px-3 py-2 text-sm font-medium rounded-lg transition-all duration-150",
                  isActive
                    ? "nav-active"
                    : "text-gray-400 hover:text-white hover:bg-white/8"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/book"
            className="btn-primary flex items-center gap-1.5 text-sm py-2 px-4"
          >
            Book Now
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all duration-200 fixed right-4 top-3.5 z-[100] flex items-center justify-center w-9 h-9"
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <div className="relative w-5 h-5 flex items-center justify-center">
              <div className="absolute w-5 h-0.5 bg-current rounded-full transform rotate-45 transition-transform duration-200"></div>
              <div className="absolute w-5 h-0.5 bg-current rounded-full transform -rotate-45 transition-transform duration-200"></div>
            </div>
          ) : (
            <div className="flex flex-col gap-[3px] items-center justify-center w-5 h-5">
              <div className="w-5 h-0.5 bg-current rounded-full transition-all duration-200"></div>
              <div className="w-5 h-0.5 bg-current rounded-full transition-all duration-200"></div>
              <div className="w-5 h-0.5 bg-current rounded-full transition-all duration-200"></div>
            </div>
          )}
        </button>
      </div>

      <AnimatePresence initial={false}>
        {mobileOpen && (
          <MobileMenuOverlay 
            onClose={() => setMobileOpen(false)} 
            pathname={pathname} 
          />
        )}
      </AnimatePresence>
    </header>
  );
}
