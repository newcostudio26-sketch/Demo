"use client"

import { useCallback, memo } from "react"
import {
  ComposedChart,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  Legend,
  ReferenceLine,
} from "recharts"
import { cn } from "@/lib/utils"

// ============================================================
// Brand colors for Labs: Snowflake blue, Databricks red
// ============================================================
const SNOW_COLOR = "#29B5E8"
const DBR_COLOR = "#E8451E"

// ============================================================
// VISUAL DATA — Labs charts
// ============================================================
const costData = [
  { month: 0, snowMid: 0, snowLow: 0, snowHigh: 0, dbrMid: 0, dbrLow: 0, dbrHigh: 0 },
  { month: 6, snowMid: 0.55, snowLow: 0.45, snowHigh: 0.65, dbrMid: 0.48, dbrLow: 0.40, dbrHigh: 0.55 },
  { month: 12, snowMid: 1.2, snowLow: 1.0, snowHigh: 1.4, dbrMid: 1.0, dbrLow: 0.85, dbrHigh: 1.15 },
  { month: 18, snowMid: 2.0, snowLow: 1.65, snowHigh: 2.35, dbrMid: 1.6, dbrLow: 1.35, dbrHigh: 1.85 },
  { month: 24, snowMid: 2.9, snowLow: 2.4, snowHigh: 3.4, dbrMid: 2.25, dbrLow: 1.9, dbrHigh: 2.6 },
  { month: 30, snowMid: 3.5, snowLow: 2.9, snowHigh: 4.1, dbrMid: 2.85, dbrLow: 2.45, dbrHigh: 3.25 },
  { month: 36, snowMid: 4.2, snowLow: 3.8, snowHigh: 4.6, dbrMid: 3.5, dbrLow: 3.2, dbrHigh: 3.9 },
]

const survivalData = [
  { month: 0, snowMid: 100, snowLow: 100, snowHigh: 100, dbrMid: 100, dbrLow: 100, dbrHigh: 100 },
  { month: 6, snowMid: 97, snowLow: 95, snowHigh: 99, dbrMid: 98, dbrLow: 97, dbrHigh: 99 },
  { month: 12, snowMid: 92, snowLow: 88, snowHigh: 96, dbrMid: 95, dbrLow: 93, dbrHigh: 97 },
  { month: 18, snowMid: 85, snowLow: 80, snowHigh: 90, dbrMid: 92, dbrLow: 88, dbrHigh: 95 },
  { month: 24, snowMid: 78, snowLow: 72, snowHigh: 84, dbrMid: 87, dbrLow: 83, dbrHigh: 91 },
  { month: 30, snowMid: 72, snowLow: 65, snowHigh: 79, dbrMid: 84, dbrLow: 79, dbrHigh: 88 },
  { month: 36, snowMid: 68, snowLow: 60, snowHigh: 76, dbrMid: 81, dbrLow: 75, dbrHigh: 86 },
]

const failureModeData = [
  { mode: "Vendor instability", snow: 4, dbr: 6 },
  { mode: "Platform obsolescence", snow: 28, dbr: 19 },
  { mode: "Talent acquisition", snow: 22, dbr: 20 },
  { mode: "Pricing shock", snow: 15, dbr: 8 },
  { mode: "Ecosystem contraction", snow: 12, dbr: 6 },
]

const displacementData = [
  { month: 0, severity: 0.42, low: 0.38, high: 0.46 },
  { month: 6, severity: 0.48, low: 0.43, high: 0.53 },
  { month: 12, severity: 0.53, low: 0.47, high: 0.59 },
  { month: 18, severity: 0.57, low: 0.50, high: 0.64 },
  { month: 24, severity: 0.60, low: 0.52, high: 0.68 },
  { month: 30, severity: 0.62, low: 0.54, high: 0.70 },
  { month: 36, severity: 0.67, low: 0.58, high: 0.76 },
]

// ============================================================
// COMPONENTS
// ============================================================

