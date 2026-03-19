"use client";

import { cn } from "@/lib/utils";

export function GlassCard({
  children,
  className,
  title,
  icon,
}: {
  children: React.ReactNode;
  className?: string;
  title?: string;
  icon?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 shadow-lg shadow-black/20 transition-all hover:border-white/20 hover:bg-white/[0.07]",
        className
      )}
    >
      {title && (
        <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-white/60">
          {icon && <span className="text-lg">{icon}</span>}
          {title}
        </h2>
      )}
      {children}
    </div>
  );
}
