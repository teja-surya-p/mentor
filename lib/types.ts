export type PointSource = "DETECTED" | "MANUAL"
export type PointPolarity = "POS" | "NEG"
export type PointCategory = "all" | "communication" | "productivity" | "leadership" | "time-management"
export type PointImpact = "LOW" | "MED" | "HIGH"
export type PointStatus = "ACTIVE" | "WATCHING" | "ARCHIVED"
export type UserFeedback = "AGREE" | "DISAGREE" | "UNSURE" | null

export interface Evidence {
  id: string
  snippet: string
  sessionId: string
  timestamp: Date
}

export interface Point {
  id: string
  source: PointSource
  polarity: PointPolarity
  category: Exclude<PointCategory, "all">
  title: string
  detail: string
  impact: PointImpact
  status: PointStatus
  userFeedback: UserFeedback
  // Detected only
  confidence?: number
  frequency?: number
  lastSeenAt?: Date
  evidence?: Evidence[]
  // Manual only
  author?: string
  createdAt?: Date
}

export interface Skill {
  id: string
  name: string
  category: string
  difficulty: "beginner" | "intermediate" | "advanced"
  prerequisites: string[]
}

export interface SkillPlan {
  skillId: string
  daily: string[]
  weekly: string[]
  milestones: { week: number; goal: string }[]
}

export interface CohortStats {
  n: number
  successRate: number
  medianWeeks: number
  dropOffWeek: number
  successBehaviors: string[]
  failureGaps: string[]
}

export interface Session {
  id: string
  startedAt: Date
  duration: number
  summaryBullets: string[]
  tags: string[]
}
