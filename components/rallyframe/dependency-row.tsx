import type { Node } from "@/lib/rallyframe-data"
import { cn } from "@/lib/utils"
import { ChevronRight } from "lucide-react"

interface DependencyRowProps {
  node: Node
  onClick: () => void
}

const kindStyles: Record<string, string> = {
  finding: "bg-finding",
  projection: "bg-comp",
  composition: "bg-comp",
  operator_output: "bg-operator",
  leaf_enterprise: "bg-leaf",
  leaf_external: "bg-leaf",
  leaf_reference: "bg-reference",
  leaf_scope: "bg-leaf",
  leaf_intake: "bg-leaf border-l-4 border-dashed border-l-navy",
}

export function DependencyRow({ node, onClick }: DependencyRowProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex w-full items-center gap-4 rounded border border-border px-4 py-3 text-left transition-all",
        "hover:translate-x-0.5 hover:border-navy hover:bg-white hover:shadow-md",
        kindStyles[node.kind] || "bg-operator"
      )}
    >
      <span className="shrink-0 font-mono text-[13px] font-semibold text-navy">
        {node.name}
      </span>
      <span className="flex-1 text-[11px] italic text-muted-foreground">
        {node.kind_label}
      </span>
      <ChevronRight className="size-4 text-navy" />
    </button>
  )
}
