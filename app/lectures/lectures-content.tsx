"use client";

import { useState } from "react";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { DEMO_LECTURE } from "@/lib/constants";

export default function LecturesContent() {
  const [openVideo, setOpenVideo] = useState(false);

  return (
    <div className="container mx-auto px-4 py-6 sm:py-8">
      <Dialog open={openVideo} onOpenChange={setOpenVideo}>
        <DialogContent className="max-w-3xl p-0 overflow-hidden sm:max-h-[90dvh]">
          <div className="p-5 sm:p-6">
            <DialogHeader>
              <DialogTitle>{DEMO_LECTURE.title}</DialogTitle>
              <DialogDescription>Demo lecture preview</DialogDescription>
            </DialogHeader>
          </div>
          <div className="relative aspect-video w-full bg-black">
            <iframe
              className="absolute inset-0 h-full w-full"
              src={`${DEMO_LECTURE.videoUrl}?autoplay=1`}
              title={DEMO_LECTURE.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </DialogContent>
      </Dialog>

      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl font-bold sm:text-3xl">Recorded Lectures</h1>
        <p className="mt-2 text-sm text-muted-foreground sm:text-base">
          Demo lecture available now — full library coming soon.
        </p>
      </div>

      <div className="mx-auto max-w-lg">
        <Card
          className="cursor-pointer overflow-hidden transition-shadow hover:shadow-elevated"
          onClick={() => setOpenVideo(true)}
        >
          <div className="relative h-48 w-full sm:h-56">
            <Image
              src={DEMO_LECTURE.imageUrl}
              alt={DEMO_LECTURE.title}
              fill
              sizes="(min-width: 640px) 512px, 100vw"
              className="object-cover"
              unoptimized
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
            <div className="absolute bottom-3 left-3 rounded-full bg-black/55 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
              Tap to play demo
            </div>
          </div>
          <CardContent className="p-5 sm:p-6">
            <span className="text-xs font-medium text-primary">{DEMO_LECTURE.category}</span>
            <h3 className="mt-1 text-lg font-semibold">{DEMO_LECTURE.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{DEMO_LECTURE.description}</p>
            <p className="mt-2 text-xs text-muted-foreground">{DEMO_LECTURE.duration}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
