import { resend } from "./resend";

export async function sendVerificationEmail({
  to,
  firstName,
  token,
}: {
  to: string;
  firstName: string;
  token: string;
}) {
  const verifyUrl = `${process.env.APP_URL}/verify-email?token=${token}`;

  await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL!,
    to,
    subject: "Verify your ToolFusion email",
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6;">
        <h2>Welcome to ToolFusion, ${firstName}!</h2>
        <p>Please verify your email address by clicking the button below:</p>
        <p>
          <a href="${verifyUrl}" style="display:inline-block;padding:12px 20px;background:#111;color:#fff;text-decoration:none;border-radius:8px;">
            Verify Email
          </a>
        </p>
        <p>If the button doesn't work, use this link:</p>
        <p>${verifyUrl}</p>
        <p>This link will expire in 24 hours.</p>
      </div>
    `,
  });
}

export async function sendResetPasswordEmail({
  to,
  firstName,
  token,
}: {
  to: string;
  firstName: string;
  token: string;
}) {
  const resetUrl = `${process.env.APP_URL}/reset-password?token=${token}`;

  await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL!,
    to,
    subject: "Reset your password",
    html: `
      <div style="font-family: Arial;">
        <h2>Password Reset</h2>
        <p>Hi ${firstName},</p>
        <p>Click below to reset your password:</p>
        <a href="${resetUrl}" style="padding:10px 20px;background:#111;color:#fff;border-radius:8px;text-decoration:none;">
          Reset Password
        </a>
        <p>If this wasn’t you — ignore this email.</p>
      </div>
    `,
  });
}