"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Star, ChevronRight } from "lucide-react";
import { instructors } from "@/lib/data/instructors";
import InstructorCard from "@/components/instructors/InstructorCard";


export default function InstructorPreviewSection() {
  const preview = instructors.slice(0, 3);

  return (
    <section className="section-padding bg-brand-dark relative overflow-hidden">
      {/* Section ambient glow */}
      <div className="absolute bottom-0 right-[10%] w-[400px] h-[400px] pointer-events-none bg-radial-gradient from-amber/5 to-transparent filter blur-3xl opacity-30" />
      <div className="absolute top-[20%] left-[5%] w-[450px] h-[450px] pointer-events-none bg-radial-gradient from-cyan/4 to-transparent filter blur-3xl opacity-25" />

      <div className="container-max relative z-10">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-fr">
          {/* Tile 1: Header/Intro (Span 2) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            whileHover={{ y: -4, scale: 1.01, transition: { duration: 0.2, ease: "easeOut" } }}
            className="md:col-span-2 glass-premium p-8 flex flex-col justify-center relative overflow-hidden cursor-default"
          >
            <div className="absolute inset-0 z-0 bg-gradient-to-br from-amber/[0.04] to-transparent pointer-events-none" />

            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl font-display font-black text-white mb-2 leading-[1.1]">
                Meet your{" "}
                <span className="text-gradient hover:animate-pulse">instructors</span>
              </h2>
              <p className="text-brand-muted text-sm max-w-sm mb-6 leading-relaxed">
                Every instructor has a unique teaching style. Find the one that makes sense for you with adaptive video metrics.
              </p>
              <div>
                <Link
                  href="/instructors"
                  className="btn-secondary inline-flex items-center gap-1.5 text-xs px-4 py-2 border-amber/10 hover:border-amber/30 hover:bg-amber/[0.04]"
                >
                  View All Instructors
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Tile 2 & 3: Instructors 1 & 2 */}
          {preview.slice(0, 2).map((instructor, i) => (
            <motion.div
              key={instructor.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.15 + 0.2 }}
              className="lg:col-span-1"
            >
              <InstructorCard instructor={instructor} />
            </motion.div>
          ))}

          {/* Tile 4: Stat Card (Span 2) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.35 }}
            whileHover={{ y: -4, scale: 1.01, transition: { duration: 0.2, ease: "easeOut" } }}
            className="md:col-span-2 glass-premium p-8 flex flex-col justify-center relative overflow-hidden group hover:bg-white/[0.02] transition-colors duration-300 cursor-default"
          >
            <div className="absolute -right-8 -bottom-8 w-40 h-40 bg-amber/[0.06] rounded-full blur-[40px] group-hover:bg-amber/[0.08] transition-opacity duration-300" />

            <p className="text-amber/60 text-xs tracking-[0.25em] uppercase font-semibold mb-2">
              Performance Index
            </p>
            <div className="text-4xl sm:text-5xl font-display font-black text-white mb-1.5 flex items-baseline gap-2">
              93% <span className="text-sm font-semibold text-brand-green tracking-wide">First-Time Pass</span>
            </div>
            <p className="text-brand-muted text-sm leading-relaxed max-w-sm">
              Our split-payment certified booking paths map students to instructors who fit their driving profile perfectly.
            </p>
          </motion.div>

          {/* Tile 5: Instructor 3 */}
          {preview.slice(2, 3).map((instructor, i) => (
            <motion.div
              key={instructor.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.45 }}
              className="lg:col-span-1"
            >
              <InstructorCard instructor={instructor} />
            </motion.div>
          ))}

          {/* Tile 6: Action CTA (Span 1) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.55 }}
            whileHover={{ y: -4, scale: 1.01, transition: { duration: 0.2, ease: "easeOut" } }}
            className="lg:col-span-1 glass-premium p-8 flex flex-col justify-center relative text-center group bg-gradient-to-b from-amber/[0.08] to-transparent cursor-default"
          >
            <div className="relative z-10 w-full">

              <h4 className="text-white font-black text-lg mb-1.5 leading-tight">Ready to book?</h4>
              <p className="text-brand-muted text-xs mb-5 max-w-[160px] mx-auto leading-normal">Secured matching in less than 30 seconds.</p>
              <Link
                href="/book"
                className="btn-primary text-xs w-full py-2.5 rounded-xl shadow-[0_0_20px_rgba(245,166,35,0.15)] flex items-center justify-center gap-1.5"
              >
                Get Started
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
