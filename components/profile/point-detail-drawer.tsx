"use client"

import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"
import {
  ThumbsUp,
  ThumbsDown,
  HelpCircle,
  Archive,
  ArrowRight,
  Eye,
  TrendingUp,
  Activity,
  TrendingDown,
} from "lucide-react"
import { EvidenceList } from "./evidence-list"
import type { Point } from "@/lib/types"

interface PointDetailDrawerProps {
  point: Point | null
  open: boolean
  onClose: () => void
  onFeedback: (feedback: "AGREE" | "DISAGREE" | "UNSURE") => void
}

export function PointDetailDrawer({ point, open, onClose, onFeedback }: PointDetailDrawerProps) {
  if (!point) return null

  const isDetected = point.source === "DETECTED"

  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
        <SheetHeader>
          <div className="flex items-start gap-2">
            <div
              className={cn(
                "mt-1 h-2 w-2 shrink-0 rounded-full",
                point.polarity === "POS" ? "bg-success" : "bg-destructive",
              )}
            />
            <SheetTitle className="text-left">{point.title}</SheetTitle>
          </div>
          <SheetDescription className="sr-only">Details for point: {point.title}</SheetDescription>
        </SheetHeader>

        <div className="mt-6 space-y-6">
          {/* Badges */}
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary" className="capitalize">
              {point.category.replace("-", " ")}
            </Badge>
            <Badge
              variant="outline"
              className={cn(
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
              {point.impact} Impact
            </Badge>
            <Badge
              variant="outline"
              className={cn(
                point.status === "ACTIVE" && "border-success text-success",
                point.status === "WATCHING" && "border-primary text-primary",
                point.status === "ARCHIVED" && "border-muted-foreground text-muted-foreground",
              )}
            >
              {point.status === "WATCHING" && <Eye className="mr-1 h-3 w-3" />}
              {point.status}
            </Badge>
            <Badge variant="outline">{point.source}</Badge>
          </div>

          {/* Description */}
          <div>
            <h4 className="mb-2 text-sm font-medium text-foreground">Description</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">{point.detail}</p>
          </div>

          {/* Detected-specific stats */}
          {isDetected && (
            <div className="grid grid-cols-3 gap-4">
              <div className="rounded-lg bg-secondary p-3">
                <p className="text-xs text-muted-foreground">Confidence</p>
                <p className="text-lg font-semibold text-foreground">{point.confidence}%</p>
              </div>
              <div className="rounded-lg bg-secondary p-3">
                <p className="text-xs text-muted-foreground">Frequency</p>
                <p className="text-lg font-semibold text-foreground">{point.frequency}x</p>
              </div>
              <div className="rounded-lg bg-secondary p-3">
                <p className="text-xs text-muted-foreground">Last Seen</p>
                <p className="text-sm font-semibold text-foreground">{point.lastSeenAt?.toLocaleDateString()}</p>
              </div>
            </div>
          )}

          {/* Evidence (Detected only) */}
          {isDetected && point.evidence && point.evidence.length > 0 && (
            <div>
              <h4 className="mb-3 text-sm font-medium text-foreground">Evidence</h4>
              <EvidenceList evidence={point.evidence} />
            </div>
          )}

          <Separator />

          {/* Review Actions (Detected only) */}
          {isDetected && (
            <div>
              <h4 className="mb-3 text-sm font-medium text-foreground">Your Feedback</h4>
              <div className="flex gap-2">
                <Button
                  variant={point.userFeedback === "AGREE" ? "default" : "outline"}
                  size="sm"
                  onClick={() => onFeedback("AGREE")}
                  className="gap-2"
                >
                  <ThumbsUp className="h-4 w-4" />
                  Agree
                </Button>
                <Button
                  variant={point.userFeedback === "DISAGREE" ? "destructive" : "outline"}
                  size="sm"
                  onClick={() => onFeedback("DISAGREE")}
                  className="gap-2"
                >
                  <ThumbsDown className="h-4 w-4" />
                  Disagree
                </Button>
                <Button
                  variant={point.userFeedback === "UNSURE" ? "secondary" : "outline"}
                  size="sm"
                  onClick={() => onFeedback("UNSURE")}
                  className="gap-2"
                >
                  <HelpCircle className="h-4 w-4" />
                  Unsure
                </Button>
              </div>
            </div>
          )}

          <Separator />

          {/* Point Actions */}
          <div>
            <h4 className="mb-3 text-sm font-medium text-foreground">Actions</h4>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                <Archive className="h-4 w-4" />
                Archive
              </Button>
              <Button variant="outline" size="sm">
                Change Impact
              </Button>
              <Button variant="outline" size="sm">
                Change Status
              </Button>
              {isDetected && (
                <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                  <ArrowRight className="h-4 w-4" />
                  Convert to Manual
                </Button>
              )}
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
