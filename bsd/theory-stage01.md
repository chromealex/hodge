# BSD theory stage 01 — structural obstructions, uniform constructions, and the rank-two descent target

## Scope and policy

Stop expanding the numerical census as a primary research method. Preserve all prior computational work (including the partial Stage 50 data) without asserting an unverified aggregate result. From this point, a theoretical step must give an actual proof of an implication, a precisely stated missing lemma, or a falsified proposed implication. No numerical percentage measures progress towards a universal BSD proof.

This note proves structural facts and an explicit uniform rank lower bound. It does NOT prove general BSD, the rank-two converse, or the full leading coefficient formula. The geometric ideas, Kummer maps, and twist constructions are standard in the literature; no originality or research priority is claimed.

## 1. No rational formula in the parameter alone

**Proposition.** Let X(N),Y(N) be rational functions in Q(N). If the equation Y(n)^2 = X(n)^3 - n^2 X(n) holds at infinitely many distinct rational n where both functions are defined, then Y=0 and X belongs to {0,N,-N} as a rational function.

**Proof.** The residual rational function vanishes at infinitely many values, hence vanishes identically. Extend Q(N) by s with s^2=N; this is Q(s). The coordinates x=X(s^2)/s^2 and y=Y(s^2)/s^3 give a rational map from the projective s-line to E_1: y^2=x^3-x. Since the elliptic curve is proper and the source is a smooth complete curve, the map extends to a morphism. A nonconstant map of degree d would give -2=d(0)+R with R>=0 by Riemann–Hurwitz in characteristic zero, a contradiction. Both coordinates are constant. The involution s -> -s fixes x and negates y, so y=0 and x is 0,1,or -1. This proves the assertion. The point at infinity is also a constant section.

**Corollary.** A finite list of rational-function formulas in N, even selected by congruence or other arithmetic tests, cannot produce a non-torsion point on E_n for infinitely many n. Each non-torsion formula has only finitely many valid specializations. This does not exclude algorithms using arithmetic quantities (prime factors, modular forms, p-adic limits, algebraic cycles, etc.).

A related obstruction applies to rational formulas in freely varying independent parameters d_1,...,d_k with N=d_1...d_k: the extension by sqrt(N) is a rational function field in d_1,...,d_(k-1),s, since d_k=s^2/(d_1...d_(k-1)). A rational map from a rational variety to a constant elliptic curve is constant (restrict to generic lines over an algebraic closure, or use the Albanese). The same involution argument applies. This is an identity-level assertion; for formulas tested only on a special set of tuples, Zariski density must be established before drawing the conclusion.

## 2. What a successful algebraic parametrization requires

Let f(t) be squarefree and nonconstant, C the smooth projective curve s^2=f(t), and E_f the twist y^2=x^3-f(t)^2 x. Under base change to Q(C), a point on E_f becomes a morphism phi:C -> E_1, anti-invariant under the hyperelliptic involution. If C has a rational branchpoint b, then phi(b) is rational 2-torsion. Subtract it; the Abel–Jacobi universal property factors the resulting map through J(C). Conversely, the hyperelliptic involution acts by -1 on J(C), so every Q-homomorphism J(C)->E_1 gives an anti-invariant map and hence a point on the twist. Thus, for such C,

E_f(Q(t))/E_1[2](Q) ≅ Hom_Q(J(C),E_1).

In characteristic zero the pullback of a nonzero invariant differential injects this Hom group tensored with Q into H^0(C,Omega^1). Consequently the generic rank is at most genus(C); two independent generic points require genus at least two and two independent maps, or equivalently an E_1^2 isogeny factor of J(C) over Q. For the latter, independent pullbacks give a surjective combined homomorphism J(C)->E_1^2, and Poincare reducibility gives the isogeny factor.

The original f(t)=t has genus zero and no non-torsion section. Reparametrization is therefore a structural change, not fitting a rational function to points. See Stewart–Top, JAMS 8 (1995), §4 Proposition 1, https://doi.org/10.1090/S0894-0347-1995-1290234-5 and Rubin–Silverberg, Experimental Mathematics 10 (2001), Remark 2.12, https://www.maths.tcd.ie/EMIS/journals/EM/expmath/volumes/10/10.4/Rubin.pdf.

