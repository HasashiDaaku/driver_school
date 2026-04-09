"use client";

import { useRef } from "react";
import { m, useScroll, useTransform } from "framer-motion";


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

  const bgColors = [
    useTransform(scrollYProgress, [0, 0.05], ["rgba(20,31,66,0.8)", "rgb(245,166,35)"]),
    useTransform(scrollYProgress, [0.45, 0.55], ["rgba(20,31,66,0.8)", "rgb(245,166,35)"]),
    useTransform(scrollYProgress, [0.95, 1.0], ["rgba(20,31,66,0.8)", "rgb(245,166,35)"]),
  ];

  const iconColors = [
    useTransform(scrollYProgress, [0, 0.05], ["#F5A623", "#141F42"]),
    useTransform(scrollYProgress, [0.45, 0.55], ["#F5A623", "#141F42"]),
    useTransform(scrollYProgress, [0.95, 1.0], ["#F5A623", "#141F42"]),
  ];

  const borderColors = [
    useTransform(scrollYProgress, [0, 0.05], ["rgba(245,166,35,0.2)", "rgba(245,166,35,1)"]),
    useTransform(scrollYProgress, [0.45, 0.55], ["rgba(245,166,35,0.2)", "rgba(245,166,35,1)"]),
    useTransform(scrollYProgress, [0.95, 1.0], ["rgba(245,166,35,0.2)", "rgba(245,166,35,1)"]),
  ];

  const badgeBorders = [
    useTransform(scrollYProgress, [0, 0.05], ["1px solid transparent", "1px solid #141F42"]),
    useTransform(scrollYProgress, [0.45, 0.55], ["1px solid transparent", "1px solid #141F42"]),
    useTransform(scrollYProgress, [0.95, 1.0], ["1px solid transparent", "1px solid #141F42"]),
  ];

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
        <m.div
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
        </m.div>

        {/* Steps — horizontal layout */}
        <div className="relative" ref={containerRef}>
          {/* Connecting line (Desktop) */}
          <div className="hidden lg:block absolute top-[2.1rem] left-0 w-full px-[16.66%] pointer-events-none">
            <div className="relative w-full h-[2px] bg-amber/10 rounded-full overflow-hidden">
              <m.div 
                className="absolute inset-y-0 left-0 bg-amber"
                style={{ 
                  width: "100%",
                  scaleX: scrollYProgress, 
                  transformOrigin: "left",
                  boxShadow: "0 0 8px rgba(245,166,35,0.4)"
                }} 
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-10 lg:gap-16">
            {steps.map((step, i) => {

              const Icon = step.icon;
              return (
                <m.div
                  key={step.step}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: i * 0.12 }}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="cursor-default group flex flex-col items-center text-center"
                >
                  {/* Step number + icon row */}
                  <div className="flex items-center justify-center mb-6">
                    <div className="relative flex-shrink-0">
                      <m.div
                        className="w-[4.2rem] h-[4.2rem] rounded-2xl flex items-center justify-center border"
                        style={{
                          backgroundColor: bgColors[i],
                          borderColor: borderColors[i],
                          boxShadow: "0 0 24px rgba(245,166,35,0.06)",
                        }}
                      >
                        <m.div style={{ color: iconColors[i] }}>
                          <Icon className="w-5 h-5" />
                        </m.div>
                      </m.div>
                      {/* Step badge */}
                      <m.div
                        className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black"
                        style={{ 
                          background: "#F5A623", 
                          color: "#0E1631",
                          border: badgeBorders[i]
                        }}
                      >
                        {i + 1}
                      </m.div>
                    </div>
                  </div>

                  <h3 className="text-white font-bold text-lg mb-2.5">{step.title}</h3>
                  <p className="text-brand-muted text-sm leading-relaxed max-w-[280px] mx-auto">{step.description}</p>
                </m.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>

  );
}
