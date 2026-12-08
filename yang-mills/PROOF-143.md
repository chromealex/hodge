# Stage 143 — high-channel square root and quadratic mixed-layer background

Scope: actual Stage45 vacuum of the fixed-spatial continuous-time SU(2) Hamiltonian, all spatial extents >=5, single odd direction i, L>=16, real 0<=t<=10^-6. Improve Stage142's mixed-layer recovery inequality by isolating the uniformly separated high conditional channel for nearest layers, and using the absence of first-order mixed Hessians for non-neighboring layers. Obtain an all-state window-independent lower with an additive O(L t²) cost. This cost remains extensive. No centered global complementary gap or weak-coupling result. Independent analytic review required.

## 1. Notation and sharper Hessian locality

All norms and forms are in the true normalized vacuum measure mu=e^(2F) Haar/Z of Stage45. Use the globally assembled conditional layer operators H_l of Stage136 on the raw space odd under every longitudinal plane flip; the physical single-odd sector is contained in it by Stage59. Write
    b=3-1700t², K_l=H_l-b, e_l=<f,K_l f>, s_l=||K_l f||²,
    q_l=||grad_l f||²=e_l+b||f||², E=sum e_l, S=sum s_l.
Stage136 proves K_l>=0 on the entire raw plane-odd space, uniformly over each fixed exterior. It also gives the exact conditional low and high spectral projections P_l,Q_l, with
    0<=K_l P_l<=tau P_l, tau=3400t²,
    K_l Q_l>= [6(1-12t)-b]Q_l >=2 Q_l.
Here the low-band width is bounded by 1700t² and rho<=24t. These projections depend on the exterior, and are not assumed to commute for different l.

Improve the distance majorant of Stage142. In the raw-link conflict graph every two links of a single spatial plaquette have longitudinal base coordinates at cyclic distance AT MOST ONE. A connected declared union of n face occurrences has raw-link conflict diameter at most n (Stage128). Thus a Stage45 term of order n can have a mixed Hessian between layers at distance d only if n>=d, not merely n>=ceil(d/2). This includes periodic seams using the cyclic metric. The absolute per-link Hessian row estimate of Stage45 with symmetric row and column bound gives
    ||Hess_(l,m) F|| <= M_lm = (64t/3) (128t/3)^(d-1)/(1-128t/3)
                      <=24t (128t/3)^(d-1).
Use zero at t=0. In particular M<=24t for adjacent layers, and on the rest
    M_lm <=1032t² (1/16)^(d-2), d>=2.
There are at most two layers at each positive cyclic distance, so
    sum_(d>=2) M_lm <=2300 t²,
    sum_(d>=2) sqrt(M_lm) <=88 t.
These follow from 2*1032/(1-1/16)<2300 and 2 sqrt(1032)/(1-1/4)<88. This geometric improvement alone makes the far-layer additive error in Stage142 quadratic. Nearest layers require a different estimate.

## 2. A uniformly regular high-channel square root

Fix l, write K=K_l, P=P_l, Q=Q_l, and let m!=l be an exterior layer. The exact differential commutator on smooth plane-odd functions is
    [grad_m,K]g=-2 Hess_(m,l) F grad_l g,
    ||[grad_m,K]g||<=2 M sqrt(q_l(g)),
where M=M_lm. Invariant derivative components preserve every plane sign character. Operators on scalar functions are applied componentwise to these components. No separate gauge invariance of a gradient component is required.

Use the actual conditional spectral group at low K in [0,tau], tau<1/2, and high K>=2. Its Riesz contour may be chosen |z|=1 about zero. The actual fiber resolvent R_z=(z-K)^-1 has norm <=2 by the spectral theorem in the actual conditional measure. It commutes with H_l=K+b, so
    sqrt(q_l(R_z g))<=2 sqrt(q_l(g)).
Differentiating the resolvent and integrating around the circle (length 2 pi) gives
    ||[grad_m,P]g|| <=8 M sqrt(q_l(g)).                 (1)
At each fixed finite lattice this differentiation is legitimate for smooth exterior variables in the original function coordinates: conditional elliptic operators have a common integrated-coordinate Sobolev domain, smoothly varying coefficients, and the contour stays in the uniform separating interval. The resolvent derivative is R_z [grad_m,K] R_z, with the sign convention R_z=(z-K)^-1. It is not necessary to differentiate the conditional normalization or use a comparison of the entire layer density to Haar. The global L2 estimate follows by fiber integration in the actual mu, including componentwise differentiation.

