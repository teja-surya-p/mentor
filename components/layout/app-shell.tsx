"use client"

import type React from "react"

import { useState } from "react"
import { Sidebar } from "./sidebar"
import { Topbar } from "./topbar"
import { BottomNav } from "./bottom-nav"
import { cn } from "@/lib/utils"

interface AppShellProps {
  children: React.ReactNode
  currentPage: string
}

export function AppShell({ children, currentPage }: AppShellProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  return (
    <div className="flex h-screen bg-background app-shell-bg animate-ambient">
      {/* Desktop Sidebar */}
      <div className="hidden md:block">
        <Sidebar
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
          currentPage={currentPage}
        />
      </div>

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <Topbar onMenuClick={() => setSidebarCollapsed(!sidebarCollapsed)} />

        <main
          className={cn(
            "flex-1 overflow-auto pb-20 md:pb-0",
            "transition-all duration-200 animate-content-in",
          )}
        >
          {children}
        </main>

        {/* Mobile Bottom Nav */}
        <div className="md:hidden">
          <BottomNav currentPage={currentPage} />
        </div>
      </div>
    </div>
  )
}