function KeyFindingItem({
  num,
  headline,
  expansion,
}: {
  num: number
  headline: string
  expansion: string
}) {
  return (
    <div className="flex gap-3 mb-3 p-3 bg-white border border-[#E4E8EE] rounded-md hover:border-navy hover:shadow-md transition-all">
      <div className="min-w-[26px] h-[26px] bg-navy text-white text-[12px] font-bold rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
        {num}
      </div>
      <div>
        <div className="text-[13px] font-semibold text-foreground mb-1 leading-snug">{headline}</div>
        <div className="text-[12px] text-muted-foreground leading-relaxed">{expansion}</div>
      </div>
    </div>
  )
}

function Cta({
  children,
  target,
  activeTarget,
  onClick,
}: {
  children: React.ReactNode
  target: string
  activeTarget: string | null
  onClick: (target: string) => void
}) {
  const isActive = activeTarget === target
  return (
    <button
      onClick={() => onClick(target)}
      className={cn(
        "inline-block px-3.5 py-1.5 border border-navy rounded text-navy text-[12px] font-semibold cursor-pointer transition-all",
        isActive
          ? "bg-navy text-white border-l-[3px] border-l-orange"
          : "bg-white hover:bg-navy hover:text-white"
      )}
    >
      {children}
    </button>
  )
}

function VisualCard({
  label,
  title,
  caption,
  target,
  activeTarget,
  onClick,
  children,
}: {
  label: string
  title: string
  caption: string
  target: string
  activeTarget: string | null
  onClick: (target: string) => void
  children: React.ReactNode
}) {
  const isActive = activeTarget === target
  return (
    <div
      onClick={() => onClick(target)}
      className={cn(
        "border border-[#E4E8EE] rounded-lg p-4 mb-4 bg-white cursor-pointer transition-all hover:border-navy hover:shadow-md",
        isActive && "border-navy border-l-4 bg-[#FAFCFF]"
      )}
    >
      <div className="text-[10px] font-bold uppercase tracking-wider text-navy mb-1">{label}</div>
      <div className="text-[15px] font-semibold text-foreground mb-1.5">{title}</div>
      <div className="text-[12px] text-muted-foreground leading-relaxed mb-3">{caption}</div>
      <div className="mb-2">{children}</div>
      <span className="text-[12px] font-semibold text-navy hover:underline">
        See how we built this projection
      </span>
    </div>
  )
}

// Cost Trajectory Chart
const CostChart = memo(function CostChart() {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <ComposedChart data={costData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" vertical={false} />
        <XAxis
          dataKey="month"
          tick={{ fontSize: 10, fill: "#666" }}
          tickLine={false}
          axisLine={{ stroke: "#ccc" }}
          label={{ value: "Months", position: "bottom", fontSize: 10, fill: "#666", offset: -5 }}
        />
        <YAxis
          tick={{ fontSize: 10, fill: "#666" }}
          tickLine={false}
          axisLine={{ stroke: "#ccc" }}
          tickFormatter={(v) => `$${v}M`}
          domain={[0, 5]}
        />
        <Area
          dataKey="snowHigh"
          stroke="none"
          fill={SNOW_COLOR}
          fillOpacity={0.12}
          stackId="snow"
          baseLine={costData.map((d) => d.snowLow)}
        />
        <Area
          dataKey="dbrHigh"
          stroke="none"
          fill={DBR_COLOR}
          fillOpacity={0.12}
          stackId="dbr"
          baseLine={costData.map((d) => d.dbrLow)}
        />
        <Line
          type="monotone"
          dataKey="snowMid"
          stroke={SNOW_COLOR}
          strokeWidth={2.5}
          dot={false}
          name="Snowflake"
        />
        <Line
          type="monotone"
          dataKey="dbrMid"
          stroke={DBR_COLOR}
          strokeWidth={2.5}
          dot={false}
          name="Databricks"
        />
        <Legend
          verticalAlign="top"
          align="left"
          iconType="rect"
          iconSize={10}
          wrapperStyle={{ fontSize: 10, paddingBottom: 8 }}
        />
      </ComposedChart>
    </ResponsiveContainer>
  )
})

