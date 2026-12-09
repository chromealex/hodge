# BSD-ARITH-24 — actual torsion generator, simple poles and all Frobenius components

Base 1117375caf5e228a4a9473b3cb22f9536d6c64f4. This stage connects the previous operator question to the actual rational function used by Jaswal, proves that CM weighting does not collapse its Frobenius decomposition, and computes genuine E34 torsion moments at p=271. No critical Hecke L-value or new Sha vanishing is obtained.

## 1. Source and setup

Actual source: M. Jaswal, Tame theta elements and the Tate–Shafarevich group of congruent number curves of rank two, 9 December 2026 preprint, https://hexagonmath.org/pdf/2612.00903v1 . Retrieved text and visually inspected zero-based PDF pages 38–40 and 46. Printed pp.40–41, Section 6.2 and Lemma 6.3, introduce Z_Q and linear functionals ell_j. Proof of Proposition 6.4 (printed pp.46–47) identifies the weighted sum F and ell_j(F)=4f V_j for D>0. We do not independently prove the deep arithmetic estimates here. This source explicitly distinguishes F, its formal Teichmuller average e_Delta F and the evaluation ell_j; the results below concern F before the last two operations.

Let E:y²=x³-1156x, f=136, K=Q(i), and psi^0 the finite part of the CM character. Choose a generator Q0 of E[f] as O_K/f-module and Q_c=[c]Q0 for c in U=(Z[i]/f)^*. The source uses the real-period generator Q0, but replacing it by another generator multiplies the weighted sum by a single fourth root of unity, so pole assertions and nonzero moments are independent of this choice. Write chi(c)=conjugate(psi^0(c)); for Gaussian units u, psi^0(u)=u^(-1), hence chi(u)=u. For good p not dividing f, prime-to-p torsion specializes injectively and surjectively onto the corresponding torsion over an algebraic closure of the residue field. All the primitive points have nonzero x,y even after specialization: otherwise they are 2-torsion (x=0 implies y=0). These observations apply at every inert p>=7 and in fact every good odd p prime to f.

Use the source's variable w with x(P)=w^(-2), and T=w^4=x(P)^(-2). Its rational input is

    Z_Q(T)=E_1^*(Q)-x(Q)y(Q) T/(1-x(Q)^2 T),
    F(T)=sum_c chi(c) Z_(Q_c)(T).

The constant F(0) is zero by the rank-two central vanishing and the exact sum formula for j=0, or ARITH-21's conclusion b0=0 under its inherited assumptions. The pole proof does not need this: the constant cannot affect a pole. The source establishes integrality of E_1^*(Q) at the inert p in question by its coefficient estimates; we need only integrality of the nonconstant rational part.

## 2. Exactly 2048 simple poles, uniformly

The number of Gaussian units modulo f is

    |U|=|(Z[i]/8)^*| * |(Z[i]/17)^*|=32*16²=8192.

The 8-part count is half of 8² because 2 ramifies; 17 splits, giving two fields of size 17. Gaussian units {1,i,-1,-i} act freely on U, so there are N=2048 orbits. Under Q->[u]Q, x² is unchanged, and x y is multiplied by u^(-1). Together with chi(uc)=u chi(c), every term of chi(c)x(Q_c)y(Q_c) is unchanged. Choose one representative per orbit and set a_c=x(Q_c)^2, d_c=4 chi(c)x(Q_c)y(Q_c). Then

    F(T)=F(0)-sum_(orbits c) d_c T/(1-a_c T).

Each a_c,d_c is a unit at every prime above a good odd p prime to f: x,y are integral and nonzero in the residue field, and 4 and chi(c) are units. Moreover all a_c are distinct after reduction. Indeed equal squares of x imply x'=x or -x; the curve equation then implies y'=±y or ±iy, respectively. These are precisely the four unit translates, even after reduction. Injectivity of torsion reduction implies they were in the same original orbit. Thus over an algebraic closure of the residue field the reduced rational function has exactly N distinct simple poles T=1/a_c, each with a nonzero residue. The same proof works in characteristic zero. In k(E) the pullback under T=x^(-2) has simple poles as well: at a primitive point dT/dx=-2x^(-3) is nonzero and dx is nonzero there (y≠0 and dx/(2y) is invariant). Consequently F is not a p-th power even in the full elliptic function field.

## 3. Exact Frobenius decomposition: every component survives

Let k be the algebraic closure of the characteristic-p residue field. Rewrite the reduced function as

    F(T)=C - sum_c beta_c/(1-a_c T), beta_c=d_c/a_c, C=F(0)+sum_c beta_c.

