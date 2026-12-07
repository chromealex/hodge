# Stage 56 — exact curvature divergence, discrete Bianchi control and conditional scale renewal

Scope: actual spatial SU(2) Wilson flow from Stages 51–55 on finite periodic spatial tori, extents >=2, S=sum_p e_p with e_p=1-s_p. We derive an exact force/curvature identity, a non-Abelian cube remainder, a weighted two-form Hodge estimate and a conditional dyadic energy renewal rule. An exact unit magnetic-flux configuration exhibits a slow-curvature obstruction even at vanishing total lattice action. The source hypotheses needed to make the renewal rule a quantum weak-coupling theorem are NOT established. No continuum construction, physical mass gap or novelty claim; analytic arguments require independent review.

## 1. Exact covariant curvature divergence

Use LEFT tangent coordinates v_mu(x) as in Stage 54. On imaginary quaternion site fields define T_mu f(x)=Ad_(U_mu(x)) f(x+mu), D_mu=T_mu-I. Let d1 v on a face mu<nu be D_mu v_nu-D_nu v_mu. Put W=U_mu(x) U_nu(x+mu) U_mu(x+nu)^-1 U_nu(x)^-1, s_p=scalar W, B_p=Im W, delta_p=|W-1|, e_p=delta_p^2/2. By Stage 54 the left-trivialized variation is
    W' W^-1 = d1 v + (I-Ad_W)(T_nu v_mu+v_nu).
Since Ad_W fixes Im W, and the scalar part of b W for imaginary b is -<b,B_p>, differentiating e_p gives exactly
    de_p(v)=<B_p,d1 v>.
Thus in the product round metric
    G=grad S=d1* B,   S'=-||G||^2
on the actual nonlinear flow. No chart or approximation of the covariant differences. For any field |B_p|^2=(1+s_p)e_p<=2e_p; on delta_p<=1, s_p>=1/2 and |B_p|^2>=(3/2)e_p. The latter restriction matters: at W=-I, B_p=0 although e_p=2.

## 2. Exact cube product and Bianchi remainder

For a cube based at x with axes 0,1,2 let P_abc be the ordered link product along the three positive steps a,b,c. The cyclic sequence of permutations 012,102,120,210,201,021,012 gives six consecutive ratios P_i P_(i+1)^-1, whose product telescopes to I. They are, in order,
    W01(x), Ad_U1 W02(x+1), W12(x),
    (Ad_U2 W01(x+2))^-1, W02(x)^-1, (Ad_U0 W12(x+0))^-1.
Here Ad is quaternion conjugation even for the full group elements. Their imaginary parts sum to -(D0 B12-D1 B02+D2 B01)=-d2 B. For any six unit factors F_j, multiplicativity of the quaternion norm and telescoping give
    |prod F_j-I-sum(F_j-I)| <= sum_(i<j) |F_i-I| |F_j-I|.
For example add factors one by one, and use |prod_(i<j) F_i-I|<=sum_(i<j)|F_i-I| on the cross remainder. The six-factor product here is I, so
    |d2 B(x)| <= sum_(i<j) delta_i delta_j <= (5/2) sum_(cube faces) delta_i^2,
    |d2 B(x)|^2 <= (75/2) sum_(cube faces) delta_i^4.
This is a non-Abelian approximate Bianchi identity with an exact multiplicative origin, valid also on strong-field configurations. It is not d2 B=0 except in special cases. The exact rational quaternion diagnostic independently verifies every path ratio, product, residual sign and squared bound.

## 3. Weighted covariant two-form Hodge estimate

Use dual fields b=(B12,-B02,B01) at their plaquette bases. The three components of d1*B are, up to common curl orientation, the curl with D_mu* in place of D_mu, and d2 B=sum D_mu b_mu. For any triple z of site imaginary fields, expand the squares to get
    ||curl_(D*) z||^2 + ||sum D_mu z_mu||^2
      = K(z)+2 sum_(mu<nu)<z_mu,[D_mu*,D_nu] z_nu>,
    K(z)=sum_(mu,nu)||D_mu z_nu||^2.
In the diagonal part ||D_mu* f||=||D_mu f|| since T_mu is unitary. The commutator consists of two transports from x to x-mu+nu, differing by the holonomy of the face at y=x-mu (and possibly inversion or transport). Their adjoint actions differ in norm by <=2 delta_p, by unit multiplication telescoping. Including the factor two in the identity, the contribution per face is bounded by 2 delta_p (|z_mu(x)|^2+|z_nu(y+nu)|^2).

Fix a base x0 and w(x)=exp[-theta d_infty(x,x0)] for 0<=theta<=1, periodic sup-coordinate distance. Use chi=sqrt(w), z=chi b. Adjacent weights have ratio <=exp(theta)<3; on a unit step |chi(x±mu)-chi(x)|<=theta chi(x±mu), since exp(theta/2)-1<=theta. Write
    E=sum_p w(base p)e_p, Q_k=sum_p w(base p) delta_p^k,
    D_w=sum_e min_(p incident e) w(base p) |G_e|^2.
