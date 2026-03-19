"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { GlassCard } from "./GlassCard";
import type { ApodData } from "@/lib/types";

export function ApodCard() {
  const [apod, setApod] = useState<ApodData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/apod")
      .then((r) => r.json())
      .then(setApod)
      .catch(() => setApod(null))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <GlassCard title="Astronomy Picture of the Day" icon="🌌" className="col-span-full lg:col-span-2 row-span-2">
        <div className="flex h-64 items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-purple-400 border-t-transparent" />
        </div>
      </GlassCard>
    );
  }

  if (!apod || apod.media_type !== "image") {
    return (
      <GlassCard title="Astronomy Picture of the Day" icon="🌌" className="col-span-full lg:col-span-2 row-span-2">
        <p className="text-white/50">No image available today</p>
      </GlassCard>
    );
  }

  return (
    <GlassCard className="col-span-full lg:col-span-2 row-span-2 overflow-hidden !p-0" title="">
      <div className="relative">
        <div className="relative aspect-[16/10] w-full">
          <Image
            src={apod.url}
            alt={apod.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 66vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <p className="mb-1 text-xs font-medium uppercase tracking-wider text-purple-300">
            Astronomy Picture of the Day
          </p>
          <h3 className="mb-2 text-xl font-bold text-white">{apod.title}</h3>
          <p className="line-clamp-3 text-sm leading-relaxed text-white/70">
            {apod.explanation}
          </p>
          {apod.copyright && (
            <p className="mt-2 text-xs text-white/40">© {apod.copyright}</p>
          )}
        </div>
      </div>
    </GlassCard>
  );
}
