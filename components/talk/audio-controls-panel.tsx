"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
import { Volume2, VolumeX } from "lucide-react"

interface AudioControlsPanelProps {
  handsFree: boolean
  onHandsFreeChange: (value: boolean) => void
  muted: boolean
  onMutedChange: (value: boolean) => void
  volume: number
  onVolumeChange: (value: number) => void
  voiceSpeed: number
  onVoiceSpeedChange: (value: number) => void
}

export function AudioControlsPanel({
  handsFree,
  onHandsFreeChange,
  muted,
  onMutedChange,
  volume,
  onVolumeChange,
  voiceSpeed,
  onVoiceSpeedChange,
}: AudioControlsPanelProps) {
  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium text-foreground">Audio Controls</CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        {/* Hands-free Toggle */}
        <div className="flex items-center justify-between">
          <Label htmlFor="hands-free" className="text-sm text-muted-foreground">
            Hands-free (VAD)
          </Label>
          <Switch id="hands-free" checked={handsFree} onCheckedChange={onHandsFreeChange} />
        </div>

        {/* Mute Button */}
        <div className="flex items-center justify-between">
          <Label className="text-sm text-muted-foreground">Mute Mic</Label>
          <Button
            variant={muted ? "destructive" : "outline"}
            size="icon"
            className="h-8 w-8"
            onClick={() => onMutedChange(!muted)}
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </Button>
        </div>

        {/* Volume Slider */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="text-sm text-muted-foreground">Volume</Label>
            <span className="text-xs font-mono text-muted-foreground">{volume}%</span>
          </div>
          <Slider value={[volume]} onValueChange={([v]) => onVolumeChange(v)} max={100} step={1} className="w-full" />
        </div>

        {/* Voice Speed Slider */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="text-sm text-muted-foreground">Voice Speed</Label>
            <span className="text-xs font-mono text-muted-foreground">{voiceSpeed.toFixed(1)}x</span>
          </div>
          <Slider
            value={[voiceSpeed]}
            onValueChange={([v]) => onVoiceSpeedChange(v)}
            min={0.5}
            max={2}
            step={0.1}
            className="w-full"
          />
        </div>
      </CardContent>
    </Card>
  )
}
