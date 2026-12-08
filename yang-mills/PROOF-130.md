# Stage 130 — centered winding residual: square-root length bound

Scope: actual fixed-spatial continuous-time SU(2) lattice Hamiltonian of Stages43–45, extents >=5, single odd direction i, L=L_i>=16, real 0<=t<=10^-6. Use the actual Stage45 vacuum, the Stage127 overlapping dressed trials and Stage128–129 normalized Gram and residual estimates. Center at the exact common individual Rayleigh quotient r0 (not merely its quadratic approximation). Obtain a square-root length residual norm on the entire trial span. This is a strong-spatial-coupling estimate, not a length-independent complementary gap or a continuum theorem. Independent analytic review required.

## 1. Local insertions and a tilted probability

Write H=A+D for the dimensionless vacuum-subtracted Hamiltonian in the actual vacuum space L2(mu), as in Stage129. Fix one translated line, f=2 Re product_l X_l, where X_l=U_l+tY_l is the Stage127 four-face factor. Put w=product_l |X_l|^2, V_l=X_l/|X_l| (a unit quaternion, NOT the original raw link), and nu=w mu/E_mu w. This is an auxiliary probability depending on the chosen line, not a replacement physical vacuum. Set fbar=2 Re product_l V_l, so f=sqrt(w) fbar and |fbar|<=2. The reserve estimate of Stage128 gives g=E_mu f^2 >= (1/4) E_mu w. All X_l are invertible since |X_l|>=1-t.

The exact Stage127 residual R=(H-3L)f is a sum of single and adjacent-pair insertions. Assign a single insertion to its own index l, and a pair insertion to the first of its consecutive cyclic indices l,l+1. The shared links are exactly the four transverse links at each consecutive interface, including the wrap interface. A pair Z_l,Z_(l+1) is written as the left insertion a=Z_l Z_(l+1)(X_l X_(l+1))^-1; a single Z_l is written a=Z_l X_l^-1. Include the scalar coefficient of the residual term in a and sum all such a at l. Trace cyclicity handles the wrap pair. Thus exactly
    R/sqrt(w) = sum_l Tr(a_l V_l ... V_(l-1)),
where Tr denotes the fundamental full real trace of a quaternion. In particular no inverse of a trace or of the trial function is used. Each a_l is a quaternion transforming by conjugation at its line vertex; this follows from the covariance of the factors and the contracted derivative insertions. Split a_l=s_l+b_l, scalar s_l=Re a_l and imaginary b_l. Let v_l=Tr(b_l V_l ... V_(l-1)). Then
    R/sqrt(w) = (sum_l s_l) fbar + sum_l v_l.

The Stage127/129 insertion budgets are per index, by the local incidence counts: 18+114+24=156 for the second-order terms, 1482+1040000=1041482 for the cubic and later terms, in units of t^2 and t^3 respectively. At the stated t the sum is <=158t^2 per index. Dividing by the one or two removed factor norms gives
    |a_l|<=160 t^2.
The same bound holds for a_l^[k], where the drift is truncated to its first k orders, k>=2, because the budgets count absolute terms. With x0=128t/3 and a0=64t/3 the Stage45 vacuum tail is a0 x0^k/(1-x0). For the tail derivative insertions on the 13 links of a factor use the drift bound of half that majorant, derivative norm <=2 and removed norm inverse <=2. This gives
    |a_l-a_l^[k]| <= 26 a0 x0^k/(1-x0)
                     <=4 t^2 x0^(k-2).
The last inequality is the elementary endpoint check in the code (also at t=0 by vanishing). Only the vacuum drift is truncated; the X factors and their inverse norms are kept exact. The support of a_l^[k] is in the conflict-graph k-neighborhood of B_l union B_(l+1), with <=78(4k+1)^3 raw links and longitudinal base coordinates within cyclic distance 2k+2 of l. This follows from the Stage127 tube and Stage45 connected face declarations; an edge in the raw conflict graph changes the base by at most two coordinate units. Scalar and imaginary parts have the same support and bounds.

## 2. Scalar covariance under the tilted law

