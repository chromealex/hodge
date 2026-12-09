# Quenched transverse covariant capacity: an obstruction to positive-cost extension

Baseline cbcdf482d8720efaf67d38cc8f4088bbb1336fbb, 2026-12-09. Follow TWISTED-FIBRE-LOGARITHMIC-RESPONSE.md. We allow the entire adjoint extension field to depend arbitrarily on the frozen surrounding links. In the actual Wilson posterior, the expected optimal positive transverse covariant energy is bounded BELOW by a constant divided by log(2+beta), on a transverse square of polynomial radius in beta. Therefore its contribution multiplied by beta cannot be bounded at weak coupling. This does not lower-bound the signed action Hessian or the full marginal log-Hessian, and does not disprove the marginal approach using cancellations.

## 1. Statement and setting

Use the original signed compact N-by-N SU(2) fibre in the base-time plane of the restored stationary path, as in the previous response note. Fix the central compact field U, and integrate its actual exterior posterior pi_U. All links used below lie strictly inside the restored time window, with no spatial wrap in the chosen transverse box. For every sufficiently large beta there is an odd integer L comparable to (1+beta)^3 such that the following holds uniformly in U and the other lattice extents, provided the transverse square of side L centered at the origin embeds and is interior to the time window.

For each compact edge e=(x,y) let psi_e(v) be any imaginary quaternion at the transverse vertex (x,v), with psi_e(0)=w_e prescribed. Here the raw gauge coordinate is used; in the root frames of the previous note the expression is unitarily identical. With B_x(v,z) the original transverse transporter, define
    E_x(psi_e)=sum_(v~z in square) |psi_e(v)-Ad_(B_x(v,z)) psi_e(z)|^2.
The boundary away from the origin may be entirely free; imposing zero or additional boundary values only increases the infimum. For any deterministic central tangent w,
    E_(pi_U) inf_(psi(0)=w) sum_e E_x(psi_e)
        >= c ||w||_2^2 / log(2+beta).                 (1)
The same lower holds on any larger transverse region containing this square, because discarding additional edges only decreases the positive energy. The infimum is over ALL fields, including fields depending arbitrarily on the frozen exterior. Thus restrictions required for an admissible Haar-preserving variation cannot evade this lower. This is a result about an auxiliary positive squared residual, NOT the full Wilson Hessian or quantum Hamiltonian.

## 2. Two disjoint transverse anchor loops and conditional anti-concentration

Fix a compact vertex x. The following construction is entirely on its two-dimensional transverse plane. At a root o take the northeast and southwest elementary squares sharing just the vertex o, oriented as loops based there. Leave free the upper horizontal edge of the northeast square and the lower horizontal edge of the southwest square. They are distinct parallel links separated by two in the other transverse coordinate; they share no original plaquette, even in four dimensions. Neither is a central compact link. Condition on U and every other original variable. Both private links are then independent tilted Haar variables with field lengths <=6 beta. This follows directly from the original Wilson factors in the restored path: no endpoint factor depends on a varied link, each is in at most six original faces, and no such face contains both private links. Their based plaquette holonomies A,B are independent orthogonal transforms of those variables. We use the density bound D=16(1+6 beta)^(3/2) relative to Haar inherited from FROZEN-COVARIANT-DIFFUSION.md, section 2. The same geometry works for roots in a coordinate grid of spacing four: their private links remain plaquette-independent and do not occur in any other selected anchor. For roots separated in the first coordinate, the private horizontal starting coordinates differ by at least three, and for roots separated only in the second coordinate the private links differ in that coordinate by at least two.

Exactly as in the frozen-diffusion proof, if a=Im A, b=Im B, then for 0<eta<=1
    Pr(|a cross b|<=eta | revealed variables)<=2D eta.
For Haar S^3 the orthogonal projection onto a real two-plane is uniform on the unit disk; if |a|<=sqrt(eta), a fixed imaginary two-plane projection is in that disk of radius sqrt(eta). Otherwise the projection of b onto the plane perpendicular to a has norm <=sqrt(eta); conditional independence and the density bound apply. Thus a union bound gives the stated 2D eta. For k separated anchor pairs the probability that all are bad is <=(2D eta)^k by conditional independence, then averaging. This estimate is uniform conditional on the fixed central U and uses neither a Wilson weak-field expansion nor a claim that all raw plaquettes are small.

