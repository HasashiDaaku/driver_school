"use client";

import { useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useBookingStore } from "@/store/bookingStore";
import StepAddressInput from "@/components/booking/StepAddressInput";
import StepInstructorSelect from "@/components/booking/StepInstructorSelect";
import StepTimeSlotPicker from "@/components/booking/StepTimeSlotPicker";
import StepConfirm from "@/components/booking/StepConfirm";
import { MapPin, User, CalendarCheck, CheckCircle } from "lucide-react";
import InstantCancellationFeed from "@/components/booking/InstantCancellationFeed";


const steps = [
  { label: "Address", icon: MapPin },
  { label: "Instructor", icon: User },
  { label: "Time Slot", icon: CalendarCheck },
  { label: "Confirm", icon: CheckCircle },
];

function BookingWizard() {
  const { step, nextStep, prevStep, setSelectedInstructor } = useBookingStore();
  const searchParams = useSearchParams();

  // Pre-select instructor from URL param (/book?instructor=instructor-001)
  useEffect(() => {
    const instructorParam = searchParams.get("instructor");
    if (instructorParam) {
      setSelectedInstructor(instructorParam);
    }
  }, [searchParams, setSelectedInstructor]);

  return (
    <div className="relative section-padding bg-brand-dark min-h-screen overflow-hidden noise-bg">
      {/* Ambient glow orbs behind the form */}
      <div
        className="absolute top-24 left-1/2 -translate-x-1/2 w-[600px] h-[400px] pointer-events-none"
        style={{
          position: "absolute",
          background: "radial-gradient(ellipse at center, rgba(255,107,44,0.08) 0%, transparent 65%)",
          filter: "blur(40px)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 right-0 w-80 h-80 pointer-events-none"
        style={{
          position: "absolute",
          background: "radial-gradient(circle, rgba(59,130,246,0.07) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
        aria-hidden="true"
      />

      <div className="container-max max-w-5xl relative z-10">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-3xl sm:text-4xl font-black text-white mb-2">
            Book a <span className="text-gradient">lesson</span>
          </h1>
          <p className="text-gray-400 text-base">
            Smart scheduling that works around you and your instructor.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 flex flex-col">
            {/* Stepper */}
            <div className="flex items-center gap-0 mb-8 max-w-2xl">
              {steps.map((s, idx) => {
                const isActive = step === idx + 1;
                const isDone = step > idx + 1;
                const Icon = s.icon;
                return (
                  <div key={s.label} className="flex items-center flex-1 last:flex-none">
                    <div className="flex flex-col items-center gap-1">
                      <div
                        className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                          isDone
                            ? "border-brand-green bg-brand-green shadow-[0_0_12px_rgba(34,197,94,0.4)]"
                            : isActive
                            ? "border-brand-orange bg-brand-orange/15 shadow-[0_0_14px_rgba(255,107,44,0.35)]"
                            : "border-white/20 bg-white/5"
                        }`}
                      >
                        <Icon
                          className={`w-4 h-4 ${
                            isDone ? "text-white" : isActive ? "text-brand-orange" : "text-gray-500"
                          }`}
                        />
                      </div>
                      <span
                        className={`text-[10px] font-semibold hidden sm:block tracking-wide ${
                          isActive ? "text-brand-orange" : isDone ? "text-brand-green" : "text-gray-500"
                        }`}
                      >
                        {s.label}
                      </span>
                    </div>
                    {idx < steps.length - 1 && (
                      <div className="flex-1 h-px mx-3 relative">
                        <div className="absolute inset-0 bg-white/10 rounded-full" />
                        <div
                          className="absolute inset-0 bg-gradient-to-r from-brand-green to-brand-green/60 rounded-full transition-all duration-500"
                          style={{ width: step > idx + 1 ? "100%" : "0%" }}
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Step content card */}
            <div
              className="relative rounded-2xl overflow-hidden border border-white/10"
              style={{
                background: "rgba(30,36,54,0.85)",
                backdropFilter: "blur(20px)",
                boxShadow: "0 20px 60px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)",
              }}
            >
              {/* Top orange accent line */}
              <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-brand-orange/70 to-transparent" />
              <div className="p-6 sm:p-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.25 }}
                  >
                    {step === 1 && <StepAddressInput onNext={nextStep} />}
                    {step === 2 && <StepInstructorSelect onNext={nextStep} onBack={prevStep} />}
                    {step === 3 && <StepTimeSlotPicker onNext={nextStep} onBack={prevStep} />}
                    {step === 4 && <StepConfirm onBack={prevStep} />}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Cancellation Feed Sidebar column */}
          <div className="lg:col-span-4">
            <InstantCancellationFeed />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BookPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-brand-dark flex items-center justify-center">
        <div className="w-12 h-12 rounded-full border-2 border-amber/20 border-t-amber animate-spin" />
      </div>
    }>
      <BookingWizard />
    </Suspense>
  );
}
