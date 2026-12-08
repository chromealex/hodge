# HODGE — stages 273–274: real involution, three conjugates, and the precise comparison gap

Base: 4a7854c2a72d6ac3ddd58f2f7aa958d823494ef5. Scope: exploit the actual complex-conjugation involution rather than posit rationality of arbitrary Galois translates. All conclusions about the arithmetic group are conditional on the historical fixed-fiber SO5 certificate at l=53. No ordinary Hodge rank is determined.

## 273. The real involution and the changing comparison

Fix either rational model z=1331/8 or 125/27 and the primitive invariant weight-zero block V. For the positive real sixth root of z, the coordinate rescaling from the t-model to the rational model is defined over R and hence respects complex conjugation. Stage 70, in its transported rational cycle coordinates, gives the polarization matrix H with symmetric Toeplitz first row (2,-6,15,-20,15), and the matrix of the topological involution
    C=[[1,-5,15,-20,15],
       [0,1,0,0,0],
       [0,1,0,0,-1],
       [0,1,0,-1,0],
       [0,1,-1,0,0]].
We use its identification with the real geometric conjugation as a historical dependency; the audit below checks the matrix identities, not the earlier connection formula.

The involution is an isometry, with trace 1 and determinant 1. Its +1 space S has dimension three and basis
    (1,0,0,0,0), (0,2,2,1,0), (0,0,-1,0,1).
Its -1 space N has dimension two. Both are nondegenerate and mutually orthogonal: the cross pairing is its own negative, and the full form is nondegenerate. On the middle Hodge line conjugation acts by +1, because the unequal Hodge types occur in two exchanged pairs of trace zero and the total trace is 1. The Tate twist (2) contributes sign +1, so it does not alter this eigenspace calculation. The passage from cycles to cohomology uses the nondegenerate polarization; we consistently identify the two via this form.

Let Gamma=Gal(Qbar/Q), and choose an embedding iota:Qbar -> C extending the real embedding of Q. Let c_iota=iota^(-1) conj iota, an involution of Gamma. The Artin Betti–etale comparison I_iota is compatible with complex conjugation by naturality of the comparison for the real variety. Thus in V_l,
    I_iota C I_iota^(-1)=rho(c_iota)=C_l.
This uses equivariance for complex conjugation at the selected embedding, not arbitrary field automorphisms acting topologically on the complex variety. In particular S_l=Fix(C_l) is the extension of S under the fixed comparison. If a nonzero rational Hodge vector v exists, its etale image v_l=I_iota(v) is fixed by C_l. This one involution really does fix it; no conjectural comparison is needed for that statement.

Now for g in Gamma, set iota_g=iota composed with g^(-1), and use the standard left Galois action on etale cohomology. Naturality in the base-change comparison gives
    c_(iota_g)=g c_iota g^(-1),
    I_(iota_g)=rho(g) I_iota.
The formula can also be taken with inverse conventions throughout, with identical consequences. Since the model and invariant projector are defined over Q, the complex variety for iota_g is the same rational model over C, and the Betti vector v on that model is the same. However its image in the fixed V_l is now rho(g)v_l. Therefore the automatically valid relation is
    rho(g c_iota g^(-1)) rho(g) v_l = rho(g) v_l.
It is just conjugation of C_l v_l=v_l. It does NOT give
    rho(g c_iota g^(-1)) v_l = v_l.
Likewise changing the comparison transports S_l along with the vector. Keeping S_l fixed while changing only the vector would require the missing arithmetic bridge. This distinction prevents a proof based solely on the fact that the rational model is unchanged by conjugation.

