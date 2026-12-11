# D3-2 — Parameter coverage for T_(3,1): every rational point has t ≡ t0 = -3/2 (mod 121)

Status: candidate, executed (cypari2/PARI 2.19), NOT reviewed. Analogue of AR119–127 + AR145 §1 for D=3.
Control: every script below, run with D=5 data, reproduces the D=5 results (regular residues {91,119},
constraint rank 22, residue 91 excluded, 119 compatible only with P).

Setup: E=Q(X), X^3=3, eps=X^2-2, kappa=eps^3. T_(3,1)(Q) <-> {(U,Y) in C(E): Y=(t-X)/(t+X), t in Q},
U^11 = kappa (t^3+3)/(t+X)^3 (AR93 identity 1+3Y^2 = 4(t^3+D)/(t+X)^3 is D-independent). Known point: t0=-3/2, U=1.
Monic model y^2 = x^11 - 3a^10, x=aU, a=12/kappa. L = E[x]/(x^11-3a^10), degree 33, signature (1,16).

1. 11-adic coverage (curve/cover11.py). At the linear place X=R=9 (mod 121) and quadratic place X=R*omega,
   U^11 must be an 11th power: allowed t mod 121 are exactly {59, 86} (59 ≡ t0); no t with v_11(t)<0;
   t ≡ -R mod 11 forces v_11(t+R) ≡ 0 mod 11 at the linear place, i.e. t ≡ 112 mod 121, excluded at the quadratic place.
2. 2-descent (descent2/param.gp = reviewer's beal_ar119_127_2descent.gp generalised to D, eps, kappa; run.py/run2.py):
   all local images at the bad places 2 (f=1,2), 3, 11 (f=1,2) attain the theoretical dimension (5,10,2,1,0);
   23 S-units of L (S = primes over 3, 11); constraint rank 20, kernel dimension 3.
   Bad-place image completeness (AR125 §1–3 argument, all ramification indices as for D=5, h_E=1):
   rank Q of the full bad-place+real localization on the 23 S-units = 23 (runQ.py) => D(Sel^(2)) = D(kernel) exactly,
   without a class-group certificate.
3. Local profile sets of rational t (exhaust.gp, compat.py; p-adic 11th roots via idempotents, all classes stable
   under perturbation): at 3 a single profile (= P's); at 2 four profiles: t≡0 mod 4 or v2(t)<=-2; t≡2 mod 4;
   v2(t)=-1 (P's class); t odd (then t ≡ -r mod 2^11, r^3=3 in Z_2). At 11: t≡86 gives [[1,0,1,0],[0,0]], t≡59 gives 0.
4. Result: no element of the 8-element bad-place image of Sel^(2) matches (2-profile, 3-profile, 11-profile of t≡86).
   Hence t ≡ 86 (mod 121) is impossible. For t ≡ 59 the only compatible class is P's, which forces v2(t) = -1.
   Conclusion: every rational point of T_(3,1) has t ≡ t0 (mod 121), t ∈ Z_11, and the same bad-place Kummer profile as P.

Gaps for the reviewer (CLOSED in D3-3-LOCAL11.md §4): the 2-adic odd-t family was checked for k=1,2,3 and u mod 32 only (needs the AR126 §3 style
argument for all k); 11-profile of class 86 by 200 random representatives (needs the AR127 §3 valuation argument:
U ≡ alpha0 mod 11 in the cyclotomic factor).
Next: AR142–146 analogue (local logarithms at 11, weight 6–9 units, functional f) to prove t = t0.
