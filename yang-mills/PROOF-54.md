# Stage 54 — gauge-damped tangent regularity, local Kato budgets and a mesoscopic dyadic schedule

Scope: actual spatial SU(2) Wilson gradient flow S=sum_p e_p, e_p=1-s_p, of Stages 51–53. Round link metric. Results are (i) gauge-invariant derivative control via a damped tangent equation, (ii) a sufficient curvature-potential form inequality using a scalar resolvent, (iii) a dyadic mesoscopic high-probability schedule in the actual stationary Wilson measure, and (iv) a deterministic small-curvature stationary obstruction. No nonperturbative regularity at fixed positive physical flow time, weak-coupling mass gap, continuum construction or novelty claim. Analytic arguments require independent review.

## 1. Gauge damping does not change physical derivatives

At U use LEFT tangent coordinates U_e(t)=exp(t v_e)U_e, imaginary quaternions v_e at the source. For site color fields f put T_mu f(x)=Ad_(U_mu(x)) f(x+mu), D_mu=T_mu-I. T_mu is unitary in counting l2; D is the site-to-link map with these three components. Its negative is the tangent of the vertex gauge action, so the range of DD* is vertical (along the gauge orbit). Let H_S be the Riemannian Hessian of S. Along the actual nonlinear flow solve the auxiliary linear equation with covariant time derivative
    nabla_s xi=-(H_S+DD*) xi.
This is not a modification of the underlying nonlinear flow. Write U(s)=Phi_s(U0). The ordinary tangent propagator D Phi_(s-u) maps vertical vectors at U(u) to vertical vectors at U(s), by differentiating gauge equivariance. Variation of constants for the damped equation therefore shows that its solution minus D Phi_s xi0 is vertical: each forcing term -DD*xi(u) is vertical, and its propagated integral remains in the finite-dimensional vertical subspace at U(s). This argument uses no choice of a smooth gauge section or inverse of D, even at reducible configurations. If O is differentiable and gauge invariant, dO annihilates all vertical vectors, so dO(Phi_s U0) times the damped propagator equals d(O composed with Phi_s)(U0). Only physical observable derivatives are claimed equal; the full raw tangent propagators need not agree.

## 2. A covariant Hodge lower bound

For a face p=(x,mu,nu) with mu<nu, write its holonomy W=A B C^-1 D^-1, with A=U_mu(x), B=U_nu(x+mu), C=U_mu(x+nu), D=U_nu(x). In left coordinates the infinitesimal curvature W' W^-1 is
    b=v_mu(x)+T_mu v_nu(x)-Ad_W(T_nu v_mu(x)+v_nu(x)).
Compare c=D_mu v_nu-D_nu v_mu. Then b-c=(I-Ad_W)(T_nu v_mu+v_nu), whose norm is <=2 delta_p (|v_mu(x+nu)|+|v_nu(x)|), delta_p=|W-1|, using unit multiplication telescoping. Both b and c have norm <=sum of the four tangent norms. Thus | |b|^2-|c|^2 | <=12 delta_p sum_(e in p)|v_e|^2 by Cauchy-Schwarz (4 sqrt(8)<12). Stage 52's Hessian identity yields Hess e_p>=|b|^2-7 delta_p sum |v_e|^2, since left and right curvature variations have equal norm. Hence
    Hess S(v,v)>=sum_(mu<nu)||D_mu v_nu-D_nu v_mu||^2-19 sum_p delta_p sum_(e in p)|v_e|^2.
D_mu* uses the backward adjoint transport. Expand the curl square plus divergence square:
    sum_(mu<nu)||D_mu v_nu-D_nu v_mu||^2+||sum_mu D_mu* v_mu||^2
      = sum_(mu,nu)||D_mu v_nu||^2
        +2 sum_(mu<nu) <v_mu,[D_mu,D_nu*] v_nu>.
