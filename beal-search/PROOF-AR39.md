# PROOF-AR39 — Simple CM Jacobians, exact torsion certificates, and dyadic logarithmic independence

## 1. Scope and literature exclusion at exponent 7

Retain AR38: any hypothetical primitive A^3+B^5=2^r, A,B>1 odd, r>=3, lies on C_s: x^3+y^5=2^s for s in {1,4,8,13}, with r=15k+s, k>=1, x=A/2^(5k), y=B/2^(3k). The exact linked denominator conditions are essential.

There is an additional known-result exclusion: 7 does not divide r, by Theorem 1 of Sander R. Dahmen and Samir Siksek, On the generalized Fermat equation x^5+y^3=z^7, working paper dated July 2024, https://few.vu.nl/~sdn249/GFE357.pdf . If 7|r, take (X,Y,Z)=(B,A,2^(r/7)). The theorem's even-Z alternative requires 2*3*5|Z, impossible; its other alternative requires Z odd. Theorem statement verified on the first PDF page. This is a deduction from a working-paper theorem, not an independent proof or a claim that the full (3,5,7) signature has already been peer-reviewed. The stronger 2026 preprints of Peter Chocian (arXiv:2609.26996) and Manvir Jaswal (DOI 10.5281/zenodo.22983849) were located; their complete proofs were not audited and are not needed. Keep this literature-dependent exclusion distinct from the unconditional computations below.

## 2. Canonical projective model and absolute simplicity

Write c=2^s. With homogeneous coordinates [a:b:c2:d] (c2 is a coordinate, not the constant c), the smooth projective curve is the intersection
 a*c2=b^2,
 d^3+b*c2^2=c*a^3.
On a!=0 this is [1:y:y^2:x]. At a=0, b=d=0 and the only point is O=[0:0:1:0]. It is smooth, since the partial derivatives of the first and second equations with respect to a,b respectively are both nonzero there, and independent. The affine equation is smooth in characteristic zero and in characteristics l not dividing 30 (the two partial derivatives vanish simultaneously only at x=y=0, impossible since c is a unit). The complete intersection over such fields has no other components at infinity, and the affine curve is geometrically integral: the degree-five Kummer cover x-line is irreducible since c-x^3 has simple roots. This gives good reduction at all l not dividing 30, and a smooth point at infinity even in the integral model at 2. The projective model is smooth over Z_l at the stated good primes by the relative Jacobian criterion. Near O at 2, the explicit chart in section 4 supplies smoothness over Z_2.

At infinity x,y have poles of orders 5,3. A basis of regular differentials is
 omega=dx/y^4, x*omega, y*omega, y^2*omega.
Indeed the orders at infinity are 6,1,3,0 and the expressions are regular at every finite point (at y=0 use 3*x^2 dx=-5*y^4 dy). There are four independent forms, equal to the genus. The automorphism g:(x,y)->(zeta_3*x,zeta_5*y) acts on these forms through powers of zeta_15 with exponents respectively 8,13,11,14, taking zeta_3=zeta_15^5 and zeta_5=zeta_15^3. These four exponents and their negatives are exactly the eight units modulo 15. The induced endomorphism of the Jacobian has minimal polynomial Phi_15 (the action on the full complex first cohomology has these eight eigenvalues). Hence Q(zeta_15) embeds into End^0(J_C), of degree 8=2*dim(J_C), providing CM.

For this Galois CM field, the CM type is represented (up to complex conjugation convention) by {8,11,13,14}. Its stabilizer in (Z/15Z)^* is trivial, checked exactly by multiplying by the eight units. Therefore the CM type is primitive, so the Jacobian is absolutely simple by the classical CM-type criterion (Bouw et al., Bad reduction of genus three curves with complex multiplication, arXiv:1407.3589v2, Theorem 3.2 and Proposition 3.3; printed page 8 verified). That criterion is general even though the paper studies genus 3. Every nonconstant morphism to a positive-genus curve of smaller genus would induce a nonzero surjective homomorphism of Jacobians, contradicting simplicity. In particular there is no elliptic or genus-two quotient. This does not forbid covers or nonabelian descent, and does not compute the rank. The CM computation is a classical application, not an originality claim.

## 3. Exact rational torsion calculation

