# PROOF-AR97 — Reflection inside F0: the degree-15 class bound suffices

## Scope and theorem
Continue AR89–96, with E=Q(X), X^3=5, F0=E(mu11), F+=E(zeta11+zeta11^(-1)), G=Gal(F0/E)=C10, chi the mod11 cyclotomic character. As before c(k)=dim Cl(F0)[11]_(chi^k), n=sum c(k), e=c(2)+c(4)+c(6)+c(8)=dim Cl(F+)[11], H=c(6)+c(7)+c(8)+c(9), and r=rank J(E) for the AR85 genus-five Jacobian. Using only the preceding class-number-one input for E and the standard Kummer reflection argument, we prove
 c(1)=0, c(k)<=1+c(1-k) for k=3,5,7,9 (indices mod10);
 H<=2+e, n<=4+2e, r<=11+2e.
Thus a certified e<=1 alone gives r<=13 and the AR95 global bound; no degree-30 class calculation is then required. The value of e itself remains uncertified.

## 1. Reflection on F0 itself
Let V=V(F0) denote virtual units (all finite valuations multiples of 11), modulo eleventh powers. There is an exact sequence of F11[G]-modules
 0 -> O_F0^*/O_F0^{*11} -> V -> Cl(F0)[11] -> 0.
Let R be the radical of the maximal everywhere-unramified abelian exponent-11 extension of F0. All its elements lie in V because the valuation of an unramified Kummer radical must be divisible by 11 (otherwise an eleventh root has nonintegral valuation in an unramified extension). Equivariant class field theory and the Kummer pairing give
 R = Hom(Cl(F0)/11Cl(F0),mu11)
 as G-modules, hence dim R_(chi^j)=c(1-j). This is the classical reflection argument (G. Gras, Analysis of the classical cyclotomic approach to Fermat's last theorem, Theorem 2.8(i), https://pmb.centre-mersenne.org/article/PMB_2010____85_0.pdf). It does not assert equality with the full virtual-unit module.

The unit rank multiplicities over Q11 follow from the permutation module on archimedean places minus the trivial module, as in AR89. The real embedding of E gives one orbit with stabilizer <g_{-1}> and size five; the complex pair of E gives one free orbit of size ten. Thus the unit lattice has multiplicity two at each nontrivial even weight j, and one at weight 0. Reduction modulo 11 preserves these multiplicities because the group order is prime to 11 and Teichmuller character idempotents are integral. The roots-of-unity contribution has character chi, not even (F0 has degree 30, so cannot contain mu121 of degree110). Consequently dim V_(chi^j)=2+c(j) for j=2,4,6,8, and dim V_1=1 since c(0)=0 by AR90–92 (subscript 1 here denotes the trivial character).

## 2. A nonzero local direction in every even weight
At the degree-one prime of E above 11, the completion of F0 is H0=Q11(mu11), with G as its decomposition group. The unique unramified Kummer line in H0^*/H0^{*11} has character chi: the cyclic unramified exponent-11 Galois quotient is fixed under G, so its Kummer dual transforms by chi (also AR92's depth-11 line). Localization of R at this prime therefore vanishes in every even weight. It suffices to exhibit one virtual unit of each even weight with nonzero localization to cut the dimension by one.

Put zeta=zeta11, lambda=zeta-1. For j=2,4,6,8 define the explicit global unit
 u_j = product_(a=1..10) (1+zeta^a)^{m(a,j)}, m(a,j) the least positive representative of a^(-j) modulo 11.
Each factor is a unit since Phi11(-1)=1. Reindexing under g_b shows [g_b(u_j)]=b^j[u_j] in V. Normalize its residue constant to 1 by multiplication by a rational 11-adic unit with that inverse residue; all terms through depth eight are computed in F11[lambda]/lambda^9, since v_lambda(11)=10. For deciding nonzero coefficients it is enough to use the inverse residue constant (any rational lift differs only at depth >=10). The normalized coefficients for degrees 0..8 are:
 j=2: (1,0,4,7,8,10,9,1,10);
 j=4: (1,0,0,0,9,4,9,7,1);
 j=6: (1,0,0,0,0,0,6,4,7);
 j=8: (1,0,0,0,0,0,0,0,2).
These are computed directly from the truncated binomial products (1+(1+lambda)^a)^m. An eleventh power of a local unit is constant modulo lambda^9 by the characteristic-11 binomial identity. Thus each displayed u_j has nonzero localization. The normalization is used only to read the nonconstant coefficients; the claim of nonzero localization concerns u_j itself. Therefore the localization kernel in V_(chi^j) has dimension <=1+c(j). Since R_(chi^j) is contained in this kernel, Kummer duality gives c(1-j)<=1+c(j), for j=2,4,6,8. This is precisely c(9),c(7),c(5),c(3) bounded respectively by 1+c(2),1+c(4),1+c(6),1+c(8).

For weight zero use epsilon=1-4X+2X^2, a global unit of E of norm one (AR65). The unique linear root of X^3=5 modulo121 is 47, at which epsilon=117 and epsilon^10=111 modulo121. Thus epsilon is not an eleventh power in Q11: an eleventh power unit has tenth power 1 modulo121. It remains a nonpower in H0 by the norm and the coprime extension degree 10. Consequently the one-dimensional trivial-weight virtual unit space has injective localization. Since the unramified line has character chi, its trivial-weight radical is zero, giving c(1)=0. No assertion that all even class components vanish.

## 3. Improved rank bound and class computation consequences
Now c(7)+c(9)<=2+c(4)+c(2), so H<=2+e. Also summing the four odd-component inequalities and c(1)=0 gives n<=4+2e. AR96 gives r<=9+H+e<=11+2e (alternatively AR92 gives r<=7+2H). Therefore if e<=1, rank<=13 and the hypotheses of AR95 follow. For e=0 the bound is rank<=11 and #T(Q)<=2904; for e<=1, rank<=13 and #T(Q)<=3388. These are conditional numerical bounds, not actual ranks or counts. No need for the degree-30 BNF if the degree-15 certificate suffices. The exact quotient-only certification procedure of AR96 is valid for this purpose; a provisional group is not sufficient. If the upper bound e>1, it does not prove that the method fails: finer component estimates or a sharper actual rank bound might suffice.

## 4. Replay and limitations
verifyAR97.mjs computes the four truncated unit products, the weight-zero unit test, and checks all character distributions of total dimension <=8 obeying the reflection inequalities. The proof holds for arbitrary dimensions, not only the finite test range. The cyclotomic arithmetic and weight-zero tests were executed in JavaScript; standalone Node replay as recorded separately. GP and Sage are absent from this runtime, so no class group certification performed. Classical Kummer reflection, unit representation and cyclotomic units credited; specific rank-bound application PRIORITY UNRESOLVED, no exhaustive novelty audit or independent review. AR85/AR95 remain conditional for the Beal application; nonrational forms untested and no family closure. Next: run only ar96_target=15 in ar96-class-bound.gp, obtain quotient certificate, and if e<=1 construct actual logarithm annihilators or a Mordell-Weil sieve. 
