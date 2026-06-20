/**
 * Masoom Medicos — branded Supabase Auth email layout.
 * Uses Go template variables: https://supabase.com/docs/guides/auth/auth-email-templates
 */

const BRAND = {
  name: "Masoom Medicos",
  tagline: "Empowering Future Doctors of Pakistan",
  primary: "#2563EB",
  accent: "#10B981",
  text: "#0F172A",
  muted: "#64748B",
  bg: "#F1F5F9",
  white: "#FFFFFF",
  supportEmail: "info@masoommedicos.com",
  siteUrl: "https://masoommedicos.com",
};

export function buildEmailHtml(options: {
  preheader: string;
  headline: string;
  body: string;
  ctaLabel: string;
  ctaUrl: string;
  footerNote?: string;
}): string {
  const { preheader, headline, body, ctaLabel, ctaUrl, footerNote } = options;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="color-scheme" content="light" />
  <title>${BRAND.name}</title>
</head>
<body style="margin:0;padding:0;background-color:${BRAND.bg};font-family:'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">${preheader}</div>
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:${BRAND.bg};padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background:${BRAND.white};border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(15,23,42,0.08);">
          <tr>
            <td style="background:linear-gradient(135deg,${BRAND.primary} 0%,#1D4ED8 100%);padding:28px 32px;text-align:center;">
              <div style="display:inline-block;width:48px;height:48px;line-height:48px;border-radius:12px;background:rgba(255,255,255,0.2);font-size:24px;margin-bottom:12px;">🩺</div>
              <h1 style="margin:0;color:${BRAND.white};font-size:22px;font-weight:700;letter-spacing:-0.02em;">${BRAND.name}</h1>
              <p style="margin:8px 0 0;color:rgba(255,255,255,0.85);font-size:13px;">${BRAND.tagline}</p>
            </td>
          </tr>
          <tr>
            <td style="padding:32px;">
              <h2 style="margin:0 0 16px;color:${BRAND.text};font-size:20px;font-weight:700;line-height:1.3;">${headline}</h2>
              <div style="color:${BRAND.muted};font-size:15px;line-height:1.65;">${body}</div>
              <table role="presentation" cellspacing="0" cellpadding="0" style="margin:28px 0;">
                <tr>
                  <td style="border-radius:10px;background:${BRAND.primary};">
                    <a href="${ctaUrl}" target="_blank" style="display:inline-block;padding:14px 28px;color:${BRAND.white};font-size:15px;font-weight:600;text-decoration:none;border-radius:10px;">${ctaLabel}</a>
                  </td>
                </tr>
              </table>
              <p style="margin:0;color:${BRAND.muted};font-size:12px;line-height:1.6;word-break:break-all;">
                Or copy this link:<br />
                <a href="${ctaUrl}" style="color:${BRAND.primary};">${ctaUrl}</a>
              </p>
              ${footerNote ? `<p style="margin:24px 0 0;padding-top:20px;border-top:1px solid #E2E8F0;color:${BRAND.muted};font-size:13px;line-height:1.6;">${footerNote}</p>` : ""}
            </td>
          </tr>
          <tr>
            <td style="background:#F8FAFC;padding:20px 32px;text-align:center;border-top:1px solid #E2E8F0;">
              <p style="margin:0 0 6px;color:${BRAND.muted};font-size:12px;">© ${new Date().getFullYear()} ${BRAND.name}. All rights reserved.</p>
              <p style="margin:0;color:${BRAND.muted};font-size:12px;">
                <a href="${BRAND.siteUrl}" style="color:${BRAND.primary};text-decoration:none;">${BRAND.siteUrl}</a>
                &nbsp;·&nbsp;
                <a href="mailto:${BRAND.supportEmail}" style="color:${BRAND.primary};text-decoration:none;">${BRAND.supportEmail}</a>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export const EMAIL_TEMPLATES = {
  confirmation: {
    subject: "Verify your email — Masoom Medicos",
    content: buildEmailHtml({
      preheader: "Confirm your Masoom Medicos student account to start learning.",
      headline: "Welcome to Masoom Medicos!",
      body: `<p style="margin:0 0 12px;">Thank you for joining Pakistan's medical education platform. Please verify your email address to activate your student account and access lectures, tests, and your personal dashboard.</p>
<p style="margin:0;">This link expires in 24 hours. If you did not create an account, you can safely ignore this email.</p>`,
      ctaLabel: "Verify Email Address",
      ctaUrl: "{{ .ConfirmationURL }}",
      footerNote: "Registered for <strong>{{ .Email }}</strong>. Need help? Contact us at info@masoommedicos.com",
    }),
  },
  recovery: {
    subject: "Reset your password — Masoom Medicos",
    content: buildEmailHtml({
      preheader: "Reset your Masoom Medicos account password.",
      headline: "Password reset request",
      body: `<p style="margin:0 0 12px;">We received a request to reset the password for your Masoom Medicos account. Click the button below to choose a new password.</p>
<p style="margin:0;">If you did not request this, please ignore this email — your password will stay the same.</p>`,
      ctaLabel: "Reset Password",
      ctaUrl: "{{ .ConfirmationURL }}",
      footerNote: "Request for <strong>{{ .Email }}</strong>",
    }),
  },
  magicLink: {
    subject: "Your sign-in link — Masoom Medicos",
    content: buildEmailHtml({
      preheader: "Sign in to your Masoom Medicos account.",
      headline: "Sign in to Masoom Medicos",
      body: `<p style="margin:0;">Click the button below to securely sign in to your student account. This link can only be used once.</p>`,
      ctaLabel: "Sign In",
      ctaUrl: "{{ .ConfirmationURL }}",
    }),
  },
  invite: {
    subject: "You're invited to Masoom Medicos",
    content: buildEmailHtml({
      preheader: "You've been invited to join Masoom Medicos.",
      headline: "You're invited!",
      body: `<p style="margin:0;">You've been invited to join <strong>Masoom Medicos</strong> — Pakistan's medical education platform. Accept the invitation to set up your account.</p>`,
      ctaLabel: "Accept Invitation",
      ctaUrl: "{{ .ConfirmationURL }}",
    }),
  },
  emailChange: {
    subject: "Confirm your new email — Masoom Medicos",
    content: buildEmailHtml({
      preheader: "Confirm your new email address for Masoom Medicos.",
      headline: "Confirm email change",
      body: `<p style="margin:0;">Please confirm your new email address for your Masoom Medicos account.</p>`,
      ctaLabel: "Confirm New Email",
      ctaUrl: "{{ .ConfirmationURL }}",
      footerNote: "New email: <strong>{{ .Email }}</strong>",
    }),
  },
} as const;
