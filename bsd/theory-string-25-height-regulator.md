# BSD-STRING-25 — CM height pencil and exact unit regulators

Base 781c9a55c9ec31f6c109cd5ee6f117db725a1752. This stage establishes six genuine normalized cyclotomic height determinant residues for E34, not six new Sha closures. It also proves a symmetry obstruction to deducing cyclotomic nondegeneracy from anticyclotomic nondegeneracy alone.

## 1. CM symmetry

Let K=Q(i), J=[i], V=E(Q) tensor Q_p, with p good split ordinary. Complex conjugation has eigenspaces V and JV on E(K) tensor Q_p: J interchanges them since conjugation sends J to -J, and the invariant part is V by rational descent. Work in the basis (P,Q,JP,JQ), using established rank two. For the canonical symmetric p-adic height with ordinary unit-root splittings, the character of the idele class logarithm determines conjugation parity; the cyclotomic character is even and the anticyclotomic character odd. Isogeny functoriality and J's degree one imply h(Jx,Jy)=h(x,y) and h(Jx,y)=-h(x,Jy). The unit-root splitting is preserved by J since J commutes with Frobenius over each split completion.

Thus the cyclotomic height matrix over K is diag(A,A), with A symmetric, and the anticyclotomic matrix is [[0,B],[B^t,0]], where B=[[0,d],[-d,0]]. Here A denotes the restriction of the K-height, which under the norm normalization is twice the Q-height; this unit factor does not affect nondegeneracy or unit status at odd p. Direct calculation gives det(A+sB)=det(A)+s²d². The full 4x4 pencil has determinant (det(A)+s²d²)^2, by diagonalizing the CM operator after extending scalars if necessary. Neither d!=0 nor nondegeneracy in a generic pencil direction forces det(A)!=0. For example A=[[1,1],[1,1]], d=1. The transcendental strict-local slope of STRING-24 also does not by itself exclude a singular height matrix: a rank-one matrix with transcendental slope can have nonzero quadratic value on every nonzero algebraic-coordinate vector. No analytic identification of this pencil with a Katz measure is proved here.

Prior art: Mazur–Stein–Tate, Computation of p-adic heights and log convergence, DOI 10.4171/dms/4/17, Remark 2.2 (Galois parity); Mazur–Tate, canonical height functoriality, as cited in the literature; Burungale–Disegni, DOI 10.5802/aif.3381, introduction distinguishes nonvanishing from nondegeneracy. A directly overlapping pencil appears in Jannik Wappler's 2026-12-07 preprint https://hexagonmath.org/2612.00723v1, whose abstract mentions alternating entry and a Katz-measure interpretation. Its disclosure says primarily AI-generated, no human understanding of its parts; we neither rely on nor certify its analytic theorem. This elementary pencil is not claimed new.

## 2. Exact first normalized digit of the cyclotomic height

Use the Mazur–Stein–Tate normalization H(R)=log_p(sigma_p([m]R)/D)/ (p m²), where x([m]R)=a/D², y([m]R)=b/D³ with coprime numerators and positive D; mR must have nonsingular reduction at all bad places and reduce to O at p. The logarithm kills p and roots of unity, and sigma_p is the canonical ordinary sigma function on the formal group. This is MST section 2.8. The displayed Weierstrass equation is globally minimal: away from 2 and 17 the discriminant is a unit; at 17 its valuation is 6. At 2 a nonminimal transformation would have u=2 and integral r,s,t with 4|(3r-s²), 4|t, 16|(-1156+3r²-2st). If r is odd the last numerator is odd, impossible. If r is even then s is even and r is 0 mod 4, so the last numerator is 12 mod 16, also impossible. The valuation of the discriminant at 2 is 12, so no higher scale need be tested. The usual integral change-of-variables criterion is used.

For a1=0 the sigma expansion in t=-x/y is t+0*t²+O(t³), with integral coefficients at good ordinary p>=5 (Harvey, Efficient computation of p-adic heights, Theorem 2 and its stated c2=a1/2). Since t is in p Z_p, sigma(t)/t=1 mod p². Also t/D=-a/b, a p-adic unit (both a and b are units). Therefore, for m prime to p, the exact identity modulo p is

    H(R) = ( ((-a/b)^(p-1) - 1)/p ) / ((p-1)*m²) mod p,

