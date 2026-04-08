"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  CreditCard,
  Link as LinkIcon,
  Smartphone,
  Mail,
  Copy,
  CheckCircle,
} from "lucide-react";
import { usePaymentStore } from "@/store/paymentStore";
import { formatCurrency } from "@/lib/utils";
import { sendPaymentLinkSMS } from "@/lib/api/twilio";

/**
 * SplitPaymentModal — Feature 3: Frictionless Share-the-Bill Payments
 *
 * Allows the student to:
 *   1. Set a deposit amount (slider from min to full price)
 *   2. Enter the parent/co-payer's contact info
 *   3. Generate a mock secure payment link
 *   4. Send it via mock SMS or copy it to clipboard
 */
export default function SplitPaymentModal() {
  const {
    selectedPackage,
    splitModalOpen,
    setSplitModalOpen,
    generatedPaymentLink,
    generatePaymentLink,
    smsSent,
    setSMSSent,
  } = usePaymentStore();

  const [depositAmount, setDepositAmount] = useState(0);
  const [partnerContact, setPartnerContact] = useState("");
  const [contactMethod, setContactMethod] = useState<"sms" | "email">("sms");
  const [copied, setCopied] = useState(false);
  const [sendingStep, setSendingStep] = useState<"form" | "link">("form");

  if (!selectedPackage) return null;

  const minDeposit = selectedPackage.depositMin;
  const maxDeposit = selectedPackage.price;
  const currentDeposit = depositAmount === 0 ? minDeposit : depositAmount;
  const partnerAmount = selectedPackage.price - currentDeposit;

  function handleGenerate() {
    usePaymentStore.setState({
      splitConfig: {
        depositAmount: currentDeposit,
        partnerName: "Parent",
        partnerContact,
        contactMethod,
      },
    });
    generatePaymentLink();
    setSendingStep("link");
  }

  async function handleSendSMS() {
    if (!generatedPaymentLink) return;
    await sendPaymentLinkSMS(partnerContact, "Alex", generatedPaymentLink, partnerAmount);
    setSMSSent(true);
  }

  function handleCopy() {
    if (!generatedPaymentLink) return;
    navigator.clipboard.writeText(generatedPaymentLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <AnimatePresence>
      {splitModalOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
            onClick={() => setSplitModalOpen(false)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: "spring", damping: 28, stiffness: 380 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="glass-card border border-white/20 w-full max-w-lg">
              {/* Header */}
              <div className="flex items-center justify-between p-5 border-b border-white/10">
                <div>
                  <h3 className="text-white font-bold text-base">Split the Bill</h3>
                  <p className="text-gray-400 text-xs">
                    {selectedPackage.name} Package — {formatCurrency(selectedPackage.price)}
                  </p>
                </div>
                <button
                  onClick={() => setSplitModalOpen(false)}
                  className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {sendingStep === "form" ? (
                <div className="p-5 flex flex-col gap-5">
                  {/* Deposit slider */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-white text-sm font-semibold">
                        Your deposit (pay now)
                      </label>
                      <span className="text-brand-orange font-black text-lg">
                        {formatCurrency(currentDeposit)}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={minDeposit}
                      max={maxDeposit}
                      step={500}
                      value={currentDeposit}
                      onChange={(e) => setDepositAmount(Number(e.target.value))}
                      className="w-full accent-brand-orange"
                    />
                    <div className="flex items-center justify-between text-xs text-gray-500 mt-1">
                      <span>Min: {formatCurrency(minDeposit)}</span>
                      <span>Full: {formatCurrency(maxDeposit)}</span>
                    </div>
                  </div>

                  {/* Partner amount */}
                  <div className="bg-brand-slate/60 rounded-xl p-4 border border-white/10">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-gray-300 text-sm">
                        <CreditCard className="w-4 h-4 text-brand-orange" />
                        Parent/co-payer covers:
                      </div>
                      <span className="text-white font-black text-xl">
                        {formatCurrency(partnerAmount)}
                      </span>
                    </div>
                    <p className="text-gray-500 text-xs mt-1">
                      A secure link will be generated for them to pay this amount
                    </p>
                  </div>

                  {/* Contact method */}
                  <div>
                    <label className="text-white text-sm font-semibold block mb-2">
                      Send payment link to co-payer via:
                    </label>
                    <div className="flex gap-2 mb-3">
                      {(["sms", "email"] as const).map((method) => (
                        <button
                          key={method}
                          onClick={() => setContactMethod(method)}
                          className={`flex items-center gap-1.5 px-4 py-2 rounded-lg border text-sm font-medium transition-all ${
                            contactMethod === method
                              ? "border-brand-orange bg-brand-orange/10 text-brand-orange"
                              : "border-white/15 text-gray-400 hover:border-white/25"
                          }`}
                        >
                          {method === "sms" ? (
                            <Smartphone className="w-3.5 h-3.5" />
                          ) : (
                            <Mail className="w-3.5 h-3.5" />
                          )}
                          {method === "sms" ? "SMS" : "Email"}
                        </button>
                      ))}
                    </div>
                    <input
                      type={contactMethod === "email" ? "email" : "tel"}
                      value={partnerContact}
                      onChange={(e) => setPartnerContact(e.target.value)}
                      placeholder={
                        contactMethod === "sms"
                          ? "Parent's phone: +1 (416) 555-0000"
                          : "Parent's email: parent@example.com"
                      }
                      className="w-full bg-brand-slate/60 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/50 focus:border-brand-orange"
                    />
                  </div>

                  <button
                    onClick={handleGenerate}
                    disabled={!partnerContact}
                    className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-40"
                  >
                    <LinkIcon className="w-4 h-4" />
                    Generate Secure Payment Link
                  </button>
                </div>
              ) : (
                /* Link preview step */
                <div className="p-5 flex flex-col gap-4">
                  <div className="bg-brand-green/10 border border-brand-green/30 rounded-xl p-4 flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-brand-green flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-brand-green font-semibold text-sm">
                        Payment link generated!
                      </p>
                      <p className="text-gray-400 text-xs mt-0.5">
                        Share this with your co-payer. They'll pay {formatCurrency(partnerAmount)} directly.
                      </p>
                    </div>
                  </div>

                  {/* Link display */}
                  <div className="bg-brand-slate/60 border border-white/15 rounded-xl p-3 flex items-center gap-2">
                    <p className="text-gray-300 text-xs flex-1 truncate font-mono">
                      {generatedPaymentLink}
                    </p>
                    <button
                      onClick={handleCopy}
                      className="flex items-center gap-1 text-xs text-brand-orange hover:text-brand-orange-light transition-colors flex-shrink-0 px-2 py-1.5 rounded-lg hover:bg-brand-orange/10"
                    >
                      {copied ? (
                        <><CheckCircle className="w-3.5 h-3.5" /> Copied!</>
                      ) : (
                        <><Copy className="w-3.5 h-3.5" /> Copy</>
                      )}
                    </button>
                  </div>

                  {/* Send via SMS */}
                  {contactMethod === "sms" && (
                    <button
                      onClick={handleSendSMS}
                      disabled={smsSent}
                      className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl border text-sm font-semibold transition-all ${
                        smsSent
                          ? "border-brand-green/30 bg-brand-green/10 text-brand-green"
                          : "border-brand-orange/40 bg-brand-orange/10 text-brand-orange hover:bg-brand-orange/20"
                      }`}
                    >
                      <Smartphone className="w-4 h-4" />
                      {smsSent ? "SMS Sent (Mock) ✓" : `Send via SMS to ${partnerContact}`}
                    </button>
                  )}

                  <p className="text-gray-500 text-xs text-center">
                    🔒 Mock link — configure Stripe & Twilio in .env.local for live payments
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