## 3. Uniform algebraic rank >=2 on an infinite subfamily (not a general converse)

Specialize the Stewart–Top Theorem 4 construction to A=-1,B=0,a=1,c=0. Write

q=t^2+t+1, r_1=2t+1, r_2=t^2-1,
F=r_1(r_1^2-q^2)=r_2(r_2^2-q^2)
 = (2t+1)t(1-t)(t+1)(t+2),
D=qF.

Then P_i=(F r_i,F^2) lies on E_D for i=1,2, since
(F r_i)^3-D^2(F r_i)=F^3 r_i(r_i^2-q^2)=F^4.
The degree-seven D is squarefree as a polynomial (its five distinct linear factors and q have no common roots). The auxiliary curve s^2=D has genus three. On this curve the corresponding maps to E_1 have coordinates (r_i/q,s/q^2). Their differential pullbacks have numerators
A=r_1' q-r_1 q'=1-2t-2t^2,
B=r_2' q-r_2 q'=1+4t+t^2,
over the common denominator 2s. The polynomials are Q-linearly independent (constant and linear coefficient minor 6). Thus the generic points are independent.

We can additionally prove independence at every integer t>=2 with t=2 mod 7200, rather than invoke a generic specialization theorem.

For the x-coordinate component of the standard full-rational-2-torsion Kummer map, delta_x(T_0)=-D^2 and delta_x(T_D)=D, with T_0=(0,0), T_D=(D,0). For ordinary points delta_x(P_i)=F r_i. These are squareclasses. The sign and valuations mod 2 at 2,3,5 give a linear map from the squareclass group to F_2^4. At t=2 mod 7200 the valuations of (q,r_1,r_2,F), in prime order 2,3,5, are
(0,0,0), (0,0,1), (0,1,0), (3,1,1).
Indeed these are the valuations at t=2 and each required p^(v+1) divides 7200, so polynomial congruences preserve them. Since t>=2, D,F are negative and r_i positive. The four projected Kummer rows (sign,v_2,v_3,v_5) are
(1,0,0,0),
(1,1,1,1),
(1,1,1,0),
(1,1,0,1).
They have F_2-rank 4. In particular P_1,P_2 are independent modulo torsion: otherwise the subgroup generated by them and E_D[2](Q) would have free rank <=1, and its quotient by doubling would have F_2-dimension <=3, contradicting the rank-four image.

Let n be the positive squarefree part of |D|, and |D|=n m^2. The isomorphism E_D -> E_n sends (x,y) to (x/m^2,y/m^3). Hence rank E_n(Q)>=2. Since t=2 mod 32, |D|=8 mod 32 and v_2(D)=3. It follows that n=2 mod 8, so the root number is +1. The rank-zero theorem of Gross–Zagier–Kolyvagin–Rubin implies L(E_n,1)=0 (otherwise rank zero), hence the analytic rank is also >=2.

There are infinitely many distinct n in this construction: for any prime ell>5 choose t=2 mod 7200 and t=ell mod ell^2 by the Chinese remainder theorem, taking t>=2. At t=0 mod ell, all factors of D except t are units, and v_ell(t)=1. Thus ell divides n. A finite list of n could contain only finitely many primes. This is an existence argument, not a census.

If a particular member additionally has pure 2-Selmer dimension two, then Monsky's bound proves its algebraic rank is exactly two; this additional property is not established uniformly here. Nor does rank >=2 prove that the analytic rank equals two. No coverage of an arbitrary central-vanishing n is claimed.

At t=2, D=-840, n=210, normalized P_1=(-150,1800), P_2=(-90,1800); the repository certificate gives lower=upper=2. This example is only an executable control for the symbolic identities, not the proof of the infinite statement.

## 4. The actual rank-two obstacle, beyond CM

Let E/Q have rational 2-isogeny, root number +1, L(E,1)=0, and dim Sel_2(E) - dim E(Q)[2]=2. Suppose the rank-zero 2-converse holds for E, i.e. finite Sel_(2^infty) implies a nonzero central L-value. The standard Kummer sequence identifies dim Sel_(2^infty)[2]=2. Its cofinite Z_2 structure is (Q_2/Z_2)^c ⊕ finite F. The rank-zero converse forces c>=1. The Dokchitser–Dokchitser 2-isogeny parity theorem forces c even, so c=2 and F=0. Splitting the infinite Kummer sequence using injectivity of divisible abelian groups then gives

