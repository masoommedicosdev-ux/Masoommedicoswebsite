"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Lock, LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CATEGORIES } from "@/lib/constants";
import { useAuth } from "@/components/auth-provider";

interface OverviewFeature {
  title: string;
  description: string;
}

interface OverviewStep {
  step: string;
  title: string;
  description: string;
}

interface ContentOverviewProps {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  description: string;
  features: readonly OverviewFeature[];
  steps: readonly OverviewStep[];
  loginRedirect: string;
}

export function ContentOverview({
  icon: Icon,
  title,
  subtitle,
  description,
  features,
  steps,
  loginRedirect,
}: ContentOverviewProps) {
  const { user } = useAuth();
  const loginHref = `/login?redirect=${encodeURIComponent(loginRedirect)}`;

  return (
    <div className="pb-16">
      <section className="relative overflow-hidden border-b border-border/60 bg-white/50">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(221_83%_53%/0.08),transparent_60%)]" />
        <div className="container relative mx-auto px-4 py-12 sm:py-16 md:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl gradient-primary shadow-elevated sm:h-16 sm:w-16">
              <Icon className="h-7 w-7 text-white sm:h-8 sm:w-8" />
            </div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary sm:text-sm">{subtitle}</p>
            <h1 className="mb-4 text-3xl font-bold sm:mb-5 sm:text-4xl md:text-5xl">{title}</h1>
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">{description}</p>
            {!user && (
              <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-3">
                <Button size="lg" className="w-full shadow-soft sm:w-auto" asChild>
                  <Link href={loginHref}>
                    Sign In to Access
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="w-full bg-white/80 sm:w-auto" asChild>
                  <Link href="/register">Create Free Account</Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold md:text-3xl">What You Get</h2>
          <p className="mt-2 text-muted-foreground">Premium features included with your student account</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <Card className="h-full border-0 shadow-card transition-shadow hover:shadow-elevated">
                <CardContent className="p-6">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-sm font-bold text-primary">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="mb-2 font-semibold">{feature.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 pb-16">
        <div className="section-surface p-8 md:p-12">
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-bold">Subjects Covered</h2>
            <p className="mt-2 text-muted-foreground">Complete MBBS curriculum across all major disciplines</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {CATEGORIES.map((cat) => (
              <span
                key={cat}
                className="rounded-full border border-border/80 bg-white px-4 py-2 text-sm font-medium text-foreground shadow-sm"
              >
                {cat}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 pb-16">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold md:text-3xl">How It Works</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((item) => (
            <div key={item.step} className="relative rounded-2xl border border-border/60 bg-white p-6 shadow-card">
              <span className="text-3xl font-bold gradient-text">{item.step}</span>
              <h3 className="mt-3 font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {!user && (
        <section className="container mx-auto px-4">
          <div className="relative overflow-hidden rounded-2xl gradient-primary p-8 text-center text-white shadow-elevated md:p-12">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-40" />
            <div className="relative">
              <Lock className="mx-auto mb-4 h-10 w-10 opacity-90" />
              <h2 className="text-2xl font-bold md:text-3xl">Sign in to unlock full access</h2>
              <p className="mx-auto mt-3 max-w-lg text-white/85">
                Full content is available inside your student portal after login.
              </p>
              <Button size="lg" variant="secondary" className="mt-6" asChild>
                <Link href={loginHref}>
                  Go to Login
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