// Survival Chart
const SurvivalChart = memo(function SurvivalChart() {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <ComposedChart data={survivalData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" vertical={false} />
        <XAxis
          dataKey="month"
          tick={{ fontSize: 10, fill: "#666" }}
          tickLine={false}
          axisLine={{ stroke: "#ccc" }}
          label={{ value: "Months", position: "bottom", fontSize: 10, fill: "#666", offset: -5 }}
        />
        <YAxis
          tick={{ fontSize: 10, fill: "#666" }}
          tickLine={false}
          axisLine={{ stroke: "#ccc" }}
          tickFormatter={(v) => `${v}%`}
          domain={[50, 100]}
        />
        <ReferenceLine y={50} stroke="#888" strokeDasharray="4 3" label={{ value: "50% half-life", position: "right", fontSize: 9, fill: "#888" }} />
        <Area dataKey="snowHigh" stroke="none" fill={SNOW_COLOR} fillOpacity={0.12} />
        <Area dataKey="dbrHigh" stroke="none" fill={DBR_COLOR} fillOpacity={0.12} />
        <Line type="monotone" dataKey="snowMid" stroke={SNOW_COLOR} strokeWidth={2.5} dot={false} name="Snowflake (t½=45mo)" />
        <Line type="monotone" dataKey="dbrMid" stroke={DBR_COLOR} strokeWidth={2.5} dot={false} name="Databricks (t½=62mo)" />
        <Legend verticalAlign="top" align="left" iconType="rect" iconSize={10} wrapperStyle={{ fontSize: 10, paddingBottom: 8 }} />
      </ComposedChart>
    </ResponsiveContainer>
  )
})

