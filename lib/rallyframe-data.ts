export interface NodeField {
  label: string
  value: string
}

export interface SlackMessage {
  header: string
  text: string
}

export interface Node {
  name: string
  kind: string
  kind_label: string
  client_label: string
  summary: string
  fields: NodeField[]
  depends_on: string[]
  findings_view?: boolean
  finding_text?: string
  finding_label?: string
  slack_message?: SlackMessage
  end_of_chain?: boolean
  end_of_chain_text?: string
}

export const HUMAN_ASK_TEXT_BRADCORP = `@rallyframe — hey team. We need help thinking through the partner payments platform. Quick context: PayStream AG, our incumbent, just told us they're not renewing past Q3. We've had three SLA breaches in the last twelve months and their escalation times have gotten ridiculous. So we need to replace them.

My team's working assumption is we go internal-build on agentic AI orchestration for this. CrewAI has been on our radar — the engineering team likes how fast you can prototype with it, and the agent-pattern model fits how we think about partner workflows. Alternative is just full custom-build without a framework, which gives us total control but is obviously more work.

I have three engineers I can put on this — Marco (senior data eng, lead), Priya (mid-level Python), James (junior, analyst-trending-developer). 36-month horizon. Internal budget right now is sitting at $1.4M for a 14-month build to first production. We process about 2.4M transactions a year across 14 banking integrations in 6 countries.

What I want from you guys: a real assessment of whether we can ship this, what the cost trajectory actually looks like, and — honestly — whether we're framing this right in the first place. I don't want a vendor sales pitch and I don't want hand-waving. Show me what you've got.`

// Re-export for backward compatibility
export const HUMAN_ASK_TEXT = HUMAN_ASK_TEXT_BRADCORP

