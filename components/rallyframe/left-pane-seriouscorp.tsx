"use client"

import { HUMAN_ASK_TEXT_SERIOUSCORP } from "@/lib/rallyframe-data-seriouscorp"
import { cn } from "@/lib/utils"

// CTA button component
function CtaButton({ 
  target, 
  children, 
  isActive,
  onClick 
}: { 
  target: string
  children: React.ReactNode
  isActive: boolean
  onClick: (target: string) => void
}) {
  return (
    <button
      onClick={() => onClick(target)}
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-semibold rounded border transition-all duration-150",
        isActive 
          ? "bg-navy text-white border-navy" 
          : "bg-white text-navy border-navy hover:bg-navy hover:text-white"
      )}
    >
      {children}
      <span className="text-[13px]">→</span>
    </button>
  )
}

// CTA block container
function CtaBlock({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-3 mb-5 flex flex-wrap gap-2">
      {children}
    </div>
  )
}

// Key Finding Item
function KeyFindingItem({ 
  num, 
  headline, 
  expansion 
}: { 
  num: number
  headline: string
  expansion: string 
}) {
  return (
    <div className={cn(
      "flex gap-3.5 items-baseline py-3",
      num > 1 && "border-t border-border"
    )}>
      <div className="flex-shrink-0 w-7 h-7 rounded-full bg-navy text-white font-bold text-[12px] flex items-center justify-center">
        {num}
      </div>
      <div className="flex-1">
        <div className="text-[14px] font-semibold text-navy leading-snug mb-1">{headline}</div>
        <div className="text-[12.5px] text-muted-foreground leading-relaxed">{expansion}</div>
      </div>
    </div>
  )
}

// Visual Card wrapper for charts
function VisualCard({
  target,
  label,
  title,
  caption,
  isActive,
  onClick,
  children
}: {
  target: string
  label: string
  title: string
  caption: string
  isActive: boolean
  onClick: (target: string) => void
  children: React.ReactNode
}) {
  return (
    <div
      onClick={() => onClick(target)}
      className={cn(
        "bg-white border rounded-md p-5 mb-4 cursor-pointer transition-all duration-150",
        isActive 
          ? "border-navy shadow-md" 
          : "border-border hover:border-navy hover:shadow-md hover:-translate-y-0.5"
      )}
    >
      <div className="text-[10px] font-bold uppercase tracking-wide text-navy mb-1.5">{label}</div>
      <div className="text-[15px] font-semibold text-navy mb-1 leading-snug">{title}</div>
      <div className="text-[12.5px] text-muted-foreground leading-relaxed mb-4">{caption}</div>
      <div className="bg-muted/50 border border-border rounded p-4 mb-3">
        {children}
      </div>
      <span className="text-[11px] font-semibold text-navy inline-flex items-center gap-1.5">
        See how we built this view <span className="text-[13px]">→</span>
      </span>
    </div>
  )
}

