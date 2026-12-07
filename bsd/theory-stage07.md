# BSD theory stage 07 — exact reductions of an actual elliptic unit, with a rank-two control

## Scope and result

Continue theory-stage06.md. The task is a controlled arithmetic comparison, not another curve census. Use E=E_34: y^2=x^3-1156x, K=Q(i), p=5, m=1, and auxiliary ideal (3). The two known independent rational points are P=(153/4,867/8) and Q=(289/4,4335/8). Their rank-two certificate and the earlier analytic rank-two and 5-adic Selmer dimension-two entries are in stages 23, 26 and 47. We do not assume rank two for any unresolved curve.

This stage actually computes the reductions of the normalized theta unit defining the Agboola–Howard system, and its zeroth and first twisted moments, in eight finite residue fields. It compares with independent isogeny descent evaluations of the two known points. The resulting equality is checked on eight Frobenius elements; an assertion of a global equality requires the additional argument in §6 and its explicit hypotheses. It is not a new rational-origin theorem for unknown-rank curves.

Sources: Agboola–Howard, Ann. Inst. Fourier 56 (2006), 1001–1048, DOI 10.5802/aif.2206, https://web.math.ucsb.edu/~agboola/papers/bisi_aif_2006.pdf, printed pp. 1022–23 (Theta formula, norm relation and twist in Proposition 2.3.1, checked visually). Castella, https://arxiv.org/abs/2204.09608. For the standard conductor formula see https://www.orges-leka.de/pd_kernels_naturals.pdf (Proposition 15.7); for the ray-class description use the main theorem of complex multiplication, as in https://getd.libs.uga.edu/pdfs/milosevic_marko_201812_phd.pdf, Theorem 3.1. For the quadratic Gauss sum identity see https://janschuetz.perso.math.cnrs.fr/lehre/ANT.pdf, Theorem 7.5.3. For the function evaluation description of isogeny Kummer maps see Miller–Stoll, https://mathe2.uni-bayreuth.de/stoll/papers/isogeny-descent.pdf. The explicit reduction and orientation formulas below are derived from these standard facts.

## 1. Ray field and CM character

The CM Hecke character of E_1 on ideals prime to 2 is the primary Gaussian generator: for alpha=a+bi with odd norm, the primary choice has a odd, b even, a+b=1 mod 4, equivalently alpha=1 mod (1+i)^3. This follows from CM and the rational (1+i)^3 torsion on E_1: the point (i,1-i) is a generator (its double is (0,0)); the Frobenius isometry must fix that generator, determining its unit factor. At a prime of good reduction the Frobenius endomorphism is the generator of the chosen prime ideal with this normalization. Extend multiplicatively to ideals.

The twist by sqrt(34) multiplies the character by the primitive quadratic Dirichlet character of discriminant 136 evaluated at the ideal norm. For a primary alpha coprime to 2*17 this gives

psi_34((alpha)) = chi_136(N alpha) alpha,
chi_136(d) = (2/d)(d/17).

Here the first factor is +1 for d=1,7 mod 8 and -1 for d=3,5 mod 8; the second is the Legendre symbol. For alpha=1 mod 68 the norm is 1 mod 8 and 17. Thus the Hecke conductor divides (68), and the usual conductor formula N(E_34)=16*34^2=18496, together with N(E)=|disc(K)|*Norm(f), gives f=(68).

Choose M=3400=2*68*25 and J=K((M)). In the notation of stage 06, J contains the full 5-division field and the degree-five anticyclotomic layer. The full M-division field of this twist equals J: the above Hecke character modulo M factors through the ray class group, and if psi_34((alpha))=1 mod M then alpha differs from 1 by a Gaussian unit mod M. Thus the ray-class action on E[M] is faithful. Use class number one to identify Gal(J/K) with (Z[i]/M)^*/{1,-1,i,-i}. Each orbit has one primary representative. Its size is

