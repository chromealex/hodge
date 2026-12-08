# Stage 144 — exact quadratic background of the actual squared-window spectral group

Scope: actual Stage45 vacuum of the fixed-spatial continuous-time SU(2) Hamiltonian, extents >=5, single odd direction i, L>=16. Study the AUXILIARY square operator of Stages140–143, at the Stage143 lower center b(t)=3-1700t². Identify its actual lowest spectral group's second coefficient by an unrestricted first-order minimization, and give a complex coefficient-space Schur estimate uniform in transverse area and window shape at fixed L. The sufficient radius shrinks as L^-2. This does not give a fixed-coupling centered complement gap, a gap of the physical Hamiltonian, or a continuum theorem. Independent analytic review required.

## 1. Operator and its free comparison

Use H_l=A_l+D_l(t) from Stage136 in the actual vacuum space L2(mu_t), on the physical single-odd sector. Let w be any normalized nonnegative real cyclic weights supported on a proper consecutive window of r layers, 1<=r<L, positive inside. Let s2=sum w_j², d2=sum (w_(j+1)-w_j)², k=sum w_j w_(j+1)/s2=1-d2/(2s2), so 0<=k<1. Set c_lm=sum_a w_(l-a) w_(m-a)/s2. These coefficients are real symmetric, in [0,1], with diagonal 1 and each row sum 1/s2<=L. Put K_l(t)=H_l-b(t), b(t)=3-1700t². The actual closed form is
    D(f)=sum_a ||sum_l w_(l-a) K_l(t) f||²/s2.
Its associated selfadjoint nonnegative operator for real t is denoted T(t); on smooth physical functions T(t)=sum_lm c_lm K_l(t) K_m(t), with the symmetric coefficients making the formal expression selfadjoint in mu_t. At each finite lattice it is elliptic of order four: its leading symbol is the sum of the squares of the nonnegative weighted layer kinetic symbols, and the sum of the weighted symbols is the full elliptic kinetic symbol. The Cauchy inequality gives a positive full-symbol lower at fixed lattice. The form domain is the second Sobolev domain by the argument of Stage142, and smooth coefficients and elliptic regularity give compact resolvent and smooth eigenvectors. Under the unitary multiplication by the normalized vacuum, the actual operator has common fourth Sobolev domain locally in t; smooth lower-order coefficients vary analytically at fixed lattice. These statements require no uniform Sobolev constants in volume.

Write n_l=A_l-3 on the raw globally longitudinal-plane-odd space; these operators are nonnegative diagonal free layer Casimirs shifted by their minimum. On each physical label pattern n, denote N=sum n_l=C(n)-3L and F_w=sum_lm c_lm n_l n_m (here F_w is a free eigenvalue, not the log vacuum F). Thus T(0)=T0 is diagonal with eigenvalue F_w. Stage140 gives
    F_w>=sum_l n_l²>=3N,   F_w>=N²/(L s2)>=N²/L.
The second inequality follows by Cauchy from the sum of the window residuals, and s2<=1. By Stage124 the physical straight band P0 has rank A_perp=V/L, N=0, and on its full complement N>=6. Hence F_w>=18 there. In particular
    C(n)²=(3L+N)² <=18L²+2N² <=19L²(1+F_w)
for L>=2. This estimate and all free comparisons are independent of transverse area and the chosen window. They include arbitrarily large spins, not just simple paths.

## 2. Uniform coefficient-space perturbation of the fourth-order operator

