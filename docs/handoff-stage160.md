# HODGE — stages 159–160: direct integration by parts and strict convexity of the real Hodge-line curve

Base: 97595c02c6355e9ac3e1ff42abedac020310d28f (stage 158).

Scope. Work directly with the logarithmic-moment representation. We give explicit rational integration-by-parts weights for the first two derivatives and show, using the earlier geometric period identification and Hodge-Riemann pairing, that the three even moments form a strictly convex normalized curve on the whole ordinary real interval. This is a global zero-counting result: every nonzero real coefficient triple has at most two zeros counted with multiplicity; each fixed triple can have at most one double zero. It does NOT prove that the unique double-zero coefficient pair at either marked rational point is irrational. In particular neither ordinary invariant rank is determined.

## 1. Stage 159: the rational divergence weight

Use the stage-158 product beta probability measure on (0,1)^5 with independent variables u_l, parameters (a_l,1-a_l), a_l=l/6. Put U=prod u_l, x in (0,1), ell=-log(xU), theta=x d/dx. Write the five-dimensional density as rho(u), and set

    d_l=1-u_l, D=sum d_l, B=sum d_l^2, C=sum d_l^3,
    V_l=u_l(1-u_l)/D.

Here D>0 on the open cube. For every smooth function f of xU the vector field V lifts theta, because

    sum_l V_l partial_(u_l) f(xU)
       = (sum_l V_l/u_l) theta f(xU)=theta f(xU).

Define its negative weighted divergence

    g=-rho^(-1) sum_l partial_(u_l)(rho V_l).

For a single beta density the derivative of u_l(1-u_l)rho divided by rho is a_l-u_l. The product rule therefore gives

    -g=sum_l [(a_l-u_l)/D+u_l(1-u_l)/D^2]
       =1-3/(2D)-B/D^2,
    g=-1+3/(2D)+B/D^2.

This is a rational function over Q of the original five variables, independent of x and the coefficients of the candidate. For every polynomial p of degree <=4 in ell and any fixed x in (0,1), use f(xU)=p(ell)/(1-xU). Integration by parts yields

    theta integral f(xU) d mu = integral g(u) f(xU) d mu.

We justify this at the improper boundaries. For fixed values of the other four variables, D is bounded below by their positive sum, and rho V_l f tends to zero at u_l=0 and 1 because the beta exponents after multiplication by u_l(1-u_l) are a_l and 1-a_l, both positive. Log powers do not defeat this vanishing. All derivatives inside the integrals are absolutely integrable: theta f is bounded by a fixed polynomial in 1+|log U| at fixed x, and V_l/u_l<=1. The individual weighted divergence terms are bounded in magnitude by a constant times 1+1/D because u_l(1-u_l)<=D. Near the corner D<1/2 all u_l exceed 1/2, so log U is bounded. There the density is bounded by a constant times prod d_l^(-a_l), and the change to radial variable D and simplex variables d_l/D gives a radial factor D^(sum(1-a_l)-1)=D^(3/2). Thus 1/D and 1/D^2 are both integrable at that corner. Away from the corner D>=1/2, all log moments are integrable by the beta exponents at zero. Fubini and one-variable integration by parts are now justified. Differentiation under the integral holds locally uniformly in x on compact subintervals.

The second derivative can also be transferred without differentiating p. Since g is independent of x and theta f=V dot grad f,

    theta^2 integral f d mu
       =integral g_2(u) f d mu,
    g_2=g^2 - V dot grad g.

The explicit identities V dot grad D=-(D-B)/D and V dot grad B=-2(B-C)/D give

    V dot grad g=3/(2D^2)-3B/(2D^3)+2C/D^3-2B^2/D^4.

Because B<=D^2 and C<=D^3, g_2 is O(1+D^(-2)) near the corner. For this second integration by parts, rho g V_l f again vanishes on each one-variable endpoint with all other variables fixed, and each individual differentiated term is absolutely integrable by the preceding D^(-2) estimate (each V_l is bounded and partial_(u_l)g is O(1+D^(-2))). The same Fubini proof applies. No third transfer is asserted; the corresponding simple absolute bound D^(-3) would not be integrable at this corner.

The direct stage-158 condition is E_*(x)=integral f(xU) d mu with

    p(ell)=c_4 ell^4/24+c_2 pi^2 ell^2/2+c_0 pi^4.

It is therefore equivalent to the two scalar orthogonality equations

    integral f d mu = 0,
    integral g f d mu = 0.

A triple zero would additionally require integral g_2 f d mu=0. These formulas move all derivatives of the candidate polynomial into rational weights independent of that polynomial. The same formulas hold after including the independent secant beta variable used in stage 158 to remove pi, by Fubini. Thus each condition still has a direct fixed-dimensional rational integral representation on the unit cube. These integrations by parts do not prove any arithmetic independence of those integrals. In particular they are not a positivity argument for an integrand already known to change sign.

## 2. Global three-dimensional real period subspace

