import { Suspense } from "react";
import type { Metadata } from "next";
import { PageSkeleton } from "@/components/shared/loading-skeleton";
import LecturesGate from "./lectures-gate";

export const metadata: Metadata = {
  title: "Lectures",
  description: "Browse recorded medical lectures from expert faculty at Masoom Medicos.",
};

export default function LecturesPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <LecturesGate />
    </Suspense>
  );
}
