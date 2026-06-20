import { readFileSync } from "fs";
import { resolve } from "path";
import pg from "pg";

const { Client } = pg;

function loadEnv() {
  try {
    const envPath = resolve(process.cwd(), ".env.local");
    const content = readFileSync(envPath, "utf-8");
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

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const password = process.env.SUPABASE_DB_PASSWORD;

if (!url) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL in .env.local");
  process.exit(1);
}

if (!password) {
  console.error(`
Missing SUPABASE_DB_PASSWORD in .env.local

Get your database password from:
Supabase Dashboard → Project Settings → Database → Database password

Then add to .env.local:
SUPABASE_DB_PASSWORD=your-database-password

Or run supabase/schema.sql manually in:
Supabase Dashboard → SQL Editor
`);
  process.exit(1);
}

const projectRef = url.replace("https://", "").replace(".supabase.co", "");
const connectionString =
  process.env.DATABASE_URL ||
  `postgresql://postgres.${projectRef}:${encodeURIComponent(password)}@aws-0-ap-south-1.pooler.supabase.com:6543/postgres`;

async function main() {
  const client = new Client({ connectionString, ssl: { rejectUnauthorized: false } });
  const schema = readFileSync(resolve(process.cwd(), "supabase/schema.sql"), "utf-8");

  try {
    await client.connect();
    await client.query(schema);
    console.log("Database schema applied successfully.");
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (message.includes("ENOTFOUND") || message.includes("Tenant or user not found")) {
      console.error(
        "Connection failed. Try setting DATABASE_URL in .env.local from Supabase Dashboard → Connect."
      );
    }
    console.error(message);
    process.exit(1);
  } finally {
    await client.end();
  }
}

main();
