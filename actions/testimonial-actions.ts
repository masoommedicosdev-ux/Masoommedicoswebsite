"use server";

import { createClient } from "@/lib/supabase/server";
import { testimonialSchema } from "@/lib/validators";
import { mapTestimonialRow } from "@/lib/mappers";
import type { TestimonialSort } from "@/types";

export async function getTestimonials(sort: TestimonialSort = "newest") {
  const supabase = await createClient();

  let query = supabase.from("testimonials").select("*");

  switch (sort) {
    case "highest":
      query = query.order("rating", { ascending: false });
      break;
    case "oldest":
      query = query.order("created_at", { ascending: true });
      break;
    case "newest":
    default:
      query = query.order("created_at", { ascending: false });
  }

  const { data, error } = await query;

  if (error) {
    return { error: error.message, testimonials: [] };
  }

  return {
    testimonials: (data || []).map(mapTestimonialRow),
  };
}

export async function createTestimonial(formData: FormData) {
  const raw = {
    name: formData.get("name") as string,
    city: formData.get("city") as string,
    medicalCollege: formData.get("medicalCollege") as string,
    rating: Number(formData.get("rating")),
    message: formData.get("message") as string,
  };

  const parsed = testimonialSchema.safeParse(raw);
  if (!parsed.success) {
    return { error: parsed.error.errors[0].message };
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("testimonials")
    .insert({
      name: parsed.data.name,
      city: parsed.data.city,
      medical_college: parsed.data.medicalCollege,
      rating: parsed.data.rating,
      message: parsed.data.message,
    })
    .select("*")
    .single();

  if (error) {
    return { error: error.message };
  }

  return { testimonial: mapTestimonialRow(data) };
}
