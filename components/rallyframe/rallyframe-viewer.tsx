"use client"

import { useState, useCallback } from "react"
import { NODES_BRADCORP, HUMAN_ASK_TEXT_BRADCORP, type Node } from "@/lib/rallyframe-data"
import { NODES_SERIOUSCORP, HUMAN_ASK_TEXT_SERIOUSCORP } from "@/lib/rallyframe-data-seriouscorp"
import { NODES_LABS, HUMAN_ASK_TEXT_LABS } from "@/lib/rallyframe-data-labs"
import { Breadcrumb } from "./breadcrumb"
import { NodeCard } from "./node-card"
import { SlackQuote } from "./slack-quote"
import { FindingQuote } from "./finding-quote"
import { DependencyRow } from "./dependency-row"
import { EndOfChain } from "./end-of-chain"
import { TabStrip, type EngagementId } from "./tab-strip"
import { LeftPaneSeriousCorp } from "./left-pane-seriouscorp"
import { LeftPaneLabs } from "./left-pane-labs"
import { cn } from "@/lib/utils"

// Keep NODES and HUMAN_ASK_TEXT for backward compatibility with BradCorp LeftPane
const NODES = NODES_BRADCORP
const HUMAN_ASK_TEXT = HUMAN_ASK_TEXT_BRADCORP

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

// Chart: Cost Trajectory
function CostTrajectoryChart() {
  return (
    <svg viewBox="0 0 600 280" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Cumulative cost trajectory chart" className="w-full">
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
      <text className="fill-muted-foreground text-[10px]" x="55" y="204" textAnchor="end">$1M</text>
      <text className="fill-muted-foreground text-[10px]" x="55" y="164" textAnchor="end">$2M</text>
      <text className="fill-muted-foreground text-[10px]" x="55" y="124" textAnchor="end">$3M</text>
      <text className="fill-muted-foreground text-[10px]" x="55" y="84" textAnchor="end">$4M</text>
      <text className="fill-muted-foreground text-[10px]" x="55" y="44" textAnchor="end">$5M</text>
      <text className="fill-muted-foreground text-[10px]" x="55" y="24" textAnchor="end">$6M+</text>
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
      
      {/* Budget reference line at $1.4M */}
      <line stroke="#888" strokeWidth="1.5" strokeDasharray="4,3" x1="60" y1="184" x2="580" y2="184"/>
      <text className="fill-muted-foreground text-[9px]" x="575" y="180" textAnchor="end">$1.4M (Bob&apos;s stated estimate)</text>
      
      {/* PATH_BUILD band and curve */}
      <path fill="#1F3A5F" fillOpacity="0.12" d="M 60,240 C 200,235 320,180 410,120 C 460,80 540,30 580,20 L 580,80 C 540,90 460,140 410,180 C 320,225 200,238 60,240 Z"/>
      <path stroke="#1F3A5F" strokeWidth="2" fill="none" d="M 60,240 C 200,236 320,200 410,150 C 480,110 540,70 580,50"/>
      
      {/* PATH_CREWAI band and curve */}
      <path fill="#C44A2E" fillOpacity="0.12" d="M 60,240 C 200,238 320,200 410,150 C 460,120 540,80 580,60 L 580,108 C 540,118 460,158 410,200 C 320,232 200,240 60,240 Z"/>
      <path stroke="#C44A2E" strokeWidth="2" fill="none" d="M 60,240 C 200,238 320,210 410,170 C 480,138 540,98 580,84"/>
      
      {/* End markers */}
      <circle cx="580" cy="50" r="3" fill="#1F3A5F"/>
      <circle cx="580" cy="84" r="3" fill="#C44A2E"/>
      <text className="text-[9px] font-semibold" fill="#1F3A5F" x="575" y="44" textAnchor="end">PATH_BUILD: $4.2M–$6.1M</text>
      <text className="text-[9px] font-semibold" fill="#C44A2E" x="575" y="100" textAnchor="end">PATH_CREWAI: $3.8M–$5.4M</text>
      
      {/* Legend */}
      <g transform="translate(72, 18)">
        <rect width="10" height="10" fill="#C44A2E" fillOpacity="0.85"/>
        <text className="fill-foreground text-[10px]" x="16" y="9">CrewAI path</text>
        <rect x="100" width="10" height="10" fill="#1F3A5F" fillOpacity="0.85"/>
        <text className="fill-foreground text-[10px]" x="116" y="9">Pure-build path</text>
        <rect x="220" width="14" height="3" fill="#888"/>
        <text className="fill-foreground text-[10px]" x="240" y="6">Stated budget</text>
        <rect x="335" width="10" height="6" fill="#888" fillOpacity="0.25"/>
        <text className="fill-foreground text-[10px]" x="351" y="6">Confidence band</text>
      </g>
    </svg>
  )
}

