# HODGE — stages 157–158: direct beta-log integrals, analytic Wronskians, and the sign obstruction

Base: 8e154092797aaf8c159a03656b0325a826925077 (stage 156).

Scope. Following the demonstrated arithmetic obstruction in the previous Rodrigues construction, derive a direct integral for the actual remaining Hodge relation, rather than approximate the 26 period jets individually. The Barnes coefficients admit an exact logarithmic-moment normalization; the required double-zero condition becomes a pair of rational integrals over a fixed-dimensional cube, with no external gamma, logarithm, pi, or zeta constants in the integrands. Prove a nonvanishing Wronskian theorem on the entire real ordinary interval. At the two marked points, exact intervals also exhibit the two necessary sign changes of the averaged quartic. These results do not prove that the required rational relation is impossible. The two ordinary invariant Hodge ranks remain 0 or 1.

## 1. Stage 157: exact beta-log normalization

Retain S(e,x), F(e,x), F_j=[e^j]F from stage 138, with x=1/z, 0<x<1, and a_l=l/6 for l=1,...,5. Write C=1/prod_l Gamma(a_l)=sqrt(6)/(2*pi)^(5/2). Let mu be the product distribution of U=prod_l u_l for independent beta variables with parameters (a_l,1-a_l). In particular all moments of U are rational and

    S(0,x)=integral d mu(u)/(1-xu).

Define ell(u)=-log(xu)>0 and

    M_j(x)=integral ell(u)^j/(1-xu) d mu(u),
    M(e,x)=integral exp(e*ell(u))/(1-xu) d mu(u).

For |e|<1/6 the latter is holomorphic locally in e, by dominated convergence on smaller parameter disks. The integrability follows from the individual beta exponents at zero; multiplication by any fixed power of log u is integrable on a smaller disk. Thus [e^j]M=M_j/j!. Differentiation in x is justified on compact subintervals of (0,1) by the same domination.

The beta representation of stage 143, with parameters (a_l-e,1-a_l), gives the exact identity

    S(e,x)=Gamma(1-e)^5 prod_l Gamma(a_l)/Gamma(a_l-e)
             * integral u^(-e)/(1-xu) d mu(u).

Consequently the Barnes prefactor of stage 138 yields

    F(e,x)/C =
        [Gamma(1+e) Gamma(1-e)]^5
        * prod_l Gamma(a_l)^2/[Gamma(a_l+e) Gamma(a_l-e)]
        * M(e,x).

Since the set of a_l is stable under a -> 1-a, gamma reflection reduces the product of gamma quotients to prod_l sin(pi(a_l+e))/sin(pi*a_l). The sine multiplication identity gives this product as sin(6*pi*e)/(6 sin(pi*e)), with its removable value at e=0. One can verify the multiplication identity from the factorization of w^6-1 into its six roots of unity, setting w=exp(2*pi*i*e), and fix the constant by taking e to zero. Also Gamma(1+e) Gamma(1-e)=pi*e/sin(pi*e). It follows that

    F(e,x)/C = K(e) M(e,x),
    K(e)=(pi*e)^5 sin(6*pi*e)/(6 sin(pi*e)^6).

The entire gamma dependence has disappeared, and K is even. Expanding sin(y)/y at y=pi*e gives

    K(e)=1-5*pi^2 e^2+(16/3)*pi^4 e^4+O(e^6).

In particular, writing f_j=F_j/C and m_j=M_j/j! (this lower-case m is a logarithmic moment, not the hypergeometric coefficient used in stages 143–156),

    f_0=m_0,
    f_1=m_1,
    f_2=m_2-5*pi^2*m_0,
    f_4=m_4-5*pi^2*m_2+(16/3)*pi^4*m_0.

This exact identity differs from simply dropping the gamma prefactor. The shift of the beta parameters contributes essential even terms. It is also compatible with the zeta(3) elimination of stage 138: f_4=B_4+70*zeta(3)*B_1 and f_1=B_1, so W(f_4,f_1)=W(B_4,B_1). The direct logarithmic moments do not require treating zeta(3) as a separate value.

## 2. Analytic monotonicity on the full real interval

Put dot=-6*x*d/dx as in stage 138, K_x(u)=1/(1-xu), and h_x(u)=xu/(1-xu)=1/(exp(ell(u))-1). Let nu_x be the probability measure with density K_x/M_0 relative to mu, and let T_j=M_j/M_0=E_(nu_x)[ell^j]. Since dot ell=6 and dot K_x=-6*h_x*K_x, the quotient rule gives, for integer j>=1,

    dot T_j = 6*j*E_(nu_x)[ell^(j-1)]
                  -6*Cov_(nu_x)(ell^j,h_x).

The covariance is nonpositive, indeed strictly negative. To see the sign, take two independent draws u,v with measure nu_x and use

    2 Cov(f,g)=E[(f(u)-f(v))*(g(u)-g(v))].

