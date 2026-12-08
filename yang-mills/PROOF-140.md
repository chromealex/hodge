# Stage 140 — gap-free squared-window residual form and finite-coupling boundary budget

Scope: actual Stage45 vacuum of the fixed-spatial continuous-time SU(2) Hamiltonian, all spatial extents >=5, single odd direction i, L=L_i>=16, real 0<=t<=10^-6. Replace Stage139's hard conditional spectral projections by squares of actual centered window operators. Prove a finite-coupling upper on this positive form for EACH Stage127 dressed straight trial, uniform in window length, longitudinal length and transverse area after normalization. Establish a free global complement lower and compute the exact leading trial coefficient. No interacting complement lower or physical gap follows. Independent analytic review required.

## 1. Squared-window form without conditional spectral inversion

Use the raw layers of Stage136, denoted B_l here, and write H_l=A_l+D_l for their actual vacuum-relative conditional diffusion, with sum H_l=H=A+D. Let w_j>=0 be any normalized cyclic window weights supported on r consecutive layers, 1<=r<L, positive inside, zero outside. Set
    s2=sum_j w_j^2,  d2=sum_j (w_(j+1)-w_j)^2,
    H_a=sum_l w_(l-a) H_l.
For each fixed a this is the direct integral of actual conditional weighted selfadjoint diffusions on the positive-weight links (with the other links fixed). In the global physical odd sector it preserves the plane characters and gauge invariance by equivariance of these forms. All smooth physical vectors belong to its operator domain at fixed lattice. In particular no spectral projection, low-group isolation, or reciprocal of the smallest positive weight occurs.

For a real scalar zeta define the positive quadratic form on the common operator domain
    D_w(f) = (1/s2) sum_a ||(H_a-zeta) f||_mu^2 .
This is a finite sum of squares of closed operators, hence a closed nonnegative form with dense domain (smooth functions are contained). It is an auxiliary form, NOT an additive decomposition of the physical energy. Its normalization is chosen so that a single-layer free defect is not diluted as the window grows. Since sum_a H_a=H on smooth vectors, Cauchy-Schwarz gives
    D_w(f) >= ||(H-L zeta) f||_mu^2/(L s2).
The identity extends to the common domain in the sense of the corresponding closed differential operator: the distributional sum equals H and is in L2, so the global elliptic domain criterion applies at fixed lattice. Alternatively all comparisons below may be restricted to smooth vectors and their form closure.

At t=0 choose zeta=3. In the physical odd sector the commuting layer Casimirs satisfy n_l=A_l-3>=0, with each nonzero eigenvalue at least 3. On a label block let N=sum n_l=A-3L. Positivity of the weights gives
    (1/s2) sum_a (sum_l w_(l-a) n_l)^2 >= sum_l n_l^2 >=3 N.
Indeed the diagonal terms give exactly s2 sum_l n_l^2, and all cross terms are nonnegative. By Stage124, N>=6 on the free straight-band complement. Thus the free form vanishes exactly on the complete straight band P0 and obeys D_w(0)>=18(I-P0), uniformly over all positive window shapes. This is free complement coercivity of the AUXILIARY squared form, not the physical Casimir gap itself. The free band may have multiplicity V/L as before.

## 2. Exact weighted product-rule identity in the actual vacuum

Fix a Stage127 dressed straight line f=Tr prod X_l, X_l=U_l+tY_l (all four face dressings). Use the Stage130 notation W=prod |X_l|^2, V_l=X_l/|X_l|, fbar=Tr prod V_l, nu=W mu/E_mu W, and g=E_mu f^2>=E_mu W/4. Use C_l for the 13-link support of X_l, to distinguish it from the entire raw layer B_l. All C_l links have longitudinal source l or l+1. The ones in B_(l+1) are exactly the four transverse links at the target vertex, one from each face. Shared support of consecutive X_l,X_(l+1) lies entirely in B_(l+1). For the wrap interface read indices cyclically.

