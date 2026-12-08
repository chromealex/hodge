# HODGE — stages 217–218: conifold reflection and global monotonicity of the first signed spin weight

Base: c46c43a0bd11f9e703fe474bd59083242d3baae5 (stage 216).

Scope. Strengthen the signed common-measure model of stage 216 by determining an exact relation between the two relative weights on the ENTIRE support, and proving a global strict derivative inequality for the first weight. Compute the third prefix Wronskian in terms of a single boundary ratio, and show it is positive near both endpoints. Its sign throughout the interval, global AT normality at higher indices and the arithmetic smallness of simultaneous approximants remain open. We use the earlier exact Yang exterior-square identity (stage 58), period normalization, conifold reflection (stages 136,164), spinor chart and scalar normalization (stages 204,208), and positive measure construction (stage 214) as explicit dependencies. No new external specialization theorem is invoked.

## 1. Stage 217: remove the conifold logarithmic resonance

Let L4=theta^4+x A(theta)+x^2 B(theta) be the canonical Yang operator of stage 208. The indicial polynomial at t=1-x=0 is

    I(r)=r(r-1)(r+1/2)(r-3/2),

as calculated in stage 216. There are only two possible integer resonances: 0 to 1, and -1/2 to 3/2. For an exact check of the recurrence define

    L4(t^r)=sum_k L_k(r) t^(r+k),

a finite Laurent polynomial times t^r, with least possible shift -2. This is obtained by applying theta(t^r)=r t^r-r t^(r-1) successively and multiplying by the left coefficients of L4 written in t. In particular L_(-2)(r)=I(r).

For the solution beginning t^0 the compatibility at the first step is L_(-1)(0)=0. For the solution beginning t^(-1/2), the first coefficient is

    c1=-L_(-1)(-1/2)/I(1/2)=13/72.

The compatibility at the second step is

    L_0(-1/2)+c1*L_(-1)(1/2)=0.

Both identities are exact rational computations using the displayed operator. Beyond the indicated resonance there are no vanishing recurrence denominators in each class. Choose the free resonant coefficient zero, then use the regular-singular convergent Frobenius construction. Together with the two solutions at the upper exponents this gives a basis with no logarithms:

    analytic solutions with initial powers 0,1;
    t^(-1/2)*(1+13t/72+...), t^(3/2)*(1+...).

In particular local monodromy is semisimple with two eigenvalues +1 and two -1. On the real interval x<1 all four solutions may be chosen real. On the upper lip x>1 the analytic solutions remain real and both fractional solutions are purely imaginary, since arg(1-x)=-pi. These local statements about the specified branch will be used to continue exact linear relations along the cut.

## 2. Determine the two spin eigenspaces

Use the dimensionless five-dimensional period coordinates of stage 204. Let P=S0*J be the unnormalized vector, so P0=S0=M0. The normalized series J uses the multiplier k(z)=1-5z^2/2-11z^4/24 modulo z^5 on the logarithmic-moment series; its five components after multiplication by S0 are constant linear combinations of the solutions of L5, since the stage-158 sine multiplier is invertible. They form a solution basis by their distinct logarithmic degrees at zero. The split period pairing is <X,Y>=[z^4]X(z)Y(-z).

The conifold reflection of stages 136 and 164 has a one-dimensional negative eigenspace and four-dimensional positive eigenspace on this five-space. Its unique vanishing scalar period, up to scale, is

    lambda(P)=P4-(5/2)*P2-(11/24)*P0
             = M4/(24*pi^4)-5*M2/(2*pi^2)+(16/3)*M0.

This is the stage-158 Barnes coefficient F4 after division by its common constant and pi^4. Stage 164 identifies it with the local fractional conifold solution of exponent 3/2. Thus lambda is a negative eigenfunctional; the positive hyperplane of the reflection is lambda=0. Its polarization-dual negative line is nonisotropic (the norm in this normalization is 16/3). An invariant totally isotropic two-plane must lie in lambda=0: otherwise the semisimple reflection's negative eigenprojection puts a nonzero vector on the nonisotropic negative line inside that plane.

