# HODGE — stages 221–222: beta density domination and a global third-Wronskian certificate

Base: 431995b87318efaedea0ea14f7db6ddef8c818e8 (stage 220).

Scope. Close the third-Wronskian sign problem on the entire positive cut coordinate interval by a new analytic comparison with a beta measure and rigorous rational interval bounds. The estimates use the positive boundary derivative formula and probability model from stages 218–220. Establish the extended complete Chebyshev property of the three base weights and the resulting normality of the first three multi-indices. No global normality at arbitrary polynomial degrees, small integer forms or pointwise Hodge-rank improvement follows.

## 1. Stage 221: density comparison for the boundary integral

Retain v>0, s=exp(v), q=s-1=h^2, and

    p=U'=pi*f_beta(v)/(2*sqrt(q)*H(v)^2),
    H=E[2A/(A^2+q B^2)], A=1+V, B=1-V,

from stage 220. In this note B without an index denotes 1-V. Let Z_a=B_a U_a be the product of independent beta(a,1-a) and beta(1-a,a) variables with a=1/3 or 1/6. Thus V=(1-Z_(1/3))*(1-Z_(1/6)), with independent products.

The density of Z_a for 0<z<1 has the form z^(a-1)*L_a(z), where, for a positive normalization constant C_a,

    L_a(z)=C_a integral_0^1
            (z+(1-z)t)^(-a) * t^(-a)*(1-t)^(a-1) dt.

To derive it integrate the two beta densities over the product: before substituting u=z+(1-z)t, the integral after removing z^(a-1) is integral_z^1 u^(-a)*(u-z)^(-a)*(1-u)^(a-1) du. The substitution cancels the powers of 1-z. The remaining integrable factors are positive and the first factor is decreasing in z for every 0<t<1. Hence L_a is positive and decreasing. The endpoint integrals are finite also at z=0 for these two values a<1/2, but the interior proof does not require that endpoint statement.

Write alpha1=1/3, alpha2=1/6, alpha=alpha1+alpha2=1/2, beta=alpha2=1/6. Use the coordinates Z_alpha1=b*t and Z_alpha2=b*(1-t)/(1-b*t) at fixed B=b. The Jacobian of (b,t) -> (Z_alpha1,Z_alpha2) has absolute value b/(1-b*t). Consequently the density of B is b^(alpha-1) times

    integral_0^1 t^(alpha1-1)*(1-t)^(alpha2-1)
        *(1-b*t)^(-beta)*L_alpha1(b*t)
        *L_alpha2(b*(1-t)/(1-b*t)) dt.

All arguments of the two L functions increase as b increases (for fixed interior t).

Now introduce T=B/A=B/(2-B) in (0,1); b=2T/(1+T) and db/dT=2/(1+T)^2. In H the numerator factor is 2/A=1+T. Thus H is the transform integral of an unnormalized positive measure eta on T, with kernel (1+q T^2)^(-1). The density of eta divided by T^(alpha-1)*(1-T)^(-beta) is a positive constant times an integral of the preceding t weight and L factors multiplied by

    (1+T)^(-alpha)*(1-T)^beta*(1-b*t)^(-beta).

This ratio is decreasing in T. In fact for each fixed t the log derivative of the last displayed product is bounded above by

    -alpha/(1+T)-beta/(1-T)
      +2*beta/((1+T)*(1-T))
      = (beta-alpha)/(1+T)<0,

because b'=2/(1+T)^2 and t/(1-bt) <= 1/(1-b). The two L factors are decreasing as well. Integration of the pointwise monotone positive integrands gives the claimed density-ratio inequality. All these arguments concern positive ordinary integrals and do not assume any unproved representation of R1,R2 by positive measures.

