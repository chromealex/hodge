# D=2, curve T_(2,8) — status (2026-12-11, NOT reviewed)

Setup: E=Q(X), X^3=2, eps=X-1, kappa=eps^2=(X-1)^2 (kappa ≡ eps^(3j) mod 11th powers, j=8), t0=-2, P: U=1.
C: U^11=(kappa/4)(1+3Y^2), Y=(t-X)/(t+X); charts: s=1 t=-A/Z, s=2 t=-2Z/A.

## 11-adic local regimes (new)
Linear place (X=R=73 mod 121): b not an 11th power, leading square nonsquare -> regime R2 (generators are norms from H').
Quadratic place: b not an 11th power, leading square a square -> regime R3: Y0 in H, extra weight-5 generator
D5=P0-iota P0 (critical radius) and weight-6 line. New engine (inflog.py/driver.py/loc.py): absolute logs in the
good-model infinity disc, exact fixed-point arithmetic; validated on D=5 (P2 reproduced).

## Global inputs
Cl(F+)[11]=0 (bnfcertify, class15-D2.log). Cl(F0)=Z/3 under GRH (class30-D2.log; certification of 11-part running).
Hence all c(k)=0 (GRH until cert). Unit weight ambient ranks (quad||lin): 2,1,2,1,2,1,2,1,2 for k=1..9 (glob-D2.json).
Reflection minor at weight 2 is identically 0 for D=2 (units rational there) -> direct class group needed (done, GRH).
Weights 1..4: d_k <= c(1-k)=0 (AR92 §4 unramified reflection; local images at 11 have no weights 2,3,4 and only the
unramified depth-11 line in weight 1). Weight 5: local condition linear=0 and quadratic in line y0/theta, y0=(3,2):
2x2 matrix rank 2 => d_5=0 (both conjugation conventions). Hence M5=11 Gamma, rank Gamma <= 7.

## Rows, P, functional (j8f.py)
Linear rows rank 5 (deep 4); quadratic rows rank 9, k<=9 (incl. D5) rank 8 => AR146 §3 injectivity goes through.
P linear first-layer coefficient 9 != 0. Weight 9: quadratic localization of the 2-dim global ambient has rank 1
(line l), so the only weight-9 compatibility is "quadratic value on l". Constraint rank 12/15, f-space dim 3,
f(c)=(8,7,5) != 0 for c=tangent at t0 => no rational point other than P with t ≡ 119 (mod 121).

## Coverage at 11 (curve/cover11.py)
Allowed t mod 121: {63,119}; singular residues: only 15 survives the quadratic place, and is killed at the linear
place (v11(t+R)=1, so v(U^11)=-2); non-integral t excluded.
Disc 63: f(c63)=(10,5,3) != 0 => at most one rational point there. But Lambda(Q_63-P) mod 11 lies in the admissible
span (decomposition: P-coefficient 0, weight-9 compatible) => NOT excluded by 11-adic logs (j8chk63.py).

## Trace at l=11 (sieve11.py)
Frey curve good at 11 (11∤B for j=8), a_11(f) ≡ ±a_11(E_{A,Z}) mod 11 (ordinary/supersingular argument).
Chart s=2 (N=432): t≡63 gives a_11 in {2,9}, j=8 survivors have a_11=±4 => disc 63 EXCLUDED for s=2.
Chart s=1 (N=1728): t≡63 compatible only with forms 5,6,13,14 (form 5/6 = Frey curve of pseudo-solution
(A,Z)=(-1,1), B^11=3, shared with j=7). OPEN: these forms for j=8, chart s=1, t≡63 mod 121.

## 2-descent over E (descent2/paramD2.gp, S={2,3,11}, real sign added in runD2up.py)
L degree 33, Cl(L)=1 (GRH), Cl_S(L)=1. 2-adic local image sampled: 14 of 15 (rational, quadratic, cubic divisors);
sampled space is isotropic for the Hilbert pairing; S-perp gives a safe superset. 2 <= dim Sel^(2)(J/E) <= 3.
So rank J(E) is probably 2 (parity) and the second generator is unknown (no small points on C(E), none on T with
height <= 60 besides (2,1,2)).
