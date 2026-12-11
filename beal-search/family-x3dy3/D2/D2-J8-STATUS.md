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

## UPDATE (later, 12-11): j=8 CLOSED (conditional on GRH for L and Cl(F0)[11] certificate)
1. 11|B forces j=0 for D=2 (AR66 §2 argument: L_quad(eps) = (3,10), omega-coordinate 10 != 0), so for j=8 the
   Frey curve is good at 11 and the l=11 trace argument applies.
2. 2-adic profiles (descent2/runD2exh.py, log run-D2-j8exh.log): Sel^(2)(J/E) is contained in the 3-dim kernel
   computed with the safe 2-adic superset S-perp (Hilbert pairing; sampled 14-dim image is isotropic) and the real
   sign condition. Its 8 elements have 8 distinct 2-adic profiles. Exhaustive check: every t with v2(t)=0
   (t mod 2^11, stable under t -> t+3*2^11) and every t=u/2^k, k=1..16 (u odd mod 2^9, stable) has a 2-adic profile
   outside these 8 => NO rational point of T_(2,8) has v2(t) <= 0. (k >= 2 is uniform: v_pi(w/kappa - 1) >= 1+3k >= 7,
   while the x-theta class is constant for relative perturbations of v_pi >= 6, since v_P(x)=66 > v_P(theta)=60.)
   Sampling: the only Sel element whose 2- and 3-profiles are realised by rational t is P's class (v2(t) >= 1).
3. Charts: B is odd for D=2 (coprimality), hence A odd. Chart s=1 has t=-A/Z, v2(t)<=0 => EMPTY.
   Chart s=2 has t=-2Z/A: disc t≡63 mod 121 killed by a_11 (j=8 survivors at N=432 have a_11=±4, allowed {2,9});
   disc t≡119: only P (11-adic functional). P has Z=A=±1, B^11=3: not a solution.
=> A^3+B^11=2^s Z^3 has no primitive nonzero solution with unit class j=8.
Conditional on: GRH for the degree-33 field L (class group, S-units; or a D3-2 runQ-type argument),
Cl(F0)[11]=0 (GRH, cert running), Frey levels (sampled Tate), retained AR lemmas. Not reviewed.

## Local constancy of the 2-adic profile (completeness of the enumeration; reviewer request 12-11)
Let pi=X (v_pi(2)=3), P the prime of L over 2 (e=33), v_P(x)=66 for x=aU (U a 2-unit), v_P(theta)=60, so
v_P(x-theta)=60. If x'=x(1+eps) then (x'-theta)/(x-theta) = 1 + x eps/(x-theta) is a square in L_P as soon as
v_P(x eps/(x-theta)) >= 2·33+1 = 67, i.e. v_P(eps) >= 61, i.e. v_pi(eps) >= 6 (v_P = 11 v_pi). Now
U^11 = w(t) = kappa (t^3+2)/(t+X)^3 and 11 is a 2-adic unit, so v_pi(U'/U - 1) = v_pi(w(t')/w(t) - 1).
(i) v2(t)=0: t^3+2 and t+X are units; t' = t + 2^K s changes w by a relative amount of v_pi >= 3K. So the
    profile depends only on t mod 4 already (3K >= 6 for K=2); enumerated mod 2^11.
(ii) v2(t)=-1, t=u/2: w = kappa (u^3+16)/(u+2X)^3 · (unit power of 2 cancels: 8/8); u^3+16 and u+2X are units;
    u -> u + 2^K s changes w relatively by v_pi >= 3K: depends on u mod 4; enumerated mod 2^9.
(iii) v2(t)=-k <= -2: w/kappa - 1 = [(1+2/t^3)/(1+X/t)^3] - 1 has v_pi >= 1+3k >= 7 >= 6, so the profile equals
    that of t=infinity (U^11=kappa, a local point since 11th powers are bijective on 2-adic units); enumerated
    k=2..16 for confirmation.
Hence the finite enumeration covers all t with v2(t) <= 0, and none has a Sel-compatible profile.

## UPDATE 2026-12-11 ~17:30 UTC: GRH for L removed (AR125 class-independent completeness)
descent2/runQD2.py: the 23 S-units of L (S = primes over 2,3,11; each verified to be an S-unit by idealfactor)
have full rank Q = 23 = r_S+1 (Dirichlet) under the full bad-place + real squareclass localization D.
Since 2 ∈ S, ker D = C_S (unramified, split at S and real) and C_S ⊂ ker T, so T factors through D and
D(Sel^(2)) = D(kernel on the S-unit span) exactly, whatever Cl(L) is (AR125 §2-3 verbatim). The j=8, s=1 profile
exclusion compares only bad-place profiles, hence holds without GRH for L.
Remaining GRH for D=2: only Cl(F0)[11]=0 (F0 of degree 30; bnfcertify(.,1) running).