// Chart: SeriousCorp Cost Trajectory
function CostTrajectoryChartSeriousCorp() {
  return (
    <svg viewBox="0 0 600 280" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Cumulative cost trajectory chart for SeriousCorp" className="w-full">
      {/* Background grid */}
      <g>
        <line className="stroke-border" strokeDasharray="2,3" strokeOpacity="0.6" x1="60" y1="40" x2="580" y2="40"/>
        <line className="stroke-border" strokeDasharray="2,3" strokeOpacity="0.6" x1="60" y1="80" x2="580" y2="80"/>
        <line className="stroke-border" strokeDasharray="2,3" strokeOpacity="0.6" x1="60" y1="120" x2="580" y2="120"/>
        <line className="stroke-border" strokeDasharray="2,3" strokeOpacity="0.6" x1="60" y1="160" x2="580" y2="160"/>
        <line className="stroke-border" strokeDasharray="2,3" strokeOpacity="0.6" x1="60" y1="200" x2="580" y2="200"/>
      </g>
      {/* Axes */}
      <line className="stroke-muted-foreground" x1="60" y1="240" x2="580" y2="240"/>
      <line className="stroke-muted-foreground" x1="60" y1="20" x2="60" y2="240"/>
      {/* Y-axis labels */}
      <text className="fill-muted-foreground text-[10px]" x="55" y="244" textAnchor="end">$0</text>
      <text className="fill-muted-foreground text-[10px]" x="55" y="200" textAnchor="end">$0.7M</text>
      <text className="fill-muted-foreground text-[10px]" x="55" y="156" textAnchor="end">$1.4M</text>
      <text className="fill-muted-foreground text-[10px]" x="55" y="112" textAnchor="end">$2.1M</text>
      <text className="fill-muted-foreground text-[10px]" x="55" y="68" textAnchor="end">$2.8M</text>
      <text className="fill-muted-foreground text-[10px]" x="55" y="24" textAnchor="end">$3.5M</text>
      {/* X-axis labels */}
      <text className="fill-muted-foreground text-[10px]" x="60" y="256" textAnchor="middle">0</text>
      <text className="fill-muted-foreground text-[10px]" x="146.7" y="256" textAnchor="middle">6</text>
      <text className="fill-muted-foreground text-[10px]" x="233.3" y="256" textAnchor="middle">12</text>
      <text className="fill-muted-foreground text-[10px]" x="320" y="256" textAnchor="middle">18</text>
      <text className="fill-muted-foreground text-[10px]" x="406.7" y="256" textAnchor="middle">24</text>
      <text className="fill-muted-foreground text-[10px]" x="493.3" y="256" textAnchor="middle">30</text>
      <text className="fill-muted-foreground text-[10px]" x="580" y="256" textAnchor="middle">36</text>
      {/* Axis titles */}
      <text className="fill-foreground text-[10px] font-semibold" x="320" y="274" textAnchor="middle">Months from start</text>
      <text className="fill-foreground text-[10px] font-semibold" x="20" y="130" textAnchor="middle" transform="rotate(-90 20 130)">Cumulative cost</text>

      {/* Anita's $1.8-2.4M envelope */}
      <rect x="60" y="89.1" width="520" height="37.7" fill="#888" opacity="0.07"/>
      <line className="stroke-muted-foreground" strokeDasharray="4,3" x1="60" y1="126.9" x2="580" y2="126.9"/>
      <line className="stroke-muted-foreground" strokeDasharray="4,3" x1="60" y1="89.1" x2="580" y2="89.1"/>
      <text className="fill-muted-foreground text-[9px]" x="575" y="85.1" textAnchor="end">Stated envelope $1.8M–$2.4M</text>

      {/* Cursor band (orange) */}
      <path fill="#C44A2E" opacity="0.12" d="M 60.0,240.0 L 146.7,208.0 L 233.3,175.2 L 320.0,146.8 L 406.7,111.5 L 493.3,86.8 L 580.0,63.6 L 580.0,121.5 L 493.3,136.7 L 406.7,153.1 L 320.0,176.7 L 233.3,195.8 L 146.7,218.1 L 60.0,240.0 Z"/>
      {/* Copilot band (navy) */}
      <path fill="#1F3A5F" opacity="0.12" d="M 60.0,240.0 L 146.7,211.8 L 233.3,182.1 L 320.0,151.6 L 406.7,120.3 L 493.3,94.6 L 580.0,69.5 L 580.0,108.8 L 493.3,127.7 L 406.7,147.2 L 320.0,171.2 L 233.3,194.8 L 146.7,217.9 L 60.0,240.0 Z"/>

      {/* Cursor central curve */}
      <path stroke="#C44A2E" strokeWidth="2" fill="none" d="M 60.0,240.0 L 146.7,213.6 L 233.3,186.6 L 320.0,163.3 L 406.7,134.4 L 493.3,114.3 L 580.0,95.4"/>
      {/* Copilot central curve */}
      <path stroke="#1F3A5F" strokeWidth="2" fill="none" d="M 60.0,240.0 L 146.7,214.9 L 233.3,188.5 L 320.0,161.4 L 406.7,133.8 L 493.3,111.1 L 580.0,89.1"/>

      {/* End markers */}
      <circle cx="580.0" cy="89.1" r="3" fill="#1F3A5F"/>
      <circle cx="580.0" cy="95.4" r="3" fill="#C44A2E"/>
      <text className="fill-navy text-[9px] font-semibold" x="575" y="83.1" textAnchor="end">PATH_COPILOT: $2.1M–$2.7M</text>
      <text className="text-[9px] font-semibold" fill="#C44A2E" x="575" y="109.4" textAnchor="end">PATH_CURSOR: $1.9M–$2.8M</text>

      {/* Legend */}
      <g transform="translate(72, 18)">
        <rect width="10" height="10" fill="#C44A2E" opacity="0.85"/>
        <text className="fill-foreground text-[10px]" x="16" y="9">Cursor path</text>
        <rect x="100" width="10" height="10" fill="#1F3A5F" opacity="0.85"/>
        <text className="fill-foreground text-[10px]" x="116" y="9">Copilot path</text>
        <rect x="220" width="14" height="3" fill="#888"/>
        <text className="fill-foreground text-[10px]" x="240" y="6">Stated envelope</text>
        <rect x="345" width="10" height="6" fill="#888" opacity="0.25"/>
        <text className="fill-foreground text-[10px]" x="361" y="6">Confidence band</text>
      </g>
    </svg>
  )
}

