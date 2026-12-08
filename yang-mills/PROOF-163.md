# Stage 163 — local dissipation at diffusive time and stationary coherent flux

Scope: actual spatial SU(2) Wilson gradient flow of Stage162 on periodic three-dimensional slices, extents at least max(2b,5) and b>=2 where a coarse observation is considered. Prove a localized all-field energy/force inequality on the diffusive time scale, apply it and a stronger translation-invariant identity to the actual Wilson slice distribution, and exhibit a nonflat stationary exact flux configuration with a zero averaged holonomy for every flow time. No claim that small force controls curvature, that the flow is diffusive in its sensitivity to initial data, or that a physical mass gap follows. Independent analytic review required.

## 1. Gauge-invariant localized dissipation

Use Stage162's normalization, W=sum_(spatial p) s_p, s_p=Re U_p, S=sum_p d_p with d_p=1-s_p. The flow Phi_t is grad W=-grad S in the product round metric (no beta factor in time). Let g_(p,e)=grad_e s_p when e belongs to p, and zero otherwise. For an incident edge the plaquette is linear in its unit quaternion with a unit coefficient (possibly composed with inversion), hence
    |g_(p,e)|² = 1-s_p² <= 2 d_p.
Write g_e=sum_(p contains e) g_(p,e). Each spatial raw edge belongs to four spatial plaquettes, so |g_e|<=4. All these norms and d_p are gauge invariant; no gauge section or small-field hypothesis is used.

Fix a spatial vertex x0, integer R>=1, and set w(x)=exp(-dist_1(x,x0)/R), where dist_1 is periodic graph distance on vertices. Assign a positive edge e the weight w_e of its base vertex, and a positive oriented elementary plaquette p the weight w_p of its base. An edge on that face has base at most one nearest-neighbor step from the face base, including at the seam. Thus |log(w_p/w_e)|<=1/R. For |z|<=1, 2(cosh z-1)<=2 z² by the positive series and cosh(1)-1<1 (e.g. exp(1)<3 and exp(-1)<1). Therefore
    (w_p-w_e)²/w_e <= (2/R²) w_p.

Define S_w=sum_p w_p d_p and D_w=sum_e w_e |g_e|². Differentiate along the actual flow:
    d S_w/dt = -D_w - sum_e <sum_(p contains e)(w_p-w_e)g_(p,e),g_e>.
Apply Young's inequality in each weighted round tangent space:
    d S_w/dt + (1/2) D_w
       <= (1/2) sum_e w_e^-1 |sum_p (w_p-w_e)g_(p,e)|²
       <= (1/2)*4*2*2/R² sum_e sum_(p contains e) w_p d_p
       = 32 S_w/R².
The last equality uses four distinct edges per spatial plaquette. Thus
    S_w(Phi_t U) <= exp(32t/R²) S_w(U),
    integral_0^T D_w(Phi_t U) dt <= 2 exp(32T/R²) S_w(U).   (1)
For the second inequality multiply by exp(-32t/R²), integrate, discard the nonnegative terminal energy, and use the minimum of the integrating factor on [0,T]. This estimate is genuinely local in the weighted sense: the weight is centered at x0 with scale R, not a uniform sum over the entire volume. It holds at arbitrary time T>=0 and arbitrary initial field, without a volume multiplier.

Let Z_w=3 sum_x w(x); there are three positive spatial plaquettes and three positive spatial links per base. Put s_w=S_w/Z_w and d_w=D_w/Z_w. Then 0<=s_w<=2, 0<=d_w<=16. In particular at T=c R² for fixed c>0,
    (1/T) integral_0^T d_w(Phi_t U) dt
       <= min(16, 2 exp(32c) s_w(U)/T)
       <= min(16, 4 exp(32c)/(c R²)).                    (2)
This all-field estimate at diffusive time has no factor depending on the surrounding volume. For example take T=R²/32, giving multiplier exp(1)<3 and the upper 384/R². The statement concerns the TIME AVERAGE of the squared action gradient. It does not assert a pointwise upper at the terminal time, nor decay of the normalized curvature action itself. It is also not a derivative estimate for Phi_t or Phi_-t.