|G| = 32*400*256/4 = 819200.

The 5-primary quotient of the modulus 25 is (Z/5)^2, and the 5-part of the ray group for modulus 68 is trivial. On the two 5-adic embeddings of i use +7 and -7 modulo 25. Set eta(alpha) to the difference of the two fourth-power principal-unit coordinates:

eta(a+bi) = (((a+7b)^4 mod 25)-((a-7b)^4 mod 25))/5 mod 5.

This is a homomorphism, since multiplication of numbers 1+5z adds z modulo 5. Conjugation negates eta; it is nonzero and cuts out the first anticyclotomic layer. A different generator of that layer rescales the derivative by a nonzero scalar. For the Tate constituent i -> 2 mod 5, use the complementary character i -> -2 mod 5,

rho_bar(alpha)=chi_136(N alpha)(a-2b) mod 5.

The extra factor 2 in M compared with f*25 is harmless: it increases the modulus at a prime already dividing f. The exact norm relation for Theta in Agboola–Howard, with the root-of-unity factor equal to one for both moduli, relates this layer to f*25. Both eta and rho_bar factor through the latter. Consequently the twisted moments calculated at J are restrictions of the corresponding moments in the original norm-compatible tower, with the same coordinate, by stage 06. No norm-degree division is made.

## 2. Exact theta formula for the auxiliary ideal (3)

For E_n with Weierstrass coordinates x=wp(z), y=wp'(z)/2, the discriminant of the lattice is Delta=64 n^6. For principal ideal (3), scaling the lattice gives Delta((1/3)L)=3^12 Delta(L). The division polynomial psi_3(x)=3x^4-6n^2x^2-n^4 has roots the four x-coordinates of nonzero 3-torsion modulo negation. The product over all eight nonzero 3-torsion points of x-x(U) is (psi_3(x)/3)^2. Inserting these facts in the actual Theta definition of the cited paper gives

Theta_3(P)=Delta^8/psi_3(x(P))^12.

This formula is invariant under lattice homothety and the four Gaussian units, so a primitive M-torsion point P0 realizes Theta(1;(M),(3)) up to a Galois conjugate. Its conjugate corresponding to alpha is Theta_3([alpha]P0); the extra twist sign in the actual action has no effect on Theta_3. The sign still MUST be retained in rho_bar. The unit is evaluated at full modulus M prime to 3, not at arbitrary torsion of unspecified conductor.

In each finite residue field, the zeroth and first moments are

A0=product_{alpha in G} Theta_3([alpha]P0)^(rho_bar(alpha)^(-1)),
A1=product_{alpha in G} Theta_3([alpha]P0)^(eta(alpha)*rho_bar(alpha)^(-1)),

in the multiplicative group modulo fifth powers. These are exactly the stage-06 moments for this coordinate and auxiliary ideal. They are actual finite reductions of a single algebraic unit system; no numerical approximation to a complex period or to a p-adic logarithm is needed.

## 3. Split prime reduction and the necessary generator orientation

The script checks by trial division that the eight rational residue characteristics l=a^2+b^2 are prime, with a=1,b=0 mod M. The prime ideal (a+bi) splits completely in J. Use i=-a/b mod l and Frobenius a+bi, since the primary and twist conditions hold. The group has order (a-1)^2+b^2. The Gaussian cofactor ((a-1)+bi)/M maps the finite-field curve group onto E[M]. A candidate generator is explicitly verified to be killed by M, but not by M/q for any Gaussian prime divisor q of M (1+i,2+i,2-i,4+i,4-i). Thus it really generates E[M] over Z[i]/M. No point-count claim is based on the existence of a single point; the order formula follows from the CM Frobenius theorem.

When comparing different primes it is essential not to choose unrelated orientations of the torsion generator. Its ambiguity includes multiplication by a unit not in the primary ray action. Theta itself ignores that unit, but the dual torsion in the Weil evaluation does not.

