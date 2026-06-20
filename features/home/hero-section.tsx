"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Counter } from "@/components/shared/counter";
import { HOME_STATS, SITE_CONFIG } from "@/lib/constants";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border/40">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,hsl(164_77%_33%/0.10),transparent)]" />
      <div className="container relative mx-auto px-4 py-12 sm:py-16 md:py-28">
        <div className="grid items-center gap-8 sm:gap-14 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="mb-4 inline-flex max-w-full items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wide text-primary sm:mb-5 sm:px-4 sm:text-xs sm:tracking-wider">
              🇵🇰 Pakistan&apos;s Medical Education Platform
            </span>
            <h1 className="mb-5 text-3xl font-bold leading-[1.15] sm:mb-6 sm:text-4xl sm:leading-[1.1] lg:text-[3.5rem]">
              Empowering Future{" "}
              <span className="relative inline-block text-primary">
                Doctors
                <span className="pointer-events-none absolute -bottom-1 left-0 h-1 w-full rounded-full bg-accent/70" />
              </span>{" "}
              of Pakistan
            </h1>
            <p className="mb-7 max-w-xl text-base leading-relaxed text-muted-foreground sm:mb-9 sm:text-lg">
              Master medical sciences with expert-led lectures, comprehensive practice tests, and
              real-time performance analytics. Your journey to becoming a doctor starts here.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button size="lg" className="w-full sm:w-auto" asChild>
                <Link href="/register">
                  Get Started Free
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto" asChild>
                <Link href="/lectures">
                  Explore Lectures
                </Link>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="relative"
          >
            <div className="relative mx-auto max-w-lg">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-primary/20 to-accent/20 blur-2xl" />
              <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-white shadow-elevated">
                <div className="border-b border-border/60 bg-white/70 px-5 py-5 sm:px-8 sm:py-7">
                  <h3 className="text-lg font-bold text-foreground sm:text-xl">{SITE_CONFIG.name}</h3>
                  <p className="mt-1 text-xs text-muted-foreground sm:text-sm">{SITE_CONFIG.tagline}</p>
                </div>
                <div className="grid grid-cols-2 gap-3 p-4 sm:gap-4 sm:p-6">
                  {HOME_STATS.map((stat) => (
                    <div key={stat.label} className="rounded-2xl border border-border/60 bg-white p-3 shadow-soft sm:p-5">
                      <div className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                        <Counter value={stat.value} suffix={stat.suffix} />
                      </div>
                      <div className="mt-1 text-sm font-medium text-muted-foreground">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