Set T=K+P. On the low group it is 1+K, on the high group it is K. In particular T>=1. Equation (1) gives
    ||[grad_m,T]g||<=10 M sqrt(q_l(g)).
Apply the positive square-root resolvent integral as in Stage142, now with the uniform lower bound one. Since T commutes with H_l, for R_s=(T+s)^-1, s>=0,
    ||R_s||<=1/(1+s), sqrt(q_l(R_s g))<=sqrt(q_l(g))/(1+s).
It follows from int_0^infty s^(1/2)/(1+s)^2 ds=pi/2 that
    ||[grad_m,sqrt(T)]g||<=5 M sqrt(q_l(g)).
Define the high square root B=sqrt(T) Q=sqrt(K)Q. For the other term in differentiating B, the spectral theorem gives ||sqrt(T) R_z||<=3 on |z|=1. Indeed on the low group sqrt(T)<=sqrt(1+tau) and the resolvent denominator >=1-tau>1/2; on the high group sqrt(K)/(K-1)<=sqrt(2). Thus the same contour integral yields
    ||sqrt(T)[grad_m,Q]g||<=12 M sqrt(q_l(g)).
Since Q commutes with H_l and is contractive also in its form norm, we obtain the bound
    Cg=[grad_m,B]g,    ||Cg||<=20 M sqrt(q_l(g)).       (2)
This is a separated HIGH-channel square root; no division by a small low energy, or by the smallest weight of a window, occurs. In particular the bound is independent of the number of integrated layer links.

For domain precision, the argument uses smooth functions at fixed lattice, conditional resolvent differentiation as in Stage142, and absolute convergence of the derivative commutator integral. For B g the exterior weak derivative equals B grad_m g+Cg; it is in L2 for smooth g, by the bound just proved and the conditional form domain of grad_m g. For g=B f with smooth f, q_l(B f) is finite and controlled by ||K_l f||²+b e_l. The differentiated B² identity can be used as a weak pairing: truncate the square root integral, or approximate in the fiber kinetic graph and exterior derivative domains. More explicitly, on smooth f, grad_m(B² f) exists since B²=K-KP and the bounded spectral group KP is a contour integral with the extra factor z. The identity grad_m(B²f)=B grad_m(Bf)+C Bf holds in the weak integrated-coordinate pairing by applying the resolvent derivative formula twice; all terms paired below are finite since B grad_m f is in L2, C Bf is bounded by (2), and grad_m Bf is in L2. Thus no unproved common-domain equality of unbounded commutators is needed. The same identities extend componentwise from the raw plane-odd space; the physical space is reducing by covariance as in Stage137.

## 3. Nearest-layer pair lower

Let s_l,e_l,q_l be as in section1 and define B from layer l. Split K_l=B²+K_l P_l. The low contribution to Re<K_l f,K_m f> is bounded below by
    -tau ||f|| sqrt(s_m) >= -s_m/16-4tau²||f||².
For the high part use the actual layer-m Dirichlet form and (2):
    Re<B² f,K_m f>
      = q_m(Bf)-b||Bf||²
        -Re<grad_m Bf,Cf>+Re<C Bf,grad_m f>.
This follows by expanding grad_m(B²f) in the weak pairing as above; B is selfadjoint in mu also componentwise, and B grad_m f=grad_m Bf-Cf. By the raw odd layer lower, q_m(Bf)>=b||Bf||² (B commutes with the m-plane sign). With Young's inequality ab<=eta a²+b²/(4 eta) at eta=1/16, and ||Bf||²<=e_l,
    Re<B² f,K_m f>
      >= -(3/16)e_l -1600 M² q_l
          -20 M sqrt(s_l+3e_l) sqrt(q_m).
Here q_l(Bf)=<f,H_l K_l Q_l f><=s_l+b e_l<=s_l+3e_l. Apply Young again to the last term with coefficient 1/16 on s_l+3e_l:
    Re<B² f,K_m f>
      >= -s_l/16 -(3/8)e_l -1600 M²(q_l+q_m).
Together with the low part, and then averaging with the same bound after exchanging l,m, this gives the symmetric pair inequality
    Re<K_l f,K_m f>
      >= -(s_l+s_m)/16
          -(3/16+1600 M_lm²)(e_l+e_m)
          -(9600 M_lm²+4tau²)||f||².                  (3)
