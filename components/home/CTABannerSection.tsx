"use client";

import { Link } from "next-view-transitions";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

export default function CTABannerSection() {
  return (
    <section className="section-padding relative overflow-hidden" style={{ background: "#141F42" }}>
      {/* Cyan ambient background light */}
      <div className="absolute bottom-[-10%] right-[-10%] w-[450px] h-[450px] pointer-events-none bg-radial-gradient from-cyan/5 to-transparent filter blur-3xl opacity-35" />

      <div className="container-max px-6 sm:px-10">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-2xl p-10 sm:p-16"
          style={{
            background: "linear-gradient(135deg, rgba(20,31,66,0.95) 0%, rgba(28,43,90,0.95) 100%)",
            border: "1px solid rgba(245,166,35,0.18)",
            boxShadow: "0 0 80px rgba(245,166,35,0.06), inset 0 1px 0 rgba(245,166,35,0.12)",
          }}
        >
          {/* Top amber hairline */}
          <div className="absolute top-0 left-0 right-0 h-[1px]" style={{ background: "linear-gradient(90deg, transparent, rgba(245,166,35,0.7), transparent)" }} />

          {/* Background ambient glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: "radial-gradient(ellipse at center, rgba(245,166,35,0.05) 0%, transparent 65%)",
              position: "absolute",
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 text-center">
            {/* Label */}
            <p className="text-amber/60 text-xs tracking-[0.3em] uppercase font-semibold mb-6">
              Begin your journey
            </p>

            <h2 className="font-display text-4xl sm:text-5xl font-black text-white mb-4 leading-[1.1]">
              Ready to drive with <em className="text-gradient not-italic">confidence?</em>
            </h2>

            <p className="text-brand-muted text-base mb-10 max-w-md mx-auto leading-relaxed">
              Flexible packages, smart scheduling, and the right instructor — built for you.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/book" className="btn-primary flex items-center gap-2">
                Book a Lesson
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
              <Link href="/packages" className="btn-secondary flex items-center gap-2">
                View Packages
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>

  );
}
