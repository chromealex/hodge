# PROOF-F41 — three rational reference curves and odd-coefficient Sturm identification

## Scope

Retain the precise F37/F40 weight-two hypotheses: A+B+C=0
are signed primitive perfect powers of distinct prime exponents
p,q,r>=5, p,q in [5,101], p divides its own exponent-p leg A,
L!=p is an odd prime on exponent-q leg B, R_p={L}, R_q={p},
and q|v_q(ABC), including valuation zero. F40 left seven
ordered pairs. We exclude (13,5), (23,5), (71,5) for arbitrary
L and arbitrary bases. The other four pairs are untouched.

## 1. References and complete identification independent of U2

Use the following actual rational elliptic curves, in
Weierstrass coefficient order [a1,a2,a3,a4,a6]:
 p=13: 26a3 [1,0,1,0,0], Delta=-26.
 p=23: 46a1 [1,-1,0,-10,-12], Delta=-23552=-2^10*23.
 p=71: 142c1 [1,-1,0,-1,-3], Delta=-4544=-2^6*71.
The coefficients are from John Cremona's ecdata, allcurves.
The audit independently computes the discriminants and c4.
At both bad primes 2,p, c4 is a unit, so these models are
minimal and multiplicative there, and good everywhere else.
Their conductors are exactly 2p and modularity gives
normalized weight-two rational newforms f0.

F38 provides the entire list of surviving common absolute
modular-symbol kernels for the three directed pairs. All
have C even. There are four surviving U2 branches (one each
at 13,71, two at 23). For each, reconstruct the full kernel
from F35 and F37 and U2 as in F39. At every odd prime ell<=p+1,
including ell=q and ell=p, check that T_ell, or U_p at
the level prime, acts by the corresponding reference trace
on the entire kernel. At p use the determinant-p representatives
(1,j;0,p) only, exactly as F38's U2 construction. The
boundary and commutator checks are included; unlike good
Hecke operators, U_p has no second implementation here.
The reference traces are counted directly on the integral
Weierstrass equations (at p count the singular fibre, whose
trace is +1 or -1 for multiplicative reduction).
Every scalar test passes.

Unlike F39, the two U2 branches at p=23 do not both
match the same normalized form's even coefficients.
Use the 2-depletion operation on any normalized eigenform
f at level 2p with U2 eigenvalue alpha:
 D_2(f)=f(z)-alpha*f(2z).
It has level dividing 4p and all even coefficients zero,
since a_(2n)=alpha*a_n. Its odd coefficients are exactly
those of f. Apply this to both the hypothetical eigenform
and f0, using each one's own U2 eigenvalue. The weight-two
Sturm bound at Gamma0(4p) is p+1, since the index is
6(p+1). The verified odd prime eigenvalues including U_p
and T_q, multiplicativity, and prime-power recurrences
give equality of all odd coefficients through that bound.
The even coefficients and constant terms are zero.
Consequently the depleted forms are congruent globally
modulo the chosen place, by Sturm. In particular
a_ell(f)=a_ell(f0) mod q at all ell not dividing 2pq.
Chebotarev and Brauer-Nesbitt, with F35 absolute
irreducibility, give E[q] ~= E0[q] globally.
This proves identification for all branches, including
the alternative U2 residue -2 at p=23. No assumption
that two systems with merely a few matching traces are
isomorphic is made. As in F38 the reduction of a normalized
eigenfunctional from characteristic zero remains nonzero;
rank tests apply over all residue-field extensions.

## 2. Local constraints at 2, p and q

Write e=v2(C) mod q, ep=v2(C) mod p, t=v_p(A) mod q!=0.
The exact F37 normal form supplies coefficient classes
D_A=p^t, D_B=1, D_C=2^e in Q*/Q*^q, and C's p-class
2^ep. Use all saved F37 ep and (e,t) projections, ignoring
joint correlations (which only enlarges the necessary set).
If a list was truncated, restore the full ambient set.
Only previously explicit zero exclusions are kept.
This avoids assuming that an omitted tuple was impossible.

For reference minimal discriminant valuations d2,dp,
all dp are nonzero mod q. At 2, if d2=0 mod q,
the reference mod-q representation is unramified there;
hence e=4 mod q by F18. If d2!=0 mod q,
ramification requires e!=4 mod q, and the same global
isomorphism must have compatible symplectic type at 2,p:
 (e-4)*t*d2*dp must be a nonzero square mod q.
