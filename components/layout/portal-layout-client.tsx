"use client";

import { PortalSidebar } from "@/components/layout/portal-sidebar";

export function PortalLayoutClient({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      <PortalSidebar />
      <div className="flex-1 overflow-auto bg-background">
        <div className="p-4 pb-24 md:p-8 md:pb-8">{children}</div>
      </div>
    </div>
  );
}
