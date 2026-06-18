import type { SlackMessage } from "@/lib/rallyframe-data"

interface SlackQuoteProps {
  message: SlackMessage
}

export function SlackQuote({ message }: SlackQuoteProps) {
  return (
    <div className="rounded border border-border border-l-4 border-l-navy bg-slack p-5">
      <div className="mb-2.5 text-[11px] font-bold tracking-wide text-navy">
        {message.header}
      </div>
      <div className="whitespace-pre-line text-[13px] italic leading-relaxed text-foreground">
        {message.text}
      </div>
    </div>
  )
}
