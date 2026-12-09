# PROOF-AR11 — Quantitative finite-local saturation in arbitrary real ratio windows

## 1. Research reset and statement

Unlike AR04–AR10, this result concerns arbitrary fixed integer exponents p,q,r>=3, without restrictions on shared exponent factors or prime support. It is a limitation theorem for a proposed proof strategy, not an exclusion of a Beal signature.

Fix a finite set S of primes. At each l in S one may prescribe any primitive local solution a_l^p+b_l^q=c_l^r in Z_l, with c_l nonzero and at least one of a_l,b_l a unit, together with any finite requested precision on all three roots. Fix an open real interval (alpha,beta) contained in (0,1). Then there are c>0 and H0, depending on these fixed data, such that for every H>=H0 there are at least c H^(1/p+1/q) distinct primitive positive additive triples X=A^p,Y=B^q,Z=X+Y<=H, A,B>1, with alpha<X/Z<beta, whose first two roots approximate the prescribed local roots and whose Z has exact rth roots in Z_l approximating c_l for each l in S, but whose Z is NOT a nontrivial perfect power in Z. All these triples can be required to have valuation exactly 1 at one fixed prime outside S.

The local data need not be supplied: for every signature and prime l, take a_l=l^h,b_l=1 for sufficiently large h; Hensel at 1 gives c_l^r=1+l^(ph) once ph>2v_l(r). Thus the theorem applies to every finite S even when no prescribed local solutions are given. It does not impose global exact equality on the third term.

## 2. Open local neighborhoods and an external defect prime

At a prescribed local solution, the map c->c^r has nonzero derivative in Q_l at c_l since c_l!=0. Explicitly, if Z=A^p+B^q approximates c_l^r to sufficiently high precision, the Hensel inequality v_l(Z-c_l^r)>2v_l(r*c_l^(r-1)) ensures an exact root c'_l near c_l. By increasing the precision, v_l(c'_l-c_l) can be made at least any requested integer. Choose h_l large enough that A=a_l and B=b_l modulo l^h_l guarantee the desired root precision and at least one unit. This defines fixed residue classes for A,B.

To add a certificate that the third term is not a global power for arbitrary p (including even p), choose a prime s outside S and not dividing p that divides some value of T^p+1. Such a prime exists by Schur's elementary theorem. For completeness, if the set E of prime divisors of values of T^p+1 were finite, take T a positive multiple of all primes in E; then T^p+1>1 is coprime to every member of E, a contradiction. This argument also allows excluding any additional finite set. For the resulting s, take u with u^p+1=0 mod s. Then u is a unit and the derivative p*u^(p-1) is a unit modulo s. Among the s lifts u+j*s mod s^2, exactly one makes (u+j*s)^p+1=0 mod s^2. Choose a different lift v. Require A=v mod s^2 and B=1 mod s^2. Then v_s(A^p+B^q)=1 identically. Thus Z is not an integer power of any exponent >=2. Both roots are units at s.

CRT combines all the conditions into a single residue pair (a0,b0) modulo M=s^2*product_{l in S} l^h_l, with gcd(a0,b0,M)=1. In this residue pair, all the prescribed local conditions and the global nonpower certificate hold automatically. The defect prime s is fixed throughout the subsequent count; it may depend on the input finite set. This extends the AR01 assembly to arbitrary exponents and arbitrary primitive local neighborhoods; elementary Schur, Hensel and CRT themselves are not novelty claims.

## 3. Exact density of primitive pairs in anisotropic boxes

Let 0<a1<a2 and 0<b1<b2 be fixed real numbers. Count positive coprime A,B in the residue pair above with
 a1 H^(1/p) <= A <= a2 H^(1/p),
 b1 H^(1/q) <= B <= b2 H^(1/q).
Write U=H^(1/p), V=H^(1/q), D=floor(min(a2 U,b2 V)). For large H, D grows as a positive power of H.

Möbius inversion gives the exact count
 N(H)=sum_{1<=d<=D, gcd(d,M)=1} mu(d) n_A(d)n_B(d),