// Chart: Capability Survival
function CapabilitySurvivalChart() {
  return (
    <svg viewBox="0 0 600 280" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Capability survival curve chart" className="w-full">
      {/* Grid */}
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
      
      {/* 50% reference line */}
      <line stroke="#999" strokeDasharray="3,3" strokeOpacity="0.7" x1="60" y1="130" x2="580" y2="130"/>
      <text className="fill-muted-foreground text-[9px]" x="65" y="126">50% threshold (capability half-life)</text>
      
      {/* PATH_BUILD curve */}
      <path stroke="#1F3A5F" strokeWidth="2" fill="none" d="M 60,20 Q 110,30 146.7,53 Q 200,80 233.3,104 Q 270,118 305,130 Q 360,150 406.7,174 Q 480,200 580,218"/>
      {/* t_half marker for PATH_BUILD */}
      <line stroke="#1F3A5F" strokeDasharray="3,3" strokeOpacity="0.5" x1="295" y1="130" x2="295" y2="240"/>
      <circle cx="295" cy="130" r="3" fill="#1F3A5F"/>
      <text className="text-[9px] font-semibold" fill="#1F3A5F" x="299" y="125">t-half: 14–18mo</text>
      
      {/* PATH_CREWAI curve */}
      <path stroke="#C44A2E" strokeWidth="2" fill="none" d="M 60,20 Q 100,40 146.7,80 Q 175,108 204,130 Q 260,170 320,192 Q 360,205 406.7,216 Q 490,225 580,231"/>
      {/* t_half marker for PATH_CREWAI */}
      <line stroke="#C44A2E" strokeDasharray="3,3" strokeOpacity="0.5" x1="211.7" y1="130" x2="211.7" y2="240"/>
      <circle cx="211.7" cy="130" r="3" fill="#C44A2E"/>
      <text className="text-[9px] font-semibold" fill="#C44A2E" x="216" y="125">t-half: 9–12mo</text>
      
      {/* End markers */}
      <circle cx="580" cy="231" r="3" fill="#C44A2E"/>
      <circle cx="580" cy="218" r="3" fill="#1F3A5F"/>
      <text className="text-[9px] font-semibold" fill="#C44A2E" x="575" y="245" textAnchor="end">CrewAI: 6–12% at 36mo</text>
      <text className="text-[9px] font-semibold" fill="#1F3A5F" x="575" y="212" textAnchor="end">Build: 15–22% at 36mo</text>
      
      {/* Legend */}
      <g transform="translate(72, 18)">
        <line x1="0" y1="5" x2="14" y2="5" stroke="#C44A2E" strokeWidth="2"/>
        <text className="fill-foreground text-[10px]" x="20" y="9">CrewAI path</text>
        <line x1="100" y1="5" x2="114" y2="5" stroke="#1F3A5F" strokeWidth="2"/>
        <text className="fill-foreground text-[10px]" x="120" y="9">Pure-build path</text>
      </g>
    </svg>
  )
}

