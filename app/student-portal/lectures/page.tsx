import { Video } from "lucide-react";
import { ComingSoon } from "@/components/shared/coming-soon";

export default function PortalLecturesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold md:text-3xl">Recorded Lectures</h1>
        <p className="text-muted-foreground">Watch expert-led medical lectures</p>
      </div>
      <ComingSoon
        icon={Video}
        title="Coming Soon"
        message="Recorded lectures are being uploaded and will be available soon."
      />
    </div>
  );
}
