# Stage 78 — stationary additive slab coercivity and endpoint budgets

Scope: actual positive reversible physical Wilson transfer on a fixed finite spatial lattice, stationary two-sided physical path. Abstract density/mixing bounds and their actual finite-volume Wilson application via Stage28/71. Not uniform over spatial volumes or all finite cyclic circumference and sum lengths. No weak-coupling mass gap or continuum construction. Independent mathematical review required.

## 1. Exact stationary block form

Let P be a positive selfadjoint Markov contraction with simple constant vacuum on L2(mu), with transition density p(x,y) relative to mu, and let d>0 satisfy ||P|| on centered space <=1-d. Assume 0<l<=1<=u and l<=p<=u. Assume also |p^n(x,y)-1|<=u(1-d)^(n-1) for n>=1; available from the Wilson minorization below. Work on its two-sided stationary Markov path. For centered f and F_M=sum_(s=1)^M f(X_s), let
    q_m(F_M)=(1/m) sum_(t in Z) E Var(F_M | outside times [t+1,t+m]).
Only finitely many starts contribute. For physical Wilson observables this stationary form agrees with the restored path slab variance when all temporal links between the two boundary slices are integrated. Conditional on the fixed exterior, the interior density has spatial Wilson factors and temporal bond factors between fixed full boundary slices. Integrating the interior temporal links gives the product of separately invariant physical kernels. Pushing forward interior spatial fields to their orbits gives the physical Markov bridge with two orbit endpoints; ground-state factors telescope and cancel in normalization. It therefore does not depend on other retained exterior information or boundary representatives, by the Stage27/35 restored stationary path identities.

Let I_t=[1,M] intersect [t+1,t+m], and G_t=sum_(s in I_t) f(X_s). By the Markov bridge, q_m is the sum of expected conditional variances of G_t given X_t,X_(t+m+1). The joint law of these endpoints and the interior path has density p(X_t,X_(t+1))p(X_(t+m),X_(t+m+1)) relative to the product of two independent endpoint mu laws and an independent stationary interior path. This holds also for m=1. The density is >=l^2. The conditional variance is the infimum of E|G_t-h(endpoints)|^2 over arbitrary square-integrable endpoint functions, so the comparison with the independent law gives E Var(G_t|endpoints)>=l^2 Var(G_t). No denominator cost from normalizing a conditional bridge: use the joint measure and variational characterization. Also E Var(G_t|endpoints)<=Var(G_t).

## 2. Exact time taper and uniform-in-sum-length lower

Define T_m,M=(1/m) sum_t Var(G_t). Every pair of times i,j in [1,M] is in exactly (m-|i-j|)_+ slabs. Stationarity gives
    T_m,M = sum_(i,j=1)^M (1-|i-j|/m)_+ <f,P^|i-j| f>.
For a scalar spectral parameter r in [0,1), put chi(r)=(1+r)/(1-r). The normalized ratio of infinite-length tapered susceptibility to full susceptibility is
    R_m(r)=[1+2 sum_(j=1)^(m-1)(1-j/m)r^j]/chi(r)
          =1-2r(1-r^m)/[m(1-r)(1+r)].
The last identity follows by summing a finite geometric series and its derivative. For finite M, the ratio T_m,M/Var(F_M) at scalar r is the average of the decreasing taper (1-j/m)_+ under lag weights 1 at j=0 and 2r^j at j>=1, additionally weighted by the decreasing factor (1-j/M)_+. This weighting cannot lower the average of a decreasing function: covariance of two decreasing functions is nonnegative by the independent-pair covariance identity. Hence the finite ratio is at least R_m(r), also at r=0. The numerator of R_m is at least one, so R_m(r)>= (1-r)/(1+r), and the closed form gives R_m(r)>=1-1/[m(1-r)]. For r<=1-d these are >=d/(2-d) and >=1-1/(md). Integrate by the spectral theorem for positive P. Thus on ALL centered f and for every finite M,
    q_m(F_M)>= l^2 max(d/(2-d),1-1/(md)) Var(F_M).
All constants independent of M. No statement about nonadditive path functions.

## 3. Long blocks recover stationary susceptibility under the density/mixing hypothesis

For a single centered f at interior position i=1,...,m with j=m+1-i, the posterior mean given endpoints x,y is
    J_i f(x,y)=[int p^i(x,v) p^j(v,y) f(v) mu(dv)]/p^(m+1)(x,y).
The numerator is P^i f(x) plus the integral with p^j(v,y)-1. Its norm in product endpoint mu is <= (1-d)^i ||f|| + u^2 (1-d)^(j-1)||f||: use centered operator norm for the first term, p^i<=u and the stated sup mixing bound for the second, and ||f||_1<=||f||_2. The endpoint joint measure has density p^(m+1)(x,y)>=l. Dividing by that density in the posterior mean gives
    ||J_i f||_(endpoint joint) <= v_i ||f||,
    v_i=l^-1/2[(1-d)^i+u^2(1-d)^(m-i)].
