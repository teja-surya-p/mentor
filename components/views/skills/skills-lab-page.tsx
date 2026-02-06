"use client"

import { useState } from "react"
import { AppShell } from "@/components/layout/app-shell"
import { SkillSearch } from "@/components/skills/skill-search"
import { FitAnalysis } from "@/components/skills/fit-analysis"
import { ActivityPlan } from "@/components/skills/activity-plan"
import { CohortOutcomes } from "@/components/skills/cohort-outcomes"
import { ImpactPreview } from "@/components/skills/impact-preview"
import { AddSkillDialog } from "@/components/skills/add-skill-dialog"

export interface Skill {
  id: string
  name: string
  category: string
  difficulty: "beginner" | "intermediate" | "advanced"
  description: string
}

const mockSkills: Skill[] = [
  {
    id: "1",
    name: "Active Listening",
    category: "Communication",
    difficulty: "beginner",
    description: "Develop focused attention and responsive feedback in conversations",
  },
  {
    id: "2",
    name: "Public Speaking",
    category: "Communication",
    difficulty: "intermediate",
    description: "Build confidence and clarity in presenting to groups",
  },
  {
    id: "3",
    name: "Time Blocking",
    category: "Productivity",
    difficulty: "beginner",
    description: "Structure your day with dedicated focus periods",
  },
  {
    id: "4",
    name: "Strategic Planning",
    category: "Leadership",
    difficulty: "advanced",
    description: "Set long-term goals and create actionable roadmaps",
  },
  {
    id: "5",
    name: "Conflict Resolution",
    category: "Leadership",
    difficulty: "intermediate",
    description: "Navigate disagreements constructively and find common ground",
  },
]

const skillCategories = ["All", "Communication", "Productivity", "Leadership", "Technical"]

export function SkillsLabPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null)
  const [addDialogOpen, setAddDialogOpen] = useState(false)

  const filteredSkills = mockSkills.filter((skill) => {
    const matchesSearch = skill.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "All" || skill.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <AppShell currentPage="skills">
      <div className="flex h-full flex-col lg:flex-row">
        {/* Left: Skill Search */}
        <SkillSearch
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          categories={skillCategories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          skills={filteredSkills}
          selectedSkill={selectedSkill}
          onSkillSelect={setSelectedSkill}
        />

        {/* Right: Skill Workspace */}
        <div className="flex-1 overflow-auto p-4 lg:p-6">
          {selectedSkill ? (
            <div className="mx-auto max-w-3xl space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-xl font-semibold text-foreground">{selectedSkill.name}</h1>
                  <p className="text-sm text-muted-foreground">{selectedSkill.description}</p>
                </div>
              </div>

              <FitAnalysis skill={selectedSkill} />
              <ActivityPlan skill={selectedSkill} />
              <CohortOutcomes skill={selectedSkill} />
              <ImpactPreview skill={selectedSkill} />

              <div className="flex justify-end">
                <button
                  onClick={() => setAddDialogOpen(true)}
                  className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
                >
                  Add to My Skills
                </button>
              </div>
            </div>
          ) : (
            <div className="flex h-full items-center justify-center">
              <div className="text-center">
                <p className="text-lg text-muted-foreground">Select a skill to view details</p>
                <p className="text-sm text-muted-foreground">Browse or search skills on the left</p>
              </div>
            </div>
          )}
        </div>
      </div>

      <AddSkillDialog skill={selectedSkill} open={addDialogOpen} onClose={() => setAddDialogOpen(false)} />
    </AppShell>
  )
}
