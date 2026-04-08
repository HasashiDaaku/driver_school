"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { openSlots, addToWaitlist } from "@/lib/data/waitlist";
import { getInstructorById } from "@/lib/data/instructors";
import { useWaitlistStore } from "@/store/waitlistStore";
import { formatDate, formatTime, relativeTime } from "@/lib/utils";
import { Bell, CheckCircle, Zap } from "lucide-react";
import { sendWaitlistNotificationSMS } from "@/lib/api/twilio";

export default function InstantCancellationFeed() {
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

  if (openSlots.length === 0) {
    return (
      <div className="glass-card border border-white/10 p-5 text-center text-gray-500 rounded-xl">
        <Bell className="w-8 h-8 mx-auto mb-2 opacity-30" />
        <p className="text-sm font-bold text-white mb-1">No cancellations right now</p>
        <p className="text-xs">Check back soon — updates are live</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2 mb-1">
        <div className="w-2 h-2 rounded-full bg-brand-orange animate-pulse shadow-[0_0_6px_rgba(255,107,44,0.8)]" />
        <h3 className="text-white font-bold text-sm">Live Cancellations</h3>
      </div>

      {openSlots.map((slot, i) => {
        const instructor = getInstructorById(slot.instructorId);
        const isJoined = joinedSlots.has(slot.id);
        const isClaimed = claimedSlots.has(slot.id);
        const isFormOpen = activeFormSlotId === slot.id;

        return (
          <motion.div
            key={slot.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -3, scale: 1.015 }}
            transition={{ delay: i * 0.04, duration: 0.2 }}
            className={`relative rounded-xl border flex flex-col overflow-hidden transition-all duration-300 cursor-default hover:shadow-[0_12px_24px_rgba(0,0,0,0.3)] ${
              isClaimed
                ? "border-l-4 border-l-brand-green border-white/8 hover:border-white/20"
                : isJoined
                ? "border-l-4 border-l-brand-orange border-white/8 hover:border-white/20"
                : "border-l-4 border-l-brand-amber border-white/8 hover:border-white/15"
            }`}
            style={{
              background: "rgba(30,36,54,0.7)",
              backdropFilter: "blur(12px)",
            }}
          >
            <div className="p-4">
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 text-[10px]">
                    Opened {relativeTime(slot.cancelledAt)}
                  </span>
                  {slot.waitlistCount === 0 && (
                    <span className="text-[10px] bg-brand-green/15 text-brand-green border border-brand-green/20 px-1.5 py-0.5 rounded-full font-semibold">
                      New
                    </span>
                  )}
                </div>

                <p className="text-white font-black text-base">
                  {formatDate(slot.date)}
                </p>
                <p className="text-brand-orange font-bold text-xs">
                  {formatTime(slot.timeSlot)}
                </p>

                {instructor && (
                  <div className="flex items-center gap-2 mt-1">
                    <div
                      className="w-5 h-5 rounded flex items-center justify-center text-white text-[10px] font-bold"
                      style={{ backgroundColor: instructor.avatarBg }}
                    >
                      {instructor.avatarInitials}
                    </div>
                    <span className="text-gray-300 text-xs truncate max-w-[120px]">{instructor.name}</span>
                  </div>
                )}

                {/* Action buttons */}
                <div className="mt-3 flex gap-2 w-full">
                  {!isClaimed && !isJoined ? (
                    <>
                      <button
                        onClick={() => handleClaim(slot.id)}
                        className="btn-primary flex-1 flex items-center justify-center gap-1.5 text-xs py-1.5 px-3 whitespace-nowrap"
                      >
                        <Zap className="w-3 h-3" />
                        Claim
                      </button>
                      <button
                        onClick={() => setActiveFormSlotId(isFormOpen ? null : slot.id)}
                        className="btn-ghost flex-1 flex items-center justify-center gap-1.5 text-xs py-1.5 px-3 whitespace-nowrap"
                      >
                        <Bell className="w-3 h-3" />
                        Waitlist
                        {slot.waitlistCount > 0 && (
                          <span className="bg-white/20 text-[10px] rounded-full px-1">
                            {slot.waitlistCount}
                          </span>
                        )}
                      </button>
                    </>
                  ) : isClaimed ? (
                    <div className="flex items-center gap-1 text-brand-green font-semibold text-xs w-full justify-center">
                      <CheckCircle className="w-4 h-4" />
                      Claimed!
                    </div>
                  ) : (
                    <div className="flex items-center gap-1 text-brand-orange font-semibold text-xs w-full justify-center">
                      <Bell className="w-4 h-4" />
                      On Waitlist
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Waitlist join form */}
            <AnimatePresence>
              {isFormOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="border-t border-white/8 bg-brand-slate/20 overflow-hidden"
                >
                  <div className="p-4 flex flex-col gap-2">
                    <p className="text-gray-300 text-xs font-semibold">Join Waitlist</p>
                    <input
                      type="text"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData((d) => ({ ...d, name: e.target.value }))}
                      className="bg-brand-slate/60 border border-white/10 rounded-lg px-3 py-1.5 text-white placeholder-gray-500 text-xs focus:outline-none focus:ring-1 focus:ring-brand-orange/50"
                    />
                    <div className="flex gap-1.5">
                      {(["sms", "email"] as const).map((m) => (
                        <button
                          key={m}
                          onClick={() => setMethod(m)}
                          className={`text-[10px] px-2 py-0.5 rounded border transition-all ${
                            method === m
                              ? "border-brand-orange bg-brand-orange/10 text-brand-orange"
                              : "border-white/10 text-gray-500"
                          }`}
                        >
                          {m.toUpperCase()}
                        </button>
                      ))}
                    </div>
                    <input
                      type={method === "email" ? "email" : "tel"}
                      placeholder={method === "sms" ? "Phone number" : "Email address"}
                      value={formData.contact}
                      onChange={(e) => setFormData((d) => ({ ...d, contact: e.target.value }))}
                      className="bg-brand-slate/60 border border-white/10 rounded-lg px-3 py-1.5 text-white placeholder-gray-500 text-xs focus:outline-none focus:ring-1 focus:ring-brand-orange/50"
                    />
                    <button
                      onClick={() => handleJoinSubmit(slot.id)}
                      disabled={!formData.name || !formData.contact}
                      className="btn-primary mt-1 flex items-center justify-center gap-1.5 text-xs py-1.5 disabled:opacity-40"
                    >
                      <Bell className="w-3 h-3" />
                      Notify Me
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}
