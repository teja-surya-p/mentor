"use client"

import { Card } from "@/components/ui/card"
import { MessageSquareQuote, Calendar } from "lucide-react"
import type { Evidence } from "@/lib/types"

interface EvidenceListProps {
  evidence: Evidence[]
}

export function EvidenceList({ evidence }: EvidenceListProps) {
  return (
    <div className="space-y-2">
      {evidence.map((item) => (
        <Card key={item.id} className="p-3 bg-secondary border-border">
          <div className="flex items-start gap-3">
            <MessageSquareQuote className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
            <div className="flex-1 min-w-0">
              <p className="text-sm text-foreground italic">&quot;{item.snippet}&quot;</p>
              <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                <Calendar className="h-3 w-3" />
                <span>{item.timestamp.toLocaleDateString()}</span>
                <span className="text-border">•</span>
                <span>Session {item.sessionId}</span>
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}