This is the Tate-basis criterion of F39, since the
minimal discriminant valuations of E are 2e_actual-8
and 2v_p(A). We use only a necessary square-class test.

At q=5 the references have good reduction with integer
traces -3,4,2 respectively for p=13,23,71.
For 13,71 the traces are not +/-1 mod5. The ordinary
unramified constituent (or the supersingular inertia
criterion) therefore forces good reduction of E at q,
as in F39. For 23 its trace is -1 mod5, so we allow
multiplicative reduction as well. If the curve is good
at q, the ordinary or supersingular local representation
forces equality of a_q modulo q; we conservatively
allow both signs for the Legendre ratio curve.

Use Acoef=t F_q(p), Ccoef=e F_q(2). In the good case
normalize C to C0=1-q*Ccoef modulo q^2 by a qth-power
unit. Exhaust B=b^q, b=1,...,q-1, and set A=-C0-B.
Require A unit, F_q(A)=Acoef and the trace of the
Legendre curve for u=A mod q to be +/-a_q(E0) mod q.
If bad reduction at q is permitted, retain all three
q-dividing placements from F37: Ccoef=0, Acoef=Ccoef
or Acoef=0, respectively. No good-reduction assumption
is made for (23,5). Combine with the dyadic conditions.

At p=23 both U2 branches have the same residual
representation of 46a1, whose d2=10 is divisible by 5.
The F37 coefficient list (e,t) has e=2 or 3 only.
Hence the necessary e=4 is impossible, irrespective
of any q-dividing placement. At p=71 the dyadic and
local good-trace constraints give an empty set. At p=13
there remain 12 necessary tuples in the conservative
superset, treated in the next section.

## 3. Complete auxiliary prime certificates for (13,5)

At each listed prime ell, E[5] ~= 26a3[5] forces good
reduction because the reference trace differs from
both +/-(ell+1) mod5. For u=A/C mod ell, impose
chi_p(u)=chi_p(2)^(-ep) if p|ell-1 and
chi_q(u)=chi_q(p)^t chi_q(2)^(-e),
chi_q(1+u)=chi_q(2)^(-e) if q|ell-1.
Allow both trace signs, as in F37/F40.
Enumerate every nondegenerate ratio u and count points
for all matching character targets, with an independent
square-root point count. Keep the SAME coefficient tuple
throughout. The actual witness sequence is:
131: 12 -> 4 (reference trace -21)
521: 4 -> 3 (reference trace -9)
911: 3 -> 1 (reference trace 30)
1171: 1 -> 0 (reference trace 65)
Thus no possible tuple remains even in the enlarged
superset. This excludes the entire directed pair.

## 4. Executed results and limits

(13,5): 24 initial projected tuples, 12 after local tests, 0 final.
(23,5): 30 initial projected tuples, 0 after local tests, 0 final.
(71,5): 142 initial projected tuples, 0 after local tests, 0 final.
F40 excluded 545/552 directed pairs. F41 excludes three
more, reaching 548/552; the four remaining pairs are
(31,5), (31,7), (43,5), (43,7). Neither of the p=43
representations has been identified by this certificate.
No claim of rational-point classification on X(5) or
X(7) is made. The weight q+1 branch, generic supports,
and all complete Beal signatures remain unresolved.
No bound on L or on the integer bases is needed.

Audit executed in JS: 40 scalar Sturm-prime
rank tests, 1989 independent good Hecke row
comparisons, 5310 boundary coordinates,
45708 commutator entries, 32
local unit checks, 31 trace counts (including
references), 2726 character comparisons,
20 tuple target constructions. The full local
and auxiliary tables are committed. Standalone Node or
Sage not separately run. Mac BNF untouched.

References:
John Cremona, ecdata, allcurves/allcurves.00000-09999,
https://github.com/JohnCremona/ecdata ; curve coefficients
were retrieved directly from the repository. See also
https://www.lmfdb.org/EllipticCurve/Q/26/ and
https://www.lmfdb.org/EllipticCurve/Q/142/ .
F18,F35,F37,F38,F39 for level lowering, Tate and local
representation criteria, Sturm, and modular symbols.
The odd-depletion comparison is justified explicitly above.
