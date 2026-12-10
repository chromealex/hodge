# QM-49 — gauge-covariant angular commutator updates and an accelerated physical form comparison

Baseline dffd54e3859223f681d00a6465dfb995e976b306, 2026-12-10. Follow QM-48. We construct an actual Markov operator on the exact Wilson vacuum space using conditional angular updates, with two choices of commutator law. One uses independent Haar proposals and one uses the conditional plaquette commutators of QM-48. The result is a volume-independent physical form comparison at fixed physical time after bounded spectral acceleration. No quantitative gap of the marginal Markov operator is established.

## 1. Conditional angular update

Use the stationary three-slice law pi of (W,U,V) from QM-44/47, with midpoint law nu=Omega^2 dU. Fix W,V and all midpoint links except q. Its conditional density relative to normalized Haar is proportional to exp(beta h dot q), with h the sum of the four spatial staples and two temporal neighbors in the same endpoint convention. Thus |h|<=6. If h!=0 put n=h/|h|, a unit quaternion, and write n^-1 q=cos(theta)+sin(theta) u, u a unit imaginary quaternion. Conditional on theta, u is uniform on S^2 (at the two poles there is no angular variable). Let C have the central law of the commutator of two independent Haar SU(2) elements. Define the update

    q -> n C (n^-1 q) C^-1.

At h=0 take the identity update. This convention is gauge covariant; h=0 is a null event under the positive continuous finite-cutoff path law (fix the spatial exterior and one temporal neighbor; the other neighbor is absolutely continuous, and a specified quaternion is a null set). The map preserves h dot q and Haar exactly, being an orthogonal transformation fixing n. Gauge covariance holds: under endpoints L,R, q and n transform to L q R^-1 and L n R^-1; replace C by R C R^-1, which has the same central law, to obtain L q' R^-1. Inversion symmetry gives reversibility on each angular fibre.

On spherical harmonics of degree l on S^2, conjugation acts in the dimension 2l+1 irreducible of SO(3), lifted to SU(2). Schur averaging and the classical Frobenius identity E chi_d([u,v])=1/d give multiplier (2l+1)^(-2). To derive the identity, average rho(u)rho(v)rho(u)^-1 over u, obtaining chi_d(v) I/d; take the trace after multiplication by rho(v)^-1 and integrate v by character orthogonality. Therefore the conditional angular operator R_q is positive self-adjoint Markov. Let Q_q be projection onto functions of the radial variable theta (and the fixed exterior). Then

    Q_q <= R_q <= Q_q+(I-Q_q)/9,
    (8/9)(I-Q_q) <= I-R_q <= I-Q_q.

The constant 8/9 is exact on degree one for h!=0. At h=0 define Q_q=I. No mixing of the radial variable within a fixed fibre follows. In an Abelian group the conjugation is the identity, so there is no nontrivial angular gap; this is a genuinely nonabelian angular mechanism, not a physical mass theorem.

## 2. Simultaneous updates and use of actual QM-48 witnesses

For an even N>=4 spatial torus, use the six midpoint link colors (i,sum_(j!=i) x_j mod 2), i=1,2,3. Opposite parallel edges of any spatial plaquette differ in parity and adjacent edges have different directions. Thus no plaquette contains two links of a color. For a color c, freeze both temporal neighbors and all other midpoint links. Every link in c has a fixed h and their joint conditional law is exactly a product. Independently update their angular variables with the kernel in section 1. Denote the resulting conditional tensor product by R_c on L^2(pi), and the projection onto all radial variables and the frozen exterior by Q_c. The product angular harmonics diagonalize the conditional product: if any l>0 its multiplier is <=1/9. Hence Q_c<=R_c<=Q_c+(I-Q_c)/9 on the full path space after integrating over the exterior. No factor equal to the number of updated links occurs.

