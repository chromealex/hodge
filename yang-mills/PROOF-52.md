# Stage 52 — nonlinear action transport and curvature-controlled tangent locality

Scope: actual spatial Wilson gradient flow of Stage 51 on finite periodic spatial SU(2) lattices with extents >=2, round product metric, S=sum_p (1-s_p), s_p=scalar part of U_p. The energy transport result is nonlinear and unconditional in the field. The tangent locality result is conditional on a bound on the integrated maximum curvature along the trajectory. Neither supplies quantum weak-coupling flow regularity, actual positive-time moments, a physical mass gap or continuum construction. Paper derivations require independent review.

## 1. Weighted local action dissipation at arbitrary fields

Write e_p=1-s_p>=0 and g_ep=grad_e e_p (zero for nonincident e). For each incident e, e_p is one minus a linear functional of its unit quaternion with unit coefficient. Therefore
    |g_ep|^2=1-s_p^2<=2 e_p.
Every spatial link meets four faces, and each face meets four distinct links. The actual flow has U'_e=-G_e where G_e=sum_p g_ep.

Let w_p>0 be fixed face weights. Put w_e=min_(p incident e) w_p, and assume max_(p incident e) w_p <= (1+h)w_e for every link, h>=0. Define E_w=sum_p w_p e_p and D_w=sum_e w_e |G_e|^2. The exact derivative is
    E_w'=-sum_e <G_e, sum_p w_p g_ep>
        =-D_w-sum_e <G_e, B_e>, B_e=sum_p(w_p-w_e)g_ep.
Young's inequality gives
    E_w' <= -D_w/2 + (1/2) sum_e |B_e|^2/w_e.
By four incident faces, |B_e|^2 <=4 h^2 w_e^2 sum_(p incident e)|g_ep|^2. Sum, use w_e<=w_p and |g_ep|^2<=2 e_p; each face contributes four times. Hence
    E_w' + D_w/2 <= 16 h^2 E_w.
No linearization, gauge choice, small-field hypothesis or volume multiplier. In particular with c=16h^2,
    exp(-cs) E_w(s) + (1/2) integral_0^s exp(-cu) D_w(u) du <= E_w(0).
This holds for all s>=0 since the exact ODE is complete. For h=0 constant weights the original exact identity E_w'=-D_w is sharper. All action quantities are gauge invariant. It is not a maximum principle for a single face, and it bounds transport and dissipation rather than local high-frequency smoothing.

## 2. Unconditional nonlinear diffusive energy transport

Use the graph of elementary spatial faces adjacent if they share a link. For a nonempty face set A, d(p,A) is its graph distance. For theta in [0,1], weights w_p=exp(theta d(p,A)) have ratio across each link <=exp(theta), since all incident faces are adjacent. Since exp(theta)-1<=2theta (convexity of exp on [0,1] and e<3), section 1 gives
    E_w(s)<=exp(64 theta^2 s) E_w(0).
If e_p(0)=0 outside A then E_w(0)=S(0); for faces at distance >=R>=1, w_p>=exp(theta R). Consequently
    S_far(s)<=S(0) exp(-theta R+64 theta^2 s).
Choose theta=min(1,R/(128s)) for s>0; the negative exponent is at least min(R^2/(256s),R/2). At s=0 the far energy is zero. This proves an actual all-field nonlinear diffusive transport bound with no curvature assumption. A finite initial action is needed to get a useful absolute tail. An arbitrary extended field need not have bounded total action in physical units.

More generally for a target A choose w_p=exp(-theta d(p,A)); w_p=1 on A and the same ratio bound holds. If the total initial energies in d<R and d>=R are S_near,S_far, then
    S_A(s)<=exp(64 theta^2 s) [S_near+exp(-theta R)S_far].
Can cap by the total initial action (global descent). This estimates the contribution of remote initial energy to an upper bound; it does not compare the values of two different solutions with the same local initial fields.

