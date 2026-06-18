interface FindingQuoteProps {
  label: string
  text: string
}

export function FindingQuote({ label, text }: FindingQuoteProps) {
  return (
    <div className="rounded border-l-4 border-l-navy bg-finding p-4">
      <div className="mb-1.5 text-[11px] font-bold tracking-wide text-navy">
        {label}
      </div>
      <div className="text-[13px] italic leading-relaxed text-foreground">
        &quot;{text}&quot;
      </div>
    </div>
  )
}
