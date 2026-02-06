"use client"

import Link from "next/link"
import { cn } from "@/lib/utils"
import { Mic, User, Lightbulb, History, Settings } from "lucide-react"

interface BottomNavProps {
  currentPage: string
}

const navItems = [
  { id: "talk", label: "Talk", icon: Mic, href: "/" },
  { id: "profile", label: "Profile", icon: User, href: "/profile" },
  { id: "skills", label: "Skills", icon: Lightbulb, href: "/skills" },
  { id: "sessions", label: "Sessions", icon: History, href: "/sessions" },
  { id: "settings", label: "Settings", icon: Settings, href: "/settings" },
]

export function BottomNav({ currentPage }: BottomNavProps) {
  return (
    <nav className="fixed inset-x-0 bottom-0 border-t border-border bg-background">
      <div className="flex items-center justify-around py-2">
        {navItems.map((item) => {
          const isActive = currentPage === item.id
          return (
            <Link
              key={item.id}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-1 px-3 py-1.5",
                "transition-colors duration-150",
                isActive ? "text-primary" : "text-muted-foreground hover:text-foreground",
              )}
            >
              <item.icon className="h-5 w-5" />
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