We use the absolute sum of nuclear Peter-Weyl coefficient norms, as in Stage45/47. Keep the individual order contributions to the actual vacuum log F(t) and their declared face occurrences. Write x=128|t|/3, a=64|t|/3. At order j>=1 the row majorant is a x^(j-1), with the power of |t| already included. A representation label m in an order-j vacuum term has total label sum <=4j, by fundamental fusion and induction in the Stage45 recursion. Thus C(m)<=16j²+8j<=24j². In particular, if a product of an input label n with this term has output label n', then
    C(n')<=2 C(n)+2 C(m)<=2 C(n)+48j².
This follows edgewise from n'_e<=n_e+m_e and the quadratic Casimir formula. Differentiation does not change the labels.

For a fixed input coefficient component f_n of nuclear norm a(f_n), Stage47's derivative/product estimate, summed over all disjoint layers (not a maximum per layer), bounds the sum of the absolute order-j drift norms by
    (a x^(j-1)/2) C(n) a(f_n).
The argument is exactly the per-link gradient row estimate of Stage45 (nonconstant invariant vacuum terms have total label >=4) and C(n)>=3 sum n_e. In the physical odd sector C(n)>=3L>=48. Using the output Casimir bound above, for |t|<=10^-6, x<=1/16, sum over all individual contributions and all layers to obtain
    sum_l ||D_l f_n||_Fourier <=12 |t| C(n) a(f_n),
    sum_l ||A D_l f_n||_Fourier <=48 |t| C(n)² a(f_n).
For the second inequality the majorant is (32/3)|t| C(n)² times sum_(j>=1)(2+j²)x^(j-1); the series equals 2/(1-x)+(1+x)/(1-x)^3<4. For the first use (32/3)/(1-x)<12. Both inequalities hold also for absolute sums of all individual output labels, not just after cancellations. This matters when composing the drift. All estimates are complex coefficient estimates, not statements of selfadjointness for complex t.

Set h=1700t² so K_l=n_l+D_l+h. Expand T-T0 on the common Fourier kinetic-square domain sum_n (1+C(n)²)a(f_n)<infinity. All D_l preserve the plane sign sectors and the physical gauge sector. Because c_lm are in [0,1] and free n_l nonnegative, the two ordered linear terms involving n_l D_m and D_l n_m have combined coefficient norm at most 60 |t| C(n)² a(f_n), by the preceding estimates. The double drift is at most 576 |t|² C(n)² a(f_n), by applying the first drift bound to each output component of the second bound. Row sums <=L control the h terms: the two h n terms are at most 1134 |t|² C(n)² a(f_n), using L<=C(n)/3. The two h D terms are at most 13600 |t|³ C(n)² a(f_n); the h² term is at most 322000 |t|^4 C(n)² a(f_n). The sum gives
    ||(T(t)-T0) f||_Fourier <=64 |t| ||A² f||_Fourier
on this domain, where A is the full free Casimir, for |t|<=10^-6. In particular if B(t)=T(t)-T0,
    ||B(t)(T0+1)^(-1)||_Fourier <=1216 L² |t|.          (1)
The bounds use only the actual analytic Stage45 vacuum series and its face locality, not a global density comparison. They are independent of s2 and of transverse area. The domain of T0 equals the stated kinetic-square coefficient domain at fixed lattice because F_w>=N²/L, F_w<=N² and C=3L+N. The differential expression defines an analytic map from this domain to the coefficient space by absolute local series convergence on smaller disks. At fixed lattice smooth eigenfunctions of the real elliptic operator and their ratios by the smooth positive vacuum lie in the domain, by weighted Peter-Weyl Cauchy-Schwarz as in Stage47, now with two additional derivatives. Conversely domain functions have uniformly convergent invariant derivatives through order four, using the representation derivative bound and C(n)². Hence the coefficient resolvent/eigen-equation represents the actual real operator on its smooth eigenfunctions. No uniform norm equivalence with L2(mu_t) is asserted.

## 3. Transverse-uniform Schur estimate and actual low rank

Choose R=1/(100000 L²), u=|t|/R. On |t|<=R the relative norm in (1) is at most delta=1216/100000<1/50. For |z|<=4 the free complement inverse on Q=I-P0 satisfies
    ||(T0+1)_Q (T0_Q-z)^(-1)||<=2
because F_w>=18 there. Thus the exact high inverse for T(t)-z exists on the coefficient domain, with energy-weighted norm <=2/(1-2delta). The Schur correction on P=P0 is
    G(t,z)=P B P-P B Q (Q(T(t)-z)Q)^(-1) Q B P.
It is analytic on the stated polydisk and satisfies
    ||G(t,z)||<=delta/(1-2delta)<1.
On the straight basis the coefficient norm is a common multiple of the absolute coordinate sum (distinct tensor labels and equal nuclear norm by translation), so this is a genuine induced matrix norm uniform in its rank. The first coefficient in t is zero, since K_a(0)P=0 and T is a sum of squares. This can equally be checked by the formal differential expansion T'(0)=sum c_lm(n_l D_(m,1)+D_(l,1)n_m); its P-P compression is zero. Thus G(0,z)=0 and its order-one coefficient vanishes for all z.

On the full contour |z|=4 the free resolvent weighted by T0+1 has norm <=2, including P0. By (1) the full actual coefficient resolvent exists there. It has finite rank Riesz group of dimension A_perp continued from zero, by norm-continuous resolvent homotopy at fixed lattice. For real t the actual nonnegative elliptic selfadjoint operator has no eigenvalue on the contour (its eigenfunctions belong to the coefficient domain). Its eigenvalues vary continuously at fixed lattice by common-domain elliptic perturbation under the actual vacuum unitary, or by the selfadjoint form min-max with fixed-volume bounded coefficient changes. Hence the actual number below 4 remains exactly A_perp from t=0. No assertion about a complex selfadjoint spectrum is needed. The eigenvalues in that group solve -z I+G(t,z)=0. Cauchy's estimate on the t disk and vanishing orders zero and one give
    0<=z<=u²/(1-u) for real t with u<1,
using the root equation and the absolute matrix norm. All other actual eigenvalues are >=4. The value 4 is deliberately below the free threshold 18 and is a sufficient separator for this auxiliary operator only.

## 4. Exact collective quadratic background

Stage140 computed a leading variational minimum. We now identify it with the ACTUAL second Schur coefficient. At each fixed lattice the actual operator is unitarily identified with Haar for real t by multiplication by the normalized vacuum; the isolated zero group is analytic at t=0. For a bare vector f in P0, nonnegativity, the vanishing free residual and the first-order expansion imply that the order-two effective quadratic form is
    inf_v (1/s2) sum_a || sum_l w_(l-a) (n_l v+D_(l,1) f) ||_Haar².
The center shift h has order two and cannot contribute here. In the Haar-unitary coordinates the common first derivative of the vacuum multiplication adds the free defect map applied to F1 f, and so is absorbed by the unrestricted correction v. To justify the infimum, expand the actual quadratic form on f+t v at fixed lattice. The free complementary quadratic term is <v,T0 v>, with T0>=18 on Q. Completing the square gives the second-order Schur form, with minimizer -T0_Q^-1 Q T'(0) f in Haar-unitary coordinates. All explicit correction vectors below are smooth and physical, so the infimum is attained in the operator domain. An analytic similarity equal to identity at t=0 does not change the leading reduced matrix when its constant and linear terms vanish; equivalently the original-coordinate Schur coefficient follows by solving its Q equation to first order. This identifies the computed second coefficient with [t²]G(t,0), not merely with eigenvalue slopes of an assumed effective model.

For each incident face, Stage123/125's two orthogonal fusion channels have squared norms 1/16 and 3/16, source/target layer excesses (d_s,d_t)=(3,3),(11,3), and drift coefficient d=-1,1/3. Only the source layer receives its drift. Different (line,face,channel) blocks are orthogonal by parity and labels, as in Stage137. For a source and target weight p,q the channel residual coefficient is (d_s p+d_t q)v+d p. The exact unrestricted least-squares minimum over v, divided by s2 and summed over window starts, is
    d² d_t² (1-k²)/(d_s²+d_t²+2 d_s d_t k),
at v=-d(d_s+d_t k)/(d_s²+d_t²+2d_s d_t k).
All other free label components have no requests and cannot reduce the minimum. The minimizer is physical because these components arise by free fusion projection of invariant loop products. Summing four faces per link, the scalar coefficient per link is
    c(k)=(1-k)/8 + (3/4)(1-k²)/(130+66k).
In particular, writing D=d2/s2=2(1-k),
    D/16 <= c(k) <= (13/196)D.
The first term alone gives the lower; evaluating at the actual global Hamiltonian first-order lift (Stage125) gives the upper, as in Stage140. Thus the second Schur coefficient is EXACTLY L c(k) times identity on P0, by the orthogonality also for arbitrary straight superpositions and polarization. It is positive for every proper window, and of order r^-2 for the squared tent weights of Stage140. This is the genuine quadratic collective background of the auxiliary squared operator. It is not the physical string tension or the true full finite-coupling background.

## 5. Uniform transverse remainder around the quadratic center

On |z|<=4 write G(t,z)=sum_(n>=2) (t/R)^n G_n(z) with ||G_n(z)||<=1 by the preceding analytic norm bound and Cauchy's estimate. In particular G_2(0)=R² L c(k) I. For |z|<4 the same Cauchy argument on the z disk gives
    ||G_2(z)-G_2(0)||<=|z|/(4-|z|).
For real 0<=t<=R/4, all low roots satisfy |z|<=u²/(1-u)<=1/12. Therefore
    ||G(t,z)-t² L c(k)I||
       <=u³/(1-u)+u² |z|/(4-|z|) <=4u³.
Applying the root equation shows for each of the actual lowest A_perp eigenvalues
    |lambda_j(T(t))-L c(k)t²|<=4(t/R)^3, j=1,...,A_perp.       (2)
This explicit all-order remainder is independent of transverse area and of the window weights. It is a bound for the actual spectral group, not just a Taylor expansion with unspecified volume dependence. Together with the upper u²/(1-u) on this group and the lower 4 on the rest, it certifies an isolated auxiliary group with separation at least 4-u²/(1-u)>3 on t<=R/4. But R shrinks as L^-2; (2) supplies no positive sufficient interval for fixed coupling as L grows. Also a gap of T need not imply a gap of the physical H: T measures weighted squared residuals, not an additive excitation energy; its lower spectrum can differ from H. The result cannot be inserted into Stage143 to claim a physical centered complement bound.

## 6. Implementation and remaining obligation

winding-square-background.mjs computes exact rational window autocorrelation, two-channel minimum, a volume-uniform relative coefficient-space budget at fixed L, and actual spectral-window remainder. It checks the completing-square identity and free convolution bounds on finite examples. The implementation limits profile length to 4096 for materialization; analytical estimates have no such limit.

The new statement converts Stage140's leading variational coefficient into an actual spectral coefficient with a controlled transverse-uniform remainder, while exposing the poor longitudinal radius from the free kinetic comparison (1). It does not solve the original fixed-t background subtraction problem; in particular this is not a convergent uniform block diagonalization. Next: seek a representation that controls the higher-order perturbation relative to the dressed rather than total kinetic energy (or a different approach to the physical sector), without inferring the physical mass gap from auxiliary spectra. No neutral continuum mass gap, weak coupling, continuum existence, running scale or equivalence to the isotropic Wilson continuum has been established. Independent analytic review required; no novelty or formal verification claim.
