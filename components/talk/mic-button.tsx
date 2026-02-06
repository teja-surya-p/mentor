"use client"

import { cn } from "@/lib/utils"
import { Mic, Loader2 } from "lucide-react"
import type { VoiceState } from "@/components/views/talk/talk-page"

interface MicButtonProps {
  state: VoiceState
  onClick: () => void
  disabled?: boolean
}

export function MicButton({ state, onClick, disabled }: MicButtonProps) {
  const isActive = state === "listening" || state === "speaking"

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "relative z-10 flex h-28 w-28 items-center justify-center rounded-full",
        "transition-all duration-300 ease-out",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        state === "idle" && "bg-primary hover:bg-primary/90 hover:scale-105",
        state === "listening" && "bg-success",
        state === "processing" && "bg-muted cursor-wait",
        state === "speaking" && "bg-primary",
        state === "error" && "bg-destructive",
        disabled && "opacity-70 cursor-not-allowed",
      )}
      aria-label={
        state === "idle"
          ? "Start talking"
          : state === "listening"
            ? "Stop listening"
            : state === "processing"
              ? "Processing..."
              : state === "speaking"
                ? "Assistant speaking"
                : "Error occurred"
      }
    >
      {state === "processing" ? (
        <Loader2 className="h-10 w-10 text-muted-foreground animate-spin" />
      ) : (
        <Mic
          className={cn(
            "h-10 w-10 transition-transform",
            isActive && "scale-110",
            state === "idle" && "text-primary-foreground",
            state === "listening" && "text-success-foreground",
            state === "speaking" && "text-primary-foreground",
            state === "error" && "text-destructive-foreground",
          )}
        />
      )}
    </button>
  )
}
