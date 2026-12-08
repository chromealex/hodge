# HODGE — stages 319–320: Galois averaging of a hypothetical Hodge projector

Base: 21e22021271008a859f7aad68b6fa82e8ac1bf73. Scope: test a descent mechanism rather than continue optimizing the arithmetic holonomy bounds. Establish exact formulas for the trace of the conjugate rank-one projectors, including a criterion over totally real fields and counterexamples to a tempting general idempotence argument. These are conditional statements about an algebraic de Rham line, not proofs that the actual marked Hodge line is algebraic, rational, or absolute.

## 319. The affine radical and the trace of conjugate projectors

Use the rational model of stage 125, the primitive invariant rank-five motive with Tate twist (2), and its nondegenerate rational de Rham pairing q. Write F^0 for the three-dimensional normalized Hodge filtration and F^1 for the two-dimensional next filtration. These are defined over Q on the rational model. By the polarized Hodge filtration identity, (F^0)^perp=F^1. In particular F^1 is the radical of q restricted to F^0 and F^0/F^1 is a nondegenerate line. The (0,0) Hodge component is nonisotropic.

Suppose a nonzero rational Betti Hodge class exists. As in stage 125, its de Rham line is in F^0 and has the unique normalized representative w with pairing functional coordinates (0,0,1,X,Y) in the rational residue basis. The coordinate of value one pairs with the residue of index 2; it is nonzero on F^0/F^1 by polarization. Thus for rational vectors w0,r1,r2, with r1,r2 a basis of F^1, we can write
    w=w0+X r1+Y r2,
    q(w,w)=q(w0,w0)=q0 in Q*, 
and every pair of such normalized representatives has pairing q0. This last assertion is true independently of Hodge rationality: their differences lie in the radical F^1. The actual de Rham vector is a scalar times w, but its orthogonal rank-one projector P=w q(w,-)/q0 is independent of that scalar.

Assume additionally X,Y are algebraic. Let K=Q(X,Y), d=[K:Q], and for the d embeddings sigma into C put w_sigma=sigma(w). The base rational model and the residue basis stay fixed under these embeddings. All conjugates belong to F^0 and all are normalized by the same rational functional; they are pairwise distinct and q(w_sigma,w_tau)=q0. The associated projectors P_sigma are rank-one q-self-adjoint idempotents, but their Betti conjugates are not asserted Hodge. Define rational de Rham quantities
    mu=(1/d) sum_sigma w_sigma,
    A=(1/d) sum_sigma P_sigma,
    E=mu q(mu,-)/q0.
The vectors r_sigma=w_sigma-mu lie in F^1, and q(mu,mu)=q0. Direct multiplication, using q(w_sigma,w_tau)=q0 for every pair, proves
    A^2=E, E^2=E, A^3=A^2, tr A=1.
More precisely
    A=E+N,
    N=(1/(d q0)) sum_sigma r_sigma q(r_sigma,-),
    N^2=EN=NE=0.
The images of N lie in F^1 and N kills F^0. Thus the rational trace A has eigenvalues one (simple) and zero (multiplicity four); its nilpotent defect at zero has square zero and rank at most two. The trace average need not be idempotent. Squaring it yields a rank-one rational de Rham projector in every algebraic-coordinate case, but its image is the *mean* line Q mu, not necessarily the original Hodge line. This distinguishes the arithmetic averaging operation from an operation in the category of rational Betti Hodge structures.

### Exact descent criterion using the mean projector

Here 'preserves Hodge types' means as a complex-linear endomorphism on Betti cohomology via the actual comparison, with no rationality of the endomorphism assumed. The following are equivalent:
  - X,Y are rational;
  - E preserves Hodge types;
  - A preserves Hodge types.
For the nontrivial implication, if E preserves Hodge types, its image is a one-dimensional Hodge-graded subspace. This image lies in F^0 and has nonzero q norm. Polarization pairs distinct opposite Hodge weights, so a nonisotropic single Hodge line must be the (0,0) line. That component is unique. The normalization forces mu=w, hence X,Y are equal to their rational trace means and are rational. If A preserves types then E=A^2 does. Conversely if X,Y are rational all conjugates equal w and A=E=P, the actual rational Hodge projector. In particular the operation of averaging cannot produce even a complex type-preserving endomorphism from a genuinely nonrational algebraic Hodge line. It cannot provide an absolute or motivated projector unless additional information first proves descent.

For context, Voisin's Hodge loci and absolute Hodge classes (Compos. Math. 143 (2007), 945–958, DOI 10.1112/S0010437X07002837; https://arxiv.org/abs/math/0605766) gives criteria for descent of Hodge loci under further hypotheses. Its abstract and the explicit discussion in the author's ICM 2010 survey, Theorem 4.15, were retrieved: the stated variation criterion does not apply to an isolated nontrivial Hodge point. We use no such theorem to infer descent of our hypothetical line. Earlier stage 116 instead gives conditional isolation, and stage 126 separates Betti–de Rham absoluteness from all-realizations absoluteness. The present trace identities use only the rational filtration and pairing.

## 320. Totally real case and higher trace moments

Let x_sigma=sigma(X)-Tr(X)/d and y_sigma=sigma(Y)-Tr(Y)/d, and form the rational 2-by-2 centered covariance matrix
    C=(1/d) sum_sigma (x_sigma,y_sigma)^t (x_sigma,y_sigma).
