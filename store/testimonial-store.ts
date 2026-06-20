import { create } from "zustand";
import type { Testimonial, TestimonialSort } from "@/types";
import { getTestimonials, createTestimonial } from "@/actions/testimonial-actions";
import type { TestimonialInput } from "@/lib/validators";

interface TestimonialStore {
  testimonials: Testimonial[];
  sort: TestimonialSort;
  loading: boolean;
  initialized: boolean;
  init: () => Promise<void>;
  addTestimonial: (data: TestimonialInput) => Promise<{ error?: string; testimonial?: Testimonial }>;
  setSort: (sort: TestimonialSort) => Promise<void>;
  getSorted: () => Testimonial[];
}

export const useTestimonialStore = create<TestimonialStore>((set, get) => ({
  testimonials: [],
  sort: "newest",
  loading: false,
  initialized: false,
  init: async () => {
    if (get().initialized) return;
    set({ loading: true });
    const result = await getTestimonials(get().sort);
    set({
      testimonials: result.testimonials,
      loading: false,
      initialized: true,
    });
  },
  addTestimonial: async (data) => {
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => formData.append(key, String(value)));
    const result = await createTestimonial(formData);
    if (result.error) return { error: result.error };
    if (result.testimonial) {
      set({ testimonials: [result.testimonial, ...get().testimonials] });
    }
    return { testimonial: result.testimonial };
  },
  setSort: async (sort) => {
    set({ sort, loading: true });
    const result = await getTestimonials(sort);
    set({ testimonials: result.testimonials, loading: false });
  },
  getSorted: () => get().testimonials,
}));