The commutator is [T_mu,T_nu^-1]. Its value at x transports v_nu(x+mu-nu) along two paths differing by the holonomy of the face at y=x-nu. Their adjoint actions differ in operator norm by <=2 delta_(y,mu,nu), again by unit multiplication. Thus its absolute bilinear contribution (including the factor two) is <=2 delta_p (|v_mu(x)|^2+|v_nu(x+mu-nu)|^2), on the two indicated edges of that face. Sum these terms and use a harmless larger constant 25 to obtain
    <v,(H_S+DD*)v> >= sum_(mu,nu)||D_mu v_nu||^2 - sum_e V_e |v_e|^2,
    V_e=25 sum_(p incident e) delta_p.
This is an actual all-field local form bound. In particular at flat curvature the nonnegative covariant difference energy survives; no inverse Faddeev-Popov bound or weak-link coordinate chart is needed. The hodgeAudit diagnostic uses exact rational quaternions and the Stage 52 product-jet formula, checks the left curvature identity, Hodge expansion, commutator lower and final inequality. It does not evaluate quantum expectation values.

## 3. Scalar Kato criterion and weighted tangent locality

For each link orientation nu view V_nu(x) as a scalar potential on the base vertices. Let L=sum_mu (2I-shift_mu-shift_-mu) be the positive scalar lattice Laplacian. For any mu0>0 the kernel G=(L+mu0)^-1 is nonnegative, by the heat integral G=int_0^infty exp(-mu0 t) exp(-tL) dt. Suppose
    eta=max_nu ||G V_nu||_infty <=1.
For nonnegative V, the symmetric nonnegative matrix sqrt(V) G sqrt(V), restricted to positive V, has weighted row bound eta with weights sqrt(V): its action on that weight vector is <=eta times the vector. The weighted Schur test follows directly by applying 2ab<=a^2+b^2 with these weights to each symmetric matrix entry. Thus its l2 norm <=eta. Equivalently V<=eta(L+mu0) as quadratic forms (factor (L+mu0)^-1/2 and use equality of the two product norms). This argument includes zero potentials by restriction. For each orientation use the diamagnetic inequality ||D_mu v_nu||^2>=sum_x (|v_nu(x+mu)|-|v_nu(x)|)^2, from isometric transport and reverse triangle inequality. Consequently
    H_S+DD* >= -eta mu0 I
when eta<=1. More precisely the remaining positive covariant difference form has coefficient >=1-eta. The resolventAudit verifies the scalar form bound for a constant plus alternating potential, with exact resolvent and rational trial; it is not the actual random potential calculation.

The off-diagonal row sum of Hess S in link norm is <=12 by Stage 51. The off-diagonal row of DD* is <=10, since a link has two endpoints and each has six incident links, and the five other incidences at either endpoint give operators of norm one. Count multiplicity even for short periods. Use graph edges for links sharing a plaquette OR a vertex. For a positive scalar multiplier w_e=exp(phi_e), with phi variation <=theta<=1 across this graph, the symmetric cosh identity of Stage 52 applies to the damped tangent equation. It changes the quadratic form by at most 22 theta^2 ||w xi||^2. Hence
    ||w xi(s)|| <= exp[int_0^s eta(u)mu0(u) du +22 theta^2 s] ||w xi(0)||
for actual pointwise form budgets, including piecewise constant mu0 and eta. If input Y and output X have graph distance >=R, choose phi=theta min(d(e,Y),R); optimize theta=min(1,R/(44s)). The cross block bound is
    exp[C - min(R^2/(88s),R/2)], C=int eta mu0.
For gauge-invariant O with derivative supported on X this bounds its response to a variation on Y, multiplied by ||dO||. It is not a bound for finite differences without controlling every intervening trajectory. This improves the use of a global curvature maximum to a sufficient resolvent form condition. Establishing that condition at physical scales is a separate probabilistic problem.

## 4. A local weighted action sufficient condition