where n_A(d) counts A in its box with A=a0 mod M and d|A, and similarly n_B. Divisors sharing a prime with M cannot divide both bases by the primitivity of the residue pair. By CRT, n_A(d)=(a2-a1)U/(Md)+O(1) and n_B(d)=(b2-b1)V/(Md)+O(1), with absolute rounding error at most two. Hence
 N(H) = ((a2-a1)(b2-b1)/M^2) U V * sum_{gcd(d,M)=1, d<=D} mu(d)/d^2
       + O_M((U+V)log(D+1)+D).
The omitted series tail is O(1/D); absolute convergence gives its limiting value
 rho_M=product_{l prime, l not dividing M}(1-l^(-2))
      = (1/zeta(2))*product_{l|M}(1-l^(-2))^(-1)>0.
Since U,V grow as fixed positive powers of H and D is comparable to min(U,V), all error terms are o(UV). Therefore
 N(H) ~ ((a2-a1)(b2-b1)/M^2) rho_M H^(1/p+1/q).
This asymptotic is for fixed M and fixed exponents; no uniformity over growing moduli or changing signatures is asserted.

## 4. Impose the real window without losing the asymptotic exponent

Choose theta strictly between alpha and beta. Pick a point (u0,v0) with u0^p=theta/2, v0^q=(1-theta)/2, both positive. The sum of the two powers is 1/2, and their ratio is theta. By continuity, choose a closed rectangle [a1,a2] x [b1,b2] of positive area around this point, contained in the open region
 u>0, v>0, u^p+v^q<1, alpha<u^p/(u^p+v^q)<beta.
Apply section 3 to this rectangle. For every counted pair A,B, set u=A/U, v=B/V. Then X+Y=H(u^p+v^q)<H and the exact real ratio lies in the prescribed window. Coprimality of A,B implies pairwise coprimality of X,Y,Z. The map (A,B)->(X,Y,Z) is injective for positive bases. All local roots and the external valuation-one certificate follow from section 2. The positive asymptotic constant proves the stated lower bound. Conversely the total number of all pairs A^p+B^q<=H is O(H^(1/p+1/q)), so this false-positive family is of full order of magnitude relative to the ambient two-power count for a fixed signature.

In particular, for fixed hyperbolic signatures (1/p+1/q+1/r<1), Darmon–Granville proves that the actual primitive solution set is finite. Thus within any finite-local test that accepts a primitive local neighborhood of the type specified above, the proportion of actual rth-power triples among accepted primitive two-power pairs in such expanding ratio windows tends to zero. This last assertion uses the known finiteness theorem; the explicit external defect and lower bound do not. It does not settle whether the finite solution set is empty. A test involving an unbounded or input-dependent set of primes, global factorization, effective height bounds, or a genuine global arithmetic theorem is not covered.

## 5. Prior art and status

Related: H. Darmon and A. Granville, On the Equations z^m=F(x,y) and Ax^p+By^q=Cz^r, Bull. London Math. Soc. 27 (1995), 513–543, DOI 10.1112/blms/27.6.513; A. Ratcliffe and B. Grechuk, Generalized Fermat equation: A survey of solved cases, Expositiones Mathematicae 43 (2025), 125688, DOI 10.1016/j.exmath.2025.125688; S. Arango-Pineros, C. Keyes, A. Kobin, On p-adic solubility of Ax^ell+By^m+Cz^n=0, arXiv:2608.18525 (2026), concerning local-solubility densities over varying coefficients, a different counting problem. The coprime-pair Euler product and its proof by Möbius inversion are classical. Preliminary searches 2026-12-09 for generalized Fermat local solubility density and coprime pairs in residue boxes did not establish priority for the specific quantitative AR01 extension; it is recorded as a candidate, PRIORITY UNRESOLVED, with no novelty assertion. No exhaustive literature audit or independent review.

This is not a new unconditional Beal signature exclusion and not a universal invariant yielding contradiction. It quantifies why a proof using only a fixed finite set of local neighborhoods and a real balance constraint cannot infer the missing global power equality. The next direction should use global information sensitive to the complete valuation vector, or a genuine global theorem on heights, rather than adding more fixed congruences. Mac BNF untouched.

Reproduce: node beal-search/verifyAR11.mjs. Tests are exact finite checks of the count formula and constructed nonpower certificates, not proofs of asymptotic convergence or new Beal solutions.
