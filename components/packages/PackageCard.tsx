"use client";

import { motion } from "framer-motion";
import { Check, Star, Trophy, Zap } from "lucide-react";
import { LessonPackage } from "@/lib/data/packages";
import { usePaymentStore } from "@/store/paymentStore";
import { formatCurrency } from "@/lib/utils";

interface PackageCardProps {
  pkg: LessonPackage;
}

const iconMap = { Zap, Star, Trophy };

export default function PackageCard({ pkg }: PackageCardProps) {
  const { selectPackage } = usePaymentStore();
  const Icon = iconMap[pkg.iconName as keyof typeof iconMap] || Zap;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className={`relative rounded-2xl border flex flex-col overflow-hidden transition-all duration-300 ${
        pkg.popular
          ? "border-brand-orange/40 shadow-[0_16px_48px_rgba(255,107,44,0.2)] scale-[1.03]"
          : "border-white/8 hover:border-white/16 shadow-lg"
      } hover:-translate-y-2 hover:shadow-2xl`}
      style={{
        background: pkg.popular 
          ? "linear-gradient(135deg, rgba(45, 52, 72, 0.85) 0%, rgba(30, 36, 54, 0.95) 100%)"
          : "rgba(30, 36, 54, 0.8)",
        backdropFilter: "blur(16px)",
      }}
    >
      {/* Top accent light border line */}
      <div className={`h-[2px] w-full bg-gradient-to-r from-transparent ${
        pkg.popular ? "via-brand-orange" : "via-brand-orange/40"
      } to-transparent`} />
      {pkg.popular && (
        <div className="bg-brand-orange text-white text-xs font-bold text-center py-1.5 px-4 tracking-wider uppercase">
          Most Popular
        </div>
      )}

      <div className="p-7 flex flex-col flex-1">
        {/* Icon + name */}
        <div className="flex items-center gap-3 mb-4">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
            pkg.popular ? "bg-brand-orange/20 border border-brand-orange/40" : "bg-white/10 border border-white/15"
          }`}>
            <Icon className={`w-6 h-6 ${pkg.popular ? "text-brand-orange" : "text-gray-300"}`} />
          </div>
          <div>
            <h3 className="text-white font-black text-xl">{pkg.name}</h3>
            <p className="text-gray-400 text-xs">{pkg.tagline}</p>
          </div>
        </div>

        {/* Price */}
        <div className="mb-6">
          <div className="flex items-baseline gap-1">
            <span className="text-4xl font-black text-white">
              {formatCurrency(pkg.price)}
            </span>
          </div>
          <p className="text-gray-500 text-sm mt-0.5">
            {pkg.lessonCount} one-hour lessons
          </p>
          <p className="text-gray-500 text-xs">
            Min. deposit: {formatCurrency(pkg.depositMin)} — split the rest
          </p>
        </div>

        {/* Features */}
        <ul className="flex flex-col gap-2.5 flex-1 mb-6">
          {pkg.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5 text-sm text-gray-300">
              <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                pkg.popular ? "text-brand-orange" : "text-brand-green"
              }`} />
              {feature}
            </li>
          ))}
        </ul>

        {/* CTA */}
        <button
          onClick={() => selectPackage(pkg)}
          className={`w-full py-3.5 font-bold text-sm rounded-xl transition-all duration-200 ${
            pkg.popular
              ? "btn-primary"
              : "bg-white/10 hover:bg-white/15 text-white border border-white/15 hover:border-white/25"
          }`}
        >
          Get Started
        </button>
      </div>
    </motion.div>
  );
}