Let a_l be the Stage130 residual quaternion insertion at position l, assigning each consecutive pair insertion to the first of its two cyclic positions. Thus (H-3L)f/sqrt(W)=sum_l Tr(a_l V_l ... V_(l-1)). Define an additional quaternion insertion c_l by taking the sum of:
* the single insertion H_(l+1) X_l, multiplied on the right by X_l^-1;
* the full free-Laplacian cross-derivative pair between X_l and X_(l+1), multiplied on the right by (X_l X_(l+1))^-1, with its sign and contracted derivatives.
There is no drift cross term. In the first item H_(l+1) acts only on the four target transverse variables of X_l. The definition has precisely the same covariance and cyclic placement as a_l. The division is of nonzero quaternions, never of the trace f.

For any real layer coefficients u_l the exact product rule, with weights applied to each derivative at its raw link, gives
    [(sum_l u_l H_l)-3 sum_l u_l] f / sqrt(W)
      = sum_l u_l Tr(a_l V_l ... V_(l-1))
          + sum_l (u_(l+1)-u_l) Tr(c_l V_l ... V_(l-1)).      (1)
Indeed the unweighted single and adjacent-pair insertions of a_l are first multiplied by the source weight u_l. A derivative on a target transverse link actually receives u_(l+1); the single correction and the shared-link pair correction in c_l account exactly for that difference. No higher-order product-rule cross terms occur for the second-order differential operator. The full vacuum drift remains exact. The identity includes the periodic seam by trace cyclicity.

Stage130 gives |a_l|<=160t^2 and the same bound for its truncation a_l^[k] keeping the first k>=2 orders of the vacuum drift; the tail <=4t^2 x0^(k-2), x0=128t/3. For c_l the corresponding bounds are at most 160t and 4t x0^(k-2), as follows. Every Y_lp is linear in the single target transverse link or its inverse: both staple and half trace contain that link once. Thus A_(l+1) Y_l=3Y_l and A_(l+1) U_l=0. The target drift differentiates only tY_l, with summed derivative norm at most one per link. The actual vacuum drift coefficient norm per link is <=rho/2, rho=1-sqrt(1-128t/3)<=43t on this interval (Stage127). The four-link target drift insertion has norm <=86t^2, including any absolute truncation. The shared-link pair insertion has norm sum <=24t^2 by Stage127. The weighted inverse norms of at most two removed factors cost at most (1-t)^-2. Hence |c_l|,|c_l^[k]| <=(3t+110t^2)/(1-t)^2<8t, which is more than sufficient for the stated 160t bound. Only the single drift insertion has a tail. From Stage45 its per-link drift tail is <= a0 x0^k/[2(1-x0)], a0=64t/3; using four links, derivatives <=t and inverse <=2 gives tail <=4t a0 x0^k/(1-x0)<=4t x0^(k-2). At t=0 all these insertions vanish. Both a and c truncated supports are contained in the conflict-graph k-neighborhood of C_l union C_(l+1), with the same longitudinal radius 2k+2 and cardinal bound 78(4k+1)^3 used in Stage130. The c insertions therefore obey the same locality estimates as a, with t in place of t^2.

## 3. Weighted scalar and vector covariance bound

We record explicitly the weighted consequence of Stage130, rather than treating the insertions as independent. For a family d_l of quaternions satisfying |d_l|,|d_l^[k]|<=160 M and |d_l-d_l^[k]|<=4 M x0^(k-2), with precisely the truncation support above, write s_l=Re d_l and v_l=Tr(Im d_l V_l ... V_(l-1)). Here M is t^2 for a and t for c. Under the SAME tilted probability nu, the Stage130 scalar Dobrushin comparison applies: the tilted log interaction has weighted influence row <1/8; at distance d>=32 truncate at k=floor(d/16) to obtain
    |Cov_nu(s_l,s_m)| <= M^2 [3e6(d+1)^3 (7/8)^d+3e7 (15/16)^d].