## 2. Actual Wilson probabilities and spectral-band weights

At fixed finite spatial volume, let mu be the actual stationary spatial-slice probability from Stages27,35. It is spatially translation invariant: the transfer and its unique positive vacuum commute with translations. The flow is translation equivariant because W and the metric are. Consequently the expectations of the local three-direction sums of defects and of squared force per base are independent of base, even at positive flow time. At each t their weighted normalized spatial averages have the same mu-expectations as their globally normalized averages. The EXACT global dissipation identity
    S(Phi_T U)+ integral_0^T sum_e |g_e(Phi_t U)|² dt = S(U)
therefore implies
    E_mu[(1/T) integral_0^T d_w(Phi_t U) dt]
       <= E_mu s_w(U)/T <= d_*/T,                       (3)
where d_* is any upper bound on the actual mean spatial plaquette defect (a bound for each orientation suffices). No local exponential factor is needed here, since the averaging is in the actual translation-invariant law, not for individual configurations. One can choose d_*=2 without any weak-coupling input, or inherit Stage18's unconditional rectangular defect bound (cap at two) in the stationary long-time limit at fixed spatial torus and beta. Explicitly for beta>=8 a sufficient such bound is
    d_* <= min(2, (48/(7 beta))[
           1+6 log 2+(1/4) sum_(i=1)^3 L_i^-1 log(beta/8)]).
Here Stage18 bounds each orientation by six times its total mean-defect upper and one takes temporal circumference to infinity at fixed spatial geometry; the chosen displayed right side is a permissible upper d_*, not an independent computation of the true expectation. Thus when min spatial extent grows at least on the scale of log beta, (3) is O(1/(beta R²)) at T=c R². This is an actual weak-coupling average-force statement on that regime, with the time limit taken first. It does not assert an independent physical cutoff law.

For independent uniform t in [0,T], Markov's inequality yields
    Pr_(mu x Uniform[0,T])(d_w(Phi_t U)>=eta)
         <= min(1,d_*/(T eta)), eta>0.                  (4)
For every normalized physical L²(mu) vector f, even without any spectral-band restriction, the deterministic (2) also gives
    integral |f(U)|² [(1/T) integral_0^T d_w(Phi_t U)dt] dmu(U)
         <= min(16,4 exp(32c)/(c R²)).
It applies in particular to all bounded physical energy bands, and controls their corresponding random-time probabilities by division by eta and a cap at one. The sharper factor d_* in (3) is not proved for arbitrary |f|² reweightings; translation invariance of the vacuum cannot be assumed for them. All these estimates concern an average squared FORCE in lattice normalization, not the physical continuum units of the curvature derivative. In particular they do not prove that the rescaled continuum force or curvature is tight, or that the Stage154 posterior reconstruction inequality holds.

## 3. Exact stationary coherent flux on a periodic torus

A small force alone is insufficient even for determining whether the Stage159 full mean has a nonzero norm. Construct the following actual classical SU(2) field. Let all spatial lengths Lx,Ly,Lz be multiples of b, at least max(2b,5); use a unit imaginary quaternion J, theta=2 pi/b² and integer representatives 0<=x<Lx, 0<=y<Ly. Set
    U_x(x,y,z)=exp(theta y J),
    U_y(x,y,z)=I for y<Ly-1,
    U_y(x,Ly-1,z)=exp(-theta Ly x J),
    U_z=I.
Make the field time independent and all temporal links I. The seam definition is consistent also around the x cycle because theta Lx Ly is an integer multiple of 2 pi. Every positively oriented xy plaquette is exactly exp(-theta J): away from the seam the difference of the x phases gives -theta; at the y seam the y-link ratio contributes -theta Ly and the x phase contributes theta(Ly-1); at the simultaneous x seam the possible extra theta Lx Ly is invisible. All other plaquettes are I.