// Chart: SeriousCorp Capability Survival
function CapabilitySurvivalChartSeriousCorp() {
  return (
    <svg viewBox="0 0 600 280" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Capability survival curve chart" className="w-full">
      {/* Background grid */}
      <g>
        <line className="stroke-border" strokeDasharray="2,3" strokeOpacity="0.6" x1="60" y1="20" x2="580" y2="20"/>
        <line className="stroke-border" strokeDasharray="2,3" strokeOpacity="0.6" x1="60" y1="64" x2="580" y2="64"/>
        <line className="stroke-border" strokeDasharray="2,3" strokeOpacity="0.6" x1="60" y1="108" x2="580" y2="108"/>
        <line className="stroke-border" strokeDasharray="2,3" strokeOpacity="0.6" x1="60" y1="152" x2="580" y2="152"/>
        <line className="stroke-border" strokeDasharray="2,3" strokeOpacity="0.6" x1="60" y1="196" x2="580" y2="196"/>
      </g>
      {/* Axes */}
      <line className="stroke-muted-foreground" x1="60" y1="240" x2="580" y2="240"/>
      <line className="stroke-muted-foreground" x1="60" y1="20" x2="60" y2="240"/>
      {/* Y-axis labels */}
      <text className="fill-muted-foreground text-[10px]" x="55" y="244" textAnchor="end">0%</text>
      <text className="fill-muted-foreground text-[10px]" x="55" y="200" textAnchor="end">20%</text>
      <text className="fill-muted-foreground text-[10px]" x="55" y="156" textAnchor="end">40%</text>
      <text className="fill-muted-foreground text-[10px]" x="55" y="112" textAnchor="end">60%</text>
      <text className="fill-muted-foreground text-[10px]" x="55" y="68" textAnchor="end">80%</text>
      <text className="fill-muted-foreground text-[10px]" x="55" y="24" textAnchor="end">100%</text>
      {/* X-axis labels */}
      <text className="fill-muted-foreground text-[10px]" x="60" y="256" textAnchor="middle">0</text>
      <text className="fill-muted-foreground text-[10px]" x="146.7" y="256" textAnchor="middle">6</text>
      <text className="fill-muted-foreground text-[10px]" x="233.3" y="256" textAnchor="middle">12</text>
      <text className="fill-muted-foreground text-[10px]" x="320" y="256" textAnchor="middle">18</text>
      <text className="fill-muted-foreground text-[10px]" x="406.7" y="256" textAnchor="middle">24</text>
      <text className="fill-muted-foreground text-[10px]" x="493.3" y="256" textAnchor="middle">30</text>
      <text className="fill-muted-foreground text-[10px]" x="580" y="256" textAnchor="middle">36</text>
      {/* Axis titles */}
      <text className="fill-foreground text-[10px] font-semibold" x="320" y="274" textAnchor="middle">Months from deployment</text>
      <text className="fill-foreground text-[10px] font-semibold" x="20" y="130" textAnchor="middle" transform="rotate(-90 20 130)">Surviving capability</text>

      {/* 50% threshold line */}
      <line className="stroke-muted-foreground/70" strokeDasharray="3,3" x1="60" y1="130" x2="580" y2="130"/>
      <text className="fill-muted-foreground text-[9px]" x="65" y="126">50% threshold (capability half-life)</text>

      {/* Copilot curve */}
      <path stroke="#1F3A5F" strokeWidth="2" fill="none" d="M 60.0,20.0 L 74.4,21.2 L 88.9,23.5 L 103.3,26.7 L 117.8,30.5 L 132.2,34.8 L 146.7,39.6 L 161.1,44.8 L 175.6,50.3 L 190.0,56.0 L 204.4,61.9 L 218.9,68.0 L 233.3,74.2 L 247.8,80.5 L 262.2,86.9 L 276.7,93.2 L 291.1,99.5 L 305.6,105.8 L 320.0,112.0 L 334.4,118.1 L 348.9,124.1 L 363.3,130.0 L 377.8,135.7 L 392.2,141.3 L 406.7,146.7 L 421.1,152.0 L 435.6,157.1 L 450.0,161.9 L 464.4,166.6 L 478.9,171.2 L 493.3,175.5 L 507.8,179.6 L 522.2,183.5 L 536.7,187.3 L 551.1,190.8 L 565.6,194.2 L 580.0,197.4"/>
      {/* t_half marker for Copilot at 21mo */}
      <line className="stroke-navy/50" strokeDasharray="3,3" x1="363.3" y1="130" x2="363.3" y2="240"/>
      <circle cx="363.3" cy="130" r="3" fill="#1F3A5F"/>
      <text className="fill-navy text-[9px] font-semibold" x="367.3" y="125">t-half: 18–24mo</text>

      {/* Cursor curve */}
      <path stroke="#C44A2E" strokeWidth="2" fill="none" d="M 60.0,20.0 L 74.4,26.6 L 88.9,36.0 L 103.3,46.4 L 117.8,57.4 L 132.2,68.4 L 146.7,79.5 L 161.1,90.3 L 175.6,100.9 L 190.0,111.0 L 204.4,120.7 L 218.9,130.0 L 233.3,138.8 L 247.8,147.0 L 262.2,154.8 L 276.7,162.0 L 291.1,168.8 L 305.6,175.1 L 320.0,180.9 L 334.4,186.3 L 348.9,191.3 L 363.3,195.9 L 377.8,200.1 L 392.2,203.9 L 406.7,207.5 L 421.1,210.7 L 435.6,213.6 L 450.0,216.3 L 464.4,218.7 L 478.9,220.9 L 493.3,222.9 L 507.8,224.7 L 522.2,226.3 L 536.7,227.8 L 551.1,229.1 L 565.6,230.3 L 580.0,231.4"/>
      {/* t_half marker for Cursor at 11mo */}
      <line stroke="#C44A2E" strokeDasharray="3,3" opacity="0.5" x1="218.9" y1="130" x2="218.9" y2="240"/>
      <circle cx="218.9" cy="130" r="3" fill="#C44A2E"/>
      <text className="text-[9px] font-semibold" fill="#C44A2E" x="222.9" y="125">t-half: 9–12mo</text>

      {/* End markers */}
      <circle cx="580.0" cy="231.4" r="3" fill="#C44A2E"/>
      <circle cx="580.0" cy="197.4" r="3" fill="#1F3A5F"/>
      <text className="text-[9px] font-semibold" fill="#C44A2E" x="575" y="245" textAnchor="end">Cursor: ~4–8% at 36mo</text>
      <text className="fill-navy text-[9px] font-semibold" x="575" y="193.4" textAnchor="end">Copilot: ~10–14% at 36mo</text>

      {/* Legend */}
      <g transform="translate(72, 18)">
        <line x1="0" y1="5" x2="14" y2="5" stroke="#C44A2E" strokeWidth="2"/>
        <text className="fill-foreground text-[10px]" x="20" y="9">Cursor path</text>
        <line x1="100" y1="5" x2="114" y2="5" stroke="#1F3A5F" strokeWidth="2"/>
        <text className="fill-foreground text-[10px]" x="120" y="9">Copilot path</text>
      </g>
    </svg>
  )
}