Choose eta=1/(8D), so the bad probability is <=1/4.

## 3. High-probability positive form coercivity on a polynomial box

Choose L to be the least odd integer >=100 D^2, and b=4 ceil(sqrt(log(4 L^2)/log 4)). For sufficiently large beta, L>=2b. Partition each coordinate of the L by L square into intervals of lengths in [b,2b-1] by taking b-sized intervals and merging the last short remainder into the previous one. In each rectangular box take k=(b/4)^2 roots at local coordinates (1+4i,1+4j), i,j=0,...,b/4-1. Both squares of every pair lie inside the box. There are at most L^2 boxes, so the probability that any box lacks a pair with |Im A cross Im B|>eta is at most
    L^2 4^(-k)<=1/4.
Call the complement G_x. No independence across boxes or across compact vertices x is required.

For every fixed configuration in G_x, at a good root in a box the adjoint holonomy identity from FROZEN-COVARIANT-DIFFUSION.md gives
    |(Ad_A-I) psi(o)|^2+|(Ad_B-I) psi(o)|^2 >= 2 eta^2 |psi(o)|^2.
Indeed |(Ad_Q-I) z|^2=4|Im Q cross z|^2; the smaller eigenvalue of the two-vector Gram matrix is at least its determinant/trace >=eta^2/2. Telescoping along each four-edge loop and Cauchy-Schwarz bound the left side by 8 times the box energy E_C (in this particular geometry the loops even have disjoint edges). Therefore |psi(o)|^2<=4 eta^(-2) E_C. From o to any other vertex in the box a coordinate path has length at most 4b. Telescoping again gives |psi(v)|^2<=(8 eta^(-2)+8b) E_C. Summing over boxes, each with at most (2b)^2 vertices and disjoint internal edges, proves the simultaneous all-field inequality
    ||psi||_2^2 <= K_b E_x(psi),
    K_b=(2b)^2(8 eta^(-2)+8b).                       (2)
In particular this holds even for the minimizing field chosen after all links are observed. Since D is of order (1+beta)^(3/2), K_b=O((1+beta)^3 log(2+beta)) whereas L^2 is of order (1+beta)^6. For sufficiently large beta K_b<=L^2. The proof does not need a simultaneous good event over all compact vertices x.

## 4. Scalar point evaluation and covariant capacity

Let f(v)=|psi(v)|. The triangle inequality and orthogonality of adjoints give the discrete diamagnetic inequality
    sum_(v~z) (f(v)-f(z))^2 <= E_x(psi).
On G_x, (2) also gives L^(-2) sum_v f(v)^2<= E_x(psi).

For completeness, on any L by L scalar square with free outer boundary and any vertex o, we have
    |f(o)|^2 <= C log(2L) [
       sum_internal_edges |f(v)-f(z)|^2 + L^(-2) sum_v |f(v)|^2].   (3)
One elementary proof duplicates and reflects each coordinate to a periodic 2L by 2L torus: the index sequence is 0,1,...,L-1,L-1,...,1,0, so no extra difference occurs at either duplicated endpoint. The extended squared norm and gradient energy are exactly four times their square values. On the torus of side M=2L, use the unitary discrete Fourier transform. At any vertex Cauchy-Schwarz with weights L^(-2)+lambda(k,l), where lambda=4 sin^2(pi k/M)+4 sin^2(pi l/M), bounds point evaluation squared by the periodic massive energy times
    (1/M^2) sum_(k,l) 1/(L^(-2)+lambda(k,l)).
Represent frequencies by centered integers. The zero term is 1/4; the other terms are bounded by C/(1+k^2+l^2) using sin(pi |k|/M)>=2 |k|/M for |k|<=M/2. Shell counting in the maximum norm (at most 8r per shell) bounds the sum by C log(2L). This proves (3) without assuming a boundary condition on f.

