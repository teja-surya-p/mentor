"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Users, TrendingUp, Clock, AlertTriangle, CheckCircle, XCircle } from "lucide-react"
import type { Skill } from "@/components/views/skills/skills-lab-page"

interface CohortOutcomesProps {
  skill: Skill
}

const cohortStats = {
  n: 1247,
  successRate: 73,
  medianWeeks: 6,
  dropOffWeek: 2,
}

const successBehaviors = [
  "Practiced daily reflection consistently",
  "Engaged accountability partner weekly",
  "Tracked progress with session notes",
  "Applied skills immediately in real conversations",
]

const failureGaps = [
  "Skipped daily activities after week 2",
  "Did not seek feedback from others",
  "Tried to rush through milestones",
  "Inconsistent practice schedule",
]

export function CohortOutcomes({ skill }: CohortOutcomesProps) {
  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium text-foreground">Cohort Outcomes</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-lg bg-secondary p-3 text-center">
            <Users className="mx-auto mb-1 h-4 w-4 text-muted-foreground" />
            <p className="text-lg font-semibold text-foreground">{cohortStats.n.toLocaleString()}</p>
            <p className="text-xs text-muted-foreground">Learners</p>
          </div>
          <div className="rounded-lg bg-secondary p-3 text-center">
            <TrendingUp className="mx-auto mb-1 h-4 w-4 text-success" />
            <p className="text-lg font-semibold text-success">{cohortStats.successRate}%</p>
            <p className="text-xs text-muted-foreground">Success Rate</p>
          </div>
          <div className="rounded-lg bg-secondary p-3 text-center">
            <Clock className="mx-auto mb-1 h-4 w-4 text-primary" />
            <p className="text-lg font-semibold text-foreground">{cohortStats.medianWeeks}</p>
            <p className="text-xs text-muted-foreground">Median Weeks</p>
          </div>
          <div className="rounded-lg bg-secondary p-3 text-center">
            <AlertTriangle className="mx-auto mb-1 h-4 w-4 text-warning" />
            <p className="text-lg font-semibold text-warning">Week {cohortStats.dropOffWeek}</p>
            <p className="text-xs text-muted-foreground">Drop-off Point</p>
          </div>
        </div>

        {/* Accordions */}
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="success" className="border-border">
            <AccordionTrigger className="py-3 text-sm hover:no-underline">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-success" />
                <span>If they succeeded: what they did</span>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <ul className="space-y-2 pb-2">
                {successBehaviors.map((behavior, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-success" />
                    {behavior}
                  </li>
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="failure" className="border-border">
            <AccordionTrigger className="py-3 text-sm hover:no-underline">
              <div className="flex items-center gap-2">
                <XCircle className="h-4 w-4 text-destructive" />
                <span>If they failed: what they lacked</span>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <ul className="space-y-2 pb-2">
                {failureGaps.map((gap, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-destructive" />
                    {gap}
                  </li>
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardContent>
    </Card>
  )
}