// Chart: SeriousCorp Failure Modes
function FailureModesChartSeriousCorp() {
  return (
    <svg viewBox="0 0 600 320" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Failure mode probability bar chart" className="w-full">
      {/* Header axis */}
      <line className="stroke-muted-foreground" x1="220" y1="40" x2="580" y2="40"/>
      <text className="fill-muted-foreground text-[10px]" x="220" y="32" textAnchor="middle">0%</text>
      <text className="fill-muted-foreground text-[10px]" x="310" y="32" textAnchor="middle">25%</text>
      <text className="fill-muted-foreground text-[10px]" x="400" y="32" textAnchor="middle">50%</text>
      <text className="fill-muted-foreground text-[10px]" x="490" y="32" textAnchor="middle">75%</text>
      <text className="fill-muted-foreground text-[10px]" x="580" y="32" textAnchor="middle">100%</text>
      <text className="fill-foreground text-[10px] font-semibold" x="400" y="18" textAnchor="middle">Probability of failure mode at 36 months</text>

      {/* Grid lines */}
      <line className="stroke-border" strokeDasharray="2,3" x1="310" y1="40" x2="310" y2="290"/>
      <line className="stroke-border" strokeDasharray="2,3" x1="400" y1="40" x2="400" y2="290"/>
      <line className="stroke-border" strokeDasharray="2,3" x1="490" y1="40" x2="490" y2="290"/>

      {/* FM1: capability lag */}
      <text className="fill-foreground text-[10px] font-semibold" x="215" y="62" textAnchor="end">FM1 Capability lag</text>
      <text className="fill-muted-foreground text-[10px]" x="215" y="74" textAnchor="end">(does the field move past it?)</text>
      {/* Copilot 35-50% */}
      <rect fill="#888" opacity="0.4" x="346.0" y="56" width="54.0" height="8"/>
      <rect fill="#1F3A5F" opacity="0.85" x="346.0" y="56" width="25.2" height="8"/>
      <text className="fill-navy text-[10px] font-bold" x="405.0" y="62">35–50%</text>
      {/* Cursor 15-25% */}
      <rect fill="#888" opacity="0.4" x="274.0" y="68" width="36.0" height="8"/>
      <rect fill="#C44A2E" opacity="0.85" x="274.0" y="68" width="18.0" height="8"/>
      <text className="text-[10px]" fill="#C44A2E" x="315.0" y="74">15–25%</text>

      {/* FM2: vendor stability */}
      <text className="fill-foreground text-[10px] font-semibold" x="215" y="102" textAnchor="end">FM2 Vendor stability</text>
      <text className="fill-muted-foreground text-[10px]" x="215" y="114" textAnchor="end">(does the vendor stay healthy?)</text>
      {/* Copilot 5-10% */}
      <rect fill="#888" opacity="0.4" x="238.0" y="96" width="18.0" height="8"/>
      <rect fill="#1F3A5F" opacity="0.85" x="238.0" y="96" width="7.2" height="8"/>
      <text className="fill-navy text-[10px]" x="261.0" y="102">5–10%</text>
      {/* Cursor 25-40% */}
      <rect fill="#888" opacity="0.4" x="310.0" y="108" width="54.0" height="8"/>
      <rect fill="#C44A2E" opacity="0.85" x="310.0" y="108" width="25.2" height="8"/>
      <text className="text-[10px] font-bold" fill="#C44A2E" x="369.0" y="114">25–40%</text>

      {/* FM3: regulatory exposure */}
      <text className="fill-foreground text-[10px] font-semibold" x="215" y="142" textAnchor="end">FM3 Regulatory exposure</text>
      <text className="fill-muted-foreground text-[10px]" x="215" y="154" textAnchor="end">(PHI / HITRUST / AI policy)</text>
      {/* Copilot 10-20% */}
      <rect fill="#888" opacity="0.4" x="256.0" y="136" width="36.0" height="8"/>
      <rect fill="#1F3A5F" opacity="0.85" x="256.0" y="136" width="18.0" height="8"/>
      <text className="fill-navy text-[10px]" x="297.0" y="142">10–20%</text>
      {/* Cursor 20-35% */}
      <rect fill="#888" opacity="0.4" x="292.0" y="148" width="54.0" height="8"/>
      <rect fill="#C44A2E" opacity="0.85" x="292.0" y="148" width="25.2" height="8"/>
      <text className="text-[10px]" fill="#C44A2E" x="351.0" y="154">20–35%</text>

      {/* FM4: team adoption */}
      <text className="fill-foreground text-[10px] font-semibold" x="215" y="182" textAnchor="end">FM4 Team adoption</text>
      <text className="fill-muted-foreground text-[10px]" x="215" y="194" textAnchor="end">(does the org actually adopt it?)</text>
      {/* Copilot 15-25% */}
      <rect fill="#888" opacity="0.4" x="274.0" y="176" width="36.0" height="8"/>
      <rect fill="#1F3A5F" opacity="0.85" x="274.0" y="176" width="18.0" height="8"/>
      <text className="fill-navy text-[10px]" x="315.0" y="182">15–25%</text>
      {/* Cursor 20-35% */}
      <rect fill="#888" opacity="0.4" x="292.0" y="188" width="54.0" height="8"/>
      <rect fill="#C44A2E" opacity="0.85" x="292.0" y="188" width="25.2" height="8"/>
      <text className="text-[10px]" fill="#C44A2E" x="351.0" y="194">20–35%</text>

      {/* FM5: IDE-fit failure */}
      <text className="fill-foreground text-[10px] font-semibold" x="215" y="222" textAnchor="end">FM5 IDE-fit failure</text>
      <text className="fill-muted-foreground text-[10px]" x="215" y="234" textAnchor="end">(JetBrains-Java pop, 25% of org)</text>
      {/* Copilot 5-10% */}
      <rect fill="#888" opacity="0.4" x="238.0" y="216" width="18.0" height="8"/>
      <rect fill="#1F3A5F" opacity="0.85" x="238.0" y="216" width="7.2" height="8"/>
      <text className="fill-navy text-[10px]" x="261.0" y="222">5–10%</text>
      {/* Cursor 35-50% (highest for Cursor) */}
      <rect fill="#888" opacity="0.4" x="346.0" y="228" width="54.0" height="8"/>
      <rect fill="#C44A2E" opacity="0.85" x="346.0" y="228" width="25.2" height="8"/>
      <text className="text-[10px] font-bold" fill="#C44A2E" x="405.0" y="234">35–50%</text>

      {/* Legend */}
      <g transform="translate(220, 270)">
        <rect width="14" height="8" fill="#C44A2E" opacity="0.85"/>
        <text className="fill-foreground text-[10px]" x="20" y="8">Cursor path</text>
        <rect x="100" width="14" height="8" fill="#1F3A5F" opacity="0.85"/>
        <text className="fill-foreground text-[10px]" x="120" y="8">Copilot path</text>
        <rect x="220" width="14" height="8" fill="#888" opacity="0.4"/>
        <text className="fill-foreground text-[10px]" x="240" y="8">Confidence band</text>
      </g>

      {/* Combined probability */}
      <text className="fill-navy text-[10px] font-bold" x="220" y="302">Combined → probability of standardization holding at 36 months:</text>
      <text className="fill-navy text-[10px] font-semibold" x="220" y="316">Copilot path: 28–42%</text>
      <text className="text-[10px] font-semibold" fill="#C44A2E" x="380" y="316">Cursor path: 12–22%</text>
    </svg>
  )
}