Here ell^j is strictly increasing as a function of ell, while h=1/(exp(ell)-1) is strictly decreasing. The distribution is not concentrated at a point (the product beta measure has full support in (0,1)). The integrals are finite: h<=x/(1-x) for each fixed ordinary x. Thus the product is nonpositive everywhere and strictly negative on a set of positive measure. We obtain dot T_j>0, equivalently T_j'(x)<0, for every j>=1 and every 0<x<1.

In particular, with W(P,Q)=P dot(Q)-dot(P) Q,

    W(F_0,F_1)=C^2 M_0^2 dot T_1 > 0,
    W(F_0,F_2)=(C^2/2) M_0^2 dot T_2 > 0

on the ENTIRE interval, not merely the marked points. This provides a direct analytic replacement for the finite-point nonvanishing of W(F_0,F_2) in stage 138. It does not imply independence of the three even period values or forbid a double zero of a linear combination of all three. No special-value transcendence theorem is invoked.

## 3. Direct form of the Hodge condition

The stage-138 necessary condition, before eliminating zeta(3), is E=dot E=0 with

    E=A_4 F_4 + A_2 pi^2 F_2 + A_0 pi^4 F_0,

and A_4!=0 for a nonzero candidate. The three A's are affine rational functions of the two normalized rational Fourier coordinates. Set

    c_4=A_4,
    c_2=A_2-5 A_4,
    c_0=A_0-5 A_2+(16/3) A_4.

This is an invertible rational change of the three coefficient coordinates. Divide E by C. The necessary condition is exactly

    E_*(x)=c_4 M_4/24 + c_2 pi^2 M_2/2 + c_0 pi^4 M_0=0,
    dot E_*(x)=0.

In particular c_4!=0. A sufficient way to rule out the rational Hodge vector is to show that no rational triple with c_4!=0 satisfies these two equations. No assertion is needed that every arbitrary rational triple lifts to the earlier affine normalization.

Dividing E_* by the positive M_0, the derivative condition at a zero yields

    (c_4/24) dot T_4+(c_2*pi^2/2) dot T_2=0.

The strict positivity of both derivatives proves c_2/c_4<0 for every such double zero at any ordinary real x. It also gives an exact unique normalized real pair,

    c_2/c_4=-dot T_4/(12*pi^2*dot T_2),
    c_0/c_4=-T_4/(24*pi^4)-(c_2/c_4)*T_2/(2*pi^2).

Thus the remaining challenge is genuinely arithmetic: these two quantities would have to be rational at the marked x. Strict monotonicity alone gives no contradiction, since the unique pair exists over R at every x.

For a direct integral of the stage-138 Wronskian, set f(u)=ell(u)^j/j! and define K_j(u,v) by

    K_j(u,v)=ell(u)^j/j!
              - (j>=1 ? ell(u)^(j-1)/(j-1)! : 0)*ell(v)
              + ell(u)^j/j!*ell(v)*(h_x(u)-h_x(v)).

The product rule under the integral gives

    W(M_j/j!,M_1)=6 integral integral
                         K_x(u) K_x(v) K_j(u,v) d mu(u) d mu(v).

This holds also for j=0 with the indicated zero derivative term. The target Wronskian relation is therefore exactly the corresponding linear combination of the j=4,2,0 kernels with coefficients c_4,c_2*pi^2,c_0*pi^4, respectively. All terms are absolutely integrable. This expression gives a direct kernel instead of a product of separately approximated special values.

## 4. Stage 158: remove pi and all logarithms from the external constants

Introduce an independent beta(1/2,1/2) variable v with probability measure sigma, and put t=log(v/(1-v)). Euler's beta integral and gamma reflection give

    E_sigma[exp(e*t)]=B(1/2+e,1/2-e)/B(1/2,1/2)
                     =1/cos(pi*e),  |Re e|<1/2.

Expanding the secant through degree four yields E[t^2]=pi^2 and E[t^4]=5*pi^4. Both odd moments vanish by v -> 1-v. Define the rational-coefficient polynomial

    q(ell,t)=c_4 ell^4/24 + c_2 t^2 ell^2/2 + c_0 t^4/5.

The double-zero condition now consists of the two equations

    integral integral K_x(u) q(ell(u),t(v)) d mu(u) d sigma(v)=0,
    integral integral K_x(u) [partial_ell q-h_x(u) q]
                                   d mu(u) d sigma(v)=0.

The second integral is dot E_*/6. There is no separate evaluation of a gamma function, pi, zeta value or logarithm of the rational x in the coefficients. Likewise in the double-moment Wronskian kernel replace pi^2 and pi^4 by t^2 and t^4/5 integrated against this same independent measure; this gives a direct integral with eleven beta variables, no external transcendental coefficients.

For clarity, the two double-zero integrals can be rewritten as absolutely convergent integrals of rational functions with rational coefficients over the ten-dimensional unit cube. First use five positive real variables y_l with

    u_l=y_l^6/(1+y_l^6),
    d mu_l=(6*sin(pi*l/6)/pi) y_l^(l-1)/(1+y_l^6) dy_l,

