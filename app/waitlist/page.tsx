"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { openSlots, addToWaitlist } from "@/lib/data/waitlist";
import { getInstructorById } from "@/lib/data/instructors";
import { useWaitlistStore } from "@/store/waitlistStore";
import { formatDate, formatTime, relativeTime } from "@/lib/utils";
import { Bell, CheckCircle, Users, Clock, Zap } from "lucide-react";
import { sendWaitlistNotificationSMS } from "@/lib/api/twilio";

export default function WaitlistPage() {
  const { joinedSlots, claimedSlots, joinWaitlist, claimSlot, activeFormSlotId, setActiveFormSlotId } =
    useWaitlistStore();

  const [formData, setFormData] = useState({ name: "", contact: "" });
  const [method, setMethod] = useState<"sms" | "email">("sms");
  const [justClaimed, setJustClaimed] = useState<string | null>(null);

  function handleClaim(slotId: string) {
    claimSlot(slotId);
    setJustClaimed(slotId);
    setTimeout(() => setJustClaimed(null), 3000);
  }

  async function handleJoinSubmit(slotId: string) {
    if (!formData.name || !formData.contact) return;
    addToWaitlist({ slotId, name: formData.name, contact: formData.contact, method });
    // Fire mock SMS notification as confirmation
    const slot = openSlots.find((s) => s.id === slotId);
    if (slot) {
      await sendWaitlistNotificationSMS(
        formData.contact,
        formatDate(slot.date),
        formatTime(slot.timeSlot),
        `http://localhost:3000/waitlist/claim/${slotId}`
      );
    }
    joinWaitlist(slotId);
    setFormData({ name: "", contact: "" });
  }

  return (
    <div className="relative section-padding bg-brand-dark min-h-screen overflow-hidden noise-bg">
      {/* Ambient glow orbs */}
      <div 
        className="absolute top-12 left-1/4 w-[500px] h-[500px] pointer-events-none"
        style={{ 
          background: "radial-gradient(circle, rgba(255,107,44,0.06) 0%, transparent 69%)", 
          filter: "blur(50px)" 
        }} 
        aria-hidden="true"
      />
      <div 
        className="absolute bottom-20 right-1/4 w-[400px] h-[400px] pointer-events-none"
        style={{ 
          background: "radial-gradient(circle, rgba(59,130,246,0.05) 0%, transparent 70%)", 
          filter: "blur(50px)" 
        }} 
        aria-hidden="true"
      />

      <div className="container-max max-w-3xl relative z-10">
        {/* Header */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 bg-brand-orange/12 border border-brand-orange/30 rounded-full px-4 py-1.5 mb-4 shadow-sm">
            <Zap className="w-3.5 h-3.5 text-brand-orange animate-pulse" />
            <span className="text-brand-orange text-sm font-medium">Live Cancellations</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white mb-3">
            Grab a <span className="text-gradient">cancelled slot</span>
          </h1>
          <p className="text-gray-400 text-base max-w-xl">
            These slots just opened up from cancellations. Claim one now or join the waitlist — the system will text you if a slot you're waiting for becomes available.
          </p>
        </div>

        {openSlots.length === 0 ? (
          <div className="text-center py-20 text-gray-500">
            <Bell className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p className="text-lg font-semibold">No open slots right now</p>
            <p className="text-sm">Check back soon — we update this in real time</p>
          </div>
        ) : (
          <div className="flex flex-col gap-5">
            {openSlots.map((slot, i) => {
              const instructor = getInstructorById(slot.instructorId);
              const isJoined = joinedSlots.has(slot.id);
              const isClaimed = claimedSlots.has(slot.id);
              const isFormOpen = activeFormSlotId === slot.id;

              return (
                <motion.div
                  key={slot.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className={`relative rounded-x1 border flex flex-col overflow-hidden transition-all duration-300 hover:border-white/16 hover:shadow-lg ${
                    isClaimed
                      ? "border-l-4 border-l-brand-green border-white/8"
                      : isJoined
                      ? "border-l-4 border-l-brand-orange border-white/8"
                      : "border-l-4 border-l-brand-amber border-white/8 shadow-[0_4px_16px_rgba(245,158,11,0.04)]"
                  }`}
                  style={{
                    background: "rgba(30,36,54,0.85)",
                    backdropFilter: "blur(16px)",
                  }}
                >
                  {/* Slot info */}
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-4 flex-wrap">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          {slot.waitlistCount === 0 && (
                            <span className="text-xs bg-brand-green/20 text-brand-green border border-brand-green/30 px-2 py-0.5 rounded-full font-semibold">
                              🆕 First to see this!
                            </span>
                          )}
                          <span className="text-gray-500 text-xs">
                            Opened {relativeTime(slot.cancelledAt)}
                          </span>
                        </div>
                        <p className="text-white font-black text-xl">
                          {formatDate(slot.date)} at {formatTime(slot.timeSlot)}
                        </p>
                        {instructor && (
                          <div className="flex items-center gap-2 mt-1.5">
                            <div
                              className="w-6 h-6 rounded-md flex items-center justify-center text-white text-xs font-bold"
                              style={{ backgroundColor: instructor.avatarBg }}
                            >
                              {instructor.avatarInitials}
                            </div>
                            <span className="text-gray-300 text-sm">{instructor.name}</span>
                            <span className="text-brand-green text-xs">· {instructor.passRate}% pass rate</span>
                          </div>
                        )}
                      </div>

                      {/* Action buttons */}
                      {!isClaimed && !isJoined ? (
                        <div className="flex flex-col sm:flex-row gap-2">
                          <button
                            onClick={() => handleClaim(slot.id)}
                            className="btn-primary flex items-center gap-1.5 text-sm py-2 px-4 whitespace-nowrap"
                          >
                            <Zap className="w-3.5 h-3.5" />
                            Claim Now
                          </button>
                          <button
                            onClick={() => setActiveFormSlotId(isFormOpen ? null : slot.id)}
                            className="btn-ghost flex items-center gap-1.5 text-sm py-2 px-4 whitespace-nowrap"
                          >
                            <Bell className="w-3.5 h-3.5" />
                            Join Waitlist
                            {slot.waitlistCount > 0 && (
                              <span className="bg-white/20 text-xs rounded-full px-1.5">
                                {slot.waitlistCount}
                              </span>
                            )}
                          </button>
                        </div>
                      ) : isClaimed ? (
                        <div className="flex items-center gap-2 text-brand-green font-semibold text-sm">
                          <CheckCircle className="w-5 h-5" />
                          Claimed!
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 text-brand-orange font-semibold text-sm">
                          <Bell className="w-4 h-4" />
                          On Waitlist
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Waitlist join form */}
                  <AnimatePresence>
                    {isFormOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="border-t border-white/10 bg-brand-slate/30 overflow-hidden"
                      >
                        <div className="p-5 flex flex-col gap-3">
                          <p className="text-gray-300 text-sm font-semibold">
                            Join the waitlist for this slot
                          </p>
                          <p className="text-gray-500 text-xs">
                            We'll text or email you immediately if it becomes available.
                          </p>
                          <input
                            type="text"
                            placeholder="Your name"
                            value={formData.name}
                            onChange={(e) => setFormData((d) => ({ ...d, name: e.target.value }))}
                            className="bg-brand-slate/60 border border-white/15 rounded-xl px-4 py-2.5 text-white placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/50"
                          />
                          <div className="flex gap-2">
                            {(["sms", "email"] as const).map((m) => (
                              <button
                                key={m}
                                onClick={() => setMethod(m)}
                                className={`text-xs px-3 py-1.5 rounded-lg border transition-all ${
                                  method === m
                                    ? "border-brand-orange bg-brand-orange/10 text-brand-orange"
                                    : "border-white/15 text-gray-400"
                                }`}
                              >
                                {m.toUpperCase()}
                              </button>
                            ))}
                          </div>
                          <input
                            type={method === "email" ? "email" : "tel"}
                            placeholder={method === "sms" ? "Phone: +1 (416) 555-0000" : "Email address"}
                            value={formData.contact}
                            onChange={(e) => setFormData((d) => ({ ...d, contact: e.target.value }))}
                            className="bg-brand-slate/60 border border-white/15 rounded-xl px-4 py-2.5 text-white placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/50"
                          />
                          <button
                            onClick={() => handleJoinSubmit(slot.id)}
                            disabled={!formData.name || !formData.contact}
                            className="btn-primary flex items-center justify-center gap-1.5 text-sm disabled:opacity-40"
                          >
                            <Bell className="w-4 h-4" />
                            Notify Me When Available
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