For smaller d use 2*160^2 M^2. The proof uses the bounded truncated support and actual conditional influence with alpha/(1-alpha)<=1/7, then bounds each covariance of a truncation difference by twice its sup-norm product. Exactly the same tail accounting as Stage130 applies because the bounds are homogeneous of degree two in M.

For imaginary parts, the joint tensor trace of two insertions has no singlet-singlet contribution. On at least one of its two arcs it is triplet; excluding the two truncated insertion supports leaves at least d/2 private original line links on that arc when d>=32. Stage130's conditional triplet contraction (3/4) per selected link applies with all exterior fixed, including the actual vacuum interaction and the product norm tilt. With at most three channel terms, trace dimension at most four, and norms <=160 M, followed by the same tail estimate, this gives
    |E_nu v_l v_m| <= M^2 [1e6 (7/8)^d+5e7 (15/16)^d]
for d>=32, and <=320^2 M^2 otherwise. The proof needs the joint tensor representation, not a factorization of two traces. In particular it works for c as well as a: both are covariant local quaternion insertions with the same support and truncation bounds.

There are at most two positions at each positive circular distance. The sums of these two absolute row bounds are each <=2e11 M^2, as in Stage130 (sum_(d>=0)(d+1)^3(7/8)^d=21568 and sum_(d>=0)(15/16)^d=16). Consequently for ANY real coefficients b_l the row inequality for symmetric matrices yields
    Var_nu(sum_l b_l s_l) <=2e11 M^2 sum_l b_l^2,
    E_nu |sum_l b_l v_l|^2 <=2e11 M^2 sum_l b_l^2.
The second is an uncentered second moment, controlled by the absent singlet-singlet channel. These are weighted versions of the Stage130 longitudinal bounds; they require no new independence hypothesis. By longitudinal translation invariance of the line-tilted probability, each family has a common scalar expectation. Denote those for a,c by m_a,m_c respectively. Since |fbar|<=2 and g>=E_mu W/4, the normalized squared norm of
    sqrt(W) [sum_l b_l(s_l-E_nu s_l) fbar + sum_l b_l v_l]
is at most 8[4*2e11+2e11] M^2 sum_l b_l^2=8e12 M^2 sum_l b_l^2. The normalization is by the actual trial norm squared g. This estimate uses no comparison of whole-volume densities.

## 4. Finite-t bound with no smallest-weight denominator

Choose zeta=3+m_a, with m_a the exact scalar expectation for the chosen dressed line in nu, not an approximate quadratic energy. This scalar is the same for all translated straight lines by spatial translation symmetry; |m_a|<=160t^2. By Stage135, when L>=64 its difference from the actual individual trial quotient divided by L is <=1e6 t^2 (7/8)^L. That sharper statement is not needed for this proof.

Take u_l=w_(l-a) in (1). Its sum is one and the differences sum to zero. The first term centered by m_a and the second centered by m_c therefore reproduce exactly (H_a-zeta) f. Apply section3 with M=t^2 and coefficients u, then with M=t and coefficients u_(l+1)-u_l, and use the squared triangle inequality. This proves for EACH window and EACH normalized dressed translated trial
    ||(H_a-zeta) f||_mu^2/g <=16e12 [t^4 s2+t^2 d2].
All actual vacuum dependence is included, at any real 0<=t<=10^-6. The estimate is NOT a truncation at first or second order. Summing over L windows and dividing by s2 gives
    D_w(f)/(L g) <=16e12 [t^4+t^2 d2/s2].                 (2)
There is no dependence on the number of transverse positions. This proof is for each individual line; no estimate on arbitrary superpositions is claimed. The t^4 term does not vanish by increasing r at fixed t, because the Stage127 dressing has higher-order residual fluctuations. The result does not assume the trial is an exact eigenstate.