At each l in {7,11,13,17,19}, compute #C_s(F_(l^j)) for j=1..4. When at least one of 3,5 is coprime to l^j-1, the corresponding power map permutes the field, so the count is l^j+1 (including O). Otherwise construct a finite field by a monic polynomial of degree j verified to have no monic divisor of degree <=floor(j/2), so irreducible; enumerate histograms H3,H5 of cubes and fifth powers. Then #C_s=1+sum_a H3(a)H5(2^s-a). This is an exact finite computation, not a search for rational points. All small finite field operations are exact integers, with sizes below JavaScript's safe integer limit; all Newton coefficient arithmetic uses BigInt.

Let S_j=l^j+1-#C_s(F_(l^j)). For L(T)=sum_{i=0}^8 c_i T^i, Newton identities give c_0=1 and j*c_j=-sum_{i=1}^j S_i*c_(j-i) for j<=4. The functional equation gives c_(8-i)=l^(4-i)*c_i for i<4. The Weil theorem then gives #J_s(F_l)=L(1). The accompanying verifier also checks Weil bounds on the point counts. Here are the resulting orders (columns l=7,11,13,17,19):
 s=1: 2493,16880,28848,83760,120699
 s=4: 2493,11555,28848,83760,120699
 s=8: 2388,18875,28263,83760,142704
 s=13:2493,18875,28848,83760,120699
 Their gcd for each s is 1.

For complete torsion rigor use the prime-to-l injection of rational torsion into good reduction at l. For a possible torsion prime outside the five test primes, divisibility of all five orders is impossible. For each of the five primes, the verifier checks that at least one of the OTHER four orders is not divisible by it. Thus J_s(Q)_tors=0 for all four s, without assuming that reduction on l-primary torsion is injective. This is an exact unconditional torsion certificate with standard Weil/reduction theorems. In particular, if rank J_s(Q)=0, C_s(Q)={O}: the Abel-Jacobi map P->[P-O] is injective for a smooth positive-genus curve (otherwise a degree-one function would give genus zero). For s=1 the point (1,1) implies rank>=1, since its class is nonzero and torsion is absent. No rank computation has been made for any of the four curves; rank zero must not be inferred from torsion zero.

## 4. Every candidate belongs to one explicit smooth dyadic disk

Use chart c2=1 of the projective model and set t=d=x/y^2, z=b=1/y; then a=z^2 and the equation becomes
 t^3+z=c*z^6.
The infinity section is t=z=0, smooth over Z_2 since derivative with respect to z at O is 1. For a candidate with linked denominators, t=A*2^k/B^2 and z=2^(3k)/B, so v2(t)=k>=1 and v2(z)=3k. In particular every candidate is in the single smooth residue disk at O, even though the whole special fiber at 2 need not be smooth. The equation has a unique analytic solution on this disk, with z=-t^3 h(t), h=1-c*t^15*h^6, h(0)=1. This follows by formal recursion, with integral coefficients, and convergence for t in 2 Z_2; uniqueness in z in 2 Z_2 also follows by the contraction z -> -t^3+c*z^6. In particular h belongs to Z_2[[t^15]]. On the punctured disk,
 x=t^(-5)*h^(-2), y=-t^(-3)*h^(-1).
Let D=t*d/dt. Then the four regular differentials, ordered by leading powers of t, are
 y^2*omega = (-5-2*D(h)/h) dt,
 x*omega = t*(-5-2*D(h)/h) dt,
 y*omega = t^3*(5*h+2*D(h)) dt,
 omega = t^6*(-5*h^2-2*h*D(h)) dt.
The four coefficients in parentheses have integral power series in t^15, with respective constant terms -5,-5,5,-5. The formulas follow by differentiating x and multiplying by z^4 (and then by y^2,x,y).

To identify their local primitives with abelian logarithms, take the Neron model of J_s over Z_2. The Abel-Jacobi map with base O extends from the generic fiber to the smooth chart near O by the Neron mapping property; the section O maps to the identity (separatedness). Therefore its restriction to the formal disk takes values in the formal group of J_s. The formal logarithm paired with an invariant differential pulls back to the unique formal primitive with zero constant term: its differential is the invariant form and the Abel-Jacobi pullback is the corresponding curve differential. These series converge at every point of the open disk in question. For example, after multiplying an invariant differential by a power of 2 to make it integral on the Neron model, the formal logarithm coefficients have at worst the denominators of termwise integration of integral invariant differential series (restrict to homogeneous degrees); convergence on the open formal unit polydisk follows. Its value agrees with the abelian logarithm on the formal group. This argument uses a smooth chart and the Neron mapping property, NOT a good-reduction assumption for J_s at 2. It also avoids comparing integrals along paths through singular residue tubes. All four formal primitives here converge by the explicit coefficient bound below.

