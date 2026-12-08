# HODGE — stages 219–220: positive boundary kernels, effective Wronskian regions and a global derivative improvement

Base: db5d23704861662f694b1e67e6412bfd6b96f28f (stage 218).

Scope. Use the beta and arcsine integral models of stages 158 and 214 and the exact reflection and Wronskian identities of stage 218 to obtain explicit bounds rather than just unspecified endpoint neighborhoods. Prove a positive integral formula for the original single-number criterion W and strengthen its global derivative inequality. The third Wronskian is certified positive on two explicit endpoint regions, but the remaining compact interval is NOT certified. No global three-weight AT theorem, arithmetic Padé smallness or special-value exclusion is claimed. All preceding geometric period identifications remain dependencies.

## 1. Stage 219: positive boundary formula for the derivative

Write s=exp(v)=1/u, v>0, h=sqrt(s-1), and ell=6 log 6-v. Retain the cut ratio U=ell+w1 and the positive measure nu from stage 218. To avoid confusion, denote the derivative U'(v) by p(v) throughout sections 1–3. The stage-218 identity reads

    p(v)=pi*f_beta(v)/(2*h^3*(Im R0(s+i0))^2).

Here f_beta is the probability density of the sum of five independent negative log-beta variables, with a_l=l/6 and beta parameters (a_l,1-a_l).

The stage-214 Hadamard integral is

    R0(x)=E[2/(t*(A+B*t))],
    t=sqrt(1-x), A=1+V, B=1-V,
    V=(1-B_(1/6)*U_(1/6))*(1-B_(1/3)*U_(1/3)),

where the four variables are independent, B_a has beta(a,1-a) law and U_a has beta(1-a,a) law. On the upper lip t=-i*h. Consequently

    Re R0(s+i0)=-E[2 B/(A^2+B^2*h^2)]<0,
    Im R0(s+i0)=H(v)/h,
    H(v)=E[2 A/(A^2+B^2*h^2)]>0.

These boundary identities also follow directly by analytic continuation of the integral: for each fixed s>1 the denominators are bounded away from zero in a sufficiently small upper half-plane neighborhood, uniformly in V in [0,1]. All derivatives used below are locally dominated by bounded continuous functions of V on compact positive v intervals. In particular

    p(v)=pi*f_beta(v)/(2*h*H(v)^2).

This is an exact formula using only positive real integrals; the signed complex cut values are no longer needed to bound p.

Write k=(B/A)^2 in [0,1], so H=E[(2/A)/(1+k*(s-1))]. This yields

    H>=exp(-v),
    -1 <= H'/H <= 0.

The first follows from 2/A>=1 and 1+k(s-1)<=s. For the second, the negative logarithmic derivative is a weighted expectation of k*s/(1+k*(s-1)), which belongs to [0,1].

The density f_beta admits an explicit simplex formula. The individual negative log-beta density is

    g_a(y)= (e^y-1)^(-a)/Beta(a,1-a),  y>0.

Write phi(y)=y/(exp(y)-1), with phi(0)=1. Rescale the convolution simplex y_l=v*t_l. The Dirichlet integral gives

    f_beta(v)=v^(3/2)/(sqrt(3)*pi^3)
          * E_Dir[prod_l phi(v*t_l)^(a_l)],

where the Dirichlet probability measure has parameters 1-a_l, all strictly positive and summing to 5/2. The constant follows from Gamma(5/2)*prod_l Gamma(l/6)=sqrt(3)*pi^3, by the elementary gamma reflection identities. The simplex expectation is differentiable at every positive v, since phi is positive and smooth on the compact range 0<=v*t_l<=v, with bounded derivatives there. The function phi decreases, and

    phi(y)<=exp(-y/2)

by 2*sinh(y/2)>=y. Since sum_l a_l*t_l>=1/6, we obtain the all-v bounds

    f_beta(v)<=v^(3/2)*exp(-v/12)/(sqrt(3)*pi^3),
    f_beta'(v)/f_beta(v)<=3/(2*v).

With h'/h=exp(v)/(2*(exp(v)-1))>=max(1/2,1/(2*v)), logarithmic differentiation of p gives the two useful global inequalities

    p'/p<=1/v+2,
    p'/p<=3/(2*v)+3/2.

Here p>0 everywhere by the positive representation, and these are UPPER bounds, not statements that p' is positive everywhere.

## 2. Uniform bound on the cut ratio