For psi(0)=w_e, (3) and (2) imply on G_x
    E_x(psi) >= |w_e|^2/(C' log(2L)).
The bound is simultaneous for all fields with the prescribed value. For any collection of fields, apply this inequality for each edge on the event G_x of its own starting compact vertex and use nonnegativity on the complement. Taking the infimum first and then expectation gives a lower of (3/4) sum_e |w_e|^2/(C' log(2L)); no intersection of events over e is needed. Since L is polynomial in 1+beta, this proves (1).

## 5. Relation to the exact collective response and its limitation

The previous logarithmic-response note expresses the second derivative of an actual mixed-face defect for general coordinated compact tangent vectors a,b at the two transverse endpoints, transported to a common frame, as
    Re(M) |a-b|^2 + 2 Im(M) dot (a cross b).
Its first positive squared residual in the sufficient absolute upper-cost estimate (obtained by replacing Re M by 1) is precisely the energy in (1). Thus no optimization of that positive term alone on the frozen original transverse connection can give an expected extension cost O(1/beta) at beta->infinity for a unit boundary direction. Even allowing the optimal random covariant field instead of a deterministic logarithmic profile leaves beta/log(2+beta) diverging. For the smooth negative Rayleigh directions the prior uniform saddle proof and subsequent Hessian lower show their norm is bounded below (see WILSON-SCORE-CANCELLATION.md); hence this is not avoided by their normalization. The same observation holds along beta=O(log N) with beta->infinity on transverse boxes of polynomial N size, which eventually contain the required polynomial-beta square.

This is an obstruction ONLY to the termwise-positive sufficient upper-cost strategy. It is not a lower bound on E S_all'' or on the exact response. The actual Re(M) may be negative, the imaginary cross term and compact Hessian may cancel, and the exact exterior score variance is subtracted from the action cost in the marginal log-Hessian identity. These can be decisive. Also the adaptive minimizer for the positive capacity need not generate a divergence-free exterior change of variables, but our lower bound applies even before that restriction; no change of variables depending on varied links is being used in this theorem. The frozen auxiliary connection is not a renormalized connection, and the estimate says nothing about variations of transverse links themselves.

## 6. Handoff and research decision

The original positive covariant extension strategy is now obstructed even with arbitrary optimization. Do not iterate improvements of scalar profiles or of frozen covariant positive energy as a route to the uniform marginal curvature lower. A genuinely different next direction must retain the exact signed Hessian and posterior variance together (e.g. a Ward-identity cancellation using simultaneous transverse and compact variations), or use a renormalized joint law with a proved physical-state retention property. No bounded marginal log-Hessian, bounded-action entry, uniform saddle escape, quantum collective contraction, decompactification or strict infrared inequality has been proved. The historical six continuum gates remain open.

Prior art: the local adjoint holonomy pinning and tilted-Haar estimates are explicitly inherited from FROZEN-COVARIANT-DIFFUSION.md, not new here; the scalar discrete diamagnetic and Fourier Green-function arguments are elementary. Related numerical studies of adjoint covariant Laplacian localization are Greensite et al., Phys. Rev. D 71, 114507 (2005), DOI 10.1103/PhysRevD.71.114507 and Phys. Rev. D 74, 094507 (2006), DOI 10.1103/PhysRevD.74.094507. For related magnetic frustration bounds see Lange, Liu, Peyerimhoff and Post, Calc. Var. 54 (2015), 4165-4196, DOI 10.1007/s00526-015-0935-x (cyclic signatures and magnetic Laplacians). Public abstracts checked; none is invoked as a proof of (1). Candidate incremental result is the actual posterior transverse capacity obstruction, using per-compact-vertex events and the free-boundary logarithmic point evaluation. No exhaustive novelty audit or independent correctness review.

Diagnostics: 8 explicit periodic scalar massive Green-function sums at sides 4,8,16,32,64,128,256,512 (mass side^(-2)), with observed G/log(2 side) <=0.608; 8 anchor layout checks at b=4,8,12,16,20,24,28,32 for containment and no shared plaquette among private horizontal edges. These are geometry/scalar checks only, not a Wilson integration, full repository suite, or proof verification. No executable files changed. Archive full candidate proof in ORIGINAL-PROOFS.md. No numbered stage or historical gate closure.
