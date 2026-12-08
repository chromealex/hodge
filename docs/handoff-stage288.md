# HODGE — stages 287–288: explicit Gauss–Manin matrix and uniform derivative denominator law

Base: 972503723729da451ff8a38a4aa7cb6c9262c7a1. Scope: continue the five torus residues of stage 286. Derive a small closed algebraic connection from coefficient symmetries and a sixfold derivative identity, then give exact all-order transport formulas. The elimination of a horizontal remainder uses the historical geometric SO5 monodromy certificate (stages 37–40 and 99–100); it is not an assumption about arithmetic Galois action on ordinary Hodge vectors. No numerical period-independence theorem is obtained.

## 287. Closed five-dimensional connection

Use c=1/z, theta=c d/dc and the five cohomological residues omega_m from stage 286. Derivatives below mean Gauss–Manin derivatives of cohomology classes, with the same notation for scalar differentiation of rational coefficient functions. Let
    b_m=(-1)^(m-1) 6^(m-1) (m-1)! omega_m, m>=1,
    D=6 theta.
In the torus coordinates y0,...,y4, y5=c/(prod_(i=0)^4 y_i), f=sum y_i-6, the form Omega is independent of c and theta f=y5. Thus theta omega_m=-m Res(y5 Omega/f^(m+1)). The S6 sign projector averages the numerator y5 to (sum y_i)/6 because Omega transforms by sign. Since omega_m and its derivatives already lie in the sign summand of H^4(U), which is precisely V by stage 286, we get the exact equations
    theta omega_m=-m omega_(m+1)-(m/6) omega_m,
    D b_m=b_(m+1)-m b_m.
This is valid at every ordinary c, for all m>=1, not just for the basis.

### Derive the scalar equation directly from the projective family

Temporarily use the general diagonal coefficient family
    F=sum_(i=0)^5 a_i x_i^6 - B P, P=prod x_i,
on the smooth locus with all a_i,B nonzero. Let Phi=Res(Omega_P/F), and phi=B Phi, where Omega_P is the homogeneous projective volume form. This class belongs to the diagonal-invariant primitive block. Define A_i=a_i nabla_(partial a_i), T_B=B nabla_(partial B) for the corresponding covariant Euler derivatives. They commute with each other for different variables by flatness of Gauss–Manin.

Rescaling coordinate x_i by lambda sends (a_i,B) to (lambda^6 a_i,lambda B), and pulls Omega_P back with factor lambda. Under this algebraic trivialization of the family along the scaling orbit, the normalized class phi is constant. Differentiating gives the exact Euler relations (6 A_i+T_B) phi=0. Independently, repeated differentiation of the same simple-pole form shows
    (prod_i nabla_(partial a_i)) Phi = nabla_(partial B)^6 Phi.
Both sides insert 6! P^6 Omega_P/F^7 with the same sign (six derivatives); naturality of the projective residue commutes with Gauss–Manin. Multiplying by prod a_i and using Phi=B^(-1) phi, these two identities imply
    (-T_B/6)^6 phi = (prod a_i)/B^6 * prod_(j=1)^6(T_B-j) phi.
The product of the six distinct A_i can be replaced successively by (-T_B/6), since they commute. The shift j=1..6 on the right follows from differentiating B^(-1) phi six times, not from the unnormalized class alone.

The normalized quotient parameter is c=6^6 prod a_i/B^6. The coordinate scaling orbits locally identify the coefficient family with a pullback of the one-parameter family; alternatively on the section B=6,a0=c,a1=...=a5=1 one can replace T_B on phi by -6 A_0 and then restrict all A_0 derivatives to theta. The normalized class phi restricts to a fixed nonzero constant multiple of omega_1 under the torus/projective residue comparison of stage 286. Therefore
    theta^6 omega_1 = c prod_(j=1)^6(theta+j/6) omega_1.
As a noncommutative operator, this is
    theta [theta^5-c prod_(j=1)^5(theta+j/6)] omega_1=0,
using theta c=c(theta+1). The expression in brackets is a single-valued algebraic section of V, and the equation states that it is horizontal. The historical full connected geometric SO5 monodromy on the rank-five invariant system implies it has no nonzero invariant vector, so the horizontal section is zero. This removes the extra first-order factor without inferring the fifth-order equation from just one arbitrarily chosen scalar solution. In particular the pure primitive block, not the additional torus Tate class in complement cohomology, is the relevant representation.

Equivalently
    D^5 b_1=c prod_(j=1)^5(D+j)b_1=c b_6.
The rising-factorial expansion
    X^5=-1+31(X+1)-90(X+1)(X+2)
         +65 prod_(j=1)^3(X+j)-15 prod_(j=1)^4(X+j)
         +prod_(j=1)^5(X+j)
then gives the exact closure
    b_6=(b_1-31b_2+90b_3-65b_4+15b_5)/(1-c).

Write b as the column of the five basis classes. The connection in this frame is
    D b = M(c)/(1-c) b,
    M(c)=
      [ -(1-c)    1-c        0         0         0     ]
      [  0       -2(1-c)    1-c       0         0     ]
      [  0        0        -3(1-c)   1-c       0     ]
      [  0        0         0        -4(1-c)   1-c   ]
      [  1       -31       90       -65       10+5c ].
