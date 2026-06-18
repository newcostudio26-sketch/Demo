import type { Node } from "@/lib/rallyframe-data"
import { cn } from "@/lib/utils"

interface NodeCardProps {
  node: Node
  className?: string
}

const kindStyles: Record<string, string> = {
  finding: "bg-finding border-l-navy",
  deliverable: "bg-navy text-white",
  projection: "bg-comp",
  composition: "bg-comp",
  operator_output: "bg-operator",
  leaf_enterprise: "bg-leaf border-l-[#8B7355]",
  leaf_external: "bg-leaf border-l-[#5C7A5C]",
  leaf_reference: "bg-reference border-l-[#A89968]",
  leaf_scope: "bg-leaf",
  leaf_intake: "bg-leaf border-l-navy border-l-4 border-dashed",
}

export function NodeCard({ node, className }: NodeCardProps) {
  const isDeliverable = node.kind === "deliverable"

  return (
    <div
      className={cn(
        "rounded-md border border-border p-5",
        "border-l-4 border-l-navy",
        kindStyles[node.kind] || "bg-comp",
        className
      )}
    >
      <div className="mb-2.5 flex flex-wrap items-baseline gap-3">
        <span
          className={cn(
            "font-mono text-[15px] font-bold",
            isDeliverable ? "text-white" : "text-navy"
          )}
        >
          {node.name}
        </span>
        <span
          className={cn(
            "text-[11px] italic",
            isDeliverable ? "text-white/80" : "text-muted-foreground"
          )}
        >
          {node.kind_label}
        </span>
      </div>
      {/* Client label - plain English description */}
      {node.client_label && (
        <div
          className={cn(
            "my-2.5 px-2.5 py-2 rounded text-[12px] leading-relaxed border-l-[3px]",
            isDeliverable 
              ? "bg-white/15 border-l-white/70 text-white" 
              : "bg-white/60 border-l-navy text-foreground"
          )}
        >
          <span
            className={cn(
              "text-[10px] font-bold uppercase tracking-wide mr-1.5",
              isDeliverable ? "text-white/90" : "text-navy"
            )}
          >
            In plain terms:
          </span>
          {node.client_label}
        </div>
      )}
      <p
        className={cn(
          "mb-3.5 text-[13px] leading-relaxed",
          isDeliverable ? "text-white/90" : "text-foreground"
        )}
      >
        {node.summary}
      </p>
      <div className="space-y-0">
        {node.fields.map((field, i) => (
          <div
            key={i}
            className={cn(
              "flex gap-2.5 py-1.5 text-xs leading-relaxed",
              i > 0 && "border-t border-black/5"
            )}
          >
            <span
              className={cn(
                "min-w-[180px] shrink-0 font-semibold",
                isDeliverable ? "text-white" : "text-foreground"
              )}
            >
              {field.label}:
            </span>
            <span
              className={cn(
                "flex-1 break-words",
                isDeliverable ? "text-white/90" : "text-foreground"
              )}
            >
              {field.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
