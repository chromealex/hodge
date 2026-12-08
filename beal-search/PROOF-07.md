# PROOF-07 — trace sieve for the signature (3,4,13)

## Scope and dependencies

An unconditional necessary-condition calculation, conditional only on the correctness of established theorems cited below (no abc or GRH assumption). It does not settle any new complete generalized Fermat signature. Research priority is not asserted. The published Freitas–Naskrecki–Stoll theorem is used rather than reproved.

## Reduction, all orientations

Write U for the positive fourth-power base, V for the signed cube base and W for the signed thirteenth-power base. Every positive Beal solution with exponent multiset {3,4,13} gives
a^2+b^3=c^13, with a=U^2, b=V, c=W and abc != 0.
Specifically:
- A^3+B^4=C^13: (a,b,c)=(B^2,A,C).
- A^3+B^13=C^4: (a,b,c)=(C^2,-A,B).
- A^4+B^13=C^3: (a,b,c)=(A^2,-C,-B).

Swapping addends does not matter. All three are pairwise coprime by the original equation and primitivity. Allowing signed b,c and positive a does not lose solutions.

The associated Frey curve E: y^2=x^3+3b x-2a has invariants
c4=-144b, c6=1728a, Delta=-1728(a^2+b^3)=-1728c^13.
In particular it is nonsingular over Q. Freitas, Naskrecki and Stoll, *The generalized Fermat equation with exponents 2, 3, n*, Compositio Mathematica 155 (2019), Lemma 8.2, proves that E[13] is symplectically isomorphic up to quadratic twist to the 13-torsion of one of the curves with Cremona labels 96a2, 864a1, 864b1, 864c1. We only use isomorphism as Galois modules, not the stronger symplectic constraint.

Source: https://www.mathe2.uni-bayreuth.de/stoll/papers/genfermat-final.pdf (printed page 37, Lemma 8.2); https://arxiv.org/abs/1703.05058.
Curve coefficients (Cremona labels, not LMFDB's different numbering):
https://www.lmfdb.org/EllipticCurve/Q/96a2/
https://www.lmfdb.org/EllipticCurve/Q/864/ (including the rows for 864a1, 864b1 and 864c1).
The four models are y^2=x^3+x^2-17x-33; y^2=x^3-3x+6; y^2=x^3-24x+48; y^2=x^3+24x-16, respectively. Their conductors are 96 or 864.

## Lemma: finite support of quadratic twist

For every prime q outside {2,3,13}, E has good reduction if q does not divide c. If q divides c, then q does not divide b, c4 is a unit, the displayed equation is minimal and has multiplicative reduction, with v_q(Delta)=13 v_q(c). By the Tate curve description of multiplicative reduction, at q !=13 the mod-13 representation is unramified when 13 divides the valuation of the minimal discriminant. Indeed the extension of the cyclotomic character by the trivial character is controlled by the Tate parameter, whose valuation is a multiple of 13; adjoining a thirteenth root of its unit part is unramified at q. The possible nonsplit twist is unramified. Good reduction also gives an unramified mod-13 representation (Neron–Ogg–Shafarevich).

Each of the four target curves has good reduction outside {2,3}. Consequently the quadratic character in the isomorphism must be unramified at q outside {2,3,13}: otherwise inertia would act as a nontrivial scalar -1 on one of the isomorphic mod-13 modules but trivially on the other. Every rational quadratic character comes from a signed squarefree integer d; odd primes dividing d ramify. Thus it is sufficient to retain d in {+/-1,+/-2,+/-3,+/-6,+/-13,+/-26,+/-39,+/-78}. We deliberately keep 13 in the support; no stronger restriction at 13 is assumed.

## Lemma: exact trace filter at q

Take a prime q>=5, q!=13. Enumerate square residues a (including zero), every residue b, and retain only pairs for which s=a^2+b^3 is a thirteenth power modulo q. The condition that at most one of a,b,s is zero is necessary by pairwise coprimality. It is equivalent to at most one of U,V,W being zero modulo q. The pair (a,b) determines s, and all such pairs are explicitly enumerated. Signs of b,c are permitted and all square values of a are included, so this is a necessary filter for all orientations.

If s!=0, the curve has good reduction. Its Frobenius trace is
t=-sum_{x in F_q} chi_q(x^3+3b x-2a),
where chi is the quadratic character, including chi(0)=0. This follows by counting affine points plus the point at infinity. If s=0, b is a unit, the cubic factors as (x-r)^2(x+2r), r=a/b, with r^2=-b. The sum formula gives t=chi_q(3r), equal to +1 for split and -1 for nonsplit multiplicative reduction. The unramified mod-13 representation has Frobenius trace t*(q+1) modulo 13 (Tate curve). This is distinct from merely using the trace of the singular plane cubic.

If the target is curve F with twist d, the necessary congruence is
trace(E[13],Frob_q) = chi_q(d) * a_q(F) mod 13.
Here q does not divide d, and a_q(F) is obtained by direct point counting on the target model. A fixed (F,d) must pass at every tested prime; a failure at any single prime eliminates that global combination. No assertion that passing implies existence is made.

## Computation and corollaries

For all 43 primes from 5 through 199 other than 13, enumerate 261031 (a,b) profiles (including 2083 nodal profiles) and 172 target traces. The exact character-sum generator and independent verifier (point-count frequency tables, exact BigInt powers, independent primality and nodal splitting check) agree. Of the 64 combinations, 42 fail and 22 survive: 8 for 96a2, 4 for 864a1, 2 for 864b1, 8 for 864c1. The two twists for 864b1 are d=-6 and d=78.

Using the 22 surviving combinations, test each zero-coordinate branch separately at every prime. There are 70 pairs (q, coordinate) with no compatible survivor. Results and full per-prime count tables are in results/frey13-07.json. All three zero-coordinate branches are forbidden at q=11,29,43,47,59,71,83,103,193. In particular every primitive hypothetical solution of A^3+B^4=C^13 satisfies gcd(ABC, product of these nine primes)=1. For the other orientations, restrictions follow the exponent-associated base, not its position in the equation.

These are global necessary conditions inferred using modularity/level lowering, not a pure local obstruction to the original Diophantine equation. Counts refer to residue pairs, not positive integral solutions. The result eliminates neither all four base curves nor all twists of any one curve. It is not a proof of Beal, and the 22 surviving combinations are not an enumeration of distinct modular-curve twists up to isomorphism. The 64 combinations were a safe overapproximation, not a minimal starting list.

## Limitations and next boundary

The cited theorem already includes additional symplectic and 2-adic/3-adic restrictions not used here. Combining those restrictions with the 22 survivors is the next task. A separate recent unreviewed report (https://airr.science/papers/ARR-2026-2VBSQVVEPW9CC9JR/) claims partial results at p=13 and resolution at p=17; do not infer novelty or accepted status from this report. Further work needs global arithmetic on the relevant twists of X(13), or stronger congruences from symplectic types, not merely larger ordinary residue tables. Full rational-point determination, proof of global impossibility, Lean formalization, and peer review remain outstanding.
