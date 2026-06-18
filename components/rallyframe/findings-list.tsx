import type { Finding } from "@/lib/rallyframe-data"
import { cn } from "@/lib/utils"
import { ChevronRight } from "lucide-react"

interface FindingsListProps {
  findings: Finding[]
  onFindingClick: (target: string) => void
}

export function FindingsList({ findings, onFindingClick }: FindingsListProps) {
  return (
    <div className="mt-4">
      <div className="mb-3 text-sm font-bold text-navy tracking-wide">
        The five findings (click any to drill into provenance)
      </div>
      <div className="space-y-2.5">
        {findings.map((finding) => (
          <button
            key={finding.id}
            onClick={() => finding.target && onFindingClick(finding.target)}
            className={cn(
              "w-full rounded-md border-2 border-navy bg-finding p-4 text-left transition-all",
              "cursor-pointer hover:translate-x-0.5 hover:shadow-md"
            )}
          >
            <div className="mb-2 flex items-center gap-3">
              <span className="text-[13px] font-bold text-navy">{finding.id}</span>
              <span className="text-sm font-semibold text-navy">{finding.title}</span>
              <span className="ml-auto text-[11px] font-semibold text-navy">
                <span className="flex items-center gap-1">
                  click to drill into provenance <ChevronRight className="size-3" />
                </span>
              </span>
            </div>
            <p className="text-xs leading-relaxed text-foreground">{finding.text}</p>
          </button>
        ))}
      </div>
    </div>
  )
}
