# Stage 241 — a purely non-Abelian ordered-loop difference and its physical transfer deficit

Baseline e67205579ed6a9a756c637303c8afc8ceae82bf8. Actual isotropic SU(2) Wilson theory on finite spatial tori with periods divisible by four, beta>=8, stationary restored Euclidean path and actual normalized positive physical transfer P. Test a specific cancellation-sensitive probe of the exterior square of Stage240, using a local non-Abelian order difference of closed walks. Prove a matching-order upper on its variance and lower on its transfer deficit at weak coupling under bounded inherited entropy. This is an actual Rayleigh estimate for a specified neutral observable, not an all-state gap or a common asymptotic correlation rate. No novelty or independent review claim.

## 1. A local ordered-loop difference that is identically zero for Abelian holonomies

At a fixed spatial vertex o choose the three positively oriented spatial plaquettes based there, in planes (1,2), (1,3), (2,3). Denote their based holonomies by A,B,C. Write their unit quaternion coordinates as (a,u), (b,v), (c,w) with u,v,w in R^3. Let s(q)=Re q, and define the real observable
    X=s(ABC)-s(ACB)=-2 u dot (v cross w).                 (1)
The sign follows from the imaginary part of BC-CB being 2 v cross w and its scalar part being zero. Both trace terms are actual spatial single closed walks, based at o, including repeated links where the faces touch. They have trivial center seam characters. Hence X is gauge invariant and center even. It changes sign under reversal of the order of the last two holonomies. For ANY Abelian group with a character-based scalar trace, ABC=ACB and the analogous difference vanishes exactly. This is an algebraic control, not a Maxwell spectral-gap test: a probe that vanishes identically in an Abelian model gives no information about that model's other excitations.

Use the actual stationary spatial law mu and f=X-E_mu X. In the normalized exterior square of P, the unit-vacuum wedge 1 wedge f has norm ||f||, with the convention of Stage240, and
    <1 wedge f, (I-exterior^2 P)(1 wedge f)>
       = <f,(I-P) f>.                                    (2)
This follows from P1=1 and <1,f>=0, not from an explicit vacuum wavefunction approximation. Thus a physical transfer Rayleigh estimate for this signed probe is also an antisymmetric two-copy Rayleigh estimate. The two-loop difference is not a positive mixture of those traces. It is not asserted that the full exterior-square Gram operator splits into this probe and an independently controlled complement.

## 2. Three independent private plaquette variables in the actual stationary path

Fix the full restored time window [-1,1], including both complete neighboring spatial slices and the temporal links. At time zero leave free exactly the following three positively oriented spatial links, using coordinates relative to o:
    e_A: direction 1 at (0,1,0);
    e_B: direction 3 at (1,0,0);
    e_C: direction 2 at (0,0,1).
Each occurs exactly once in its respective plaquette A, B or C and not in the other two. No two share a spatial elementary plaquette: the pair of orientations (1,3) has different coordinate 2, the pair (3,2) different coordinate 1, and the pair (2,1) different coordinate 3. Periods >=4 exclude seam identifications in these checks. The selected links are on the same spatial slice and in distinct spatial positions, so no temporal plaquette has two selected links either.

Call Z the complete exterior of these three variables in the stated window. The Stage35 endpoint vacuum factors are fixed. The original Wilson density conditional on Z factors into three independent tilted Haar laws on the free unit quaternions, with field magnitude H<=6 beta for each (four spatial and two temporal original incident faces). The map from each free quaternion to its based plaquette holonomy is an orthogonal transformation of R^4 restricted to S^3, since all other factors are fixed and inversion on S^3 is quaternion conjugation. Thus A,B,C themselves are conditionally independent tilted Haar variables with transformed fields of magnitude <=6 beta. This is an exact conditional fact in the interacting isotropic measure, not a product approximation of the stationary law.

## 3. Typical exterior gives a tangential covariance of order 1/beta in all imaginary directions

Use the stationary entropy factor of Stage53
    B_ent=1+6 log 2+(1/4) sum_i L_i^(-1) log(beta/8),
    lambda=7 beta/32, d_*=768 B_ent/(7 beta),
    C=(768 B_ent+32)/7.
Stage53's one-face tail yields E_mu d_p<=min(2,C/beta) by integrating the upper exp[-lambda(u-d_*)_+]. Here d_p=1-s(U_p). The mixed orthant bound also gives, for distinct p_i,
    E_mu prod_i d_(p_i) <= (C/beta)^(number of p_i).       (3)
Indeed integrate the joint upper orthant probability over the product of nonnegative thresholds, or compare with independent d_*+Exp(lambda) variables as in Stage53. The bounds require the inherited reflection-positive tile and stationary-limit argument, subject to independent review. There is no assumption of independence of the true three plaquette defects.

For one transformed tilted-Haar law conditional on Z, write the field direction as m in S^3 and its magnitude as H, choosing m=I when H=0. Its mean is r(H)m, with 0<=r(H)<=1 by rotation symmetry and positive tilt. If m_0<1/2, then the conditional mean of d_p=1-s(q) is >=1/2. By total expectation the probability of this bad exterior for a specified plaquette is <=2 C/beta. Define G to be the exterior event m_0>=1/2 for all three transformed fields. Union gives
    Pr(G)>= [1-6 C/beta]_+.                              (4)

We need the covariance lower in the imaginary R^3 components, not just the general radial lower of order beta^-2. Stage221 proves that for H<=1 the full ambient covariance is >=I/36 by density domination relative to Haar. For H>=1, the three covariance eigenvalues tangent to the field direction m are >=1/(200 H): in rotated scalar coordinates x, the interval Y=H(1-x) in [3/4,1] has probability >=1/50 by Stage220, so E(1-x^2)/3>=1/(200 H). By rotational invariance the radial and tangential eigenspaces are orthogonal; the radial covariance is nonnegative. For any vector z in the imaginary R^3 subspace, regarding it as (0,z) in R^4,
    |Proj_(m perpendicular) (0,z)|²
       =|z|²-[(0,z) dot m]^2 >= m_0² |z|².
