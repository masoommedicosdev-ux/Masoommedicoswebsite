"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export function SectionHeading({ title, subtitle, centered = true, className }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={cn(centered && "text-center", "mb-10", className)}
    >
      <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl md:text-4xl">{title}</h2>
      {subtitle && (
        <p className={cn("mt-3 text-base sm:text-lg text-muted-foreground max-w-2xl", centered && "mx-auto")}>{subtitle}</p>
      )}
    </motion.div>
  );
}
