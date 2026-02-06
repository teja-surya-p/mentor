"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { ChevronRight, TrendingUp, TrendingDown, Activity, Eye } from "lucide-react"
import type { Point } from "@/lib/types"

interface PointCardProps {
  point: Point
  onClick: () => void
}

export function PointCard({ point, onClick }: PointCardProps) {
  const isDetected = point.source === "DETECTED"

  return (
    <Card
      className={cn(
        "group cursor-pointer bg-card border-border transition-all hover:border-primary/50 hover:shadow-md",
      )}
      onClick={onClick}
    >
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-sm font-medium leading-tight text-card-foreground">{point.title}</CardTitle>
          <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {/* Badges */}
        <div className="flex flex-wrap gap-1.5">
          <Badge variant="outline" className="text-xs capitalize">
            {point.category.replace("-", " ")}
          </Badge>
          <Badge
            variant="outline"
            className={cn(
              "text-xs",
              point.impact === "HIGH" && "border-chart-5 text-chart-5",
              point.impact === "MED" && "border-warning text-warning",
              point.impact === "LOW" && "border-muted-foreground text-muted-foreground",
            )}
          >
            {point.impact === "HIGH" ? (
              <TrendingUp className="mr-1 h-3 w-3" />
            ) : point.impact === "LOW" ? (
              <TrendingDown className="mr-1 h-3 w-3" />
            ) : (
              <Activity className="mr-1 h-3 w-3" />
            )}
            {point.impact}
          </Badge>
          <Badge
            variant="outline"
            className={cn(
              "text-xs",
              point.status === "ACTIVE" && "border-success text-success",
              point.status === "WATCHING" && "border-primary text-primary",
              point.status === "ARCHIVED" && "border-muted-foreground text-muted-foreground",
            )}
          >
            {point.status === "WATCHING" && <Eye className="mr-1 h-3 w-3" />}
            {point.status}
          </Badge>
        </div>

        {/* Detected-specific info */}
        {isDetected && point.confidence !== undefined && (
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span>
              Confidence: <span className="font-medium text-foreground">{point.confidence}%</span>
            </span>
            <span>
              Frequency: <span className="font-medium text-foreground">{point.frequency}x</span>
            </span>
          </div>
        )}

        {/* Last seen / Created */}
        <p className="text-xs text-muted-foreground">
          {isDetected && point.lastSeenAt
            ? `Last seen: ${point.lastSeenAt.toLocaleDateString()}`
            : point.createdAt
              ? `Created: ${point.createdAt.toLocaleDateString()}`
              : null}
        </p>
      </CardContent>
    </Card>
  )
}