Since r1,r2 are independent, and the map v -> (q(r1,v),q(r2,v)) is onto by nondegeneracy of q, the rank of N equals rank C. This uses only multiplication by injective/surjective linear maps and the nonzero factor q0.

The complex affine span dimension of the normalized conjugate points is
    r=dim_Q span{1,X,Y}-1 <=2.
To see this, the embedding matrix of a Q-basis of K has full rank over C: its Gram matrix for the bilinear trace is nondegenerate by separability. Its submatrix for the three elements 1,X,Y has rank equal to their Q-linear rank. Subtracting the trace mean and separating the constant column gives the asserted affine dimension.

If K is totally real, every centered coordinate pair is real. Hence C is positive semidefinite as an ordinary real symmetric matrix; its rank equals the dimension of the span of the centered pairs (a vector is in its kernel iff all its real dot products with the pairs vanish). Thus rank N=r. In this case the following conditions are equivalent:
    A is idempotent; A is semisimple; N=0; X,Y in Q.
The equivalence of semisimplicity and N=0 uses the decomposition E+N into the eigenvalue-one line and the nilpotent action on the complementary kernel of E. This is an exact descent test IF algebraicity and total reality of the line field are known. Neither is known at the marked parameters. Without total reality, the quadratic covariance may vanish for nonzero centered pairs, so one must not use a real positivity argument on arbitrary complex conjugates.

Indeed for any integer d>=3 take the abstract fixture K=Q(alpha) with alpha^d=2 (Eisenstein at 2), X=alpha, Y=0, and a split rational five-dimensional pairing with radical as above. Then Tr(alpha)=Tr(alpha^2)=0 and mu=w0, N=0 even though the line is not rational. These fixtures are algebraic configurations satisfying the filtration and pairing constraints; they are NOT examples of rational Hodge classes on the Dwork fourfold. They show that formal idempotence of the trace alone is insufficient in the absence of total reality.

### A finite higher-moment criterion with sharp field-degree bound

For j>=2 define the rational centered moment tensor
    M_j=(1/d) sum_sigma r_sigma^tensor j in Sym^j F^1.
Then X,Y in Q iff M_j=0 for every 2<=j<=d (with the empty condition when d=1). In fact choose a rational linear functional on F^1 separating the finitely many distinct centered pairs: the bad choices are a finite union of proper linear subspaces over C and cannot cover the rational coefficient space. Its values t_sigma are distinct, have sum zero, and if all displayed tensors vanish then their power sums of orders 1,...,d vanish. Newton's identities force all elementary symmetric coefficients to vanish, so their monic root polynomial is T^d and all t_sigma=0. This is impossible for d>1. The reverse implication is immediate. The bound d is sharp in general: in the Eisenstein fixtures just given all moments of orders 1,...,d-1 vanish and the d-th is nonzero, by summing powers of the d-th roots of unity. Thus no fixed finite collection of low-degree trace moments detects every possible nonrational algebraic line without a bound on the field degree.

This exact criterion does not bound d for the marked Hodge line, prove X,Y algebraic, or turn the moment tensors into rational Betti Hodge tensors. In particular applying the previous full arithmetic SO5 obstruction directly to these rational de Rham quantities would be circular: they do not have known compatible rational etale realizations. Even if descent were proved, the separate all-realizations or motivated comparison gap of stage 126 would still need to be bridged. A hypothetical absolute class in that stronger sense is excluded by the historical arithmetic certificate, but the premise of absolute Hodge has not been established.

## Verification and research boundary

Run node audit/stage320-projector-trace.mjs. Exact rational execution in the JS runtime: 140 counted checks PASS. The script constructs quotient fields using rational polynomial arithmetic, computes field traces by multiplication matrices (no floating-point conjugate approximations), verifies the projector identities, ranks and centered tensor moments for real quadratic and totally real biquadratic examples, a cubic two-coordinate case, a rational control, and Eisenstein degrees 3..12. The results are abstract algebraic fixtures:
| fixture | ambient field degree | affine dimension | rank N | first nonzero centered moment |
|---|---:|---:|---:|---:|
| real quadratic | 2 | 1 | 1 | 2 |
| totally real biquadratic | 4 | 2 | 2 | 2 |
| cubic with two coordinates | 3 | 2 | 2 | 2 |
| rational coordinates control | 2 | 0 | 0 | none |
| Eisenstein x^3-2 | 3 | 1 | 0 | 3 |
| Eisenstein x^4-2 | 4 | 1 | 0 | 4 |
| Eisenstein x^5-2 | 5 | 1 | 0 | 5 |
| Eisenstein x^6-2 | 6 | 1 | 0 | 6 |
| Eisenstein x^7-2 | 7 | 1 | 0 | 7 |
| Eisenstein x^8-2 | 8 | 1 | 0 | 8 |
| Eisenstein x^9-2 | 9 | 1 | 0 | 9 |
| Eisenstein x^10-2 | 10 | 1 | 0 | 10 |
| Eisenstein x^11-2 | 11 | 1 | 0 | 11 |
| Eisenstein x^12-2 | 12 | 1 | 0 | 12 |
For the rational control the ambient field is larger than the minimal line field. The theorems use exact identities for arbitrary fields, not extrapolation. No actual de Rham field of definition computed, no proof of total reality or ordinary-to-absolute descent, no Hodge rank improvement. No full regression, CI, or independent referee review; earlier rational filtration/geometry and arithmetic inputs not rebuilt. Both marked ordinary invariant Hodge ranks remain 0 or 1. No general Hodge proof or counterexample.