This is an all-state finite-coupling inequality. The loss of a fixed fraction of local squares is deliberate: it allows the linear mixed-gradient term to be absorbed with a quadratic additive cost. No compatibility or common kernel of the actual local projections is assumed. The estimate applies to every pair, but we will use it only at distance one, where at most two such pairs meet any fixed layer. This avoids summing a distance-independent low-band error over all layers.

## 4. All-state recovery with quadratic background

Let w be any nonnegative normalized cyclic window weights, s2=sum w_j²>0 and
    D_(w,b)(f)=s2^-1 sum_a ||sum_l w_(l-a) K_l f||².
As in Stage142 the convolution coefficients c_lm=s2^-1 sum_a w_(l-a) w_(m-a) obey c_ll=1 and 0<=c_lm<=1. Expand the square and apply (3) for ordered adjacent pairs, using M<=24t and at most two neighbors in each row. This costs at most
    S/4 + (3/4+3686400t²) E
        + (11059200t²+92480000t⁴) L||f||².
For non-neighboring pairs use the earlier Stage142 inequality
    Re<K_l f,K_m f>
      >= -(2 sqrt(M_lm)+1.5 M_lm)(e_l+e_m)-12 M_lm||f||²,
but with the improved distance majorants of section1. Summing the ordered pairs costs at most
    (352t+6900t²) E +27600 Lt²||f||².
The full comparison, keeping the diagonal sum S, therefore reads
    D_(w,b)(f) >= (3/4) S
       -[3/4+352t+3693300t²] E
       -[11086800t²+92480000t⁴] L||f||².
For real t<=10^-6 the coefficient of E is <=1 and the last bracket <=12e6 t². We obtain
    D_(w,b)(f)>=(3/4) S-E-12e6 Lt²||f||².
To remove the linear excess term, use the actual conditional spectrum of K_l: on Q_l, K_l>=2 implies K_l<=K_l²/2; on P_l it is <=tau. Thus E<=S/2+tau L||f||². Combining,
    D_(w,b)(f) >= (1/4) sum_l ||(H_l-b)f||²
                        -13e6 Lt²||f||².             (4)
Also S>=4 sum_l ||Q_l(t)f||², so
    D_(w,b)(f) >= sum_l ||Q_l(t) f||²
                        -13e6 Lt²||f||².             (5)
Both estimates are uniform in the window width, longitudinal length and transverse area. The square form is the actual Stage140 functional at center b. Initially on smooth physical vectors, the estimates extend to its closed form domain by the same finite-lattice elliptic-domain argument of Stage142: the sum of all window differential expressions is the full elliptic H-Lb, so its L2 action gives the second Sobolev domain, and smooth symmetry-preserving approximation works. At zero coupling the stronger free bound D>=18(I-P0) remains available.

The center zeta of the Stage140 trial estimate is instead 3+E_nu Re a_l, and |zeta-3|<=160 t². Hence h=zeta-b is between zero and 1860 t². The exact shift identity remains
    D_(w,zeta)=D_(w,b)-2h E/s2+L h²||f||²/s2.
It is not legitimate to transfer (4) to that center without paying this extra term. In particular the extensive background in (4) is still much greater than a fixed O(1) excitation spacing for large L at fixed t. Nor does (5) give a gap of the actual frustrated conditional projection sum above its nonzero bottom (Stage137). No improvement to the coefficient of the physical winding density lower of Stage136 is claimed.

## 5. Conclusion and implementation

The high-channel square root avoids the singularity at the bottom of K_l, and exact plaquette locality removes first-order Hessian errors beyond nearest layers. Together these improve the additive cost from O(Lt) to O(Lt²), retaining a fixed positive recovery coefficient on the actual local square form without inverting the window convolution. This is a genuine inequality for all states, not a perturbation theorem with a fixed-volume remainder. It still leaves an extensive quadratic cost, the subtraction of the true interacting winding background, and a comparison back to an O(1) physical spectral separation. The neutral continuum mass gap, weak-spatial-coupling regime, continuum existence, running scale and equivalence to the isotropic Wilson continuum remain unproved. Independent analytic review required; no novelty or formal verification claim.

winding-high-channel-recovery.mjs computes exact rational constants, pair accounting, cyclic distance and final all-state form budgets. The tests verify arithmetic and selected geometry, not independent review of the analytic domain argument or numerical Wilson spectra.
