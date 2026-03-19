"use client";

import { useEffect, useState } from "react";
import { GlassCard } from "./GlassCard";
import type { ISSPosition } from "@/lib/types";

export function ISSTracker() {
  const [pos, setPos] = useState<ISSPosition | null>(null);
  const [trail, setTrail] = useState<{ lat: number; lng: number }[]>([]);

  useEffect(() => {
    const fetchPos = () => {
      fetch("/api/iss")
        .then((r) => r.json())
        .then((data: ISSPosition) => {
          setPos(data);
          setTrail((prev) => [...prev.slice(-20), { lat: data.latitude, lng: data.longitude }]);
        })
        .catch(() => {});
    };
    fetchPos();
    const id = setInterval(fetchPos, 5000);
    return () => clearInterval(id);
  }, []);

  // Simple ASCII-style world map indicator
  const mapWidth = 360;
  const mapHeight = 180;
  const x = pos ? ((pos.longitude + 180) / 360) * 100 : 50;
  const y = pos ? ((90 - pos.latitude) / 180) * 100 : 50;

  return (
    <GlassCard title="ISS Live Position" icon="🛰️" className="col-span-1">
      {pos ? (
        <div className="space-y-4">
          {/* Simple map visualization */}
          <div className="relative h-40 w-full overflow-hidden rounded-xl border border-white/10 bg-black/40">
            {/* Grid lines */}
            <div className="absolute inset-0 grid grid-cols-6 grid-rows-3">
              {Array.from({ length: 18 }).map((_, i) => (
                <div key={i} className="border border-white/5" />
              ))}
            </div>
            {/* Trail */}
            {trail.map((point, i) => (
              <div
                key={i}
                className="absolute h-1 w-1 rounded-full bg-cyan-400"
                style={{
                  left: `${((point.lng + 180) / 360) * 100}%`,
                  top: `${((90 - point.lat) / 180) * 100}%`,
                  opacity: (i + 1) / trail.length * 0.5,
                }}
              />
            ))}
            {/* ISS indicator */}
            <div
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${x}%`, top: `${y}%` }}
            >
              <div className="relative">
                <div className="absolute -inset-3 animate-ping rounded-full bg-cyan-400/30" />
                <div className="relative h-3 w-3 rounded-full bg-cyan-400 shadow-lg shadow-cyan-400/50" />
              </div>
            </div>
            {/* Labels */}
            <span className="absolute bottom-1 left-2 text-[10px] text-white/20">-180°</span>
            <span className="absolute bottom-1 right-2 text-[10px] text-white/20">180°</span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-white/5 p-3">
              <div className="text-xs text-white/40">Latitude</div>
              <div className="font-mono text-lg text-cyan-300">{pos.latitude.toFixed(4)}°</div>
            </div>
            <div className="rounded-xl bg-white/5 p-3">
              <div className="text-xs text-white/40">Longitude</div>
              <div className="font-mono text-lg text-cyan-300">{pos.longitude.toFixed(4)}°</div>
            </div>
          </div>
          <p className="text-center text-xs text-white/30">
            Updates every 5 seconds • Altitude ~408 km
          </p>
        </div>
      ) : (
        <div className="flex h-32 items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-cyan-400 border-t-transparent" />
        </div>
      )}
    </GlassCard>
  );
}