The log density of nu relative to Haar is 2F+sum_l log |X_l|^2 plus a constant. For the actual mu vacuum part Stage128 gives weighted Dobrushin row alpha_mu<=1/16, with weight 2^dist in the raw conflict graph. The additional potential has support B_l of size 13 and conflict diameter <=2 (all four faces share the original line link). Its absolute value is <=4t, by 1-t<=|X_l|<=1+t. Each raw link belongs to at most two B_l. Applying the same conditional log-weight oscillation estimate as Stage128 (8 times the potential sup norm per pair suffices), the added weighted influence row is <=2*12*4*8*4t=3072t. Hence the actual tilted conditional law obeys the uniform weighted row alpha_nu<=1/16+3072t<1/8. This statement does not compare the joint density of nu to that of mu by an extensive factor.

The finite-volume conditional coupling proof of Stage128 applies unchanged to nu: for disjoint supports A,B, bounded real functions u,v on them,
    |Cov_nu(u,v)| <=2 ||u||_inf ||v||_inf |A| 2^-dist(A,B) alpha_nu/(1-alpha_nu).
Indeed the conditional mean of u varies across assignments of B by at most the displayed coefficient without ||v||; the unconditional mean is an average of them.

For indices at circular longitudinal distance d>=32 choose k=floor(d/16)>=2. The truncated supports from section1 are disjoint, with conflict distance >=(d-4-4k)/2>=d/4. The number of links in one support is <=78(d+1)^3. Apply the last display to s_l^[k],s_m^[k], then compare to the untruncated scalar parts. Each covariance involving one difference is bounded by twice the product of the sup norms; the two errors together are <=2560 t^4 x0^(k-2). Since x0<=1/16, k-2>=d/16-3, this is <=2560*4096 t^4 2^(-d/4). Consequently the deliberately loose bound
    |Cov_nu(s_l,s_m)| <=t^4 [3*10^6 (d+1)^3 (7/8)^d
                                  +3*10^7 (15/16)^d]
holds for d>=32 (2^-1/4<7/8<15/16). For d<32 use the trivial bound 2*160^2 t^4. There are at most two indices at each positive circular distance and one at zero. The sum of (d+1)^3 q^d over d>=0 is (1+4q+q^2)/(1-q)^4, which is 21568 at q=7/8. The sum of p^d is 16 at p=15/16. Bounding the near contribution by 127000000 t^4, these geometric sums yield
    Var_nu(sum_l s_l) <= 2*10^11 L t^4.                 (1)
This is a variance of a sum of genuine local or quasi-local scalar coefficients; an independent insertion assumption is unnecessary.

## 3. Joint trace contraction in the imaginary channel

The imaginary insertions v_l are not local functions: they contain the entire winding product. Ordinary spatial covariance of their full supports would not justify square-root length scaling. Instead keep both traces together.

We first record a conditional triplet contraction. Fix all raw variables except a set of m original line links. By the private-link property of Stage127, each such link affects only its own X_l and V_l within the line product. The tilted norm weight w therefore disintegrates into a PRODUCT reference on the selected links, with one-link density proportional to |X_l|^2 against Haar, at each fixed exterior. The remaining conditional interaction is the exact weight exp(2F_sel), where terms of F independent of the selected variables can be discarded. For each reference one-link law,
    || E Ad(V_l) || <=1/2.
To see this, the unit quaternion V_l differs from U_l by <=2t/(1-t), and adjoint actions differ in operator norm by at most twice the chord distance. The reference density differs from 1 by at most 5t since its ratio lies between ((1-t)/(1+t))^2 and its reciprocal. Haar averages Ad(U_l) to zero. The resulting bound is <=10t for the stated interval, hence <=1/2.

Consider a tensor trace expression with all selected factors in the triplet (adjoint) channel and all other matrices fixed, or depending only on the unselected raw variables. On the selected product reference, expand the actual conditional weight exp(2F_sel) in its absolutely convergent exponential series of individual declared terms from Stage45. For a term of order n in F its actual support contains at most n selected original line links, because each plaquette occurrence touches at most one such link and the support is a subset of their union. For any product of interaction terms in this exponential expansion, let K be the set of selected variables hit by those terms. Integrate the m-|K| untouched triplet matrices individually; each contributes operator norm <=1/2, regardless of the ordering of noncommuting fixed matrices. Bound the other integrations by sup norms. The absolute sum is therefore bounded by 2^-m times the exponential of the sum of the sup norms of the individual 2F terms weighted by 2^(number of selected support links). This follows by the exponential product series; 2^|K| is at most the product of the individual support weights. The unweighted conditional normalizer is >=exp(-sum of unweighted sup norms). The Stage45 order-n per-link sup majorant is a0 x0^(n-1)/4. Summing over the m selected links, including the factor two from 2F, the weighted and unweighted costs per selected link are at most
    a0/(1-2x0) and a0/[2(1-x0)].
