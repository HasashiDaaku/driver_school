"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Priya R.",
    age: "19",
    instructorName: "Sofia P.",
    rating: 5,
    text: "The rubric dashboard literally showed me what I was failing before the test — zero surprises. Passed my G2 on the first try.",
    initials: "PR",
  },
  {
    id: 2,
    name: "Tyler K.",
    age: "17",
    instructorName: "Jamie T.",
    rating: 5,
    text: "My mum paid the rest with that split payment link. So easy. Jamie was brilliant — somehow I learned way more than expected.",
    initials: "TK",
  },
  {
    id: 3,
    name: "Helen M.",
    age: "52",
    instructorName: "Diane K.",
    rating: 5,
    text: "I hadn't driven in 14 years. Diane was incredibly patient. The booking system was easy and my instructor was always on time.",
    initials: "HM",
  },
  {
    id: 4,
    name: "Marcus D.",
    age: "21",
    instructorName: "Leon B.",
    rating: 5,
    text: "Second attempt at a different school after failing once. With Apex I could see exactly what the examiner was looking for.",
    initials: "MD",
  },
];

// Duplicate for seamless marquee
const doubled = [...testimonials, ...testimonials];

export default function TestimonialsSection() {
  return (
    <section
      className="relative py-24 overflow-hidden"
      style={{ background: "#1C2B5A" }}
    >
      <div className="hairline-amber absolute top-0 left-0 right-0" />
      <div className="hairline-amber absolute bottom-0 left-0 right-0" />

      {/* Ambient Gradient Lights */}
      <div className="absolute top-[20%] right-[-10%] w-[450px] h-[450px] pointer-events-none bg-radial-gradient from-amber/8 to-transparent filter blur-3xl opacity-35" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[450px] h-[450px] pointer-events-none bg-radial-gradient from-cyan/5 to-transparent filter blur-3xl opacity-30" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55 }}
        className="container-max px-6 sm:px-10 mb-14"
      >
        <p className="text-amber/60 text-xs tracking-[0.25em] uppercase font-semibold mb-4">
          Student Stories
        </p>
        <h2 className="font-display text-4xl sm:text-5xl font-black text-white leading-[1.1]">
          What students <em className="text-gradient not-italic">say</em>
        </h2>
      </motion.div>

      {/* Marquee carousel */}
      <div className="relative overflow-hidden">
        {/* Fade masks */}
        <div
          className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: "linear-gradient(90deg, #1C2B5A, transparent)" }}
        />
        <div
          className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: "linear-gradient(270deg, #1C2B5A, transparent)" }}
        />

        <div
          className="flex gap-5 animate-marquee"
          style={{ width: "max-content" }}
        >
          {doubled.map((t, i) => (
            <motion.div
              key={`${t.id}-${i}`}
              whileHover={{ y: -4, scale: 1.015 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="w-72 flex-shrink-0 rounded-2xl p-6 border border-amber/12 hover:border-amber/30 hover:shadow-[0_15px_35px_rgba(0,0,0,0.35)] flex flex-col gap-4 cursor-default transition-all duration-300"
              style={{ background: "rgba(20,31,66,0.9)", backdropFilter: "blur(20px)" }}
            >
              {/* Stars */}
              <div className="flex gap-0.5">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-3.5 h-3.5 text-amber fill-amber" />
                ))}
              </div>

              <Quote className="w-5 h-5 text-amber/25" />

              <p className="text-white/80 text-sm leading-relaxed flex-1">{t.text}</p>

              {/* Reviewer */}
              <div className="flex items-center gap-3 pt-3 border-t border-white/6">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-bold border border-amber/30"
                  style={{ background: "rgba(245,166,35,0.12)", color: "#F5A623" }}
                >
                  {t.initials}
                </div>
                <div>
                  <div className="text-white text-sm font-semibold">{t.name}</div>
                  <div className="text-brand-muted text-[11px]">Age {t.age} · {t.instructorName}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>

  );
}