Let ell>=1 be integer, all torus extents >=ell, mu0=ell^-2, theta0=1/(4ell). Let d(x,y) be periodic sup coordinate distance. The scalar heat kernel p_t has p_t(x)<=p_t(0), and by one-dimensional Fourier sums
    p_t(0)<= (ell^-1+t^-1/2)^3 <=4(ell^-3+t^-3/2).
Indeed on a ring of length n>=ell, 4 sin^2(pi j/n)>=16 min(j,n-j)^2/n^2, and summation using the decreasing Gaussian integral gives p_t^1D(0)<=1/n+1/sqrt(t). The periodic kernel is the projection of the rate-one symmetric jump walk in each coordinate on Z^3. Since periodic distance is at most lifted distance, and exp(2theta0 max |X_i|)<=sum_(i,sign) exp(sign 2theta0 X_i), the walk mgf and cosh z-1<=z^2 for |z|<=1 give
    sum_x e^(2theta0 d(0,x)) p_t(x) <=6 exp(8theta0^2 t).
Thus ||e^(theta0 d) p_t||_2 <=sqrt(6 p_t(0)) exp(4theta0^2 t). Integrate in t with exp(-mu0 t); mu0-4theta0^2=3/(4ell^2). Using sqrt p_t(0)<=2(ell^-3/2+t^-3/4), split the latter integral at ell^2: the small part <=4 sqrt(ell), the remaining part <=(4/3)sqrt(ell), and the constant term integrates to <=(4/3)sqrt(ell). Therefore
    ||e^(theta0 d) G(0,.)||_2 <=40 sqrt(ell).
All constants independent of volume. These are bounds, not asserted sharp.

For each orientation V_e^2<=25^2*4 sum_inc delta_p^2=5000 sum_inc e_p. Each plaquette meets at most two edges of a given orientation. A constituent link base differs from the plaquette base by at most one in the periodic distance, so shifting the weight exp(-2theta0 d) costs at most exp(2theta0)<=2. For E_ell(x,s)=sum_p exp[-d(x,base(p))/(2ell)] e_p(Phi_s U), Cauchy-Schwarz yields
    (G V_nu)(x) <=40 sqrt(ell) sqrt(20000 E_ell(x,s))
                 <=6000 sqrt(ell E_ell(x,s)).
This estimates the curvature potential via local weighted action, without a global curvature maximum. It does require control at every base when used for the global form theorem.

Neighbor face bases differ by at most one; the weights in E_ell have adjacent ratio <=exp(1/(2ell)). Stage 52 gives
    E_ell(x,s)<=exp(16s/ell^2) E_ell(x,0).
For a dyadic sequence ell_j=2^j ell_0, take consecutive durations h_j=ell_j^2/16. The cumulative time through window j is <=ell_j^2/12. Thus E_ell_j throughout its window is at most 4 E_ell_j(x,0) (exp(4/3)<4, e.g. log2>2/3). No reinitialization of the distribution at each window is used. It suffices that at the ORIGINAL initial time, for each scale and every base,
    E_ell_j(x,0) <= eta_j^2/(144000000 ell_j),  0<=eta_j<=1.
Then window j has Kato budget <=eta_j with mu0_j=ell_j^-2 and contributes <=eta_j/16 to C. A schedule with summable eta_j controls the total prefactor. At a fixed physical scale the required energy bounds are not provided by deterministic action monotonicity or the initial weak-field estimates. Merely having a constant eta over a diverging number of scales also does not give a bounded total C.

## 5. Actual mesoscopic probability schedule

Use Stage 53's stationary-slice weighted Chernoff result for each deterministic weight with 0<=w<=1 and sum W:
    Pr(sum w e >=x)<=exp[-(alpha x-(12B+1)W)_+], alpha=7beta/64,
where B is its explicit entropy bound. Here w=exp[-d(x,base(p))/(2ell)], and the elementary cube shell count from Stage 53 gives
    W<=3[1+24(1+h)(2+h)/h^3+2/h]<=2200 ell^3, h=1/(2ell).
