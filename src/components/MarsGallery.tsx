"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { GlassCard } from "./GlassCard";
import type { MarsPhoto } from "@/lib/types";

export function MarsGallery() {
  const [photos, setPhotos] = useState<MarsPhoto[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<MarsPhoto | null>(null);

  useEffect(() => {
    fetch("/api/mars")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setPhotos(data);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <GlassCard title="Mars Rover Gallery" icon="🔴" className="col-span-full">
        {loading ? (
          <div className="flex h-32 items-center justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-red-400 border-t-transparent" />
          </div>
        ) : photos.length === 0 ? (
          <p className="text-white/50">No Mars photos available</p>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {photos.map((photo) => (
              <button
                key={photo.id}
                onClick={() => setSelected(photo)}
                className="group relative aspect-square overflow-hidden rounded-xl border border-white/10 transition-all hover:border-white/30 hover:scale-[1.02]"
              >
                <Image
                  src={photo.img_src}
                  alt={`Mars - ${photo.camera.full_name}`}
                  fill
                  className="object-cover transition-transform group-hover:scale-110"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <div className="absolute bottom-0 left-0 right-0 p-2 opacity-0 transition-opacity group-hover:opacity-100">
                  <p className="text-xs font-medium text-white">{photo.camera.name}</p>
                </div>
              </button>
            ))}
          </div>
        )}
      </GlassCard>

      {/* Lightbox */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setSelected(null)}
        >
          <div className="relative max-h-[85vh] max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-black/90" onClick={(e) => e.stopPropagation()}>
            <div className="relative aspect-video w-full min-w-[300px]">
              <Image
                src={selected.img_src}
                alt={selected.camera.full_name}
                fill
                className="object-contain"
                sizes="90vw"
              />
            </div>
            <div className="p-4">
              <h3 className="text-lg font-semibold text-white">{selected.camera.full_name}</h3>
              <p className="text-sm text-white/50">
                {selected.rover.name} • Sol {selected.sol} • {selected.earth_date}
              </p>
            </div>
            <button
              onClick={() => setSelected(null)}
              className="absolute right-3 top-3 rounded-full bg-black/60 p-2 text-white/60 hover:text-white"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </>
  );
}
