# Stage 148 — exact vacuum transport, a quasilocal metric, and physical winding-band separation

Scope: actual finite periodic spatial continuous-time SU(2) Hamiltonian K=A-2tM of Stages43–45, extents >=5, single odd direction i of length L>=5, real 0<=t<=10^-6. Return to the PHYSICAL Hamiltonian after Stage147's disconnected auxiliary-square obstruction. Construct an exact gauge-equivariant transport of Haar to the actual vacuum probability using a convergent connected expansion, and derive an actual physical spectral comparison uniform in transverse area with sufficient real scale L^-1/2. This does not establish a fixed-t length-uniform winding separation, weak coupling or the continuum mass gap. Independent analytic review required.

## 1. A local solution of the vacuum transport equation

Let F(t) denote the Stage45 zero-Haar-mean logarithm of the actual positive vacuum, mu_t=e^(2F(t)) Haar/Z(t). Its ground-transformed dimensionless Hamiltonian is H_t=A-2 grad F(t) dot grad, whose form is the actual vacuum gradient energy. All raw links are S^3 with round metric. The physical energies relative to vacuum are the eigenvalues of H_t divided by 2 kappa. Write Q0 for removal of the constant Haar coefficient in the following scalar function equation (not the winding complement).

Seek the real gauge- and center-invariant zero-Haar-mean scalar g(t) solving
    H_t g(t)=2 (F'(t)-E_mu_t F'(t)).
Then v(t)=grad g(t) is a vector field with
    partial_t mu_t + div(mu_t v(t))=0,
where the density and divergence use normalized product Haar. Indeed the weighted divergence of grad g is Delta g+2 grad F dot grad g=-H_t g. The constant in the equation follows by integration against the actual mu_t.

There is a direct constructive solution with uniform local bounds. Use the Stage45 bilinear map B(f,g)=A^-1 Q0 (grad f dot grad g), whose absolute Fourier row majorant is <=||f||_*||g||_*/2. Solve the linear equation
    g=2 A^-1 F'(t)+2 B(F(t),g).
Since nonconstant gauge-and-center invariant labels have Casimir >=12, the source norm is <=||F'(t)||_*/6. Stage45's convergent absolute coefficient row series gives, at absolute radius s with x=128s/3,
    ||F'||_(absolute,s) <=(64/3)/(1-x)^2,
    ||F||_(absolute,s)<=rho(s)<=x.
The derivative majorant follows by summing j x^(j-1) for the order-j vacuum terms (coefficient a0=64/3). Thus the Neumann expansion of the linear equation converges in absolute declared row norm with
    ||g||_(absolute,s) <= (32/9)/(1-128s/3)^3 = G(s).
These are coefficientwise upper bounds, not a comparison of the whole density with Haar. The constant removed by Q0 is restored automatically: the resulting equation H_t g=2F'+constant, integrated against mu_t, gives the required constant exactly. The series is real for real t and preserves gauge and center symmetries.

At order j>=0 every g coefficient has a declaration of a connected union of at most j+1 original faces. In the source F' this follows from Stage45; in every application of B a nonzero contraction is on a common active raw link, so the two declared unions connect. A^-1 and Haar projections introduce no links. The total label sum in a term is <=4(j+1), which also makes all fixed-order derivatives converge at fixed lattice on smaller disks. In particular g and v are smooth in group variables and continuous in t on the stated interval. At zero,
    F'(0)=M/6, A M=12 M, g(0)=M/36.

## 2. Exact equivariant transport and spatially weighted Jacobian

Solve the nonautonomous ordinary differential equation on the compact product group manifold
    d Phi_t(U)/dt = v(t,Phi_t(U)),  Phi_0(U)=U.