Take N dyadic, ell_j=1,2,...,N in powers of two, beta=N^5, eta_j=ell_j/(2N). Then sum eta_j<1, and the initial required energy is ell_j/(576000000 N^2). The Chernoff raw rate for each base and scale is at least
    ell_j [7 N^3/(64*576000000)-2200(12B+1)N^2].
With extents >=N and B=O(log N) (indeed bounded for polynomial extents tending to infinity), this minimum grows at least as a positive constant times N^3 for sufficiently large N. A union over all V spatial sites and 1+log2 N scales proves simultaneous success with probability tending to one on polynomial-size spatial tori, or whenever the explicit union budget is positive and diverges. On this actual event the auxiliary tangent equation through the ENTIRE dyadic sequence has C<1/16, and the cross-block bound of section 3 applies to physical derivatives. Total flow time is between N^2/16 and N^2/12, hence order beta^(2/5), improving the beta^(1/6) window of Stage 53 in this setting with a different criterion. Constants are conservative and small examples may certify nothing. The estimate concerns derivative locality, not pointwise decay of all plaquette defects.

This is a genuine multiscale mesoscopic statement for the actual stationary Wilson initial law (time extent sent to infinity first at fixed spatial volume as in Stage 53). It is not a fixed physical time theorem. On the conditional H_UV fixed physical box log V is of order beta=N^5, while the available union rate from even the smallest scale is only polynomial of lower degree; this calculation does not establish a simultaneous all-base condition there. The code reports the volume union charge explicitly. Nor is the schedule's lattice time of order a^-2 along that conditional scale: a^2 N^2 tends to zero. A local form estimate allowing bad regions without a global union, and actual late-flow scale energy control, remain needed.

## 6. Exact stationary weak-curvature obstruction

On an n^3 torus, n>=4, fix imaginary unit i, set U_0(x)=exp[-i (2pi/n) x_1], U_1=U_2=1. All 01 plaquettes have holonomy exp(i 2pi/n), including the wrap since exp(i 2pi)=1; the other orientations are identity. Every plaquette lies in the same commuting U(1) subgroup. At each link perpendicular color derivatives of the scalar traces vanish; the two opposed incident 01 faces have equal sine with opposite signed incidence and cancel, and identity faces have zero force. Thus this is an EXACT stationary nonlinear flow, not a slow numerical relaxation. The phase audit checks periodic holonomies and signed force cancellation with integer arithmetic. Its maximum chord satisfies 4/n<=delta=2 sin(pi/n)<=7/n. At a=1/n and s=n^2 the integrated maximum is >=4n, diverging even though the initial maximum tends to zero and the total force vanishes. For the potential in section 2 the affected orientations have constant V=50delta; at mu0=n^-2 the scalar resolvent of a constant is V/mu0>=200n. Thus this sufficient criterion fails on those fields. This is an obstruction to an unconditional smoothing theorem derived from small initial plaquette curvature or small gradient alone. It does not prove that the actual quantum ensemble concentrates near these flux configurations, nor that physical derivatives actually grow there.

## 7. Implementation and limits

multiscale-flow.mjs implements the Kato/window arithmetic, actual dyadic probability schedule, exact covariant Hodge identity tests using Stage 52's quaternion jets, a rational scalar resolvent test and exact periodic flux geometry. The proof uses the Stage 53 stationary measure and Stage 52 energy inequalities; no independent mathematical review or formal verification. The certificates explicitly distinguish supplied actual energy hypotheses from the derived probability budget. No actual fixed-positive-physical-time regularity, continuum flowed moment lower, spectral completeness, weak-coupling mass gap, physical scale or four-dimensional continuum Yang-Mills theorem. Further work needs a collective bound surviving the UV spatial volume and late-time curvature regularization, or an alternative spectral method. Internal references: PROOF-17.md, PROOF-51.md, PROOF-52.md, PROOF-53.md.
