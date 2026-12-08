# HODGE — stages 313–314: holonomy-size boundary and exact ramified analytic maps

Base: 4571c0e9705e885b6d84b7937d424a1ac7778f1a. Scope: shift away from additional Padé degrees and compare the ordinary-point transport with a different modern arithmetic framework. Establish a precise necessary conformal-size comparison for the *full* normalized fundamental matrix and characterize all meromorphic pullback maps that kill its local monodromy. These are restrictions and analytic results, not an application of an irrationality theorem to the remaining Hodge relation.

## 313. External theorem audit and the unramified conformal-size obstruction

The abstract of Calegari–Dimitrov–Tang, The linear independence of 1, zeta(2), and L(2,chi_-3), https://arxiv.org/abs/2408.15403 , was verified, as was the abstract of their follow-up Arithmetic holonomy bounds and effective Diophantine approximation, https://arxiv.org/abs/2510.04156 . These results motivate an alternative to constructing directly small integer residuals. Their arithmetic holonomy method bounds the dimension of spaces of functions under specific analytic continuation and denominator hypotheses. We do not import a general specialization theorem for G-functions from either result. The abstract of Baldi–Binyamini–Urbanik, Algebraic Hodge generic points are dense, https://arxiv.org/abs/2606.08882 , was also rechecked; density does not certify either of the two fixed rational parameters.

In this stage let a denote an ordinary real base parameter c=1/z, either 27/125 or 8/1331. Let u=(c-a)/a and F_a(u) be the original five-dimensional fundamental matrix in the stage-288 pole basis normalized to I at u=0. Its entries are rational Taylor coefficients. A common clearing integer for all coefficients through n has exponential growth by stage 308, but the minimal exponential cost cannot be arbitrarily small. For a=27/125, the exact binary law of stage 292 gives v2(d_n)=2n+v2(n!) for the n-th coefficient matrix. Thus any uniform bound d_n<=exp((sigma+o(1))n) requires exp(sigma)>=8. Here the denominator is the least positive common denominator of all matrix entries, and any clearing of the entire prefix must be at least as large. This is a fixed-coordinate statement.

For a=8/1331 we obtain a different unconditional lower bound on the necessary exponential cost *given the historical explicit connection*. Put beta=(1-a)/a. The determinant identity of stage 298 at general u is
    det F_a(u)^2=(1-u/beta)^(-5).
Here v3(beta)=3, so |beta|_3=1/27. If the full matrix Taylor series had 3-adic radius greater than 1/27, its analytic determinant would satisfy
    (1-u/beta)^5 det F_a(u)^2=1
on that larger disk, by equality of Taylor coefficients. Evaluating at beta is impossible. Consequently its common 3-adic radius is at most 1/27. By the coefficient root formula, every bound on common rational denominator growth d_n<=exp((sigma+o(1))n) requires exp(sigma)>=27. We assert a limsup lower bound, not an exact exponent for every coefficient or an exact 3-adic radius. This determinant argument does not require period transcendence or the rank-five arithmetic monodromy certificate.

### Largest holomorphic disk avoiding all singularities

Consider any holomorphic map phi from the open unit disk to C with phi(0)=0 and c=a(1+phi) avoiding 0 and 1. This includes the usual unramified analytic continuation maps (not necessarily injective). By Schwarz–Pick for the twice-punctured plane the maximal possible |phi'(0)| is
    R(a)=8(1-a) K(a) K(1-a)/pi
        =2 pi (1-a)/[AGM(1,sqrt(a)) AGM(1,sqrt(1-a))],
where K(x)=integral_0^(pi/2) (1-x sin^2 t)^(-1/2) dt uses the PARAMETER x, not the elliptic modulus. The equality for the maximum is attained by the normalized universal covering map of the open disk. For the constants, use the standard elliptic modular lambda uniformization of C minus {0,1}, whose inverse branch on (0,1) is tau=i K(1-a)/K(a), with derivative lambda'(tau)=(4i/pi) a(1-a)K(a)^2. Mapping the disk to the upper half-plane with center tau gives derivative magnitude 2 Im(tau); dividing by a for the relative coordinate yields the displayed expression. The modular-lambda inverse and derivative formulas were checked against https://mathworld.wolfram.com/EllipticLambdaFunction.html and https://fungrim.org/topic/Modular_lambda_function/ . The standard AGM formula for K gives the second expression.

In fact the inequality needed here follows without high-precision computation: AGM(1,sqrt(x))>=x^(1/4) after one geometric-mean step. Hence
    R(a)<=2 pi (1-a)/(a(1-a))^(1/4).
With pi<22/7, the strict comparisons R(27/125)<8 and R(8/1331)<27 reduce to
    (44/7)^4 (1-a)^3 < C^4 a
for C=8 or 27 respectively, checked by exact rational arithmetic.

Thus no holomorphic disk map avoiding the singularities attains |phi'(0)|>exp(sigma) for a single uniform common-denominator exponent sigma of the full matrix in this coordinate. This rules out that SPECIFIC elementary size comparison, even if one uses the universal covering rather than a small Taylor disk. It is not a rejection of the full Calegari–Dimitrov–Tang method: their results allow more refined denominator classes and analytic domains, and particular scalar combinations of solutions may have different local arithmetic. Nor is the auxiliary scalar removing the algebraic determinant covered by this bound; changing the rational frame or variable and applying an arithmetic theorem requires recomputing its hypotheses.

## 314. Exact ramification criterion and a larger holomorphic chart

