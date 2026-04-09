"use client";

import { useEffect, useRef, useState } from "react";
import { m, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { Link } from "next-view-transitions";

import { ChevronRight, Shield, Clock, Star } from "lucide-react";
import dynamic from "next/dynamic";

// Three.js cannot SSR
const CarScene = dynamic(() => import("@/components/three/CarScene"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-14 h-14 rounded-full border border-amber/20 animate-pulse" />
    </div>
  ),
});

const stats = [
  { label: "Students Taught",  value: "3,200+", color: "text-amber" },
  { label: "Test Pass Rate",   value: "93%",     color: "text-brand-green" },
  { label: "5-Star Reviews",   value: "1,800+",  color: "text-amber-light" },
];

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isSceneReady, setIsSceneReady] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  // Sync scroll progress to motion value (no state update needed for 3D)
  const { scrollY, scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // PRODUCTION HYGIENE: Force-trigger a layout recalculation after hydration
  // to ensure Framer Motion's useScroll hook detects the 'relative' container
  // context correctly and silences the 'non-static position' warning.
  useEffect(() => {
    let rafId: number;
    const triggerSync = () => {
      if (typeof window !== "undefined") {
        window.dispatchEvent(new Event("resize"));
      }
      setIsSceneReady(true);
    };

    // Use double-RAF to ensure browser has completed initial layout/paint
    rafId = requestAnimationFrame(() => {
      rafId = requestAnimationFrame(triggerSync);
    });

    return () => cancelAnimationFrame(rafId);
  }, []);

  // Orb 1 moves slightly upwards
  const orb1Y = useTransform(scrollY, [0, 800], [0, shouldReduceMotion ? 0 : -140]);
  // Orb 2 moves slightly downwards (counter-parallax)
  const orb2Y = useTransform(scrollY, [0, 800], [0, shouldReduceMotion ? 0 : 100]);

  const containerVariants = (delay = 0): any => ({
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.04, delayChildren: delay }
    }
  });

  const letterVariant: any = {
    hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.45, ease: "easeOut" }
    }
  };



  return (

    <section
      ref={sectionRef}
      className="relative flex flex-col justify-start overflow-hidden noise-bg"
      style={{ 
        position: "relative",
        isolation: "isolate",
        background: "linear-gradient(160deg, #141F42 0%, #1C2B5A 55%, #141F42 100%)" 
      }}
    >

      {/* ── Subtle grid lines */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(245,166,35,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(245,166,35,0.04) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
        aria-hidden="true"
      />

      {/* ── Amber orb top-right */}
      <m.div
        className="absolute top-[10%] right-[5%] w-[550px] h-[550px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(245,166,35,0.12) 0%, transparent 62%)",
          filter: "blur(70px)",
          y: orb1Y,
        }}
        aria-hidden="true"
      />

      {/* ── Deep navy cool orb bottom-left */}
      <m.div
        className="absolute bottom-[10%] left-[3%] w-[420px] h-[420px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(36,51,112,0.45) 0%, transparent 65%)",
          filter: "blur(60px)",
          y: orb2Y,
        }}
        aria-hidden="true"
      />

      {/* ── Cyan ambient glow for high-end contrast ── */}
      <m.div
        className="absolute top-[35%] right-[15%] w-[480px] h-[480px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(6,182,212,0.07) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.6, 1, 0.6],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      />


      <m.div 
        className="absolute inset-0 z-0 pointer-events-none hidden lg:block"
        style={{ width: "100dvw", height: "100%", opacity: isSceneReady ? 1 : 0 }}
      >
        <CarScene scrollProgress={scrollYProgress} className="w-full h-full" />
      </m.div>

      {/* ── Main grid ──────────────────────────────────────────── */}
      <div className="container-max w-full px-6 sm:px-10 lg:px-12 relative z-10 grid lg:grid-cols-2 gap-10 lg:gap-0 items-start pt-2 pb-20 lg:pt-4 lg:pb-24">



        {/* ── Left: Copy ─────────────────────────────────────── */}
        <m.div
          initial={{ opacity: 0, x: -28 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-start"
        >

          {/* Eyebrow */}
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2.5 mb-8 self-start"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-brand-green animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.8)]" />
            <span className="text-amber/70 text-xs font-semibold tracking-[0.2em] uppercase">
              Now accepting new students
            </span>
          </m.div>

          {/* Headline */}
          <h1 className="font-display text-[3rem] sm:text-[4rem] lg:text-[4.8rem] leading-[1.0] font-black text-white mb-4 tracking-tight">
            <m.span variants={containerVariants(0.25)} initial="hidden" animate="visible" className="inline-block">
              {"Drive".split("").map((c, i) => (
                <m.span key={i} variants={letterVariant} className="inline-block">{c}</m.span>
              ))}
            </m.span>
            <br />
            <m.span 
              variants={{
                hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
                visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.45, ease: "easeOut", delay: 0.55 } }
              }} 
              initial="hidden" 
              animate="visible" 
              className="text-gradient inline-block"
            >
              Smarter.
            </m.span>
            <br />

            <m.span variants={containerVariants(0.9)} initial="hidden" animate="visible" className="text-white/90 font-light text-[2.2rem] sm:text-[3rem] lg:text-[3.4rem] inline-block">
              {"Pass Faster.".split(" ").map((word, wIdx) => (
                <span key={wIdx} className="inline-block mr-2 last:mr-0">
                  {word.split("").map((c, cIdx) => (
                    <m.span key={cIdx} variants={letterVariant} className="inline-block">{c}</m.span>
                  ))}
                </span>
              ))}
            </m.span>
          </h1>


          {/* Body */}
          <p className="text-brand-muted text-base leading-relaxed mb-10 max-w-md">
            AI-powered scheduling, transparent test-rubric tracking, and
            hand-matched instructors to get you test-ready faster than any
            traditional driving school.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 mb-12">
            <Link href="/book" className="btn-primary flex items-center gap-2">
              Book Your First Lesson
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
            <Link href="/instructors" className="btn-secondary flex items-center gap-2">
              Meet Our Instructors
            </Link>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap items-center gap-5 text-xs text-brand-muted tracking-wide">
            <span className="flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-brand-green" />
              Fully certified instructors
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-amber" />
              Smart dynamic scheduling
            </span>
            <span className="flex items-center gap-1.5">
              <Star className="w-3.5 h-3.5 text-amber fill-amber" />
              4.9 / 5 average rating
            </span>
          </div>
        </m.div>

        {/* ── Right Column Pillar (Empty spacer for 3D alignment) ────── */}
        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isSceneReady ? 1 : 0 }}
          transition={{ duration: 1.2, delay: 0.1 }}
          className="hidden lg:flex items-center justify-center relative"
          style={{ height: "72vh", minHeight: "440px" }}
        >
          {/* Floating pill — top right */}
          <m.div
            className="absolute top-[16%] right-[-2%] z-20"
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="glass-premium rounded-xl px-4 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.3)]">
              <div className="text-brand-green text-[10px] font-semibold flex items-center gap-1 mb-0.5">

                <span className="w-1.5 h-1.5 rounded-full bg-brand-green inline-block shadow-[0_0_6px_rgba(34,197,94,0.8)]" />
                Test Ready
              </div>
              <div className="text-white text-sm font-bold">93% Pass Rate</div>
            </div>
          </m.div>

          {/* Floating pill — bottom left */}
          <m.div
            className="absolute bottom-[16%] left-[-2%] z-20"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4, repeat: Infinity, delay: 1.8, ease: "easeInOut" }}
          >
            <div className="glass-premium rounded-xl px-4 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.3)]">
              <div className="text-amber text-[10px] font-semibold mb-0.5">⚡ Smart Booking</div>

              <div className="text-white text-sm font-bold">Slots in seconds</div>
            </div>
          </m.div>

        </m.div>
      </div>

      {/* ── Bottom stats bar ─────────────────────────────────── */}
      <div
        className="lg:absolute lg:bottom-0 lg:left-0 lg:right-0 relative border-t border-amber/10 z-10"
        style={{ background: "rgba(14,22,49,0.85)", backdropFilter: "blur(16px)" }}
      >
        <div className="container-max px-6 sm:px-10 py-5">
          <div className="flex items-center justify-center gap-10 sm:gap-20 divide-x divide-white/8">
            {stats.map((stat, i) => (
              <div key={stat.label} className={`text-center ${i > 0 ? "pl-10 sm:pl-20" : ""}`}>
                <div className={`text-2xl font-black ${stat.color} tabular-nums`}>{stat.value}</div>
                <div className="text-brand-muted text-[11px] font-medium mt-0.5 tracking-wide">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
