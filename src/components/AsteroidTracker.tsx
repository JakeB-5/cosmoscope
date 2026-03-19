"use client";

import { useEffect, useState } from "react";
import { GlassCard } from "./GlassCard";
import { formatDistance, formatSpeed, formatDiameter } from "@/lib/utils";
import type { NeoAsteroid, NeoFeed } from "@/lib/types";

export function AsteroidTracker() {
  const [asteroids, setAsteroids] = useState<NeoAsteroid[]>([]);
  const [loading, setLoading] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    fetch("/api/neo")
      .then((r) => r.json())
      .then((data: NeoFeed) => {
        setCount(data.element_count);
        const all = Object.values(data.near_earth_objects).flat();
        all.sort((a, b) => {
          const distA = parseFloat(a.close_approach_data[0]?.miss_distance?.kilometers || "0");
          const distB = parseFloat(b.close_approach_data[0]?.miss_distance?.kilometers || "0");
          return distA - distB;
        });
        setAsteroids(all.slice(0, 8));
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <GlassCard title="Near-Earth Asteroids" icon="☄️" className="col-span-full lg:col-span-2">
      {loading ? (
        <div className="flex h-32 items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-orange-400 border-t-transparent" />
        </div>
      ) : (
        <>
          <div className="mb-4 flex items-center gap-3">
            <span className="rounded-full bg-orange-500/20 px-3 py-1 text-xs font-medium text-orange-300">
              {count} objects today
            </span>
            <span className="rounded-full bg-red-500/20 px-3 py-1 text-xs font-medium text-red-300">
              {asteroids.filter((a) => a.is_potentially_hazardous_asteroid).length} hazardous
            </span>
          </div>
          <div className="space-y-2 max-h-[320px] overflow-y-auto pr-2 scrollbar-thin">
            {asteroids.map((a) => {
              const approach = a.close_approach_data[0];
              const hazardous = a.is_potentially_hazardous_asteroid;
              return (
                <div
                  key={a.id}
                  className={`flex items-center justify-between rounded-xl border px-4 py-3 ${
                    hazardous
                      ? "border-red-500/30 bg-red-500/10"
                      : "border-white/5 bg-white/5"
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="truncate text-sm font-medium text-white">
                        {a.name.replace(/[()]/g, "")}
                      </span>
                      {hazardous && (
                        <span className="shrink-0 text-xs text-red-400">⚠️</span>
                      )}
                    </div>
                    <div className="mt-1 flex gap-3 text-xs text-white/40">
                      <span>
                        ⌀{" "}
                        {formatDiameter(
                          a.estimated_diameter.meters.estimated_diameter_min,
                          a.estimated_diameter.meters.estimated_diameter_max
                        )}
                      </span>
                      <span>{formatSpeed(approach?.relative_velocity?.kilometers_per_hour || "0")}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-mono text-white/80">
                      {formatDistance(approach?.miss_distance?.kilometers || "0")}
                    </div>
                    <div className="text-xs text-white/30">miss distance</div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </GlassCard>
  );
}