Smoothness gives an actual diffeomorphism at finite lattice for the entire interval, with inverse from the reversed time flow. The continuity equation proves Phi_t pushes normalized Haar exactly to mu_t: differentiate the pulled-back density volume form using the Jacobian equation, or use uniqueness of smooth transport along characteristics. Since g is gauge and center invariant and these group actions are product isometries, v is equivariant; uniqueness of the ODE gives equivariance of Phi_t. Thus pullback by Phi_t is a unitary from the actual vacuum Hilbert space to Haar preserving every gauge/center sector. In particular it sends the constant ground-state function to the constant. This is not a vacuum-density perturbation at fixed global volume.

Use the raw-link conflict graph of Stage128 (two links adjacent if on a common face). At any point compare tangent spaces of each raw S^3 along its trajectory by parallel transport, a block-diagonal isometry. The Hessian B_t=Hess g(t) in these frames is real symmetric and has the usual operator norm <=G(t)<4 for t<=10^-6 by the Stage45 nuclear derivative row bound. Also its matrix of block operator sup norms has weighted row AND column sum (weight 2^dist(e,f)) at most 2 G(2t)<8. Indeed an order-j declared support has conflict diameter at most j+1; the extra weight is bounded by 2^(j+1), and the underlying absolute Hessian rows are bounded by the declared Fourier row norm. Symmetry gives columns. The product manifold connection has no off-link components; parallel transports only change the orthonormal block frames, not these bounds. At t<=10^-6, the rational bound G(2t)<4 holds. The speed at each raw link is <=G(t)/4<=1, since the nonconstant invariant labels have total label >=4 (Stage45).

Let J_t be the derivative of Phi_t expressed in the parallel transported frames, with J_0=I. The variational equation is dJ_t/dt=B_t J_t; it follows by covariant differentiation of the flow with the torsion-free round connection. For a block matrix define the norm as the maximum of its row and column sums of block norms with distance weight 2^dist. Triangle inequality for graph distance makes this norm submultiplicative. The preceding row estimate is uniform over all trajectories, so the integral equation and its inverse equation imply
    ||J_t||_weighted, ||J_t^-1||_weighted <= exp(8t),
    ||J_t-I||_weighted, ||J_t^-1-I||_weighted <= exp(8t)-1.
These bounds also hold with sup norms of blocks over initial configurations inside the sums, by using the common coefficientwise majorants in the iterated time integrals. In unweighted operator norm the same inequalities hold with 4t in place of 8t (or use the symmetric Hessian bound directly). Hence the pulled-back form has exact metric
    G_t(U)=J_t(U)^-1 J_t(U)^-T,
    q_t(u)=int <grad u,G_t grad u> dHaar.
Here u=f o Phi_t, and the formula follows from grad u=J_t^T grad f(Phi_t(U)), with the measure change exact. This is a quadratic form in FIRST derivatives of the transformed physical state, with no additive vacuum potential. Its associated operator is unitarily equivalent to H_t by the actual flow, not a truncation. All form domains are the usual first Sobolev domains at fixed lattice; smooth approximation and equivariance give the closed physical forms.

The weighted block norm of G_t-I is <=exp(16t)-1<=17t. For example expand (J^-1-I)(J^-T-I) plus the two linear terms. In particular each off-link block is <=17t 2^-dist, and truncating blocks beyond distance R has ordinary row and column sum <=17t 2^-R. This is exponential spatial decay of the exact pulled-back metric, uniform in every spatial extent. It is not a claim that the metric's coefficients depend ONLY on nearby raw variables, nor a proof of an infinite-volume unitary flow. The unweighted operator comparison gives
    exp(-8t) A <= H_t in transported coordinates <= exp(8t) A
as forms, since singular values of J and its inverse are bounded by exp(4t). Thus all actual finite-volume ordered physical eigenvalues in a given center sector are comparable to the corresponding free ones by these factors. That multiplicative estimate alone would still lose O(Lt) near an extensive winding energy.

## 3. Uniform quadratic metric remainder