The spinor chart (1,a,r,tau) of stage 204 describes an isotropic plane by

    v0=(1,0,a,tau+a*r/2,-a^2/2),
    v1=(0,1,r,r^2/2,tau-a*r/2).

The invariant-plane conditions lambda(v0)=lambda(v1)=0 are exactly

    a^2/2+5*a/2+11/24=0,
    tau=(5/2+a/2)*r.

There are two distinct roots

    a_-=-5/2-4*sqrt(3)/3, a_+=-5/2+4*sqrt(3)/3,
    c_-=5/2+a_-/2, c_+=5/2+a_+/2.

Consequently the fixed locus in the spinor projective chart is the union of the two projective lines obtained by homogenizing (1,a_-,r,c_-*r) and (1,a_+,r,c_+*r). By the scalar exterior-square comparison of stage 206, projective L4 monodromy acts on the spinor chart as the induced L5 action on isotropic planes. The scalar gauge (1-x)^(3/2) may change sign around the conifold, but does not affect the action on the plane. The two fixed projective lines just computed are the two eigenspaces of semisimple L4 monodromy of dimension two, including their points outside the chart: each line is a closed irreducible fixed subset and must be an entire component of the two-line fixed locus.

Use the exactly normalized scalar vector of stage 208

    Y=(R0,-F2/pi^2,F1/pi,-F3/(2*pi^3)+70*zeta(3)*R0/pi^3),

where in this vector F_j are the FOURTH-order shifted Frobenius solutions, not the fifth-order Barnes coefficients. Their shift is ell=log(6^6/x). By stage 214 the leading coefficient of R0 at the conifold is positive:

    lim_(x->1-) sqrt(1-x)*R0(x)=A0=E[2/(1+V)],   1<A0<2.

Here V is the product of the two beta-derived variables in stage 214, with 0<V<1. The equality follows from dominated convergence in that formula. Thus the leading coefficient vector of Y has nonzero first coordinate and lies on the negative L4 eigenspace. Since W=-2a tends to 5+8 sqrt(3)/3 by stage 204, the negative L4 eigenspace is the line with a=a_-, not a_+. Its underlying linear subspace has equations

    Y1=a_-*Y0, Y3=c_-*Y2.

The local fractional components of Y belong to this subspace. By reality of the analytic components, on the upper lip it is exactly the subspace containing Im Y. These linear identities continue along the entire open cut x>1 by analytic continuation of real analytic boundary germs. In particular

    Im F2(s+i0)=-pi^2*a_-*Im R0(s+i0), s>1.

Recall from stage 216 that the relative weights are w_j(u)=Im R_j(1/u+i0)/Im R0(1/u+i0), with positive denominator. On this cut ell=log(6^6/s)=log(6^6*u) is real. Using F2=R2+ell R1+ell^2 R0/2 gives the exact all-support identity

    w2=C-ell*w1-ell^2/2,
    C=-pi^2*a_-=(pi^2/2)*(5+8*sqrt(3)/3).

Thus both signed weights can be studied through the single ratio

    U(v)=Im F1(s+i0)/Im R0(s+i0)=ell+w1(u),
    s=exp(v)=1/u, ell=6 log 6-v.

No evaluation of a numerical connection constant for the cut is required.

## 3. Stage 218: a globally positive Wronskian identity

We derive the sign of U_v with all scalar factors included. Write D=-theta; for indices i<j define the exterior coordinates B_ij=Y_i D Y_j-Y_j D Y_i. (The symbol B here is not the scalar Yang polynomial.) The horizontal spinor formulas of stage 204, with primes denoting D, imply

    2*tau'=r*a'-a*r',
    2*B03+B12=0,
    (B02,-B01,B12,-B23,B13)=R0^2*r'*J.

For the last equality insert J=v0+mu*v1 and mu=-a'/r': its five coordinates times r' are r', -a', a*r'-r*a', tau*r'-r*tau', a*tau'-tau*a', respectively. These are precisely the five exterior coordinates after division by R0^2.

