"use client";

import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DEMO_TEST } from "@/lib/constants";

export default function TestsContent() {
  return (
    <div className="container mx-auto px-4 py-6 sm:py-8">
      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl font-bold sm:text-3xl">Practice Tests</h1>
        <p className="mt-2 text-sm text-muted-foreground sm:text-base">
          Demo test available now — full test bank coming soon.
        </p>
      </div>

      <div className="mx-auto max-w-lg">
        <Card className="transition-shadow hover:shadow-elevated">
          <CardContent className="p-5 sm:p-6">
            <div className="mb-4 h-1.5 w-12 rounded-full bg-accent/70" />
            <h3 className="text-lg font-semibold">{DEMO_TEST.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {DEMO_TEST.subject} · {DEMO_TEST.questions} MCQs · {DEMO_TEST.duration}
            </p>
            <p className="mt-3 text-sm text-muted-foreground">{DEMO_TEST.description}</p>
            <Button asChild className="mt-5 w-full">
              <Link href={DEMO_TEST.href}>Start Demo Test</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