Write I_d(t), d in {1,2,4,7}, for these abelian logarithm coordinates integrated from O. Each has a power series of the form
 I_d(t)=a_0*t^d/d + sum_{j>=1} a_j*t^(d+15j)/(d+15j),
 where a_0 is one of +/-5 and a_j are 2-adic integers. For v2(t)=k>=1, the leading term strictly dominates every later term, because 15j*k>v2(d+15j)-v2(d); indeed d+15j<2^(15j) for j>=1 and d<=7. Hence the exact valuations are
 v2(I_1)=k,
 v2(I_2)=2k-1,
 v2(I_4)=4k-2,
 v2(I_7)=7k.
The signs and unit parts of t do not enter these valuations. No numerical approximation to a rank or logarithm of a known generator is needed for this identity.

## 5. Conditional rank obstruction and valuation-independence theorem

Take m<=4 rational points P_1,...,P_m in the dyadic disk, with distinct positive integers k_i=v2(t(P_i)). Reorder so k_1<...<k_m. Choose any m distinct degrees from {1,2,4,7} and order them increasingly as d_1<...<d_m. Form the square minor of the abelian-logarithm matrix with entries I_(d_j)(t(P_i)). Each entry has exact valuation d_j*k_i-v2(d_j). In the determinant expansion, the permutation pairing the largest degree with the smallest k (and so on in reverse order) is the UNIQUE minimum-valuation permutation by the strict rearrangement inequality: any inversion relative to the reverse pairing can be swapped to lower the sum by the positive product of the differences. The row constants -v2(d_j) do not affect the minimum. The sum cannot cancel in a nonarchimedean field when it has a unique smallest valuation. Hence the determinant is nonzero, and the m log vectors are linearly independent over Q_2.

Consequences for the original equation in any one twist:
- If m distinct denominator levels k are realized for m<=4, then rank J_s(Q)>=m, since the abelian logarithm is a group homomorphism and independent log vectors imply independent classes.
- If rank R_s<4, there are at most R_s distinct admissible positive k for that twist. This is an upper bound on the number of denominator levels, not the number of points at a level or a bound on the numerical size of k.
- Given ANY nonzero annihilating differential with known Q_2 coefficients lambda_d, an admissible positive k must give a tie for the minimum of the at most four affine functions v2(lambda_d)+d*k-v2(d) (ignore lambda_d=0). Otherwise its abelian integral is nonzero. The lower envelope of lines of distinct slopes has at most three switch points; a tie at the minimum can occur only at a switch. Thus such an annihilator gives at most three explicit candidate positive integers k, computable from coefficient valuations. For each k a finite exact integer search suffices. If only one term is present, there is no tie and no candidate. This is a proposed effective finishing method IF a certified rank bound <4 and an annihilating differential with certified valuations are obtained. Neither has been obtained in AR39. Do not equate torsion calculations, the existence of a formal primitive, or an analytic L-value with certified Mordell-Weil rank.

The valuation-independence argument is a global consequence for rational points in this disk, using the abelian logarithm; not a local modular sieve. It does not exclude arbitrary rank >=4 or prove there are no rational points. It does not by itself determine any of the four S-integral point sets.

## 6. Prior art, audit, and scope

Actual searches on 2026-12-09 concerned signature (3,5,7), CM simplicity and p-adic integration at bad reduction. Theorem 1 of Dahmen-Siksek and the general CM criterion of Bouw et al. were read as PDF screenshots, not their entire proofs. For background on abelian integration and the distinction from Berkovich-Coleman integration at bad reduction see Katz and Kaya, p-adic Integration on Bad Reduction Hyperelliptic Curves, IMRN 2022(8), 6038–6115, DOI 10.1093/imrn/rnaa272 (HTML abstract checked; their hyperelliptic algorithm is NOT applied here). The Neron mapping property, formal logarithm, zeta-function formula, Newton identities, CM criterion and nonarchimedean determinant argument are standard. The explicit torsion tables and the specialized linked-denominator logarithm valuations and independence certificate are recorded as PRIORITY UNRESOLVED; no exhaustive prior-art audit, no scientific novelty assertion, no peer review.

The main target, full rational/S-integral point determination for the four curves, remains unresolved. No unrestricted Beal signature solved, no proof of Beal. No work on the user's BNF process. Reproduce node beal-search/verifyAR39.mjs. Exact connector JS checks verify finite field counts and irreducibility, Newton identities and torsion prime exclusions, differential CM type, formal power series and synthetic logarithm valuation/minor dominance. They are not actual Beal points or Mordell-Weil computations. No independent Node/CAS run.
