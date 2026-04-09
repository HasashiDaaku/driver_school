"use client";

import { m } from "framer-motion";
import {
  MapPin, TrendingUp, CreditCard, Users, BookOpen, Bell,
} from "lucide-react";

const features = [
  {
    icon: MapPin,
    title: "Dynamic Travel-Time Scheduling",
    description: "Your pickup address calculates exact travel time from the previous student — no more late instructors.",
    tag: "01",
  },
  {
    icon: TrendingUp,
    title: "State Rubric Readiness Tracker",
    description: "Your progress bar is tied directly to the official driving test scoring sheet. See exactly which criteria you pass and fail.",
    tag: "02",
  },
  {
    icon: CreditCard,
    title: "Frictionless Split-Bill Payments",
    description: "Pay a small deposit, then generate a secure link to send to a parent. No awkward upfront conversations.",
    tag: "03",
  },
  {
    icon: Users,
    title: "Instructor Vibe Profiles",
    description: "Video intros and teaching-style tags like \"Calm & Patient\" or \"Strict & Test-Focused\" for your perfect match.",
    tag: "04",
  },
  {
    icon: BookOpen,
    title: "Practical / Theory Sync",
    description: "When your instructor flags a weakness, a pop-quiz on that exact topic appears on your dashboard instantly.",
    tag: "05",
  },
  {
    icon: Bell,
    title: "Automated Cancellation Sniping",
    description: "When a slot opens, the system texts the waitlist instantly. First to click gets the spot.",
    tag: "06",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as any } },
};


import dynamic from "next/dynamic";
import { useRef } from "react";

const TrailLights = dynamic(() => import("./TrailLights"), { ssr: false });

export default function FeaturesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section 
      ref={sectionRef}
      className="relative pt-2 pb-20 lg:pt-4 lg:pb-24 px-4 sm:px-6 lg:px-8 noise-bg overflow-visible" 
      style={{ background: "#1C2B5A" }}
    >
      {/* 3D Background Layer — Sticky Parallax */}
      <TrailLights sectionRef={sectionRef} />

      {/* Hairline top */}
      <div className="hairline-amber absolute top-0 left-0 right-0" />

      {/* ── Ambient Glows for Features Background ── */}
      <div className="absolute top-[10%] right-[-5%] w-[450px] h-[450px] rounded-full pointer-events-none bg-radial-gradient from-amber/8 to-transparent filter blur-3xl opacity-40" />
      <div className="absolute bottom-[20%] left-[-10%] w-[500px] h-[500px] rounded-full pointer-events-none bg-radial-gradient from-cyan/6 to-transparent filter blur-3xl opacity-35" />


      <div className="container-max px-6 sm:px-10 grid lg:grid-cols-[1.1fr_2fr] gap-12 lg:gap-20 items-start relative z-10">
        {/* Left Column: Sticky Header */}
        <m.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="lg:sticky lg:top-32 lg:self-start z-10 max-w-sm"
        >
          <div className="relative">
            <p className="text-amber/60 text-xs tracking-[0.25em] uppercase font-semibold mb-4">
              6 Innovations
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-black text-white mb-5 leading-[1.1]">
              Why Apex Drive is <em className="text-gradient not-italic">different</em>
            </h2>
            <p className="text-brand-muted text-sm leading-relaxed mb-6">
              A breakdown of the custom architecture empowering fast, safe driver certifications.
            </p>
            <div className="hairline-amber w-24" />
            
            {/* Ambient sidebar glow */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-amber/5 rounded-full filter blur-3xl pointer-events-none" />
          </div>
        </m.div>

        {/* Right Column: Scroll list of feature cards */}
        <m.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="flex flex-col gap-6 lg:gap-8"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (

              <m.div
                key={feature.title}
                variants={cardVariants}
                whileHover={{ y: -5, scale: 1.015, transition: { duration: 0.2, ease: "easeOut" } }}
                className="relative group p-10 cursor-default transition-all duration-300 rounded-2xl glass-premium hover:border-amber/30 hover:shadow-[0_15px_40px_rgba(0,0,0,0.3)] overflow-hidden"
              >
                {/* Hover amber glow — Centered at actual card corner */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl mix-blend-screen z-0"
                  style={{
                    background: "radial-gradient(circle at 0% 0%, rgba(245,166,35,0.15) 0%, transparent 75%)",
                  }}
                />

                <m.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: index * 0.25 }}
                  className="relative h-full flex flex-col z-10"
                >

                  {/* Decorative number */}
                  <div className="absolute top-8 right-10 text-6xl font-black text-amber/[0.04] leading-none select-none font-display group-hover:text-amber/[0.06] transition-colors duration-300">
                    {feature.tag}
                  </div>

                  {/* Icon */}
                  <div className="mb-6 relative z-10">
                    <div className="w-12 h-12 rounded-xl border border-amber/20 bg-amber/[0.04] flex items-center justify-center transition-all duration-300 group-hover:border-amber/40 group-hover:bg-amber/8 group-hover:scale-105">
                      <Icon className="w-5 h-5 text-amber" />
                    </div>
                  </div>

                  <h3 className="text-white font-bold text-xl mb-3 leading-snug relative z-10 group-hover:text-amber transition-colors duration-200">
                    {feature.title}
                  </h3>
                  <p className="text-brand-muted text-sm leading-relaxed relative z-10 max-w-prose">
                    {feature.description}
                  </p>
                </m.div>
              </m.div>


            );
          })}
        </m.div>
      </div>


      {/* Hairline bottom */}
      <div className="hairline-amber absolute bottom-0 left-0 right-0" />
    </section>

  );
}
