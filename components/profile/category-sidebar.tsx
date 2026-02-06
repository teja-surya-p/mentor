"use client"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { PointCategory, PointImpact, PointStatus } from "@/lib/types"

interface CategorySidebarProps {
  categories: { id: PointCategory; label: string }[]
  selectedCategory: PointCategory
  onCategoryChange: (cat: PointCategory) => void
  getCategoryCount: (cat: PointCategory) => number
  impactFilter: PointImpact | "all"
  onImpactChange: (impact: PointImpact | "all") => void
  statusFilter: PointStatus | "all"
  onStatusChange: (status: PointStatus | "all") => void
}

export function CategorySidebar({
  categories,
  selectedCategory,
  onCategoryChange,
  getCategoryCount,
  impactFilter,
  onImpactChange,
  statusFilter,
  onStatusChange,
}: CategorySidebarProps) {
  return (
    <aside className="w-full border-b border-border p-4 lg:w-56 lg:border-b-0 lg:border-r">
      {/* Categories */}
      <div className="mb-6">
        <h3 className="mb-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">Categories</h3>
        <div className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
          {categories.map((cat) => (
            <Button
              key={cat.id}
              variant="ghost"
              size="sm"
              onClick={() => onCategoryChange(cat.id)}
              className={cn(
                "justify-start gap-2 text-left h-auto py-2",
                selectedCategory === cat.id && "bg-accent text-accent-foreground",
              )}
            >
              <span className="flex-1 truncate">{cat.label}</span>
              <span className="rounded bg-muted px-1.5 py-0.5 text-xs tabular-nums text-muted-foreground">
                {getCategoryCount(cat.id)}
              </span>
            </Button>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="space-y-4">
        <h3 className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Filters</h3>

        <div className="space-y-2">
          <Label className="text-xs">Impact</Label>
          <Select value={impactFilter} onValueChange={(v) => onImpactChange(v as PointImpact | "all")}>
            <SelectTrigger className="h-9 bg-secondary">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Impacts</SelectItem>
              <SelectItem value="HIGH">High</SelectItem>
              <SelectItem value="MED">Medium</SelectItem>
              <SelectItem value="LOW">Low</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label className="text-xs">Status</Label>
          <Select value={statusFilter} onValueChange={(v) => onStatusChange(v as PointStatus | "all")}>
            <SelectTrigger className="h-9 bg-secondary">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="ACTIVE">Active</SelectItem>
              <SelectItem value="WATCHING">Watching</SelectItem>
              <SelectItem value="ARCHIVED">Archived</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </aside>
  )
}