All variables in this formula are reduced; C is a constant. For each 0<=r<p the elementary identity

    1/(1-aT) = sum_(r=0)^(p-1) (aT)^r/(1-aT)^p

gives the unique decomposition F(T)=sum_(r=0)^(p-1) T^r F_r(T)^p, where

    F_r(T) = indicator_(r=0) C^(1/p) - sum_c (beta_c a_c^r)^(1/p)/(1-a_c T).

Since k is perfect the roots are unambiguous. Every F_r has all N simple poles with nonzero residues; in particular none of the p components is zero. This also is the decomposition in k(E) over k(E)^p with basis 1,T,...,T^(p-1): T is separating (its differential is nonzero), hence generates the purely inseparable degree-p extension k(E)/k(E)^p. Thus weighting by the actual CM character does NOT remove the other components in the proposed direct Frobenius reduction, in this natural parameter. The particular statement about all components is basis dependent; the non-p-th-power assertion is intrinsic. No claim is made about the regularized theta section itself, the Teichmuller average e_Delta F or the subsequent ell_j evaluation. These operations could have further cancellations; this is not a no-go theorem for BSD.

## 4. A fixed sequence of torsion moments and a uniform nonzero window

Define M_m=sum_c d_c a_c^(m-1) for m>=1, so F(T)=F(0)-sum_(m>=1) M_m T^m. This is a fixed finite exponential sum in a fixed number field, independent of p (choose Q0 once). It obeys a linear recurrence of order N with characteristic polynomial prod_c(X-a_c), whose constant term is a unit at all good odd p prime to f. More strongly every consecutive block of N moments contains at least one unit modulo each such p. Proof: the N equations M_(m+j)=sum d_c a_c^(m-1) a_c^j for 0<=j<N have Vandermonde matrix of unit determinant, because the a_c are pairwise distinct mod p. All the input entries are units. If all moments in the block vanished, this would force every input entry to vanish, contradiction. This is genuine cross-prime nonvanishing for these raw torsion moments, not for b2 or the critical values. The previous all-prime arithmetic target requires a statement about ell_j, not the mere nonzero input to ell_j. In fact Lemma 6.3(iv) makes ell_j(F) congruent to F(0) modulo p; it illustrates why nonzero raw coefficients do not suffice. The source's normalized trace fixes F (since psi^0(-p)=1 at inert p); this fixedness also does not by itself control ell_j(F)/p². The next viable task must analyze that functional and its Teichmuller projection, not infer vanishing of Sha from the pole count.

## 5. Executed finite-field computation on E34, not a model

Actual local Python replay arith-torsion-moments-check.py: choose p=271 (inert, -p≡1 mod 136). The CM Frobenius over F_(p²) is [-p], so E[136] is rational over that field. In F_271[i], the script finds Gaussian generator Q=((220,92),(109,81)), with each pair encoding a+bi. It verifies all 136²=18496 points in the grid [a]Q+[b]iQ are distinct and enumerates all 8192 primitive points, finding 2048 distinct squared-x values with exactly four equal weighted terms per orbit. The finite character is computed from the unique primary unit multiplier i^e and the Jacobi symbol (34/Norm c), using source equations (2.1),(2.2); conjugation gives chi(c)=i^(-e)(34/Norm c). The arbitrary finite-field generator may differ from the source's real-period generator by a unit of Z[i]/f, so the moments are reported up to this common fourth-root normalization. First 16 actual moment residues M1..M16, expressed as coefficients of i in F_271²: 97,98,204,194,170,39,16,192,205,121,170,198,182,127,54,8. All are nonzero. Verified all 555008=p*N numerator factors beta_c a_c^r are nonzero (the script uses the equivalent unit d_c times a_c^r up to a_c^(-1) and the unit 4), plus 2048 geometric-series identities. These are actual finite-field coordinates and moments, not evaluations of V_j, W_l(p) or a new primary certificate. The prime 271 was already in the claimed finite range of the preprint. The general nonvanishing window and all-component result above follow analytically and not from this one test.

## 6. Priority and handoff

The rational Z_Q and character-weighted input are explicitly prior art in Jaswal. The partial-fraction argument, exact pole count, uniform moment window and noncollapse of all p-basis components for this input are specialized deductions; no independent novelty or referee review, and no comprehensive prior-art search for this specialization. No repo-wide tests run. We have disproved the simple proposed cancellation of all non-Frobenius components of the weighted rational input; this does not exclude cancellation by later special functionals. No new Sha primary closure, no proof of finiteness of Sha or BSD. Next: derive the action of ell_j on the fixed rational input to precision p^4, including e_Delta, or compute an actual critical value from the explicit regularized theta expansion. Do not equate any nonzero raw moment with a nonzero critical value.