Here is an exact algebraic convention. For any primitive generator R of E[M], compute z_M=e_M(R,[i]R) by Miller functions, using a fixed Weil pairing convention. It has order M. Put z_136=z_M^(M/136) and

sqrt34(R)=(1/2) sum_{t mod 136} chi_136(t) z_136^t.

By the quadratic Gauss sum identity its square is 34, and replacing R by alpha R multiplies this square root by chi_136(N alpha): the pairing changes by the determinant N alpha. Choose the unique Gaussian-unit rotation P0 of R with

[M/(1+i)^3]P0=(34 i,34 sqrt34(R)(1-i)).

The quotient M/(1+i)^3 is -M/4-i M/4. The right-hand side is the twist of the rational generator of E_1[(1+i)^3]. The condition is invariant under the actual Galois action: a primary alpha acts as 1 on this small torsion, and the twist sign is precisely the change in the Gauss sum square root. Exactly one of the four unit rotations satisfies the condition, since they act freely transitively on the four generators of the small torsion. Hence normalized primitive M-torsion generators form one full Galois orbit, with the same convention at every residue prime. A choice of the inverse Weil pairing convention would leave the quadratic Gauss sum unchanged (the quadratic character is even).

The program verifies that z_M has exact order M, independently compares the direct Miller quotient with an offset-divisor pairing computation, checks sqrt34(R)^2=34 and the orientation condition, and checks that rotating by i did not change z_M. This resolves the otherwise uncontrolled sign/rotation of the point evaluations. The resulting chosen base Theta unit may differ by conjugation from another standard complex-lattice base choice; that does not change the direction of the primitive specialization.

## 4. Independent Weil-function evaluation and local control

Let S=[M/5]P0 and Tdual=[i-2]S. The code checks that Tdual has exact order 5 and i acts on it as 3, so it is in the complementary CM component. Use the usual Miller function f with divisor 5(Tdual)-5(O). For each known rational point X in {P,Q}, evaluate f(X+R)/f(R) using a finite-field auxiliary R with disjoint support and nonzero denominators. This is evaluation on a degree-zero divisor of the normalized descent function; changing f by a scalar cancels. It gives the multiplicative Kummer evaluation paired with Tdual, up to the single fixed convention. The construction of Tdual from the normalized generator makes this convention coherent across residue primes. Three distinct auxiliary evaluations are checked to have the same fifth-power residue for each point and prime.

Take fifth-power residue logs by raising a finite-field unit to (l-1)/5, then expressing the answer in a chosen primitive fifth root. Using a different fifth root rescales all entries in that row identically; the fitted coefficients are unchanged. The actual theta moment is accumulated by these logs, and on the first prime independently by multiplying the weighted theta values themselves and taking the resulting fifth-power residues.

The eight rows, in the order of the saved report, are:

| l | log A0 | log A1 | log B(P) | log B(Q) |
|---:|---:|---:|---:|---:|
|23126801|0|0|1|4|
|46240001|0|1|1|2|
|57813601|0|1|3|0|
|115606801|0|1|0|3|
|208100401|0|3|0|4|
|231213601|0|0|3|2|
|231227201|0|1|1|2|
|289000001|0|2|3|3|

The first two rows alone form an invertible matrix over F_5 and give the unique vector (2,2) by testing the 25 possible coefficient pairs. The remaining six rows verify that vector without fitting it again. The nonzero A1 in several rows is an exact nontriviality witness for the raw first moment in J^*/J^{*5}; if it were a fifth power globally, every good residue would be a fifth power.

The program also checks the actual curve equations over Q and computes the exact formal parameters t=-x/y of [8]P and [8]Q using rational arithmetic; their residues modulo 125 are 70 and 80, respectively. E_34(F_5) has order 8 (a_5=-2). Both parameters belong to 5 Z_5. The formal logarithm agrees with t modulo 25 there, so their normalized logarithms after division by 5 are 4 and 1 mod 5. Thus 2*4+2*1=0 mod 5, the necessary local vanishing condition for the fitted fine direction. This is a separate local check, not a proof of global comparison.