// Chart: Failure Modes
function FailureModesChart() {
  return (
    <svg viewBox="0 0 600 320" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Failure mode probability bar chart" className="w-full">
      {/* X-axis (top) */}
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
      
      {/* FM1: technical delivery */}
      <text className="fill-foreground text-[10px] font-semibold" x="215" y="62" textAnchor="end">FM1 Technical delivery</text>
      <text className="fill-muted-foreground text-[10px]" x="215" y="74" textAnchor="end">(can the team build it?)</text>
      <rect fill="#888" fillOpacity="0.4" x="356.8" y="56" width="28.8" height="8"/>
      <rect fill="#C44A2E" fillOpacity="0.85" x="356.8" y="56" width="14" height="8"/>
      <text className="text-[10px] font-semibold" fill="#C44A2E" x="395" y="62">38–46%</text>
      <rect fill="#888" fillOpacity="0.4" x="428.8" y="68" width="36" height="8"/>
      <rect fill="#1F3A5F" fillOpacity="0.85" x="428.8" y="68" width="18" height="8"/>
      <text className="text-[10px] font-semibold" fill="#1F3A5F" x="475" y="74">58–68%</text>
      
      {/* FM2: operational */}
      <text className="fill-foreground text-[10px] font-semibold" x="215" y="102" textAnchor="end">FM2 Operational</text>
      <text className="fill-muted-foreground text-[10px]" x="215" y="114" textAnchor="end">(can the team run it?)</text>
      <rect fill="#888" fillOpacity="0.4" x="256" y="96" width="18" height="8"/>
      <rect fill="#C44A2E" fillOpacity="0.85" x="256" y="96" width="9" height="8"/>
      <text className="text-[10px] font-semibold" fill="#C44A2E" x="284" y="102">10–15%</text>
      <rect fill="#888" fillOpacity="0.4" x="346" y="108" width="32.4" height="8"/>
      <rect fill="#1F3A5F" fillOpacity="0.85" x="346" y="108" width="16" height="8"/>
      <text className="text-[10px] font-semibold" fill="#1F3A5F" x="388" y="114">35–44%</text>
      
      {/* FM3: regulatory */}
      <text className="fill-foreground text-[10px] font-semibold" x="215" y="142" textAnchor="end">FM3 Regulatory</text>
      <text className="fill-muted-foreground text-[10px]" x="215" y="154" textAnchor="end">(does it meet compliance?)</text>
      <rect fill="#888" fillOpacity="0.4" x="299.2" y="136" width="32.4" height="8"/>
      <rect fill="#C44A2E" fillOpacity="0.85" x="299.2" y="136" width="16" height="8"/>
      <text className="text-[10px] font-semibold" fill="#C44A2E" x="341" y="142">22–31%</text>
      <rect fill="#888" fillOpacity="0.4" x="320.8" y="148" width="28.8" height="8"/>
      <rect fill="#1F3A5F" fillOpacity="0.85" x="320.8" y="148" width="14" height="8"/>
      <text className="text-[10px] font-semibold" fill="#1F3A5F" x="358" y="154">28–36%</text>
      
      {/* FM4: innovation obsolescence */}
      <text className="fill-foreground text-[10px] font-semibold" x="215" y="182" textAnchor="end">FM4 Innovation obsolescence</text>
      <text className="fill-muted-foreground text-[10px]" x="215" y="194" textAnchor="end">(does the field move past it?)</text>
      <rect fill="#888" fillOpacity="0.4" x="367.6" y="176" width="39.6" height="8"/>
      <rect fill="#C44A2E" fillOpacity="0.85" x="367.6" y="176" width="20" height="8"/>
      <text className="text-[10px] font-bold" fill="#C44A2E" x="416" y="182">41–52%</text>
      <rect fill="#888" fillOpacity="0.4" x="274" y="188" width="32.4" height="8"/>
      <rect fill="#1F3A5F" fillOpacity="0.85" x="274" y="188" width="16" height="8"/>
      <text className="text-[10px] font-semibold" fill="#1F3A5F" x="316" y="194">15–24%</text>
      
      {/* FM5: vendor ecosystem */}
      <text className="fill-foreground text-[10px] font-semibold" x="215" y="222" textAnchor="end">FM5 Vendor ecosystem</text>
      <text className="fill-muted-foreground text-[10px]" x="215" y="234" textAnchor="end">(do dependencies stay healthy?)</text>
      <rect fill="#888" fillOpacity="0.4" x="274" y="216" width="25.2" height="8"/>
      <rect fill="#C44A2E" fillOpacity="0.85" x="274" y="216" width="13" height="8"/>
      <text className="text-[10px] font-semibold" fill="#C44A2E" x="306" y="222">15–22%</text>
      <rect fill="#888" fillOpacity="0.4" x="248.8" y="228" width="21.6" height="8"/>
      <rect fill="#1F3A5F" fillOpacity="0.85" x="248.8" y="228" width="11" height="8"/>
      <text className="text-[10px] font-semibold" fill="#1F3A5F" x="277" y="234">8–14%</text>
      
      {/* Legend */}
      <g transform="translate(220, 270)">
        <rect width="14" height="8" fill="#C44A2E" fillOpacity="0.85"/>
        <text className="fill-foreground text-[10px]" x="20" y="8">CrewAI path</text>
        <rect x="100" width="14" height="8" fill="#1F3A5F" fillOpacity="0.85"/>
        <text className="fill-foreground text-[10px]" x="120" y="8">Pure-build path</text>
        <rect x="220" width="14" height="8" fill="#888" fillOpacity="0.4"/>
        <text className="fill-foreground text-[10px]" x="240" y="8">Confidence band</text>
      </g>
      
      {/* Roll-up */}
      <text className="fill-navy text-[10px] font-bold" x="220" y="302">Combined → probability of value delivery at 36 months:</text>
      <text className="text-[10px] font-semibold" fill="#C44A2E" x="220" y="316">CrewAI path: 12–18%</text>
      <text className="text-[10px] font-semibold" fill="#1F3A5F" x="380" y="316">Pure-build path: 8–14%</text>
    </svg>
  )
}

// Card: Framing Concern
function FramingConcernCard() {
  return (
    <div className="bg-gradient-to-b from-muted/50 to-white border-2 border-navy rounded-md p-5">
      <span className="inline-block px-2 py-1 bg-navy text-white rounded text-[9px] font-bold tracking-wider uppercase mb-3">
        Framing concern
      </span>
      <div className="text-[14px] font-semibold text-navy mb-2 leading-snug">
        PayStream&apos;s exit pattern reads as vendor financial trouble, not service failure.
      </div>
      <div className="text-[12px] text-foreground leading-relaxed mb-3">
        If a Tier 1 or Tier 2 established payments vendor is in scope as an alternative to either build path, the cost-and-risk picture shifts substantially. Vendor switches in this category typically take 3–6 months and don&apos;t carry the team-capability risk that either build path carries.
      </div>
      <div className="text-[11px] font-semibold text-navy bg-navy/5 rounded px-3 py-2 leading-relaxed">
        <strong>The most leveraged unresolved question for BradCorp:</strong><br/>
        Is moving to a Tier 1 or Tier 2 established payments vendor in scope, or has BradCorp&apos;s leadership foreclosed that option? Resolution of this question would change the assessment.
      </div>
    </div>
  )
}

