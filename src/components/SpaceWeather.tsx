"use client";

import { useEffect, useState } from "react";
import { GlassCard } from "./GlassCard";
import type { SpaceWeather as SpaceWeatherType } from "@/lib/types";

export function SpaceWeather() {
  const [weather, setWeather] = useState<SpaceWeatherType | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/space-weather")
      .then((r) => r.json())
      .then(setWeather)
      .catch(() => setWeather({ solarFlares: [], geomagneticStorms: [] }))
      .finally(() => setLoading(false));
  }, []);

  const flareCount = weather?.solarFlares?.length ?? 0;
  const stormCount = weather?.geomagneticStorms?.length ?? 0;
  const totalActivity = flareCount + stormCount;

  const activityLevel =
    totalActivity === 0 ? "Quiet" : totalActivity < 3 ? "Low" : totalActivity < 7 ? "Moderate" : "High";
  const activityColor =
    totalActivity === 0
      ? "text-green-400"
      : totalActivity < 3
      ? "text-yellow-400"
      : totalActivity < 7
      ? "text-orange-400"
      : "text-red-400";
  const barColor =
    totalActivity === 0
      ? "bg-green-400"
      : totalActivity < 3
      ? "bg-yellow-400"
      : totalActivity < 7
      ? "bg-orange-400"
      : "bg-red-400";

  return (
    <GlassCard title="Space Weather" icon="🌞" className="col-span-1">
      {loading ? (
        <div className="flex h-32 items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-yellow-400 border-t-transparent" />
        </div>
      ) : (
        <div className="space-y-4">
          {/* Activity gauge */}
          <div className="text-center">
            <div className={`text-3xl font-bold ${activityColor}`}>{activityLevel}</div>
            <p className="text-xs text-white/40">7-day activity level</p>
          </div>

          {/* Activity bar */}
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className={`h-full rounded-full ${barColor} transition-all`}
              style={{ width: `${Math.min(totalActivity * 10, 100)}%` }}
            />
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-white/5 p-3 text-center">
              <div className="text-2xl font-bold text-yellow-300">{flareCount}</div>
              <div className="text-xs text-white/40">Solar Flares</div>
            </div>
            <div className="rounded-xl bg-white/5 p-3 text-center">
              <div className="text-2xl font-bold text-purple-300">{stormCount}</div>
              <div className="text-xs text-white/40">Geo Storms</div>
            </div>
          </div>

          <p className="text-center text-xs text-white/30">
            Source: NASA DONKI • Last 7 days
          </p>
        </div>
      )}
    </GlassCard>
  );
}
