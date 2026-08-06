import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendOtpEmail(to: string, code: string, purpose: "signup" | "login") {
  const subject =
    purpose === "signup"
      ? "Verify your account - Marwari College Portal"
      : "Your login code - Marwari College Portal";

  await resend.emails.send({
    from: "Marwari College Portal <onboarding@resend.dev>",
    to,
    subject,
    html: `<div style="font-family: sans-serif; padding: 20px;">
      <h2>Marwari College Complaint Portal</h2>
      <p>Your one-time verification code is:</p>
      <p style="font-size: 32px; font-weight: bold; letter-spacing: 4px;">${code}</p>
      <p>This code expires in 10 minutes. If you didn't request this, you can ignore this email.</p>
    </div>`,
  });
}