For the product rule in the backward curl, each component has two terms and each original face appears twice; its commutation error squared norm is <=4 theta^2 ||chi B||^2 by Cauchy-Schwarz. The forward divergence product has three terms and its error squared norm is <=3 theta^2 ||chi B||^2. Hence
    ||curl_(D*) z||^2 <= 2||chi G||^2+8 theta^2||chi B||^2,
    ||sum D_mu z_mu||^2 <=2 sum_x w(x)|d2 B(x)|^2+6 theta^2||chi B||^2.
Here chi G is evaluated at link bases. These weights are <=3 times the minimum incident face weight, so ||chi G||^2<=3D_w. In the cube remainder each face belongs to two cubes; one has that base, the other a nearest-neighbor base. Thus sum_x w(x)|d2 B|^2 <=(75/2)*4 Q_4=150 Q_4.

For the commutator term use |B_q|<=delta_q. Each of its two link-base terms corresponds to a dual face q with base within one coordinate step of p. With w(q)<=3w(p) and delta_p delta_q^2<=(delta_p^3+2delta_q^3)/3, each weighted term with factor two is <=2w(p)delta_p^3+(4/3)w(q)delta_q^3. There are two terms per p; each dual face q appears twice across the direction pairs and translates (each translation is a bijection). Their total is <=(4+8/3)Q_3, which we relax to 12 Q_3. Combining and using ||chi B||^2<=2E yields the all-field estimate
    K(chi b) <= 6 D_w +28 theta^2 E +12 Q_3 +300 Q_4.
No volume multiplier or small-field condition. All identities and inequalities respect gauge transformations; the covariant differences apply to imaginary site fields. Tests use exact rational transported fields and weights satisfying the stated ratio and difference hypotheses (rather than transcendental exponentials), with outward square-root evaluation only for the cubic upper.

## 4. Local energy decay inequality with explicit sources

Stage 52 gives E' <= -D_w/2+64 theta^2 E for these weights. The preceding bound therefore implies
    E' <= -(1/12)K(chi b)+67 theta^2 E +Q_3+25 Q_4.
For an arbitrary scale gamma>0 let L_U=sum D_mu*D_mu be the nonnegative covariant site Laplacian on each dual component; it is a finite-dimensional symmetric operator at each time. Write L_low=||1_[0,gamma)(L_U)(chi b)||^2 and E_bad=sum_(delta_p>1) w e_p. Since K>=gamma(||chi B||^2-L_low) and ||chi B||^2>=(3/2)(E-E_bad), the actual nonlinear trajectory satisfies
    E' <= -(gamma/8-67 theta^2)E
           +(gamma/8)E_bad+(gamma/12)L_low+Q_3+25 Q_4.
The low spectral projector is evaluated at the current connection; no differentiation of its moving eigenspaces is used. This isolates three kinds of positive source: large-field action, slow covariant curvature, and cubic/quartic nonlinearity. Merely knowing that total action decreases does not bound these sources. The negative term is useful only when the sources are sufficiently small. This is a local-in-energy inequality, not a local probability estimate on the moving spectral projection.

Set integer ell>=1, gamma=ell^-2, theta=1/(64ell). Then gamma/8-67 theta^2>=gamma/10. If throughout a specified flow interval the actual ratios E_bad/E<=b, L_low/E<=l, Q_3/E<=c3, Q_4/E<=c4 satisfy
    gamma*b/8+gamma*l/12+c3+25*c4 <=gamma/20,
we get E'<=-E/(20ell^2). At E=0 use the equivalent non-ratio inequalities, avoiding division by zero. The test/CLI example (b,l,c3,c4)=(0,1/4,gamma/100,gamma/2500) is only a sufficient BUDGET, not measured Wilson data. A window of length 240ell^2 then reduces the initial weighted energy by exp(-12)<=2^-12. This is a conditional, genuine nonlinear decay rule, not simply the energy growth bound of Stage 54.

## 5. Conditional dyadic renewal and the link to Kato stability

Let E_ell use the broader weight exp[-d/(64ell)] from section 4. For fixed time and every base the triangle inequality gives
    E_(2ell)(x) <= [sum_y w_(2ell)(x,y) E_ell(y)] / S(3t),
    t=1/(128ell), S(t)=sum_y exp[-t d(0,y)].
Indeed the convolution weight at p in the numerator is at least exp[-t d(x,p)] sum_y exp[-3t d(y,p)]. On the periodic torus choose minimal signed representatives in each coordinate and map each coordinate to its truncation toward zero after division by three. The image is still an allowed representative, its sup norm at most one third of the original, and each image has <=5^3=125 preimages. Thus S(t)<=125 S(3t). In particular
    sup_x E_(2ell)(x) <=125 sup_x E_ell(x).
The convolution inequality itself allows a weighted average instead of the global supremum; no assumption of spatial independence. A rational geometric diagnostic checks both the summation bound and the convolution on small periodic tori.

