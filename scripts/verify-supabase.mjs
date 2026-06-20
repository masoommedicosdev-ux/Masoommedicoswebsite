import { readFileSync } from "fs";
import { resolve } from "path";
import { createClient } from "@supabase/supabase-js";

function loadEnv() {
  try {
    const envPath = resolve(process.cwd(), ".env.local");
    const content = readFileSync(envPath, "utf-8");
    content.split("\n").forEach((line) => {
      const [key, ...rest] = line.split("=");
      if (key && rest.length) {
        process.env[key.trim()] = rest.join("=").trim();
      }
    });
  } catch {
    // .env.local optional when vars are already set
  }
}

loadEnv();

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const secret = process.env.SUPABASE_SECRET_KEY;

if (!url || !secret) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SECRET_KEY in .env.local");
  process.exit(1);
}

const supabase = createClient(url, secret);

const seedTestimonials = [
  {
    name: "Ahmed Hassan",
    city: "Lahore",
    medical_college: "King Edward Medical University",
    rating: 5,
    message:
      "Masoom Medicos transformed my exam preparation. The lectures are clear, concise, and perfectly aligned with our curriculum. Highly recommended!",
    created_at: "2025-01-15T10:00:00Z",
  },
  {
    name: "Sana Malik",
    city: "Karachi",
    medical_college: "Dow University of Health Sciences",
    rating: 5,
    message:
      "The practice tests helped me identify my weak areas. I improved my scores significantly within just two months of using the platform.",
    created_at: "2025-02-20T14:30:00Z",
  },
];

async function main() {
  const { count, error: countError } = await supabase
    .from("testimonials")
    .select("*", { count: "exact", head: true });

  if (countError) {
    console.error("\n❌ Database tables not found.\n");
    console.error("Run this once in Supabase Dashboard → SQL Editor:");
    console.error("  Copy contents of: supabase/schema.sql\n");
    console.error("Or add SUPABASE_DB_PASSWORD to .env.local and run: npm run db:setup\n");
    console.error(countError.message);
    process.exit(1);
  }

  if ((count ?? 0) === 0) {
    const { error } = await supabase.from("testimonials").insert(seedTestimonials);
    if (error) {
      console.error("Failed to seed testimonials:", error.message);
      process.exit(1);
    }
    console.log("Seeded sample testimonials.");
  } else {
    console.log(`Testimonials table ready (${count} rows).`);
  }

  const { error: profilesError } = await supabase.from("profiles").select("id", { head: true });
  if (profilesError) {
    console.error("Profiles table error:", profilesError.message);
    process.exit(1);
  }

  console.log("Supabase connection verified successfully.");
}

main();