// Failure Modes Chart
const FailureModesChart = memo(function FailureModesChart() {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={failureModeData} layout="vertical" margin={{ top: 5, right: 30, left: 80, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" horizontal={false} />
        <XAxis type="number" domain={[0, 35]} tick={{ fontSize: 10, fill: "#666" }} tickFormatter={(v) => `${v}%`} />
        <YAxis dataKey="mode" type="category" tick={{ fontSize: 10, fill: "#666" }} tickLine={false} axisLine={false} width={80} />
        <Bar dataKey="snow" name="Snowflake" barSize={8} radius={[0, 2, 2, 0]}>
          {failureModeData.map((_, index) => (
            <Cell key={`snow-${index}`} fill={SNOW_COLOR} opacity={0.85} />
          ))}
        </Bar>
        <Bar dataKey="dbr" name="Databricks" barSize={8} radius={[0, 2, 2, 0]}>
          {failureModeData.map((_, index) => (
            <Cell key={`dbr-${index}`} fill={DBR_COLOR} opacity={0.85} />
          ))}
        </Bar>
        <Legend verticalAlign="top" align="right" iconType="rect" iconSize={10} wrapperStyle={{ fontSize: 10 }} />
      </BarChart>
    </ResponsiveContainer>
  )
})

// Displacement Trajectory Chart
const DisplacementChart = memo(function DisplacementChart() {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <ComposedChart data={displacementData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" vertical={false} />
        <XAxis
          dataKey="month"
          tick={{ fontSize: 10, fill: "#666" }}
          tickLine={false}
          axisLine={{ stroke: "#ccc" }}
          label={{ value: "Months", position: "bottom", fontSize: 10, fill: "#666", offset: -5 }}
        />
        <YAxis
          tick={{ fontSize: 10, fill: "#666" }}
          tickLine={false}
          axisLine={{ stroke: "#ccc" }}
          domain={[0, 1]}
          ticks={[0, 0.2, 0.4, 0.6, 0.8, 1.0]}
        />
        <ReferenceLine y={0.65} stroke="#C0392B" strokeWidth={1.5} strokeDasharray="6 3" label={{ value: "Enterprise-visible (0.65)", position: "right", fontSize: 9, fill: "#C0392B" }} />
        <Area dataKey="high" stroke="none" fill="#C0392B" fillOpacity={0.12} />
        <Line type="monotone" dataKey="severity" stroke="#C0392B" strokeWidth={2.5} dot={false} name="Displacement severity" />
        <Legend verticalAlign="top" align="left" iconType="rect" iconSize={10} wrapperStyle={{ fontSize: 10, paddingBottom: 8 }} />
      </ComposedChart>
    </ResponsiveContainer>
  )
})

// Impact Card (What changes section)
function ImpactCard() {
  return (
    <div className="bg-gradient-to-b from-muted/30 to-muted/10 border-2 border-navy rounded-lg p-5 my-4">
      <div className="inline-block px-2 py-0.5 bg-navy text-white rounded text-[9px] font-bold tracking-wider uppercase mb-2">
        The composition gap
      </div>
      <div className="text-[14px] font-semibold text-navy mb-2 leading-snug">
        The most consequential findings live in the space between market signals and your enterprise signals.
      </div>
      <div className="text-[12px] text-foreground leading-relaxed mb-2">
        <strong>Your team composition</strong> changes the talent finding. A 20-person team with 12 Snowflake-experienced engineers has a radically different risk profile than a 4-person team starting fresh.
      </div>
      <div className="text-[12px] text-foreground leading-relaxed mb-2">
        <strong>Your existing platform investment</strong> changes the cost trajectory. Three years of Snowflake usage with forty custom objects adds $1–2M in switching cost that does not appear in a market-level assessment.
      </div>
      <div className="text-[12px] text-foreground leading-relaxed mb-2">
        <strong>Your governance posture</strong> changes the product risk. Healthcare under HIPAA faces a compliance surface that manufacturing does not. The failure mode decomposition shifts materially by industry.
      </div>
      <div className="text-[12px] text-foreground leading-relaxed mb-2">
        <strong>Your architecture state</strong> changes the half-life. A platform with five integration points decays differently from one with fifty.
      </div>
      <div className="text-[12px] font-semibold text-navy p-3 bg-navy/5 rounded mt-3 leading-relaxed">
        The composition of these enterprise signals against the ExoLib market signals is where Rallyframe&apos;s full consequence model operates. The findings above are the market floor. The enterprise-specific findings are where decisions change.
      </div>
    </div>
  )
}

// ============================================================
// MAIN LEFT PANE
// ============================================================
export function LeftPaneLabs({
  activeTarget,
  onCtaClick,
}: {
  activeTarget: string | null
  onCtaClick: (target: string) => void
}) {
  const handleCta = useCallback(
    (target: string) => {
      onCtaClick(target)
    },
    [onCtaClick]
  )

  return (
    <div className="pane-left overflow-y-auto lg:max-h-[100dvh] p-6 lg:p-8 border-r border-border bg-white min-w-0">
      {/* Header */}
      <div className="font-extrabold text-[18px] tracking-[0.15em] text-navy mb-1">RALLYFRAME</div>
      
      {/* Labs Badge */}
      <div className="inline-block px-2.5 py-1 bg-orange text-white text-[10px] font-bold tracking-wider uppercase rounded mb-2">
        Labs — Exogenous Intelligence
      </div>
      
      <h1 className="text-[20px] font-bold text-navy mt-2 leading-tight">
        Snowflake vs. Databricks — vendor comparison
      </h1>
      <div className="text-[13px] text-muted-foreground mt-1.5 leading-relaxed">
        Market-level consequence intelligence for the enterprise data platform decision. ExoLib-only: 397 cataloged external sources, no enterprise context.
      </div>
      <div className="text-[11px] text-muted-foreground/70 mt-2 pb-4 border-b-2 border-orange">
        LABS-SNOW-DBR-20260502 · May 2, 2026 · 36-month horizon · Independent · SMVS: 0.00
      </div>

      {/* SOW Block */}
      <div className="bg-muted/30 p-4 rounded-md my-5 border-l-4 border-navy">
        <div className="text-[10px] font-bold uppercase tracking-wider text-navy mb-2">
          What Rallyframe did with your request
        </div>
        <p className="text-[13px] mb-2 leading-relaxed">
          You asked us to compare Snowflake and Databricks for enterprise data platform. We scoped the comparison to include both vendors&apos; AI platform expansions because that is where the competitive surface is heading.
        </p>
        <p className="text-[13px] mb-2 leading-relaxed">
          We pulled current market data from 397 cataloged external sources: SEC EDGAR for Snowflake&apos;s public financials, PitchBook for Databricks, GitHub Archive for open-source health, Lightcast and BLS for talent, Glassdoor for workforce sentiment, Wayback for pricing, OpenSSF for security, package telemetry for adoption. We calibrated against Flyvbjerg, Standish, DORA, and PMI base rates.
        </p>
        <p className="text-[13px] leading-relaxed">
          Five key findings. Four visual projections. One structural finding about competitive displacement that changes the risk calculus depending on your timing.
        </p>
      </div>

      {/* CTAs */}
      <div className="flex flex-wrap gap-2 my-3 mb-6">
        <Cta target="intake_message" activeTarget={activeTarget} onClick={handleCta}>
          See the original request
        </Cta>
        <Cta target="confirmed_scope" activeTarget={activeTarget} onClick={handleCta}>
          See how we scoped the work
        </Cta>
      </div>

      {/* Key Findings */}
      <div className="my-6">
        <div className="text-[10px] font-bold uppercase tracking-wider text-navy mb-3">Key findings</div>
        <KeyFindingItem
          num={1}
          headline="Databricks carries lower 36-month cost, but Snowflake&apos;s consumption model buys optionality that Databricks&apos; commitment model converts into lock-in."
          expansion="Snowflake: $3.8M–$4.6M. Databricks: $3.2M–$3.9M. The gap narrows once shared talent pool inflation is included. The cheaper path trades cost savings for switching cost."
        />
        <KeyFindingItem
          num={2}
          headline="Databricks retains platform viability 17 months longer — driven by paradigm alignment, not product quality."
          expansion="Snowflake half-life: 45 months. Databricks: 62 months. At 36 months, Databricks retains 81% survival vs Snowflake&apos;s 68%. Both AI/ML extensions face 25–30 month half-life with no differential."
        />
        <KeyFindingItem
          num={3}
          headline="Snowflake is subject to an active competitive displacement cascade from Databricks — severity 0.42, worsening, two phase transitions monitored."
          expansion="Databricks&apos; 26-point revenue growth advantage propagates through Snowflake&apos;s workforce with 9-month lag. NRR approaching 1.15 threshold (~month 14). Glassdoor approaching 3.2 (~month 20)."
        />
        <KeyFindingItem
          num={4}
          headline="Both draw from the same talent pool — 28–34% cumulative comp premium over 36 months for both paths equally."
          expansion="65% cross-platform fungibility. Combined demand growth (14%/yr) exceeds supply (8%/yr). ML/AI subsegment most severe. Invisible to single-vendor analysis."
        />
        <KeyFindingItem
          num={5}
          headline="Databricks carries 10 points lower product risk — but the dominant failure modes are enterprise-specific in a full assessment."
          expansion="Snowflake P(failure): 57%. Databricks: 47%. Gap driven by platform obsolescence and ecosystem contraction. Talent risk nearly identical from shared pool."
        />
      </div>

      {/* Body Narrative */}
      <div className="text-[14px] font-bold text-navy mt-7 mb-2.5 pb-1 border-b border-border">On cost</div>
      <p className="text-[13.5px] mb-3 leading-relaxed">
        The 36-month cost projection lands at $3.8M–$4.6M for the Snowflake path and $3.2M–$3.9M for the Databricks path, for a reference enterprise at $500M–$2B revenue with 8–15 data engineers. Snowflake&apos;s consumption model produces a convex cost curve — usage grows against rising prices, and the interaction between the two is superlinear. Databricks&apos; commitment model produces a stepped curve that is lower but accumulates switching cost with each committed workload. The cost gap narrows substantially once the shared talent pool inflation is included: both vendors draw from the same data-engineering talent base, and the 28–34% cumulative compensation premium hits both paths equally.
      </p>
      <p className="text-[13.5px] mb-3 leading-relaxed">
        For comparison: the industry base rate for enterprise data platform initiatives is a 1.4x median cost overrun at 36 months. Neither vendor&apos;s central estimate is catastrophic; the asymmetry is in the shape of the risk, not the magnitude.
      </p>
      <div className="flex flex-wrap gap-2 my-3 mb-6">
        <Cta target="finding_F1_cost" activeTarget={activeTarget} onClick={handleCta}>
          See how we projected the 36-month cost range
        </Cta>
        <Cta target="snowflake_vendor_record" activeTarget={activeTarget} onClick={handleCta}>
          See the Snowflake vendor data
        </Cta>
        <Cta target="databricks_vendor_record" activeTarget={activeTarget} onClick={handleCta}>
          See the Databricks vendor data
        </Cta>
      </div>

      <div className="text-[14px] font-bold text-navy mt-7 mb-2.5 pb-1 border-b border-border">On capability durability</div>
      <p className="text-[13.5px] mb-3 leading-relaxed">
        The platform half-life differential — 17 months in Databricks&apos; favor — is not about which product is better today. It is about which architectural bet maps more closely to where the industry consensus is heading. Snowflake&apos;s warehouse-first-with-lakehouse-extension architecture requires more retrofitting as the industry moves toward lakehouse-native patterns. Databricks&apos; lakehouse-native architecture is closer to the emerging consensus and decays more slowly. The competitive displacement cascade further compresses Snowflake&apos;s effective half-life by approximately 10% as vendor investment slows under competitive pressure.
      </p>
      <p className="text-[13.5px] mb-3 leading-relaxed">
        Both vendors&apos; AI/ML platform extensions face rapid obsolescence: 25–30 month half-life with no significant differential. The research frontier is adjacent; whatever either vendor ships today faces material challenge within two years.
      </p>
      <div className="flex flex-wrap gap-2 my-3 mb-6">
        <Cta target="finding_F2_halflife" activeTarget={activeTarget} onClick={handleCta}>
          See how we computed the survival curves
        </Cta>
        <Cta target="snowflake_tech_record" activeTarget={activeTarget} onClick={handleCta}>
          See the Snowflake platform data
        </Cta>
        <Cta target="databricks_tech_record" activeTarget={activeTarget} onClick={handleCta}>
          See the Databricks platform data
        </Cta>
      </div>

      <div className="text-[14px] font-bold text-navy mt-7 mb-2.5 pb-1 border-b border-border">On competitive displacement</div>
      <p className="text-[13.5px] mb-3 leading-relaxed">
        Databricks has been growing revenue faster than Snowflake for the last eight quarters. That growth differential propagates through the ecosystem that matters to you as a buyer. When one vendor outgrows the other persistently, three things happen in sequence: workforce signals move first (Glassdoor declining, headcount flat, exec departures), ecosystem partners notice six to nine months later (investment shifts toward the growing platform), and customer confidence follows (NRR compresses, stock reclassifies). Snowflake is in the first phase now. The second phase projects to become visible in early 2027 at current trajectory.
      </p>
      <p className="text-[13.5px] mb-3 leading-relaxed">
        None of this means Snowflake fails. It means the ecosystem around Snowflake thins. An enterprise evaluating Snowflake today faces a categorically different risk profile than one that committed three years ago.
      </p>
      <div className="flex flex-wrap gap-2 my-3 mb-6">
        <Cta target="finding_F3_displacement" activeTarget={activeTarget} onClick={handleCta}>
          See the displacement cascade mechanics
        </Cta>
        <Cta target="displacement_cascade_output" activeTarget={activeTarget} onClick={handleCta}>
          See the operator output
        </Cta>
      </div>

      <div className="text-[14px] font-bold text-navy mt-7 mb-2.5 pb-1 border-b border-border">On talent</div>
      <p className="text-[13.5px] mb-3 leading-relaxed">
        Sixty-five percent of Snowflake-specialized engineers can transition to Databricks within three months, and sixty percent in the reverse direction. Both platforms draw from the same effective talent pool. Combined demand growth across both vendors exceeds supply growth by six percentage points annually. The ML/AI engineer subsegment is most severe: supply-demand ratio of 0.64, compensation velocity of 14% per year. This is the finding that is invisible to any single-vendor talent analysis — it only emerges from the shared-pool composition.
      </p>
      <div className="flex flex-wrap gap-2 my-3 mb-6">
        <Cta target="finding_F4_talent" activeTarget={activeTarget} onClick={handleCta}>
          See the talent saturation projection
        </Cta>
        <Cta target="talent_saturation_output" activeTarget={activeTarget} onClick={handleCta}>
          See the operator output
        </Cta>
        <Cta target="talent_market_record" activeTarget={activeTarget} onClick={handleCta}>
          See the talent market data
        </Cta>
      </div>

      <div className="text-[14px] font-bold text-navy mt-7 mb-2.5 pb-1 border-b border-border">On product risk</div>
      <p className="text-[13.5px] mb-3 leading-relaxed">
        Five canonical failure modes, independently assessed and composed via fault-tree analysis. Snowflake&apos;s total failure probability: 57%. Databricks: 47%. The 10-point gap is dominated by platform obsolescence (28% versus 19%, from the half-life differential) and ecosystem contraction (12% versus 6%, from the displacement cascade plus Databricks&apos; open-source floor). Snowflake&apos;s lower vendor instability risk (4% versus 6%) does not close the gap. Both face nearly identical talent acquisition failure risk from the shared pool.
      </p>
      <div className="flex flex-wrap gap-2 my-3 mb-6">
        <Cta target="finding_F5_risk" activeTarget={activeTarget} onClick={handleCta}>
          See the failure-mode decomposition
        </Cta>
        <Cta target="cost_overrun_base_rates" activeTarget={activeTarget} onClick={handleCta}>
          See the reference data we drew from
        </Cta>
      </div>

      {/* Visual Cards */}
      <div className="mt-7">
        <div className="text-[10px] font-bold uppercase tracking-wider text-navy mb-1">
          Inspect the projections behind the findings
        </div>
        <p className="text-[12px] text-muted-foreground mb-4">
          Each chart shows what the projection produced at market level. In a full engagement, these curves shift based on your enterprise signals.
        </p>

        <VisualCard
          label="Cost trajectory over 36 months"
          title="How cumulative cost projects on each path"
          caption="Snowflake&apos;s consumption model produces an accelerating cost curve. Databricks&apos; commitment model is lower but accumulates switching cost."
          target="ownership_burden_projection"
          activeTarget={activeTarget}
          onClick={handleCta}
        >
          <CostChart />
        </VisualCard>

        <VisualCard
          label="Capability survival over time"
          title="How long what gets adopted keeps working"
          caption="Weibull survival curve. Half-life is when 50% of core assumptions remain valid. Databricks: 62 months. Snowflake: 45 months (cascade-adjusted)."
          target="capability_halflife_projection"
          activeTarget={activeTarget}
          onClick={handleCta}
        >
          <SurvivalChart />
        </VisualCard>

        <VisualCard
          label="Failure modes by path"
          title="Where each path is most likely to break"
          caption="Five failure modes, PRA fault-tree composed. Snowflake&apos;s largest: platform obsolescence. Databricks&apos;: talent acquisition. Ecosystem contraction asymmetric."
          target="product_risk_projection"
          activeTarget={activeTarget}
          onClick={handleCta}
        >
          <FailureModesChart />
        </VisualCard>

        <VisualCard
          label="Competitive displacement trajectory"
          title="How Databricks&apos; growth advantage propagates through Snowflake&apos;s ecosystem"
          caption="Severity rising from 0.42 toward the 0.65 threshold where enterprise-visible effects become likely. Two phase transitions monitored."
          target="displacement_cascade_output"
          activeTarget={activeTarget}
          onClick={handleCta}
        >
          <DisplacementChart />
        </VisualCard>
      </div>

      {/* What Changes */}
      <div className="text-[14px] font-bold text-navy mt-7 mb-2.5 pb-1 border-b border-border">
        What changes with your enterprise context
      </div>
      <ImpactCard />

      {/* CTA for full engagement */}
      <div className="text-center my-7">
        <p className="text-[14px] font-semibold text-navy">Compose against your enterprise context →</p>
        <p className="text-[12px] text-muted-foreground">
          Two guided intake sessions · Your team, estate, and governance signals enter the same computation
        </p>
      </div>

      {/* Footer */}
      <div className="mt-9 pt-4 border-t-2 border-orange text-[11px] text-muted-foreground/70">
        <strong>Rallyframe Labs</strong> · ExoLib-only · SMVS: 0.00 · 397 sources · May 2026
        <br />
        Signals refresh: SEC quarterly, workforce monthly, technology weekly, talent monthly.
      </div>
    </div>
  )
}
