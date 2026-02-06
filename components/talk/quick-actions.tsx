"use client"

import { Button } from "@/components/ui/button"
import { Hand, RotateCcw, HelpCircle } from "lucide-react"
import type { VoiceState } from "@/components/views/talk/talk-page"

interface QuickActionsProps {
  voiceState: VoiceState
  onInterrupt: () => void
  onRedo: () => void
  onClarify: () => void
}

export function QuickActions({ voiceState, onInterrupt, onRedo, onClarify }: QuickActionsProps) {
  return (
    <div className="flex items-center gap-3">
      <Button
        variant="outline"
        size="sm"
        onClick={onInterrupt}
        disabled={voiceState !== "speaking"}
        className="gap-2 bg-transparent"
      >
        <Hand className="h-4 w-4" />
        Interrupt
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={onRedo}
        disabled={voiceState === "listening" || voiceState === "processing"}
        className="gap-2 bg-transparent"
      >
        <RotateCcw className="h-4 w-4" />
        Redo
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={onClarify}
        disabled={voiceState === "processing"}
        className="gap-2 bg-transparent"
      >
        <HelpCircle className="h-4 w-4" />
        Clarify
      </Button>
    </div>
  )
}
