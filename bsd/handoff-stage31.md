# BSD Stage 31 — full four-cover equations on an open chart

Stages 29 and 30 were independently recomputed on Mac with PASS. This stage preserves every existing rank certificate and constructs explicit equations imposing both independent square conditions, rather than only the intermediate degree-two cover.

Use the notation of Stage 30. With denominator tangent L_k=c H(m,l)^2, choose the intermediate chart i, and write lambda=tau_i*tau_k*c*g. Here tau=(a,b,1) and z^2=lambda(V+beta U_k). On the chart z H != 0 the two previous quadrics are K z²+w²=2 lambda K V and zw=lambda K Q. The remaining tangent L_j is V_j(m,l)+ell U_k, where V_j is obtained by substituting the visible quadratic coordinates into L_j and ell is its coefficient of U_k. Let mu=tau_j*tau_k*c. The other square condition is exactly v²=mu L_j. Since U_k=(z²/lambda-V)/beta, it becomes
lambda beta v²=mu[lambda(beta V_j-ell V)+ell z²].
This is a third homogeneous quadric in [m:l:z:w:v]. Thus, on the dense open where the original tangent ratios and the chosen conic parametrization are defined, the three equations and the original full 4-cover are birational: the missing coordinate is recovered from z² and both square ratios are recovered by division by H with the known constants. All scalar factors are retained exactly and equations are divided only by their integer content. A point satisfying the three quadrics is projected to integral 2-cover coordinates by multiplying all coordinates by lambda beta; the two original diagonal equations and both tangent-ratio squares are then verified by substitution.

The naive projective closure need not be smooth. These models are in P4, not claimed to be standard degree-four intersections of two quadrics in P3. Local solubility of the normalized 4-covers is inherited from the verified Stage 29 certificates, not from a new local search. No new global points are inferred by construction.

## Results
{
  "targets": 62,
  "missingClasses": 65,
  "fullOpenModels": 1040,
  "quadricsPerModel": 3,
  "previousFullCoverWitnessesReplayed": 5,
  "newRankTwoProofs": 0
}

All five Stage 30 global witnesses were lifted to the three-quadric models (using their actual successful charts and twists), checked exactly and projected back. For each remaining independent class, the canonical search chart with smallest reduced pencil discriminant coefficient height was selected and all sixteen twist models saved. The report includes full integer equations and rational projection data. The computation was executed in JavaScript; independent Node replay is pending.

Run:
```sh
node bsd/four-full-open-run.mjs
```

Further minimisation of the projected binary quartics and actual search for new points are separate work. Neither a full standard 4-cover minimisation algorithm nor an 8-descent or general BSD proof is claimed.
