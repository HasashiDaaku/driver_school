"use client";

import { useRef } from "react";
import { motion, useScroll } from "framer-motion";


import { Package, UserCheck, CalendarCheck } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: Package,
    title: "Choose Your Package",
    description: "Starter, Standard, or Elite. Pay a small deposit and split the rest with a parent — no awkward upfront costs.",
  },
  {
    step: "02",
    icon: UserCheck,
    title: "Match Your Instructor",
    description: "Browse video intros and teaching-style tags. Find someone who fits your learning style, not just their schedule.",
  },
  {
    step: "03",
    icon: CalendarCheck,
    title: "Book Smart",
    description: "Enter your address. Slots auto-adjust based on real travel time — so your instructor is never late, ever.",
  },
];

export default function HowItWorksSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 35%"]
  });

  return (
    <section
      className="relative section-padding overflow-hidden noise-bg"
      style={{ background: "#141F42" }}
    >

      {/* Amber ambient top-right */}
      <div
        className="absolute top-0 right-1/4 w-[500px] h-[300px] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at top right, rgba(245,166,35,0.06) 0%, transparent 65%)",
          filter: "blur(60px)",
          position: "absolute",
        }}
        aria-hidden="true"
      />

      {/* Cyan ambient bottom-left */}
      <div
        className="absolute bottom-[-10%] left-[-10%] w-[450px] h-[450px] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at bottom left, rgba(6,182,212,0.05) 0%, transparent 65%)",
          filter: "blur(60px)",
          position: "absolute",
        }}
        aria-hidden="true"
      />

      <div className="container-max px-6 sm:px-10 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mb-20 max-w-lg"
        >
          <p className="text-amber/60 text-xs tracking-[0.25em] uppercase font-semibold mb-4">
            The Process
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-black text-white leading-[1.1]">
            From sign-up to <em className="text-gradient not-italic">test day</em>
          </h2>
        </motion.div>

        {/* Steps — horizontal layout */}
        <div className="relative" ref={containerRef} style={{ position: "relative" }}>
          {/* Connecting line (Desktop) */}
          <svg 
            className="hidden lg:block absolute top-[2.1rem] left-[4.5rem] right-[4.5rem] h-[3px] w-[calc(100%-9rem)] pointer-events-none" 
            viewBox="0 0 100 2" 
            preserveAspectRatio="none"
          >
            {/* Background path (faint) */}
            <path d="M 0,1 L 100,1" stroke="rgba(245,166,35,0.08)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            
            {/* Animated path */}
            <motion.path
              d="M 0,1 L 100,1"
              stroke="#F5A623"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
              style={{ pathLength: scrollYProgress }}
              filter="drop-shadow(0 0 5px rgba(245,166,35,0.6))"
            />
          </svg>

          <div className="grid sm:grid-cols-3 gap-10 lg:gap-16">
            {steps.map((step, i) => {

              const Icon = step.icon;
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: i * 0.12 }}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="cursor-default group"
                >
                  {/* Step number + icon row */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="relative flex-shrink-0">
                      <div
                        className="w-[4.2rem] h-[4.2rem] rounded-2xl flex items-center justify-center border"
                        style={{
                          background: "rgba(20,31,66,0.8)",
                          borderColor: "rgba(245,166,35,0.2)",
                          boxShadow: "0 0 24px rgba(245,166,35,0.06)",
                        }}
                      >
                        <Icon className="w-5 h-5 text-amber" />
                      </div>
                      {/* Step badge */}
                      <div
                        className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black"
                        style={{ background: "#F5A623", color: "#0E1631" }}
                      >
                        {i + 1}
                      </div>
                    </div>
                  </div>

                  <h3 className="text-white font-bold text-lg mb-2.5">{step.title}</h3>
                  <p className="text-brand-muted text-sm leading-relaxed">{step.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>

  );
}
