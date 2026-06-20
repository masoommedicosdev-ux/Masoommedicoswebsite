"use client";

import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface StarRatingProps {
  rating: number;
  max?: number;
  size?: "sm" | "md" | "lg";
  interactive?: boolean;
  onChange?: (rating: number) => void;
}

const sizeMap = { sm: "h-3.5 w-3.5", md: "h-5 w-5", lg: "h-6 w-6" };

export function StarRating({ rating, max = 5, size = "md", interactive = false, onChange }: StarRatingProps) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: max }, (_, i) => i + 1).map((star) => (
        <button
          key={star}
          type="button"
          disabled={!interactive}
          onClick={() => onChange?.(star)}
          className={cn(interactive && "cursor-pointer hover:scale-110 transition-transform")}
          aria-label={`Rate ${star} stars`}
        >
          <Star
            className={cn(
              sizeMap[size],
              star <= rating ? "fill-amber-400 text-amber-400" : "fill-muted text-muted"
            )}
          />
        </button>
      ))}
    </div>
  );
}
