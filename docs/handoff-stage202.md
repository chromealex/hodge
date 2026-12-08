# HODGE — stages 201–202: polarization identities and the reduced logarithmic field

Base: 64dc87cd525eaa286058bd99a2353ace44dc0ecd (stage 200).

Scope. Audit the six-generator field of stage 200 against the orthogonal structure of the period system. Two isotropy equations imply exact functional identities among the logarithmic G-series coefficients, reducing the field to three generators and the necessary quartic to a quadratic in one normalized expression. Also prove functional algebraic independence of the three remaining generators and the logarithm over C(x), using joint geometric monodromy. These results do NOT prove independence of their values at either marked algebraic point. Earlier rational period identifications, polarization and full connected geometric monodromy are explicit dependencies.

## 1. Stage 201: reconstruct the polarization in the logarithmic basis

Use the rational cycle basis of stage 194, written e_j here to avoid confusion with the second cumulant b of stage 200. Its normalized scalar periods are

    P_j=i^(4-j)*pi^(4-j)*M_j/j!,   j=0,...,4.

As in that stage the common factor relating them to the holomorphic residue periods is nonzero and single valued along the six-turn cusp loop. Write P as the column of the five period functions, not as the comparison matrix. The monodromy M on cycles in this basis is exp(-12 N), with N_(i,j)=1 if j=i+1 and zero otherwise. The polarization on cycles, up to a common nonzero rational factor, restricts to Q_*(a,b0,c)=3 b0^2+30 a b0+6 a c+59 a^2 in the coordinates (a,b0,c) of a*e_4-b0*e_2+c*e_0 (stage 164).

If G is the Gram matrix with this normalization, monodromy invariance gives N^t G+G N=0: the identity (M^k)^t G M^k=G is polynomial in integer k, so its linear coefficient vanishes. In entries this is G_(i-1,j)+G_(i,j-1)=0, with out-of-range entries zero. Symmetry forces every odd anti-diagonal to vanish, the lower anti-diagonals of sum less than four vanish by the boundary equations, and the remaining even anti-diagonals alternate signs. The restriction just given therefore determines the whole matrix:

    G =
    [ 0   0    0    0   3 ]
    [ 0   0    0   -3   0 ]
    [ 0   0    3    0 -15 ]
    [ 0  -3    0   15   0 ]
    [ 3   0  -15    0  59 ].

Its inverse is

    [ 16/9    0    5/3    0    1/3 ]
    [ 0     -5/3   0    -1/3    0 ]
    [ 5/3      0   1/3    0      0 ]
    [ 0     -1/3   0      0      0 ]
    [ 1/3      0    0     0      0 ].

This is the form on period covectors; using G itself on those covectors would be incorrect. The top residue and its first derivative belong to the isotropic Hodge filtration F^3 in untwisted weight four. Hence, with D=-x*d/dx,

    P^t G^(-1) P = P^t G^(-1) D P = (D P)^t G^(-1) D P = 0.

The same assertions hold for any common nonvanishing analytic scalar normalization: derivatives only add multiples of P. They depend on the previous geometric period identification, not on the rationality of the middle Hodge line.

## 2. Two exact cumulant identities

Write H(e)=M(e,x)/M_0(x), with first four cumulants as in stage 200:

    m=ell_0+u, k2=b+5*pi^2, k3=c+420*zeta(3), k4=d+86*pi^4,
    ell_0=log(6^6/x).

Here u,b,c,d are the four logarithmic coefficients of S(e,x)/S_0, not cycle coordinates. Work modulo e^5. Define for series X,Y

    B(X,Y)=[e^4](X(e)Y(-e)) -5*pi^2*[e^2](X(e)Y(-e))
                     +(16/3)*pi^4*[e^0](X(e)Y(-e)).

Under the map X -> (i^(4-j)*pi^(4-j)*[e^j]X)_j, this bilinear form is 3/pi^4 times the inverse polarization G^(-1) above. This is checked directly by multiplying the powers of i and pi in the nonzero matrix entries. Therefore B(H,H)=B(H,DH)=B(DH,DH)=0: normalization by M_0 preserves the isotropic two-plane. The derivative D is ordinary differentiation with respect to L=log(1/x), as in stage 200.