Sha(E)[2^infty] ≅ (Q_2/Z_2)^(2-r), r=rank E(Q).

Thus algebraic rank two is equivalent to Sha[2]=0 (or equivalently finiteness of Sha[2^infty]) under these hypotheses. For CM this uses the published Burungale–Tian theorem, Annals of Mathematics 203 (2026), https://annals.math.princeton.edu/2026/203-1/p01; parity: https://arxiv.org/abs/0906.1815. The deduction recovers Stage 17. It also extends formally to non-CM curves with rational 2-isogeny and abelian two-division field using the NEW PREPRINT Burungale–Tian, arXiv:2611.11566 (8 Nov 2026), https://arxiv.org/abs/2611.11566. The non-CM extension is explicitly conditional on the correctness of that preprint; its deep proof has not been independently reviewed here. The converse concerns Selmer corank zero, not rank two. It does not remove divisible Sha.

## 5. A precise next lemma: rational origin via finite extensions

Let K/Q be finite of degree d. If xi in Sha(E)[2^k] restricts to zero over K and d is odd, then xi=0: cor res xi=d xi, and d is invertible modulo 2^k. In the genus-one torsor description, one point over an odd-degree extension, or a zero-cycle of odd degree, therefore suffices to trivialize the class. A point over an even-degree extension does not imply this.

More generally for p-adic Selmer cohomology S=Sel(Q,V_pE), let W=E(Q) tensor Q_p, embedded by Kummer. If a class kappa has rational origin after restriction to *any* finite extension K, it already lies in W: corestriction of the Kummer class of a global point is the Kummer class of its norm/trace, and cor res(kappa)=d*kappa, so dividing by d in Q_p proves the statement. In particular the quotient S/W injects into the corresponding quotient over K.

For a good split ordinary p>=5 on a central-vanishing CM curve of Selmer dimension two with one known non-torsion point P, the local restriction of P is nonzero (the p-adic logarithm has torsion kernel on E(Q_p) after tensoring). Castella's generalized Kato class kappa_p is then nonzero and spans the fine Selmer line (arXiv:2204.09608, https://arxiv.org/abs/2204.09608, Theorem A / 6.3.2 and the converse). The known P and kappa_p span S. If one proves that kappa_p comes from global points over any finite extension, the trace lemma proves it already has rational origin over Q, so rank E(Q)=2. This is a sharp sufficient condition, not a proof of rational origin. Merely producing local p-adic points, a nonzero cohomology class, a finite Selmer layer, or points over a varying family of fields without showing their Kummer equality cannot establish the hypothesis.

For curves with no known point, both independent rational origins remain to be shown; the preceding fine-line argument requires the localization hypothesis. To establish rank equality throughout the original subfamily also requires a proof of nonzero L''(E,1) (or a valid rank-two complex converse) for every member; the finite interval calculations do not give that universal statement.

## 6. Next research task

Read the exact construction of kappa_p via diagonal cycles / generalized Kato classes and isolate the realization map and its field of definition. Try to prove a rational-origin statement for that particular geometric class by an algebraic-cycle or trace construction. The trace lemma makes descent from auxiliary fields precise. A claimed proof must explicitly show equality with a global Kummer class, not merely nonvanishing or an equality of dimensions. Do not resume massive point search as the primary direction.

## Executed verification

The companion theory-stage01-check.mjs uses exact BigInt polynomial arithmetic, verifies the two elliptic identities, the factorization, differential minor, all congruence valuation bounds, the binary rank-four Kummer matrix, the fresh-prime factor values and the exact E_210 certificate from bsd.mjs. Its functions were executed with pinned repository source in isolated JavaScript; the standalone Node CLI was assembled but not separately run. The symbolic checks do not machine-prove Riemann–Hurwitz, the Jacobian universal property, the descent theorems or the external research papers. Those are mathematical arguments and cited inputs.

Run: node bsd/theory-stage01-check.mjs