Their sum is <1/4 at t<=10^-6. Since exp(1/4)<3/2, the conditional contraction, including normalization, is bounded by (3/4)^m times the fixed matrix norm product (and the trace dimension when taking the trace). The proof works for arbitrary exterior, with no product assumption on the actual conditional vacuum. Absolute convergence and termwise integration are at finite lattice; the bound is uniform. It also covers m=0 with contraction one.

Now truncate the local insertions b_l,b_m at k=floor(d/16) for d>=32. View the product of traces v_l^[k] v_m^[k] as one trace on C^2 tensor C^2 by aligning cyclic factors:
    Tr_tensor [(b_l^[k] tensor I) T_arc1
                   (I tensor b_m^[k]) T_arc2],
where each T_arc is the ordered product of V_j tensor V_j on the corresponding arc of the original line. The fundamental tensor square decomposes orthogonally into the singlet (dimension one) and triplet (dimension three, equivalent to Ad), with projectors P0,P1. Every V tensor V preserves these projectors, acts as identity on P0 and as an orthogonal matrix up to a fixed unitary identification on P1. For an imaginary quaternion b (traceless skew-Hermitian fundamental matrix),
    P0(b tensor I)P0=P0(I tensor b)P0=0.
For example the singlet unit vector is (|01>-|10>)/sqrt2 and its reduced density matrix is I/2. Insert the projectors on both arcs. The singlet-singlet contribution vanishes identically; at most three terms remain, each with a triplet arc. Both arcs have length at least d. On a triplet arc exclude the original line links in the declared supports of the two truncated insertions. Each support lies within cyclic longitudinal radius 2k+2 of its anchor. On the oriented arc at most 4k+6 links are thereby lost, including endpoint conventions. Since d>=32 and k<=d/16, at least d/2 links remain. Fix all other raw variables, so both insertions and every other line factor are fixed (the selected original links are private). Apply the conditional triplet contraction to these selected factors. The operator norms of both insertions are <=160t^2, projections have norm one, and trace dimension is at most four. The three channel terms together are bounded in absolute value after integration by
    12*160^2 t^4 (3/4)^(d/2) <=10^6 t^4 (7/8)^d.
This uses the joint tensor trace; separately averaging single traces would not give the needed cancellation.

Pointwise |v_l|,|v_l^[k]|<=320t^2, and |v_l-v_l^[k]|<=8t^2 x0^(k-2). The error replacing the two factors in the uncentered product is <=5120 t^4 x0^(k-2). Hence for d>=32,
    |E_nu v_l v_m| <= t^4 [10^6 (7/8)^d +5*10^7 (15/16)^d].
For d<32 use 320^2 t^4. Summing over cyclic distances, using the same near budget and elementary geometric sums, proves
    E_nu |sum_l v_l|^2 <=2*10^11 L t^4.                (2)
No vanishing mean of individual v_l is assumed. The singlet-singlet zero, not an independence approximation, is what controls this uncentered second moment.

## 4. Exact Rayleigh centering and full trial-space norm

Let r0=<f,Hf>_mu/g be the exact common individual Rayleigh quotient of the translated trials. For a single f it is the real scalar minimizing ||(H-r) f||. Test instead r=3L+E_nu sum_l s_l. By the decomposition in section1, |fbar|<=2, g>=E_mu w/4, the squared triangle inequality and (1)-(2),
    ||(H-r0) f||_mu^2/g
       <=8 [4 Var_nu(sum s_l)+E_nu |sum v_l|^2]
       <=8*10^12 L t^4.                                (3)
This centers the actual residual, including all higher orders in the common energy shift. Centering at only 3L-Lt^2/21 need not give a square-root length bound.