where exponentiation is evaluated modulo p², dividing the resulting multiple of p by p. This uses log_p(u)=log_p(u^(p-1))/(p-1) and log(1+pz)=pz mod p². No E2 calculation, floating-point logarithm, approximate rational point or high-order sigma coefficient is needed for this first normalized digit.

For each tested p we take m=N=#E(F_p), independently counted. This is a unit by full rational 2-torsion and Hasse (4|N and N<3p). For each of P,Q,P+Q compute [N]R with exact rational arithmetic; verify weighted denominators, curve identity, formal reduction at p, and nonsingularity at both bad primes 2,17 (when D is divisible by a bad prime the point reduces to O, otherwise verify the affine partial derivatives). These checks establish the hypotheses, rather than assuming that N always clears bad components. Compute B_H(P,Q)=(H(P+Q)-H(P)-H(Q))/2, the symmetric bilinear form normalized with diagonal H. This is -1/2 times MST's pairing, so unit status is unchanged at odd p. The replay also independently doubles m for p=5,13 and verifies the residues agree.

    p   N   H(P) H(Q) B_H(P,Q) determinant mod p
    5   8     4    2     4       2
    13  20    5    3     6       5
    29  40   12    5    15       9
    37  40   31    5     5      19
    41  52   14   33    17       9
    53  68   47    7    35       5

All six determinants are units. In particular the ordinary cyclotomic height is nondegenerate on the rank-two Mordell-Weil space for these six primes. This is an exact finite verification, not a proof of Schneider's conjecture at every prime.

## 3. Global saturation at the same six primes

The same normalization is integral on the entire free Mordell-Weil lattice for every good ordinary p>=5 for this curve. Indeed j=1728 is integral, so bad reduction is additive, not multiplicative; component group orders divide 12 (each is at most 4 by Tate's algorithm). For any nontorsion rational point use m=12*N. It is prime to p and sends the point to nonsingular reduction at every bad prime and to O at p. The sigma quotient in section 2 is a unit, so log_p/p is integral; m² is a unit. Torsion has zero height. Polarization divides by 2, a unit, so the entire pairing is integral on the free lattice. Let P,Q span a sublattice of index I in the rank-two free Mordell-Weil lattice. Determinants scale by I². A unit determinant on P,Q implies p does not divide I. Hence P,Q are a Z_p-basis of the completed free Mordell-Weil lattice at each of the six tested primes, not merely independent points. This is an arithmetic consequence independent of Sha finiteness. It gives no bound on the strict Selmer quotient.

## 4. Limits and next step

No proof of nonzero generalized Kato class from these height computations: a comparison needs a genuinely nonzero analytic leading coefficient (or an independent Selmer upper bound). In particular a unit Mordell-Weil height determinant does not by itself prove a finite or trivial Sha. No new primary closure. Next use an independently certified cyclotomic p-adic L-function coefficient in the same normalization and compare with a precisely verified main-conjecture/control/leading-term theorem; check that each input applies to this CM curve, and distinguish finite from trivial primary Sha. Do not equate any nonzero height with such an analytic coefficient.

Reproduce with node bsd/string-height-regulator-check.mjs (no dependencies). Exact JS rational arithmetic and all assertions executed in the connector runtime; no repository-wide test, Sage/PARI independent check, or expert review. Literature verification: indexed excerpts from MST sections 2.7–2.8 and Remark 2.2, Harvey Theorem 2 (https://doi.org/10.1112/S1461157000000528, journal indexed excerpt), Sage documentation padic_sigma, Cremona Computing in Component Groups of Elliptic Curves (https://johncremona.github.io/papers/component.pdf, abstract), and Castella's CM Kato-class abstract (https://arxiv.org/abs/2204.09608). No full PDF opened; no new general height theorem claimed. Specialized residue table and saturation certification priority unverified.
