# Candidate roles are proofs: the Hodge locus of every Fermat CI type is smooth (`hl_smooth.py`)

## Statement

Let Z = {A1 = A2 = A3 = 0} be a complete intersection surface on the Fermat sextic X0, with F0 = sum A_i B_i, and
lambda = [Z]. Write P_lambda = det Jac(A1, B1, A2, B2, A3, B3) (Villaflor Loyola), R = C[x]/(x_i^5) the Fermat Jacobian ring,
and

- V = (A1, A2, A3, B1, B2, B3)_6 + J_6: the image of the differential of (A, B, g) -> g.(sum A_i B_i) at Z;
- T = {G in S_6 : G P_lambda = 0 in R_18}: the Zariski tangent space at F0 of the Hodge locus HL of lambda.

Always V is contained in T. **If dim V = dim T**, the CI locus N (sextics containing a CI of the same degrees near Z) satisfies
dim N >= rank = dim T >= dim HL >= dim N. So HL is smooth at F0, and (A, B, g) -> HL is a submersion there.
Then for any family F_s through F0 along which lambda stays Hodge, F_s contains a deformation of Z for small s.
lambda is then algebraic on the very general member. Torus images (mu_6^6 maps X_s to X_{ts}) then give every
Fermat character of the support of lambda.

Persistent support (every character in P, the Taylor criterion of PERSISTENCE.md) means lambda stays Hodge on the whole family.
So **every candidate role of CATALOG.md is a proof**, not only a numerical observation.

## Certificate

Computed modulo a prime p with all parameter relations split, for every branch.
- rank_p(V) <= rank_0(V).
- dim T_p >= dim T_0, because G -> G P_lambda has rank_p <= rank_0.

So rank_p(V) = dim T_p forces dim V = dim T in characteristic 0. The CI property is checked with Singular: dim V(A1, A2, A3) = 3 in A^6 over F_p, and fibre dimension is upper semicontinuous.

| type | p | branches | dim V = dim T | CI |
|---|---|---|---|---|
| I | 13 | 2 | 356 | yes |
| II | 13 | 12 | 400 | yes |
| C | 31 | 6 | 356 | yes |
| PTS (I-split limit) | 13 | 2 | 356 | yes |
| LWC, LWD (cubic lines) | 109 | 12 each | 356 | yes |
| CC, CP, PP (block_types) | 109, 109, 13 | 6, 6, 2 | 356 | yes |

All types pass on all branches. Consistency check: in the 2-, 3-parameter and Dwork families, every role with persistent
support is Hodge to first order along the family (x^m in T). Some roles are Hodge to first order but not persistent,
e.g. 864 role-branches of type C in the 2-parameter family.

## Correction

The "obstructed C role" of the 2-parameter family (newton_ci.py: C with a, b, c = x3, x4, x5) is **not** persistent.
Only 8 of its 24 Fermat characters lie in P. It passes the first-order test but leaves the Hodge locus at order s0 s1.
So its Newton failure is expected and agrees with the theorem above. The earlier remark "all-persistent but not
semiregular" was wrong. As a control for Newton it still shows that the test detects non-deforming roles.

## Census (`python3 hl_smooth.py census`)

Over the 221 families of symmetric_families.py, with 49081 persistent classes:

- pair-quotient criterion: 24409
- roles with persistent support: 26974
- **union: 39351**
- **families fully covered: 56 of 221**

Both parts are proofs, under the standing assumptions: the Villaflor formula for P_[Z], and the Taylor persistence criterion.
