# HODGE — stages 93–94: real spin period ratios and special-value obstruction

Base: 3b7626ae04bb59ea8e1a2bef57869b0259563920.

Proof-first. The two special parameters in the prior spin model are real. This permits an exact two-ratio criterion stronger than the sufficient three-period linear-independence condition as a characterization of the rational Hodge-vector problem. It does not prove that the two ratios fail the criterion at either parameter.

## 1. Scalar functions and the parameter

The existing spin_operator.py implements the order-four scalar operator L4 in x=1/t^6 and the change of variables x=-4r/(1-r)^2. Its analytic solution at r=0 is the coefficientwise product of the two Legendrian Gauss series

    f_a(r) = (1-r)^(-1) * 2F1(a,1-a;1; r/(r-1)),
    a in {1/6,1/3}.

Indeed the coefficient of r^n in f_a is the binomial transform
    sum_(j=0)^n (-1)^j binom(n,j) (a)_j (1-a)_j / (j!)^2,
as in legendrian() in spin_operator.py, by expanding the power of (1-r)^(-j-1). The Hadamard product is the analytic solution of the pulled-back operator Lh; the earlier all-order recurrence certificate establishes this, not a factorization of all four periods as products of two fixed elliptic periods. In particular a single normalized analytic G-series at a singular point is not a rational Betti basis of all four continued spin periods. The remaining solutions can involve logarithms and connection constants; identifying their normalizations is essential in any special-value theorem.

At the two test values z=t^6=1331/8 and 125/27, both z>1, the roots of

    r^2+(4z-2)r+1=0

are real, negative and reciprocal. Neither equals 0 or 1 or -1. Thus the real parabolic model of stages 58, 62 and 64 is available at these parameters if its earlier geometric and rational VHS identifications hold. The following theorem is formulated for a real geometric weight-three Hodge structure with those properties; no new realization of that model is claimed.

## 2. Stage 93: exact two-ratio criterion on the real locus

Let W be a rank-four rational polarized Hodge structure of weight three with Hodge dimensions (1,1,1,1). Let psi be its rational nondegenerate alternating pairing in a rational trivialization of the Tate target. Assume there is a rational involution J induced by real structure, exchanging the Hodge types (p,3-p) and (3-p,p), and satisfying psi(Ju,Jv)=-psi(u,v). For a real smooth projective threefold with cup product pairing this anti-symplectic identity follows from complex conjugation having degree -1. The same holds for a real polarized summand obtained by the parabolic construction, provided its projectors and pairing are compatible with real structure. We explicitly require this compatibility; a complex VHS isomorphism by itself does not provide it.

The eigenspaces W^+ and W^- are rational isotropic subspaces and pair perfectly with each other, hence each has dimension two. Choose rational bases e1,e2 and f1,f2 with psi(e_i,f_j)=delta_ij. Let Omega span H^(3,0). Because J exchanges H^(3,0) and H^(0,3) and is real on the rational Betti space, rescale Omega by a complex scalar of suitable phase so J Omega=conjugate Omega (the original proportionality constant has modulus one by J^2=1). Write

    Omega=u+i v,  u in W^+_R, v in W^-_R.

Both u,v are nonzero and psi(u,v)!=0 by the Hodge bilinear relations on Omega and its conjugate. Up to their separate nonzero real scale factors, write

    u=e1+a e2,     v=f1+b f2.

We restrict to a chart where a,b are finite and nonzero; a rational dual basis change can always arrange this at a given parameter, since failure of any of the four coordinate nonvanishings is a proper algebraic condition on GL2 and its rational points are dense. The original two real scale factors do not affect the lines or their span. The condition psi(u,v)!=0 becomes 1+ab!=0.

Let A be the real symplectic plane spanned by u,v, and B=A^perp. In the chosen bases the two lines of B are

    B^+ = span(-b e1+e2),     B^- = span(-a f1+f2).

The Hodge decomposition of A_C is H^(3,0)+H^(0,3), and B_C is H^(2,1)+H^(1,2), by polarization. Let V be rationally Hodge-isomorphic to the primitive exterior square of W, Tate-normalized, as in stage 92.

Theorem. In this chart, V has a nonzero rational Hodge vector if and only if both real numbers

    S = a - 1/b,
    P = a/b

are rational.

