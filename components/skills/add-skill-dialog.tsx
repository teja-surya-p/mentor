"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import { CalendarIcon } from "lucide-react"
import { format } from "date-fns"
import type { Skill } from "@/components/views/skills/skills-lab-page"

interface AddSkillDialogProps {
  skill: Skill | null
  open: boolean
  onClose: () => void
}

export function AddSkillDialog({ skill, open, onClose }: AddSkillDialogProps) {
  const [intensity, setIntensity] = useState("standard")
  const [startDate, setStartDate] = useState<Date>()

  const handleAdd = () => {
    // Handle adding skill to roadmap
    onClose()
  }

  if (!skill) return null

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add {skill.name} to Your Skills</DialogTitle>
          <DialogDescription>Configure your learning plan for this skill.</DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Intensity */}
          <div className="space-y-3">
            <Label>Plan Intensity</Label>
            <RadioGroup value={intensity} onValueChange={setIntensity} className="grid grid-cols-3 gap-3">
              <Label
                htmlFor="lite"
                className={cn(
                  "flex cursor-pointer flex-col items-center justify-center rounded-lg border border-input p-4 hover:bg-accent transition-colors",
                  intensity === "lite" && "border-primary bg-accent",
                )}
              >
                <RadioGroupItem value="lite" id="lite" className="sr-only" />
                <span className="text-sm font-medium">Lite</span>
                <span className="text-xs text-muted-foreground">~5 min/day</span>
              </Label>
              <Label
                htmlFor="standard"
                className={cn(
                  "flex cursor-pointer flex-col items-center justify-center rounded-lg border border-input p-4 hover:bg-accent transition-colors",
                  intensity === "standard" && "border-primary bg-accent",
                )}
              >
                <RadioGroupItem value="standard" id="standard" className="sr-only" />
                <span className="text-sm font-medium">Standard</span>
                <span className="text-xs text-muted-foreground">~15 min/day</span>
              </Label>
              <Label
                htmlFor="intense"
                className={cn(
                  "flex cursor-pointer flex-col items-center justify-center rounded-lg border border-input p-4 hover:bg-accent transition-colors",
                  intensity === "intense" && "border-primary bg-accent",
                )}
              >
                <RadioGroupItem value="intense" id="intense" className="sr-only" />
                <span className="text-sm font-medium">Intense</span>
                <span className="text-xs text-muted-foreground">~30 min/day</span>
              </Label>
            </RadioGroup>
          </div>

          {/* Start Date */}
          <div className="space-y-3">
            <Label>Start Date</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn("w-full justify-start text-left font-normal", !startDate && "text-muted-foreground")}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {startDate ? format(startDate, "PPP") : "Pick a start date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={startDate}
                  onSelect={setStartDate}
                  initialFocus
                  disabled={(date) => date < new Date()}
                />
              </PopoverContent>
            </Popover>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleAdd}>Add to Roadmap</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