For the squared tent of Stage139 let h_j=min(j+1,r-j), w_j=h_j^2/Z, Z=sum h_j^2>=r^3/12, zero outside. Consecutive heights differ by at most one including the endpoints. Hence
    sum (h_(j+1)^2-h_j^2)^2 <=2 sum (h_(j+1)^2+h_j^2)=4Z,
    sum h_j^4 >=Z^2/r,
so d2/s2<=4r/Z<=48/r^2. Equation (2) gives the advertised simple bound
    D_w(f)/(L g) <=8e14 (t^2/r^2+t^4).
For flat weights d2/s2=2/r. The square functional has removed the small conditional spectral denominator of Stage139 at the cost of changing the auxiliary operator being studied. The stated inequality holds uniformly in r<L and L>=16 at fixed small coupling, unlike a fixed-lattice Taylor remainder.

## 5. Exact leading trial coefficient and first-order minimum

At fixed lattice, use the Stage125 first-order global lift of the product trial: for each orthogonal incident-face channel u, its coefficient is b=-d/(d_s+d_t), where (d_s,d_t,d)=(3,3,-1) or (11,3,1/3) and the squared channel norms are 1/16,3/16. For a window with source weight p and target q, its first-order centered residual coefficient on that channel is
    b(d_s p+d_t q)+d p = d d_t(p-q)/(d_s+d_t).
The center zeta differs from 3 only at order two. Stage123 parity separates all distinct line, face and channel components, so squaring and summing the exact first-order coefficient yields
    D_w(f)/(L g)=(13/196)(d2/s2) t^2+O_lattice,w(t^3).
Indeed the two channel prefactors including four faces per link are 1/16 and 3/784, whose sum is 13/196. This identifies the leading coefficient of the ACTUAL trial form, not its eigenvalue.

For comparison the infimum of the leading form over all smooth physical first-order corrections of a bare straight vector can also be evaluated. Set k=sum_j w_j w_(j+1)/s2=1-d2/(2s2), so 0<=k<1 for a proper window. The channel cost divided by s2 is sum_a |(d_s p+d_t q) v+d p|^2/s2. Its minimum is
    d^2 d_t^2(1-k^2)/(d_s^2+d_t^2+2 d_s d_t k),
at v=-d(d_s+d_t k)/(d_s^2+d_t^2+2d_s d_t k). This is an ordinary least-squares minimization with no conditional inverse. Components in other free label blocks have zero requests and cannot reduce it. The label-zero channel alone yields (d2/s2)/16 after the four-face/norm factor, and the trial coefficient supplies an upper on the infimum. Also d2/s2>=1/r^2: each weight is a telescoping sum of at most r successive differences from a zero endpoint, so its square is <=r d2; sum over r positive positions. Thus the optimal order of the first-order minimum is again r^-2 for tent weights. This paragraph concerns a leading variational coefficient; it makes no claim that the actual lowest spectral group of D_w is given by that Taylor coefficient.

## 6. Remaining tasks

The free square form has complement lower 18 and the actual dressed trial has a finite-coupling density upper with boundary suppression O(t^2/r^2), plus an O(t^4) bulk term. This provides a concrete way to avoid spectral inversion at the smallest individual weight. What is missing is a lower on the interacting squared-window form above its true extensive background, a control on superpositions or other states sufficient for a physical complement gap, and a comparison back to the physical Hamiltonian that controls its actual excitation energies. Squares of local operators are not a physical energy decomposition; small squared residual on trials does not imply a lower on the entire omitted spectrum. No weak-coupling mass gap, continuum existence, running scale, or isotropic Wilson continuum equivalence has been proved. Independent analytic review required; no novelty or formal verification claim.

winding-squared-window.mjs computes exact rational window profiles, convolution and least-squares coefficients, finite-coupling trial bounds and free comparison checks. The code limits r to 4096 for materialization; the inequalities do not require that limit. Tests check arithmetic and selected geometry, not numerical Wilson eigenvalues or independent proof verification.