Now H(e)H(-e)=exp(k2*e^2+k4*e^4/12) modulo e^5. The first equation is precisely

    k4/12+k2^2/2-5*pi^2*k2+(16/3)*pi^4=0.

Substitute the cumulants. The pi^4 constant cancels because 86/12-25/2+16/3=0, and the mixed b*pi^2 terms cancel. Thus

    d=-6 b^2.

For the third equation write DH(e)=H(e)*A(e), where A=m'*e+b'*e^2/2+c'*e^3/6+d'*e^4/24, primes denoting D. In A(e)A(-e), the coefficient of e^2 is -m'^2 and that of e^4 is b'^2/4-m'c'/3. Hence

    B(DH,DH)= b'^2/4-m'c'/3-b*m'^2=0.

On the ordinary real interval m'>0 by the earlier covariance proof, so divide by m'^2. For the stage-200 ratios f=b'/m', g=c'/m', h=d'/m', this and differentiation of d=-6b^2 give

    g=(3/4) f^2-3b,
    h=-12bf.

These are identities of analytic germs and hold at both marked parameters, whether or not a rational Hodge vector exists. In particular the six-generator field of stage 200 is exactly

    K_x=Qbar(u,b,f).

The same equality holds over any characteristic-zero coefficient field containing Q, with the specified values at the point. No algebraicity or independence of the three generators as numbers is asserted.

## 3. Stage 202: collapse of the quartic

Keep the notation A=30+12 alpha, B=161+60 alpha+24 beta of stage 200 (B here is a scalar, not the bilinear form above). In the quartic P_x(M,T), substitute d=-6b^2, g=3f^2/4-3b, h=-12bf. The result is the exact identity

    P_x(M,T)=3*(M^2+f*M-b)^2+A*T*(M^2+f*M-b)-B*T^2.

Put W=(m^2+f*m-b)/pi^2. The Hodge double-zero condition implies the simpler pointwise equation

    3 W^2+(30+12 alpha) W-(161+60 alpha+24 beta)=0.

If alpha,beta are rational, W has degree at most two over Q. In particular transcendence of this single number, or algebraic degree greater than two, would exclude the rational Hodge line at that point. If alpha,beta are algebraic, W is algebraic. The discriminant of the displayed quadratic is

    A^2+12B=144*(alpha^2+10*alpha+2*beta+59/3)
           =48*Q_*(1,alpha,beta).

This links the degree-two obstruction directly to the intrinsic polarization norm, up to the rational normalization factor of stage 164. Under rationality of the pair, W=(-A +/- sqrt(A^2+12B))/6; it is rational exactly when the displayed discriminant is a rational square. This statement concerns the fixed Q_* normalization, not an unspecified integral lattice norm. It does not by itself prove the rationality of alpha,beta from W. A quadratic W could occur even with transcendental alpha,beta. The equation is only a necessary condition.

The prior quartic degree bounds over the reduced three-generator field remain valid. For the two-fiber resultant in stage 200 one can now take the compositum of just the two three-generator fields, not twelve independently listed values. Neither refinement gives a pointwise independence theorem.

## 4. Functional independence of the reduced generators and logarithm

Here we distinguish functional from numerical algebraic independence. Use the connected geometric SO5 monodromy of the original rank-five local system, established in earlier stages, and the six-turn cover used in stage 194 if needed for the residue normalization. The logarithm ell_0 has additive monodromy with nonzero translation under a loop about x=0 on this cover. The joint Zariski closure of geometric monodromy and the logarithm translations contains SO5 times Ga. Indeed pass to the subgroup with determinant one (finite index, which retains a nonzero power of the logarithm translation). Both projections of the closure are dense in the respective algebraic groups. The commutators in the joint group have zero additive coordinate; their projections generate a Zariski-dense subgroup of SO5 since SO5 is connected semisimple and equals its algebraic commutator subgroup. Equivalently, the commutator map on the product of two dense subsets has dense image in the image of the commutator map on the group. Thus the joint closure contains SO5 times zero. Surjectivity of the second projection, together with the first factor, gives the full product. This argument concerns analytic continuations of the germs, not Galois conjugates of numbers at a fiber.

