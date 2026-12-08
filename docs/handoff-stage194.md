# HODGE — stages 193–194: actual cusp monodromy and the geometric zero-transfer obstruction

Base: 250e7e45227ce39ed5f9364a9f28c17aa4e8ce42 (stage 192).

Scope. Replace a formal group action by explicit genuine geometric monodromy around the maximally unipotent cusp. Identify its rational action on the five logarithmic periods, prove that a hypothetical ordinary rational Hodge vector is cyclic and none of its nontrivial cusp translates is Hodge at the same fiber, and distinguish this action from the formal unipotent U of stage 192. This does not establish a numerical period zero-transfer theorem. Both marked ordinary invariant ranks remain 0 or 1.

## 1. Stage 193: logarithmic shift and a rational monodromy basis

Use the real sheet T>1, x=T^(-6) in (0,1), and the transported rational-cycle basis of stages 36, 136 and 160. We retain those explicit period identifications as dependencies. Let mu be the beta product measure of stage 158, U_beta the product of its five variables, and ell=log(1/(x U_beta)). Write M_j for the five moments, j=0,...,4, obtained by integrating ell^j/(1-x U_beta). In particular M_0>0. These moments are defined as holomorphic germs by the convergent integral and a local logarithm for x in the punctured unit disk; analytic continuation around zero replaces ell by ell-2*pi*i times the winding number. This follows directly by continuation of the logarithm; the kernel 1/(1-x U_beta) is single valued there, and the same beta moment bounds used at stage 158 justify the polynomial substitution under the integral. The functions with indices 0 through 4 are linearly independent over C as germs: as x tends to zero on the positive axis their leading terms are log(1/x)^j, by the fixed finite moments of -log U_beta and M_0 tending to one. The distinct degrees separate any constant linear combination.

Use a loop whose x-coordinate winds six times positively around zero, in the punctured unit disk, based at the chosen x. Its lift to T returns to the same point and stays in the smooth T-family since |T|>1. The factor 6 is used to avoid assuming a particular sixth-root or residue gauge on the quotient model. Let M denote the induced rational Betti cycle transformation, with the convention that the period of Mv is the branch continued along this loop. If the opposite transport convention is used, replace M by its inverse; the conclusions are unchanged.

Put h=6 and define the five functions

    g_j = pi^(4-j) M_j/j!,     b_j = i^(4-j) g_j.

The three-dimensional rational subspace S of stage 160, in its coefficient coordinates (d,p,q)=(c4,c2,c0), has scalar period

    E_v=d*g_4+p*g_2+q*g_0=d*b_4-p*b_2+q*b_0.

The actual top residue period is this expression times a common nonzero factor. The Barnes formula at stage 138 and the beta normalization at stage 158 show that the factor is a nonzero constant times 1/T in the t-model, and so is single valued along the chosen six-turn loop. No assertion about a p-adic continuation of the beta integral is used.

The analytic continuation operator on these functions is

    M^k b_j = sum_(r=0)^j ((-2*h*k)^r/r!) b_(j-r).

These coefficients follow by expanding (ell-2*pi*i*h*k)^j, using the factorial normalization and i^(4-j). Initially this is a formula on the scalar period germs. It also gives an actual rational Betti basis. Indeed b_4 is the normalized period of the rational vector (1,0,0) in S; its first five monodromy translates have the coefficient rows ((-2*h*k)^r/r!), k=0,...,4, r=0,...,4, in reversed order of the b_j. Their determinant is a nonzero rational Vandermonde determinant. Thus every b_j is the normalized period of a rational linear combination of these five rational translates. The five period germs are independent, and the invariant Betti space has dimension five. They therefore give a rational cycle basis, using injectivity of the period-germ map, which also follows here from the five independent germs. We use the notation b_j also for the corresponding cycles. This construction does not assert that the b_j form an integral lattice basis. In that basis the monodromy formula is a rational matrix identity, not just a scalar identity at one parameter.

For a nonzero vector on the real middle Hodge line the earlier moment criterion gives d!=0. At any smooth real x on this sheet that Hodge line lies in S, which in the b_j basis is exactly the even-index subspace. The b_3 coefficient of M^k v is -2*h*k*d. It is nonzero for every nonzero integer k, so M^k v is not of middle Hodge type at this same fiber. This conclusion is independent of whether the initial real middle line is rational. For a hypothetical rational vector v the five consecutive translates v,Mv,...,M^4v form a rational basis: the operator N=M-I lowers degree, with nonzero coefficient -2*h on the first lower degree; hence v,Nv,...,N^4v have distinct highest indices 4,3,2,1,0 and nonzero leading coefficients. Passing from powers of N to powers of M uses an invertible triangular binomial change. In particular every rational Hodge candidate would be cyclic even under this one actual cusp monodromy operator. This is a fixed-fiber statement about transported cycles; it does not assert that Hodge types persist along the path.

## 2. Stage 194: an exact finite difference and a separate real symmetric test

In the same basis N^5=0 and N^4v=(2*h)^4*d*b_0 for v in S. Therefore the exact relation of five branch periods at the basepoint is

    E_(M^4v) - 4 E_(M^3v) + 6 E_(M^2v) - 4 E_(Mv) + E_v
      = 20736*d*pi^4*M_0.

