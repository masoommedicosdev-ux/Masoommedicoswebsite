import Link from "next/link";
import { CheckCircle2, Stethoscope } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SITE_CONFIG } from "@/lib/constants";

export default function EmailConfirmedPage() {
  return (
    <div className="flex min-h-[calc(100vh-8rem)] items-center justify-center px-4 py-12">
      <Card className="w-full max-w-md border-0 shadow-elevated">
        <CardContent className="p-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl gradient-primary shadow-soft">
            <CheckCircle2 className="h-7 w-7 text-white" />
          </div>
          <div className="mb-2 flex items-center justify-center gap-2">
            <Stethoscope className="h-5 w-5 text-primary" />
            <span className="font-bold text-primary">{SITE_CONFIG.name}</span>
          </div>
          <h1 className="mb-2 text-2xl font-bold">Email verified!</h1>
          <p className="mb-6 text-muted-foreground">
            Your account is active. Sign in to access your student portal, lectures, and tests.
          </p>
          <Button className="w-full" asChild>
            <Link href="/login">Continue to Login</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
