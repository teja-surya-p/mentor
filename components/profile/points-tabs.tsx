"use client"

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { PointPolarity } from "@/lib/types"

interface PointsTabsProps {
  value: PointPolarity | "all"
  onValueChange: (value: PointPolarity | "all") => void
}

export function PointsTabs({ value, onValueChange }: PointsTabsProps) {
  return (
    <div className="border-b border-border px-4">
      <Tabs value={value} onValueChange={(v) => onValueChange(v as PointPolarity | "all")}>
        <TabsList className="bg-transparent p-0 h-auto gap-4">
          <TabsTrigger
            value="all"
            className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-1 pb-3 text-sm"
          >
            All
          </TabsTrigger>
          <TabsTrigger
            value="POS"
            className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-success rounded-none px-1 pb-3 text-sm"
          >
            Positives
          </TabsTrigger>
          <TabsTrigger
            value="NEG"
            className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-destructive rounded-none px-1 pb-3 text-sm"
          >
            Negatives
          </TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  )
}
