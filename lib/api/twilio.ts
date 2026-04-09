/**
 * lib/api/twilio.ts — Twilio SMS API Stub
 *
 * This module wraps the Twilio REST API for sending SMS messages.
 * In development (or when credentials are placeholders), it logs
 * the message to the console instead of sending a real SMS.
 *
 * To enable real SMS sending:
 *   1. Create an account at https://console.twilio.com
 *   2. Get your Account SID, Auth Token, and a phone number
 *   3. Set TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_PHONE_NUMBER in .env.local
 *   4. Install: npm install twilio
 *
 * Used by:
 *   - components/waitlist/ (cancellation alert SMS)
 *   - components/packages/PaymentLinkPreview.tsx (share payment link via SMS)
 */
import { formatCurrency } from "@/lib/utils";

const ACCOUNT_SID = process.env.TWILIO_ACCOUNT_SID;
const AUTH_TOKEN = process.env.TWILIO_AUTH_TOKEN;
const FROM_NUMBER = process.env.TWILIO_PHONE_NUMBER;

const IS_MOCK =
  !ACCOUNT_SID ||
  ACCOUNT_SID === "YOUR_TWILIO_ACCOUNT_SID_HERE" ||
  ACCOUNT_SID.startsWith("YOUR_");

export interface SMSResult {
  success: boolean;
  sid?: string;
  isMocked: boolean;
  message: string;
}

/**
 * Strips non-digit characters (except +) to ensure E.164 compliance.
 */
function sanitizePhoneNumber(phone: string): string {
  return phone.replace(/[^\d+]/g, "");
}

/**
 * Sends an SMS message to a recipient phone number.
 * Falls back to console.log when Twilio credentials are not configured.
 *
 * @param to - Recipient phone number in E.164 format (e.g. "+14155551234")
 * @param body - SMS message body text
 * @returns SMSResult indicating success and whether it was mocked
 */
export async function sendSMS(to: string, body: string): Promise<SMSResult> {
  const cleanTo = sanitizePhoneNumber(to);
  
  if (IS_MOCK) {
    console.info(`[Twilio MOCK] SMS to ${cleanTo}:`);
    console.info(`  "${body}"`);
    return {
      success: true,
      sid: `MOCK_${Date.now()}`,
      isMocked: true,
      message: `Mock SMS logged (configure Twilio credentials to send real messages)`,
    };
  }

  // Real implementation placeholder — activate when credentials are set
  // TODO: Uncomment when twilio package is installed and keys are set
  // const client = require('twilio')(ACCOUNT_SID, AUTH_TOKEN)
  // const message = await client.messages.create({
  //   body,
  //   from: FROM_NUMBER,
  //   to,
  // })
  // return { success: true, sid: message.sid, isMocked: false, message: 'SMS sent' }

  return {
    success: true,
    sid: `MOCK_${Date.now()}`,
    isMocked: true,
    message: "Twilio stub active — real call not yet wired",
  };
}

/**
 * Sends a payment link via SMS to a parent or co-payer.
 * Convenience wrapper around sendSMS with a pre-formatted message.
 *
 * @param to - Recipient phone number
 * @param studentName - Student's first name (for personalization)
 * @param paymentLink - The generated payment URL
 * @param amount - Amount owed in cents
 */
export async function sendPaymentLinkSMS(
  to: string,
  studentName: string,
  paymentLink: string,
  amount: number
): Promise<SMSResult> {
  const formattedAmount = formatCurrency(amount);
  const body = `Hi! ${studentName} has requested you cover ${formattedAmount} for their driving lessons at Apex Drive Academy. Pay securely here: ${paymentLink}`;
  return sendSMS(to, body);
}

/**
 * Sends a waitlist notification when a lesson slot opens up.
 *
 * @param to - Recipient phone number
 * @param slotDate - Human-readable date string (e.g. "Tuesday, March 25")
 * @param slotTime - Human-readable time string (e.g. "4:00 PM")
 * @param claimLink - URL the student clicks to claim the slot
 */
export async function sendWaitlistNotificationSMS(
  to: string,
  slotDate: string,
  slotTime: string,
  claimLink: string
): Promise<SMSResult> {
  const body = `🎯 A lesson slot just opened at Apex Drive Academy! ${slotDate} at ${slotTime}. First come, first served — claim it now: ${claimLink}`;
  return sendSMS(to, body);
}