The common scalar normalization is the same at the endpoints of the six-turn loops. The right side is nonzero for every v with d!=0, and positive if d>0. This can equivalently be obtained by the fourth finite difference of the quartic polynomial in the integer winding number. Consequently the five numerical branch values cannot all vanish. More strongly the polynomial in the winding number has degree exactly four when d!=0, hence at most four distinct zeros over C. These assertions do not prove nonvanishing of the original principal value. They give a finite geometric obstruction to any hypothetical invariance of its zero under all powers of the single cusp generator.

There is also a real symmetric operation on S:

    V_k=(M^k+M^(-k))/2 restricted to S,
    V_k(d,p,q) =
      (d, p-2*h^2*k^2*d,
       q-2*h^2*k^2*p+(2/3)*h^4*k^4*d).

The odd coefficients cancel, so V_k maps S to itself over Q. It is a rational sum of transported cycles, not claimed to be an isometry or a monodromy element itself. Its numerical period difference at fixed x is

    (E_(V_k v)-E_v)/(d*pi^4*M_0)
       = -h^2*k^2*(M_2/(pi^2*M_0)+2*p/d)+(2/3)*h^4*k^4

when d!=0. Thus at a hypothetical Hodge zero, at most one positive integer k can have E_(V_k v)=0: dividing by h^2*k^2 gives a nonconstant affine expression in k^2. In particular at least one of the first two symmetric operations has a nonzero period. No bounds on the actual moment ratio or coefficient height are needed.

## 3. Distinguish the formal operator U from geometric transformations

Stage 192 constructed the rational isometry on S

    U(d,p,q)=(d,p-2*d,q+2*p+8*d),

extended by identity on S^perp. Directly comparing with V_1 gives, with ordered coordinates (d,p,q),

    U V_1 - V_1 U =
       [0 0 0]
       [0 0 0]
       [-288 0 0].

Here h=6, so -288=-8*h^2. Consequently the extension of U to V does not commute with the actual M: otherwise it would commute with (M+M^(-1))/2, including on the common invariant subspace S of U and that symmetric operator. Thus U is not a power of this cusp generator, nor a polynomial in it. We have not proved membership or nonmembership of U in the full geometric monodromy group generated by loops at different punctures. Zariski density is not membership in a discrete group.

There is a separate, unconditional Hodge-theoretic obstruction to inducing U by an algebraic correspondence on a fixed smooth fiber (using the rank-five invariant Hodge structure identified earlier). Each of the five complex Hodge components is one-dimensional. Every Hodge endomorphism is diagonalizable over C, acting by a scalar on each distinct Hodge component. A unipotent such endomorphism must therefore be the identity. But U is nonidentity unipotent, as its restriction to S has (U-I)^2 nonzero and (U-I)^3 zero. It cannot be induced by a projected algebraic self-correspondence acting on that summand, even over C: such a degree-preserving correspondence is a morphism of Hodge structures, and the invariant primitive projector is algebraic. This excludes the most direct attempt to justify the formal action by a genuine fixed-fiber correspondence. It is not a theorem about correspondences between different fibers or about all possible motivic constructions.

## 4. Why the actual monodromy action still cannot transfer the zero

Monodromy transports flat homology classes around loops. The top residue form returns to its fixed-fiber value but the homology class can change. A scalar period that vanishes at the initial point can therefore have nonzero value on a different analytically continued branch at the same point. The identity theorem transports functional identities, not isolated zeros of nonidentically zero functions. Indeed the finite difference and cyclicity above give an explicit demonstration that the contemplated zero invariance under this cusp operator would contradict the moment formula. They supply no theorem that rationality of the initial cycle forces that invariance. The original rationality question is about the principal real Hodge line, not all analytically continued branches.

The previous stage 192 formal zero-transfer proposal has therefore been checked against two concrete geometric mechanisms: the fixed-fiber correspondence route cannot realize U, and the single cusp monodromy route cannot give U as a polynomial or power, while its own genuine action does not preserve the middle Hodge type. No missing comparison between complex numerical periods and formal or p-adic periods follows. No new special-value theorem, rank improvement, general Hodge proof or counterexample is claimed.

Research decision: rather than assume persistence of isolated zeros or search arbitrary monodromy words, seek a pointwise arithmetic nonvanishing argument for the principal periods. A useful next test is a sharper exact linear-independence criterion based on the real positive moment integral, or a rigorous obstruction to the proposed rational double zero from its arithmetic structure. Whether such a theorem exists in this setting is unresolved.

## 5. Verification

Run node audit/stage194-cusp-monodromy.mjs from the repository root. The dependency-free exact rational script verifies the shift group law for 49 pairs, the nilpotent index and fourth difference, eight symmetric-shift and eight odd-component identities, the U isometry and two commutator checks. Executed in the JS tool runtime: PASS, 70 counted checks. The analytic continuation of the beta formula, the Vandermonde and triangular independence arguments and the fixed-fiber Hodge-endomorphism obstruction are mathematical derivations above, not conclusions from finite samples. Earlier rational-cycle and moment comparisons remain explicit dependencies and were not independently rebuilt. No new period evaluations, full historical regression, CI run or referee review.

Files: this handoff, the exact monodromy audit, README summary.
