"use client";

import Link from "next/link";
import { CeoPhoto } from "@/components/shared/ceo-photo";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/shared/section-heading";
import { TEAM_MEMBERS } from "@/lib/constants";

const ceo = TEAM_MEMBERS[0];

export function CeoSection() {
  return (
    <section className="py-12 sm:py-16 md:py-20 bg-white/40">
      <div className="container mx-auto px-4">
        <SectionHeading title="Meet Our Founder" subtitle="Leading Masoom Medicos with a vision for every student" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl"
        >
          <Card className="overflow-hidden">
            <CardContent className="grid gap-6 p-6 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-8 sm:p-8">
              <div className="mx-auto shrink-0 sm:mx-0">
                <CeoPhoto />
              </div>
              <div className="text-center sm:text-left">
                <p className="text-sm font-semibold uppercase tracking-wider text-primary">Leadership</p>
                <h3 className="mt-1 text-2xl font-bold">{ceo.name}</h3>
                <p className="mt-1 text-sm font-medium text-primary">{ceo.role}</p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">{ceo.bio}</p>
                <Button variant="outline" asChild className="mt-5 w-full sm:w-auto">
                  <Link href="/about">Learn More About Us</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
