import { cn } from "@/lib/utils"

interface EndOfChainProps {
  text?: string
}

export function EndOfChain({ text }: EndOfChainProps) {
  return (
    <div
      className={cn(
        "mt-4 rounded border border-dashed border-muted-foreground/50 bg-muted/50 px-5 py-3.5 text-xs font-semibold text-muted-foreground",
        text ? "text-left leading-relaxed" : "text-center"
      )}
    >
      ■ {text || "END OF CHAIN — this is a leaf, no further pull"}
    </div>
  )
}