Thus at every exterior in G, the covariance matrices of u,v,w conditional on Z each satisfy
    Cov(u|Z), Cov(v|Z), Cov(w|Z) >= c_beta I_3,
    c_beta=1/(4800 beta).                                (5)
For H>=1 use m_0²>=1/4 and H<=6 beta; for H<=1 use 1/36>=c_beta. This is an estimate on an actual random exterior at the given microscopic location. No globally chosen color gauge or independence between exterior fields is needed. The good-exterior event is invariant under gauge conjugation at the common base (scalar field-direction coordinate is unchanged), though the proof only needs measurability in Z.

## 4. A genuinely non-Abelian variance lower and normalized Rayleigh upper on the correlation

At fixed good Z, decompose the three independent imaginary vectors into their conditional means and centered innovations u',v',w'. Expand the determinant u dot(v cross w) by multilinearity. Terms involving different subsets of centered innovations are mutually orthogonal in conditional L2 after subtracting the constant term: at least one centered independent vector occurs only in one of the two terms, giving zero cross expectation. Hence
    Var(X|Z) >= 4 E[(u' dot(v' cross w'))²|Z].
Writing epsilon_ijk for the Levi-Civita tensor, the last expectation without 4 is its contraction with the tensor product of the three conditional covariance matrices. By (5) and positivity under tensor products, that tensor product is >=c_beta³ I. Since sum_ijk epsilon_ijk²=6,
    Var(X|Z)>=24 c_beta³ on G.
Averaging and using (4) yields
    E Var(X|Z) >= 24 c_beta³ [1-6 C/beta]_+.              (6)
For an upper in the actual stationary law, |Im q|²=1-s(q)²<=2 d_p, and the squared scalar triple product is at most |u|²|v|²|w|². Apply (3):
    ||f||²=Var_mu X <= E_mu X² <=32 (C/beta)³.            (7)
Equation (6) also lower-bounds Var_mu X. Therefore if B_ent is bounded by an absolute B0 and beta is sufficiently large, the variance of the non-Abelian difference is of order beta^-3 with strictly positive volume-independent comparison constants. This excludes the possibility that its apparent order-sensitive signal is identically absent in the actual SU(2) law. No Gaussian approximation or assumption that the three means vanish is used.

The actual physical neighboring slice X_1 (here X_1 denotes the full configuration orbit, not the scalar probe X) is Z-measurable. Conditional variance minimization and the reversible physical Markov path give
    E Var(X|Z) <= E Var(f(X_0)|X_1)
                = <f,(I-P²) f> <= 2 <f,(I-P) f>.        (8)
The last step uses positivity and contraction of P by spectral calculus. Combining (6)-(8) proves, whenever f is nonzero and beta>6 C,
    <f,(I-P) f>/||f||² >= delta_beta,
    delta_beta=(3/(8*4800³*C³)) [1-6 C/beta].             (9)
This is independent of the total spatial volume except for the explicit inherited entropy factor. Along any sequence with B_ent<=B0 and beta->infinity it is bounded below by
    delta_0=3/(16*4800³*C0³)>0,
    C0=(768 B0+32)/7,
for beta>=12 C0. In particular beta=O(log L_min) has bounded entropy, IF such a proposed trajectory is chosen; no physical scale theorem is invoked.

In terms of the normalized exterior-square operator, (2) gives the same positive Rayleigh deficit for the corresponding normalized antisymmetric state. If nu_f denotes the spectral probability of the centered unit probe f/||f|| for P, then integral (1-r) dnu_f>=delta_0. It follows, for example, that nu_f([0,1-delta_0/2])>=delta_0/2: on the complement the deficit is at most delta_0/2, and everywhere it is at most one. Thus this particular local order-difference probe has a definite fraction of its spectral weight outside the band of ratios extremely close to one. The bound can equivalently be stated on the vacuum-wedge subspace. This is NOT a lower bound for every component of that probe, its lowest spectral energy, or the centered operator norm. A tiny overlap with an arbitrarily slow collective mode can still dominate its long-time autocorrelation.

## 5. Handoff and next genuine acceptance target

The new estimate (9) is for an actual purely non-Abelian order-difference insertion, with exact conditional independence of three private plaquette links, uniform imaginary covariance on actual good exteriors, and matching variance order from inherited Wilson tails. It is an independent Rayleigh estimate, not just the exterior-square algebra of Stage240. It demonstrates a local noncommutative fluctuation with appreciable microscopic transfer deficit. It does NOT prove that noncommutative fluctuations collectively remove all low physical modes; in particular this one local observable need not span the neutral sector. It is also not a scientific novelty claim, and the elementary triple-product identity itself is standard.

The next useful direction is to test whether a whole class of cancellation-sensitive probes can be controlled by a *relative collective* form that also captures all remaining physical states, or to identify an exact obstruction to such completeness. Do not iterate individual local Rayleigh estimates or use them as a common long-time exponential rate. A genuine Abelian massless comparison must still test the full claimed contraction mechanism, not only the vanishing of (1). The interacting isotropic physical transfer normalization, independent physical scale, collective spectral upper, continuum reconstruction, and all-group extension remain unresolved. All six global continuum gates remain open. No numerical Wilson integrations, numerical tests, formal verification or independent proof review claimed; the Stage53, Stage35 and Stage221 analytic inputs require review.