Proof, necessity. A nonzero rational Hodge vector gives a trace-free psi-self-adjoint rational Hodge endomorphism T on W. As in stage 92, T acts by c on A and -c on B, with c real nonzero and c^2 in Q_{>0}. Thus either A and B descend to Q, or A descends to a real quadratic F and its nontrivial conjugate is B. In the first case its intersections with W^+,W^- are rational lines, so a,b are rational. In the second case these lines are defined over F because J is rational; the conjugation exchanges the lines of A with the corresponding lines of B. For the nontrivial automorphism sigma of F this gives

    sigma(a)=-1/b,  sigma(b)=-1/a.

Therefore S=a+sigma(a) and P=-a sigma(a) are rational. This necessity uses the rationality of the self-adjoint operator, not algebraicity of the de Rham coordinates.

Proof, sufficiency. Assume S,P rational. The two numbers a and -1/b are distinct roots of the rational quadratic

    X^2-S X-P=0.

Distinctness follows from 1+ab!=0. If the polynomial splits over Q, a and -1/b are rational, hence so are a,b. The symplectic orthogonal projector E_A onto A is then rational, and T=2E_A-I is a nonzero rational trace-free self-adjoint Hodge endomorphism. If the polynomial is irreducible over Q, its two real roots generate a real quadratic field F and are exchanged by sigma. Since b!=0, b belongs to F and sigma(b)=-1/a. The explicit lines of B show sigma(A)=B. The projector E_A is defined over F and sigma(E_A)=I-E_A. Put D=S^2+4P>0, which is not a rational square in this case. Then T=sqrt(D)*(2E_A-I) is fixed by sigma, hence rational, trace-free, self-adjoint and a Hodge endomorphism. It is nonzero. Its primitive exterior-square vector proves sufficiency. This completes the proof.

The theorem requires only the rational polarized Hodge comparison, not a motivated or algebraic de Rham comparison, and no arithmetic SO5 assumption. It covers both the rational split and real quadratic possibilities without an enumeration of endomorphism fields. It is a chart-specific expression of the intrinsic period-plane criterion of stage 64.

A direct consequence is that if either a or b is transcendental or has algebraic degree greater than two over Q, then V has no nonzero rational Hodge vector. If exactly one of a,b is rational the vector is also excluded. If both are quadratic irrational, a necessary and sufficient condition is that they generate the same real quadratic field and satisfy the conjugacy relation above. It is enough to prove irrationality of just one of S or P; ordinary linear independence of the whole four-period system is not necessary.

For reproducible rational linear algebra, in the chosen bases the projector on W^+ is

    E_A^+ = 1/(1+ab) * [[1,b],[a,ab]],

and on W^- it is its transpose. These matrices are idempotent and define the symplectically self-adjoint projector on W. Subtracting the identity after doubling gives the trace-zero matrix on W^+ with entries (1-ab,2b,2a,ab-1)/(1+ab). Its rational projective direction is equivalently the rationality of S,P in this chart, since the nonzero top-right entry lets one divide the other entries by 2b: (1-ab)/(2b)=-S/2 and 2a/(2b)=P. This also supplies an independent proof of the criterion: a rational projective matrix direction can be scaled to a rational self-adjoint Hodge endomorphism. No approximate ratio or numerical search is involved.

## 3. Stage 94: functional independence of the two ratios, not a special-value theorem

Assume in addition that the earlier spin realization is a polarized real variation over the indicated real interval in the r-parameter curve and that its connected geometric monodromy is Sp4. The latter follows if its normalized primitive exterior-square variation is the pullback of the earlier geometric SO5 system: a finite dominant base change preserves the connected monodromy, and the differential of the primitive exterior-square homomorphism Sp4->SO5 is an isomorphism. This uses the prior monodromy and rational VHS comparison as hypotheses, not as newly verified results.

Transport the rational eigenspace bases of J along a small real interval; they are flat there by naturality of the real structure. Continue the holomorphic period coordinates of Omega in these bases on the universal cover of the complex parameter curve. A local generator of the holomorphic Hodge line in the algebraic de Rham bundle may be chosen algebraically on a nonempty Zariski open. The resulting Betti projective point is independent of its scale and varies holomorphically on the cover. The ratios a,b are given by the ratios of the two coordinates in each eigenspace (the phase adjustment and factor i do not change either ratio), hence are meromorphic germs of the holomorphic projective period point. These are not four arbitrary independently normalized scalar solutions.

Claim. The functions a,b are algebraically independent over C(r). So are S=a-1/b and P=a/b.