There is an alternative, genuine QM-48-based proposal distribution. In each color choose one pair of plaquettes as in QM-48 with private links in that color: choose the link direction i of the color and a base whose parity in the transverse coordinates is opposite to the color parity. The two private links displaced by each transverse unit vector have the required parity; all other edges of both plaquettes belong to other colors. At fixed exterior of the color and both temporal neighbors their independent tilted conditional laws are exactly those of QM-48. Sample an independent auxiliary pair from those laws (do not use current private-link values), form its commutator, and Haar-centralize it by an independent conjugation. This is a new proposal draw from a genuine conditional Wilson distribution followed by explicit random centralization. The proposal is fixed by the exterior, not by the links currently updated. For every target link in the color, draw TWO independent copies of this centralized commutator and take their product as C in section 1. The central proposal law for C has nonnegative character multipliers because it is the convolution square of a central inverse-symmetric measure. By QM-48 the nontrivial multipliers are <=(1-delta_beta)^2, with delta_beta=1/[64 C2^2(1+6 beta)^2] and C2=3 pi^3 exp(1/2)/2. Centralization ensures covariance at the target endpoints even though the witness base can be elsewhere; no physical parallel transport identity is asserted. Independently draw proposals for all updated targets. The conditional angular estimate now has factor

    c_beta=1-(1-delta_beta)^2>0

in place of 8/9. This variant explicitly uses the actual Wilson conditional witness law. It is not equivalent to multiplying a link by its own configuration's commutator. Both variants leave the same radial functions fixed and are positive self-adjoint Markov contractions. The Haar variant has a stronger angular constant and is useful for the next comparison; the actual-witness variant is a separate admissible construction with the same comparison.

## 3. Exact physical marginal operator

Let J:L^2(nu)->L^2(pi) be the isometry Jf=f(U). Let F condition on W,V, and F_+ condition on V alone. Define on L^2(nu)

    K_C = (1/6) sum_c J* R_c J,
    A_C=I-K_C.

This is a positive self-adjoint Markov contraction K_C, preserving the gauge-invariant sector. Its definition involves the exact conditional path distribution given the midpoint; no efficient sampling implementation or knowledge of Omega is claimed. Since R_c fixes all functions of the frozen endpoint slices, 0<=I-R_c<=I-F. On the full path space also c_* (I-Q_c)<=I-R_c<=I-Q_c, where c_*=8/9 or c_beta for the two choices. Consequently

    c_*/6 sum_c J*(I-Q_c)J <= A_C <= (1/6) sum_c J*(I-Q_c)J,
    0 <= A_C <= J*(I-F)J <= J*(I-F_+)J = I-K^2,

where K is the one-step vacuum Markov operator in QM-44. Under the physical unitary f->Omega f, restricted to invariant f, K corresponds to exp(-a H_a). This proves the requested single-step comparison to a genuine commutator-update operator on the physical vacuum space, for all states, without a volume multiplier or small-coupling assumption. It does not bound A_C from below on vacuum-orthogonal states.

## 4. Bounded acceleration to fixed physical time

Transport A_C to the physical Hilbert space via the above unitary and keep its symbol. Write B=I-exp(-2a H_a). By section 3, 0<=A_C<=B<=I. For any integer n>=1, the function x->nx/(1+nx) is operator monotone on the nonnegative axis: inversion reverses positive definite order and nx/(1+nx)=1-(1+nx)^-1. Thus

    n A_C (I+n A_C)^-1 <= n B (I+n B)^-1 <= I-exp(-2na H_a).

