"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { StarRating } from "@/components/shared/star-rating";
import { Pagination } from "@/components/shared/pagination";
import { useTestimonialStore } from "@/store/testimonial-store";
import { testimonialSchema, type TestimonialInput } from "@/lib/validators";
import { formatDate, getInitials, paginate, totalPages } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import type { TestimonialSort } from "@/types";

const PER_PAGE = 6;

export function TestimonialsContent() {
  const { toast } = useToast();
  const { testimonials, sort, loading, init, addTestimonial, setSort, getSorted } = useTestimonialStore();
  const [page, setPage] = useState(1);
  const [rating, setRating] = useState(5);

  useEffect(() => {
    init();
  }, [init]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TestimonialInput>({
    resolver: zodResolver(testimonialSchema),
    defaultValues: { rating: 5 },
  });

  const sorted = getSorted();
  const paged = paginate(sorted, page, PER_PAGE);
  const pages = totalPages(sorted.length, PER_PAGE);

  const onSubmit = async (data: TestimonialInput) => {
    const result = await addTestimonial({ ...data, rating });
    if (result.error) {
      toast({ title: "Submission failed", description: result.error, variant: "destructive" });
      return;
    }
    reset();
    setRating(5);
    setPage(1);
    toast({ title: "Thank you!", description: "Your testimonial has been submitted successfully." });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold">Student Testimonials</h1>
        <p className="mt-2 text-muted-foreground">Share your experience with Masoom Medicos</p>
      </div>

      <Card className="mb-12 max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Submit Your Testimonial</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" {...register("name")} placeholder="Your name" />
                {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="city">City</Label>
                <Input id="city" {...register("city")} placeholder="Your city" />
                {errors.city && <p className="text-sm text-destructive">{errors.city.message}</p>}
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="medicalCollege">Medical College</Label>
              <Input id="medicalCollege" {...register("medicalCollege")} placeholder="Your medical college" />
              {errors.medicalCollege && <p className="text-sm text-destructive">{errors.medicalCollege.message}</p>}
            </div>
            <div className="space-y-2">
              <Label>Rating</Label>
              <StarRating rating={rating} interactive onChange={setRating} />
              <input type="hidden" {...register("rating", { valueAsNumber: true })} value={rating} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Your Testimonial</Label>
              <Textarea id="message" {...register("message")} placeholder="Share your experience..." rows={4} />
              {errors.message && <p className="text-sm text-destructive">{errors.message.message}</p>}
            </div>
            <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
              Submit Testimonial
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-2xl font-bold">Community Reviews ({testimonials.length})</h2>
        <Select value={sort} onValueChange={async (v) => { await setSort(v as TestimonialSort); setPage(1); }}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">Newest</SelectItem>
            <SelectItem value="oldest">Oldest</SelectItem>
            <SelectItem value="highest">Highest Rated</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {loading && paged.length === 0 ? (
          <p className="col-span-full text-center text-muted-foreground py-12">Loading testimonials...</p>
        ) : (
        paged.map((t, i) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="h-full">
              <CardContent className="p-6">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-medium text-white">
                    {getInitials(t.name)}
                  </div>
                  <div>
                    <div className="font-medium">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.city} · {t.medicalCollege}</div>
                  </div>
                </div>
                <StarRating rating={t.rating} size="sm" />
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">&ldquo;{t.message}&rdquo;</p>
                <p className="mt-3 text-xs text-muted-foreground">{formatDate(t.createdAt)}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))
        )}
      </div>

      <Pagination currentPage={page} totalPages={pages} onPageChange={setPage} className="mt-8" />
    </div>
  );
}
