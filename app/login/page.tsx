import { Suspense } from "react";
import type { Metadata } from "next";
import { PageSkeleton } from "@/components/shared/loading-skeleton";
import LoginContent from "./login-content";

export const metadata: Metadata = {
  title: "Login",
  description: "Sign in to your Masoom Medicos student account.",
};

export default function LoginPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <LoginContent />
    </Suspense>
  );
}