This is a fixed five-by-five rational matrix, independent of how high the numerator polynomials of stage 286 grow. It gives a second derivation of the familiar reciprocal hypergeometric operator from the torus/Griffiths classes. The normalization is important: for the original omega_m there are additional rational factorial factors.

### Singularities and residues

Write M=M0+c M1. The ordinary connection matrix for d/dc is M(c)/(6c(1-c)); it has simple poles at zero and one and is logarithmic also at infinity. Here residues mean coefficients of the differential system d b/dc=A b, not the opposite-sign connection operator nabla=d-A used on coordinate vectors.

At c=0 the residue M0/6 is regular nilpotent: the Newton change between b_m and D^j b_1 is constant triangular with diagonal one, and at c=0 the scalar D^5 equation has zero last row in the Euler-jet frame. Hence M0 is conjugate to the length-five nilpotent shift. At c=1 the residue is -M(1)/6. M(1) has only its last row nonzero, that row being (1,-31,90,-65,15), and M(1)^2=15 M(1). The residue is semisimple with eigenvalues 0 (four times) and -5/2 (once). At infinity in local coordinate 1/c the residue is M1/6, upper triangular with diagonal 1/6,2/6,3/6,4/6,5/6. This is an explicit regular-singular frame and agrees with the expected conifold sign and reciprocal exponents. We do not infer a local period value or rationality statement from residues.

## 288. All-order derivative matrix and exact pole growth

For every integer n>=0 define the polynomial matrices P_n(c) by
    P_0=I,
    P_(n+1)=6c[(1-c) P_n' + n P_n]+P_n M(c).
Then
    D^n b=(1-c)^(-n) P_n(c)b
by the product rule and the connection. In particular P_n has integer coefficients and degree <=n by induction. This is an exact algorithm for reduction of every repeated Euler derivative (and every constant-numerator pole order omega_m, by the rising-factorial relation). It does not yet reduce every arbitrary Laurent numerator to the ten-class open de Rham basis; the global lowering identity in stage 286 handles its pole order, not its final cohomological numerator.

There is an exact leading-pole law for every n>=1:
    P_n(1)= [prod_(j=1)^(n-1)(15+6j)] M(1).
Indeed the recurrence at c=1 reduces to P_(n+1)(1)=P_n(1)(M(1)+6n I), and M(1)^2=15 M(1). In particular the matrix of D^n has a pole of EXACT order n at c=1. The claim is for the matrix in this frame, not for each entry or for a period solution that can have cancellation. Thus increasing differentiation order cannot yield a globally smaller power of 1-c as a common denominator for this matrix.

At a rational ordinary c=a/b in lowest terms, b>0, the degree bound implies the integer matrix H_n(a,b)=b^n P_n(a/b) is well defined and
    D^n b_vec|_(a/b)=H_n(a,b)/(b-a)^n * b_vec|_(a/b).
(The symbol b_vec denotes the basis column, not the integer denominator b.) For theta^n the extra divisor is 6^n. For the divided ordinary derivatives c^n/n! (d/dc)^n the identity c^n partial_c^n=theta(theta-1)...(theta-n+1) gives a sufficient denominator n! 6^n (b-a)^n, by putting every lower Euler derivative over the same denominator. No reduced-denominator equality after rational specialization is asserted. For the two marked parameters the sufficient denominator of D^n is respectively 1323^n and 98^n, since c=8/1331 and 27/125. This is a concrete improvement over repeatedly expanding the large numerator representatives to compute this particular family of derivatives. It is not a bound for values of periods, their irrationality measure, or the denominator of a hypothetical Hodge class.

One can also avoid rational polynomial evaluation entirely by storing the coefficients of P_n as integer five-by-five matrices. The coefficient recurrence follows by collecting c^j in the formula above, so one step requires O(n) fixed-size integer matrix operations. The degree bound and leading-pole formula are all-order identities, not inferred from finite fixtures.

### Remaining mathematical target

The matrix is a differential equation for a family, with five independent primitive classes. A rational Hodge vector at a specified rational c would force two entries of its complex pairing with the filtration to vanish. Neither integer coefficients, regular singularities, explicit transport denominators, nor the horizontal-section argument proves absence of that double zero. In particular there is no comparison here between vanishing at a complex specialization and at a p-adic specialization. No new ordinary rank or counterexample. The explicit reduction and arithmetic matrix may be used for future auxiliary function constructions, but such a construction needs a genuine smallness and nonvanishing theorem for actual evaluated forms.

## Verification and limitations

Run node audit/stage288-torus-connection.mjs. Equivalent exact arithmetic executed in JS runtime: 1142 counted checks PASS. The audit reconstructs the rising-factorial identity, verifies the nilpotence and residue matrices, checks the connection coefficientwise on the independently generated reciprocal Frobenius series through order 24, and computes P_n through order 18, including exact leading-pole and integer homogeneous-evaluation identities at both marked parameters. These are finite reproducibility checks, not a proof of the monodromy or transcendence of special values. The all-order derivation uses the geometric coefficient rescaling, exact differential identities, the prior residue and geometric monodromy identifications. No independent re-verification of those historical dependencies, full regression, CI, numerical integration or external mathematical review. Both marked ordinary invariant Hodge ranks remain 0 or 1. No proof of the general Hodge conjecture.
