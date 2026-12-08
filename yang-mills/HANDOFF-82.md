# Stage 82 handoff
Parent 798339864446f1a93c65e67b4c3de836c4464ba9. Scope yang-mills only.
Results: exact conditional independent occupation in actual twisted Wilson law given links, vacancy probability exp[-2 beta corrected_trace_+]. F2 dual obstruction H(F) not full iff nontrivial twist cocycle has representative supported on vacancies; closed dual component area >=min transverse A_i. Stage53 UNTWISTED orthant gives vacancy base min(1,2exp[-R]), R=(7beta/64-24B_ent)_+. Connected-set union bound delta; even auxiliary full homology >=(1-delta)/8 via untwisted trace weight. Conditional fixed physical four-box UV scaling yields delta->0, not a fixed-spatial-volume N->infinity estimate or a signed ratio bound. Exact zero corrected action configurations in every electric twist via anticommuting SU2 wrap holonomies; no mandatory local action defect. Unsigned approach insufficient, actual signed cancellation and even centered spectrum not controlled. No actual scale or continuum construction.
Tests 19/19 JS and emitted replay 19/19; prior 1620 reported test functions. Combined Node runner not executed here, last user confirmation Stage68. Independent analytic review open; finite algebra checks not Wilson spectrum.
Next: investigate actual twist free-energy differences beyond flat saddles and the even centered sector; do not infer gap from vacancy rarity.
Run:
    node yang-mills/run-all.mjs
    node yang-mills/dual-vacancy-obstruction-cli.mjs audit
    node yang-mills/dual-vacancy-obstruction-cli.mjs budget 5000 1 4 4 4 4
    node yang-mills/dual-vacancy-obstruction-cli.mjs flat 2 3 4 3 5