The full matrix has nontrivial local monodromy at each of c=0,1,infinity. The explicit residues of stage 288 give the following local normal forms. At 0, the residue is regular nilpotent, so its monodromy is a nonidentity unipotent of infinite order. At 1, the residue is semisimple with eigenvalues 0,0,0,0,-5/2, so the monodromy has exact order 2. At infinity the residue is upper triangular with distinct eigenvalues 1/6,2/6,3/6,4/6,5/6, so its monodromy has exact order 6. At each singularity no two residue eigenvalues differ by a nonzero integer. The standard Fuchsian analytic gauge follows by solving the power-series recursion with invertible nI-ad(residue) for n>=1; the inverse is O(1/n) and the recursion converges by a majorant. Thus there are no additional logarithms at the semisimple singularities. The nilpotent residue at 0 does produce logarithms. These are consequences of the historical connection, not a fresh monodromy computation.

Let f be a nonconstant meromorphic map on the unit disk, f(0)=a. The germ F_a((f-a)/a) extends as a single-valued meromorphic full matrix on the disk if and only if:
  1. f has no zeros;
  2. every preimage of 1 has even local multiplicity;
  3. every pole of f has order divisible by 6.
Necessity follows because the local pullback monodromy is the original local monodromy raised to the positive local degree (using reciprocal coordinate at a pole). No positive power of a nonidentity unipotent in characteristic zero is identity. For sufficiency, remove the discrete set of preimages of 1 and infinity. Analytic continuation exists away from the set by the ODE; loops in the punctured disk are generated by small loops about the punctures (each compact homotopy uses only finitely many punctures). All pullback local monodromies are identity under the stated divisibility. The Fuchsian forms then give integral powers of a local coordinate times analytic factors, so the matrix extends meromorphically at the removed points. At infinity zeros of the determinant of the continued matrix are permitted; a meromorphic matrix need only be invertible generically. This criterion is for the full fundamental matrix. A single solution can have fewer monodromy obstructions.

This identifies the appropriate ramification data of a hyperbolic orbifold with a cusp at 0 and orders 2,6 at 1,infinity. The criterion does not compute its maximal conformal derivative or its arithmetic holonomy constants. In particular the unramified comparison of stage 313 does not cover all meromorphic maps in this class.

### Holomorphic maps allowing the conifold ramification but no poles

For this intermediate class the exact maximal conformal derivative is still elementary. Let f be holomorphic on the disk, omit 0 and have only even-multiplicity zeros of 1-f. Since the disk is simply connected, there is a holomorphic square root t=sqrt(1-f) with t(0)=sqrt(1-a): locally a zero of even order permits a root, and analytic continuation has no sign monodromy. Put x=(1-t)/2. Then
    f=4x(1-x), x(0)=x_a=(1-sqrt(1-a))/2,
and x avoids 0 and 1. Conversely every holomorphic x avoiding 0,1 gives such an f, since 1-f=(1-2x)^2. By the preceding ramification criterion, the full transfer is single-valued meromorphic under every such f. Applying Schwarz–Pick to x and the chain rule gives the exact maximum of |f'(0)/a|:
    R_even(a)=8 sqrt(1-a) K(x_a) K(1-x_a)/pi
             =2 pi sqrt(1-a)/[AGM(1,sqrt(x_a)) AGM(1,sqrt(1-x_a))].
Again equality is attained on the open disk using the universal covering for x. Thus this class of maps strictly enlarges the available conformal size.

The exact outward AGM computation gives the following coarse intervals (rounded outwards):
| a | R(a) | R_even(a) | single-prime denominator threshold |
|---|---|---|---|
| 27/125 | [7.395,7.403] | [10.213,10.223] | 8 |
| 8/1331 | [15.712,15.727] | [18.490,18.508] | 27 |

In particular the conifold double cover is sufficient to remove the *single binary conformal-size obstruction* at 27/125, whereas it remains insufficient against the 3-adic lower bound at 8/1331. This is NOT a successful arithmetic holonomy application at the former point: additional prime costs, the dimension bound, a suitable family of functions and a connection to the Hodge relation must all be established. Allowing poles of order divisible by 6 remains a distinct analytic problem. The displayed maxima are for open disks; strict size comparisons can be approximated with maps on neighborhoods of closed disks by precomposing with radial contractions.

## Verification and research boundary

Run node audit/stage314-holonomy-size.mjs. Equivalent exact BigInt execution in the JS runtime: 236 counted checks PASS. The audit evaluates the one-step rational inequality, checks the relevant prime valuations and local exponent divisibilities, and encloses the two AGM expressions by five iterations with outward rational square-root bounds at scale 10^12 and 3.14<pi<22/7. Floating-point approximations in the output are only for display. The analytic map criterion follows from local normal forms and continuation, not from testing 60 ramification indices. The cited recent research abstracts were checked; their full proofs and all technical hypotheses of their holonomy theorems were not audited or used to deduce a specialization result. No full regression, CI or independent mathematical review; the old connection/residue identification was not independently reconstructed.

Research decision: for a genuine arithmetic holonomy argument one would need a family of rational-coefficient functions whose arithmetic denominator classes and meromorphic pullbacks are sufficiently controlled, and a mechanism by which the hypothetical ordinary rational Betti Hodge relation lowers those arithmetic costs or increases the prohibited dimension. The present local transport coefficients do not encode the rational Betti lattice: they depend only on the differential equation and a rational de Rham initial frame. Neither analytic continuation size nor the existence of rational-coefficient G-functions proves the required fixed-value relation impossible. Both marked ordinary Hodge ranks remain 0 or 1. No general Hodge proof or counterexample.