Let gamma be the beta(alpha,1-beta)=beta(1/2,5/6) probability law on T. Normalize eta and gamma to probabilities, either both without tilt or both with the same positive tilt K_q(T)=(1+q*T^2)^(-1). In each case the eta density relative to gamma is decreasing. For any increasing bounded function g, its expectation under the normalized eta law is at most that under gamma: use the sign of the covariance of g and the decreasing density ratio under the reference probability law. This statement remains valid for our integrable ratios by Fubini, or by truncating the ratio and passing to the limit. The decreasing-function inequality is reversed.

In the unnormalized measure eta, its mass is

    H0=E[2/(1+V)] >= 2/(1+E[V]) = 648/541,

by convexity of the reciprocal, independence, and E[V]=(1-(1/3)(2/3))*(1-(1/6)(5/6))=217/324. In the rest of the estimates H0_lower denotes the rational number 648/541. We have proved the useful lower bound

    H(v) >= H0_lower * E_gamma[K_q(T)].

The two reference beta moments are E_gamma T=3/8 and E_gamma T^2=27/112. Jensen's inequality for 1/(1+q z) gives

    H >= H0_lower/(1+(27/112)q).

For a second bound, write the beta normalization constant B(1/2,5/6)=2 integral_0^1 (1-t^2)^(-1/6) dt <=12/5 by 1-t^2>=1-t. Also (1-T)^(-1/6)>=1. Extending the elementary integral of T^(-1/2)/(1+qT^2) to infinity and subtracting the tail gives

    H >= H0_lower*(5/12)*q^(-1/4) *
                (pi/sqrt(2)-(2/3)q^(-3/4)).

Indeed substitute t=sqrt(q)*T and use integral_0^infty t^(-1/2)/(1+t^2) dt=pi/sqrt(2) by the beta integral and gamma reflection, and bound the omitted integral by (2/3)q^(-3/4). Use this second estimate only when the bracket is positive.

## 2. Global logarithmic derivative improvement

Differentiating H under its positive integral gives

    -H'/H = s E_eta,q[T^2/(1+qT^2)]
            = (s/q) E_eta,q[J_q], J_q=qT^2/(1+qT^2).

Here eta,q is the normalized tilted law. The differentiations are justified on compact v intervals by the bounded kernels. The increasing function T^2/(1+qT^2) is at most T^2, and both density domination and monotonicity of the decreasing tilt give

    -H'/H <= s*(27/112).

There is a second bound independent of large s. Under gamma tilted by K_q, integrate the derivative of T(1-T) times the unnormalized tilted beta density. The boundary terms vanish since alpha>0 and 1-beta>0; all resulting terms are integrable. Division by the total mass gives

    2 E_gamma,q[(1-T)*J_q]
          = alpha-(alpha+1-beta) E_gamma,q T.

Since 0<=J_q<=1,

    2 E_gamma,q J_q
         <= alpha+(1-alpha+beta) E_gamma,q T
         <= 1/2+(2/3)*(3/8)=3/4.

The increasing function J_q is dominated in eta,q by its expectation in gamma,q. Hence the combined global estimate is

    0 <= -H'/H <= min((27/112)*s, (3/8)*s/q).

For f_beta, strengthen the stage-220 logarithmic derivative bound by observing

    (log phi)'(y)=-1/2+1/y-(1/2)coth(y/2)<=-1/2,

where phi(y)=y/(exp(y)-1), including the derivative at zero by its limit. The inequality follows from tanh(t)<=t for t>=0 (differentiate t-tanh(t)). The Dirichlet representation of stage 220 then gives

    f_beta <= v^(3/2)*exp(-v/12)/(sqrt(3)*pi^3),
    f_beta'/f_beta <= 3/(2v)-1/12.

The second inequality follows by differentiating the simplex expectation, since sum a_l t_l>=1/6. Therefore

    p'/p <= d(v) = 3/(2v)-1/12 -s/(2q)
                     +2 min((27/112)*s, (3/8)*s/q).

These are analytic all-v inequalities and do not require solving the complex Yang ODE on the cut. In particular no approximate numerical period data enter the following proof.

