/**
 * Builds supabase/email-templates/*.html and templates.json from lib/email-templates.ts
 * Run: npx tsx scripts/build-email-templates.ts
 */
import { writeFileSync, mkdirSync } from "fs";
import { resolve } from "path";
import { EMAIL_TEMPLATES } from "../lib/email-templates";

const outDir = resolve(process.cwd(), "supabase/email-templates");
mkdirSync(outDir, { recursive: true });

const json: Record<string, { subject: string; content: string }> = {};

for (const [key, tmpl] of Object.entries(EMAIL_TEMPLATES)) {
  const fileKey = key === "magicLink" ? "magic-link" : key === "emailChange" ? "email-change" : key;
  writeFileSync(resolve(outDir, `${fileKey}.html`), tmpl.content, "utf-8");
  json[key] = { subject: tmpl.subject, content: tmpl.content };
}

writeFileSync(resolve(outDir, "templates.json"), JSON.stringify(json, null, 2), "utf-8");
console.log("Built email templates in supabase/email-templates/");