// Asymmetry Finding Card
function AsymmetryFindingCard() {
  return (
    <div className="bg-gradient-to-b from-muted/50 to-background border-2 border-navy rounded-md p-5">
      <span className="inline-block px-2 py-0.5 bg-navy text-white rounded text-[9px] font-bold uppercase tracking-wide mb-3">
        Asymmetry finding
      </span>
      <div className="text-[14px] font-semibold text-navy mb-2 leading-snug">
        The right answer for your VS-Code-TypeScript engineers is not the same as the right answer for your JetBrains-Java engineers.
      </div>
      <div className="text-[12px] text-foreground leading-relaxed mb-3">
        Cursor&apos;s agent capability is empirically strongest on greenfield TypeScript and Python work and materially weaker on Java refactor and large-monolith navigation. 47 of your 62 senior engineers are in IntelliJ on the Java decomposition — the company&apos;s hardest engineering work. Standardizing on either path forces a productivity gap on roughly half of senior engineering time.
      </div>
      <div className="text-[11px] font-semibold text-navy bg-navy/5 rounded px-3 py-2 leading-relaxed">
        <strong>What we surface, for you to weigh:</strong><br/>
        The honest right answer is Copilot org-wide plus a defined Cursor allowance for senior TypeScript/Python product engineering teams. This violates your stated &ldquo;one contract&rdquo; constraint. We don&apos;t recommend you violate it. We surface what holding it costs you, and leave the call to you.
      </div>
    </div>
  )
}

