"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface SessionSummaryPanelProps {
  className?: string
}

const summaryBullets = [
  "Discussed morning productivity routine",
  "Identified 2 areas for improvement in communication",
  "Set goal: practice active listening this week",
]

const nextPrompts = ["Tell me more about my goals", "Review my progress", "Add a new skill"]

export function SessionSummaryPanel({ className }: SessionSummaryPanelProps) {
  return (
    <Card className={cn("bg-card border-border", className)}>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium text-foreground">Session Summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Bullets */}
        <ul className="space-y-2">
          {summaryBullets.map((bullet, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              {bullet}
            </li>
          ))}
        </ul>

        {/* Next prompt chips */}
        <div className="space-y-2">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Try asking</p>
          <div className="flex flex-wrap gap-2">
            {nextPrompts.map((prompt, i) => (
              <Badge key={i} variant="secondary" className="cursor-pointer hover:bg-accent transition-colors">
                {prompt}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
