# Stage 210 — diffusive-scale non-Abelian instability of the exact stationary flux

Scope: actual spatial SU(2) Wilson gradient flow on a periodic three-dimensional lattice, with b even >=32 and all spatial periods integer multiples of b, at least 2b. Use the exact stationary coherent flux of Stage163. Construct an explicit noncommuting tangent, supported on a strip of width b and constant in the other two directions, whose Rayleigh quotient for the exact spatial action Hessian is negative of order b^-2. This removes the possibility that this particular stationary witness is a local minimum of the full SU(2) action. It also implies linear instability on the diffusive flow scale. It does NOT control the actual Wilson probability of a neighborhood or its preimage, the full long-flow coarse observation, the physical transfer spectrum or a continuum gap. Independent analytic review required.

## 1. Stationary flux in a shifted periodic gauge

Use the spatial action S=sum_p(1-Re U_p), with NO beta in the flow normalization, and the round product metric of Stages51,162--163. Fix orthogonal unit imaginary quaternions J,K and L=JK, so J,K,L form the oriented imaginary basis. Put theta=2 pi/b². In integer representatives of the periodic coordinates take the Stage163 field
    U_x(x,y,z)=exp(theta y J),
    U_y(x,y,z)=I if y<L_y-1, and exp(-theta L_y x J) if y=L_y-1,
    U_z=I.
All xy faces have holonomy exp(-theta J), other faces I. Periodicity of the flux follows from theta L_x L_y being an integer multiple of 2 pi. The first variation at every link vanishes by the cancellation of opposite incident oriented equal fluxes, as shown in Stage163. This is stationarity under the FULL SU(2) action.

Apply the periodic vertex gauge g_(x,y,z)=exp(theta b x J). It is periodic because L_x is a multiple of b. It changes x links to
    A_y=exp(phi_y J), phi_y=theta(y-b),
and does not change y or z links, since all their nontrivial factors commute with J. The original flux and stationarity are unchanged. The support below lies strictly away from the y seam for L_y>=2b.

## 2. A noncommuting product-geodesic variation

Set R=b/2 and n=y-b. Define a_y=max(0,1-|n|/R). This profile has support in the strip b-R<y<b+R. On every x link at row y use the curve
    U_x(y;t)=cos(t a_y) A_y + sin(t a_y) K.
Since A_y and K are orthogonal unit ambient quaternions, this is a round geodesic starting at A_y with tangent length a_y. On interior y links use
    U_y(y;t)=exp(t a_y L).
Outside the support this leaves y links unchanged; in particular leave the original seam y links unchanged. All z links remain I. The curves are independent of x,z in the interior strip. They give a genuine product geodesic on the full compact configuration manifold, with tangent v and
    ||v||²=2 L_x L_z sum_y a_y².
Both imaginary directions are noncommuting with the original flux. The variation is not confined to the Abelian subgroup. The yz and xz plaquettes remain I because all modified links are independent of z. All seam xy plaquettes are unchanged. We may therefore compute the entire action second variation by summing only affected interior xy faces.

For the face based at y, set a=a_y, d=a_(y+1), B=a_y. Its scalar trace is exactly the ambient inner product of U_x(y;t) with Ad_(exp(t B L)) U_x(y+1;t). Conjugation by exp(t B L) rotates the J,K plane by angle 2t B, sending J toward K. Expanding these trigonometric expressions to second order at zero, or differentiating the four unit-quaternion factors directly, gives the exact face Hessian
    H_y = cos(theta)(a²+d²)-2ad
          +4 B² sin(phi_y) sin(phi_(y+1))
          +4 B [sin(phi_y) d - sin(phi_(y+1)) a].            (1)
The sign of the last term is crucial. This is the second derivative of the DEFECT 1-Re U_p, not the trace. The implementation checks this identity independently using rational quaternion second-order product jets for arbitrary adjacent commuting backgrounds and rational tangent speeds. At the stationary background the Hessian is the same second variation even for a nongeodesic curve, but the specified curves are geodesics.

## 3. Uniform Rayleigh upper of diffusive order

For all rows where a or d is nonzero the adjacent angles lie in [-theta(R+1),theta(R+1)]. With b>=32 and pi<4, theta(R+1)<=4/b+8/b²<1/4. Hence along this angle interval cos(phi)>=15/16, using cos x>=1-x²/2. In particular
    sin(phi_(y+1))-sin(phi_y) >= (15/16) theta.
The triangular profile increases for n<0 and decreases for n>=0, while sin(phi_y) has the sign of n on the affected interval. Thus
    sin(phi_y)(d-a)<=0.
Since B=a>=0, the mixed term in (1) can be written
    4 a sin(phi_y)(d-a) -4 a²[sin(phi_(y+1))-sin(phi_y)]
       <= -(15/4) theta a².                                (2)