Put g=(1-x)^(3/2) with the positive real branch for x<1. Each of the five functions g B_ij just used solves L5 by the exact stage-58 exterior-square identity (using D rather than theta changes only a sign). On the ordinary real interval they are a common nonzero scalar function times the basis P of L5 solutions, because S0>0, R0>0 and r'>0. The common scalar must be constant: the two fundamental Wronskians of the same scalar equation have constant ratio by Abel's identity, and multiplying every basis function by a common function multiplies their Wronskian by its fifth power. At x->0+ the first component has g R0^2 r'->1/pi and P0->1. Hence the exact normalization is

    P=pi*g*(B02,-B01,B12,-B23,B13).

This also follows by the constant primitive exterior-square comparison, but the cusp normalization fixes its sign. The identity extends to the cut.

Write on the upper lip Y=Y^+ + i Z, where Y^+=Re Y and Z=Im Y are real vectors. The first is in the positive L4 eigenspace with a=a_+,c=c_+; the second is in the negative eigenspace with a=a_-,c=c_- by the local Frobenius construction and continuation. For a vector in either eigenspace, use its coordinates 0 and 2 as free variables. Its coordinates 1 and 3 equal a times coordinate 0 and c times coordinate 2. The mixed contributions of the two eigenspaces to the contact form 2 B03+B12 vanish, since 2 c_++a_-=2 c_-+a_+=0. The pure contributions have opposite nonzero factors 2 c_++a_+ and 2 c_-+a_-. Therefore the contact equation, accounting for i^2=-1, says

    B02(Y^+) = -B02(Z).

Similarly the mixed terms of the functional lambda on the exterior coordinates vanish:

    -11/24-(5/2)*a_i+a_i*c_j=0 for i!=j.

Its two pure factors sum to

    sum_(i=+,-) [-11/24-(5/2)*a_i+a_i*c_i]=32/3.

It follows that

    lambda(P)=-(32/3)*pi*g*B02(Z).

These are algebraic identities over Q(sqrt(3)). Since Z0=Im R0>0 and Z2=Im F1/pi=Z0*U/pi, and D=-d/dv on the cut, we get B02(Z)=-Z0^2 U_v/pi. On the upper lip g=i*(s-1)^(3/2). Taking imaginary parts yields

    Im lambda(P)=(32/3)*(s-1)^(3/2)*Z0^2*U_v.

We can compute the sign of the left side without any spin connection coefficient. Use the original product beta distribution of stage 158, for a_l=l/6, l=1,...,5. With L_beta=-log(product u_l), denote its density by f_beta(v). Each log-beta variable has strictly positive density on (0,infinity); their convolution is finite, continuous and strictly positive on that interval. For example its simplex integral at a fixed positive v is dominated at each boundary by the integrable powers y_l^(-a_l), and is strictly positive in the interior. This justifies continuity on compact positive v intervals by dominated convergence after rescaling the simplex. The moment integral M0 is the Stieltjes transform of the product beta distribution. Its upper imaginary boundary value is

    Im M0(s+i0)=pi*f_beta(log s)>0.

To see the normalization, the standard Cauchy-kernel limit at a continuous interior density gives pi/s times the product-variable density at 1/s, which equals pi*f_beta(log s). The limit follows as well from the elementary Poisson approximate identity, splitting the integral near and away from the pole. For each M_j with j>=1 the numerator (-log(x*product u_l))^j vanishes at the simple kernel pole; the quotient is analytically removable there. On a real upper lip its limit is real. The logarithm is locally analytic near positive x, and away from the removable pole the beta tails and log moments give integrable bounds. Thus

    Im lambda(P)=(16/3)*Im M0(s+i0).

Together these equalities give the exact global derivative identity

    U_v = Im M0(s+i0)/(2*(s-1)^(3/2)*(Im R0(s+i0))^2) > 0,
    (d/dv) w1(exp(-v)) = 1+U_v > 1,   v>0.

In particular {1,w1} is an extended complete Chebyshev system on the full open interval (in either v or u coordinate). The first signed weight w1 has exactly one interior zero: it is strictly decreasing in u, diverges positively as u->0 by stage 216, and has zero integral against the full-support positive nu. There must be a negative region, and monotonicity implies the unique sign change. The finite limit at u=1 is strictly negative. These conclusions are global, not merely large-v Wronskian estimates.

