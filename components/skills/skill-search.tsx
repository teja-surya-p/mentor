"use client"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { Search } from "lucide-react"
import type { Skill } from "@/components/views/skills/skills-lab-page"

interface SkillSearchProps {
  searchQuery: string
  onSearchChange: (query: string) => void
  categories: string[]
  selectedCategory: string
  onCategoryChange: (category: string) => void
  skills: Skill[]
  selectedSkill: Skill | null
  onSkillSelect: (skill: Skill) => void
}

export function SkillSearch({
  searchQuery,
  onSearchChange,
  categories,
  selectedCategory,
  onCategoryChange,
  skills,
  selectedSkill,
  onSkillSelect,
}: SkillSearchProps) {
  return (
    <aside className="w-full border-b border-border p-4 lg:w-72 lg:border-b-0 lg:border-r lg:overflow-auto">
      {/* Search */}
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search skills..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-9 bg-secondary"
        />
      </div>

      {/* Categories */}
      <div className="mb-4">
        <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">Categories</p>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <Button
              key={cat}
              variant={selectedCategory === cat ? "default" : "outline"}
              size="sm"
              onClick={() => onCategoryChange(cat)}
              className="h-7 text-xs"
            >
              {cat}
            </Button>
          ))}
        </div>
      </div>

      {/* Skills List */}
      <div className="space-y-2">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Skills ({skills.length})</p>
        {skills.length === 0 ? (
          <p className="py-4 text-center text-sm text-muted-foreground">No skills found</p>
        ) : (
          skills.map((skill) => (
            <Card
              key={skill.id}
              className={cn(
                "cursor-pointer p-3 transition-all hover:border-primary/50 bg-card border-border",
                selectedSkill?.id === skill.id && "border-primary bg-accent",
              )}
              onClick={() => onSkillSelect(skill)}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-medium text-card-foreground">{skill.name}</p>
                  <p className="text-xs text-muted-foreground">{skill.category}</p>
                </div>
                <Badge
                  variant="outline"
                  className={cn(
                    "text-xs shrink-0",
                    skill.difficulty === "beginner" && "border-success text-success",
                    skill.difficulty === "intermediate" && "border-warning text-warning",
                    skill.difficulty === "advanced" && "border-chart-5 text-chart-5",
                  )}
                >
                  {skill.difficulty}
                </Badge>
              </div>
            </Card>
          ))
        )}
      </div>
    </aside>
  )
}
