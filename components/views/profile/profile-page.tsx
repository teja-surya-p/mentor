"use client"

import { useState } from "react"
import { AppShell } from "@/components/layout/app-shell"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PointsTabs } from "@/components/profile/points-tabs"
import { CategorySidebar } from "@/components/profile/category-sidebar"
import { PointCard } from "@/components/profile/point-card"
import { PointDetailDrawer } from "@/components/profile/point-detail-drawer"
import type { Point, PointPolarity, PointCategory, PointImpact, PointStatus } from "@/lib/types"

// Mock data
const mockPoints: Point[] = [
  {
    id: "1",
    source: "DETECTED",
    polarity: "POS",
    category: "communication",
    title: "Strong active listening skills",
    detail:
      "Consistently demonstrates active listening by summarizing key points and asking clarifying questions during conversations.",
    impact: "HIGH",
    status: "ACTIVE",
    confidence: 87,
    frequency: 12,
    lastSeenAt: new Date("2026-01-14"),
    evidence: [
      {
        id: "e1",
        snippet: "You mentioned wanting to understand the full context before responding",
        sessionId: "s1",
        timestamp: new Date("2026-01-14"),
      },
      {
        id: "e2",
        snippet: "Asked clarifying questions about the project requirements",
        sessionId: "s2",
        timestamp: new Date("2026-01-12"),
      },
    ],
    userFeedback: null,
  },
  {
    id: "2",
    source: "DETECTED",
    polarity: "POS",
    category: "productivity",
    title: "Morning routine consistency",
    detail: "Maintains a consistent morning routine that includes planning and goal-setting.",
    impact: "MED",
    status: "ACTIVE",
    confidence: 92,
    frequency: 8,
    lastSeenAt: new Date("2026-01-13"),
    evidence: [
      {
        id: "e3",
        snippet: "Started the day with a review of priorities",
        sessionId: "s3",
        timestamp: new Date("2026-01-13"),
      },
    ],
    userFeedback: "AGREE",
  },
  {
    id: "3",
    source: "DETECTED",
    polarity: "NEG",
    category: "communication",
    title: "Tends to interrupt during discussions",
    detail: "Occasionally interrupts others before they finish speaking, which can disrupt the flow of conversation.",
    impact: "MED",
    status: "WATCHING",
    confidence: 65,
    frequency: 4,
    lastSeenAt: new Date("2026-01-10"),
    evidence: [
      {
        id: "e4",
        snippet: "Jumped in before the other person finished their thought",
        sessionId: "s4",
        timestamp: new Date("2026-01-10"),
      },
    ],
    userFeedback: null,
  },
  {
    id: "4",
    source: "MANUAL",
    polarity: "POS",
    category: "leadership",
    title: "Takes initiative on team projects",
    detail: "Proactively volunteers to lead challenging projects and coordinates team efforts effectively.",
    impact: "HIGH",
    status: "ACTIVE",
    author: "Self",
    createdAt: new Date("2026-01-05"),
    userFeedback: null,
  },
  {
    id: "5",
    source: "MANUAL",
    polarity: "NEG",
    category: "time-management",
    title: "Struggles with meeting deadlines",
    detail: "Sometimes underestimates time required for tasks, leading to missed deadlines.",
    impact: "HIGH",
    status: "ACTIVE",
    author: "Self",
    createdAt: new Date("2026-01-01"),
    userFeedback: null,
  },
]

const categories: { id: PointCategory; label: string }[] = [
  { id: "all", label: "All Categories" },
  { id: "communication", label: "Communication" },
  { id: "productivity", label: "Productivity" },
  { id: "leadership", label: "Leadership" },
  { id: "time-management", label: "Time Management" },
]