For background, the comparison theorem and the real-conjugation conventions were checked in indexed excerpts of Halleck-Dube's Comparison Theorem in Etale Cohomology (https://math.berkeley.edu/~chd/expo/Comparison_Theorem.pdf), the discussion of equivariant Betti and etale cohomology in Benoist–Wittenberg, The period-index problem for real surfaces (https://doi.org/10.1007/s10240-019-00108-7), and Conrad's seminar notes on realizations (https://virtualmath1.stanford.edu/~conrad/BSDseminar/Notes/L12.pdf). These are background for the standard naturality statement, not a proof of an absolute-Hodge theorem. No full PDF proof was analyzed.

## 274. Three real involutions suffice, in the same fixed arithmetic realization

Work over Q_l with l=53, put K=rho(Gamma), and use stage 271's open determinant-one compact subgroup K+. Let C denote C_l and S,N its eigenspaces as above. The conjugacy class of C in SO(q) has dimension six: its centralizer consists of block isometries of S and N with total determinant 1, with Lie algebra so(S) plus so(N) of dimensions 3+1=4. The tangent of the conjugacy class is the off-diagonal skew-adjoint block space of dimension 3*2=6.

There exist g,h in every sufficiently small neighborhood of the identity in K+ such that
    dim(S intersect g S)=1,
    S intersect g S intersect h S=0.
In particular C, g C g^(-1), h C h^(-1) have no nonzero common fixed vector. Here is an explicit algebraic construction valid over Q_l, not requiring a split integral form.

Choose orthogonal bases s1,s2,s3 of S and n1,n2 of N with nonzero norms, possible by diagonalization in characteristic zero. For orthogonal nonisotropic vectors s,n define the skew-adjoint rank-two endomorphism
    X_(s,n)(u)=q(s,u)n-q(n,u)s.
Set X1=X_(s1,n1)+X_(s2,n2), X2=X_(s3,n1). Their Cayley transforms
    g(a)=(I+a X1)(I-a X1)^(-1),
    h(a)=(I+a X2)(I-a X2)^(-1)
are in SO(q) whenever the denominators are invertible: skew-adjointness proves isometry, and det(I+a X)=det(I-a X) follows by adjunction. For any sufficiently small nonzero a in Q_l both belong to K+ by openness, and they approach the identity as a tends to zero. On a plane span(s,n), with q(s,s)=u and q(n,n)=v, the coefficient of n in the image of s is 2 a u/(1+a^2 u v), nonzero. The two independent mixed planes for g therefore force S intersect g S=span(s3); h mixes s3 with n1 and fixes s1,s2, so the triple intersection is zero. This also shows that arbitrarily close conjugating elements can already give the obstruction. The construction is existence in the actual open subgroup, not a claim that the displayed rational matrices at a prescribed value of a are in the Galois image.

Moreover the pair and triple statements hold for Haar-almost every g, respectively (g,h), in K+. Stack the linear maps C-I and g C g^(-1)-I, adding h C h^(-1)-I in the triple case. The ranks at the constructed points are 4 and 5; the pair rank cannot exceed 4 because each individual map has rank two. The lower-rank loci are proper Zariski closed subsets of SO(q) and SO(q)^2, respectively, given by minors. A proper algebraic closed subset of either smooth irreducible group has Haar measure zero in the compact open subgroup. For detail, cover K+ by finitely many translates of a sufficiently small Cayley chart from the Lie algebra; on each chart a nonzero rank witness becomes a nonzero rational function, since the chart is Zariski dense and translations preserve density. Its zero set is null by the elementary polynomial zero-set lemma over Q_l (induction and Fubini); Haar measure in a nonsingular analytic chart has a locally bounded density. The same proof applies to the product. Thus two involutions always leave at least a one-dimensional common +1 space, and generically exactly one, while three generically leave none. The intersection statements concern one fixed V_l, not different Betti identifications.

An additional consequence: the closed normal subgroup of K+ generated by C is open. Indeed C belongs to K+ and its conjugacy class contains a six-dimensional analytic neighborhood of the class. The normal subgroup is therefore infinite, has nonzero Lie algebra by compactness, and this Lie algebra is an ideal of the simple so(q) by normality and Zariski density of K+. It is thus all of so(q), giving openness. In particular no nonzero vector is fixed by every conjugate of C, also following from the explicit triple construction. No claim is made that any prescribed finite list of actual Galois elements generates K+.

### The remaining implication, in minimal form

For a hypothetical ordinary rational Hodge vector, it would suffice to prove invariance of its fixed comparison image under two additional conjugates of C chosen from the full-measure triple locus above. More generally, if it were fixed by conjugates indexed by a positive-Haar-measure set of g, then g^(-1)v_l belongs to S_l on that set, contradicting stage 272. Neither statement follows from ordinary Hodge rationality, because the valid changing-comparison formula of stage 273 only fixes the simultaneously transported vector. Even though three generic real involutions have no common fixed vector, this is not a proof that a Hodge vector must lie in their common fixed space. No new compatibility or pointwise special-value theorem has been established.

## Verification and research decision

Run node audit/stage274-real-involutions.mjs. Exact modular arithmetic in the JS runtime: 575 counted checks across 6 prime fields and 71 Cayley-transform fixtures, using the stage-70 matrices. The audit verifies the polarization and eigenspace dimensions, skew-adjoint construction, two/three fixed-space intersection ranks, and the transported-vector identity. These are finite algebraic checks, not a computation of the true 53-adic Galois image or a proof of comparison for Hodge classes. The all-field statements follow from the preceding proofs under their stated dependencies. No full regression, CI, independent referee review, or fresh verification of the full historical monodromy and cycle-basis certificates. Both marked ordinary Hodge ranks remain 0 or 1. No general Hodge proof or counterexample. Further work must supply a genuine comparison beyond real-conjugation naturality or return to an actual special-value theorem; adding more conjugates does not close the gap.