We use explicit dependencies from stages 34, 36, 128, 136, 138 and 158. Their rational-cycle and residue identifications are not independently rebuilt in this stage. Work on T>1 with x=T^(-6) and use the analytic sheet obtained by passing above the real conifold T=1 and continuing along the positive real interval. The fixed rational Fermat-cycle basis is transported along this path. All statements about rational vectors refer to this basis.

Recall the normalized holomorphic periods G_j and the Fourier coordinates S_j of a real cycle vector. Use the fixed real three-dimensional subspace

    S_0=A+i sqrt(3) b, S_1=A+i sqrt(3) c, S_2=A,
    S_3=conj(S_1), S_4=conj(S_0),

where A,b,c are arbitrary real constants. For rational vectors this is the rational subspace with the two coordinate equalities of stage 136. Indeed the finite rational Fourier transform is an isomorphism onto the two Q(zeta_6) coordinates and the one Q coordinate as shown there; its real extension has the same dimension. The variables b,c here include the rational sqrt(3) scaling and are not the unscaled imaginary parts in that stage.

The real part of its holomorphic period vanishes identically after the common scalar normalization of stages 36 and 136. One way to see the identity globally without dividing by the possibly vanishing jump is to use the polarization identity B(G,G)=0 and the jump coefficients of stage 136. The imaginary part of that identity is the product of the common jump and a fixed real linear combination of the Re G_j, after the rational gamma factors are restored. Wherever the jump is nonzero this yields sum_j w_j L_j=0, w=(1,-27,64,-27,1). Multiplying back by the jump gives the real-part identity in the undivided period formula. The common jump is not identically zero (its value at the marked points is certified). Analytic continuation along the entire real ordinary interval therefore extends the undivided identity even at zeros of the jump.

The imaginary part of the same flat period, using the Barnes connection formula directly without division by F_4, is a nowhere-zero common scalar multiple of

    E=A_4 F_4 + A_2 pi^2 F_2 + A_0 pi^4 F_0,

where

    A_4=2A+b-9c,
    A_2=4b-12c,
    A_0=(44/3)b-12c.

Indeed the differences of the complementary cotangents in the Barnes formula give D_0 F_4 and D_1 F_4, whose expressions in F_4,F_2,F_0 were derived in stage 138. The common gamma-weighted Barnes coefficient is independent of j, and the remaining T factor is pi/T, which does not vanish. The equal real parts contribute 12A F_4, and division by the nonzero constant six gives the displayed coefficients. This derivation is an analytic identity, not a division by F_4 or by A. The linear matrix taking (A,b,c) to (A_4,A_2,A_0) has determinant 256. The triangular rational change of stage 158,

    c_4=A_4, c_2=A_2-5A_4,
    c_0=A_0-5A_2+(16/3)A_4,

has determinant one. Consequently every real coefficient triple (c_4,c_2,c_0), not just an affine normalized candidate, gives a unique real flat vector in this subspace. Its scalar E_*(x) differs from its holomorphic period only by a nowhere-zero common scalar on the interval. Nonzero scalar changes and the coordinate change x=T^(-6) preserve zero multiplicity.

For clarity, the full real invariant Hodge line lies in this subspace at every T>1, not only the two test points. For a real cycle vector, the vanishing of the holomorphic period and its first derivative gives the four real Hodge orthogonality equations; their kernel has real dimension one because the invariant Hodge types (4,0),(3,1),(2,2),(1,3),(0,4) have dimension one each and the polarization is nondegenerate. In the fixed three-dimensional subspace the period and its derivative have only two real equations (their common scalar can be divided out). Their kernel has dimension at least one, so it equals the full real Hodge line.

## 3. Stage 160: no triple zero and strict convexity

We explain the geometric input in the no-triple-zero assertion. For the smooth degree-six fourfold X_T, T^6!=1, the invariant residue classes represented by 1, P and P^2, P=prod x_i, in Jacobian ring degrees 0,6,12 give nonzero generators of the successive Hodge-graded pieces in Fil^2. In fact the invariant Jacobian ring monomials have exponents congruent modulo six, and the relations x_i^6=T P reduce them in degree 6j to multiples of P^j. The dimensions of these invariant Hodge-graded pieces are one, by the smooth family and the Fermat character calculation. Hence these multiples span and P^j is nonzero for j=0,1,2. The holomorphic residue and its first two derivatives in T have these classes as their successive leading graded terms, with nonzero scalar multiples (differentiate the defining denominator, then use the residue identification). They span Fil^2 in the invariant block. This is the same residue/Hodge-Riemann input as stage 34, now applied to real rather than just rational flat vectors.

A real flat vector annihilating the first two jets belongs to the real middle Hodge line: it annihilates the (4,0),(3,1) components and their conjugates. A nonzero such vector cannot also annihilate the second derivative, since its (2,2) component is nonzero and the polarization on the one-dimensional real middle piece is nondegenerate. Equivalently a real vector annihilating Fil^2 and its conjugate is zero. Thus every nonzero real flat period has no zero of multiplicity >=3 at any smooth T>1. Applying section 2 proves the same statement for all nonzero real combinations of M_0,M_2,M_4. This conclusion is conditional on the explicit earlier period identification, not a standalone theorem about an arbitrary positive beta measure.