// ============================================================
// DATA — BradCorp 28-node graph
// ============================================================
export const NODES_BRADCORP: Record<string, Node> = {
  deliverable_view: {
    name: "BradCorp deliverable",
    kind: "deliverable",
    kind_label: "deliverable artifact rendered by Pitchman",
    client_label: "the assessment document you received",
    summary: "Five findings rendered by Pitchman against the buy_build_assessment_v1 template.",
    fields: [
      { label: "produced by", value: "Pitchman" },
      { label: "audience", value: "IT team" },
      { label: "deliverable_template", value: "buy_build_assessment_v1" },
      { label: "comparison subjects", value: "PATH_CREWAI (build on CrewAI agentic framework) vs PATH_BUILD (full custom-build without a framework)" },
      { label: "horizon", value: "36 months" }
    ],
    depends_on: ["finding_F1_cost", "finding_F2_capability_halflife", "finding_F3_product_risk", "finding_F4_reversibility", "finding_F5_framing"]
  },
  finding_F1_cost: {
    name: "finding_F1_cost",
    kind: "finding",
    kind_label: "finding rendering — produces the cost finding sentence",
    client_label: "the cost projection on your deliverable",
    summary: "The cost finding rendered by Pitchman.",
    finding_text: "Cumulative cost across the planning horizon for the CrewAI path is $3.8M to $5.4M. Cumulative cost for the internal-build path is $4.2M to $6.1M. Both ranges exceed BradCorp's stated $1.4M internal estimate by 3–4x.",
    finding_label: "F1 — the cost finding",
    fields: [
      { label: "produced by", value: "Pitchman" },
      { label: "renders", value: "F1 — the cost finding above" },
      { label: "method", value: "structural rendering. Selects per-path C(36), confidence bands, dominant driver from ownership_burden_projection; formats under the IT-team register; attaches source references." },
      { label: "output", value: "finding object containing the F1 sentence, supporting source references, confidence band, provenance flag" }
    ],
    depends_on: ["ownership_burden_projection"]
  },
  ownership_burden_projection: {
    name: "ownership_burden_projection",
    kind: "projection",
    kind_label: "projection — cumulative cost over horizon, per path",
    client_label: "how we projected total cost over 36 months",
    summary: "Cumulative cost over horizon, per path. Lifecycle cost integration over four cost classes, with escalation factor from amplification.",
    fields: [
      { label: "produced by", value: "the projection-execution path, binding the ownership-burden operator to the lifecycle-integration method" },
      { label: "output", value: "for each path, cumulative cost curve C(t) at monthly granularity over 36 months, with confidence bands, dominant cost driver, list of contributing cost classes" },
      { label: "method (deterministic target)", value: "lifecycle cost integration. For each cost class, build per-month cost curve from inputs. Sum across classes per month. Apply escalation factor from amplification. Numerically integrate cumulatively to produce C(t)." },
      { label: "method (LLM-substituted at demo)", value: "constrained generation under the same input contract and output schema" },
      { label: "output value (PATH_CREWAI)", value: "C(36) = $3.8M–$5.4M; bands ±40%; dominant driver = team capacity saturation + framework breaking-change rework" },
      { label: "output value (PATH_BUILD)", value: "C(36) = $4.2M–$6.1M; bands ±45%; dominant driver = full orchestration build surface + state management" }
    ],
    depends_on: ["amplification_output_PATH_CREWAI", "cascade_output_PATH_CREWAI", "saturation_output_PATH_CREWAI", "lock_in_output_PATH_CREWAI", "team_capability_signals", "financial_position_signals", "confirmed_scope", "sector_cost_overrun_reference", "sector_cost_median_reference"]
  },
  amplification_output_PATH_CREWAI: {
    name: "amplification_output_PATH_CREWAI",
    kind: "operator_output",
    kind_label: "operator output — multiplicative interaction across signal pairs",
    client_label: "how risks compound when they show up together",
    summary: "Multiplicative interaction across declared signal pairs.",
    fields: [
      { label: "produced by", value: "the operator-execution path" },
      { label: "output", value: "amplification factor (real, ≥ 1.0); list of contributing pairs" },
      { label: "method (deterministic at demo)", value: "for each declared pair, look up both signals, evaluate per-pair formula, accumulate per-pair factors. Aggregate factor = max(1.0, product of per-pair factors)" },
      { label: "declared pairs", value: "[team_capability × framework_breaking_change_rate]; [concentration_risk × absent_documentation]; [absent_AI_governance × EU_AI_Act_enforcement_proximity]" },
      { label: "output value", value: "factor = 1.4–1.8" }
    ],
    depends_on: ["team_capability_signals", "framework_signals_CrewAI"]
  },
  cascade_output_PATH_CREWAI: {
    name: "cascade_output_PATH_CREWAI",
    kind: "operator_output",
    kind_label: "operator output — sequential propagation chains",
    client_label: "how one problem can trigger downstream problems",
    summary: "Propagation chains: trigger → step → step → ultimate impact, with cumulative probability per chain.",
    fields: [
      { label: "produced by", value: "the operator-execution path" },
      { label: "output", value: "list of cascade chains" },
      { label: "method (LLM-substituted at demo)", value: "constrained generation under fixed schema. Honor invariants: chains terminate; per-step probability ≤ 1; references valid." },
      { label: "primary chain 1", value: "senior_engineer_attrition → SAP integration knowledge loss → build delays → budget overrun" },
      { label: "primary chain 2", value: "framework breaking change → production incident → team capacity diversion → cumulative slip" }
    ],
    depends_on: ["team_capability_signals", "framework_signals_CrewAI", "compliance_signals"]
  },
  saturation_output_PATH_CREWAI: {
    name: "saturation_output_PATH_CREWAI",
    kind: "operator_output",
    kind_label: "operator output — capacity-binding behavior",
    client_label: "when your team's capacity runs out",
    summary: "Capacity-binding behavior across queueing dimensions. Highest-leverage post-demo deterministic replacement target.",
    fields: [
      { label: "produced by", value: "the operator-execution path" },
      { label: "output", value: "list of saturation dimensions" },
      { label: "method (LLM-substituted at demo)", value: "constrained generation. Deterministic target uses queueing model with arrival-rate aggregated from input signals and serving capacity from capacity references." },
      { label: "output value", value: "team_capacity binds at month 6–9; concentration-knowledge dimension binds throughout (zero capacity from t=0 if senior engineer unavailable)" }
    ],
    depends_on: ["team_capability_signals", "framework_signals_CrewAI", "operational_performance_signals"]
  },
  lock_in_output_PATH_CREWAI: {
    name: "lock_in_output_PATH_CREWAI",
    kind: "operator_output",
    kind_label: "operator output — path-dependent commitment trajectory",
    client_label: "how committed you become to a path over time",
    summary: "Path-dependent commitment trajectory. Switching cost monotone non-decreasing across dimensions.",
    fields: [
      { label: "produced by", value: "the operator-execution path" },
      { label: "output", value: "lock-in dimensions; per-dimension switching cost trajectory; aggregate switching cost; exit window end" },
      { label: "method (LLM-substituted at demo)", value: "constrained generation under monotonicity invariants" },
      { label: "output value", value: "dimensions: technical (CrewAI agent patterns), knowledge (team-trained on CrewAI DSL), tooling. Switching cost rises through month 9–18." }
    ],
    depends_on: ["framework_signals_CrewAI", "team_capability_signals"]
  },
  finding_F2_capability_halflife: {
    name: "finding_F2_capability_halflife",
    kind: "finding",
    kind_label: "finding rendering — produces the capability half-life finding sentence",
    client_label: "the durability projection on your deliverable",
    summary: "The capability half-life finding rendered by Pitchman. Provenance-flagged DETERMINISTIC.",
    finding_text: "For the CrewAI path, median capability half-life is 9–12 months and surviving capability at month 36 is 6–12 percent. For the internal-build path, half-life is 14–18 months and surviving capability at month 36 is 15–22 percent.",
    finding_label: "F2 — the capability half-life finding",
    fields: [
      { label: "produced by", value: "Pitchman" },
      { label: "renders", value: "F2 — the capability half-life finding above" },
      { label: "method", value: "structural rendering. Selects per-path t_half and S(36) from capability_halflife_projection." },
      { label: "note", value: "this finding is provenance-flagged DETERMINISTIC — the underlying projection runs Weibull survival math, not LLM substitution" }
    ],
    depends_on: ["capability_halflife_projection"]
  },
  capability_halflife_projection: {
    name: "capability_halflife_projection",
    kind: "projection",
    kind_label: "projection — survival curve of deployed capability",
    client_label: "how we projected how long what gets built keeps working",
    summary: "Survival curve of deployed capability over horizon, per path. Deterministic Weibull survival computation — the demo's test case.",
    fields: [
      { label: "produced by", value: "the projection-execution path, binding the capability-halflife operator to the Weibull-survival method" },
      { label: "output", value: "for each path, S(t) at monthly granularity over 36 months, t_half, confidence bands, dominant driver" },
      { label: "method (deterministic at demo)", value: "Weibull survival. (1) derive scale from breaking_change_freq_quarterly (PATH_CREWAI) or maturity-class default (PATH_BUILD); (2) derive shape from framework_halflife_reference; (3) S(t) = exp(-(t/scale)^shape); (4) t_half = scale * (ln 2)^(1/shape); (5) bands from reference distribution variance." },
      { label: "output value (PATH_CREWAI)", value: "scale ~ 11; shape ~ 1.4; t_half = 9–12 months; S(36) = 0.06–0.12" },
      { label: "output value (PATH_BUILD)", value: "scale ~ 17; shape ~ 1.6; t_half = 14–18 months; S(36) = 0.15–0.22" },
      { label: "invariants", value: "S(t) monotone decreasing; S(0) = 1.0; t_half within reference distribution ±2σ" }
    ],
    depends_on: ["framework_signals_CrewAI", "framework_halflife_reference", "team_capability_signals"]
  },
  finding_F3_product_risk: {
    name: "finding_F3_product_risk",
    kind: "finding",
    kind_label: "finding rendering — produces the product risk finding sentence",
    client_label: "the value-delivery probability on your deliverable",
    summary: "The product risk finding rendered by Pitchman.",
    finding_text: "For the CrewAI path, probability of value delivery at 36 months is 0.12–0.18, with innovation obsolescence and technical delivery co-dominant and correlated through team capability. For the internal-build path, probability of value delivery at 36 months is 0.08–0.14, with technical delivery dominant.",
    finding_label: "F3 — the product risk finding",
    fields: [
      { label: "produced by", value: "Pitchman" },
      { label: "renders", value: "F3 — the product risk finding above" },
      { label: "method", value: "structural rendering. Selects per-path P(value delivery), dominant FM, FM correlations from product_risk_projection." }
    ],
    depends_on: ["product_risk_projection"]
  },
  product_risk_projection: {
    name: "product_risk_projection",
    kind: "projection",
    kind_label: "projection — fault-tree decomposition of value-delivery failure",
    client_label: "how we projected the odds of getting to production at 36 months",
    summary: "Fault-tree decomposition of value-delivery failure across five canonical failure modes (FM1 technical, FM2 operational, FM3 regulatory, FM4 innovation obsolescence, FM5 vendor ecosystem).",
    fields: [
      { label: "produced by", value: "the projection-execution path, binding the product-risk operator to the PRA fault-tree method" },
      { label: "output", value: "per-path fault tree with FM1–FM5 probability bands, dominant FM, FM correlation matrix, root P(value delivery at horizon) = 1 − P(failure)" },
      { label: "method (deterministic target)", value: "PRA fault-tree composition with declared correlation structure. P(value delivery) = 1 − root." },
      { label: "method (LLM-substituted at demo)", value: "constrained generation under fault-tree schema and PR-I1–I3 invariants" },
      { label: "output value (PATH_CREWAI)", value: "FM1 0.38–0.46; FM3 0.22–0.31; FM4 0.41–0.52; FM1–FM4 correlated through team capability + framework stability; dominant FM = FM4; P(value delivery 36) = 0.12–0.18" },
      { label: "output value (PATH_BUILD)", value: "FM1 0.58–0.68; FM2 0.35–0.44; FM3 0.28–0.36; FM4 0.15–0.24; dominant FM = FM1; P(value delivery 36) = 0.08–0.14" }
    ],
    depends_on: ["cascade_output_PATH_CREWAI", "lock_in_output_PATH_CREWAI", "capability_halflife_projection", "compliance_signals", "sector_failure_reference"]
  },
  finding_F4_reversibility: {
    name: "finding_F4_reversibility",
    kind: "finding",
    kind_label: "finding rendering — produces the reversibility finding sentence",
    client_label: "the exit-window projection on your deliverable",
    summary: "The reversibility finding rendered by Pitchman.",
    finding_text: "For the CrewAI path, exit window remains viable through approximately month 18–24 via the documented CrewAI→LangGraph migration. For the internal-build path, exit window closes around month 12–18 because reversal cost rises steeply once Marco's institutional knowledge is encoded into the built system.",
    finding_label: "F4 — the reversibility finding",
    fields: [
      { label: "produced by", value: "Pitchman" },
      { label: "renders", value: "F4 — the reversibility finding above" },
      { label: "method", value: "structural rendering. Selects per-path V_option(t), t_critical, exercise_window from reversibility_projection." }
    ],
    depends_on: ["reversibility_projection"]
  },
  reversibility_projection: {
    name: "reversibility_projection",
    kind: "projection",
    kind_label: "projection — real-options valuation of mid-build exit",
    client_label: "how we projected how long you can change course",
    summary: "Real-options valuation of mid-build exit. The optionality to exit the path treated as an instrument that decays with commitment.",
    fields: [
      { label: "produced by", value: "the projection-execution path, binding the reversibility operator to the real-options method" },
      { label: "output", value: "per-path V_option(t) curve over horizon; t_critical; recommended exercise timing window; narrative basis" },
      { label: "method (deterministic target)", value: "real-options valuation. Volatility σ derived from shape of capability_halflife_projection's survival curve. Strike K = sunk_cost + recovery_cost. Underlying = lock_in_output's aggregate switching-cost curve. Compute V_option(t) using Black-Scholes-style formulation." },
      { label: "method (LLM-substituted at demo)", value: "constrained generation under REV-I1–I2 invariants" },
      { label: "output value (PATH_CREWAI)", value: "V_option(0) Low–Moderate; t_critical = month 18–24; exercise window: by month 9 if exit signals emerge. Basis: CrewAI→LangGraph migration is documented industry pattern (3–6 month rework)." },
      { label: "output value (PATH_BUILD)", value: "V_option(0) Low; t_critical = month 12–18; exercise window: by month 6 if team attrition signals emerge. Basis: build accumulates institutional knowledge unrecoverable on attrition." }
    ],
    depends_on: ["lock_in_output_PATH_CREWAI", "capability_halflife_projection", "team_capability_signals"]
  },
  finding_F5_framing: {
    name: "finding_F5_framing",
    kind: "finding",
    kind_label: "finding rendering — produces the framing finding sentence",
    client_label: "the framing concern surfaced on your deliverable",
    summary: "The framing finding rendered by Pitchman. Cross-chain composition finding.",
    finding_text: "The cross-signal pattern (PayStream financial stress, BradCorp team capability gap, manufacturing-sector base rates) suggests the BUY-vs-BUILD framing may not be the correct frame. Vendor replacement with a Tier 1 or Tier 2 established payments vendor is not currently in scope; resolution of this question would materially change the assessment.",
    finding_label: "F5 — the framing finding",
    fields: [
      { label: "produced by", value: "Pitchman" },
      { label: "renders", value: "F5 — the framing finding above" },
      { label: "method", value: "structural rendering. Selects the surfaced frame-deltas from delta_table." }
    ],
    depends_on: ["delta_table"]
  },
  delta_table: {
    name: "delta_table",
    kind: "composition",
    kind_label: "composition — frame-vs-evidence comparison",
    client_label: "how we surfaced the framing concern",
    summary: "Cross-chain composition. Evaluates each candidate reframe; collects supporting and opposing evidence; surfaces frame-deltas where supporting strength exceeds threshold.",
    fields: [
      { label: "produced by", value: "the composition-execution path" },
      { label: "output", value: "list of frame-deltas with client-stated frame, candidate reframe, supporting evidence, opposing evidence, named open solicitations, suggested redirect template" },
      { label: "method (deterministic, rule-driven)", value: "evaluate each candidate reframe declared in the operator's reframe rule set. For each candidate, collect supporting and opposing evidence by querying the projections and signals. If supporting_strength > threshold, add reframe with source references." },
      { label: "output value (BradCorp)", value: "1 frame-delta surfaced. client_stated_frame = BUY_vs_BUILD. candidate_reframe = VENDOR_REPLACEMENT (move to Tier 1/2 established payments vendor). supporting evidence: vendor_health_signals show PayStream financial-stress pattern; ownership_burden_projection shows both build paths exceed budget by 3–4x; capability_halflife shows short half-life under both paths; product_risk shows below-base-rate value-delivery probability; sector reference shows 3–6 month switching duration. opposing evidence: none identified. open_solicitation: 'Is Tier 1 or Tier 2 vendor replacement in scope?' suggested_redirect_template: vendor_comparison_v1." }
    ],
    depends_on: ["confirmed_scope", "ownership_burden_projection", "capability_halflife_projection", "product_risk_projection", "reversibility_projection", "framework_signals_LangGraph", "vendor_health_signals"]
  },
  team_capability_signals: {
    name: "team_capability_signals",
    kind: "leaf_enterprise",
    kind_label: "leaf — enterprise signal cluster (team capability)",
    client_label: "the read on your team's capability",
    summary: "Enterprise data about the team. CRITICAL concentration risk: Marco holds sole SAP-payments integration knowledge.",
    fields: [
      { label: "produced by", value: "the enterprise-intake path / HRIS connector (hand-authored at demo)" },
      { label: "team_size", value: '{ value: 3, breakdown: "Marco (senior, lead), Priya (mid Python), James (junior)" }' },
      { label: "ai_ml_production_experience", value: "{ value: 0, note: \"No production LLM, agent framework, or ML deployment experience anywhere on team.\" }" },
      { label: "team_tenure_avg_months", value: "{ value: 12 }" },
      { label: "concentration_risk", value: '{ severity: CRITICAL, detail: "Marco holds sole knowledge for SAP–payments integration. No documentation. No redundancy." }' }
    ],
    depends_on: [],
    end_of_chain: true
  },
  financial_position_signals: {
    name: "financial_position_signals",
    kind: "leaf_enterprise",
    kind_label: "leaf — enterprise signal cluster (finances)",
    client_label: "the read on your financial position",
    summary: "Enterprise data about finances.",
    fields: [
      { label: "produced by", value: "the enterprise-intake path / Finance ERP connector (hand-authored at demo)" },
      { label: "revenue_fy2025", value: "{ value_usd: 612,000,000, source: Investor materials }" },
      { label: "internal_build_budget_estimate", value: "{ value_usd: 1,400,000, horizon_months: 14 }" },
      { label: "operational_payments_volume", value: "{ transactions_per_year: 2,400,000, suppliers: 14,200, countries: 6 }" }
    ],
    depends_on: [],
    end_of_chain: true
  },
  compliance_signals: {
    name: "compliance_signals",
    kind: "leaf_enterprise",
    kind_label: "leaf — enterprise signal cluster (compliance posture)",
    client_label: "the read on your compliance posture",
    summary: "Enterprise compliance posture. CRITICAL gap: no AI governance framework. Payments compliance entirely outsourced to PayStream.",
    fields: [
      { label: "produced by", value: "the enterprise-intake path (hand-authored at demo)" },
      { label: "ai_governance_framework", value: '{ value: null, severity: CRITICAL, detail: "No AI governance framework. No model registry, no bias testing, no AI policy." }' },
      { label: "payments_regulatory_regimes", value: "{ regimes: [PSD2, PSD3 pending, OFAC, AML, SOX, EU AI Act 2026], currently_handled_by: PayStream AG, internal_expertise: none }" }
    ],
    depends_on: [],
    end_of_chain: true
  },
  operational_performance_signals: {
    name: "operational_performance_signals",
    kind: "leaf_enterprise",
    kind_label: "leaf — enterprise signal cluster (operational throughput)",
    client_label: "the read on your operational throughput",
    summary: "Enterprise operational throughput. 2.4M transactions/yr, 14 banking integrations across 6 countries.",
    fields: [
      { label: "produced by", value: "the enterprise-intake path / ServiceNow CMDB connector (hand-authored at demo)" },
      { label: "transactions_per_year", value: "2,400,000" },
      { label: "integration_surface_count", value: "8 major touchpoints" },
      { label: "banking_country_count", value: "6 (US, UK, DE, FR, JP, AU); 14 banking integrations" }
    ],
    depends_on: [],
    end_of_chain: true
  },
  vendor_health_signals: {
    name: "vendor_health_signals",
    kind: "leaf_enterprise",
    kind_label: "leaf — enterprise signal cluster (incumbent vendor relationship)",
    client_label: "the read on PayStream's situation",
    summary: "Incumbent vendor relationship status. PayStream non-renewing Q3 2026; financial-stress pattern (Series C, burn exceeds growth).",
    fields: [
      { label: "produced by", value: "the enterprise-intake path + external-data connector (hand-authored at demo)" },
      { label: "paystream_status", value: '{ status: CONTRACT_NON_RENEWING, date: Q3 2026, sla_breaches_12mo: 3, escalation_time_increase_factor: 12, reason_stated_by_bradcorp: "service degradation" }' },
      { label: "paystream_financial_health", value: '{ stage: "Series C", burn_rate_vs_revenue_growth: "burn exceeds growth", profitability_path: "not documented", layoff_announcements: 2, interpretation: "vendor financial stress, not architectural failure" }' }
    ],
    depends_on: [],
    end_of_chain: true
  },
  framework_signals_CrewAI: {
    name: "framework_signals_CrewAI",
    kind: "leaf_external",
    kind_label: "leaf — external signal cluster (framework: CrewAI)",
    client_label: "the read on the CrewAI framework",
    summary: "External data about CrewAI. v1.14.1 (April 2026), 2.4 breaking changes/quarter, MEDIUM production readiness.",
    fields: [
      { label: "produced by", value: "the external-data connector (hand-authored at demo)" },
      { label: "release_cadence", value: '{ current_stable: "1.14.1 (2026-04-09)", breaking_change_freq_quarterly: 2.4, source: "GitHub crewAIInc/crewAI releases" }' },
      { label: "production_readiness", value: '{ assessment: MEDIUM, gaps: [limited checkpointing, no built-in monitoring, no native error recovery, recent CVE-2026-39892], typical_migration_path: "Teams outgrow CrewAI → LangGraph for production-critical parts", source: "Redwerk/NxCode/Gurusup 2026 reviews" }' },
      { label: "ecosystem_volatility", value: "{ framework_api_stability: MODERATE, capability_half_life_months_estimate: 9 }" }
    ],
    depends_on: [],
    end_of_chain: true
  },
  framework_signals_LangGraph: {
    name: "framework_signals_LangGraph",
    kind: "leaf_external",
    kind_label: "leaf — external signal cluster (framework: LangGraph, alternative-context)",
    client_label: "the read on LangGraph (used for comparison)",
    summary: "External data about LangGraph. v1.1.6 (April 2026), 1.1 breaking changes/quarter, HIGH production readiness. Consumed by delta_table for the framework-comparison axis.",
    fields: [
      { label: "produced by", value: "the external-data connector (hand-authored at demo)" },
      { label: "note", value: "BradCorp did not shortlist LangGraph; this signal is consumed by delta_table for the reframe analysis" },
      { label: "release_cadence", value: '{ current_stable: "1.1.6 (April 2026)", breaking_change_freq_quarterly: 1.1, source: "GitHub langchain-ai/langgraph releases" }' },
      { label: "production_readiness", value: '{ assessment: HIGH, strengths: [persistent checkpointing, native LangSmith observability, durable execution, deterministic state machine], gaps: [LangSmith enterprise commitment $150K+/yr, ecosystem lock-in], source: "Redwerk, NxCode, IBM, Focused Labs 2026 reviews" }' },
      { label: "ecosystem_volatility", value: "{ framework_api_stability: HIGH (post-1.0 GA), capability_half_life_months_estimate: 18 }" }
    ],
    depends_on: [],
    end_of_chain: true
  },
  framework_halflife_reference: {
    name: "framework_halflife_reference",
    kind: "leaf_reference",
    kind_label: "leaf — reference distribution (framework survival, by maturity class)",
    client_label: "the reference data we used for framework durability math",
    summary: "Curated survival distribution for framework capability half-life, parameterized by maturity class. Source for Weibull scale and shape parameters.",
    fields: [
      { label: "produced by", value: "the curated reference library" },
      { label: "entry_id", value: "FRAMEWORK_CAPABILITY_HALFLIFE" },
      { label: "kind", value: "survival_curve (Weibull family)" },
      { label: "parameters by maturity class", value: "frontier_adjacent: scale~9, shape~1.4. mature_post_1_0: scale~18, shape~1.6. stable_library: scale~36, shape~2.0." },
      { label: "applicability_predicate", value: "subject_kind == FrameworkSubject" }
    ],
    depends_on: [],
    end_of_chain: true
  },
  sector_cost_overrun_reference: {
    name: "sector_cost_overrun_reference",
    kind: "leaf_reference",
    kind_label: "leaf — reference distribution",
    client_label: "the reference data on manufacturing-sector cost overruns",
    summary: "Manufacturing-sector internal-build overrun base rate: 72% exceed 150% of stated budget.",
    fields: [
      { label: "produced by", value: "the curated reference library" },
      { label: "entry_id", value: "MFG_INTERNAL_BUILD_OVERRUN_2026" },
      { label: "value", value: "{ proportion: 0.72, CI95: [0.68, 0.76] }" },
      { label: "applicability_predicate", value: "sector == MANUFACTURING AND decision_type == INTERNAL_BUILD" },
      { label: "source", value: "S&P Global Market Intelligence 2025" }
    ],
    depends_on: [],
    end_of_chain: true
  },
  sector_cost_median_reference: {
    name: "sector_cost_median_reference",
    kind: "leaf_reference",
    kind_label: "leaf — reference distribution",
    client_label: "the reference data on manufacturing-sector payments-build costs",
    summary: "Manufacturing-sector payments-build cost median: $3.2M–$4.8M over 24–30 months.",
    fields: [
      { label: "produced by", value: "the curated reference library" },
      { label: "entry_id", value: "MFG_PAYMENTS_BUILD_COST_MEDIAN" },
      { label: "value", value: "{ median: $3.2M–$4.8M, horizon_months: 24–30 }" },
      { label: "applicability_predicate", value: "sector == MANUFACTURING AND domain == PAYMENTS AND decision_type == INTERNAL_BUILD" },
      { label: "source", value: "Flyvbjerg reference class; sector industry analyses 2025–2026" }
    ],
    depends_on: [],
    end_of_chain: true
  },
  sector_failure_reference: {
    name: "sector_failure_reference",
    kind: "leaf_reference",
    kind_label: "leaf — reference distribution",
    client_label: "the reference data on manufacturing-sector AI initiative outcomes",
    summary: "Manufacturing-sector AI initiative abandonment rate: 62% abandoned within 24 months.",
    fields: [
      { label: "produced by", value: "the curated reference library" },
      { label: "entry_id", value: "MFG_AI_INITIATIVE_ABANDONMENT_24MO" },
      { label: "value", value: "{ proportion: 0.62 }" },
      { label: "applicability_predicate", value: "sector == MANUFACTURING AND domain == AI_INITIATIVE" },
      { label: "source", value: "S&P Global Market Intelligence 2025" }
    ],
    depends_on: [],
    end_of_chain: true
  },
  confirmed_scope: {
    name: "confirmed_scope",
    kind: "leaf_scope",
    kind_label: "leaf — conformed engagement scope",
    client_label: "the scope we framed from your message",
    summary: "The engagement-defining object. Conformed by Canonizer from intake_message. Drives deliverable_template selection.",
    fields: [
      { label: "produced by", value: "Canonizer (stubbed at demo — hand-authored)" },
      { label: "decision_type", value: "BUY_vs_BUILD" },
      { label: "alternatives", value: "[PATH_CREWAI, PATH_BUILD]" },
      { label: "planning_horizon_months", value: "36" },
      { label: "stakeholder_audience", value: "[IT_team]" },
      { label: "constraints", value: "PayStream non-renewing Q3 2026; 3-engineer team (Marco, Priya, James); 6-country ops; payments regs; $1.4M internal budget for 14-month build" },
      { label: "incumbent_context", value: "{ vendor: PayStream AG, status: CONTRACT_NON_RENEWING, reason_likely: vendor_financial_stress }" },
      { label: "surfaced_gaps", value: "[no AI governance framework; no production LLM/agent experience on team]" }
    ],
    depends_on: ["intake_message"]
  },
  intake_message: {
    name: "intake_message",
    kind: "leaf_intake",
    kind_label: "leaf — typed wrapper of Bob's Slack message",
    client_label: "your original message as we received it",
    summary: "Bob Eldridge's Slack message. The originating leaf at the bottom of every chain. The pull starts here.",
    slack_message: {
      header: "BOB ELDRIDGE  •  CIO, BRADCORP  •  TUESDAY 2:22 PM  •  #rallyframe",
      text: HUMAN_ASK_TEXT_BRADCORP
    },
    fields: [
      { label: "produced by", value: "Doorman channel adapter (hand-loaded at demo)" },
      { label: "channel", value: "slack" },
      { label: "submitted_by", value: "CIO, BradCorp Inc." },
      { label: "submitted_at", value: "2026-04-15T14:22:00Z" },
      { label: "attachments", value: "[]" }
    ],
    depends_on: [],
    end_of_chain: true,
    end_of_chain_text: "END OF CHAIN — this is the originating leaf. The pull starts here. Doorman receives this message; Canonizer reads it and produces confirmed_scope; the deliverable_template is selected; Pitchman is invoked. From this single human input, every object above is computed."
  }
}

// Re-export for backward compatibility
export const NODES = NODES_BRADCORP
