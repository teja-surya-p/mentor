"use client"

import { useState } from "react"
import { AppShell } from "@/components/layout/app-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Mic, Volume2, Bell, Download, Trash2, Shield, Clock } from "lucide-react"

export function SettingsPage() {
  // Audio settings
  const [inputDevice, setInputDevice] = useState("default")
  const [outputDevice, setOutputDevice] = useState("default")
  const [voiceSpeed, setVoiceSpeed] = useState(1.0)
  const [handsFreeMode, setHandsFreeMode] = useState(false)

  // Privacy settings
  const [storeSummariesOnly, setStoreSummariesOnly] = useState(true)
  const [retentionPeriod, setRetentionPeriod] = useState("90")

  // Notification settings
  const [sessionReminders, setSessionReminders] = useState(true)
  const [weeklyDigest, setWeeklyDigest] = useState(true)
  const [skillProgress, setSkillProgress] = useState(true)

  return (
    <AppShell currentPage="settings">
      <div className="flex-1 overflow-auto">
        <div className="mx-auto max-w-2xl space-y-6 p-4 sm:p-6">
          <div>
            <h1 className="text-lg font-semibold text-foreground">Settings</h1>
            <p className="text-sm text-muted-foreground">Manage your app preferences and privacy</p>
          </div>

          {/* Audio Settings */}
          <Card className="bg-card border-border">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Volume2 className="h-5 w-5 text-primary" />
                <CardTitle className="text-base">Audio</CardTitle>
              </div>
              <CardDescription>Configure microphone, speaker, and voice settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Input Device */}
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Mic className="h-4 w-4 text-muted-foreground" />
                  Microphone
                </Label>
                <Select value={inputDevice} onValueChange={setInputDevice}>
                  <SelectTrigger className="bg-secondary">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="default">Default Microphone</SelectItem>
                    <SelectItem value="built-in">Built-in Microphone</SelectItem>
                    <SelectItem value="headset">Headset Microphone</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Output Device */}
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Volume2 className="h-4 w-4 text-muted-foreground" />
                  Speaker
                </Label>
                <Select value={outputDevice} onValueChange={setOutputDevice}>
                  <SelectTrigger className="bg-secondary">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="default">Default Speaker</SelectItem>
                    <SelectItem value="built-in">Built-in Speakers</SelectItem>
                    <SelectItem value="headphones">Headphones</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Voice Speed */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label>Voice Speed</Label>
                  <span className="text-sm font-mono text-muted-foreground">{voiceSpeed.toFixed(1)}x</span>
                </div>
                <Slider
                  value={[voiceSpeed]}
                  onValueChange={([v]) => setVoiceSpeed(v)}
                  min={0.5}
                  max={2}
                  step={0.1}
                  className="w-full"
                />
              </div>

              {/* Hands-free Mode */}
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Hands-free Mode (VAD)</Label>
                  <p className="text-xs text-muted-foreground">Automatically detect when you start speaking</p>
                </div>
                <Switch checked={handsFreeMode} onCheckedChange={setHandsFreeMode} />
              </div>
            </CardContent>
          </Card>

          {/* Privacy & Retention */}
          <Card className="bg-card border-border">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                <CardTitle className="text-base">Privacy & Retention</CardTitle>
              </div>
              <CardDescription>Control how your data is stored and retained</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Store Summaries Only */}
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Store Summaries Only</Label>
                  <p className="text-xs text-muted-foreground">Only keep session summaries, not full transcripts</p>
                </div>
                <Switch checked={storeSummariesOnly} onCheckedChange={setStoreSummariesOnly} />
              </div>

              {/* Retention Period */}
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  Data Retention Period
                </Label>
                <Select value={retentionPeriod} onValueChange={setRetentionPeriod}>
                  <SelectTrigger className="bg-secondary">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="30">30 days</SelectItem>
                    <SelectItem value="90">90 days</SelectItem>
                    <SelectItem value="180">6 months</SelectItem>
                    <SelectItem value="365">1 year</SelectItem>
                    <SelectItem value="forever">Forever</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Separator />

              {/* Danger Zone */}
              <div className="space-y-3">
                <p className="text-sm font-medium text-destructive">Danger Zone</p>

                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button
                      variant="outline"
                      size="sm"
                      className="gap-2 border-destructive text-destructive hover:bg-destructive/10 bg-transparent"
                    >
                      <Trash2 className="h-4 w-4" />
                      Delete All Sessions
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Delete all sessions?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This will permanently delete all your session data. This action cannot be undone.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                        Delete All
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>

                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button
                      variant="outline"
                      size="sm"
                      className="gap-2 border-destructive text-destructive hover:bg-destructive/10 bg-transparent"
                    >
                      <Trash2 className="h-4 w-4" />
                      Clear Profile Points
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Clear all profile points?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This will permanently delete all your detected and manual points. This action cannot be undone.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                        Clear All
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </CardContent>
          </Card>

          {/* Notifications */}
          <Card className="bg-card border-border">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Bell className="h-5 w-5 text-primary" />
                <CardTitle className="text-base">Notifications</CardTitle>
              </div>
              <CardDescription>Choose what updates you want to receive</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Session Reminders</Label>
                  <p className="text-xs text-muted-foreground">Daily reminder to practice</p>
                </div>
                <Switch checked={sessionReminders} onCheckedChange={setSessionReminders} />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Weekly Digest</Label>
                  <p className="text-xs text-muted-foreground">Summary of your weekly progress</p>
                </div>
                <Switch checked={weeklyDigest} onCheckedChange={setWeeklyDigest} />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Skill Progress</Label>
                  <p className="text-xs text-muted-foreground">Milestone achievements and updates</p>
                </div>
                <Switch checked={skillProgress} onCheckedChange={setSkillProgress} />
              </div>
            </CardContent>
          </Card>

          {/* Data Export */}
          <Card className="bg-card border-border">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Download className="h-5 w-5 text-primary" />
                <CardTitle className="text-base">Data Export</CardTitle>
              </div>
              <CardDescription>Download your data in various formats</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3">
                <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                  <Download className="h-4 w-4" />
                  Export Sessions (JSON)
                </Button>
                <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                  <Download className="h-4 w-4" />
                  Export Points (CSV)
                </Button>
                <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                  <Download className="h-4 w-4" />
                  Export All Data
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  )
}