// Left pane: prose deliverable
function LeftPane({ 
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
          BradCorp partner-payments platform replacement — assessment
        </h1>
        <div className="text-[13px] text-muted-foreground">
          Decision frame as stated: BUY (CrewAI agentic framework) vs BUILD (full custom). 36-month horizon. Audience: BradCorp IT delivery team.
        </div>
        <div className="mt-2.5 text-[11px] text-muted-foreground/70">
          Engagement: ENG-BRADCORP-20260415-001 · Assessment date: April 17, 2026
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
              BOB ELDRIDGE  •  CIO, BRADCORP  •  TUESDAY 2:22 PM  •  #rallyframe
            </div>
            <div className="whitespace-pre-line text-[12.5px] italic leading-relaxed text-foreground">
              {HUMAN_ASK_TEXT}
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
            You asked us for an honest read on whether your team can ship the partner-payments platform replacement, what the cost will actually run, and whether you are framing the decision the right way. Here is what we did with that.
          </p>
          <p className="text-[13px] leading-relaxed text-foreground mb-2">
            We took your situation — your three engineers, your $1.4M budget, your 36-month horizon, your transaction profile, your incumbent vendor&apos;s status, your regulatory exposure — and ran it against what we know about the two paths you named: building on CrewAI as your agentic framework, or building from scratch without a framework. We pulled in current market data on those paths (release cadence, production-readiness assessments, the talent market, the regulatory environment). We pulled in base rates from comparable manufacturing-sector AI initiatives so your situation could be measured against what has actually happened to companies like yours.
          </p>
          <p className="text-[13px] leading-relaxed text-foreground">
            What follows is the result. The Key Findings below are the five concerns and one opportunity we think matter most for your specific situation. The body that follows explains each one in plain terms. Anywhere you see <strong>&quot;See how we got there&quot;</strong>, you can click and walk through the exact data and the exact math we used. Nothing here is hidden behind opinion.
          </p>
        </div>

        {/* Key Findings Panel */}
        <div className="mb-7 p-6 bg-white border-2 border-navy rounded-md">
          <div className="text-[11px] font-bold uppercase tracking-widest text-navy mb-4">
            Key findings for BradCorp
          </div>
          <KeyFindingItem
            num={1}
            headline="Both build paths run three to four times your stated budget over the planning horizon."
            expansion="CrewAI path projects $3.8M–$5.4M cumulative; pure-build projects $4.2M–$6.1M. Your $1.4M figure looks like a first-production budget, not a 36-month total."
          />
          <KeyFindingItem
            num={2}
            headline="Your team is the structural bottleneck, with one engineer as a single point of failure."
            expansion="Marco holds the only knowledge of the SAP–payments integration, undocumented. Either path puts more weight on him than the role currently carries, and your three-person team has no production experience with agentic systems."
          />
          <KeyFindingItem
            num={3}
            headline="The CrewAI path moves fast and breaks often; what you build will need substantial rework."
            expansion="CrewAI ships breaking changes about 2.4 times per quarter and is honestly pre-enterprise. What your team builds in month 6 will look meaningfully different from what runs in month 18."
          />
          <KeyFindingItem
            num={4}
            headline="Your timeline runs into a regulatory window your organization is not yet equipped for."
            expansion="PayStream has been absorbing your payments compliance entirely. EU AI Act 2026 conformity requirements for payments-domain AI bind around month 28 of either build. You have no AI governance framework, model registry, or AI policy in place today."
          />
          <KeyFindingItem
            num={5}
            headline="PayStream's exit looks like vendor financial trouble, not service failure — which raises a different question than the one you asked."
            expansion="Their financial profile (Series C, burn outpacing growth, two layoff rounds) reads as a vendor in distress shedding accounts. If a Tier 1 or Tier 2 established payments vendor is in scope as an alternative, the entire decision changes shape. We don't know whether that is in scope. It is the single most leveraged question to answer."
          />
        </div>

        {/* Visual Inspections Panel */}
        <div className="mb-7">
          <div className="text-[11px] font-bold uppercase tracking-widest text-navy mb-2">
            Inspect the math behind the findings
          </div>
          <p className="text-[13px] text-muted-foreground leading-relaxed mb-5">
            The Key Findings above rest on four core projections and one framing analysis. Each visual below shows what the projection produced for your specific situation. Click any visual to walk through the inputs, the math, and the sources behind it.
          </p>
          
          {/* Visual Card 1: Cost trajectory */}
          <VisualCard
            target="ownership_burden_projection"
            label="Cost trajectory over 36 months"
            title="How cumulative cost projects on each path"
            caption="Both paths exceed your stated $1.4M figure by 3–4x by month 36. The bands widen with horizon distance because uncertainty grows the further out we project."
            isActive={activeTarget === "ownership_burden_projection"}
            onClick={onCtaClick}
          >
            <CostTrajectoryChart />
          </VisualCard>

          {/* Visual Card 2: Capability survival */}
          <VisualCard
            target="capability_halflife_projection"
            label="Capability survival over time"
            title="How long what gets built keeps working"
            caption="A survival curve shows the probability that the capability your team deploys remains functional as time passes. Half-life is when half is still functional. The CrewAI path's half-life is roughly nine to twelve months; the pure-build path runs fourteen to eighteen."
            isActive={activeTarget === "capability_halflife_projection"}
            onClick={onCtaClick}
          >
            <CapabilitySurvivalChart />
          </VisualCard>

          {/* Visual Card 3: Failure modes */}
          <VisualCard
            target="product_risk_projection"
            label="Failure modes by path"
            title="Where each path is most likely to break"
            caption="Five canonical failure modes, each scored as a probability range over the 36-month horizon. The CrewAI path's largest exposure is innovation obsolescence (the field moving past the framework). The pure-build path's largest exposure is technical delivery (whether the team can build it at all)."
            isActive={activeTarget === "product_risk_projection"}
            onClick={onCtaClick}
          >
            <FailureModesChart />
          </VisualCard>

          {/* Visual Card 4: Framing concern */}
          <VisualCard
            target="finding_F5_framing"
            label="Framing concern"
            title="The question we surfaced that you didn't ask"
            caption="This is the highest-leverage thing in the assessment we can't answer for you. The cross-signal pattern points away from the BUY-vs-BUILD frame and toward a vendor-replacement frame."
            isActive={activeTarget === "finding_F5_framing"}
            onClick={onCtaClick}
          >
            <FramingConcernCard />
          </VisualCard>
        </div>

        {/* On cost */}
        <h2 className="text-[16px] font-semibold text-navy mt-7 mb-2.5">On cost</h2>
        <p className="text-[14px] text-foreground leading-relaxed mb-3">
          The 36-month cumulative cost projection lands at $3.8M–$5.4M for the CrewAI path and $4.2M–$6.1M for the pure-build path. The $1.4M figure you named almost certainly reflects what it costs to get to a first production deployment in 14 months, not the full ownership burden over the planning horizon. Once you account for direct labor across the team, infrastructure, third-party services, and the opportunity cost of your team&apos;s time over three years, with rework and capacity strain factored in, both paths land in the range above. The bands are wide (plus or minus 40–45 percent) because at the time of this assessment we are running this projection through bounded model estimation rather than a closed-form calculation; we will sharpen as the engagement deepens.
        </p>
        <p className="text-[14px] text-foreground leading-relaxed mb-3">
          For comparison: the manufacturing-sector median for an internal payments build of this scope is $3.2M–$4.8M over 24–30 months, and 72 percent of internal builds in this category exceed their stated budget by at least 50 percent. Your situation is not unusual; what&apos;s unusual is that the budget was set at first-production cost.
        </p>
        <CtaBlock>
          <CtaButton target="finding_F1_cost" isActive={activeTarget === "finding_F1_cost"} onClick={onCtaClick}>
            See how we projected the 36-month cost range
          </CtaButton>
          <CtaButton target="financial_position_signals" isActive={activeTarget === "financial_position_signals"} onClick={onCtaClick}>
            See the financial inputs we used
          </CtaButton>
          <CtaButton target="sector_cost_median_reference" isActive={activeTarget === "sector_cost_median_reference"} onClick={onCtaClick}>
            See the comparison data we drew from
          </CtaButton>
        </CtaBlock>

        {/* On your team */}
        <h2 className="text-[16px] font-semibold text-navy mt-7 mb-2.5">On your team</h2>
        <p className="text-[14px] text-foreground leading-relaxed mb-3">
          The risk we worry about most for BradCorp lives inside the building. Marco holds the only working knowledge of how SAP talks to payments at your shop, and that knowledge is not written down. If Marco is unavailable for any reason — pulled to another priority, recruited away, sick, exhausted — the build stops. This isn&apos;t a failure of either path; it is a structural condition that exists today, and either build path puts substantially more weight on it. Your three-person team has zero prior production experience with the kind of system you are about to build. That gap is real and not closeable through the build itself.
        </p>
        <p className="text-[14px] text-foreground leading-relaxed mb-3">
          This affects how long what gets built will keep working. We measure that as a survival curve: the probability that the capability your team deploys is still functional over time. Under the CrewAI path, the median capability half-life is 9–12 months and the surviving capability at 36 months is 6–12 percent. Under the pure-build path, the half-life is 14–18 months and the surviving capability at 36 months is 15–22 percent. Both paths trend toward needing material reinvestment well before the planning horizon ends.
        </p>
        <CtaBlock>
          <CtaButton target="team_capability_signals" isActive={activeTarget === "team_capability_signals"} onClick={onCtaClick}>
            See your team&apos;s capability profile as we read it
          </CtaButton>
          <CtaButton target="finding_F2_capability_halflife" isActive={activeTarget === "finding_F2_capability_halflife"} onClick={onCtaClick}>
            See how we modeled the decay of what gets built
          </CtaButton>
        </CtaBlock>

        {/* On the framework choice */}
        <h2 className="text-[16px] font-semibold text-navy mt-7 mb-2.5">On the framework choice</h2>
        <p className="text-[14px] text-foreground leading-relaxed mb-3">
          If you go with CrewAI, you are picking up a framework that ships breaking changes roughly 2.4 times per quarter. The current stable release as of mid-April is 1.14.1. Production-readiness assessments from independent reviewers in the first quarter of this year describe it as having limited checkpointing, no built-in monitoring, no native error recovery, and a recent CVE. The community pattern, when teams take CrewAI to production at the scale you are operating, is migration to LangGraph for the production-critical components after 12–18 months. That migration path is documented and takes 3–6 months of rework. You should price that in.
        </p>
        <p className="text-[14px] text-foreground leading-relaxed mb-3">
          If you go with the pure-build path, the framework volatility risk drops — but you take on the entire orchestration, state-management, retry, and error-recovery surface yourself. For a team that has not built systems of this kind before, that surface is large enough that it becomes the dominant cost and risk driver over either path&apos;s lifetime.
        </p>
        <CtaBlock>
          <CtaButton target="framework_signals_CrewAI" isActive={activeTarget === "framework_signals_CrewAI"} onClick={onCtaClick}>
            See the CrewAI signals we used
          </CtaButton>
          <CtaButton target="framework_signals_LangGraph" isActive={activeTarget === "framework_signals_LangGraph"} onClick={onCtaClick}>
            See the LangGraph signals we used for comparison
          </CtaButton>
        </CtaBlock>

        {/* On regulatory exposure */}
        <h2 className="text-[16px] font-semibold text-navy mt-7 mb-2.5">On regulatory exposure</h2>
        <p className="text-[14px] text-foreground leading-relaxed mb-3">
          PayStream has been your shield on payments compliance. PSD2, OFAC, AML, SOX, and the EU AI Act framework that comes into force this year — you have no internal expertise in any of these regimes, which is normal for an organization that hired a vendor to handle them. Either build path internalizes the compliance burden. Beyond the immediate operational cost of standing up that capability, the EU AI Act 2026 enforcement window for payments-domain AI binds around month 28 of either build. Conformity assessments for systems classified high-risk under the Act are not optional, and BradCorp does not have the foundational pieces in place: no AI governance framework, no model registry, no bias-testing protocol, no AI policy. None of these gets resolved by picking one path over the other. They have to be addressed regardless, and they are not part of the $1.4M figure.
        </p>
        <CtaBlock>
          <CtaButton target="compliance_signals" isActive={activeTarget === "compliance_signals"} onClick={onCtaClick}>
            See the compliance posture we read
          </CtaButton>
          <CtaButton target="finding_F3_product_risk" isActive={activeTarget === "finding_F3_product_risk"} onClick={onCtaClick}>
            See how we modeled the probability of value delivery
          </CtaButton>
        </CtaBlock>

        {/* On the framing question */}
        <h2 className="text-[16px] font-semibold text-navy mt-7 mb-2.5">On the framing question</h2>
        <p className="text-[14px] text-foreground leading-relaxed mb-3">
          The most leveraged thing we can tell you is something you didn&apos;t ask. PayStream&apos;s pattern of behavior — not renewing your contract, three SLA breaches, escalation times degrading by a factor of twelve — reads less like a vendor that has decided to walk away from your account and more like a vendor that is in financial distress and shedding accounts to manage its burn. Their stage and growth profile, the layoff announcements, the absence of a clear profitability path: these are signals of vendor distress, not architectural failure of the vendor model itself. Which is meaningful because it means the question &quot;what should we replace PayStream with&quot; may not have only the two answers you proposed.
        </p>
        <p className="text-[14px] text-foreground leading-relaxed mb-3">
          If a Tier 1 or Tier 2 established payments vendor is in your option set, the comparison shifts substantially. Switching from one established payments vendor to another typically takes 3–6 months and does not carry the team-capability risk or the regulatory-internalization risk that either build path carries. We don&apos;t know whether that is in scope for you. We surface the question because it is the highest-leverage thing in this assessment that we can&apos;t answer for you.
        </p>
        <CtaBlock>
          <CtaButton target="vendor_health_signals" isActive={activeTarget === "vendor_health_signals"} onClick={onCtaClick}>
            See the vendor signals we read
          </CtaButton>
          <CtaButton target="finding_F5_framing" isActive={activeTarget === "finding_F5_framing"} onClick={onCtaClick}>
            See how we surfaced the framing concern
          </CtaButton>
        </CtaBlock>

        {/* A note on this assessment */}
        <h2 className="text-[16px] font-semibold text-navy mt-7 mb-2.5">A note on this assessment</h2>
        <p className="text-[14px] text-foreground leading-relaxed mb-3">
          This is a first-cut read. We do not recommend a path. We surface the structure of the decision — the costs, the timeline, the failure modes, the framing concern — and we leave the choice to you and your team. About 30 percent of what we present is grounded in deterministic computation today; the other 70 percent is bounded model estimation operating under explicit constraints, and we are honest about which is which on every claim. As your engagement with us deepens, that ratio shifts toward the deterministic side.
        </p>
        <p className="text-[13px] text-muted-foreground leading-relaxed mt-4">
          Every claim above can be inspected. Click any of the buttons in this document to see the full chain of data and computation behind it — back to the inputs from your own systems, the curated external signals, and the originating message you sent us.
        </p>
      </div>
    </div>
  )
}

