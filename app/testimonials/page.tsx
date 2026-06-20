import type { Metadata } from "next";
import { TestimonialsContent } from "@/features/testimonials/testimonials-content";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "Read and share testimonials from Masoom Medicos students across Pakistan.",
};

export default function TestimonialsPage() {
  return <TestimonialsContent />;
}
