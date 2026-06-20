import { Suspense } from "react";
import type { Metadata } from "next";
import { PageSkeleton } from "@/components/shared/loading-skeleton";
import TestsGate from "./tests-gate";

export const metadata: Metadata = {
  title: "Practice Tests",
  description: "Medical practice tests and MCQ assessments for Pakistani medical students.",
};

export default function TestsPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <TestsGate />
    </Suspense>
  );
}