## 3. Stage 222: certify the entire compact region by exact interval bounds

The third Wronskian is W3=(1+p)(1+2p)-U*p', with U>0, p>0, U<25 by stage 220. Given a bound p<=P, U<=Umax and p'/p<=dmax on an interval, the following pointwise lower bound is valid for every v in it:

    W3 >= 1 + (3-Umax*max(0,dmax))*p + 2*p^2.

If dmax<0 then -U*p'>0; otherwise U*p'<=Umax*dmax*p. This proves the inequality even if p' changes sign. Minimize the quadratic explicitly over 0<=p<=P, at

    p0=min(P,max(0,-(3-Umax*max(0,dmax))/4)).

We use a partition into the 3575 consecutive CLOSED intervals [i/100,(i+1)/100], i=25,...,3599, which covers [1/4,36] without gaps. Here is the full certification method, including directions of every rounding operation.

For endpoints a,b use rational lower/upper enclosures s_a^-,s_b^+ of exp(a), exp(b), and a lower enclosure of exp(a/12). The exponential increments 1/100 and 1/1200 are enclosed by Taylor sums through degree 24, bounding the positive tail by its first term divided by 1-x/26. All intermediate exponentials are advanced by interval multiplication with outward integer rounding on scale 10^36. Since the exponential is positive and increasing, q_a=s_a^- -1 and q_b=s_b^+ -1 are lower and upper bounds on q over the entire cell. Square roots have outward bounds using the integer floor square root of the scaled rational number. We use pi>31/10, sqrt(3)>17/10, sqrt(2)<10/7, all verified exactly by the audit (alternating arctangent series for pi and integer squares for the roots). Put C=1/(2*(17/10)*(31/10)^2) and Vb=b^(3/2) exp(-a/12) with an upper square-root and reciprocal exponential bound.

The first lower H bound of section 1 gives the cell upper bound

    P1 = C*Vb*(1+(27/112)*q_b)^2 /
                   (sqrt_lower(q_a)*H0_lower^2).

For the second, bound q^(-3/4) above by Qinv, using 1/sqrt_lower(q_a) if q_a>=1 and 1/q_a otherwise. Put

    G=H0_lower*(5/12)*(217/100-(2/3)*Qinv).

If G>0 then H>=G*q^(-1/4) so the factor sqrt(q) in p cancels, giving P2=C*Vb/G^2. Use P=min(P1,P2) when P2 is defined, or P1 otherwise. Every operation uses exact rationals except explicit outward rounding of the indicated transcendental and radical quantities.

At the left endpoint of the initial cell U(1/4)<11+1/576 by stage 220. Advance this bound cellwise using U'=p<=P:

    Umax_new=min(25, round_up(Umax_old+P/100)).

This bounds U at EVERY point in the cell since p>0, and the rounded new bound is also valid at its right endpoint. Finally use

    dmax=3/(2a)-1/12-(1+1/q_b)/2
            +2 min((27/112)*s_b^+, (3/8)*(1+1/q_a)).

The term -s/(2q) is largest at the upper endpoint q_b; the second term in the min uses the lower endpoint q_a. Thus dmax>=d(v) throughout the cell. Evaluate the preceding quadratic minimum exactly. The script asserts that every single cell minimum is strictly greater than 1/3; it does not merely test the function at the cell centers. The minimum of the rational lower bounds occurs in [1.44,1.45] and exceeds or equals 0.348134. The following table reports lower bounds rounded down to six decimal places, not estimates of actual Wronskian values.

| Left endpoint | Right endpoint | Certified lower bound |
|---:|---:|---:|
| 1/4 | 5 | 0.348134 |
| 5 | 10 | 0.597607 |
| 10 | 15 | 0.848891 |
| 15 | 20 | 0.83421 |
| 20 | 25 | 0.763028 |
| 25 | 30 | 0.686105 |
| 30 | 35 | 0.649852 |
| 35 | 36 | 0.648189 |

