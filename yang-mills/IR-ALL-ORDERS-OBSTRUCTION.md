# Direct IR attempt — an all-orders scalar ultraviolet obstruction

Baseline 500c219fc68b00199b6082ffe068c24e37d7a84c. 2026-12-09.
We attempted to extract the missing strict infrared inequality from the short-distance information of the externally constructed continuum family. No such inequality was obtained. This note gives a stronger negative control than IR-INVESTIGATION.md: ONE pair of positive relativistic spectral measures has the same scalar short-distance covariance to every algebraic order, rather than a different pair for each prescribed order. It is not a Wilson Yang–Mills construction, a counterexample to the full Yang–Mills axioms/identities, or a new mass-gap milestone.

## 1. Why test the all-orders inference?

The independent November 10 assessment of the October construction explicitly leaves the mass gap open (https://alexisdpc.github.io/yang-mills/references/assessment-1-2026-11-10.pdf). The November 4 successor's public README reports all-orders perturbative matching of correlations and OPE coefficients to a prescribed MS-bar scheme, but explicitly excludes the infrared gap from its conclusions (https://github.com/yang-mills-group/OpenAI-YM-20261104/blob/main/README.md). We have not independently reproduced either formal proof or adopted the second as covered by the first assessment.

The December 8 version 4 of Bhattacharjee et al., Proof of the Yang–Mills Mass Gap from a Finite-Volume Bound (https://www.preprints.org/manuscript/202611.1282), also explicitly leaves its weak-coupling bound open. Its abstract reports growth of pressure in a fixed box as coupling weakens; that is not a statement that pressure diverges on our actual tuned family of refining boxes. The public README of https://github.com/anaxia-research/4Y-M distinguishes the proved finite spectral algebra and free-field comparisons from the open matched-level closure beyond its strong-coupling range. We checked these public statements, not the full version-4 analytic proof.

A tempting alternative is that sufficiently complete *scalar two-point* UV asymptotics might force the absence of an arbitrarily light spectral tail by positivity. Our earlier IR-INVESTIGATION only matched a prescribed finite number of terms. The construction below rules out that scalar inference even with a fixed pair whose difference is smaller than every power of the distance. It does NOT match the full interacting hierarchy, all-field Ward identities, all OPE coefficients, or the Wilson origin. In particular it is not a counterexample to the external all-fields matching theorem or to the existence of the Yang–Mills gap.

## 2. A signed density with all the required moments zero and a positive low-mass component

Use dimensionless mass-squared variable s in fixed reference units. Set

    g(s)=s^2 1_(0,1/2)(s),
    m_0=int g(s) ds=1/24,
    w_0(s)=g(s)-m_0 1_[1,2](s).

Thus int w_0=0. We construct a signed locally integrable function w on [0,infinity) with these properties:

    w=g on (0,1/2),
    int |w(s)| s^j (1+|log s|) ds < infinity for every integer j>=0,
    int w(s) ds=0,
    int s^j w(s) ds=int s^j log(s) w(s) ds=0 for every integer j>=1.  (1)

The high-mass part is built on disjoint intervals so that the resulting spectral densities remain positive when added to a common positive ultraviolet background.

For each j>=1, on [1,2] consider the functions

    1, t^m, t^m log t (m=1,...,j).

They are linearly independent: a linear relation on this interval extends by real analyticity to t>0. Divide by the highest power and send t to infinity, first eliminating its log coefficient and then its constant coefficient. Iterate downwards and finally eliminate the constant. Their finite Gram matrix for Lebesgue measure is positive definite.

Hence there exist bounded real functions f_j and h_j on [1,2] (finite linear combinations of that family) whose integrals against all the functions of lower index vanish, including the constant, and such that

    int t^j f_j=1,       int t^j log(t) f_j=0,
    int t^j h_j=0,       int t^j log(t) h_j=1.

Here and below integrals of these functions are over [1,2]. Assume w^(j-1)=w_0+q_1+...+q_(j-1) has been constructed with compact support. Put

    A_j=-int s^j w^(j-1)(s) ds,
    B_j=-int s^j log(s) w^(j-1)(s) ds.

The log integrals at zero converge because w_0=g there. For a parameter S>0 define, with zero outside [S,2S],

    q_(j,S)(s)=S^(-j-1)[A_j f_j(s/S)
                          +(B_j-A_j log S) h_j(s/S)].

Changing variables s=S t proves that the two moments at index j of q_(j,S) are exactly A_j,B_j. Every lower moment required by (1) is zero, since both the log term from log S and the log term from log t have zero integrals against lower powers. The mass moment is zero as well.

For each fixed m<j its absolute weighted moment satisfies

    int |q_(j,S)| s^m (1+|log s|) ds
           <= C_(j,m) S^(m-j) (1+log S)^2 ->0

as S->infinity. The constants are finite and depend on A_j,B_j and the fixed functions, not on S. Its sup norm is O_j(S^(-j-1)(1+log S)).

Take a positive number d_g (in the comparison to SU(2), d_g=3) and set

    H_UV(s)=A s^2/(log s)^2 1_(s>=exp(2)),
    A=d_g/(16 pi^2).

Choose S_j>exp(2) and S_j>2 S_(j-1)+1 (for j=1 only the first condition is needed), sufficiently large that simultaneously

    int |q_(j,S_j)| s^m (1+|log s|) ds <=2^(-j)  for every 0<=m<j,
    |q_(j,S_j)(s)| <= H_UV(s)/2   on its interval.

There are only finitely many constraints at each step and the preceding estimates prove such a choice exists. If desired S_j can be increased further to make the sup norm <= S_j^(-j); this is not necessary for the moment argument. Let q_j=q_(j,S_j). Define

    w(s)=w_0(s)+sum_(j>=1) q_j(s).

The supports of the corrections are disjoint and escape to infinity, so this is a locally finite sum. For each fixed m, the weighted absolute moments of the tail j>m are summable by construction, and the finitely many early terms have finite moments. The mass is zero. At each fixed index m>=1 the two signed moments become zero at step m, and every later correction has exactly zero moment at that index. Absolute integrability just proved justifies taking the limit in both moments. This establishes (1), with a single w independent of the order at which one later truncates the UV expansion.

For any 0<eta<=1 define

    H_+(s)=H_UV(s)+1_[1,2](s),
    H_0(s)=H_+(s)+eta w(s).

These are both nonnegative. On [1,2], H_0>=1-m_0>0. On the high intervals, H_0>=H_UV/2 by the construction. Near zero, H_0=eta s^2 and H_+=0. Elsewhere they are unchanged or zero. Both are of polynomial growth, and their difference has every absolute polynomial/logarithmic moment finite, despite the common ultraviolet tail. This is essential: the individual positive spectral measures need not have finite positive moments.

## 3. All-order covariance agreement for the same pair

The Euclidean scalar covariance in four dimensions for mass squared s is

    G_s(r)=sqrt(s) K_1(r sqrt(s))/(4 pi^2 r),  r>0,

with G_0(r)=1/(4 pi^2 r^2). Here K_1 is the modified Bessel function of the second kind. For s>=0, 0<G_s(r)<=1/(4 pi^2 r^2) by the positive heat-kernel representation, where the factor exp(-s t) is at most one.

Set C_H(r)=int G_s(r) H(s) ds for either positive density. The integral is finite for r>0 by exponential decay of K_1 at large positive argument and polynomial growth of H. For any fixed integer n>=1, the convergent K_1 expansion at zero (NIST DLMF 10.31.1 and 10.25.2) yields

    P_n(s,r)=1/(4 pi^2 r^2)
       +sum_(j=1)^n r^(2j-2)s^j [a_j log r+(a_j/2) log s+b_j],

with numerical real coefficients a_j,b_j. For 0<r<=1 and 0<r sqrt(s)<=1 the power/log remainder is bounded by

    |G_s(r)-P_n(s,r)|
       <= C_n r^(2n) s^(n+1)(1+|log r|+|log s|).       (2)

To justify the bound, expand K_1(z)=1/z plus z times the absolutely convergent ordinary and logarithmic series in z^2. The remaining series after n terms are bounded by C_n z^(2n+1)(1+|log z|) on 0<z<=1. Multiplication by sqrt(s)/(4 pi^2 r) gives (2). The bound actually holds for r sqrt(s)>=1 as well, with a larger C_n: put t=r^2 s>=1, so that r^(2n) s^(n+1)=r^-2 t^(n+1). The upper bound on G_s and each finite term r^-2 t^j of P_n, with its logs, are dominated by the same right side. The value s=0 is treated by continuity or omitted as a null set. Thus the remainder bound is valid on the entire integration range; it is not an unjustified small-z expansion at high mass.

Every term of P_n has exactly zero integral against w by (1). We may integrate the global remainder, because the required absolute moment at index n+1 is finite. We obtain

    |C_(H_0)(r)-C_(H_+)(r)|
         <= eta C'_n r^(2n)(1+|log r|),   0<r<=1.       (3)

Since n is arbitrary for the SAME constructed pair, for each real k>0 we conclude

    C_(H_0)(r)-C_(H_+)(r) = O_k(r^k) as r->0.          (4)

Thus the difference is flat at the level of scalar asymptotic values: all coefficients of their common scalar short-distance power/log expansion, whenever these coefficients are defined, coincide. This does not claim analytic extension through r=0 or equality of every derivative at that point. The constants in (3) may grow without bound in n. No convergent analytic expansion is assumed, and the actual functions are not equal.

Their leading anomaly-like law is the same as in IR-INVESTIGATION.md:

    r^8 log^2(1/r) C_H(r) -> 3 d_g/pi^4.

For completeness let u=r sqrt(s), L=log(1/r). The common H_UV contribution after multiplication by r^8 L^2 is

    A/(2 pi^2) int_(e r)^infinity u^6 K_1(u) L^2/[log(u^2/r^2)]^2 du.

For u>=sqrt(r) the quotient is at most one and tends to 1/4 at each fixed u>0. For e r<=u<sqrt(r) its contribution tends to zero, bounded by O(L^2 r^3) using K_1(u)=O(1/u). Dominated convergence on the remaining interval and the integral int_0^infty u^6 K_1(u) du=384 (DLMF 10.43.19) give 48 A/pi^2=3 d_g/pi^4. The finite low-mass addition and the signed perturbation contribute at most O(r^-2) because they are integrable. This coefficient is a scalar comparison, NOT identification of this generalized free field with the physical stress-tensor trace.

For every fixed d>0 the absolute difference on r>=d is bounded by eta ||w||_1/(4 pi^2 d^2). In particular one may additionally make the separated correlations arbitrarily close on any finite collection of fixed compact separated sets by choosing eta small, while retaining the different gaps below.

## 4. Positive relativistic theories and their opposite mass gaps

For each density H define the generalized free real scalar field on symmetric Fock space over the positive one-particle mass-shell measure

    H(s) ds d^3p/[(2 pi)^3 2 sqrt(|p|^2+s)].

The Fock construction, locality, Poincare covariance, positive energy and reflection positivity are the standard mass-superposition construction detailed in IR-INVESTIGATION.md. Polynomial growth ensures the field is a tempered distribution. The one-particle test vectors are dense by changing variable from s to positive energy E=sqrt(|p|^2+s) and using density of smooth compact momentum tests. The many-particle energy is the second quantization of E. Both theories have a unique vacuum since E>0 almost everywhere on the nonempty one-particle support. Their separated Gaussian Schwinger functions are Wick products of the covariances above.

For H_+, the support in s is bounded below by one and has positive density arbitrarily close to one. Hence the exact vacuum-complement energy gap is 1. For H_0, positive density on every (0,b) with b<=1/2 and arbitrarily small momenta gives one-particle energies arbitrarily close to zero. There is no nonvacuum zero-energy eigenvector, but the gap is zero for every eta>0. This difference is a spectral fact of local relativistic models, not a difference in fitted parameters.

In the notation of CONTINUUM-FIXED-SLAB.md, a nonnegative nonzero positive-time scalar smear has a Laplace-Fourier one-particle wavefunction continuous at s=0,p=0 with nonzero limit. In the gapless model its energy spectral measure has positive mass in every (0,b). Thus for D_F(t)=C_F(t)-C_F(t+tau) the quotient D_F(t+tau)/D_F(t) tends to one as t grows: after weighting the spectral measure by 1-exp(-tau E) and exp(-tE), the mass outside each neighborhood of zero tends to zero by the elementary exponential ratio estimate in IR-INVESTIGATION. Therefore the strict common IR coefficient cannot be obtained from (4) and positivity alone. No finite precision or perturbative truncation of the scalar covariance distinguishes the two gaps.

## 5. Decision — no new fundamental closure

The exact point of failure is that short-distance scalar asymptotics, even a difference smaller than every power, constrain the spectral measure only indirectly and do not determine its lower support. The construction uses sign-changing compensations in an otherwise positive high-mass spectral density. It is not an allowed deformation of the actual Wilson theory; the full Yang–Mills hierarchy and stress-tensor Ward identities can impose further restrictions. We make no claim that these models satisfy them. We did not derive a uniformly strict infrared form inequality from the actual non-Abelian equations or compare the full Yang–Mills spectra along a refinement orbit.

The task remains to prove the strict IR-slab inequality on the actual reviewed continuum family or an independent interacting bound implying it. The cube and pressure routes remain open in weak coupling. Do not infer the mass gap from all-order scalar UV matching, or count this negative result as an advance toward the six independent gates. The external existence theorem and scale-matching result retain their separate provenance. No originality certification, numerical tests, formal proof verification or independent review were performed. The standard Bessel series and integral were checked at https://dlmf.nist.gov/10.31.E1 and https://dlmf.nist.gov/10.43.E19. No new numbered stage or gate closure.
