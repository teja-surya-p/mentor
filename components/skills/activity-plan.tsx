"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, Target } from "lucide-react"
import type { Skill } from "@/components/views/skills/skills-lab-page"

interface ActivityPlanProps {
  skill: Skill
}

const dailyActivities = [
  "5-min reflection on conversations",
  "Practice paraphrasing in one meeting",
  "Note one thing you learned from listening",
]

const weeklyActivities = [
  "Have one focused 1:1 conversation",
  "Review weekly listening goals",
  "Share feedback with accountability partner",
]

const milestones = [
  { week: 1, goal: "Establish baseline listening habits" },
  { week: 2, goal: "Practice active paraphrasing daily" },
  { week: 4, goal: "Reduce interruptions by 50%" },
  { week: 8, goal: "Achieve consistent high engagement scores" },
]

export function ActivityPlan({ skill }: ActivityPlanProps) {
  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium text-foreground">Activity Plan</CardTitle>
          <Badge variant="secondary" className="text-xs">
            <Clock className="mr-1 h-3 w-3" />
            ~15 min/day
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Daily Activities */}
        <div>
          <div className="mb-2 flex items-center gap-2">
            <Calendar className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-foreground">Daily</span>
          </div>
          <ul className="space-y-2">
            {dailyActivities.map((activity, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                {activity}
              </li>
            ))}
          </ul>
        </div>

        {/* Weekly Activities */}
        <div>
          <div className="mb-2 flex items-center gap-2">
            <Calendar className="h-4 w-4 text-chart-2" />
            <span className="text-sm font-medium text-foreground">Weekly</span>
          </div>
          <ul className="space-y-2">
            {weeklyActivities.map((activity, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-chart-2" />
                {activity}
              </li>
            ))}
          </ul>
        </div>

        {/* Milestones */}
        <div>
          <div className="mb-3 flex items-center gap-2">
            <Target className="h-4 w-4 text-chart-3" />
            <span className="text-sm font-medium text-foreground">Milestones</span>
          </div>
          <div className="relative pl-4">
            <div className="absolute left-1.5 top-2 bottom-2 w-px bg-border" />
            <div className="space-y-4">
              {milestones.map((m, i) => (
                <div key={i} className="relative flex items-start gap-3">
                  <div className="absolute -left-4 mt-1.5 h-3 w-3 rounded-full border-2 border-chart-3 bg-background" />
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">Week {m.week}</p>
                    <p className="text-sm text-foreground">{m.goal}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
