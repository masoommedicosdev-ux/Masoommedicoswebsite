import { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface ComingSoonProps {
  icon: LucideIcon;
  title: string;
  message: string;
}

export function ComingSoon({ icon: Icon, title, message }: ComingSoonProps) {
  return (
    <Card className="border-dashed">
      <CardContent className="flex flex-col items-center justify-center py-20 text-center">
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
          <Icon className="h-10 w-10 text-primary" />
        </div>
        <h2 className="mb-3 text-2xl font-bold">{title}</h2>
        <p className="max-w-md text-muted-foreground">{message}</p>
      </CardContent>
    </Card>
  );
}
