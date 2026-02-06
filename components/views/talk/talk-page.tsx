"use client"

import { useState } from "react"
import { AppShell } from "@/components/layout/app-shell"
import { MicButton } from "@/components/talk/mic-button"
import { StatusIndicator } from "@/components/talk/status-indicator"
import { WaveformRing } from "@/components/talk/waveform-ring"
import { QuickActions } from "@/components/talk/quick-actions"
import { SessionSummaryPanel } from "@/components/talk/session-summary-panel"
import { LiveStatusPanel } from "@/components/talk/live-status-panel"
import { AudioControlsPanel } from "@/components/talk/audio-controls-panel"

export type VoiceState = "idle" | "listening" | "processing" | "speaking" | "error"

export function TalkPage() {
  const [voiceState, setVoiceState] = useState<VoiceState>("idle")
  const [handsFree, setHandsFree] = useState(false)
  const [muted, setMuted] = useState(false)
  const [volume, setVolume] = useState(80)
  const [voiceSpeed, setVoiceSpeed] = useState(1.0)

  const handleMicClick = () => {
    if (voiceState === "idle") {
      setVoiceState("listening")
    } else if (voiceState === "listening") {
      setVoiceState("processing")
      setTimeout(() => setVoiceState("speaking"), 1500)
      setTimeout(() => setVoiceState("idle"), 4000)
    }
  }

  const handleInterrupt = () => {
    setVoiceState("idle")
  }

  const handleRedo = () => {
    setVoiceState("listening")
  }

  const handleClarify = () => {
    setVoiceState("speaking")
    setTimeout(() => setVoiceState("idle"), 2000)
  }

  return (
    <AppShell currentPage="talk">
      <div className="flex h-full flex-col lg:flex-row">
        {/* Main Voice Interface */}
        <div className="flex flex-1 flex-col items-center justify-center p-6 lg:p-12">
          {/* Mic with Waveform */}
          <div className="relative mb-8">
            <WaveformRing isActive={voiceState === "listening" || voiceState === "speaking"} />
            <MicButton state={voiceState} onClick={handleMicClick} disabled={voiceState === "processing"} />
          </div>

          {/* Status */}
          <StatusIndicator state={voiceState} className="mb-8" />

          {/* Quick Actions */}
          <QuickActions
            voiceState={voiceState}
            onInterrupt={handleInterrupt}
            onRedo={handleRedo}
            onClarify={handleClarify}
          />

          {/* Session Summary */}
          <SessionSummaryPanel className="mt-8 w-full max-w-md" />
        </div>

        {/* Right Panel - Live Status & Controls */}
        <div className="flex flex-col gap-4 border-t border-border p-4 lg:w-80 lg:border-l lg:border-t-0">
          <LiveStatusPanel
            voiceState={voiceState}
            inputLevel={voiceState === "listening" ? 65 : 0}
            confidence={voiceState === "listening" ? 87 : 0}
            hasNoiseWarning={false}
          />
          <AudioControlsPanel
            handsFree={handsFree}
            onHandsFreeChange={setHandsFree}
            muted={muted}
            onMutedChange={setMuted}
            volume={volume}
            onVolumeChange={setVolume}
            voiceSpeed={voiceSpeed}
            onVoiceSpeedChange={setVoiceSpeed}
          />
        </div>
      </div>
    </AppShell>
  )
}
