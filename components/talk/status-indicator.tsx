"use client"

import { cn } from "@/lib/utils"
import type { VoiceState } from "@/components/views/talk/talk-page"

interface StatusIndicatorProps {
  state: VoiceState
  className?: string
}

const statusText: Record<VoiceState, string> = {
  idle: "Press to talk",
  listening: "Listening...",
  processing: "Processing...",
  speaking: "Speaking...",
  error: "Something went wrong",
}

export function StatusIndicator({ state, className }: StatusIndicatorProps) {
  return (
    <div className={cn("flex flex-col items-center gap-2", className)}>
      <div className="flex items-center gap-2">
        <span
          className={cn(
            "h-2 w-2 rounded-full",
            state === "idle" && "bg-muted-foreground",
            state === "listening" && "bg-success animate-pulse",
            state === "processing" && "bg-warning animate-pulse",
            state === "speaking" && "bg-primary animate-pulse",
            state === "error" && "bg-destructive",
          )}
        />
        <span className={cn("text-lg font-medium", state === "error" ? "text-destructive" : "text-foreground")}>
          {statusText[state]}
        </span>
      </div>
      {state === "listening" && <p className="text-sm text-muted-foreground">Press again to stop</p>}
    </div>
  )
}
