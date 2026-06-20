"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/shared/section-heading";
import { StarRating } from "@/components/shared/star-rating";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { DEMO_LECTURE, DEMO_TEST } from "@/lib/constants";

const previewTestimonials = [
  { name: "Ahmed Hassan", college: "KEMU Lahore", rating: 5, message: "Best platform for medical exam prep in Pakistan!" },
  { name: "Sana Malik", college: "DUHS Karachi", rating: 5, message: "The practice tests are incredibly helpful." },
  { name: "Usman Khan", college: "RMU Islamabad", rating: 4, message: "Great faculty and regularly updated content." },
];

export function PreviewSections() {
  const [openVideo, setOpenVideo] = useState(false);

  return (
    <>
      <Dialog open={openVideo} onOpenChange={setOpenVideo}>
        <DialogContent className="max-w-3xl p-0 overflow-hidden sm:max-h-[90dvh]">
          <div className="p-5 sm:p-6">
            <DialogHeader>
              <DialogTitle>{DEMO_LECTURE.title}</DialogTitle>
              <DialogDescription>Demo lecture preview</DialogDescription>
            </DialogHeader>
          </div>
          <div className="relative aspect-video w-full bg-black">
            <iframe
              className="absolute inset-0 h-full w-full"
              src={`${DEMO_LECTURE.videoUrl}?autoplay=1`}
              title={DEMO_LECTURE.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </DialogContent>
      </Dialog>

      <section className="py-12 sm:py-16 md:py-20">
        <div className="container mx-auto px-4">
          <SectionHeading title="Demo Lecture" subtitle="Tap to watch a sample recorded lecture" />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto max-w-md"
          >
            <Card
              className="cursor-pointer overflow-hidden transition-shadow hover:shadow-elevated"
              onClick={() => setOpenVideo(true)}
            >
              <div className="relative h-44 w-full sm:h-52">
                <Image
                  src={DEMO_LECTURE.imageUrl}
                  alt={DEMO_LECTURE.title}
                  fill
                  sizes="(min-width: 768px) 448px, 100vw"
                  className="object-cover"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
                <div className="absolute bottom-3 left-3 rounded-full bg-black/55 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                  Tap to play demo
                </div>
              </div>
              <CardContent className="p-4 sm:p-5">
                <span className="text-xs font-medium text-primary">{DEMO_LECTURE.category}</span>
                <h3 className="mt-1 font-semibold">{DEMO_LECTURE.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{DEMO_LECTURE.duration}</p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20 bg-white/40">
        <div className="container mx-auto px-4">
          <SectionHeading title="Demo Test" subtitle="Try a free 15-question MCQ practice test" />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto max-w-md"
          >
            <Card className="transition-shadow hover:shadow-elevated">
              <CardContent className="p-5 sm:p-6">
                <div className="mb-4 h-1.5 w-12 rounded-full bg-accent/70" />
                <h3 className="font-semibold">{DEMO_TEST.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {DEMO_TEST.subject} · {DEMO_TEST.questions} MCQs · {DEMO_TEST.duration}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">{DEMO_TEST.description}</p>
                <Button asChild className="mt-4 w-full">
                  <Link href={DEMO_TEST.href}>Start Demo Test</Link>
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20">
        <div className="container mx-auto px-4">
          <SectionHeading title="Student Testimonials" subtitle="Hear from our community" />
          <div className="grid gap-6 md:grid-cols-3">
            {previewTestimonials.map((t, i) => (
              <motion.div key={t.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <Card>
                  <CardContent className="p-5 sm:p-6">
                    <div className="mb-4 flex items-center gap-3">
                      <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-border bg-secondary">
                        <Image
                          src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=200&q=70"
                          alt="Student avatar"
                          fill
                          sizes="40px"
                          className="object-cover"
                          unoptimized
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="truncate font-medium">{t.name}</div>
                        <div className="truncate text-xs text-muted-foreground">{t.college}</div>
                      </div>
                    </div>
                    <StarRating rating={t.rating} size="sm" />
                    <p className="mt-3 text-sm text-muted-foreground">&ldquo;{t.message}&rdquo;</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Button variant="outline" asChild>
              <Link href="/testimonials">View All Testimonials</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