The last inequality is scalar calculus on B, since (1-x)^n<=1/(1+nx) for x in [0,1] (Bernoulli's inequality on (1-x)^-1, with endpoints by continuity). No commutation of A_C and B is used. Because 1-exp(-y)<=min(1,y)<=2y/(1+y),

    I-exp(-2na H_a) >= (1/2) [I-exp(-n A_C)].

In the vacuum space exp(-n A_C)=exp(-n) sum_(k>=0) n^k K_C^k/k! is the Poissonized commutator-update Markov kernel, so this is a bounded collective comparison at fixed physical duration with n chosen so 2na tends to tau>0. The coefficient 1/2 is uniform in N,beta,a; n increases like 1/a. The proof does not claim that this marginal kernel equals independent conditional angular sweeps inside one fixed cylinder.

If gamma_a=inf spectrum of A_C on the physical centered space were >=c a for a positive c uniform in volume, then the resolvent bound yields

    gap(H_a) >= log(1+n gamma_a)/(2na)

and a strictly positive limiting lower log(1+tau c/2)/tau on that trajectory, subject to the actual continuum and volume spectral bridge. No such estimate on gamma_a is proved. In particular a small c_beta in the actual-witness variant alone is not gamma_a. This comparison is an application of standard operator monotonicity, not a new general gap theorem.

## 5. Exact kernel audit: no nonconstant common fixed vectors, but no uniform coercivity

At fixed finite N,beta the path law and midpoint law have strictly positive continuous densities on compact product spaces, hence equivalent to product Haar with bounded densities for that fixed cutoff. If <f,A_C f>=0, the positive conditional lower in section 3 implies Jf=Q_c Jf for each color. Fix a link q of a color; by Fubini, for almost every choice of all other midpoint links, f as a function of q is radial around n=h/|h| for almost every pair of temporal neighbor slices. This follows by conditioning the remaining same-color radial and angular coordinates; Q_c-invariance implies invariance under the separate rotation at q. The conditional endpoint law is equivalent to Haar; h=h_sp+v+w where v,w independently vary in the sense of support over SU(2), not necessarily independent in law. The possible nonzero h fill an open subset of R^4 (sums of two unit vectors fill the ball of radius 2), so axes n cannot be supported on a single antipodal pair. More explicitly the set of endpoints with h collinear to any fixed n has Haar measure zero, by fixing v and intersecting the unit sphere for w with an affine line. We may choose two nonparallel axes from the full-measure invariance set for that exterior.

A Haar-L^2 function radial about each of two nonparallel axes on S^3 is constant. Indeed it is invariant under both SO(3) stabilizers in SO(4), in the sense of the strongly continuous unitary action. In an orthonormal basis with the first axis e1 and second cos(alpha)e1+sin(alpha)e2, sin(alpha)!=0, the first stabilizer has Lie generators E23,E24,E34, and the second contains the rotations between -sin(alpha)e1+cos(alpha)e2 and e3,e4. Their Lie algebra therefore contains E13,E14 and, by commutators, E12, hence all so(4). The closure of the generated subgroup contains SO(4), which acts transitively on S^3. Haar averaging then proves constancy in L^2. The same argument works for each link outside a null set of exteriors. Thus f is independent of every midpoint coordinate, and finite-product Haar conditional expectations show it is constant globally. So ker A_C consists of constants, also in the physical invariant sector, at every finite cutoff.

This is qualitative ergodicity only. The argument gives no quantitative control as n axes become concentrated near a common direction under the actual low-temperature path law. Trivial kernel does not imply a positive uniform lower on the rest of the spectrum. In particular one cannot replace the marginal angular variance by the full conditional variance with a constant obtained from the fibre harmonic spectrum alone: every nonconstant function of theta has zero angular defect at fixed exterior. Even the U(1) filter is insufficient evidence of mass; the actual spatial correlations and slowly varying radial degrees remain. The next acceptance target is quantitative coercivity for the averaged angular projections J*(I-Q_c)J on the actual physical vacuum space, on a physical rather than microscopic scale. No BP, IR, SSC or continuum gate closure.

## 6. Prior art and controls

The Haar commutator formula is classical, see M. Magee and D. Puder, Surface Words are Determined by Word Measures on Groups, arXiv:1902.04873, abstract (https://arxiv.org/abs/1902.04873), inspected. The degree-l spherical harmonic SO(3) decomposition is standard, see Oxford lecture notes Representations of the full rotation group, indexed page 2 excerpt (https://www2.physics.ox.ac.uk/sites/default/files/page/2011/10/31/full-rotation-group-45882.pdf). The conditional rotation is related to staple-aligned updates and is not claimed to be a novel general Monte Carlo algorithm. Standard tools include Schur averaging, tensor products, conditional expectation, and resolvent operator monotonicity. Candidate increment is the exact vacuum marginal comparison with these specified angular commutator updates, its acceleration and qualitative kernel audit, including the actual QM-48 conditional witness proposal. No exhaustive prior-art audit, priority claim, or independent review.

Executed 37822 deterministic JS controls: 18000 quaternion action-preservation, inversion and gauge-covariance checks, 7560 color geometry checks, 6256 angular multiplier/tensor and noncommuting 2x2 resolvent comparisons, 6006 scalar acceleration checks. These are algebra and finite matrix diagnostics, not SU(2) vacuum simulations, analytic proof verification or a computation of gamma_a. The test samples unit quaternions by normalizing cube-distributed vectors for algebra identities only; they are not Haar samples. Companion qm49-test.mjs reproduces the controls. Full repository suite not run.