## 5. What was actually computed

Python standard-library integer and rational arithmetic (no Sage, PARI, Magma or approximate algebraic recognition) executed the entire script locally in the Linux container. Eight full primary-residue orbits of size 819200 were evaluated, total 6553600 theta-value reductions; each eta fiber had size 163840. All assertions passed. The full generators, primitive pairings, Gauss roots, dual torsion, residue logs and fit are recorded in theory-stage07-results.json. Reproduce:

    python3 bsd/theory-stage07-residues.py

The source is the script used for these calculations; an independent Mac replay is pending. The computation does NOT construct the enormous number field as a polynomial extension or extract fifth roots in it, and does not check all Frobenius elements or all p-power precisions. It is an exact finite residue computation of the unit and descent functions, not a proof that a congruence holds at all primes. It uses standard CM and Kummer theorems to interpret the exact residues.

## 6. Conditional mathematical consequence for the already solved control

Assume the stage-03/04 arithmetic hypotheses at this control: the relaxed module is rank one, the nonzero fine diagonal class specializes as described, the two-dimensional ordinary Selmer condition and nonzero localization give minimal global unit order at least 1. The earlier saved stage-23 computation provides the cyclotomic Selmer corank 2 for E_34 at p=5 and stage 26 certifies the prior point data. We do not independently re-establish every hypothesis of Castella's theorem or the main conjecture here.

Under those hypotheses the actual auxiliary unit (3) has global augmentation order exactly 1: order >=1 is the earlier theoretical implication, and order >=2 would make the raw first moment a fifth power, contrary to the nonzero residues computed above (by stage 06). This uses no additional assumption that the anticyclotomic analytic order is exactly 2. The first unit derivative is integral and nonzero mod 5 in this normalization.

There is also a way to upgrade the finite comparison to a global mod-5 identity FOR THIS CONTROL, conditional on its previously established Selmer dimension and the derivative's membership in it. The two global point classes are independent rationally and span the two-dimensional CM-projected Selmer space over K (the induction/Shapiro identification for E/Q). The independent first two residue rows prove their reductions modulo 5 are independent, by restriction and the common Weil pairing. Hence their integral span is saturated in the lattice of integral cohomology inside their rational span: if a rational combination with a negative coefficient valuation were integral, multiply by the smallest clearing power of 5; a nonzero mod-5 relation would result, contradicting independence. The relevant integral cohomology is torsion-free and reduction identifies its quotient modulo 5 with a subgroup of the finite cohomology, by nontrivial residual CM character and the coefficient exact sequence.

Thus, with those prior inputs, the integral derivative is an integral combination of these two point classes, and its coefficients are (2,2) modulo 5 by the first two reductions. This is NOT a new proof of rational origin for an unknown-rank curve. It relies on the control already having the full two-dimensional Mordell–Weil span, so using the same reasoning for an unresolved curve would be circular. Without those inputs the eight reductions alone yield only the finite comparison.

No assertion about a universal leading coefficient formula, all-prime finiteness of Sha, or general BSD is made.

## 7. Next test

The constructive issue is now concrete. Extend the finite moment comparison to m=2 (modulo 25) with the conductor and anticyclotomic coordinate adjusted accordingly; keep the same torsion orientation and verify compatibility under reduction mod 5. The exact orbit grows quickly (naively enlarging both split-prime conductor exponents from 2 to 3 multiplies the ray orbit by 25), so exploit cosets and norm formulas rather than materialize the full field. Separately investigate whether the coefficient pair can be predicted directly from the two formal logarithms, and which of the needed comparisons could be established without a known second point. Do not equate any finite set of residue agreements with a global rational-origin theorem for the unresolved family.