// SeriousCorp Left Pane
export function LeftPaneSeriousCorp({ 
  activeTarget, 
  onCtaClick 
}: { 
  activeTarget: string | null
  onCtaClick: (target: string) => void 
}) {
  return (
    <div className="pane-left overflow-y-auto lg:max-h-[100dvh] bg-white border-r border-border p-8 lg:p-10 min-w-0">
      {/* Header */}
      <header className="border-b border-border pb-4 mb-6">
        <div className="text-[11px] font-bold tracking-widest text-navy mb-1">RALLYFRAME</div>
        <h1 className="text-[24px] font-semibold text-navy mb-1.5 leading-tight">
          SeriousCorp coding-agent platform standardization — assessment
        </h1>
        <div className="text-[13px] text-muted-foreground">
          Decision frame as stated: VENDOR-vs-VENDOR (GitHub Copilot Enterprise vs Cursor for Business). 36-month horizon. Audience: Anita Reyes, CIO; Devi Krishnan, CISO; engineering VPs.
        </div>
        <div className="mt-2.5 text-[11px] text-muted-foreground/70">
          Engagement: ENG-SERIOUSCORP-20260427-001 · Assessment date: April 27, 2026
        </div>
      </header>

      {/* Deliverable prose */}
      <div className="deliverable">
        {/* The originating request */}
        <div className="mb-4">
          <div className="text-[11px] font-bold uppercase tracking-wide text-navy mb-2">
            The originating request
          </div>
          <div className="rounded border border-border bg-slack-fill p-4 border-l-4 border-l-navy">
            <div className="text-[11px] font-bold tracking-wide text-navy mb-2">
              ANITA REYES  •  CIO, SERIOUSCORP  •  THURSDAY 9:47 AM  •  #rallyframe
            </div>
            <div className="whitespace-pre-line text-[12.5px] italic leading-relaxed text-foreground">
              {HUMAN_ASK_TEXT_SERIOUSCORP}
            </div>
          </div>
          <CtaBlock>
            <CtaButton target="intake_message" isActive={activeTarget === "intake_message"} onClick={onCtaClick}>
              See the original message as we received it
            </CtaButton>
            <CtaButton target="confirmed_scope" isActive={activeTarget === "confirmed_scope"} onClick={onCtaClick}>
              See how we framed the work from this message
            </CtaButton>
          </CtaBlock>
        </div>

        {/* Statement of Work block */}
        <div className="mb-7 p-5 bg-muted/50 border border-border border-l-4 border-l-navy rounded">
          <div className="text-[10px] font-bold uppercase tracking-widest text-navy mb-2">
            What Rallyframe is doing in response
          </div>
          <p className="text-[13px] leading-relaxed text-foreground mb-2">
            You asked us for the real cost on each path, where each one breaks for a team like yours, the 36-month picture, and a third option only if it&rsquo;s actionable. Here is what we did with that.
          </p>
          <p className="text-[13px] leading-relaxed text-foreground mb-2">
            We took your situation — your 340 engineers, your IDE distribution, the Java monolith decomposition consuming half your senior engineering time, your PHI handling and HITRUST work in flight, your $1.8–2.4M envelope — and ran it against what we know about the two paths you named. We pulled in current market data on each vendor (GitHub Copilot Enterprise and Cursor / Anysphere): pricing trajectory, IDE coverage, agent-capability surface, vendor stability, breaking-change cadence. We pulled in coding-agent category-level signals (paradigm volatility, research-frontier proximity). We pulled in industry base rates for enterprise developer-tool standardization initiatives so your situation could be measured against what has actually happened to companies like yours.
          </p>
          <p className="text-[13px] leading-relaxed text-foreground">
            What follows is the result. The Key Findings below are the five things we think matter most for your specific situation, and one of them is the load-bearing one. The body that follows explains each one in plain terms. Anywhere you see <strong>&quot;See how we got there&quot;</strong>, you can click and walk through the exact data and the exact math we used.
          </p>
        </div>

        {/* Key Findings Panel */}
        <div className="mb-7 p-6 bg-white border-2 border-navy rounded-md">
          <div className="text-[11px] font-bold uppercase tracking-widest text-navy mb-4">
            Key findings for SeriousCorp
          </div>
          <KeyFindingItem
            num={1}
            headline="Both paths land at the upper end of your stated $1.8–2.4M envelope; the Cursor path&apos;s variance is materially wider."
            expansion="Copilot path projects $2.1M–$2.7M cumulative over 36 months. Cursor path projects $1.9M–$2.8M, with the upper band exiting your envelope around month 30. The headline isn&apos;t which one is cheaper; it&apos;s that Cursor&apos;s pricing cycle is structurally less predictable."
          />
          <KeyFindingItem
            num={2}
            headline="Capability half-life on the Cursor path is roughly half what it is on the Copilot path."
            expansion="Copilot path projects 18–24 month half-life (predictable Microsoft/GitHub roadmap, slower agent shipping). Cursor path projects 9–12 month half-life (faster shipping, but on a paradigm whose stable form has not emerged). The trade you named — durability against capability — is real and quantified."
          />
          <KeyFindingItem
            num={3}
            headline="The two paths fail in categorically different ways, and one of those failures is specific to your shop."
            expansion="Copilot&apos;s largest exposure is capability lag: the field moving past the GitHub roadmap. Cursor&apos;s largest exposure is IDE-fit failure for your 25% JetBrains-Java population — a SeriousCorp-specific risk, not a Cursor-general one."
          />
          <KeyFindingItem
            num={4}
            headline="Lock-in is not symmetric: Copilot deepens what you&apos;ve already chosen; Cursor creates net-new dependency on a Series C single-product company."
            expansion="You are already a GitHub Enterprise shop. Copilot&apos;s marginal lock-in is small. Cursor&apos;s lock-in is net-new and grows convexly with adoption depth, with no IDE-portability standard to fall back on if you exit. Your reversibility window on the Cursor path closes earlier than on the Copilot path."
          />
          <KeyFindingItem
            num={5}
            headline="The right answer for your VS-Code-TypeScript engineers is not the same as the right answer for your JetBrains-Java engineers — and your &quot;one contract&quot; constraint has a measurable cost you haven&apos;t seen yet."
            expansion="Cursor&apos;s agent value is concentrated in greenfield TypeScript and Python work; Cursor coverage on Java refactor in IntelliJ is materially weaker. 47 of your 62 senior engineers are running the Java monolith decomposition in IntelliJ. Standardizing on Cursor forces an IDE migration on that team or excludes them from the standardization. Standardizing on Copilot accepts the productivity gap on the senior TS/Python engineers who told you Cursor is different in kind. The honest right answer is Copilot org-wide plus a defined Cursor allowance for those senior teams — which violates your stated &quot;one contract&quot; constraint. We don&apos;t recommend you violate it. We surface what holding it costs you."
          />
        </div>

        {/* Visual Inspections Panel */}
        <div className="mb-7">
          <div className="text-[11px] font-bold uppercase tracking-widest text-navy mb-2">
            Inspect the math behind the findings
          </div>
          <p className="text-[13px] text-muted-foreground leading-relaxed mb-5">
            The Key Findings above rest on three core projections and one asymmetry analysis. Each visual below shows what the projection produced for your specific situation. Click any visual to walk through the inputs, the math, and the sources behind it.
          </p>
          
          {/* Visual Card 1: Cost trajectory */}
          <VisualCard
            target="ownership_burden_projection"
            label="Cost trajectory over 36 months"
            title="How cumulative cost projects on each path"
            caption="Both paths trend toward the upper end of your stated $1.8M–$2.4M envelope by month 36; the Cursor path&apos;s confidence band is materially wider because the vendor&apos;s pricing cycle is less predictable. Bands widen with horizon distance because uncertainty grows."
            isActive={activeTarget === "ownership_burden_projection"}
            onClick={onCtaClick}
          >
            <CostTrajectoryChartSeriousCorp />
          </VisualCard>

          {/* Visual Card 2: Capability survival */}
          <VisualCard
            target="capability_halflife_projection"
            label="Capability survival over time"
            title="How long what gets adopted keeps working"
            caption="A survival curve shows the probability that the capability your team adopts remains current as time passes. Half-life is when half remains current. The Copilot path&apos;s half-life is roughly eighteen to twenty-four months; the Cursor path runs nine to twelve."
            isActive={activeTarget === "capability_halflife_projection"}
            onClick={onCtaClick}
          >
            <CapabilitySurvivalChartSeriousCorp />
          </VisualCard>

          {/* Visual Card 3: Failure modes */}
          <VisualCard
            target="product_risk_projection"
            label="Failure modes by path"
            title="Where each path is most likely to break"
            caption="Five canonical failure modes, each scored as a probability range over the 36-month horizon. Copilot&apos;s largest exposure is capability lag (the field moving past the GitHub roadmap). Cursor&apos;s largest exposure is IDE-fit failure for your JetBrains-Java team — a SeriousCorp-specific risk, not a Cursor-general one."
            isActive={activeTarget === "product_risk_projection"}
            onClick={onCtaClick}
          >
            <FailureModesChartSeriousCorp />
          </VisualCard>

          {/* Visual Card 4: Asymmetry finding */}
          <VisualCard
            target="finding_F5_asymmetry"
            label="Asymmetry finding"
            title="The cost of holding the &quot;one contract&quot; constraint"
            caption="This is the load-bearing finding of the assessment. The cross-signal pattern surfaces an asymmetry in agent value across your engineering org that the eval committee can&apos;t see from the inside."
            isActive={activeTarget === "finding_F5_asymmetry"}
            onClick={onCtaClick}
          >
            <AsymmetryFindingCard />
          </VisualCard>
        </div>

        {/* On cost */}
        <h2 className="text-[16px] font-semibold text-navy mt-7 mb-2.5">On cost</h2>
        <p className="text-[14px] text-foreground leading-relaxed mb-3">
          The 36-month cumulative cost projection lands at $2.1M–$2.7M for the Copilot path and $1.9M–$2.8M for the Cursor path. Both central estimates sit inside your stated $1.8–$2.4M envelope; the Cursor path&apos;s upper band exits the envelope at roughly month 30. The license component is the smallest source of variance — both vendors publish per-seat pricing, and the EDP-bundle dynamic on the Copilot side is well-understood. The variance comes from the components you don&apos;t see on a vendor pricing page: change-management surface, governance overlay, vendor-management overhead, and on the Cursor path the IDE-migration cost we discuss below. Cursor&apos;s pricing-cycle volatility — three pricing changes in the trailing 18 months — widens its confidence band beyond Copilot&apos;s.
        </p>
        <p className="text-[14px] text-foreground leading-relaxed mb-3">
          For comparison: the industry base rate for enterprise developer-tool standardization initiatives is a 1.4x median actual-vs-stated cost overrun at 36 months. Your envelope is more carefully drawn than most; the variance you should plan for is on the Cursor path, not the Copilot path.
        </p>
        <CtaBlock>
          <CtaButton target="finding_F1_cost" isActive={activeTarget === "finding_F1_cost"} onClick={onCtaClick}>
            See how we projected the 36-month cost range
          </CtaButton>
          <CtaButton target="financial_position_signals" isActive={activeTarget === "financial_position_signals"} onClick={onCtaClick}>
            See the financial inputs we used
          </CtaButton>
          <CtaButton target="developer_tool_standardization_base_rates" isActive={activeTarget === "developer_tool_standardization_base_rates"} onClick={onCtaClick}>
            See the comparison data we drew from
          </CtaButton>
        </CtaBlock>

        {/* Where the difference actually shows up */}
        <h2 className="text-[16px] font-semibold text-navy mt-7 mb-2.5">Where the difference actually shows up</h2>
        <p className="text-[14px] text-foreground leading-relaxed mb-3">
          You named your IDE distribution clearly: 70% VS Code, 25% JetBrains, 5% other. The 25% JetBrains population is the load-bearing fact in this assessment. Your engineering operations team confirmed what we suspected from your message: of the 62 senior engineers in your org, 47 are running IntelliJ on the Java monolith. That is the team doing the company&apos;s hardest engineering work, the work where capability uplift would produce the most leverage if it landed, and the team most expensive to migrate to a different IDE.
        </p>
        <p className="text-[14px] text-foreground leading-relaxed mb-3">
          Cursor is a fork of VS Code. The product is the IDE. There is no JetBrains version. Standardizing on Cursor forces one of three things: migrate that team to VS Code (90 days of 12–18% productivity hit at the documented industry rate, with attrition risk on engineers who don&apos;t want to switch), leave them on Copilot anyway (which defeats the standardization goal you described), or accept that they don&apos;t get agent capability access (which is the same outcome you have today). Standardizing on Copilot keeps the JetBrains team productive and accepts that the senior TypeScript and Python product engineers operate without Cursor&apos;s agent surface — the population you said keeps telling you Cursor&apos;s agent is different in kind from completion-style assistance.
        </p>
        <CtaBlock>
          <CtaButton target="ide_distribution_signals" isActive={activeTarget === "ide_distribution_signals"} onClick={onCtaClick}>
            See your IDE distribution as we read it
          </CtaButton>
          <CtaButton target="architecture_state_signals" isActive={activeTarget === "architecture_state_signals"} onClick={onCtaClick}>
            See the codebase and platform state we read
          </CtaButton>
          <CtaButton target="finding_F5_asymmetry" isActive={activeTarget === "finding_F5_asymmetry"} onClick={onCtaClick}>
            See how we surfaced the asymmetry
          </CtaButton>
        </CtaBlock>

        {/* On regulatory exposure */}
        <h2 className="text-[16px] font-semibold text-navy mt-7 mb-2.5">On regulatory exposure</h2>
        <p className="text-[14px] text-foreground leading-relaxed mb-3">
          Devi&apos;s presence on your message tells us you already see this. PHI is core to your product, not incidental. HITRUST is in flight with a Q4 2026 target, and the AI-coding-tool / PHI intersection is in audit scope. You don&apos;t have a ratified AI policy yet — it&apos;s in draft — and that gap doesn&apos;t close by picking one path over the other. Both vendors offer a HIPAA BAA at the enterprise tier, and both publish data-handling controls that can be tightened to your standards. The differentiating risk is the <em>posture</em> work HITRUST will want to see: documented audit trail for AI-assisted code on PHI-touching repos, an organization-wide policy on whether prompt content can include PHI, model-exclusion controls on regulated repos. Copilot Enterprise has more mature published controls in each of these dimensions today; Cursor has the controls you need but less institutional history with them in regulated-industry deployments.
        </p>
        <p className="text-[14px] text-foreground leading-relaxed mb-3">
          None of this is a path-killer for either vendor. It is work either path forces you to complete on a faster timeline than you have today.
        </p>
        <CtaBlock>
          <CtaButton target="governance_signals" isActive={activeTarget === "governance_signals"} onClick={onCtaClick}>
            See the governance posture we read
          </CtaButton>
          <CtaButton target="data_estate_phi_signals" isActive={activeTarget === "data_estate_phi_signals"} onClick={onCtaClick}>
            See the PHI-handling posture we read
          </CtaButton>
          <CtaButton target="finding_F3_product_risk" isActive={activeTarget === "finding_F3_product_risk"} onClick={onCtaClick}>
            See how we modeled the failure modes
          </CtaButton>
        </CtaBlock>

        {/* On lock-in and reversibility */}
        <h2 className="text-[16px] font-semibold text-navy mt-7 mb-2.5">On lock-in and reversibility</h2>
        <p className="text-[14px] text-foreground leading-relaxed mb-3">
          Your read in your message was correct: Copilot is the safe answer on lock-in. The reason the read is correct is that you already chose your lock-in years ago when you went deep on GitHub Enterprise. Adding Copilot Enterprise on top of GitHub Enterprise deepens a position you have already committed to and that has portability properties — the GitHub-as-platform layer (Actions, Advanced Security, the API surface) is exportable in standard ways, and the Copilot capabilities sit atop infrastructure you already accept the constraints of.
        </p>
        <p className="text-[14px] text-foreground leading-relaxed mb-3">
          Cursor&apos;s lock-in is a different shape. Cursor is a fork of VS Code that is also the agent system: the .cursorrules conventions, the agent workflows, the Composer tooling, and the chat-history infrastructure don&apos;t port to other tools because no portability standard exists in the category yet. Anysphere is a Series C single-product company; their financial trajectory is not public. Your aggregate switching cost on the Cursor path at month 24 projects to roughly $680K, against roughly $220K on the Copilot path. The reversibility window — the point past which switching off the chosen path becomes prohibitively expensive — closes around month 18–22 on Cursor and beyond month 30 on Copilot. This isn&apos;t an argument against Cursor. It is an honest read on what the two commitments are.
        </p>
        <CtaBlock>
          <CtaButton target="github_copilot_enterprise_record" isActive={activeTarget === "github_copilot_enterprise_record"} onClick={onCtaClick}>
            See the Copilot Enterprise vendor record
          </CtaButton>
          <CtaButton target="cursor_anysphere_record" isActive={activeTarget === "cursor_anysphere_record"} onClick={onCtaClick}>
            See the Cursor / Anysphere vendor record
          </CtaButton>
          <CtaButton target="finding_F4_lockin" isActive={activeTarget === "finding_F4_lockin"} onClick={onCtaClick}>
            See how we read the lock-in trajectories
          </CtaButton>
        </CtaBlock>

        {/* What we'd want you to clarify */}
        <h2 className="text-[16px] font-semibold text-navy mt-7 mb-2.5">What we&apos;d want you to clarify</h2>
        <p className="text-[14px] text-foreground leading-relaxed mb-3">
          Four open questions surfaced when we framed the work. None of them flip the recommendation. Two of them materially affect the cost trajectory&apos;s confidence bands. The current per-engineer Copilot vs Cursor seat distribution we have is from your engineering operations team and is high-confidence; the current Cursor contract terms for the team using it (whether team-purchased or individual) is lower-confidence. The current AI-coding-tool governance policy state — what your engineering ops team has actually written down vs what is operating informally — would help us tighten the team-adoption failure mode. And the HITRUST audit timeline and any AI-assistance-specific scope items would let us narrow the regulatory exposure band.
        </p>
        <CtaBlock>
          <CtaButton target="confirmed_scope" isActive={activeTarget === "confirmed_scope"} onClick={onCtaClick}>
            See the scope we framed and the open questions we surfaced
          </CtaButton>
        </CtaBlock>

        {/* A note on this assessment */}
        <h2 className="text-[16px] font-semibold text-navy mt-7 mb-2.5">A note on this assessment</h2>
        <p className="text-[14px] text-foreground leading-relaxed mb-3">
          This is a first-cut read. We do not recommend a path. We surface the structure of the decision — the costs, the durability, the failure modes, the lock-in shapes, and the asymmetry that exists across your engineering org — and we leave the choice to you and your team. About 30 percent of what we present is grounded in deterministic computation today; the other 70 percent is bounded model estimation operating under explicit constraints, and we are honest about which is which on every claim. As your engagement with us deepens, that ratio shifts toward the deterministic side.
        </p>
        <p className="text-[13px] text-muted-foreground mt-4">
          Every claim above can be inspected. Click any of the buttons in this document to see the full chain of data and computation behind it — back to the inputs from your own systems, the curated external signals, and the originating message you sent us.
        </p>
      </div>
    </div>
  )
}
