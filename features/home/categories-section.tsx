"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeading } from "@/components/shared/section-heading";
import { CATEGORIES } from "@/lib/constants";

export function CategoriesSection() {
  return (
    <section className="py-12 sm:py-16 md:py-20">
      <div className="container mx-auto px-4">
        <SectionHeading
          title="Explore Medical Subjects"
          subtitle="Comprehensive coverage of all major medical disciplines"
        />
        <div className="grid gap-3 grid-cols-1 min-[420px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-3">
          {CATEGORIES.map((category, i) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <Link href={`/lectures?category=${category}`}>
                <Card className="transition-all hover:shadow-md hover:-translate-y-1 cursor-pointer">
                  <CardContent className="flex items-center gap-3 p-4">
                    <span className="inline-flex h-2.5 w-2.5 shrink-0 rounded-full bg-primary/70" />
                    <span className="font-medium text-sm text-foreground">{category}</span>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