This is a nonflat field with constant quantized Abelian flux embedded in SU(2). It is stationary under the FULL spatial SU(2) gradient flow, not only under a flow restricted to the commuting subgroup. Indeed differentiate the scalar trace with respect to a left tangent at a raw edge. In every incident nonidentity plaquette all group factors commute with J, so the derivative is a signed multiple of sin(theta) times the J-component of that tangent: cyclically moving its insertion into the trace proves this even for a tangent not commuting with J, since conjugation by these factors fixes J. At each x or y edge the two incident xy plaquettes have equal oriented holonomy and opposite traversal signs, so these two derivatives cancel. The other incident plaquettes are identity and their derivatives vanish. At every z edge all incident plaquettes are identity. Thus g_e=0 for all e, and uniqueness of the ODE gives Phi_t(U)=U for every t, positive or negative. Its maximum plaquette defect is
    1-cos(theta) <= theta²/2 = 2 pi²/b⁴ <20/b⁴.         (5)
No statement of stability or typicality is asserted; being stationary is enough for the obstruction.

Use Stage156/159's first-direction connector order x,y,z and the coarse x link from the fine origin to (b,0,0). For each offset u in {0,...,b-1}³ its first and translated second connectors have x legs at y=0, where U_x=I, and their y,z legs are identity (no y seam encountered). The central length-b x segment at y=u_y has product exp(theta b u_y J). Thus the full mean is EXACTLY
    M_x = (1/b) sum_(y=0)^(b-1) exp(2 pi y J/b)=0.      (6)
The periodic flux field and its observation are unchanged under Phi_t at ALL t, in particular at t of order b² and at any larger time. Its force is exactly zero in (1)-(4), but its curvature is nonzero and the observed mean is zero, with the maximum defect tending to zero as b grows. In physical rescaling ell=b a_spacing, its plaquette angle divided by a_spacing² equals 2 pi/ell². This is not vanishing rescaled curvature at fixed ell. The example is not a Wilson Gibbs sample of known probability; the exact field itself is a Haar-null configuration at finite volume. No inference about its actual measure weight, persistence for nearby fields over physically scaled times, or the physical excitation spectrum is justified.

The flux witness excludes an all-background inference that small microscopic curvature and small force, after arbitrary smoothing time, guarantee a positive lower on the full-mean norm or decay of every coarse-scale curvature. It is compatible with Stage162's suppression upper and Stage157's small-log chart because it is not in that specified chart. No assertion is made that such fields dominate the actual conditional or stationary Wilson measure.

## 4. Decision and remaining proof obligations

There is now a local, all-field diffusive-time dissipation estimate, a stronger actual vacuum average-force estimate with the Stage18 input, and a concrete obstruction to upgrading these estimates directly to curvature or mean-norm control. They are NOT the collective spectral estimate of Stage154. The missing step is a bound on the full relative posterior or the actual joint renormalized observations at bounded physical time, treating coherent flux and other nearly critical fields with their true statistical weight. All prior continuum gates remain open. It is not productive to replace the unresolved correlation and observability inputs with additional deterministic gradient bounds alone. In particular (1)-(4) provide no dissipative sensitivity or stable inverse-density comparison at t~b², and neither a scale theorem nor an interacting continuum mass gap. Independent analytic review required.

Next investigate a direct probabilistic estimate on the actual coarse-law correlations or a conditional variance/spectral approach that avoids relying on uniform restoration by spatial gradient flow. No new proof of continuum existence, all-group extension or Millennium solution.

## 5. Implementation

continuum-local-flow-dissipation.mjs computes exact rational outward dissipation budgets (exp(32T/R²) bounded by 3^ceil(32T/R²)), actual-law moment bounds given a supplied defect upper, modular periodic flux plaquette and root-multiplicity diagnostics, and symbolic defect scaling. The exponential materialization cap in the calculator returns the trivial all-field force bound if exceeded; it does not restrict the analytic theorem. Modular arithmetic checks the exact commuting flux, not a numerical gradient-flow integration or an independent validation of the full analytic proof. No actual Wilson partition integral or spectrum computed.
