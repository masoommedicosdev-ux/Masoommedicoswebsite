# Masoom Medicos — Auth Email Branding

Verification and password emails are branded for **Masoom Medicos**, not Supabase Auth.

## Quick setup (recommended)

### 1. Build templates

```bash
npm run email:build
```

This creates HTML files in this folder.

### 2. Apply to Supabase Dashboard

Open your project templates page:

**https://supabase.com/dashboard/project/lnzdcrvdimjhzlsiulit/auth/templates**

For each template, copy the **subject** and **HTML body**:

| Template | Subject | HTML file |
|----------|---------|-----------|
| Confirm signup | `Verify your email — Masoom Medicos` | `confirmation.html` |
| Reset password | `Reset your password — Masoom Medicos` | `recovery.html` |
| Magic link | `Your sign-in link — Masoom Medicos` | `magic-link.html` |
| Invite user | `You're invited to Masoom Medicos` | `invite.html` |
| Change email | `Confirm your new email — Masoom Medicos` | `email-change.html` |

### 3. Change sender name (removes "Supabase Auth")

Go to **Authentication → SMTP Settings** and enable **Custom SMTP**.

Example with [Resend](https://resend.com):

| Field | Value |
|-------|-------|
| Sender name | `Masoom Medicos` |
| Sender email | `noreply@masoommedicos.com` |
| Host | `smtp.resend.com` |
| Port | `465` |
| Username | `resend` |
| Password | your Resend API key |

### 4. Redirect URLs

**Authentication → URL Configuration**

- **Site URL:** `http://localhost:3000` (dev)
- **Redirect URLs:** add `http://localhost:3000/auth/callback`

For production, add your live domain too.

## Automated setup (optional)

If you have a [Supabase Personal Access Token](https://supabase.com/dashboard/account/tokens):

```bash
# Add to .env.local
SUPABASE_ACCESS_TOKEN=sbp_...
NEXT_PUBLIC_SITE_URL=http://localhost:3000

npm run email:setup
```

## What users see

- Branded header with Masoom Medicos name and tagline
- Medical blue gradient design
- Clear "Verify Email Address" button
- Footer with site URL and support email