At an ordinary basepoint x0, the actual pair (P,DP) consists of independent mutually orthogonal isotropic covectors, because the top residue and its derivative generate F^3. The connected orthogonal group is transitive on all such ordered pairs over C: an isometry between their two-dimensional totally isotropic spans extends by Witt's extension theorem, and the determinant may be corrected by a reflection in a nonisotropic vector orthogonal to the target span. Such a vector exists since the quotient of the span's orthogonal complement by the span is one-dimensional nondegenerate. In particular the monodromy orbit is Zariski dense in that space of pairs. No Gram normalization other than their zero pairings is required.

The rational map from this orbit to (m,b,c,f) is dominant, where the three cumulant corrections b,c and the ratio f have the meanings above. To see it explicitly, choose arbitrary complex m,b,c,f. Choose a normalized truncated moment series

    H=exp(m*e+(b+5*pi^2)*e^2/2
                +(c+420*zeta(3))*e^3/6
                +(-6b^2+86*pi^4)*e^4/24) mod e^5,

and its prescribed tangent

    V=H*(e+f*e^2/2+(3f^2/4-3b)*e^3/6-12bf*e^4/24) mod e^5.

These have B(H,H)=B(H,V)=B(V,V)=0 by the preceding coefficient computations. For the mixed equation one can also differentiate the value identity with the assigned increments m'=1,b'=f,d'=-12bf: it yields twice B(H,V)=0. Their constant coefficients are 1 and 0, and the linear coefficient of V is 1, so the two covectors they define are independent. The moment coordinates recovered from this pair by normalizing the constant coefficient and using the first derivative give exactly m,b,c,f, with m'=1. Thus every such tuple occurs on the orbit. This is an algebraic construction on the pair space, not a choice of new functions solving the original equation on an interval.

Finally, by the joint product monodromy closure, ell_0 can be assigned independently of the pair. Since u=m-ell_0, the map to (u,b,c,f,ell_0) is dominant onto affine five-space. Here the algebraic formulas recover the logarithmic coefficients of the normalized S germ by subtracting ell_0 and the fixed cumulant constants from H. These formulas are preserved by analytic continuation of the original identities, and are rational in the pair coordinates and ell_0. In particular the functions u,b,c,f themselves are single-valued near x=0, although other loops may change them.

Suppose a polynomial relation in the five displayed functions with coefficients in C(x) held on the real germ. Clear denominators and choose an ordinary basepoint at which the specialized polynomial is nonzero. Analytic continuation preserves the equation along loops since the coefficients are single-valued in x. Zariski density of the joint monodromy, clearing denominators of the rational map, and its dominance force the specialized nonzero polynomial to vanish on affine five-space, impossible. Therefore

    trdeg_(C(x)) C(x)(u,b,c,f,ell_0)=5.

In particular the field generated by u,b,f as functions has transcendence degree three, and ell_0 is transcendental over C(x)(u,b,f). This answers the functional question about the hidden dependencies and confirms that the reduced quartic cannot arise as an identity with constant candidate coefficients. The proof uses no arithmetic specialization, and it is consistent with the functional identities of section 2. At a fixed algebraic x it says nothing about algebraic independence of the evaluated numbers: their analytic continuation branches are not conjugates under automorphisms fixing the evaluated field. It would be invalid to invoke this functional result as a theorem about the two marked values.

## 5. Verification and limits

Run node audit/stage202-cumulant-polarization.mjs. The exact rational audit checks the inverse matrix and monodromy skew identity, the restricted quadratic form, the value and tangent isotropy formulas, the reduction of the quartic and its discriminant, and illustrative isotropic independent pairs in the generating-series coordinates. Executed in the JS tool runtime: PASS, 38 counted checks. The formal generating-series and orbit arguments are all-input proofs; the finite fixtures are only consistency checks. Earlier polarization normalization, rational period identification and full connected geometric monodromy were not independently rebuilt. No new complex period values, historical full regression, CI run or referee review.

The new single-number criterion is more economical than the prior six-generator field argument, but no theorem that W at either marked parameter has degree greater than two over Q has been obtained. No rational coefficient pair is excluded at a marked parameter, and no new upper bound on its height is derived. Both ordinary invariant Hodge ranks remain 0 or 1. Further formal manipulations or more functional independence alone cannot supply the missing specialization theorem. No general Hodge conjecture proof, counterexample or priority claim.

Files: this handoff, the exact polarization and cumulant audit, README summary.
