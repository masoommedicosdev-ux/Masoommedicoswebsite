"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/shared/section-heading";
import { FAQ_ITEMS } from "@/lib/constants";

export function FAQSection() {
  return (
    <section className="py-12 sm:py-16 md:py-20 bg-white/40">
      <div className="container mx-auto px-4 max-w-3xl">
        <SectionHeading title="Frequently Asked Questions" subtitle="Got questions? We've got answers." />
        <Accordion type="single" collapsible className="w-full">
          {FAQ_ITEMS.map((item, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger className="text-left">{item.question}</AccordionTrigger>
              <AccordionContent>{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

export function CTASection() {
  return (
    <section className="py-12 sm:py-16 md:py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-2xl gradient-primary px-5 py-10 text-center text-white shadow-elevated sm:px-8 sm:py-16"
        >
          <h2 className="mb-3 text-2xl font-bold sm:mb-4 sm:text-3xl md:text-4xl">Ready to Start Your Medical Journey?</h2>
          <p className="mb-6 mx-auto max-w-2xl text-sm text-primary-foreground/80 sm:mb-8 sm:text-base">
            Join 10,000+ Pakistani medical students already learning with Masoom Medicos. Sign up today and get access to premium content.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-4">
            <Button size="lg" variant="secondary" className="w-full sm:w-auto" asChild>
              <Link href="/register">
                Create Free Account
              </Link>
            </Button>
            <Button size="lg" className="w-full bg-white text-primary hover:bg-white/90 sm:w-auto" asChild>
              <Link href="/contact">Talk to an Advisor</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
