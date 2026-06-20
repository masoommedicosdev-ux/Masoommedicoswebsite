import { readFileSync } from "fs";
import { resolve } from "path";

function loadEnv() {
  try {
    const content = readFileSync(resolve(process.cwd(), ".env.local"), "utf-8");
    content.split("\n").forEach((line) => {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) return;
      const eq = trimmed.indexOf("=");
      if (eq === -1) return;
      const key = trimmed.slice(0, eq).trim();
      const value = trimmed.slice(eq + 1).trim();
      if (!process.env[key]) process.env[key] = value;
    });
  } catch {
    // ignore
  }
}

loadEnv();

const PROJECT_REF = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace("https://", "").replace(".supabase.co", "");
const ACCESS_TOKEN = process.env.SUPABASE_ACCESS_TOKEN;

async function applyTemplates() {
  if (!PROJECT_REF) {
    console.error("Missing NEXT_PUBLIC_SUPABASE_URL in .env.local");
    process.exit(1);
  }

  // Dynamic import for ESM ts - use compiled approach: inline templates from reading generated files
  const templatesPath = resolve(process.cwd(), "supabase/email-templates/templates.json");
  let templates;

  try {
    templates = JSON.parse(readFileSync(templatesPath, "utf-8"));
  } catch {
    console.error("Run: npm run email:build first");
    process.exit(1);
  }

  if (!ACCESS_TOKEN) {
    console.log(`
╔══════════════════════════════════════════════════════════════════╗
║  Masoom Medicos — Email Template Setup                          ║
╚══════════════════════════════════════════════════════════════════╝

No SUPABASE_ACCESS_TOKEN found. Apply templates manually:

1. Open: https://supabase.com/dashboard/project/${PROJECT_REF}/auth/templates

2. For each template below, paste the SUBJECT and HTML BODY:

`);
    for (const [name, tmpl] of Object.entries(templates)) {
      console.log(`── ${name.toUpperCase()} ──`);
      console.log(`Subject: ${tmpl.subject}`);
      console.log(`Body: saved in supabase/email-templates/${name}.html\n`);
    }

    console.log(`
3. Set Sender name (removes "Supabase Auth" branding):
   Dashboard → Project Settings → Authentication → SMTP Settings
   Enable Custom SMTP (Resend, SendGrid, etc.) OR set:
   Sender name: Masoom Medicos
   Sender email: noreply@masoommedicos.com

4. Add redirect URL:
   Authentication → URL Configuration → Redirect URLs:
   http://localhost:3000/auth/callback
   https://masoommedicos.com/auth/callback

5. Site URL: http://localhost:3000 (dev) or your production URL
`);
    return;
  }

  const body = {
    mailer_subjects_confirmation: templates.confirmation.subject,
    mailer_templates_confirmation_content: templates.confirmation.content,
    mailer_subjects_recovery: templates.recovery.subject,
    mailer_templates_recovery_content: templates.recovery.content,
    mailer_subjects_magic_link: templates.magicLink.subject,
    mailer_templates_magic_link_content: templates.magicLink.content,
    mailer_subjects_invite: templates.invite.subject,
    mailer_templates_invite_content: templates.invite.content,
    mailer_subjects_email_change: templates.emailChange.subject,
    mailer_templates_email_change_content: templates.emailChange.content,
    site_url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  };

  const res = await fetch(`https://api.supabase.com/v1/projects/${PROJECT_REF}/config/auth`, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${ACCESS_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const err = await res.text();
    console.error("Failed to update email templates:", res.status, err);
    process.exit(1);
  }

  console.log("✓ Masoom Medicos email templates applied to Supabase Auth.");
  console.log("  Configure Custom SMTP in dashboard for sender name: Masoom Medicos");
}

applyTemplates();
