# BSD Stage 30 — intermediate degree-two covers and discriminant-pencils

The user's Mac reproduced stages 27–28 with PASS. Stage 29 now covers all 70 missing independent positive classes on the remaining 66 curves, with 1120 locally soluble full 4-cover twist models. The exact sum-of-two-squares contact fallback removed the last three artificial search failures.

## Construction

Fix a Stage 29 cover with tangent forms L_i, and omit coordinate U_k when parametrizing the corresponding conic. The visible coordinates and T are integral homogeneous quadratics in m,l, obtained by Stage 20's exact parametrization. The tangent at the chosen contact pulls back to L_k=c H(m,l)^2 for an integral linear H and nonzero integer c; check this coefficientwise. Choose another tangent L_i for which the coefficient beta of the omitted coordinate C=U_k is nonzero. Let U_j be the remaining coordinate, and write its conic as D U_j^2-E C^2=h T^2, with contact (A,B,S). Put K=D h, V=D A U_j-h S T, Q=S U_j-A T, beta=-E B. The raw tangent is V+beta C=g L_i for a nonzero signed integer g. The contact identity D A^2-E B^2=h S^2 gives
V^2-beta^2 C^2=K Q^2.
The code verifies this polynomial identity using E C^2=D U_j^2-h T^2.

A full 4-cover from Stage 29 specifies a,b for the two tangent ratios; set tau=(a,b,1). Its condition on L_i/L_k is that tau_i*tau_k L_i/L_k be a square. Let lambda=tau_i*tau_k*c*g. The condition implies z^2=lambda(V+beta C). With w=lambda K Q/z on the open chart, obtain the two homogeneous quadrics in [m:l:z:w]:
K z^2+w^2=2 lambda K V(m,l),
z w=lambda K Q(m,l).
Conversely these equations, with beta nonzero and lambda nonzero, recover C=(z^2/lambda-V)/beta and its required conic equation by the norm identity. Thus this is a model of the intermediate double cover of the 2-cover, not a degree-16 map to E by itself. The other full 4-cover square condition remains necessary. The model describes a dense open; we make no minimality or smoothness assertion about a naive projective closure.

Eliminate lambda to get a homogeneous quadratic in m,l with coefficients quadratic in z,w:
2zw V(m,l)-(K z^2+w^2)Q(m,l)=0.
Its discriminant is a binary quartic in z,w, which must be a square at a rational pencil root. This permits a separate height search in projected coordinates rather than the original 2-cover parameters. Use the Stage 28 exact chart reduction, then its modular bit sieve. A reduced-model square is only a necessary condition. Recover all projective pencil roots, reconstruct the omitted coordinate, check both intermediate quadrics and both full 4-cover square conditions with the saved twist pair. Verify the rational point on E and its independent Kummer class. No search failure is a negative certificate.

## Results

{
  "targets": 66,
  "parameterHeight": 1024,
  "coveredMissingClasses": 70,
  "intermediateQuadricCharts": 411,
  "twistProjections": 6576,
  "searchedCharts": 388,
  "exactDiscriminantTests": 3467,
  "rationalPencilRoots": 5,
  "newRankTwo": 4,
  "additionalPoints": 5,
  "rankOneOnly": 59,
  "noPointYet": 3
}

All chart formulas, coefficient identities, and retained witnesses were checked with exact BigInt arithmetic. The E_41 control includes a full 4-cover witness; every saved new hit is independently reconstructed by the verifier. These are intermediate quadric charts for actual full 4-cover models, not globally minimal 4-cover intersections of quadrics. Counts of twist projections need not count distinct curves. The bounded search is a heuristic and cannot decide rational solubility. The full calculation and verification ran in the JavaScript tool runtime; Mac replay pending.

References: Fisher, https://arxiv.org/abs/1509.03234; Cremona, Fisher and Stoll, https://arxiv.org/abs/0908.1741 (general higher descent and minimisation background). The explicit identities above are verified directly. No new proof of BSD or general rational-origin theorem is claimed.

Reproduce:
```sh
node bsd/four-intermediate-run.mjs
node bsd/four-intermediate-run.mjs --recompute
```