First U(0)>0. Near x=1 from below R0 has nonzero coefficient at exponent -1/2 by stage 218, and the leading coefficient ratio of F1 to R0 equals the boundary imaginary ratio U(0) on the other side. On the real interval F1/R0=pi*r, where

    r=T_2'/(2*pi*m')

in the notation of stages 158 and 204, with primes here denoting d/dL, L=log(1/x). Both T_2' and m'=T_1' have finite strictly positive limits at x=1: the beta integral and covariance argument of stages 158 and 164 apply also to the first moment (the same integrable kernel bound at the corner). Hence U(0)=lim pi*r>0. The existence of the finite cut limit also follows from the logarithm-free conifold basis of stage 218. By strict monotonicity of U from that stage, U(v)>0 for every v>0.

The zero integral of w1 and its strict decrease with u imply w1(1-)<0, so U(0)<6 log 6<11. We will not assume a sharper numerical connection constant.

For 0<v<=1, h>=sqrt(v) and H>=exp(-v), so

    p(v)<= v*exp(2*v)/(2*sqrt(3)*pi^2) < 4*v/9.

Here the last bound uses e^2<8, sqrt(3)>1 and pi>3. It follows that integral_0^1 p(v) dv<=2/9.

For v>=1 use a stronger H bound. Let b=B_(1/6), c=B_(1/3). Since the other beta variables lie in (0,1),

    B=1-V <= b+c,
    B/A <= b+c.

Also 2/A>=1. The elementary inequalities

    1+h^2*(b+c)^2 <= (1+h*(b+c))^2
                      <= (1+h*b)^2*(1+h*c)^2

give

    H>=E[(1+h*b)^(-2)]*E[(1+h*c)^(-2)].

For B_a~beta(a,1-a), the beta integral gives E[(1+h*B_a)^(-1)]=(1+h)^(-a) for h>=0. One elementary proof expands the geometric series near h=0, uses E[B_a^n]=(a)_n/n!, then continues the analytic identity along h>=0. Differentiate h times this identity, justified by boundedness on compact h intervals, obtaining

    E[(1+h*B_a)^(-2)]=(1+h)^(-a)*(1-a*h/(1+h))
                      >=(1-a)*(1+h)^(-a).

With a=1/6 and 1/3 this proves

    H(v)>=(5/9)*(1+h)^(-1/2).

Since h>1 for v>=1, the positive derivative formula yields

    p(v)<=81*pi*f_beta(v)/25<13*f_beta(v).

The probability density integrates to one. Integrating p and using U(0)<11 therefore proves

    0<U(v)<11+2/9+13<25

for all v>0, including the finite limiting value at infinity. This bound is uniform and uses no fitted constants or complex boundary evaluations. It also shows absolute integrability of U' directly.

## 3. Stage 220: effective Wronskian regions

Recall the exact formula of stage 218

    W3(v)=(1+p)*(1+2*p)-U*p'.

This symbol W3 denotes the third prefix Wronskian of (1,w1,w2) in v, not the original single-number criterion W(x). Since p>0, it suffices to bound the potentially positive product U*p' by a number strictly less than one.

For 0<v<=1/4, the small-v bound in section 2 improves to p(v)<v/18, using exp(1/2)<5/3, sqrt(3)>5/3 and pi>3. Integrating gives U(v)<11+1/576. The logarithmic derivative inequality p'/p<=1/v+2 gives

    p'(v)<= (1+2*v)/18<=1/12.

Because U(v)>0, this implies U*p'<(11+1/576)/12 even when p' is negative. Consequently

    W3(v)>575/6912 >0, 0<v<=1/4.

For v>=144 we have p'/p<=2 and p<=13*f_beta<= (13/27)*v^(3/2)*exp(-v/12). The function v^(3/2)*exp(-v/12) is decreasing for v>18. Use U<25 and exp(1)>5/2 to obtain

    U*p'<= (650/27)*144^(3/2)*exp(-12)
         <41600*(2/5)^12<1.

Thus

    W3(v)>2949881/9765625 >0, v>=144.

These rational lower bounds are deliberately conservative. The elementary exponential inequalities above can be certified by positive Taylor partial sums for lower bounds and a geometric upper bound on the factorial tail; the audit does this exactly. The inequalities involving pi use only 3<pi<4.

