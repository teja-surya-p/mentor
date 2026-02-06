"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, TrendingUp, Minus } from "lucide-react"
import type { Skill } from "@/components/views/skills/skills-lab-page"

interface ImpactPreviewProps {
  skill: Skill
}

const impactDeltas = [
  { category: "Communication", before: 3, after: 5, change: "+2" },
  { category: "Productivity", before: 4, after: 4, change: "0" },
  { category: "Leadership", before: 2, after: 3, change: "+1" },
]

export function ImpactPreview({ skill }: ImpactPreviewProps) {
  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium text-foreground">Impact Preview</CardTitle>
        <p className="text-xs text-muted-foreground">Expected point changes based on cohort data (n=1,247)</p>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {impactDeltas.map((delta) => (
            <div key={delta.category} className="flex items-center justify-between rounded-lg bg-secondary px-4 py-3">
              <span className="text-sm font-medium text-foreground">{delta.category}</span>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">{delta.before}</span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium text-foreground">{delta.after}</span>
                </div>
                <div
                  className={`flex items-center gap-1 text-sm font-medium ${
                    delta.change.startsWith("+")
                      ? "text-success"
                      : delta.change === "0"
                        ? "text-muted-foreground"
                        : "text-destructive"
                  }`}
                >
                  {delta.change.startsWith("+") ? (
                    <TrendingUp className="h-3 w-3" />
                  ) : delta.change === "0" ? (
                    <Minus className="h-3 w-3" />
                  ) : null}
                  {delta.change}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