The analytic small-v proof of stage 220 already gives W3>575/6912 for 0<v<=1/4. For the remaining infinite tail v>=36, exp(v)>101 (the rational exponential certificate at 36 suffices), so s/q<=101/100. The logarithmic derivative bound of section 2 yields

    p'/p <= 3/(2*36)-1/12+(1/4)*(101/100).

Using U<25, complete the square in the same quadratic lower bound, now over all real p (hence certainly over p>=0). This gives W3 >= 6551/18432, strictly greater than 1/3. All three regions overlap at their common endpoints. The result is a global strictly positive third Wronskian. It is an effective proof conditional on the earlier exact period and reflection identities, not an extrapolation of numerical samples.

## 4. Consequence for base-weight multiple orthogonality

The prefix Wronskians of (1,w1,w2), as functions of v, are 1, 1+p>0, and W3>0. The usual division and Rolle argument already written in stage 216 now applies on the entire open interval. Thus (1,w1,w2) is an extended complete Chebyshev system globally, with zeros counted with multiplicity. The variable u=exp(-v) changes orientation but preserves zero counts. In particular every nonzero combination of the first m weights has at most m-1 zeros, for m=1,2,3.

This proves normality of the three base prefixes for type-II multiple orthogonality against the ACTUAL positive measure nu of stage 214. To be precise, for m=1,2,3 use the first m weights w0=1,w1,w2 and require a monic polynomial Q_m of degree m with integral Q_m w_j d nu=0 for j=0,...,m-1. The m by m moment matrix with columns u^k (k=0,...,m-1) is nonsingular. Otherwise there would be a nonzero polynomial P of degree <=m-1 orthogonal to the first m weights. If P has k sign changes in (0,1), then k<=m-1. Interpolate a nonzero linear combination of the first k+1 weights with zeros at these k points. Such a combination exists by linear algebra and independence; the extended Chebyshev bound implies its zeros are all simple and no other zero occurs. For k=0 use w0=1. Choose its sign to agree with P away from the zeros. Their product is of constant sign and nonzero on an open subinterval, so its integral against the full-support positive nu is nonzero, a contradiction. Integrability follows from the endpoint bounds of stage 216. The same argument for the degree-m monic solution proves that it must have at least m sign changes, hence exactly m distinct real zeros in (0,1). Its coefficients are rational since all moments of the signed measures are the rational Taylor coefficients of the R_j. This covers the multi-indices (1,0,0),(1,1,0),(1,1,1), rather than all polynomially multiplied weight families. No general AT theorem for n>=2 is implied by the base case.

## 5. Verification and limits

Run node audit/stage222-spin-global-wronskian.mjs. Executed exact rational arithmetic in the JS tool runtime: PASS, 3582 counted checks, including all 3575 compact interval inequalities. The proof of the beta density-ratio bound, its derivative consequence, the continuous interval enclosure and the base Chebyshev implication is given above. The finite interval certificate proves the continuum bound because each cell inequality uses endpoint enclosures and the analytic all-v inequalities, not sampled values of W3. No new complex boundary integration or evaluation of either marked Hodge parameter was performed. Earlier stage-218/220 reflection, positive density and period comparisons are explicit dependencies and were not independently rebuilt.

The global third-Wronskian problem is closed under those inputs. The general simultaneous Padé arithmetic and higher-index AT problem remain open. No algebraic degree bound excluding W at either marked point, no ordinary invariant Hodge rank improvement (both remain 0 or 1), no proof or counterexample of the Hodge conjecture, no full historical regression, CI run, independent referee review or priority claim. Further work must address the higher polynomial weight systems or a genuinely arithmetic approach to the original special-value relation. In particular even complete analytic normality would not ensure small primitive integer linear forms.

Files: this handoff, the exact interval certificate, README summary.
