"use client"

import { cn } from "@/lib/utils"

interface WaveformRingProps {
  isActive: boolean
}

export function WaveformRing({ isActive }: WaveformRingProps) {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      {/* Outer ring */}
      <div
        className={cn(
          "absolute h-36 w-36 rounded-full border-2 border-primary/30",
          "transition-all duration-300",
          isActive && "animate-pulse-ring",
        )}
      />

      {/* Middle ring */}
      <div
        className={cn(
          "absolute h-40 w-40 rounded-full border border-primary/20",
          "transition-all duration-500",
          isActive && "animate-pulse-ring",
        )}
        style={{ animationDelay: "0.2s" }}
      />

      {/* Outer ring */}
      <div
        className={cn(
          "absolute h-44 w-44 rounded-full border border-primary/10",
          "transition-all duration-700",
          isActive && "animate-pulse-ring",
        )}
        style={{ animationDelay: "0.4s" }}
      />

      {/* Audio bars - visible when active */}
      {isActive && (
        <div className="absolute flex h-28 w-28 items-center justify-center gap-1">
          {[0, 1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-full w-1 rounded-full bg-primary/30 animate-wave"
              style={{
                animationDelay: `${i * 0.15}s`,
                height: "100%",
              }}
            />
          ))}
        </div>
      )}
    </div>
  )
}
