import { type Node } from "./rallyframe-data"

export const HUMAN_ASK_TEXT_LABS = `Compare Snowflake and Databricks for enterprise data platform.`

// ============================================================
// DATA — Labs 26-node graph (ExoLib-only, no enterprise context)
// ============================================================
export const NODES_LABS: Record<string, Node> = {
  "intake_message": {
    name: "intake_message",
    kind: "leaf_intake",
    kind_label: "leaf — Labs request",
    client_label: "your original request",
    summary: "The Labs comparison request. The originating leaf.",
    fields: [
      { label: "produced by", value: "Doorman (Labs left-pane intake)" },
      { label: "request", value: "\"Compare Snowflake and Databricks for enterprise data platform.\"" },
      { label: "submitted_at", value: "2026-05-02" },
      { label: "mode", value: "ExoLib-only (no enterprise context)" }
    ],
    depends_on: [],
    end_of_chain: true,
    end_of_chain_text: "END OF CHAIN — this is the originating leaf. The assessment starts here."
  },

  "confirmed_scope": {
    name: "confirmed_scope",
    kind: "leaf_scope",
    kind_label: "leaf — confirmed engagement scope",
    client_label: "the scope we framed from your request",
    summary: "Conformed by Canonizer. Drives template selection and ExoLib retrieval.",
    fields: [
      { label: "produced by", value: "Canonizer" },
      { label: "decision_type", value: "VENDOR_VS_VENDOR" },
      { label: "alternatives", value: "[Snowflake Inc., Databricks Inc.]" },
      { label: "planning_horizon_months", value: "36" },
      { label: "scope_includes", value: "AI platform dimension (Cortex AI vs Mosaic ML) per user confirmation" },
      { label: "subjects_activated", value: "2 Vendor, 2 Technology, 3 Talent, 2 Trend" },
      { label: "mode", value: "ExoLib-only — no EntEco signal types activated" }
    ],
    depends_on: ["intake_message"]
  },

  "finding_F1_cost": {
    name: "finding_F1_cost",
    kind: "finding",
    kind_label: "finding — cost trajectory comparison",
    client_label: "the cost projection in your deliverable",
    summary: "Cost trajectory finding rendered by Pitchman.",
    finding_text: "Snowflake path projects $3.8M–$4.6M cumulative. Databricks path projects $3.2M–$3.9M. Snowflake's consumption model produces accelerating cost; Databricks' commitment model is lower but trades savings for switching cost. Both carry 28–34% talent pool premium.",
    finding_label: "F1 — cost trajectory",
    fields: [
      { label: "produced by", value: "Pitchman" },
      { label: "method", value: "structural rendering from ownership_burden_projection" }
    ],
    depends_on: ["ownership_burden_projection"]
  },

  "finding_F2_halflife": {
    name: "finding_F2_halflife",
    kind: "finding",
    kind_label: "finding — capability half-life comparison",
    client_label: "the half-life projection in your deliverable",
    summary: "Capability half-life finding rendered by Pitchman.",
    finding_text: "Databricks core half-life: 62 months. Snowflake core half-life: 45 months (cascade-adjusted). At 36 months, Databricks retains 81% survival vs Snowflake's 68%. Differential driven by paradigm alignment.",
    finding_label: "F2 — capability half-life",
    fields: [
      { label: "produced by", value: "Pitchman" },
      { label: "method", value: "structural rendering from capability_halflife_projection" }
    ],
    depends_on: ["capability_halflife_projection"]
  },

  "finding_F3_displacement": {
    name: "finding_F3_displacement",
    kind: "finding",
    kind_label: "finding — competitive displacement",
    client_label: "the displacement finding in your deliverable",
    summary: "Competitive displacement finding rendered by Pitchman.",
    finding_text: "Snowflake is subject to an active displacement cascade from Databricks. Severity 0.42, trajectory worsening. Revenue growth differential propagates through workforce signals with 9-month lag. Two phase transitions monitored: NRR crossing 1.15 at ~month 14, Glassdoor crossing 3.2 at ~month 20.",
    finding_label: "F3 — competitive displacement",
    fields: [
      { label: "produced by", value: "Pitchman" },
      { label: "method", value: "structural rendering from displacement_cascade_output + phase transition monitors" }
    ],
    depends_on: ["displacement_cascade_output"]
  },

  "finding_F4_talent": {
    name: "finding_F4_talent",
    kind: "finding",
    kind_label: "finding — shared talent pool saturation",
    client_label: "the talent saturation finding in your deliverable",
    summary: "Talent pool saturation finding rendered by Pitchman.",
    finding_text: "Both vendors draw from a 60–65% fungible talent pool. Combined demand exceeds supply by 6 pts/yr. Projected: 28–34% cumulative compensation premium, +18–24 day time-to-fill extension over 36 months. Affects both paths equally.",
    finding_label: "F4 — talent pool saturation",
    fields: [
      { label: "produced by", value: "Pitchman" },
      { label: "method", value: "structural rendering from talent_saturation_output" }
    ],
    depends_on: ["talent_saturation_output"]
  },

  "finding_F5_risk": {
    name: "finding_F5_risk",
    kind: "finding",
    kind_label: "finding — product risk comparison",
    client_label: "the risk decomposition in your deliverable",
    summary: "Product risk finding rendered by Pitchman.",
    finding_text: "Snowflake total P(failure) at 36 months: 57%. Databricks: 47%. Gap dominated by platform obsolescence (28% vs 19%) and ecosystem contraction (12% vs 6%). Talent risk nearly identical (~20–22%) from shared pool.",
    finding_label: "F5 — product risk",
    fields: [
      { label: "produced by", value: "Pitchman" },
      { label: "method", value: "structural rendering from product_risk_projection" }
    ],
    depends_on: ["product_risk_projection"]
  },

  "ownership_burden_projection": {
    name: "ownership_burden_projection",
    kind: "projection",
    kind_label: "projection — cumulative cost over horizon, per path",
    client_label: "how we projected total cost over 36 months",
    summary: "Lifecycle cost integration over cost classes with interaction terms from pricing-ecosystem amplification and talent saturation.",
    fields: [
      { label: "produced by", value: "the projection-execution path, binding the ownership-burden operator to the lifecycle-integration method" },
      { label: "method", value: "lifecycle cost integration. C(t) = ∫ [m(s) + r(s) + I_amp(s) + I_sat(s)] ds. m(s) = base platform cost; r(s) = talent cost rate; I_amp = pricing-ecosystem amplification contribution; I_sat = talent saturation premium." },
      { label: "method status", value: "HOUDINI-mediated (LLM-substituted at demo)" },
      { label: "output (SNOWFLAKE)", value: "C(36) = $3.8M–$4.6M; central $4.2M; bands ±14% widening; dominant driver = consumption × price rise" },
      { label: "output (DATABRICKS)", value: "C(36) = $3.2M–$3.9M; central $3.5M; bands ±10%; dominant driver = talent inflation + commitment ratchet" }
    ],
    depends_on: ["pricing_amplification_output", "talent_saturation_output", "snowflake_vendor_record", "databricks_vendor_record", "talent_market_record", "cost_overrun_base_rates"]
  },

  "capability_halflife_projection": {
    name: "capability_halflife_projection",
    kind: "projection",
    kind_label: "projection — Weibull survival per path",
    client_label: "how we computed the survival curves",
    summary: "Weibull survival function S(t) = exp(-(t/η)^β) per platform, modulated by displacement cascade.",
    fields: [
      { label: "produced by", value: "the projection-execution path, binding the capability-half-life operator to the Weibull method" },
      { label: "method", value: "Weibull survival. S(t) = exp(-(t/η)^β). Half-life t½ = η·(ln 2)^(1/β)." },
      { label: "SNOWFLAKE core", value: "β=1.8, η=65 (cascade-adjusted from 72), t½=45mo, S(36)=0.68" },
      { label: "DATABRICKS core", value: "β=2.0, η=84, t½=62mo, S(36)=0.81" },
      { label: "AI/ML extension (both)", value: "β=2.5, η=30–36, t½=25–30mo — no significant differential" },
      { label: "calibration", value: "RefLib FRAMEWORK_CAPABILITY_HALFLIFE per category; displacement cascade modulates SNOW η by −10%" }
    ],
    depends_on: ["displacement_cascade_output", "snowflake_tech_record", "databricks_tech_record", "capability_halflife_base_rates"]
  },

  "product_risk_projection": {
    name: "product_risk_projection",
    kind: "projection",
    kind_label: "projection — PRA fault tree, per path",
    client_label: "how we decomposed failure probability",
    summary: "PRA fault tree composition. P_failure = 1 - Π(1 - P_i) across 5 failure modes.",
    fields: [
      { label: "produced by", value: "the projection-execution path, binding the product-risk operator to the PRA fault-tree method" },
      { label: "method", value: "P_failure(t) = 1 - Π(1 - P_i(t)). Per-mode probability = RefLib base rate × (1 + α·interaction_severity)." },
      { label: "SNOWFLAKE P_failure(36)", value: "0.57 (FM1:4%, FM2:28%, FM3:22%, FM4:15%, FM5:12%)" },
      { label: "DATABRICKS P_failure(36)", value: "0.47 (FM1:6%, FM2:19%, FM3:20%, FM4:8%, FM5:6%)" },
      { label: "dominant differential", value: "FM2 platform obsolescence (from T2 half-life gap) + FM5 ecosystem contraction (from displacement cascade + open-source floor)" }
    ],
    depends_on: ["displacement_cascade_output", "talent_saturation_output", "capability_halflife_projection", "snowflake_vendor_record", "databricks_vendor_record", "cost_overrun_base_rates"]
  },

  "displacement_cascade_output": {
    name: "displacement_cascade_output",
    kind: "operator_output",
    kind_label: "operator output — competitive displacement cascade",
    client_label: "the displacement cascade mechanics",
    summary: "Exponential delay-cascade: Databricks' sustained growth advantage propagates through Snowflake's ecosystem.",
    fields: [
      { label: "produced by", value: "the displacement cascade operator (ExoLib × ExoLib interaction)" },
      { label: "interaction_type", value: "CASCADE" },
      { label: "method", value: "exponential delay-cascade. D(t) = Σ [α^j · f(ΔG, t - j·τ)] where ΔG = growth differential, τ = propagation delay, α = attenuation" },
      { label: "severity (current)", value: "0.42" },
      { label: "trajectory", value: "WORSENING — [0.42, 0.48, 0.53, 0.57, 0.60, 0.62] at 6-month steps" },
      { label: "threshold_status", value: "APPROACHING (0.65 enterprise-visible threshold)" },
      { label: "growth_differential", value: "ΔG = 0.55 (DBR) - 0.29 (SNOW) = +0.26" },
      { label: "propagation_delay", value: "τ = 9 months (RefLib: VENDOR_DISPLACEMENT_DELAY)" },
      { label: "phase_transition_1", value: "NRR crossing 1.15 at ~month 14 (current: 1.27, declining ~3 pts/qtr)" },
      { label: "phase_transition_2", value: "Glassdoor crossing 3.2 at ~month 20 (current: 3.6, declining ~0.08/qtr)" },
      { label: "confidence", value: "0.52 (weakest link: Databricks revenue is ESTIMATED)" }
    ],
    depends_on: ["snowflake_vendor_record", "databricks_vendor_record"]
  },

  "talent_saturation_output": {
    name: "talent_saturation_output",
    kind: "operator_output",
    kind_label: "operator output — shared talent pool saturation",
    client_label: "the talent saturation operator output",
    summary: "Queuing-theory saturation on the combined Snowflake + Databricks talent pool.",
    fields: [
      { label: "produced by", value: "the talent saturation operator (ExoLib × ExoLib interaction)" },
      { label: "interaction_type", value: "SATURATION" },
      { label: "method", value: "M/M/1 queuing. Q(U) = U/(1-U). Combined utilization U = λ_total / μ. λ_total = demand from both platforms weighted by fungibility." },
      { label: "severity (current)", value: "0.58" },
      { label: "combined_utilization_36mo", value: "0.76" },
      { label: "compensation_inflation_36mo", value: "+28–34% cumulative" },
      { label: "time_to_fill_extension", value: "+18–24 days above current median" },
      { label: "fungibility_coefficients", value: "0.65 (SNOW→DBR), 0.60 (DBR→SNOW)" },
      { label: "confidence", value: "0.62 (Lightcast data EMPIRICAL; fungibility ESTIMATED)" }
    ],
    depends_on: ["talent_market_record", "snowflake_vendor_record", "databricks_vendor_record"]
  },

  "pricing_amplification_output": {
    name: "pricing_amplification_output",
    kind: "operator_output",
    kind_label: "operator output — pricing-ecosystem amplification",
    client_label: "the pricing model interaction",
    summary: "Amplification between pricing model and ecosystem expansion. Asymmetric: consumption → cost acceleration; commitment → lock-in deepening.",
    fields: [
      { label: "produced by", value: "the pricing-ecosystem amplification operator (ExoLib × ExoLib interaction)" },
      { label: "interaction_type", value: "AMPLIFICATION" },
      { label: "SNOWFLAKE severity", value: "0.47 — consumption model × ecosystem expansion → accelerating cost" },
      { label: "DATABRICKS severity", value: "0.38 — commitment model × ecosystem expansion → deepening lock-in" },
      { label: "asymmetry", value: "Same interaction type, different consequence class per path" }
    ],
    depends_on: ["snowflake_vendor_record", "databricks_vendor_record", "trend_convergence_record"]
  },

  "snowflake_vendor_record": {
    name: "snowflake_vendor_record",
    kind: "leaf_external",
    kind_label: "leaf — external signal cluster (Snowflake Inc.)",
    client_label: "the vendor record on Snowflake",
    summary: "ExoLib Vendor Subject: Snowflake Inc. Public company. SEC EDGAR financials, Glassdoor workforce, Wayback pricing.",
    fields: [
      { label: "produced by", value: "the external-data connector (397-source inventory)" },
      { label: "revenue_annual", value: "$3.43B (FY2026). Source: SEC EDGAR. EMPIRICAL HIGH." },
      { label: "revenue_growth_yoy", value: "29%. Trajectory: DECELERATING. Source: SEC EDGAR." },
      { label: "net_revenue_retention", value: "1.27. Trajectory: DECLINING at ~3 pts/qtr. Source: SEC EDGAR + earnings call." },
      { label: "operating_margin", value: "-4%. Trajectory: IMPROVING. Source: SEC EDGAR." },
      { label: "free_cash_flow_margin", value: "26%. Source: SEC EDGAR." },
      { label: "glassdoor_rating", value: "3.6. Trend: DECLINING. Source: Glassdoor." },
      { label: "glassdoor_ceo_approval", value: "68%. Source: Glassdoor." },
      { label: "engineering_headcount_trend", value: "FLAT. Source: LinkedIn derived." },
      { label: "exec_departures_12mo", value: "3. Source: press + LinkedIn." },
      { label: "layoff_events_24mo", value: "2. Source: WARN filings." },
      { label: "pricing_model", value: "CONSUMPTION. Trajectory: RISING. Source: Wayback CDX." },
      { label: "market_share", value: "19%. Source: IDC." }
    ],
    depends_on: [],
    end_of_chain: true,
    end_of_chain_text: "END OF CHAIN — ExoLib leaf. 54 vendor financial sources (Category A), 40 vendor product sources (Category B), 23 customer/community sources (Category C) in the 397-source inventory back this record."
  },

  "databricks_vendor_record": {
    name: "databricks_vendor_record",
    kind: "leaf_external",
    kind_label: "leaf — external signal cluster (Databricks Inc.)",
    client_label: "the vendor record on Databricks",
    summary: "ExoLib Vendor Subject: Databricks Inc. Private company. PitchBook estimates, Glassdoor, GitHub open-source health.",
    fields: [
      { label: "produced by", value: "the external-data connector (397-source inventory)" },
      { label: "revenue_annual_estimate", value: "$2.4B ARR. Source: PitchBook + press. ESTIMATED MEDIUM." },
      { label: "revenue_growth_yoy", value: "55%. Trajectory: ACCELERATING. Source: PitchBook + press." },
      { label: "valuation", value: "$43B (Series I, 2023). Source: PitchBook." },
      { label: "ipo_probability_24mo", value: "55%. Source: PitchBook + market analysis." },
      { label: "glassdoor_rating", value: "4.1. Trend: STABLE. Source: Glassdoor." },
      { label: "glassdoor_ceo_approval", value: "89%. Source: Glassdoor." },
      { label: "engineering_headcount_trend", value: "GROWING. Source: LinkedIn derived." },
      { label: "pricing_model", value: "COMMITMENT. Trajectory: STABLE. Source: Wayback CDX." },
      { label: "open_source_contribution", value: "HIGH. Spark, Delta Lake, MLflow. Source: GitHub Archive." },
      { label: "market_share", value: "16%. Source: IDC." }
    ],
    depends_on: [],
    end_of_chain: true,
    end_of_chain_text: "END OF CHAIN — ExoLib leaf. Databricks is private; financial signals carry ESTIMATED provenance. The 397-source inventory provides 54 Category A sources; for private companies, PitchBook + Crunchbase Pro are the primary financial sources."
  },

  "snowflake_tech_record": {
    name: "snowflake_tech_record",
    kind: "leaf_external",
    kind_label: "leaf — external signal cluster (Snowflake Platform)",
    client_label: "the Snowflake platform data",
    summary: "ExoLib Technology Subject: Snowflake Platform.",
    fields: [
      { label: "produced by", value: "the external-data connector" },
      { label: "adoption_stage", value: "LATE_GROWTH" },
      { label: "paradigm_alignment", value: "WAREHOUSE_FIRST_WITH_LAKEHOUSE_EXTENSION" },
      { label: "research_frontier_threat", value: "0.35" },
      { label: "breaking_change_ratio", value: "0.04/quarter" },
      { label: "ecosystem_partner_count", value: "650+" }
    ],
    depends_on: [],
    end_of_chain: true,
    end_of_chain_text: "END OF CHAIN — ExoLib Technology leaf. 42 Category D sources (technology ecosystem health) back this record."
  },

  "databricks_tech_record": {
    name: "databricks_tech_record",
    kind: "leaf_external",
    kind_label: "leaf — external signal cluster (Databricks Lakehouse)",
    client_label: "the Databricks platform data",
    summary: "ExoLib Technology Subject: Databricks Lakehouse Platform.",
    fields: [
      { label: "produced by", value: "the external-data connector" },
      { label: "adoption_stage", value: "GROWTH" },
      { label: "paradigm_alignment", value: "LAKEHOUSE_NATIVE" },
      { label: "research_frontier_threat", value: "0.25" },
      { label: "spark_commit_frequency", value: "340/month. Source: GitHub API." },
      { label: "spark_contributor_count_90d", value: "89. Source: GitHub API." },
      { label: "spark_contributor_diversity_gini", value: "0.52. Source: GitHub API derived." },
      { label: "breaking_change_ratio", value: "0.07/quarter" }
    ],
    depends_on: [],
    end_of_chain: true,
    end_of_chain_text: "END OF CHAIN — ExoLib Technology leaf. Open-source signals from GH Archive on BigQuery (42 Category D sources)."
  },

  "talent_market_record": {
    name: "talent_market_record",
    kind: "leaf_external",
    kind_label: "leaf — external signal cluster (talent market)",
    client_label: "the talent market data",
    summary: "ExoLib Talent Subjects: Snowflake Eng, Databricks Eng, ML/AI Eng.",
    fields: [
      { label: "produced by", value: "the external-data connector (Lightcast + BLS)" },
      { label: "snow_eng_supply_demand", value: "0.82. Source: Lightcast." },
      { label: "dbr_eng_supply_demand", value: "0.91. Source: Lightcast." },
      { label: "mlai_eng_supply_demand", value: "0.64. Source: Lightcast." },
      { label: "mlai_comp_velocity", value: "+14%/yr. Source: Lightcast." },
      { label: "cross_platform_fungibility", value: "0.65 (SNOW→DBR), 0.60 (DBR→SNOW). Source: ESTIMATED from skill overlap." },
      { label: "combined_demand_growth", value: "14%/yr (derived from vendor revenue growth × headcount ratio)" },
      { label: "supply_growth", value: "8%/yr. Source: BLS OEWS + Lightcast." }
    ],
    depends_on: [],
    end_of_chain: true,
    end_of_chain_text: "END OF CHAIN — ExoLib Talent leaf. 26 Category G sources back this record. BLS OEWS, JOLTS, QCEW provide the free baseline; Lightcast adds granularity."
  },

  "trend_convergence_record": {
    name: "trend_convergence_record",
    kind: "leaf_external",
    kind_label: "leaf — external signal cluster (market trends)",
    client_label: "the market trend data",
    summary: "ExoLib Trend Subjects: data platform convergence, AI platform adoption.",
    fields: [
      { label: "produced by", value: "the external-data connector" },
      { label: "convergence_index", value: "0.58 (0=divergent, 1=converged). Trajectory: ACCELERATING." },
      { label: "lakehouse_adoption_rate", value: "34% of Fortune 500. Trajectory: ACCELERATING." },
      { label: "ai_platform_integration_rate", value: "41% of data platform decisions include AI as criterion." }
    ],
    depends_on: [],
    end_of_chain: true,
    end_of_chain_text: "END OF CHAIN — ExoLib Trend leaf. 28 Category K (behavioral telemetry) + 29 Category H (industry intelligence) sources."
  },

  "cost_overrun_base_rates": {
    name: "cost_overrun_base_rates",
    kind: "leaf_reference",
    kind_label: "leaf — reference distribution",
    client_label: "the reference data we drew from",
    summary: "RefLib: cost overrun distributions, project outcome base rates.",
    fields: [
      { label: "produced by", value: "the curated reference library" },
      { label: "standish_large_company_success", value: "9%. Source: Standish CHAOS." },
      { label: "mckinsey_budget_overrun", value: "45% mean. Source: McKinsey 2024." },
      { label: "flyvbjerg_cost_overrun_mean", value: "73% for large IT. Source: Flyvbjerg published." },
      { label: "data_platform_cost_overrun_median", value: "1.4x initial estimate. Source: aggregated analyst studies." }
    ],
    depends_on: [],
    end_of_chain: true,
    end_of_chain_text: "END OF CHAIN — reference distribution. 20 Category I sources (project outcome and reference-class literature)."
  },

  "capability_halflife_base_rates": {
    name: "capability_halflife_base_rates",
    kind: "leaf_reference",
    kind_label: "leaf — reference distribution",
    client_label: "the capability decay calibration data",
    summary: "RefLib: framework capability half-life distributions per technology category.",
    fields: [
      { label: "produced by", value: "the curated reference library" },
      { label: "mature_saas_category", value: "β ≈ 1.5–2.0, η ≈ 60–84 months" },
      { label: "agentic_framework_category", value: "β ≈ 3.0, η ≈ 24 months" },
      { label: "coding_agent_category", value: "β ≈ 2.5, η ≈ 36 months" },
      { label: "commodity_category", value: "β ≈ 1.0, η ≈ 120 months" }
    ],
    depends_on: [],
    end_of_chain: true,
    end_of_chain_text: "END OF CHAIN — reference distribution. Calibrated from DORA, framework release histories, and arxiv research frontier analysis."
  }
}