Normalize T_j=M_j/M_0, put L=log(1/x)>0 and use primes for d/dL in the remainder of this section. By stage 158, T_2'(L)>0 everywhere. The determinant

    W_3(L)=T_2'(L) T_4''(L)-T_4'(L) T_2''(L)

is nonzero everywhere: if it were zero, the matrix of the three functions 1,T_2,T_4 and their first two derivatives would be singular and yield a nonzero real coefficient triple vanishing to order at least three. Multiplication by M_0>0 and the constant pi powers preserves this multiplicity, contradicting the preceding result.

Its sign is determined at L tending to positive infinity. With Y=-log U, the probability measure at x=0 has finite moments mu_j=E[Y^j]. The identity

    M_j=integral (L+Y)^j/(1-exp(-L)U) d mu

gives T_j=sum_(k=0)^j binom(j,k) L^(j-k) mu_k+O(exp(-L)(1+L^j)), for j<=4, with mu_0=1. The error and its first two L derivatives have the same bound: on L>=log 2 expand the denominator or differentiate its uniformly bounded derivatives, and use the finite log moments. The quotient M_j/M_0 obeys the same expansion because M_0=1+O(exp(-L)) with corresponding derivative estimates. It follows that

    T_2'=2L+O(1), T_2''=2+o(1),
    T_4'=4L^3+O(L^2), T_4''=12L^2+O(L),
    W_3=16 L^3+O(L^2)>0

for sufficiently large L. By continuity and global nonvanishing it is positive for all L>0.

Since T_2 is strictly increasing, use y=T_2 as coordinate on its image, an interval. Let H(y)=T_4(L(y)). Then

    H''(y)=W_3/(T_2')^3>0.

Hence H is strictly convex, with positive second derivative everywhere. A linear combination of 1,y,H(y) with nonzero coefficient of H has strictly positive or strictly negative second derivative and can have at most two zeros counted with multiplicities. More explicitly, three zeros counted with multiplicities would force a zero of the second derivative by Rolle's theorem (including repeated zeros), impossible. A combination with zero H coefficient is affine and has at most one zero unless identically zero. Thus the original real combinations of M_0,M_2,M_4 have at most two zeros counted with multiplicity on 0<x<1, and any double zero is exactly double and is the only zero on that interval for the fixed triple. This is stronger than the local no-triple-zero statement. At a double zero the normalized combination with positive c_4 has a strict global minimum zero, and the unnormalized E_* has constant positive sign away from it because M_0>0.

The normalized coefficient pair of a double zero has explicit monotonicity. Write alpha=c_2/c_4 and beta=c_0/c_4. Then

    alpha=-H'(y)/(12 pi^2),
    beta=(y H'(y)-H(y))/(24 pi^4).

Thus alpha decreases strictly with L, and beta increases strictly with L, since y>0, y'>0 and H''>0. Both reverse their monotonicity as functions of x. In particular the real Hodge-line coefficient curve is injective, and no fixed nonzero real flat vector gives a middle Hodge class at two distinct positive real parameters on this sheet. This does not exclude distinct rational vectors at the two points; an injective strictly convex curve may contain rational points. It gives no arithmetic lower bound on distance to rational pairs.

The integration-by-parts second weight of section 1 gives another expression for the nonzero second theta derivative at a double zero. Its sign for normalized c_4>0 is positive by the same strict convexity (theta=-d/dL, and all positive factors are squared at a critical zero). This is a global analytic sign theorem for a weighted integral, not a rational nonvanishing theorem for the first two integrals.

## 4. Verification and limitations

Run node audit/stage160-beta-divergence.mjs from the repository root. The exact rational script checks the invertibility of the two coefficient transformations, the vector-field lift and the two divergence expressions at four rational interior points, and the leading curvature coefficient 16. The same function was executed in the JS tool runtime: PASS, 19 counted checks. These are algebraic sanity checks; the improper-boundary estimates, no-triple-zero proof and strict convexity argument are the all-interval mathematical derivations above, not conclusions from sampling. The geometric period inputs remain explicit dependencies. No full historical regression, CI run or independent expert review. No new numerical approximation or candidate-height search was used.

Research decision: the direct integral method now gives a globally unique, strictly monotone double-zero coefficient curve, but it does not address rationality of either coordinate at the two specified rational arguments. An arithmetic theorem is still needed. It would be invalid to infer irrationality from convexity, a sign change, or the absence of a second double zero. Neither ordinary invariant Hodge rank is determined (both remain 0 or 1). No general proof or counterexample of the Hodge conjecture, novelty or priority claim.

Files: this handoff, the exact arithmetic audit and README summary.
