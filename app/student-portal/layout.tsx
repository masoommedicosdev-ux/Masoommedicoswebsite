import { requireAuth } from "@/lib/session";
import { PortalLayoutClient } from "@/components/layout/portal-layout-client";

export default async function StudentPortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireAuth();
  return <PortalLayoutClient>{children}</PortalLayoutClient>;
}