For a stronger physical winding comparison, control the first-order metric term. At radius r=1/1000 the absolute bound G(r)<5; hence for real 0<=s<=10^-6 the absolute nonconstant-in-s coefficient tail of g relative to g(0) is <=5 s/r=5000 s (in the Stage45 row norm). This bounds its Hessian operator norm. We must also compare Hess g(0) at Phi_s(U) in the parallel frames to its value at U. Since g(0)=M/36, each face function is the scalar part of a product of four unit quaternions or inverses. Its covariant Hessian on one link twice is minus its value times the round metric (linear ambient coordinate); mixed link Hessians are bilinear products of the two tangent quaternions and the other unit factors. Under parallel transport along the flow every unit quaternion changes at speed <=1, and the ambient derivative of a parallel unit tangent on S^3 has norm <=1 as well, from the sphere second fundamental form. Inversion is an ambient orthogonal linear map on quaternions. Each Hessian block of a single face thus changes at speed at most four, including the same-link case. A raw link meets four faces, each with four links; dividing by 36 gives an unweighted block row and column difference bounded by 16s (a deliberately loose bound). Consequently
    ||B_s - B_0|| <=5016 s, B_0=Hess(M/36)(U).
Use K_s=J_s^-1 (here only a Jacobian inverse, NOT the original Hamiltonian K). Then K'_s=-K_s B_s and the metric derivative is
    G'_s=-2 K_s B_s K_s^T.
With ||K_s||<=exp(4s)<=1/(1-4s), ||K_s-I||<=5s, ||B_0||<=4, the triangle inequality gives
    ||G'_s+2B_0||
       <=2*5016 s/(1-4s)^2 +40s(1/(1-4s)+1).
Integrate from zero to t, bound the rational factors at t=10^-6, to obtain the outward budget
    ||G_t-I+2t Hess(M/36)|| <=12000 t².                 (1)
This is a pointwise operator-norm estimate independent of spatial volume; the constants are conservative. Thus on every physical state in transported Haar coordinates,
    q_t(u)=<u,A u> + t v_1(u) + r_t(u),
    v_1(u)=-(1/18) int Hess M(grad conjugate u,grad u) dHaar,
    |r_t(u)|<=12000t² <u,A u>.
No expansions of a full extensive Hamiltonian in bounded operator norm are involved.

## 4. Clean-face form estimate for all physical odd states

Write N=A-3L on the single odd physical sector; N>=0 by Stage59, with kernel the complete straight winding space P0 of rank A_perp=V/L and complement N>=6 (Stages123–124). All statements below are in the fixed Haar space reached by the exact transport. For a face p let P_p be the local label projection onto all-zero or one longitudinal fundamental and three zero labels; let Q_p=I-P_p. On each clean label block the gauge/center preserving projection is diagonal in raw representation labels. Define q_p(f)=sum_(e in p)||grad_e f||_Haar². The face form v_p of v_1 satisfies
    |v_p(f,g)| <=(2/9) sqrt(q_p(f) q_p(g)).
Indeed the Hessian of its half trace has each tangent block norm <=1 by the same quaternion/sphere argument as section3, so its full four-link block operator norm <=4. The factor 1/18 yields 2/9. Under each individual link center flip its Hessian form coefficient has the face parity, and invariant differentiation preserves the sign parity of the input. Both clean input and clean output have at most one occupied face link, so toggling all four parities cannot connect two clean patterns. Hence v_p(P_p f,P_p f)=0. These statements hold for arbitrary physical intertwiner components; P_p commutes with the free derivatives' representation labels.

To control the sum over dirty faces choose one odd edge per longitudinal plane and flag as in Stage132. On an input label pattern let E=N(n), B the number of flags. Then 3B<=E, and total Casimir on flagged edges is <=2E, since at most three allocated units per flagged chosen edge are added to their excess. Any dirty face contains a flag; there are at most 4B such faces. The flagged-edge energy in those faces is counted at most four times, costing <=8E. The unflagged-edge energy is at most three per edge and at most four edges per dirty face, costing <=12*4B<=16E. Thus summing the dirty-face kinetic form over all label blocks proves
    sum_p q_p(Q_p u)<=24 <u,N u>.
