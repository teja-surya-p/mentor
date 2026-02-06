"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, TrendingDown, Info } from "lucide-react"
import type { Skill } from "@/components/views/skills/skills-lab-page"

interface FitAnalysisProps {
  skill: Skill
}

const boosters = [
  { id: "1", title: "Strong active listening skills", impact: "HIGH" },
  { id: "2", title: "Morning routine consistency", impact: "MED" },
]

const risks = [{ id: "3", title: "Tends to interrupt during discussions", impact: "MED" }]

export function FitAnalysis({ skill }: FitAnalysisProps) {
  const readinessScore = 72

  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium text-foreground">Fit Analysis</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Boosters */}
        <div>
          <div className="mb-2 flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-success" />
            <span className="text-sm font-medium text-foreground">Boosters</span>
            <span className="text-xs text-muted-foreground">(Your positives that help)</span>
          </div>
          <div className="space-y-2">
            {boosters.map((b) => (
              <div key={b.id} className="flex items-center justify-between rounded-lg bg-success/10 px-3 py-2">
                <span className="text-sm text-foreground">{b.title}</span>
                <Badge variant="outline" className="text-xs border-success text-success">
                  {b.impact}
                </Badge>
              </div>
            ))}
          </div>
        </div>

        {/* Risks */}
        <div>
          <div className="mb-2 flex items-center gap-2">
            <TrendingDown className="h-4 w-4 text-destructive" />
            <span className="text-sm font-medium text-foreground">Risks</span>
            <span className="text-xs text-muted-foreground">(Your negatives to watch)</span>
          </div>
          <div className="space-y-2">
            {risks.map((r) => (
              <div key={r.id} className="flex items-center justify-between rounded-lg bg-destructive/10 px-3 py-2">
                <span className="text-sm text-foreground">{r.title}</span>
                <Badge variant="outline" className="text-xs border-destructive text-destructive">
                  {r.impact}
                </Badge>
              </div>
            ))}
          </div>
        </div>

        {/* Readiness Score */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-foreground">Readiness Score</span>
              <Info className="h-4 w-4 text-muted-foreground" />
            </div>
            <span className="text-lg font-semibold text-primary">{readinessScore}%</span>
          </div>
          <Progress value={readinessScore} className="h-2" />
          <ul className="mt-3 space-y-1 text-xs text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-muted-foreground" />
              Your listening skills provide a strong foundation for {skill.name.toLowerCase()}
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-muted-foreground" />
              Working on interruption patterns will accelerate progress
            </li>
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}