Compared with the non-effective endpoint neighborhoods of stage 218, the positivity region is now explicit, with strict rational lower bounds. The unresolved region for a full sign theorem is the compact interval [1/4,144]. We have NOT proved the inequality there and have NOT performed a numerical or interval-arithmetic evaluation of the actual boundary values there. In particular we make no claim of global normality even for the three-function system. A certified compact-interval proof would require additional work, and the higher-order prefixes would still need separate control.

## 4. Positive representation for the original W and stronger derivatives

There is a separate global consequence of the exact signed weight identity which does not require the third Wronskian to be positive. Restore the original single-number criterion of stages 202,204 and 208, with

    ell_x=log(6^6/x), L=log(1/x)>0,
    W(x)=(ell_x^2+2*ell_x*R1/R0+2*R2/R0)/pi^2,
    W_c=5+8*sqrt(3)/3.

For fixed 0<x<1, let E_x denote expectation under the probability measure with density (1-x*u)^(-1)/R0(x) relative to nu. In this expectation v=log(1/u) and ell=6 log 6-v. From stage 218,

    w1=U-ell,
    w2=pi^2*W_c/2-ell*w1-ell^2/2.

Set t=L+v=ell_x-ell. A direct algebraic substitution gives

    ell_x^2+2*ell_x*w1+2*w2=pi^2*W_c+t*(t+2*U).

Thus the exact formula is

    W(x)=W_c+(1/pi^2)*E_x[(L+v)*(L+v+2*U(v))].

Because U>0, the integral is strictly positive on the whole smooth real interval. It provides an independent proof, via the signed measure identity, of W>W_c and also the quantitative inequality W>W_c+L^2/pi^2. The integrals are finite: U is bounded by 25, and nu<=2*sigma where sigma is arcsine, so all moments of log(1/u) of any fixed degree are integrable. The latter follows at zero from the integrable density bound O(u^(-1/2)) multiplied by log powers, and at one from the analogous integrable endpoint bound.

The fourth-order logarithmic solution F1 gives the exact companion formula

    pi*r(x)=F1/R0=E_x[L+v+U(v)].

Let D=d/dL and h_x(u)=x*u/(1-x*u). For each fixed L>0, differentiation under the integral is justified locally by the finite logarithmic moments and the uniform bound on the kernel and its derivatives when x stays below one. Differentiating the normalized expectation gives D E_x[g]=E_x[D g]-Cov_x(g,h_x). The functions L+v+U(v) and (L+v)*(L+v+2*U(v)) are strictly increasing in v because U>0 and U'>0. The function h_x is strictly decreasing in v. Their covariances with h_x are strictly negative: the double-expectation expression for covariance is the average of the products of differences divided by two, and the probability measure has full support.

It follows that

    D r > 1/pi,
    D W > (2/pi^2)*E_x[L+v+U(v)] = 2*r/pi.

These global derivative inequalities improve the positivity-only conclusions for r and W of stage 204. Together with the exact horizontal identity D W=2*(m/pi)*D r from that stage, they yield additional necessary constraints on the period geometry, but no irrationality result. In particular a positive expectation does not preclude the quadratic algebraic values of W allowed by stage 202. This is not a new Hodge rank determination.

## 5. Verification and limitations

Run node audit/stage220-spin-wronskian-bounds.mjs. Executed exact rational arithmetic in the JS tool runtime: PASS, 31 counted checks. The audit checks the elementary exponential inequalities using explicit factorial-tail bounds, the rational constants in the small and large Wronskian regions, illustrative kernel inequalities, and the positive-kernel algebraic identity. All-v integral identities, derivative bounds and endpoint positivity follow from the analytical proofs above, not extrapolation of the rational fixtures. The earlier conifold, beta, Hadamard, signed measure and period comparisons are explicit dependencies and were not independently rebuilt.

No certified numerical evaluation on [1/4,144], no global third-Wronskian proof, no all-degree AT normality, no arithmetic denominator bound sufficient for simultaneous small forms, no evaluation or algebraic degree bound for W at the two marked parameters. Both ordinary invariant Hodge ranks remain 0 or 1. No general Hodge conjecture proof or counterexample, no independent expert review, full historical regression or CI run, and no priority claim. Further work can target the remaining compact Wronskian interval with rigorous enclosures or stronger positive-kernel inequalities, but even its successful closure would not by itself resolve the pointwise arithmetic problem.

Files: this handoff, the exact bound/identity audit, and README summary.
