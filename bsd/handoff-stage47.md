# BSD Stage 47 — full finite-cohort consolidation and global exact witness census

Rebuilt the complete registry from pinned Stage 06, 19–21, 25–26, 28, 30, 32, 34–39, 43 and 46 data. For every historical row (including rows with no rational witness), recomputed the original exact Kummer/Monsky rank certificate from its saved coordinates. Reject duplicate or foreign targets, incorrect rank bounds and rank regressions. Independently counted signed solutions of Tunnell's ternary forms for each of the 3453 selected parameters, using signed binary-form tables and explicit z loops. Rechecked the upper bound 2 for each parameter. The selected family is the prior Stage 06 list, not a new exhaustive enumeration of all squarefree parameters.

For classical analytic rank, collected positive saved interval records from Stages 19, 21 and 26, checked their unique membership and endpoint ordering. The Stage 26 target set is exactly the Stage 06 candidate subset n<=10000. No numerical analytic integrals were recomputed in this stage; rigorous positivity rests on the previously executed interval code and its mathematical error bounds. A rounded lower endpoint equal to zero can be consistent with a positive unrounded lower endpoint; the saved positive flag is not an independent new analytic proof.

Executed twice in isolated JavaScript with pinned repository source:
```json
{
  "family": 3453,
  "cohort": 440,
  "cohortEqualRanks": 440,
  "globalRankTwo": 621,
  "globalRankOneLower": 862,
  "globalRankZeroLower": 1970,
  "globalEqualRanks": 621,
  "savedAnalyticIntervals": 621,
  "centralVanishingRechecked": 3453,
  "algebraicRankUpperRechecked": 3453,
  "historicalRowsChecked": 4035,
  "unresolvedGlobal": 2832
}
```

The global census includes the 440 completed curves and the previously solved rank-two cases outside the n<=10000 cohort. A lower bound 0 or 1 is not an assertion that the true rank equals 0 or 1. For the other 2832 curves, neither equality of ranks nor finiteness of Sha is established by this registry. For rank-two rows, the zero 2-torsion Sha dimension follows from the pure Selmer dimension and rank equality; this does not prove full Sha finiteness or the leading-coefficient formula.

Replay:
```sh
node bsd/consolidated-census-run.mjs
node bsd/consolidated-census-run.mjs --analytic 3593
```

The core audit and saved registry creation were executed. The filesystem CLI and optional analytic replay were assembled but not executed in a local Node checkout. The registry stores the first witness set attaining each final lower bound and its source stage; it retains all saved positive analytic interval records, not just flags. No new points or 8-coverings were computed in this stage. General BSD remains open. Next: use the 2832-row unresolved registry to select new algebraic and analytic targets, seek independent published coordinates and, separately, examine the rational-origin/finite-Sha obstruction without treating finite data as a universal theorem.