export function ProfilePage() {
  const [mainTab, setMainTab] = useState<"detected" | "manual" | "skills">("detected")
  const [polarityFilter, setPolarityFilter] = useState<PointPolarity | "all">("all")
  const [categoryFilter, setCategoryFilter] = useState<PointCategory>("all")
  const [impactFilter, setImpactFilter] = useState<PointImpact | "all">("all")
  const [statusFilter, setStatusFilter] = useState<PointStatus | "all">("all")
  const [selectedPoint, setSelectedPoint] = useState<Point | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)

  const filteredPoints = mockPoints.filter((point) => {
    if (mainTab === "detected" && point.source !== "DETECTED") return false
    if (mainTab === "manual" && point.source !== "MANUAL") return false
    if (polarityFilter !== "all" && point.polarity !== polarityFilter) return false
    if (categoryFilter !== "all" && point.category !== categoryFilter) return false
    if (impactFilter !== "all" && point.impact !== impactFilter) return false
    if (statusFilter !== "all" && point.status !== statusFilter) return false
    return true
  })

  const getCategoryCount = (cat: PointCategory) => {
    return mockPoints.filter((p) => {
      const matchesSource =
        mainTab === "detected" ? p.source === "DETECTED" : mainTab === "manual" ? p.source === "MANUAL" : true
      const matchesCat = cat === "all" || p.category === cat
      return matchesSource && matchesCat
    }).length
  }

  const handlePointClick = (point: Point) => {
    setSelectedPoint(point)
    setDrawerOpen(true)
  }

  const handleFeedback = (feedback: "AGREE" | "DISAGREE" | "UNSURE") => {
    if (selectedPoint) {
      setSelectedPoint({ ...selectedPoint, userFeedback: feedback })
    }
  }

  return (
    <AppShell currentPage="profile">
      <div className="flex h-full flex-col">
        {/* Main Tabs */}
        <Tabs value={mainTab} onValueChange={(v) => setMainTab(v as typeof mainTab)} className="flex-1 flex flex-col">
          <div className="border-b border-border px-4 pt-4">
            <TabsList className="bg-transparent p-0 h-auto gap-4">
              <TabsTrigger
                value="detected"
                className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-1 pb-3"
              >
                Detected Points
              </TabsTrigger>
              <TabsTrigger
                value="manual"
                className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-1 pb-3"
              >
                Manual Points
              </TabsTrigger>
              <TabsTrigger
                value="skills"
                className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-1 pb-3"
              >
                Skills Lab
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="detected" className="flex-1 mt-0 flex">
            <PointsTabContent
              polarityFilter={polarityFilter}
              onPolarityChange={setPolarityFilter}
              categoryFilter={categoryFilter}
              onCategoryChange={setCategoryFilter}
              impactFilter={impactFilter}
              onImpactChange={setImpactFilter}
              statusFilter={statusFilter}
              onStatusChange={setStatusFilter}
              categories={categories}
              getCategoryCount={getCategoryCount}
              filteredPoints={filteredPoints}
              onPointClick={handlePointClick}
            />
          </TabsContent>

          <TabsContent value="manual" className="flex-1 mt-0 flex">
            <PointsTabContent
              polarityFilter={polarityFilter}
              onPolarityChange={setPolarityFilter}
              categoryFilter={categoryFilter}
              onCategoryChange={setCategoryFilter}
              impactFilter={impactFilter}
              onImpactChange={setImpactFilter}
              statusFilter={statusFilter}
              onStatusChange={setStatusFilter}
              categories={categories}
              getCategoryCount={getCategoryCount}
              filteredPoints={filteredPoints}
              onPointClick={handlePointClick}
            />
          </TabsContent>

          <TabsContent value="skills" className="flex-1 mt-0 p-6">
            <div className="flex h-full items-center justify-center">
              <div className="text-center">
                <p className="text-lg text-muted-foreground">Skills Lab content</p>
                <p className="text-sm text-muted-foreground">Visit the dedicated Skills Lab page for full features</p>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Detail Drawer */}
      <PointDetailDrawer
        point={selectedPoint}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onFeedback={handleFeedback}
      />
    </AppShell>
  )
}

interface PointsTabContentProps {
  polarityFilter: PointPolarity | "all"
  onPolarityChange: (v: PointPolarity | "all") => void
  categoryFilter: PointCategory
  onCategoryChange: (v: PointCategory) => void
  impactFilter: PointImpact | "all"
  onImpactChange: (v: PointImpact | "all") => void
  statusFilter: PointStatus | "all"
  onStatusChange: (v: PointStatus | "all") => void
  categories: { id: PointCategory; label: string }[]
  getCategoryCount: (cat: PointCategory) => number
  filteredPoints: Point[]
  onPointClick: (point: Point) => void
}

function PointsTabContent({
  polarityFilter,
  onPolarityChange,
  categoryFilter,
  onCategoryChange,
  impactFilter,
  onImpactChange,
  statusFilter,
  onStatusChange,
  categories,
  getCategoryCount,
  filteredPoints,
  onPointClick,
}: PointsTabContentProps) {
  return (
    <div className="flex flex-1 flex-col lg:flex-row">
      {/* Category Sidebar */}
      <CategorySidebar
        categories={categories}
        selectedCategory={categoryFilter}
        onCategoryChange={onCategoryChange}
        getCategoryCount={getCategoryCount}
        impactFilter={impactFilter}
        onImpactChange={onImpactChange}
        statusFilter={statusFilter}
        onStatusChange={onStatusChange}
      />

      {/* Points List */}
      <div className="flex-1 flex flex-col">
        {/* Sub-tabs for polarity */}
        <PointsTabs value={polarityFilter} onValueChange={onPolarityChange} />

        {/* Points Grid */}
        <div className="flex-1 overflow-auto p-4">
          {filteredPoints.length === 0 ? (
            <div className="flex h-full items-center justify-center text-muted-foreground">No points found</div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {filteredPoints.map((point) => (
                <PointCard key={point.id} point={point} onClick={() => onPointClick(point)} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