Also sum_p q_p(P_p u)<=4 <u,A u>, because each raw link meets four faces and the clean projections only remove labels. Use Cauchy-Schwarz across faces, the zero clean-clean term and the bilinear norm bound to get
    |v_1(u)| <=(2/9)[24 <N> +2 sqrt(96 <A><N>)].
For normalized u set E=<N>, <A>=3L+E. Using sqrt(96)*4/9<5, and sqrt(3L+E)<=sqrt(3L)+sqrt(E), this implies
    |v_1(u)| <=11 E+9 sqrt(L E).
In particular on P0 the first-order form vanishes exactly. This controls every high spin and every possible defect pattern, without treating the interacting winding states as bare ones. Combining with (1) and Young's inequality 9t sqrt(L E)<=E/4+81Lt² yields, for normalized u,
    q_t(u) >=3L+(3/4-11t-12000t²) E -(81+36000)Lt²
            >=3L+E/2-36100Lt².
On the free straight span P0 the upper is q_t(u)<=3L+36000Lt². The relative E coefficient is >1/2 on t<=10^-6. This is a physical FORM comparison after an actual exact vacuum transport; it has no error proportional to the transverse area. It is not a local conditional projection estimate and does not rely on the nonlocal squared operator.

## 5. Actual spectral consequence

Let z_j be the increasing dimensionless excitation eigenvalues of the actual H_t in this odd sector, with multiplicity. The exact transport preserves this sector and compact resolvent. By the min-max principle applied to the preceding forms and P0 of rank A_perp,
    z_1>=3L-36100Lt²,
    z_(A_perp)<=3L+36000Lt²,
    z_(A_perp+1)>=3L+3-36100Lt².
The lower on the next eigenvalue uses N>=6 on the Haar orthogonal complement of P0, not an assertion that the exact interacting eigenvectors equal transported bare states. Therefore the ACTUAL physical winding-band separation in dimensionless units obeys
    Delta_band>=max(0,3-72100Lt²).                     (2)
In Hamiltonian units divide by 2 kappa. At zero coupling the exact gap between the two free groups is six; (2) is a deliberately conservative lower. A positive RHS certifies an isolated lowest group of exactly A_perp eigenvalues. The sufficient scale is O(L^-1/2) independently of the transverse area, in contrast to Stage124's O(L^-1) transverse-uniform analytic disk, and unlike the volume-dependent finite-order normal forms of Stages132–134. The estimate is real, not a uniform complex analytic radius. The explicit small t restriction and the condition on Lt² must both hold. Stage136's lower for the bottom energy alone is numerically stronger; the new content is the exact vacuum transport, its weighted metric bound, and the physical min-max separation in this regime. At fixed nonzero t as L grows the gap lower becomes trivial.

## 6. Implementation and remaining obligations

winding-vacuum-transport.mjs computes exact rational source and Jacobian majorants, metric Taylor budgets, flag counting and the physical spectral inequalities. A finite matrix example checks the inverse metric algebra, and finite parity tests verify the clean label exclusion. These are arithmetic/geometry diagnostics; they do not solve the full flow numerically or independently verify the analytic transport and form argument.

The exact quasilocal form avoids the transverse-disconnected second-order obstruction of the auxiliary square. It does not by itself establish an all-order connected expansion of the dressed winding spectral background. The term proportional to Lt² in (2) remains extensive and prevents fixed-coupling longitudinal separation. The next obligation is to remove this error relative to a genuinely dressed string background, using the exact metric rather than an auxiliary squared operator. No weak-spatial-coupling result, continuum existence, running scale, or isotropic Wilson continuum equivalence has been proved. No external novelty or formal verification claim.
