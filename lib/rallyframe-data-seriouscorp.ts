import type { Node } from "./rallyframe-data"

export const HUMAN_ASK_TEXT_SERIOUSCORP = `@rallyframe — need your read before exec review next month.

Standardizing coding-agents across engineering. Today: Copilot, Cursor, Cline, some Claude Code. One contract. One control set. Done with five VPs, five conversations.

Shortlist: Copilot Enterprise vs Cursor for Business. Others ruled out.

340 engineers. 70% VS Code, 25% JetBrains (Java backend), 5% other. GitHub Enterprise shop — repos, Actions, Advanced Security. Stack: TypeScript, Python, Java monolith we're decomposing. PHI in scope — Devi (CISO) copied. 36 months. Budget $1.8–2.4M/yr fully loaded.

Read: Copilot is the safe answer on lock-in. Cursor is the right answer if agentic-coding is where this goes. I don't know which is true.

Want: real cost on each path, where each breaks for a team like ours, 36-month picture not 12. Third option — say so. Not waiting.`

// ============================================================
// DATA — SeriousCorp 28-node graph
// ============================================================
export const NODES_SERIOUSCORP: Record<string, Node> = {
  deliverable_view: {
    name: "SeriousCorp deliverable",
    kind: "deliverable",
    kind_label: "deliverable artifact rendered by Pitchman",
    client_label: "the assessment document you received",
    summary: "Five findings rendered by Pitchman against the vendor_vs_vendor_assessment_v1 template.",
    fields: [
      { label: "produced by", value: "Pitchman" },
      { label: "audience", value: "Anita Reyes (CIO, primary), Devi Krishnan (CISO, co-buyer), VPs of engineering" },
      { label: "deliverable_template", value: "vendor_vs_vendor_assessment_v1" },
      { label: "comparison subjects", value: "PATH_COPILOT (GitHub Copilot Enterprise) vs PATH_CURSOR (Cursor for Business)" },
      { label: "horizon", value: "36 months" }
    ],
    depends_on: ["finding_F1_cost", "finding_F2_capability_halflife", "finding_F3_product_risk", "finding_F4_lockin", "finding_F5_asymmetry"]
  },
  finding_F1_cost: {
    name: "finding_F1_cost",
    kind: "finding",
    kind_label: "finding rendering — cost trajectory comparison",
    client_label: "the cost projection on your deliverable",
    summary: "Cost trajectory finding rendered by Pitchman.",
    finding_text: "Cumulative cost across the 36-month horizon for the Copilot path is $2.1M to $2.7M. Cumulative cost for the Cursor path is $1.9M to $2.8M, with the upper band exiting your stated $1.8M–$2.4M envelope around month 30. Cursor's confidence band is materially wider because its pricing cycle is less predictable.",
    finding_label: "F1 — the cost trajectory finding",
    fields: [
      { label: "produced by", value: "Pitchman" },
      { label: "renders", value: "F1 — the cost trajectory finding above" },
      { label: "method", value: "structural rendering. Selects per-path C(36), confidence bands, dominant driver from ownership_burden_projection; formats under the CIO-and-CISO register; attaches source references." },
      { label: "output", value: "finding object containing the F1 sentence, supporting source references, confidence band, provenance flag" }
    ],
    depends_on: ["ownership_burden_projection"]
  },
  ownership_burden_projection: {
    name: "ownership_burden_projection",
    kind: "projection",
    kind_label: "projection — cumulative cost over horizon, per path",
    client_label: "how we projected total cost over 36 months",
    summary: "Cumulative cost over horizon, per path. Lifecycle cost integration over seven cost classes, with escalation factor on Cursor path from amplification.",
    fields: [
      { label: "produced by", value: "the projection-execution path, binding the ownership-burden operator to the lifecycle-integration method" },
      { label: "output", value: "for each path, cumulative cost curve C(t) at monthly granularity over 36 months, with confidence bands, dominant cost driver, list of contributing cost classes" },
      { label: "method (deterministic target)", value: "lifecycle cost integration. For each cost class (license, support, training, IDE-migration, productivity-impact, governance-overlay, vendor-management), build per-month cost curve from inputs. Sum across classes per month. Apply Cursor-path amplification escalation factor for the JetBrains-Java team migration cost. Numerically integrate cumulatively over 36 months to produce C(t)." },
      { label: "method (LLM-substituted at demo)", value: "constrained generation under the same input contract and output schema" },
      { label: "output value (PATH_COPILOT)", value: "C(36) = $2.1M–$2.7M; central $2.4M; bands ±~13% widening with horizon; dominant driver = governance-overlay + vendor-management" },
      { label: "output value (PATH_CURSOR)", value: "C(36) = $1.9M–$2.8M; central $2.3M; bands asymmetric (low ~17%, high ~21%); dominant driver = IDE-migration cost on JetBrains team + pricing-cycle volatility" }
    ],
    depends_on: ["amplification_output_PATH_CURSOR", "saturation_output_BOTH", "team_capability_signals", "ide_distribution_signals", "vendor_relationship_current_signals", "github_copilot_enterprise_record", "cursor_anysphere_record", "developer_tool_standardization_base_rates"]
  },
  amplification_output_PATH_CURSOR: {
    name: "amplification_output_PATH_CURSOR",
    kind: "operator_output",
    kind_label: "operator output — superlinear coupling on the Cursor path",
    client_label: "how risks compound when they show up together",
    summary: "Multiplicative interaction across declared signal pairs. Fires only on PATH_CURSOR.",
    fields: [
      { label: "produced by", value: "the operator-execution path" },
      { label: "output", value: "amplification factor (real, ≥ 1.0); list of contributing pairs" },
      { label: "method (deterministic at demo)", value: "for each declared pair, look up both signals, evaluate per-pair formula, accumulate per-pair factors. Aggregate factor = max(1.0, product of per-pair factors)" },
      { label: "declared pair", value: "(ide_distribution: 25% JetBrains population) × (cursor_anysphere: VS-Code-only IDE coverage)" },
      { label: "severity", value: "0.65 — HIGH on path-conditional scale" },
      { label: "trajectory", value: "ACCELERATING through month 12, then stabilizing as either the JetBrains team migrates or accepts the productivity gap" },
      { label: "output value", value: "factor = 1.3–1.6 on Cursor-path cost trajectory; concentrated in months 0–12" }
    ],
    depends_on: ["ide_distribution_signals", "cursor_anysphere_record", "architecture_state_signals"]
  },
  cascade_output_PATH_CURSOR: {
    name: "cascade_output_PATH_CURSOR",
    kind: "operator_output",
    kind_label: "operator output — vendor-stability cascade through dependent systems",
    client_label: "how one vendor problem can trigger downstream problems",
    summary: "Propagation chains originating in Cursor vendor-stability signal. Fires only on PATH_CURSOR.",
    fields: [
      { label: "produced by", value: "the operator-execution path" },
      { label: "output", value: "list of cascade chains with cumulative probability per chain" },
      { label: "method (LLM-substituted at demo)", value: "constrained generation under fixed schema. Honor invariants: chains terminate; per-step probability ≤ 1; references valid." },
      { label: "origin signal", value: "cursor_anysphere_record: vendor financial stability profile" },
      { label: "primary chain", value: "vendor financial stress → reduced product investment → competitive position weakens → renewal leverage falls → forced switch under unfavorable conditions" },
      { label: "severity", value: "0.55 — MODERATE-HIGH on path-conditional scale" },
      { label: "trajectory", value: "STABLE through month 18, then potentially ACCELERATING if vendor financial signals deteriorate" }
    ],
    depends_on: ["cursor_anysphere_record", "vendor_relationship_current_signals"]
  },
  saturation_output_BOTH: {
    name: "saturation_output_BOTH",
    kind: "operator_output",
    kind_label: "operator output — change-management capacity saturation",
    client_label: "when your platform team's capacity runs out",
    summary: "Capacity-binding behavior across change-management dimensions. Fires on both paths; the path choice does not dominantly affect change-management saturation.",
    fields: [
      { label: "produced by", value: "the operator-execution path" },
      { label: "output", value: "list of saturation dimensions with utilization projections" },
      { label: "method (LLM-substituted at demo)", value: "constrained generation. Deterministic target uses queueing model with arrival-rate aggregated from input signals and serving capacity from capacity references." },
      { label: "load components", value: "training surface, IDE-configuration surface, governance-control deployment, security-tooling integration, vendor-management onboarding" },
      { label: "capacity ceiling", value: "platform engineering team currently at ~70% utilization on existing initiatives (notably the Java monolith decomposition)" },
      { label: "output value", value: "utilization 85–92% during months 0–6 (rollout), recovers to ~75% by month 9; past 90% utilization, monolith decomposition slows by an estimated 15–25%" },
      { label: "severity", value: "0.45 — MODERATE on both paths" }
    ],
    depends_on: ["team_capability_signals", "operational_performance_signals", "architecture_state_signals"]
  },
  lock_in_output_BOTH: {
    name: "lock_in_output_BOTH",
    kind: "operator_output",
    kind_label: "operator output — commitment deepening per path",
    client_label: "how committed you become to each vendor over time",
    summary: "Path-dependent commitment trajectory with materially different shapes per path.",
    fields: [
      { label: "produced by", value: "the operator-execution path" },
      { label: "output", value: "lock-in dimensions; per-dimension switching cost trajectory; aggregate switching cost; reversibility window end" },
      { label: "method (LLM-substituted at demo)", value: "constrained generation under monotonicity invariants" },
      { label: "Copilot path lock-in dimensions", value: "(1) GitHub Enterprise depth (already chosen; marginal lock-in small), (2) Microsoft AI-stack alignment, (3) GitHub Actions / Advanced Security continuity" },
      { label: "Cursor path lock-in dimensions", value: "(1) Cursor-specific IDE features (rules, agent workflows, custom commands), (2) prompt-engineering and chat-history infrastructure (no portability standard), (3) social fabric — engineers trained on Cursor's specific UX" },
      { label: "aggregate switching cost at month 24", value: "Copilot: ~$220K. Cursor: ~$680K." },
      { label: "severity", value: "Copilot 0.30 (LOW-MODERATE; incremental on chosen position). Cursor 0.65 (MODERATE-HIGH; net-new, grows convexly)." },
      { label: "t_critical (per path)", value: "Copilot: not action-forcing within horizon. Cursor: month 18–22." }
    ],
    depends_on: ["github_copilot_enterprise_record", "cursor_anysphere_record", "vendor_relationship_current_signals"]
  },
  finding_F2_capability_halflife: {
    name: "finding_F2_capability_halflife",
    kind: "finding",
    kind_label: "finding rendering — capability half-life comparison",
    client_label: "the durability projection on your deliverable",
    summary: "Capability half-life finding rendered by Pitchman. Provenance-flagged DETERMINISTIC.",
    finding_text: "For the Copilot path, median capability half-life is 18–24 months and surviving capability at month 36 is 10–14 percent. For the Cursor path, half-life is 9–12 months and surviving capability at month 36 is 4–8 percent.",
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
    client_label: "how we projected how long what gets adopted keeps working",
    summary: "Survival curve of deployed capability over horizon, per path. Deterministic Weibull survival computation.",
    fields: [
      { label: "produced by", value: "the projection-execution path, binding the capability-halflife operator to the Weibull-survival method" },
      { label: "output", value: "for each path, S(t) at monthly granularity over 36 months, t_half, confidence bands, dominant decay driver" },
      { label: "method (deterministic at demo)", value: "Weibull survival. (1) derive scale λ from breaking_change_freq_quarterly and roadmap_predictability per vendor; (2) derive shape β from category-level paradigm-volatility prior; (3) S(t) = exp(-(t/λ)^β); (4) t_half = λ·(ln 2)^(1/β); (5) bands from category-level reference distribution variance." },
      { label: "output value (PATH_COPILOT)", value: "β ≈ 1.6 (mild wear-out); λ ≈ 26.6; t_half = 18–24 months central 21; S(36) = 0.10–0.14" },
      { label: "output value (PATH_CURSOR)", value: "β ≈ 1.3; λ ≈ 14.6; t_half = 9–12 months central 11; S(36) = 0.04–0.08" }
    ],
    depends_on: ["coding_agent_category_record", "github_copilot_enterprise_record", "cursor_anysphere_record"]
  },
  finding_F3_product_risk: {
    name: "finding_F3_product_risk",
    kind: "finding",
    kind_label: "finding rendering — failure mode decomposition",
    client_label: "where each path is most likely to break",
    summary: "Five canonical failure modes scored as probability ranges over 36 months.",
    finding_text: "Copilot path's largest failure exposure is capability lag at 35–50% (the field moving past the GitHub roadmap). Cursor path's largest failure exposure is IDE-fit failure at 35–50%, driven entirely by your 25% JetBrains-Java population — a SeriousCorp-specific risk, not a Cursor-general one.",
    finding_label: "F3 — the failure-mode finding",
    fields: [
      { label: "produced by", value: "Pitchman" },
      { label: "renders", value: "F3 — the failure-mode finding above" },
      { label: "method", value: "structural rendering. Selects per-path probability ranges per failure mode from product_risk_projection." }
    ],
    depends_on: ["product_risk_projection"]
  },
  product_risk_projection: {
    name: "product_risk_projection",
    kind: "projection",
    kind_label: "projection — failure mode probability composition",
    client_label: "how we projected the probability of each failure mode",
    summary: "PRA fault-tree decomposition. Five failure modes per path, each scored as a probability range over 36 months.",
    fields: [
      { label: "produced by", value: "the projection-execution path, binding the product-risk operator to the PRA fault-tree method" },
      { label: "output", value: "per-path probability range (low/central/high) for each of five failure modes; total path-level value-delivery probability" },
      { label: "method (deterministic target)", value: "PRA fault-tree decomposition. Five failure modes: capability lag, vendor stability, regulatory exposure, team adoption, IDE-fit failure. For each mode and each path, compute marginal probability over 36 months." },
      { label: "Copilot path failure modes", value: "capability lag 35–50% (central 42%); vendor stability 5–10% (7%); regulatory exposure 10–20% (15%); team adoption 15–25% (20%); IDE-fit failure 5–10% (7%)" },
      { label: "Cursor path failure modes", value: "capability lag 15–25% (20%); vendor stability 25–40% (32%); regulatory exposure 20–35% (27%); team adoption 20–35% (27%); IDE-fit failure 35–50% (42%) — driven by JetBrains-Java pop" },
      { label: "Combined probability of standardization holding at 36 months", value: "Copilot path: 28–42%. Cursor path: 12–22%." }
    ],
    depends_on: ["amplification_output_PATH_CURSOR", "cascade_output_PATH_CURSOR", "capability_halflife_projection", "governance_signals", "data_estate_phi_signals", "developer_tool_standardization_base_rates", "cursor_anysphere_record", "github_copilot_enterprise_record"]
  },
  finding_F4_lockin: {
    name: "finding_F4_lockin",
    kind: "finding",
    kind_label: "finding rendering — lock-in trajectory comparison",
    client_label: "how the two lock-in shapes differ",
    summary: "Lock-in trajectory finding rendered by Pitchman.",
    finding_text: "Copilot deepens existing GitHub Enterprise lock-in (which you have already chosen); marginal lock-in is small and reversibility windows stay open beyond month 30. Cursor creates net-new dependency on a Series C single-product company; aggregate switching cost grows convexly to ~$680K by month 24, with reversibility window closing around month 18–22.",
    finding_label: "F4 — the lock-in finding",
    fields: [
      { label: "produced by", value: "Pitchman" },
      { label: "renders", value: "F4 — the lock-in finding above" },
      { label: "method", value: "structural rendering. Selects per-path lock-in dimensions, switching costs, and t_critical from lock_in_output_BOTH and reversibility_projection." }
    ],
    depends_on: ["lock_in_output_BOTH", "reversibility_projection"]
  },
  reversibility_projection: {
    name: "reversibility_projection",
    kind: "projection",
    kind_label: "projection — real-options valuation of switching",
    client_label: "how we projected how long you can change course",
    summary: "Real-options valuation. The optionality to exit the chosen path treated as an instrument that decays with commitment.",
    fields: [
      { label: "produced by", value: "the projection-execution path, binding the reversibility operator to the real-options method" },
      { label: "output", value: "per-path V_option(t) curve over horizon; t_critical; recommended exercise timing window; narrative basis" },
      { label: "method (deterministic target)", value: "real-options valuation. Volatility σ derived from shape of capability_halflife_projection's survival curve. Strike K = sunk cost + recovery cost. Underlying = lock_in_output's aggregate switching-cost curve. Compute V_option(t) using Black-Scholes-style formulation." },
      { label: "method (LLM-substituted at demo)", value: "constrained generation under reversibility invariants" },
      { label: "output value (PATH_COPILOT)", value: "V_option declines slowly. t_critical: month 30+. Reversibility window: stays open through horizon." },
      { label: "output value (PATH_CURSOR)", value: "V_option declines faster. t_critical: month 18–22. Driven by Series C company exit-event probability and absence of an IDE portability story." }
    ],
    depends_on: ["lock_in_output_BOTH", "capability_halflife_projection", "ownership_burden_projection"]
  },
  finding_F5_asymmetry: {
    name: "finding_F5_asymmetry",
    kind: "finding",
    kind_label: "finding rendering — the asymmetry finding (load-bearing)",
    client_label: "the asymmetry concern surfaced on your deliverable",
    summary: "The asymmetry finding rendered by Pitchman. Cross-chain composition finding — the load-bearing one for this engagement.",
    finding_text: "The cross-signal pattern (IDE distribution, Cursor's VS-Code-only coverage, Java monolith senior-engineer concentration, agent-capability asymmetry across language stacks) surfaces that the right answer for your VS-Code-TypeScript engineers is not the same as the right answer for your JetBrains-Java engineers. Standardizing on either path forces a productivity gap on roughly half of senior engineering time. The honest right answer — Copilot org-wide PLUS a defined Cursor allowance for senior TS/Python product engineering teams — violates your stated 'one contract' constraint. We don't recommend you violate it. We surface what holding it costs you.",
    finding_label: "F5 — the asymmetry finding (load-bearing)",
    fields: [
      { label: "produced by", value: "Pitchman" },
      { label: "renders", value: "F5 — the asymmetry finding above" },
      { label: "method", value: "structural rendering. Selects the surfaced asymmetry decomposition from delta_table." }
    ],
    depends_on: ["delta_table"]
  },
  delta_table: {
    name: "delta_table",
    kind: "composition",
    kind_label: "composition — frame-vs-evidence comparison",
    client_label: "how we surfaced the asymmetry concern",
    summary: "Cross-chain composition. Evaluates segmentation hypotheses across the engineering org; collects supporting and opposing evidence; surfaces frame-deltas where supporting strength exceeds threshold.",
    fields: [
      { label: "produced by", value: "the composition-execution path" },
      { label: "output", value: "list of frame-deltas with client-stated frame, candidate reframe, supporting evidence, opposing evidence, named open solicitations, suggested redirect template" },
      { label: "method (deterministic, rule-driven)", value: "evaluate each candidate segmentation declared in the operator's reframe rule set. For each candidate, collect supporting and opposing evidence by querying the projections and signals. If supporting_strength > threshold, add reframe with source references." },
      { label: "output value (SeriousCorp)", value: "1 frame-delta surfaced. client_stated_frame = SINGLE_VENDOR_STANDARDIZATION (one contract). candidate_reframe = SEGMENTED_ASSIGNMENT (Copilot org-wide + Cursor allowance for senior TS/Python product teams). supporting evidence: ide_distribution_signals show 25% JetBrains population; architecture_state_signals show 47/62 senior engineers on Java monolith in IntelliJ; cursor_anysphere_record documents weaker Java refactor capability + VS-Code-only coverage; team_capability_signals show senior demand for Cursor's agent surface. opposing evidence: Anita's stated 'one contract' constraint; CISO desire for one control set; procurement preference for single contract. open_solicitation: 'Is the cost of holding the one-contract constraint worth paying given the asymmetry?' suggested_redirect_template: vendor_segmented_v1." }
    ],
    depends_on: ["confirmed_scope", "ownership_burden_projection", "capability_halflife_projection", "product_risk_projection", "ide_distribution_signals", "architecture_state_signals", "team_capability_signals", "cursor_anysphere_record"]
  },
  intake_message: {
    name: "intake_message",
    kind: "leaf_intake",
    kind_label: "leaf — typed wrapper of Anita's Slack message",
    client_label: "your original message as we received it",
    summary: "Anita Reyes's Slack message. The originating leaf at the bottom of every chain. The assessment starts here.",
    slack_message: {
      header: "ANITA REYES  •  CIO, SERIOUSCORP  •  THURSDAY 9:47 AM  •  #rallyframe",
      text: HUMAN_ASK_TEXT_SERIOUSCORP
    },
    fields: [
      { label: "produced by", value: "Doorman channel adapter (hand-loaded at demo)" },
      { label: "channel", value: "slack" },
      { label: "submitted_by", value: "CIO, SeriousCorp Inc." },
      { label: "submitted_at", value: "2026-04-24T09:47:00-04:00" },
      { label: "copied", value: "Devi Krishnan (CISO, SeriousCorp)" },
      { label: "attachments", value: "[]" }
    ],
    depends_on: [],
    end_of_chain: true,
    end_of_chain_text: "END OF CHAIN — this is the originating leaf. The assessment starts here. Doorman receives this message; Canonizer reads it and produces confirmed_scope; the deliverable_template is selected; Pitchman is invoked. From this single human input, every object above is computed."
  },
  confirmed_scope: {
    name: "confirmed_scope",
    kind: "leaf_scope",
    kind_label: "leaf — conformed engagement scope",
    client_label: "the scope we framed from your message",
    summary: "The engagement-defining object. Conformed by Canonizer from intake_message. Drives deliverable_template selection.",
    fields: [
      { label: "produced by", value: "Canonizer (stubbed at demo — hand-authored)" },
      { label: "decision_type", value: "VENDOR_VS_VENDOR" },
      { label: "alternatives", value: "[PATH_COPILOT (GitHub Copilot Enterprise), PATH_CURSOR (Cursor for Business)]" },
      { label: "planning_horizon_months", value: "36" },
      { label: "stakeholder_audience", value: "[Anita Reyes (CIO, primary), Devi Krishnan (CISO, co-buyer), VPs of Platform/Product/Data Engineering]" },
      { label: "constraints", value: "PHI handling required (HIPAA, SOC2 Type II, HITRUST in progress); GitHub Enterprise top-to-bottom incumbent; 340-engineer org; IDE distribution 70/25/5 VS Code/JetBrains/other; Java monolith decomposition active and consumes ~50% of senior eng time; budget envelope $1.8M–$2.4M/yr fully loaded; Anita has foreclosed waiting; Anita has invited a third option if it is actionable now" },
      { label: "incumbent_context", value: "{ vendor: GitHub (Microsoft), status: GITHUB_ENTERPRISE_DEEP, copilot_business_seats: ~178 today }" },
      { label: "surfaced_gaps", value: "[current per-engineer Copilot vs Cursor seat distribution; current Cursor contract terms (if any); current AI-coding-tool governance policy state; HITRUST audit timeline and any AI-assistance-specific scope]" }
    ],
    depends_on: ["intake_message"]
  },
  team_capability_signals: {
    name: "team_capability_signals",
    kind: "leaf_enterprise",
    kind_label: "leaf — enterprise signal cluster (team capability)",
    client_label: "the read on your team's capability",
    summary: "Enterprise data about your 340-engineer engineering org.",
    fields: [
      { label: "produced by", value: "the enterprise-intake path / HRIS connector (hand-authored at demo)" },
      { label: "total_engineers", value: "340" },
      { label: "senior_engineers", value: "62 (18%) — Staff+ level" },
      { label: "mid_level_engineers", value: "178 (52%)" },
      { label: "junior_engineers", value: "100 (30%)" },
      { label: "java_monolith_team_allocation", value: "47 senior + 31 mid-level engineers spend >50% of their time on the monolith decomposition. The company's hardest engineering work." },
      { label: "ai_tooling_familiarity", value: "~62% report regular use of Copilot/Cursor/Cline/Claude Code; ~22% use multiple; ~16% minimal" },
      { label: "language_proficiency", value: "TypeScript primary 41%; Python primary 28%; Java primary 24%; Other 7%. Java primary heavily concentrated in monolith decomposition team." },
      { label: "median_tenure_months", value: "31 (above market median of 26 for clinical-software)" },
      { label: "attrition_rate_12mo", value: "11% (below industry baseline of 14%)" },
      { label: "compensation_positioning", value: "P75 against market for senior; P65 for mid-level" }
    ],
    depends_on: [],
    end_of_chain: true
  },
  ide_distribution_signals: {
    name: "ide_distribution_signals",
    kind: "leaf_enterprise",
    kind_label: "leaf — enterprise signal cluster (IDE fleet)",
    client_label: "your IDE distribution as we read it",
    summary: "Distribution of IDEs across the engineering org. The load-bearing leaf for the asymmetry finding F5.",
    fields: [
      { label: "produced by", value: "the enterprise-intake path / engineering operations export (hand-authored at demo)" },
      { label: "vs_code_population", value: "238 engineers (70%). Strong fit for both Copilot and Cursor." },
      { label: "jetbrains_population", value: "85 engineers (25%). Predominantly IntelliJ IDEA Ultimate; some PyCharm Professional, DataGrip. Copilot has full JetBrains support; Cursor does not." },
      { label: "other_ide_population", value: "17 engineers (5%). Vim/Neovim, Emacs, Eclipse remnants." },
      { label: "jetbrains_team_allocation", value: "47 senior engineers (out of 62 senior total) work primarily in IntelliJ on the Java monolith. Senior-density-meets-IDE-asymmetry pattern." },
      { label: "ide_migration_historical_baseline", value: "Eclipse-to-IntelliJ migration in 2019 — 12–18% productivity hit for 90 days. Subsequent migrations opt-in only." }
    ],
    depends_on: [],
    end_of_chain: true
  },
  architecture_state_signals: {
    name: "architecture_state_signals",
    kind: "leaf_enterprise",
    kind_label: "leaf — enterprise signal cluster (codebase and platform)",
    client_label: "the codebase and platform state we read",
    summary: "Codebase and platform topology. Java monolith decomposition is the dominant engineering effort.",
    fields: [
      { label: "produced by", value: "the enterprise-intake path / GitHub Enterprise API + engineering ops" },
      { label: "repos_under_github_enterprise", value: "1,247 active repos. ~340 are PHI-touching." },
      { label: "java_monolith_state", value: "Active decomposition. ~2.4M LOC; target end-state ~40 services. Year 3 of an estimated 5-year program." },
      { label: "typescript_python_service_count", value: "~140 active services. Standard microservice topology." },
      { label: "github_actions_usage", value: "Heavy. ~92% of repos have CI workflows. ~78% deploy through GitHub Actions." },
      { label: "github_advanced_security", value: "Enabled organization-wide; secret scanning + code scanning active on all PHI-touching repos." },
      { label: "ai_assistance_governance_posture", value: "No explicit policy for AI-assistance on PHI-handling code today. Engineering operations has flagged as gap; AI-assistance policy in draft, not ratified." }
    ],
    depends_on: [],
    end_of_chain: true
  },
  data_estate_phi_signals: {
    name: "data_estate_phi_signals",
    kind: "leaf_enterprise",
    kind_label: "leaf — enterprise signal cluster (PHI handling)",
    client_label: "the PHI-handling posture we read",
    summary: "PHI handling posture across the data estate. The AI-coding-tool / PHI intersection is in HITRUST audit scope.",
    fields: [
      { label: "produced by", value: "the enterprise-intake path / data governance team" },
      { label: "phi_touching_repos", value: "~340 of 1,247 (~27%)" },
      { label: "data_classification_coverage", value: "94%; remaining 6% in active classification remediation" },
      { label: "test_data_phi_policy", value: "Synthetic only; no production PHI in dev or staging. Enforced via pre-commit hooks and runtime scans." },
      { label: "ai_assistance_and_phi", value: "No published policy on whether AI-assistance tools can be used on PHI-touching code. Devi (CISO) has flagged as HITRUST audit gap. The standardization initiative is one surface that will force this policy decision." }
    ],
    depends_on: [],
    end_of_chain: true
  },
  governance_signals: {
    name: "governance_signals",
    kind: "leaf_enterprise",
    kind_label: "leaf — enterprise signal cluster (governance and compliance)",
    client_label: "the governance and compliance posture we read",
    summary: "Governance and compliance posture. CISO reports to CIO who reports to CEO — CEO-2 enforcement modifier applies.",
    fields: [
      { label: "produced by", value: "the enterprise-intake path / Devi's intake responses" },
      { label: "hipaa", value: "Compliant; annual third-party assessment current" },
      { label: "soc2_type_ii", value: "Active; annual audit cycle, last completed Q4 2025, no material findings" },
      { label: "hitrust_csf", value: "In progress; target Q4 2026 certification. AI-coding-tool / PHI intersection is in scope." },
      { label: "ai_policy_state", value: "Draft, not ratified. Scope: employee use of generative AI tools, data-handling for prompt content, audit-trail requirements for AI-assisted code on PHI-touching repos." },
      { label: "model_registry_bias_explainability", value: "None internal. SeriousCorp does not ship AI-driven product features beyond limited research-mode tools. The AI governance gap is on the inbound side." },
      { label: "ciso_reporting_structure", value: "CISO reports to CIO who reports to CEO. CEO-2 enforcement modifier applies." }
    ],
    depends_on: [],
    end_of_chain: true
  },
  vendor_relationship_current_signals: {
    name: "vendor_relationship_current_signals",
    kind: "leaf_enterprise",
    kind_label: "leaf — enterprise signal cluster (current vendor state)",
    client_label: "the read on your current AI-coding-tool state",
    summary: "Current state of AI-coding-tool usage and contracts across the org.",
    fields: [
      { label: "produced by", value: "the enterprise-intake path / procurement + engineering ops + survey" },
      { label: "github_copilot_active_seats", value: "~178 (legacy individual subscriptions through GitHub Enterprise; org-wide license switch available, not pulled pending decision)" },
      { label: "cursor_active_seats", value: "~92 (mix of self-pay and team-purchased; concentrated in product engineering and platform teams)" },
      { label: "cline_continue_other", value: "~38 (informal, mostly individual)" },
      { label: "claude_code_workflows", value: "~22 (one team built custom integration; influence high relative to seat count)" },
      { label: "minimal_use_population", value: "~10 engineers reporting they don't use AI-assistance regularly" },
      { label: "current_contract_copilot", value: "GitHub Enterprise license includes Copilot Business at the seat level; Copilot Enterprise upgrade available with ~30 days lead. No current Copilot Enterprise contract." },
      { label: "current_contract_cursor", value: "No current company-level contract. The 92 active Cursor users are a mix of personal-pay and team-purchased seats." }
    ],
    depends_on: [],
    end_of_chain: true
  },
  financial_position_signals: {
    name: "financial_position_signals",
    kind: "leaf_enterprise",
    kind_label: "leaf — enterprise signal cluster (financial position)",
    client_label: "the financial inputs we used",
    summary: "Financial-position context.",
    fields: [
      { label: "produced by", value: "the enterprise-intake path / Finance ERP connector (hand-authored at demo)" },
      { label: "fy2025_revenue", value: "$340M" },
      { label: "profitability", value: "GAAP profitable since FY2024" },
      { label: "engineering_operating_budget", value: "Confidential; the $1.8M–$2.4M envelope for this initiative is approximately 2–3% of total engineering tooling budget" },
      { label: "budget_approval_cycle", value: "Anita has unilateral authority up to $500K/year; over that requires CFO approval. Both paths exceed unilateral threshold." }
    ],
    depends_on: [],
    end_of_chain: true
  },
  operational_performance_signals: {
    name: "operational_performance_signals",
    kind: "leaf_enterprise",
    kind_label: "leaf — enterprise signal cluster (operational throughput)",
    client_label: "the read on your operational throughput",
    summary: "Engineering throughput baseline. DORA elite-adjacent.",
    fields: [
      { label: "produced by", value: "the enterprise-intake path / CI/CD telemetry + platform team" },
      { label: "deployment_frequency", value: "Median 2.4 deploys per service per week (DORA elite-adjacent)" },
      { label: "change_failure_rate", value: "8.2% (DORA elite range)" },
      { label: "mean_time_to_recover", value: "~2.1 hours (DORA elite range)" },
      { label: "platform_engineering_team_load", value: "~70% utilization on existing initiatives; standardization rollout adds material load" }
    ],
    depends_on: [],
    end_of_chain: true
  },
  github_copilot_enterprise_record: {
    name: "github_copilot_enterprise_record",
    kind: "leaf_external",
    kind_label: "leaf — external signal cluster (vendor: GitHub Copilot Enterprise)",
    client_label: "the vendor record on Copilot Enterprise",
    summary: "External data about GitHub Copilot Enterprise. Microsoft subsidiary; stable pricing; full IDE coverage including JetBrains; Microsoft/GitHub roadmap predictability HIGH.",
    fields: [
      { label: "produced by", value: "the external-data connector (hand-authored at demo)" },
      { label: "vendor_identity", value: "GitHub Copilot Enterprise — product line of GitHub, Inc., wholly-owned subsidiary of Microsoft Corporation" },
      { label: "financial_stability", value: "EMPIRICAL HIGH. Microsoft FY2025 revenue $245B; Microsoft Cloud and AI services growth 20%+; GitHub revenue ~$2B+ run rate per analyst consensus." },
      { label: "pricing_trajectory", value: "STABLE. Copilot Business: $19/user/month list. Copilot Enterprise: $39/user/month list. Pricing flat since enterprise tier launch early 2024. EDP-bundle dynamics for Azure-and-GitHub customers reduce effective per-seat by 15–30%." },
      { label: "ide_coverage", value: "VS Code (native), Visual Studio, JetBrains family (IntelliJ, PyCharm, GoLand, etc.), Vim/Neovim, Xcode, Eclipse, Azure Data Studio. Full coverage of SeriousCorp's IDE distribution." },
      { label: "agent_capability_surface", value: "Chat, PR review, code completion, agent mode (in preview at Enterprise launch; broadly available 2025). Roadmap cadence 6–9 months — slower than category frontier but predictable. Strong on Java; comparable on TypeScript/Python." },
      { label: "security_compliance", value: "SOC2 Type II, ISO 27001, GDPR, HIPAA-eligible (BAA available for Enterprise tier). Policy controls for code-context scoping, org-wide audit logs, custom model exclusions for regulated repos." },
      { label: "roadmap_predictability", value: "HIGH. Quarterly published roadmap; major capability increments 1–2x/year; breaking changes rare." }
    ],
    depends_on: [],
    end_of_chain: true
  },
  cursor_anysphere_record: {
    name: "cursor_anysphere_record",
    kind: "leaf_external",
    kind_label: "leaf — external signal cluster (vendor: Cursor / Anysphere)",
    client_label: "the vendor record on Cursor / Anysphere",
    summary: "External data about Cursor. Series C single-product company; volatile pricing; VS-Code-only IDE coverage; strong agent capability on TS/Python, weaker on Java refactor.",
    fields: [
      { label: "produced by", value: "the external-data connector (hand-authored at demo)" },
      { label: "vendor_identity", value: "Cursor — primary product of Anysphere, Inc. Founded 2022, headquartered San Francisco." },
      { label: "financial_stability", value: "ESTIMATED MEDIUM. Series C closed 2024 at reported $9B+ valuation. Revenue trajectory reportedly $300M+ ARR per industry reporting. No public financials. Single-product company. Burn rate not disclosed." },
      { label: "pricing_trajectory", value: "VOLATILE. Cursor Business tier $40/user/month list; usage-based component for premium model access introduced and revised in 2025. Pricing-page history (Wayback Machine) shows three pricing changes in trailing 18 months." },
      { label: "ide_coverage", value: "VS Code only. Cursor is a fork of VS Code; the product IS the IDE. No JetBrains support; no Visual Studio; no Vim/Neovim native integration." },
      { label: "agent_capability_surface", value: "Strong. Agent mode (multi-step reasoning over codebase), Composer (multi-file edits), .cursorrules and AGENTS.md project-context conventions, fast-apply edit infrastructure. Strong on TypeScript and Python; documented weaker performance on Java refactor and large-monolith navigation contexts (industry benchmarks; the gap is real and category-wide for VS-Code-fork tools)." },
      { label: "security_compliance", value: "SOC2 Type II. HIPAA BAA available on Business tier. Privacy mode; admin can disable training-data contribution; per-repo opt-out." },
      { label: "roadmap_predictability", value: "MEDIUM. Fast shipping but direction less predictable than GitHub. Category-frontier proximity creates both opportunity and volatility." }
    ],
    depends_on: [],
    end_of_chain: true
  },
  coding_agent_category_record: {
    name: "coding_agent_category_record",
    kind: "leaf_external",
    kind_label: "leaf — external signal cluster (technology category: coding-agents)",
    client_label: "the read on the coding-agent category",
    summary: "External data about the coding-agent platform category. EMERGING; paradigm volatility MODERATE-HIGH; research frontier 6–9 months ahead of vendor shipping.",
    fields: [
      { label: "produced by", value: "the external-data connector + research frontier scan" },
      { label: "category_identity", value: "Coding-agent platforms — IDE-integrated software where an LLM-driven agent participates in development beyond completion-style suggestions" },
      { label: "category_maturity", value: "EMERGING. Production-ready for completion and chat use cases; production-emerging for agent-mode. Stable form has not emerged." },
      { label: "paradigm_volatility", value: "MODERATE-HIGH. Category has changed shape twice in trailing 24 months (completion → chat → agent mode)." },
      { label: "over_the_horizon_clarification", value: "Per standing convention: anything appearing on arxiv (research) is over-the-horizon by definition; within-horizon technologies are necessarily 'less than' the research. Agentic-coding research papers define the OTH frontier that determines paradigm-volatility risk for the next 12–18 months." },
      { label: "research_frontier_proximity", value: "ADJACENT. Coding-agent research (SWE-bench, agentic benchmarks, multi-step reasoning over codebase) is feeding directly into vendor product surfaces with a 6–9 month lag." },
      { label: "breaking_change_frequency_category_level", value: "~2.4 breaking changes per quarter aggregated across major platforms. Indicates active flux." }
    ],
    depends_on: [],
    end_of_chain: true
  },
  agentic_coding_talent_market_record: {
    name: "agentic_coding_talent_market_record",
    kind: "leaf_external",
    kind_label: "leaf — external signal cluster (talent market)",
    client_label: "the talent-market read on agent-pattern-experienced engineers",
    summary: "Talent-market signal for engineers experienced with agent-pattern development.",
    fields: [
      { label: "produced by", value: "the external-data connector / Lightcast + vendor case studies" },
      { label: "median_comp_2026_senior", value: "$220K–$280K total comp (Boston market) for senior engineer with documented agent-pattern experience" },
      { label: "seriouscorp_positioning_vs_market", value: "P75 already (current senior comp band well-positioned)" },
      { label: "training_time_signal", value: "Senior engineers familiar with completion-style AI tools transition to agent-mode workflows in 2–4 weeks of regular use. Engineers without prior AI-assistance use take 8–12 weeks." }
    ],
    depends_on: [],
    end_of_chain: true
  },
  developer_tool_standardization_base_rates: {
    name: "developer_tool_standardization_base_rates",
    kind: "leaf_reference",
    kind_label: "leaf — reference distribution",
    client_label: "the reference data on developer-tool standardization outcomes",
    summary: "Industry base rates for enterprise developer-tool standardization initiatives.",
    fields: [
      { label: "produced by", value: "the curated reference library" },
      { label: "entry_id", value: "DEVELOPER_TOOL_STANDARDIZATION_2026" },
      { label: "base_rate_adoption_success_12mo", value: "~62% of org-wide developer-tool standardization initiatives achieve >80% adoption within 12 months. ~38% stall." },
      { label: "base_rate_cost_overrun_36mo", value: "Median actual cost is 1.4x initial estimate. Common drivers: change-management surface underestimated, IDE-fit mismatches not surfaced, vendor pricing-cycle increases." },
      { label: "base_rate_time_to_renewal", value: "Most enterprises revisit standardization decision at first renewal (typically 24 months). Initial decision rarely permanent at this category's volatility." },
      { label: "base_rate_ide_migration_productivity_hit", value: "Forced IDE migration: 12–22% productivity hit for 60–120 days, full recovery in 6–9 months for engineers willing to migrate. Engineers unwilling to migrate either become net-negative or attrit at elevated rates." },
      { label: "source", value: "Forrester/Gartner/industry analyst studies aggregated 2025–2026" }
    ],
    depends_on: [],
    end_of_chain: true
  }
}
