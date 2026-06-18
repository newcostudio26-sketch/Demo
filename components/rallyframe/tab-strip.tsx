"use client"

import { cn } from "@/lib/utils"

export type EngagementId = "bradcorp" | "seriouscorp" | "labs"

interface TabStripProps {
  activeEngagement: EngagementId
  onEngagementChange: (id: EngagementId) => void
}

const ENGAGEMENTS: { id: EngagementId; label: string; engagementId: string }[] = [
  { id: "seriouscorp", label: "SeriousCorp", engagementId: "ENG-SERIOUSCORP-20260427-001" },
  { id: "bradcorp", label: "BradCorp", engagementId: "ENG-BRADCORP-20260415-001" },
  { id: "labs", label: "Labs: SNOW vs DBR", engagementId: "LABS-SNOW-DBR-20260502" },
]

export function TabStrip({ activeEngagement, onEngagementChange }: TabStripProps) {
  return (
    <div className="w-full max-w-[1600px] mx-auto bg-white border-b border-border px-6 lg:px-10 pt-3.5 flex items-end gap-1">
      <span className="mr-4 pb-3 text-[10px] font-bold tracking-widest text-navy uppercase">
        Engagements
      </span>
      {ENGAGEMENTS.map((eng) => (
        <button
          key={eng.id}
          onClick={() => onEngagementChange(eng.id)}
          className={cn(
            "inline-flex items-center gap-2 px-4 py-2.5 rounded-t-md text-[13px] font-semibold transition-all duration-150 border border-b-0 relative top-px",
            activeEngagement === eng.id
              ? "bg-white text-navy border-border z-10 -mb-px"
              : "bg-transparent text-muted-foreground border-transparent hover:text-navy hover:bg-muted/50"
          )}
        >
          {eng.label}
          <span className={cn(
            "font-mono text-[10px] font-medium ml-1 hidden lg:inline",
            activeEngagement === eng.id ? "text-navy" : "text-muted-foreground/60"
          )}>
            {eng.engagementId}
          </span>
        </button>
      ))}
    </div>
  )
}
