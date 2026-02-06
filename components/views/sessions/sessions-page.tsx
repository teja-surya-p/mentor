"use client"

import { useState } from "react"
import { AppShell } from "@/components/layout/app-shell"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet"
import { Clock, Calendar, Tag, ChevronRight, Download, FileText } from "lucide-react"

interface Session {
  id: string
  startedAt: Date
  duration: number
  summaryBullets: string[]
  tags: string[]
}

const mockSessions: Session[] = [
  {
    id: "1",
    startedAt: new Date("2026-01-15T09:30:00"),
    duration: 12,
    summaryBullets: [
      "Discussed morning productivity routine",
      "Identified 2 areas for improvement in communication",
      "Set goal: practice active listening this week",
    ],
    tags: ["productivity", "communication", "goals"],
  },
  {
    id: "2",
    startedAt: new Date("2026-01-14T14:15:00"),
    duration: 8,
    summaryBullets: [
      "Reviewed weekly progress on public speaking",
      "Practiced elevator pitch structure",
      "Scheduled mock presentation for Friday",
    ],
    tags: ["public-speaking", "practice"],
  },
  {
    id: "3",
    startedAt: new Date("2026-01-13T11:00:00"),
    duration: 15,
    summaryBullets: [
      "Explored leadership skills assessment",
      "Identified delegation as key growth area",
      "Created action plan for team meeting",
    ],
    tags: ["leadership", "planning"],
  },
  {
    id: "4",
    startedAt: new Date("2026-01-12T16:45:00"),
    duration: 6,
    summaryBullets: ["Quick check-in on daily habits", "Confirmed morning routine adherence"],
    tags: ["habits", "check-in"],
  },
  {
    id: "5",
    startedAt: new Date("2026-01-11T10:00:00"),
    duration: 20,
    summaryBullets: [
      "Deep dive into conflict resolution strategies",
      "Role-played difficult conversation scenario",
      "Documented key phrases for de-escalation",
      "Set reminder to practice with peer",
    ],
    tags: ["conflict-resolution", "practice", "skills"],
  },
]

export function SessionsPage() {
  const [selectedSession, setSelectedSession] = useState<Session | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)

  const handleSessionClick = (session: Session) => {
    setSelectedSession(session)
    setDrawerOpen(true)
  }

  const formatDuration = (minutes: number) => {
    if (minutes < 60) return `${minutes} min`
    const hrs = Math.floor(minutes / 60)
    const mins = minutes % 60
    return mins > 0 ? `${hrs}h ${mins}m` : `${hrs}h`
  }

  const formatDate = (date: Date) => {
    const today = new Date()
    const yesterday = new Date(today)
    yesterday.setDate(yesterday.getDate() - 1)

    if (date.toDateString() === today.toDateString()) {
      return `Today at ${date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`
    } else if (date.toDateString() === yesterday.toDateString()) {
      return `Yesterday at ${date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`
    }
    return date.toLocaleDateString([], { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })
  }

  return (
    <AppShell currentPage="sessions">
      <div className="flex h-full flex-col">
        {/* Header */}
        <div className="border-b border-border px-4 py-4 sm:px-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-lg font-semibold text-foreground">Sessions</h1>
              <p className="text-sm text-muted-foreground">{mockSessions.length} recorded sessions</p>
            </div>
            <Button variant="outline" size="sm" className="gap-2 bg-transparent">
              <Download className="h-4 w-4" />
              Export All
            </Button>
          </div>
        </div>

        {/* Sessions List */}
        <div className="flex-1 overflow-auto p-4 sm:p-6">
          <div className="mx-auto max-w-3xl space-y-3">
            {mockSessions.map((session) => (
              <Card
                key={session.id}
                className="group cursor-pointer bg-card border-border transition-all hover:border-primary/50 hover:shadow-md"
                onClick={() => handleSessionClick(session)}
              >
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <CardTitle className="text-sm font-medium text-foreground">
                        {formatDate(session.startedAt)}
                      </CardTitle>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="text-xs">
                        <Clock className="mr-1 h-3 w-3" />
                        {formatDuration(session.duration)}
                      </Badge>
                      <ChevronRight className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  {/* Summary preview */}
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {session.summaryBullets.slice(0, 2).join(". ")}
                    {session.summaryBullets.length > 2 && "..."}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {session.tags.slice(0, 3).map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        <Tag className="mr-1 h-3 w-3" />
                        {tag}
                      </Badge>
                    ))}
                    {session.tags.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{session.tags.length - 3}
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Session Detail Drawer */}
      <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
        <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
          {selectedSession && (
            <>
              <SheetHeader>
                <SheetTitle>{formatDate(selectedSession.startedAt)}</SheetTitle>
                <SheetDescription>Session duration: {formatDuration(selectedSession.duration)}</SheetDescription>
              </SheetHeader>

              <div className="mt-6 space-y-6">
                {/* Summary */}
                <div>
                  <h4 className="mb-3 text-sm font-medium text-foreground">Summary</h4>
                  <ul className="space-y-2">
                    {selectedSession.summaryBullets.map((bullet, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tags */}
                <div>
                  <h4 className="mb-3 text-sm font-medium text-foreground">Tags</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedSession.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                    <FileText className="h-4 w-4" />
                    Export Notes
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                    <Download className="h-4 w-4" />
                    Download
                  </Button>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </AppShell>
  )
}
