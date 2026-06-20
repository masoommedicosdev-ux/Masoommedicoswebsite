import Image from "next/image";
import { cn } from "@/lib/utils";

const CEO_IMAGE_SRC = "/images/ceo.png";

type CeoPhotoProps = {
  className?: string;
  priority?: boolean;
};

export function CeoPhoto({ className, priority = false }: CeoPhotoProps) {
  return (
    <Image
      src={CEO_IMAGE_SRC}
      alt="Dr. Masoom Haider — Founder & CEO"
      width={400}
      height={533}
      priority={priority}
      unoptimized
      className={cn(
        "w-full max-w-[220px] rounded-2xl border border-border/60 object-cover object-top shadow-soft sm:max-w-[200px]",
        className
      )}
    />
  );
}
