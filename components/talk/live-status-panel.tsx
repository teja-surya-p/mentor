"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { AlertTriangle } from "lucide-react"
import { cn } from "@/lib/utils"
import type { VoiceState } from "@/components/views/talk/talk-page"

interface LiveStatusPanelProps {
  voiceState: VoiceState
  inputLevel: number
  confidence: number
  hasNoiseWarning: boolean
}

export function LiveStatusPanel({ voiceState, inputLevel, confidence, hasNoiseWarning }: LiveStatusPanelProps) {
  const isActive = voiceState === "listening"

  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium text-foreground">Live Status</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Input Level Meter */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">Input Level</span>
            <span className="text-xs font-mono text-muted-foreground">{isActive ? `${inputLevel}%` : "--"}</span>
          </div>
          <Progress value={isActive ? inputLevel : 0} className={cn("h-2", inputLevel > 80 && "bg-destructive/20")} />
        </div>

        {/* Recognition Confidence */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">Recognition Confidence</span>
            <span
              className={cn(
                "text-xs font-mono",
                confidence >= 70 ? "text-success" : confidence >= 40 ? "text-warning" : "text-muted-foreground",
              )}
            >
              {isActive ? `${confidence}%` : "--"}
            </span>
          </div>
          <Progress value={isActive ? confidence : 0} className="h-2" />
        </div>

        {/* Noise Warning */}
        {hasNoiseWarning && (
          <div className="flex items-center gap-2 rounded-lg bg-warning/10 p-2 text-warning">
            <AlertTriangle className="h-4 w-4" />
            <span className="text-xs">Background noise detected</span>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
