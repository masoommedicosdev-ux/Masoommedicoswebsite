import { ClipboardList } from "lucide-react";
import { ComingSoon } from "@/components/shared/coming-soon";

export default function PortalTestsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold md:text-3xl">Tests</h1>
        <p className="text-muted-foreground">Practice tests and assessments</p>
      </div>
      <ComingSoon
        icon={ClipboardList}
        title="Coming Soon"
        message="Online tests will be available soon."
      />
    </div>
  );
}