At lattice flow time s=tau/a^2, distance R>=r/a, the far exponent is at least min(r^2/(256 tau),r/(2a)), with a positive fixed diffusive limit. Here r measures the shared-link graph radius in units a (comparable to coordinate distances up to lattice geometric constants). Any common rescaling of the energy leaves the relative bound unchanged. This does not show actual decay of a nonlocalized initial energy density, uniform control of a renormalized local action, or existence of a physical flowed observable. The Stage 19 equilibrium large-field cluster estimate is for raw periodic Wilson fields and does not provide the support or finite initial energy assumption here.

## 3. Exact nonlinear plaquette Hessian identity

Let v_e be a real imaginary quaternion tangent in the right trivialization U_e exp(t v_e). For one face write its ordered four directed factors as F_j. Each varies as F_j exp(t w_j), where w_j=v_e for a forward factor and w_j=-Ad_(U_e)v_e for an inverse factor. Set W=product F_j, and x_j=Ad_((F_(j+1)...F_4)^-1) w_j. These are unitary transports, with |x_j|=|v_e|. By moving all exponential factors to the right,
    W(t)=W product_(j=1)^4 exp(t x_j).
Thus with B=sum_j x_j the exact first and second derivatives are W B and W(-|B|^2+sum_(j<k)[x_j,x_k]). This is a product geodesic in the ambient configuration space, so
    Hess(e_p)(v,v)=s_p |B|^2 - scalar(W sum_(j<k)[x_j,x_k]).
In SU(2) imaginary quaternions [x,y]=2x cross y. Put delta_p=|W-1|, so s_p=1-delta_p^2/2 and |Im W|<=delta_p. The absolute commutator term is <=2|Im W| sum_(j<k)|x_j||x_k| <=3 delta_p sum_(e in p)|v_e|^2. Also |B|^2<=4 sum_(e in p)|v_e|^2. It follows that
    Hess(e_p)(v,v) >= |B|^2 - (3 delta_p+2 delta_p^2) sum_(e in p)|v_e|^2.
If delta=max_p delta_p<=2, summing over four faces per link gives
    Hess S >= -28 delta I.
Indeed 3delta+2delta^2<=7delta. Another lower is obtained by keeping only the nonnegative part of s_p |B|^2:
    Hess S >= -[12delta+16 (delta^2/2-1)_+] I.
For delta small this improves the coefficient; the time-integrated proof below uses the simpler linear 28delta. At exactly flat fields the nonnegative transported curl square is exact. This curvature-dependent lower differs from Stage 51's global absolute Hessian upper 16. It is valid without a coordinate chart or bounds on individual link orientations. For large delta one can of course also use the Stage 51 lower -16I; the implemented curvatureBudget reports just the two curvature-dependent formulas. The exact quaternion jet diagnostic independently computes the second derivative by the product rule and compares the transported formula and the squared commutator bound.

## 4. Weighted tangent evolution and the conditional physical estimate

Along one fixed actual solution write delta(u)=max_p |U_p(u)-1|. For a variation xi(u)=D Phi_u xi(0) of the exact flow, its covariant derivative is -Hess S xi. Use a fixed weight w_e=exp(phi_e), where |phi_e-phi_f|<=theta on the common-plaquette graph of LINKS, 0<=theta<=1. Let z_e=w_e xi_e. The exact derivative of half the weighted squared norm is -<w^2 xi,Hess S xi>. Symmetry of the Hessian blocks gives
    <w^2 xi,H xi>=<z,H z>+
      sum_(e!=f) [cosh(phi_e-phi_f)-1] <z_e,H_ef z_f>.
The latter identity averages the two directed terms (same real bilinear inner product). Stage 51 bounds each off-diagonal block by the number n_ef of common spatial plaquettes, with row sum 12. Using 2ab<=a^2+b^2 and cosh(theta)-1<=theta^2 gives a correction magnitude <=12 theta^2 ||z||^2. With section 3,
    d/du ||z||^2 <= 2(28 delta(u)+12 theta^2)||z||^2.
