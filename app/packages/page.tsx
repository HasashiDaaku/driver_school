"use client";

import { lessonPackages } from "@/lib/data/packages";
import PackageCard from "@/components/packages/PackageCard";
import SplitPaymentModal from "@/components/packages/SplitPaymentModal";
import { Scissors, Shield, RotateCcw } from "lucide-react";

export default function PackagesPage() {
  return (
    <div className="relative section-padding bg-brand-dark min-h-screen overflow-hidden noise-bg">
      {/* Ambient glow orbs */}
      <div 
        className="absolute top-24 left-1/4 w-[500px] h-[500px] pointer-events-none"
        style={{ 
          position: "absolute",
          background: "radial-gradient(circle, rgba(255,107,44,0.06) 0%, transparent 69%)", 
          filter: "blur(50px)" 
        }} 
        aria-hidden="true"
      />
      <div 
        className="absolute bottom-10 right-1/4 w-[400px] h-[400px] pointer-events-none"
        style={{ 
          position: "absolute",
          background: "radial-gradient(circle, rgba(59,130,246,0.06) 0%, transparent 70%)", 
          filter: "blur(50px)" 
        }} 
        aria-hidden="true"
      />

      <div className="container-max relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <h1 className="text-3xl sm:text-4xl font-black text-white mb-4">
            Choose your <span className="text-gradient">package</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-xl mx-auto mb-8">
            All packages include our smart scheduling, rubric tracker, and the
            frictionless split-payment tool.
          </p>

          {/* Trust badges */}
          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <Scissors className="w-4 h-4 text-brand-orange" />
              Split payment across 2 cards
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-brand-green" />
              Secure payment links
            </div>
            <div className="flex items-center gap-2">
              <RotateCcw className="w-4 h-4 text-blue-400" />
              Free reschedule (Standard+)
            </div>
          </div>
        </div>

        {/* Combined Layout Grid */}
        <div className="grid lg:grid-cols-4 gap-8 items-start mb-12">
          {/* Package grid */}
          <div className="lg:col-span-3 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {lessonPackages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>

          {/* Split payment explainer */}
          <div className="lg:col-span-1">
            <div className="glass-card border border-brand-orange/20 bg-brand-orange/5 p-5 rounded-2xl sticky top-24 shadow-md">
              <h3 className="text-white font-bold text-sm mb-3 flex items-center gap-2">
                <Scissors className="w-4 h-4 text-brand-orange" />
                How Split Payment Works
              </h3>
              <ol className="flex flex-col gap-3 text-xs text-gray-400">
                <li className="flex items-start gap-2">
                  <span className="w-5 h-5 rounded-full bg-brand-orange/20 text-brand-orange text-[10px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">1</span>
                  Click "Get Started" on any package
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-5 h-5 rounded-full bg-brand-orange/20 text-brand-orange text-[10px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">2</span>
                  Slide to set how much you want to pay as a deposit
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-5 h-5 rounded-full bg-brand-orange/20 text-brand-orange text-[10px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">3</span>
                  Enter your parent's phone number or email
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-5 h-5 rounded-full bg-brand-orange/20 text-brand-orange text-[10px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">4</span>
                  Generate a secure link — they pay the remainder directly
                </li>
              </ol>
            </div>
          </div>
        </div>
      </div>

      {/* Split Payment Modal (controlled by Zustand) */}
      <SplitPaymentModal />
    </div>
  );
}
