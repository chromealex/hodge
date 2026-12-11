# D3-1 — Reduction of A^3+B^11=3^s Z^3 (s=1,2) to the single curve T_(3,1)

Status: candidate, computational parts executed in cloud (PARI 2.19 via cypari2), NOT reviewed.
Analogue of AR65–67 + AR81/101 + AR147 for the core D=3. Code: this directory.

## Statement
Let A,B,Z be nonzero integers, pairwise coprime, with A^3+B^11=d Z^3, d=3^s, s in {1,2}.
Put E=Q(X), X^3=3, eps=X^2-2. Assume AR64 (j=0 exclusion; uses the AR63 Coleman certificate).
Then B is odd, and ZX^s-A = ±eps beta^11 with beta in O_E; in particular z=X^m beta (m=2 if s=1, m=1 if s=2)
gives a rational point of T_(3,1): Tr_(E/Q)(eps z^11)=0, with both nonconstant coefficients of W=eps z^11 nonzero.

## Proof
1. Local facts. 3 does not divide A (else 3|B and 3|A). Hence 3 does not divide B either (B^11 = dZ^3-A^3 is a 3-unit). 
   A prime dividing two of A,B,Z divides the third (s<=2 < 3 handles p=3), so primitivity = pairwise coprimality.
2. Descent. alpha=ZX^s-A has norm dZ^3-A^3=B^11. Conjugates of alpha in E(zeta3) have disjoint support outside 3
   (a common prime would divide Z(X_i^s-X_j^s), hence Z and then A, or 3); at the unique prime (X) over 3 alpha is a unit
   because A is a 3-unit. So alpha is an 11-virtual unit. h_E=1 (bnfinit+bnfcertify; also Minkowski), unit rank 1,
   eps=X^2-2 is a fundamental unit (bnfinit, N(eps)=1), so alpha=±eps^j beta^11, j in Z/11.
3. 11-adic filter (padic11.py, exact in (Z/121)[X]/(X^3-3)): L(eps)=(0,6,2). If 11∤B, enumerating (A,Z) mod 121 with
   B^11 an 11-adic unit 11th power gives j in {0,1,3,4,6,9}. If 11|B, A≡R^sZ (R^3=3 in Z_11) and the quadratic-place
   argument of AR66 §2 (nonconstant coordinate of L_2(eps) is 2≠0) forces j=0.
4. Frey curve E_(A,Z): y^2=x^3-3dAZx+tau d(dZ^3+A^3), Delta=-432 d^2 B^22 (tau=±1 corresponds to (A,B,Z)->(-A,-B,-Z)).
   E[11] irreducible: the rational j-invariants with an 11-isogeny are -11^2, -2^15, -11*131^3; j=-6912 d A^3Z^3/B^22 can
   equal none of them (2-adic/3-adic valuations; uses 3∤B and v2(d)=0).
   Conductor at 2: B even -> exponent 1 (AR67 §2, only uses d odd); B odd -> exponent 4 for a suitable tau (AR67 §2).
   Conductor at 3: exponent 5 for all (A,Z) with 3∤A, both s and both tau (level3.py: all classes mod 3^5, stable
   under perturbation by multiples of 3^5; v3(c4)>=2+s, v3(c6)=3+s, v3(Delta)=3+2s). Other primes: good or
   multiplicative with 11 | v_l(Delta) -> removed by level lowering (Ribet; 11|B case finite flat).
   Levels: N=486 (B even), N=3888 (B odd); trivial character, weight 2.
5. Joint sieve (jsieve.py 3 s N 11 2500): for each newform orbit, each j, each prime l<=2500 not dividing 6*11*N, the
   residue of a_l must lie in the set of traces of E_(a,z) mod l over (a,z) in F_l^2\{0} with dz^3-a^3 an 11th power
   and with the order-11 characters of zX^s-a at every prime of E over l (where defined; zero components skipped)
   equal to those of eps^j; w=0 contributes ±(l+1). Results (all orbits, degree sums 12 and 72 checked):
   - N=486, s=1,2: no survivor for any j.  => B is odd.
   - N=3888, s=1,2: survivors only for j=0 (2 rational CM forms) and j=1 (2 rational forms).
   Intersection with step 3: j in {0,1}. j=0 is excluded by AR64 (7 is inert in E since 3 is not a cube mod 7).
6. So j=1 and ZX^s-A=±eps beta^11. With m as above, X^(11m)(ZX^s-A) has zero trace and both nonconstant coefficients
   nonzero (A,Z≠0), and equals ±eps (X^m beta)^11 times a rational: X^22=3^7 X, X^11=3^3X^2. This is a point of T_(3,1).

## The known point and what remains
- z=X (W=eps X^11=81X-54X^2) is on T_(3,1); in chart s=2 it corresponds to A/Z=2: 2^3+1^11=9*1^3, the trivial solution.
- Target: T_(3,1)(Q)={[0:1:0]} (port of AR85–146). Then A^3+B^11=3Z^3 has no primitive nonzero solutions and
  A^3+B^11=9Z^3 only ±(2,1,1) — exactly as for D=5 once the chart arithmetic of AR147 is redone for D=3.
- Points for the reviewer: level computation at 3 is by exhaustive residue classes (not a hand Tate-algorithm proof);
  sieve relies on PARI mfeigenbasis completeness (degree sums = mfdim checked).