Gronwall proves ||z(s)||<=exp(28 integral_0^s delta+12 theta^2 s)||z(0)||. The square root is essential: this is a tangent norm, not its square.

For input link set Y and output X at graph distance >=R>=1, choose phi_e=theta min(d(e,Y),R). The weight is one on Y and at least exp(theta R) on X. Therefore the restricted tangent operator satisfies
    ||1_X D Phi_s 1_Y||_(2->2) <= exp(28 J - min(R^2/(48s),R/2)),
where J is any upper bound on integral_0^s delta(u) du. Optimize theta=min(1,R/(24s)); the linear branch uses R>=24s. At s=0 the cross block is exactly zero. No volume-dependent prefactor, but this is an l2 operator bound for tangent perturbations, not a per-link pointwise sup error for arbitrary extensive changes. To compare two finite initial configurations by integration along an interpolating path would require a bound on J for EVERY interpolating trajectory, and multiply by the norm of the initial variation; no such uniform interpolation bound is supplied.

At s=tau/a^2, a sufficient curvature assumption delta(u)<=K a^2 along the entire trajectory gives J<=K tau. For R>=r/a the log norm upper is
    28 K tau - min(r^2/(48 tau),r/(2a)).
This remains a finite diffusive bound as a tends to zero, at fixed physical tau and r. K is an assumed scale-dependent curvature control, not a constant derived from the Wilson ensemble. Alternatively any uniform upper on J suffices. Existing raw weak-field cluster estimates do not establish this: even small plaquette chords at initial time need not remain small throughout a flow interval of order a^-2, and a bound shrinking just as a power of beta does not imply the above a^2 bound. Thus the required nonperturbative regularity remains open. This bound does not certify weak-coupling mixing or spectral overlap.

## 5. Exact instability obstruction to unconditional tangent stability

On an all-even spatial torus define central links sigma_(x,mu)=(-1)^(sum_(nu<mu) x_nu). Every elementary face has holonomy -1, including wrapping faces by evenness. This is stationary under the actual gradient flow because every individual plaquette gradient vanishes. Under the isometry U->sigma U, S(sigma U)=2P_count-S(U). Hence the Hessian at this central configuration is minus the flat Hessian d*d of Stage 51 (transport by the isometry). The tangent evolution is exp(+s d*d), the sign opposite to flat-field diffusion. At k=(pi,pi,pi) the transverse polarization (1,-1,0) has d*d eigenvalue 12, verified by the exact integer curl-adjoint calculation on the periodic alternating field. Its curvature variation is nonzero (it is not a gauge tangent). Thus an actual tangent mode grows as exp(12s). This explicitly rules out a globally uniformly stable tangent evolution over all configurations; no claim that this background is typical at large beta. The example is consistent with the energy transport theorem: its action is already everywhere maximal, not localized.

## 6. Implementation and remaining obligations

flow-curvature.mjs computes exact rational energy transport and conditional sensitivity budgets, physical scale arithmetic, and actual local quaternion Hessian and weighted energy diagnostics. The latter check identities at rational unit-quaternion fields, not time-integrated quantum correlations. centerAudit checks the exact stationary background and transverse linearized eigenvalue. Exponential bounds are conservative via e^-x<=min(1/(1+x),2^-floor(x)) and e^x<=2^ceil(2x), with capped materialization preserving outward direction. Tests are arithmetic and combinatorial verification; no interval-certified nonlinear integration or independent analytic proof review.

The useful all-field result concerns local transport of action defects; the conditional tangent result pinpoints an integrated-curvature quantity controlling diffusive stability. We still need actual probabilistic estimates of that quantity, or a more effective gauge-covariant weak-field regularity method, plus renormalized positive-time moment bounds from Stage 51 and quantitative spectral completeness. No construction of the weak-coupling scale, mass gap, continuum theory or result for all compact simple groups. No novelty or Millennium solution claim.

Internal references: PROOF-19.md, PROOF-21.md, PROOF-50.md and PROOF-51.md.