// Right pane: provenance drill-down
function RightPane({ 
  stack, 
  onNavigateToIndex,
  onNavigateTo,
  onBackToNarrative,
  isMobile,
  nodes
}: { 
  stack: string[]
  onNavigateToIndex: (index: number) => void
  onNavigateTo: (nodeId: string) => void
  onBackToNarrative: () => void
  isMobile: boolean
  nodes: Record<string, Node>
}) {
  const isEmpty = stack.length === 0
  const currentId = stack[stack.length - 1]
  const currentNode = currentId ? nodes[currentId] : null

  return (
    <div className="pane-right overflow-y-auto lg:max-h-[100dvh] bg-muted/30 p-6 lg:p-7 min-h-[100dvh] lg:min-h-0 min-w-0">
      {/* Mobile: Back to Assessment button */}
      {isMobile && (
        <button
          onClick={onBackToNarrative}
          className="mb-4 inline-flex items-center gap-2 px-3.5 py-2.5 bg-navy text-white rounded text-[12px] font-semibold shadow-md"
        >
          <span className="text-[14px] leading-none">←</span>
          <span>Back to Assessment</span>
        </button>
      )}
      
      {/* Header */}
      <header className="border-b border-border pb-3 mb-4">
        <div className="text-[10px] font-bold tracking-widest uppercase text-navy mb-1">
          Data Provenance
        </div>
        <h2 className="text-[18px] font-semibold text-navy leading-tight">
          {isEmpty ? 'Click any "See how..." button to inspect the work' : currentNode?.name}
        </h2>
        <div className="text-[12px] text-muted-foreground mt-1">
          {isEmpty 
            ? "The full chain of data and computation behind that claim opens here." 
            : currentNode?.client_label || currentNode?.summary
          }
        </div>
      </header>

      {/* Content */}
      {isEmpty ? (
        <div className="mt-10 p-12 text-center bg-white border border-dashed border-muted-foreground/30 rounded-md">
          <div className="text-4xl text-muted-foreground/50 mb-4">↩</div>
          <div className="text-[13px] text-muted-foreground leading-relaxed max-w-xs mx-auto">
            <strong className="text-foreground">Every claim in this assessment can be inspected.</strong>
            <br /><br />
            Click any &quot;See how...&quot; button on the left and the full chain of data and computation behind that claim will open here. You&apos;ll see the inputs we used, the math we ran, and the sources we drew from — all the way back to the original message you sent us.
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Sticky back button - only visible when drilled in (stack > 1) */}
          {stack.length > 1 && (
            <div className="sticky top-0 z-10 bg-[#FAFAFA] pt-1 pb-2.5 -mx-6 lg:-mx-7 px-6 lg:px-7 shadow-[0_4px_6px_-3px_rgba(0,0,0,0.08)]">
              <button
                onClick={() => onNavigateToIndex(stack.length - 2)}
                className="inline-flex items-center gap-2 px-3.5 py-2 bg-white border border-navy rounded text-[12px] font-semibold text-navy shadow-[0_2px_6px_rgba(31,58,95,0.12)] hover:bg-navy hover:text-white transition-all duration-150"
              >
                <span className="text-[14px] leading-none">←</span>
                <span>Back to</span>
                <span className="font-mono text-[11px] font-semibold">{stack[stack.length - 2]}</span>
              </button>
            </div>
          )}
          
          {/* Breadcrumb */}
          <Breadcrumb stack={stack} onNavigate={onNavigateToIndex} />

          {/* Slack message quote */}
          {currentNode?.slack_message && (
            <SlackQuote message={currentNode.slack_message} />
          )}

          {/* Finding text quote */}
          {currentNode?.finding_text && (
            <FindingQuote
              label={currentNode.finding_label || "FINDING"}
              text={currentNode.finding_text}
            />
          )}

          {/* Schema card */}
          {currentNode && <NodeCard node={currentNode} />}

          {/* Dependencies */}
          {currentNode?.depends_on && currentNode.depends_on.length > 0 && (
            <div className="mt-5">
              <div className="mb-2 flex items-center gap-2.5 text-sm font-bold text-navy">
                <span className="font-mono text-[10px] font-bold tracking-wide">
                  Inspection Path (Deterministic):
                </span>
              </div>
              <div className="space-y-1.5">
              {currentNode.depends_on.map((depId) => {
                const depNode = nodes[depId]
                  if (!depNode) return null
                  return (
                    <DependencyRow
                      key={depId}
                      node={depNode}
                      onClick={() => onNavigateTo(depId)}
                    />
                  )
                })}
              </div>
            </div>
          )}

          {/* End of chain */}
          {currentNode?.end_of_chain && (
            <EndOfChain text={currentNode.end_of_chain_text} />
          )}
        </div>
      )}
    </div>
  )
}