## 4. Third prefix Wronskian and its endpoint signs

The exact relation between the weights gives, now writing primes for d/dv,

    w2'=w1-ell*U', 
    w2''=1+2*U'-ell*U'',
    Wronskian(1,w1,w2)=(1+U')*(1+2*U')-U*U''.

This follows by differentiating w2=C-ell*w1-ell^2/2 and ell'=-1. The Wronskian tends to 1 as v->infinity, by the controlled logarithmic expansions of stage 216. We also obtain a strictly positive limit at v->0+, not just nonvanishing of the first two weights.

Indeed the two fractional Frobenius solutions have the same fixed coefficient 13/72 at their first power after t^(-1/2); the other independent fractional solution starts two powers later. Ratios of their boundary imaginary parts consequently extend real analytically to v=0, and U'(0)=0. The density of the sum of five log-beta variables satisfies

    f_beta(v) ~ v^(3/2)/(sqrt(3)*pi^3), v->0+.

For a proof write the individual density as y^(-a_l) (y/(exp(y)-1))^a_l /Beta(a_l,1-a_l). In the convolution simplex the continuous second factor tends uniformly to 1, and the elementary Dirichlet integral gives coefficient prod Gamma(1-a_l)/[Gamma(5/2)*prod Beta(a_l,1-a_l)]. By the beta and gamma reflection formulas this is 1/[Gamma(5/2)*prod Gamma(l/6)]=1/(sqrt(3)*pi^3). No asymptotic independence assertion is used. Because Z0~A0*(s-1)^(-1/2), s-1~v, the derivative identity yields

    U'(v)~v/(2*sqrt(3)*pi^2*A0^2),
    U''(0)=1/(2*sqrt(3)*pi^2*A0^2).

The last step uses analytic extension at zero, not differentiation of an uncontrolled asymptotic. The zero-mass and strict monotonicity of w1 give U(0)=6 log 6+w1(1-)<6 log 6<12. With A0>1, pi>3 and sqrt(3)>1, we obtain the rigorous lower bound

    lim_(v->0+) Wronskian(1,w1,w2)
       =1-U(0)/(2*sqrt(3)*pi^2*A0^2)>1/3.

The inequality remains true if U(0) is negative. Hence the third Wronskian is strictly positive on some neighborhood of BOTH endpoints. The exact derivative expression reduces its global sign question to bounding U U'' by (1+U')(1+2U'). We do not prove this inequality in the interior. Even if it were proved, the prefix systems with higher polynomial degrees require additional Wronskian or normality results. No replacement of the actual integration interval by endpoint neighborhoods is valid.

## 5. Verification and limitations

Run node audit/stage218-spin-global-weight.mjs. Executed exact rational and Q(sqrt(3)) arithmetic in the JS tool runtime: PASS, 27 counted checks. It independently constructs the conifold Laurent-shift recurrence, verifies the resonance cancellations and first coefficient 13/72, checks the fixed-line, mixed-contact and mixed-functional identities and the factor sum 32/3, and checks the third Wronskian expression and simple endpoint bound. The analytic continuation, reflection lift, scalar normalization, positivity and density asymptotics above are mathematical proofs conditional on the explicitly stated earlier period comparisons; the fixtures are consistency checks only. No numerical evaluation of the cut or of the two marked period values, no historical regression, CI run or independent expert review. Earlier comparison and normalization results were not independently rebuilt.

This stage proves global monotonicity of w1 and an exact reduction of w2 to it, rather than a global AT theorem. The interior sign of the third Wronskian, all-order simultaneous normality and useful arithmetic denominator cancellation remain missing. No special-value degree lower bound for W, no improvement in either ordinary invariant Hodge rank (both remain 0 or 1), no proof or counterexample of the Hodge conjecture, and no priority claim. Further work must address the actual pointwise arithmetic relation, not assume that global analytic normality would suffice by itself.

Files: this handoff, the exact resonance/reflection audit and README summary.