and one positive variable y with

    v=y^2/(1+y^2),
    d sigma=(2/pi)/(1+y^2) dy,
    t=log(y^2).

The product of the five sine factors is 3/16. Hence the common factor of the six-variable density is 2916/pi^6, independent of x and c. Divide it out of the equations. Every remaining density and kernel factor is rational in the six positive real variables and x; ell=log(1/(x*prod u_l)), t=log(y^2) are logs of positive rational functions. Move all six variables to (0,1) by y=r/(1-r) (and likewise for y_l), with rational Jacobians. Finally use, for R>0,

    log R=integral_0^1 (R-1)/(1+s*(R-1)) ds.

Replace each log factor by its own such integral. Each monomial in q and in partial_ell q has at most four log factors, so four additional integration variables suffice (unused variables integrate to one). The six original variables and four auxiliary variables thus give a single rational integrand, by adding the terms, on (0,1)^10 for each of the two conditions. For rational x and rational c this is a rational-function integral over Q. All endpoints are interpreted as improper Lebesgue integrals. Absolute convergence and Fubini follow because at fixed positive R the log integrand has constant sign and its absolute integral is |log R|, and the underlying beta measures have finite log moments of every fixed order. The extra h_x factor is bounded for fixed x. The analogous Wronskian representation has eleven original variables plus at most five logarithm variables, i.e. dimension sixteen.

This is a fixed-dimensional direct period representation, not a proof of independence of rational integrals. Ordinary period conjectures do not become automatic merely because the integrand is rational. No simultaneous integer smallness or cancellation theorem for these integrals is established.

## 5. The necessary averaged quartic changes sign twice

It is important not to substitute a positivity argument for the missing arithmetic proof. After averaging over sigma and normalizing by c_4*pi^4, the first integral has integrand proportional to

    Q(Y)=Y^2/24 + (c_2/c_4)*Y/2 + c_0/c_4,
    Y=ell^2/pi^2.

At the two marked points, using the exact stage-138 upper-path interval continuation, compute the real-line Fourier ratios r_0,r_1 from stage 136 by

    Delta=D_0 dot(D_1)-D_1 dot(D_0),
    r_0=-12 dot(D_1)/(sqrt(3)*Delta),
    r_1=-12 dot(D_0)/(27 sqrt(3)*Delta).

Form A_4=r_0-9r_1+2, A_2=4r_0-12r_1, A_0=(44/3)r_0-12r_1 and apply the rational coefficient change above. The new exact certificate checks all signs directly from the outward intervals (with the same analytic remainder bound as stage 132, not from rounded data). It gives:

| x | c_2/c_4 enclosure | c_0/c_4 enclosure | first root of Q | second root of Q |
|---|---|---|---|---|
| 8/1331 | [-7.286626,-7.286625] | [31.738810,31.738811] | (9,11) | (76,79) |
| 27/125 | [-5.712892,-5.712891] | [11.756594,11.756595] | (4,5) | (63,66) |

These are outward decimal endpoints and strict root brackets certified by evaluating the quadratic at each endpoint with signs +,-,-,+. Both root intervals lie in the interior of the support of Y: ell>log(1/x), log(1331/8)<6 and log(125/27)<2, as proved by finite positive partial sums for exp(6) and exp(2), while pi>3. Thus the lower endpoints of the first root brackets already exceed (log(1/x)/pi)^2. The measure has full support there. In particular the averaged quartic has positive, negative and positive regions of nonzero measure; the signed integral can vanish by cancellation. One cannot settle its rational-coefficient nonvanishing through a constant-sign integrand argument. This is not a no-go result for modified kernels or other integral methods. The two ratio enclosures are also disjoint across the fibers, but this gives no exclusion of distinct rational coefficient pairs for the two fibers.

## 6. Verification and limits

Run from the repository root:

    node audit/stage158-direct-beta-log.mjs

The dependency-free script repeats the inherited 80-step, 180th-order outward complex continuation from stage 138 for each fiber, checks the inherited nonzero minors and Wronskians, the exact sign brackets and the support inequalities above. A separate exact rational Taylor calculation verifies ten coefficient identities for the sine quotient and the secant through order four. The script was executed in the JS tool runtime with PASS. The beta/reflection formulas, covariance argument, rational cube representation and convergence arguments are mathematical derivations, not deductions from finite numerical quadrature. No full historical regression, CI run, independent period reconstruction or referee review. Stages 36, 128, 136 and 138 are explicit dependencies for the Hodge interpretation; no new external transcendence theorem is invoked.

Research decision: this stage replaces the previous indirect arithmetic approximation target by two direct rational integrals of fixed dimension and proves an analytic nonvanishing lemma valid at all real ordinary points. It does not prove that the unique pair of real coefficients at either marked point is irrational. A new arithmetic cancellation or a pointwise period theorem is required. Neither ordinary invariant Hodge rank is determined; both remain 0 or 1. The Hodge conjecture remains open. No priority claim.

Files: this handoff, the exact Taylor/interval certificate and README summary.