export function RallyframeViewer() {
  // Engagement state
  const [activeEngagement, setActiveEngagement] = useState<EngagementId>("seriouscorp")
  
  // Per-engagement stacks and active targets
  const [stacks, setStacks] = useState<Record<EngagementId, string[]>>({
    bradcorp: [],
    seriouscorp: [],
    labs: []
  })
  const [activeTargets, setActiveTargets] = useState<Record<EngagementId, string | null>>({
    bradcorp: null,
    seriouscorp: null,
    labs: null
  })
  
  // Mobile view state: 'narrative' shows left pane, 'provenance' shows right pane
  const [mobileView, setMobileView] = useState<'narrative' | 'provenance'>('narrative')

  // Get the correct NODES for the active engagement
  const currentNodes = activeEngagement === "labs" 
    ? NODES_LABS 
    : activeEngagement === "seriouscorp" 
      ? NODES_SERIOUSCORP 
      : NODES_BRADCORP
  const currentStack = stacks[activeEngagement]
  const currentActiveTarget = activeTargets[activeEngagement]

  const handleCtaClick = useCallback((target: string) => {
    if (!currentNodes[target]) return
    setStacks(prev => ({ ...prev, [activeEngagement]: [target] }))
    setActiveTargets(prev => ({ ...prev, [activeEngagement]: target }))
    // On mobile, switch to provenance view
    setMobileView('provenance')
    // Scroll to top
    window.scrollTo(0, 0)
  }, [activeEngagement, currentNodes])

  const navigateTo = useCallback((nodeId: string) => {
    if (!currentNodes[nodeId]) return
    setStacks(prev => ({ ...prev, [activeEngagement]: [...prev[activeEngagement], nodeId] }))
    // Scroll to top
    window.scrollTo(0, 0)
  }, [activeEngagement, currentNodes])

  const navigateToIndex = useCallback((index: number) => {
    setStacks(prev => ({ ...prev, [activeEngagement]: prev[activeEngagement].slice(0, index + 1) }))
    // Scroll to top
    window.scrollTo(0, 0)
  }, [activeEngagement])

  const handleBackToNarrative = useCallback(() => {
    setMobileView('narrative')
    setStacks(prev => ({ ...prev, [activeEngagement]: [] }))
    setActiveTargets(prev => ({ ...prev, [activeEngagement]: null }))
    window.scrollTo(0, 0)
  }, [activeEngagement])

  const handleEngagementChange = useCallback((id: EngagementId) => {
    setActiveEngagement(id)
    // Reset mobile view to narrative when switching engagements
    setMobileView('narrative')
    window.scrollTo(0, 0)
  }, [])

  // Render the appropriate left pane based on active engagement
  const renderLeftPane = () => {
    if (activeEngagement === "labs") {
      return <LeftPaneLabs activeTarget={currentActiveTarget} onCtaClick={handleCtaClick} />
    }
    if (activeEngagement === "seriouscorp") {
      return <LeftPaneSeriousCorp activeTarget={currentActiveTarget} onCtaClick={handleCtaClick} />
    }
    return <LeftPane activeTarget={currentActiveTarget} onCtaClick={handleCtaClick} />
  }

  return (
    <div className="app bg-white min-h-[100dvh]">
      {/* Tab strip */}
      <TabStrip activeEngagement={activeEngagement} onEngagementChange={handleEngagementChange} />
      
      {/* Desktop: side-by-side split pane */}
      <div className="hidden lg:grid lg:grid-cols-2 w-full max-w-[1600px] mx-auto">
        {renderLeftPane()}
        <RightPane 
          stack={currentStack} 
          onNavigateToIndex={navigateToIndex}
          onNavigateTo={navigateTo}
          onBackToNarrative={handleBackToNarrative}
          isMobile={false}
          nodes={currentNodes}
        />
      </div>
      
      {/* Mobile: view-switching pattern */}
      <div className="lg:hidden max-w-[1600px] mx-auto">
        {mobileView === 'narrative' ? (
          renderLeftPane()
        ) : (
          <RightPane 
            stack={currentStack} 
            onNavigateToIndex={navigateToIndex}
            onNavigateTo={navigateTo}
            onBackToNarrative={handleBackToNarrative}
            isMobile={true}
            nodes={currentNodes}
          />
        )}
      </div>
    </div>
  )
}