For different translated lines we use Stage128 and Stage129 on the ORIGINAL vacuum mu, not on their differing tilted laws. Write G_xy=<f_x,f_y>/g, Q_xy=<f_x,H f_y>/g, B_xy=<R_x,R_y>/g for R_x=(H-3L)f_x, and delta=r0-3L. Their centered residual Gram matrix is exactly
    Bc=B-2 delta(Q-3L G)+delta^2 G.
Stage129 gives |delta|<=2500 L t^2. The same near/far off-diagonal row bounds of Stage129 in fact sum to <=2 L t^4 rather than 2L^2 t^4 on L>=16,t<=10^-6: in the near/far endpoint checks simply multiply the previous brackets by L. The resulting brackets are 65536*5e8 L^3 (2000t)^(L-4) and 6.4e9 L^2 2^(-15L). Each is <1 at L=16,t=10^-6 and decreases thereafter (successive ratios bounded by (17/16)^3/500 and (17/16)^2 2^-15). These are row estimates, with no transverse-area factor.

Stage128 gives off-diagonal rows <=eta=7168 L (4000t)^floor(L/2) for G and <=29952 L(2000t)^L for Q. On the same domain L eta<=t^2 and 29952 L(2000t)^L<=t^2. Check the first at L=17 (the largest of the first even/odd pair, with subsequent pair maxima decreasing) and t=10^-6 after division by t^2; check the second at L=16 and the same t. Both checks are exact rational. It follows that the centered off-diagonal row is <=
    2 L t^4 + 5000 L^2 t^2 [29952 (2000t)^L+3 eta]
                + 6250000 L^2 t^4 eta
      <=21000 L t^4.
For t=0 use exact zero. The symmetric matrix norm is bounded by its maximum absolute row sum. With J mapping a Euclidean coefficient vector to the sum of f_x/sqrt(g), Stage128's G=J*J>=I/2 and (3) therefore give
    ||(H-r0) Jc||^2 <=(8*10^12+21000)L t^4 ||c||^2,
    ||Jc||^2>=||c||^2/2.
As 2(8*10^12+21000)<(5*10^6)^2, for the orthogonal trial projection Pi,
    ||(H-r0) Pi|| <=5*10^6 sqrt(L) t^2,
    ||(I-Pi) H Pi|| <=5*10^6 sqrt(L) t^2.              (4)
The older bound 2500 L t^2 of Stage129 is also valid for the off-trial operator, so one may use the smaller of the two. The new asymptotic dependence on L is an improvement, not necessarily a better numerical constant for moderate L.

## 5. Spectral meaning and remaining obstruction

By the spectral theorem, every normalized trial superposition has outside spectral mass in the complement of [r0-w,r0+w] bounded by min(1,(5*10^6 sqrt(L) t^2/w)^2). For w=10^7 sqrt(L) t^2 this is <=1/4, so the spectral projection onto that window is injective on the entire V/L-dimensional trial space, and contains at least that many actual eigenvalues with multiplicity. For t=0 use the exact free band and zero residual. The center r0 is the actual unknown single-trial quotient. Stage127 only proves |r0-(3L-Lt^2/21)|<=2*10^9 L t^3. An explicit window centered at the known quadratic approximation must ADD that possible error to the half-width. The code rounds sqrt L upwards for a rational conservative budget.

This is genuine concentration of energy per unit length at fixed small t: the variance per squared length is O(1/L) and the relative half-width around the exact r0 tends to zero. But absolute width still grows with sqrt L, and the known-center uncertainty can grow with L. There is no lower on the true complementary spectrum, no identification of these eigenvalues with the lowest isolated band, and no length-uniform analytic band radius. For the actual weak-coupling continuum problem the existing Stage45 vacuum disk is still insufficient. The next obligation is a dressed defect-energy comparison or higher-order quasi-local normal form controlling the complement, not inference of a physical mass gap from this concentration. No continuum construction, running scale or weak-coupling mass gap is established. No novelty or formal verification claim.

## 6. Implementation

winding-centered-variance.mjs implements the exact rational scalar/vector summation budgets, tilted influence, conditional triplet exponent, strengthened transverse row checks, outward integer square root and actual spectral concentration budgets. A finite tensor-singlet diagnostic verifies the zero diagonal of traceless insertions and a representative singlet invariance. These arithmetic checks are not independent verification of the full analytic argument or numerical Wilson spectral data.