Proof. Suppose there is a nonzero polynomial relation in a,b over C(r). Homogenize it in the coordinate pairs of W^+ and W^- and clear denominators. Choose a regular parameter r0 in the real interval where the polynomial coefficients do not all vanish and the initial chart is valid. Analytic continuation implies that the same specialized polynomial vanishes for every monodromy translate of the period point at r0 at which the ratios are defined. The orbit is Zariski dense in P(W_C)=P^3: the connected monodromy is Sp4, which is transitive on nonzero vectors up to scale (every line is isotropic for an alternating form). The orbit map is algebraic, and a dense subgroup has dense image. The rational map

    P(W_C) -> P(W^+_C) x P(W^-_C),
    [u+v] -> ([u],[v])

is dominant; in fact any two nonzero lines have a preimage by summing generators. Consequently the ratio pairs on the monodromy orbit are Zariski dense in the affine chart of P^1 x P^1, contradicting the nonzero specialized polynomial. This proves the first assertion.

For the second, a satisfies X^2-S X-P=0, and b=a/P since a,b are nonzero on the chart. Thus C(r)(a,b) is algebraic over C(r)(S,P). The latter has transcendence degree two, proving independence of S and P. This proof is an orbit argument about functions; it does not give independence or even irrationality of S(r0),P(r0) at a specified algebraic r0. The orbit consists of branches, not Galois conjugates of the fixed numerical value.

As a consequence each prescribed rational pair (S0,P0) gives only a discrete set of real parameters within an analytic chart, since the nonconstant holomorphic function S-S0 has isolated zeros. This is a countability statement about the real Hodge locus, not a uniform finite or effective bound and not an exclusion of any particular algebraic parameter. The prior bounded-norm and algebraic-cycle results remain separate.

## 4. Audit of special-value literature

Fischler and Rivoal, Linear independence of values of G-functions, J. Eur. Math. Soc. 22 (2020), 1531–1576, DOI 10.4171/JEMS/950 (https://doi.org/10.4171/JEMS/950), give growing lower bounds for the span of values of auxiliary series obtained by dividing the nth coefficient of a nonpolynomial G-function by powers of n+j. Their theorem as stated in the publisher abstract concerns that growing family at algebraic arguments inside the convergence disk, over a specified number field. It does not supply a lower bound for the span of four fixed periods in a rational Betti normalization, nor irrationality of either ratio in section 2. An estimate for a larger family cannot be substituted for an estimate on this four-dimensional subset.

Yves André, G-functions, motives, and unlikely intersections – old and new, Rend. Lincei Mat. Appl. 36, 381–392, DOI 10.4171/RLM/1075 (https://doi.org/10.4171/RLM/1075), surveys global relation and height methods. The publisher abstract describes control of heights of exceptional parameters; it is not a statement of an all-algebraic-point specialization theorem. The abstract of Baldi–Binyamini–Urbanik, Algebraic Hodge generic points are dense, arXiv:2606.08882 (https://arxiv.org/abs/2606.08882), states density and quantitative curve results, including absence of extra bounded-degree period relations under large-monodromy hypotheses. Such existence/density does not by itself identify either of our fixed parameters as Hodge generic. The full preprint could not be opened in this session, so no quantitative theorem from it is used. Only the publisher abstracts and arXiv abstract were reviewed for this audit.

In particular no available theorem was established here that proves irrationality of S or P at r over either specified z. This is the actual remaining special-value problem. One cannot infer it merely from the G-function recurrence, the analytic continuation orbit, or the arithmetic SO5 certificate.

## 5. Status

The two-ratio equivalence is an exact elementary Hodge-theoretic and linear-algebraic result conditional on the prior real spin Hodge comparison. The functional independence uses the additional connected geometric monodromy hypothesis. Both proofs are given in full above; the previous spin comparison and arithmetic certificates were not independently reverified. No numerical experiment, height search, special-value transcendence lower bound, regression suite or CI run was performed. No ordinary invariant Hodge-rank improvement or general conjecture proof is claimed.

Next: either establish an applicable special-value irrationality theorem for one of the explicit ratios, or independently justify a different arithmetic-to-Betti comparison. If neither can be established, the fixed-fiber problem remains open; accumulating equivalent criteria alone does not close it.

Files: docs/handoff-stage94.md and README.md. Independent mathematical review remains necessary; no priority claim.