This formula includes d=1 with 0^0=1; the true posterior vanishes when the chain is independent. The sum of v_i is <=(1+u^2)/(sqrt(l)d).

For G_t the posterior norm is at most ||f|| sum_(i=1)^m v_i 1_[1,M](t+i). Cauchy-Schwarz with nonnegative weights v_i bounds the squared sum by (sum v_i) sum_i v_i 1_[1,M](t+i). Sum over all starts: each indicator counts M. Therefore total endpoint-prediction squared norm divided by m is <=M||f||^2 K^2/(m d^2), K^2=(1+u^2)^2/l. Since P>=0, Var(F_M)>=M||f||^2. The law of total variance gives q_m=T_m,M minus that total prediction norm divided by m. Section2 implies
    q_m(F_M) >= [1-1/(md)-K^2/(m d^2)] Var(F_M).
Take the maximum of the two lower coefficients (and zero). At fixed d,l,u this tends to one uniformly in M and f as m->infinity. For 0<epsilon<1 it suffices to take m>=ceil[(d^-1+K^2 d^-2)/epsilon] for stationary additive coefficient >=1-epsilon. Sufficient lengths, not actual mixing time measurements.

## 4. Necessary restriction from linear endpoint prediction

For any centered normalized eigenfunction with ratio r in [0,1), take M->infinity at fixed m. Then Var(F_M)/M->chi(r). Only O(m) starts intersect the time sum partially; their contribution divided by M vanishes since m is fixed. True conditional variance on a full block is bounded ABOVE by the linear endpoint residual of Stage77. For the sum of m observations, unconditional variance is
    m chi(r)-2r(1-r^m)/(1-r)^2.
Its covariance with either endpoint is r(1-r^m)/(1-r), and two-endpoint covariance matrix has diagonal 1 and off-diagonal r^(m+1). Subtracting linear prediction variance gives
    V_lin/(m chi(r)) = 1 - 2r(1-r^m)/[m(1-r)(1+r^(m+1))].
In particular the optimal stationary restricted additive coefficient cannot exceed this quantity for any actual excited eigenvalue r. The exact conditional expectation need not be linear. Formula agrees with Dirichlet covariance identity of Stage77. The upper implies the Stage77 physical deficit criterion for the stationary inequality directly; no cyclic input is required when the stationary inequality itself is proved. For fixed m and r approaching 1 it tends to zero (the Stage77 bound gives order m^2(1-r)^2). Thus a constant positive stationary coefficient on blocks of fixed physical length would constrain actual slow physical modes; the mere existence of finite-volume block coercivity does not establish such a bound.

## 5. Actual finite Wilson specialization and scale limitation

On the finite periodic spatial lattice of V vertices the exact tree-reduced kernel of Stage28 gives a common row minorization P>=exp(-2 beta D) nu, D=2V+1. As in Stage71, comparing both normalized rows and their invariant marginal to the same nu yields exp(-4 beta D)<=p<=exp(4 beta D) relative to mu. The minorization implies an excited-ratio upper 1-exp(-2 beta D) by oscillation contraction on continuous eigenfunctions of the compact positive transfer. Iterating oscillation contraction on p(.,y), whose mu mean is one, gives |p^n-1|<=exp(4 beta D)(1-exp(-2 beta D))^(n-1). This works at each fixed finite beta and spatial volume. With k=ceil(2 beta D/log2_lower), use d=2^-k,l=2^-2k,u=2^2k. These choices meet all hypotheses in sections 1–3. The lower l^2 d/(2-d) is positive even when m=1. The long-block plan yields a stronger lower for sufficiently large m. At beta=0 the exact transfer on centered physical functions is zero and the minorization lower is one. Very large powers kept symbolic.

This is unconditional finite-spatial-volume stationary additive slab coercivity, not uniform in spatial volume. Constants deteriorate exponentially in beta V. Using its own d in the sufficient block length is NOT an independent proof of a uniform physical gap; Stage28 already proves positive finite-volume transfer gap, and this result transfers it to the stationary slab setting rather than improving it. Need endpoint prediction control for physical low-energy observables without global density/gap inputs, or a different method. No claim for all finite cyclic N,M (Stage77's original stronger finite-cyclic hypothesis), actual UV trajectory, continuum construction or general compact simple groups. Finite rational tests evaluate scalar covariance identities, exact binary stationary path enumeration and symbolic bounds, not actual Wilson correlation measurements or formal proof. Independent review open.
Internal references: PROOF-27.md–PROOF-28.md, PROOF-35.md, PROOF-71.md, PROOF-77.md.