Assume all torus extents >=the largest chosen scale. Stage 54 bounds the Kato resolvent of the physical tangent potential at mu=ell^-2 by 6000 sqrt(ell E_ell^old(x)), where the old weight exp[-d/(2ell)] is narrower and hence E_ell^old<=E_ell. Suppose at start of window j, ell_j=2^j ell_0, eta_j=2^-j eta_0<=1, the actual all-base energies obey
    sup_x E_ell_j(x) <= eta_j^2/(36000000 ell_j).
Suppose also the source bounds of section 4 hold for all those bases throughout this window. They make E_ell_j nonincreasing there, hence Kato<=eta_j, and the Stage 54 tangent cost of this interval is <=240 eta_j. At its end, scale broadening and energy decay give
    sup_x E_(2ell_j) <= (125/4096) sup_x E_ell_j(start)
                   <= (1/8) eta_j^2/(36000000 ell_j)
                   = eta_(j+1)^2/(36000000 ell_(j+1)).
Thus this particular conditional hypothesis genuinely renews itself in ENERGY, unlike the prior initial-time schedule, but the next window's source inequalities are separate new hypotheses. The cumulative cost is <480 eta_0 for eta_0>0 (zero if eta_0=0); choose eta_0<=1/7680 for cost <1/16. Total time 240 sum ell_j^2 grows quadratically with the largest scale. At ell_final of order 1/a the physical time a^2 sum h_j can be positive and finite. This arithmetic explains exactly why obtaining these late-flow source bounds would solve one missing regularization step. It does NOT prove that they hold in the quantum measure, at a single late scale or on all bases of an exponentially large torus. Stage 55 local exceptional-region control cannot simply discard slow covariant modes; we have not localized this spectral low-mode condition to finite blocks. No new unconditional positive-physical-time regularity claim.

## 6. Stronger stationary small-action obstruction: one unit of magnetic flux

For n>=4 on n^3, use an embedded commuting U(1) subgroup with imaginary axis i. Coordinates x0,x1,x2 in 0..n-1. Set
    U0(x)=exp[-i 2pi x1/n^2],
    U1(x)=exp[i 2pi x0/n] if x1=n-1, and I otherwise,
    U2(x)=I.
The periodic seam in U1 is essential: it makes every 01 holonomy exactly exp(i 2pi/n^2), even at a corner wrapping both coordinates. All other faces are identity. The total oriented 01 angle on a two-dimensional plane is 2pi. The exact force identity shows stationarity: B01 is a constant imaginary color field commuting with every link, other B vanish, so all covariant differences of B are zero. The direct sine-incidence cancellation and holonomy modulo n^2 are also checked in exact integer arithmetic. This is not a claim about topological stability of the configuration in full SU(2) or about typical Wilson fields.

Its chord delta satisfies 4/n^2<=delta=2 sin(pi/n^2)<=7/n^2. Thus total lattice action is between 8/n and 49/(2n), tending to zero, while n S>=8. This sharpens the Stage 54 example for the present question: even arbitrarily small TOTAL unscaled action does not imply decay to zero on all periodic fields. At a=1/n it is a finite physical curvature scale, not a proof of singular curvature. The unweighted curvature lies exactly in the zero sector of the covariant Laplacian, and for constant weights the low-mode squared norm/action ratio is 1+cos(2pi/n^2)>=3/2. For varying weights no exact zero-mode statement is needed; stationarity and the decay implication already show that its positive weighted energy cannot satisfy the source condition through any positive interval. This example does not invalidate the conditional decay inequality.

There is also a logical limitation of the Stage 53 initial upper-orthant information alone: whenever all defect values of this deterministic flux are <=d_*=768 B/(7beta), the probability law concentrated on its gauge orbit obeys those upper-orthant bounds (all joint events exceeding any actual value vanish; otherwise the bound equals one). In particular for B>=1 it suffices that 49/(2n^4)<=768/(7beta), as checked symbolically. This is NOT a law claimed to be the Wilson measure, but proves the upper-tail inequalities by themselves do not rule out stationary slow magnetic curvature. Along a conditional logarithmic UV relation beta=O(log n), this sufficient comparison holds for large n. A bound on the distribution of low covariant modes or an alternative treatment of their physical contribution is necessary; simply iterating the previously derived high-field tails and descent is insufficient.

## 7. Implementation and remaining obligations

curvature-renewal.mjs implements the source and conditional schedule arithmetic, exact cube product/force/covariant Hodge diagnostics, rational spatial-weight broadening, and quantized flux audit. None of the source ratios are presented as actual quantum-measure estimates. The emitted module is replayed with its mathematical dependencies. The new paper identities/inequalities require independent review. This is not numerical sampling, a full nonlinear PDE regularity theorem or a solution of Yang-Mills. Need actual low-mode and nonlinear source estimates on the relevant flow histories (or a new full-spectrum route), renormalized nonzero moments and spectral completeness, an actual physical scale, uniform weak-coupling mass gap and full four-dimensional continuum existence. Internal references: PROOF-51.md–PROOF-55.md and PROOF-17.md.