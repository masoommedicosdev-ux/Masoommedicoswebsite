import type { Profile } from "@/types";
import type { AuthUser } from "@/types";

export function mapProfileToAuthUser(
  profile: Profile | null,
  fallback: { id: string; email?: string | null }
): AuthUser {
  return {
    id: fallback.id,
    email: profile?.email || fallback.email || "",
    name: profile?.name || "",
    phone: profile?.phone || "",
    medicalCollege: profile?.medical_college || "",
    city: profile?.city || "",
    avatarUrl: profile?.avatar_url || "",
  };
}

export function mapTestimonialRow(row: {
  id: string;
  name: string;
  city: string;
  medical_college: string;
  rating: number;
  message: string;
  created_at: string;
}) {
  return {
    id: row.id,
    name: row.name,
    city: row.city,
    medicalCollege: row.medical_college,
    rating: row.rating,
    message: row.message,
    createdAt: row.created_at,
  };
}