Also cos(theta)<=1 and |sin(phi_y)|<=theta |n|, so the first two terms of (1) are <=(d-a)², and the positive rotation term is <=4 theta² a² |n|(|n|+1).

The elementary exact triangular-profile sums are
    S0=sum_y a_y²=(2R²+1)/(3R),
    D0=sum_y (a_(y+1)-a_y)²=2/R,
    M2=sum_y n² a_y²=(R^4-1)/(15R).
The moment follows from 2/R² sum_(n=1)^(R-1) n²(R-n)² and ordinary power sums. It implies M2/S0<=R²/10; additionally sum |n| a_y²<=R S0. Thus D0/S0<=3/R²<=2 theta, using pi>=3. The rotation upper divided by theta S0 is at most
    4 theta (R²/10+R)=pi/5+4 pi/b <=4/5+16/b <=13/10.
Combining with (2) yields
    sum_y H_y/(theta S0) <=2+13/10-15/4=-9/20<=-1/4.
Every modified row gives the same face contribution at each of L_x L_z choices. Consequently
    Hess S(v,v) <= -(theta/4) L_x L_z S0,
    Hess S(v,v)/||v||² <= -theta/8 = -pi/(4 b²).            (3)
This is a nonperturbative negative direction at the exact finite-lattice stationary flux. The bound is uniform in the surrounding periods satisfying the stated geometry. In particular it is not merely an instability of order b^-4 obtained by perturbing a single plaquette. No small-field approximation of the action or its Hessian was substituted for (1).

At a critical point of a gauge-invariant smooth action, the Hessian annihilates each infinitesimal gauge orbit tangent: differentiate the identity dS(GaugeVector)=0 in an arbitrary direction, and the term involving the derivative of GaugeVector vanishes because dS=0. Thus the negative direction cannot be a pure infinitesimal gauge transformation. Orthogonally projecting v off that orbit tangent space leaves its negative quadratic form unchanged and can only decrease its squared norm. There is a genuine negative Hessian eigenvalue on the orthogonal complement of the orbit directions, no larger than the upper in (3). This does not require the quotient to be a smooth manifold at the flux field.

## 4. Consequence for the actual long spatial gradient flow

The exact deterministic flow is dU/dt=-grad S(U). At the stationary flux its linearized evolution on the fixed tangent space is D Phi_t=exp(-t Hess S). Therefore on a unit eigenvector with the negative eigenvalue just established the linearized norm grows by at least
    exp[pi t/(4 b²)].
At t=c b² with fixed c>0 this yields the nonvanishing lower expansion factor exp(pi c/4), independent of b and surrounding volume. This is a true diffusive-time classical instability of the particular Stage163 zero-mean stationary field. Its exact stationary trajectory is still stationary if the initial condition is that exact configuration; the result concerns perturbations. The negative second variation excludes it as a local minimum of the full action at each compatible lattice.

The calculation does NOT give a uniform nonlinear escape neighborhood or a probability of escape for a random Wilson initial condition. Linear sensitivity at a stationary point does not control nonlinear evolution for random finite perturbations. The Hessian may have many other slow directions and the norm of the trial tangent itself grows with the strip volume. A deterministic negative direction is not an estimate of the measure of the basin, occupation time near a saddle, or the preimage under long flow of a small-mean event. The exact fixed configuration is Haar-null at finite geometry. No conclusion that generic initial fields approach a flat field, or that long-flow observations retain all physical low-energy states, follows.

## 5. Research status

This stage strengthens the Stage163 obstruction by classifying that explicit coherent flux as a saddle with an instability surviving diffusive rescaling, rather than a potentially stable minimum. The next genuinely needed probabilistic input is control of the ACTUAL Wilson measure of long-flow trajectories that remain near nonflat critical or nearly critical fields, including volume and energy-band uniformity. This is not supplied by the raw small-curvature event of Stage164 or the time-averaged force budget of Stage163. A theorem restricted to one saddle cannot replace a classification or probability control of the full set of possible initial fields. Likewise deterministic spatial flow is not physical Euclidean time, and its Hessian eigenvalues are not the spectrum of the quantum transfer.

The Stage206/207 stop rule remains: do not infer a physical collective estimate from classical smoothing alone. No independent scale law, uniform RG entrance, retained spectral bridge, physical gap, continuum reconstruction, all-group extension, novelty claim or formal proof verification is obtained. All six global continuum gates remain open.

## 6. Implementation

continuum-rg-flux-instability.mjs computes exact rational conservative bounds using 3<=pi<=4, so the Rayleigh upper is -3/(4b²) and the growth factor is bounded below by 1+3c/4. It independently checks the second variation formula by direct quaternion product jets with rational unit-quaternion backgrounds; also checks exact triangular profile sums and the shifted quantized flux including periodic seams. These are finite algebra/geometry diagnostics, not numerical integration of the flow, a computation of the actual Wilson vacuum or spectrum, or independent analytic proof verification.
