"use client"

import { NODES } from "@/lib/rallyframe-data"

interface BreadcrumbProps {
  stack: string[]
  onNavigate: (index: number) => void
}

export function Breadcrumb({ stack, onNavigate }: BreadcrumbProps) {
  return (
    <div className="flex flex-wrap items-center gap-1.5 rounded border border-border bg-white px-3.5 py-2.5 text-[11px] text-muted-foreground">
      <span className="mr-1 text-[10px] font-bold tracking-wide text-muted-foreground">SOURCE INSPECTION PATH (DETERMINISTIC)</span>
      {stack.map((id, idx) => {
        const isLast = idx === stack.length - 1
        const node = NODES[id]

        return (
          <span key={id} className="flex items-center gap-1.5">
            <button
              onClick={() => !isLast && onNavigate(idx)}
              disabled={isLast}
              className={`font-mono text-[10.5px] font-semibold transition-colors ${
                isLast
                  ? "cursor-default text-foreground"
                  : "cursor-pointer border-b border-dashed border-transparent text-navy hover:border-navy"
              }`}
            >
              {node?.name || id}
            </button>
            {!isLast && <span className="text-muted-foreground">→</span>}
          </span>
        )
      })}
    </div>
  )
}
