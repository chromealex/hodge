# Stage 01 — two lattice spectral estimates

These are paper derivations in the standard Wilson lattice model, not machine-checked theorems, and not claims of new mathematical discoveries. The spatial volume is finite, but its Hilbert space is infinite-dimensional.

## A. Conventions and physical transfer matrix

Let X be a periodic cubic spatial lattice with all extents >= 2. Let E be its set of positively oriented spatial links, M = |E|, and P its elementary spatial plaquettes. Each link has an SU(2) variable. Haar measures are normalized. Identify SU(2) with the unit quaternions, equivalently S^3. Set s(q) = Re Tr(q)/2, which is its scalar part. The four-dimensional Wilson action is S = beta sum_p (1-s(U_p)), with beta>0 (usual SU(2) convention beta=4/g_0^2).

On H = L^2(SU(2)^E, dU) let

    w(U) = exp[(beta/2) sum_{p in P} s(U_p)]
    K(U,V) = w(U) w(V) exp[beta sum_{e in E} s(U_e V_e^{-1})]
    (Tf)(U) = integral K(U,V) f(V) dV.

This is the temporal-gauge transfer operator, omitting a positive configuration-independent normalization factor. The physical transfer operator is its restriction to the closed gauge-invariant subspace H_inv: integration of temporal gauge links gives the orthogonal Haar gauge projector Pi, so the unfixed transfer is T Pi. T commutes with Pi. In detail the time-like plaquettes with a temporal link field h give the temporal kernel at (U,h.V) (possibly after changing h to its inverse); integrate h over product Haar. Spatial action factors are gauge invariant. Consequently on H_inv the projector is identity. See Luescher and Osterwalder–Seiler for the standard transfer framework.

T has continuous, symmetric, strictly pointwise positive kernel on a compact space. It is also positive as an operator: if U is the concatenated real vector of 4M quaternion coordinates, s(U_e V_e^{-1}) = U_e dot V_e. Expand exp(beta U dot V) as a multi-index series with nonnegative coefficients beta^|alpha|/alpha!. Each term in K is a positive rank-one kernel (w(U)U^alpha)(w(V)V^alpha). The sum of their traces is integral w(U)^2 exp(beta M) dU, finite, so the series converges in trace norm and T is positive trace class. Polynomials separate points, are dense by Stone–Weierstrass, and w is positive, bounded and bounded away from zero. Since beta>0 all coefficients are positive, the operator has zero kernel. The compact positive-kernel Perron theorem (or the Rayleigh quotient and strict triangle inequality) gives a simple top eigenvalue lambda0>0 and normalized continuous strictly positive eigenfunction h. The gauge group commutes with T, and positive normalization forces h to be invariant. All other nonzero eigenvalues are positive and strictly smaller than lambda0. Define H_phys = -(1/a) log(T|H_inv / lambda0) by spectral calculus, with lattice spacing a>0. We bound its positive spectral threshold.

## B. A quantitative finite-volume bound, every beta>0

The ground-state transformed Markov operator is

    Pf(U) = (T(h f))(U)/(lambda0 h(U)).

It has stationary measure h^2 dU and is unitarily equivalent to T/lambda0. Use the reference probability measure nu(dV) = w(V)h(V)dV / integral(w h). Writing B(U,V) = exp(beta U dot V), we have exp(-beta M) <= B <= exp(beta M). The eigenfunction equation gives

    P(U,dV) = B(U,V) nu(dV) / integral B(U,W)nu(dW)
            >= epsilon nu(dV),   epsilon = exp(-2 beta M).

Thus P = epsilon nu + (1-epsilon) Q with Q Markov. For bounded functions, oscillation contracts by (1-epsilon). A nonconstant eigenfunction f = psi/h for a nonzero excited eigenvalue is continuous and bounded, since psi is continuous and min h>0. Therefore lambda/lambda0 <= 1-epsilon. In particular

    a Delta >= -log(1-exp(-2 beta M)) >= exp(-2 beta M) > 0.

A purely rational certificate for rational beta is k=ceil(4 beta M), giving a Delta >= 2^(-k), since log 2 >= 1/2. The CLI computes k exactly with BigInt. The bound is valid on H_inv because it holds on the larger H and h belongs to H_inv.

This estimate degenerates as M increases and is NOT uniform in volume. It is also not a continuum bound.

## C. A volume-uniform strong-coupling estimate

This uses the classical Dobrushin comparison theorem for Gibbs specifications (external mathematical dependency). Here it applies to the auxiliary temporal-gauge spin system, not to an arbitrary gauge-fixed continuum measure.

Take periodic time with N>=3 slices. Its probability density on the spatial links at each slice is proportional to the product of K(U_t,U_{t+1}) over time, including the wraparound. Equivalently its log density is beta times the sum of spatial plaquette traces at every time plus beta times the sum of pair interactions s(U_{t,e} U_{t+1,e}^{-1}). This auxiliary measure generates traces of T, without insertion of Pi. It is not asserted to equal the unfixed finite-temperature gauge measure. We will bound the full T and then restrict.

Define c_ij as the supremum in total variation of the single-link conditional at i when only link j is changed. Each interaction term is in [-1,1]. If i,j share n_ij interaction terms, changing j changes the log conditional potential by a function delta of oscillation <=4 beta n_ij. For two normalized densities differing by delta, interpolate p_t proportional to exp(F+t delta). For any measurable A, derivative of p_t(A) is Cov_t(1_A,delta), of absolute value <= p_t(A)(1-p_t(A)) osc(delta) <= osc(delta)/4. Integrate over t in [0,1] and take the supremum over A. Hence c_ij <= beta n_ij, with c_ij=0 if no interaction is shared.

Each spatial link belongs to four spatial plaquettes, each with three other link incidences; also it belongs to two temporal pair interactions. Thus sum_j n_ij <= 14, including multiplicity even when neighbors repeat. Write q=14 beta. If 0<q<1, the Dobrushin matrix C has row sums <=q uniformly in both spatial and time volume.

For bounded functions f,g supported on disjoint slices 0 and n, choose N>2n, N>=3. The graph of nonzero influences changes the time coordinate by at most one at each edge, so every path between these supports has length >=n. Apply Dobrushin comparison to conditional distributions on the complement of the support B of g with B held at two arbitrary configurations. Its boundary influence vector is bounded by sum_{j in B} c_ij. The comparison series (I-C_{B^c})^{-1} is the sum of all nonnegative matrix powers. Every path from support A of f to B has length >=n; the sum of their weights from any i is bounded by sum_{r>=n} q^r = q^n/(1-q). Thus the oscillation of E[f|B] is bounded by (sum_{i in A} osc_i f) q^n/(1-q). Multiplying by ||g||_infinity and using the conditional expectation identity gives

    |Cov_N(f(U_0),g(U_n))|
       <= ||g||_infinity (sum_{i in A} osc_i f) q^n/(1-q).

Here osc_i means the supremum of the change of f on varying one link. Prefactors may depend on the fixed spatial lattice, but not on N or n.

To obtain the spectral estimate, normalize a real excited eigenfunction psi of T to norm one, and choose f=g=psi/h on an entire slice. It is bounded and continuous, with stationary mean zero under h^2 dU. First send N to infinity for fixed n and fixed spatial volume. The trace-class property, simple top eigenvalue and strict finite-volume gap in B imply (T/lambda0)^k converges to the ground-state projector in trace norm as k tends to infinity. Insertion of bounded multiplication operators and the trace formula for the cyclic kernels then give

    lim_{N->infty} Cov_N(f(U_0), f(U_n))
      = <h, M_f (T/lambda0)^n M_f h>
      = (lambda/lambda0)^n.

The one-point means tend to zero. Consequently (lambda/lambda0)^n <= C_f q^n, where C_f is finite for each fixed volume and psi and independent of n. Taking n-th roots and then n to infinity removes C_f. This applies to every excited eigenvalue of T, hence also the physical restriction. We conclude

    lambda/lambda0 <= 14 beta,
    a Delta >= -log(14 beta) >= 1-14 beta,
    0 < beta < 1/14.

The last inequality is the exact rational certificate reported by bounds.mjs. The result is uniform in spatial volume at fixed beta. No bound on a continuum spectral gap follows. The order of limits above is N to infinity, then n to infinity, with the spatial volume held fixed; only after the uniform estimate can one consider spatial volume limits.

## D. Where the Millennium problem remains open

For the continuum limit in four dimensions, the bare Wilson beta is expected to grow, not stay below 1/14. The strong-coupling estimate therefore cannot follow the asymptotically free trajectory. At fixed physical units a desired sufficient lattice bound would be Delta_a >= m_*>0 uniformly in volume and sufficiently small a along a construction with compatible reconstruction and observable convergence. Equivalently lambda/lambda0 <= exp(-a m_*). The finite-volume estimate B also cannot yield this: M grows like a^-3 at fixed spatial physical size.

A toy warning: normalized two-state positive symmetric Markov matrices with nontrivial eigenvalue 1-a^2 for 0<a<1 have positive lattice gap, but their physical gap -log(1-a^2)/a tends to zero. A finite set of numerical checks cannot settle the limit. A correlation bound for only one observable does not exclude lower-energy states orthogonal to that observable.

No claims of continuum existence, uniqueness, confinement, or a full mass gap are made here. A formal Lean proof and independent review of the above derivations are future obligations.

## References

- Clay problem statement, Jaffe–Witten: https://www.claymath.org/millennium/yang-mills-the-maths-gap/
- M. Luescher, *Construction of a selfadjoint, strictly positive transfer matrix for Euclidean lattice gauge theories*, Commun. Math. Phys. 54 (1977), 283–292. https://doi.org/10.1007/BF01614090
- K. Osterwalder, E. Seiler, *Gauge field theories on a lattice*, Ann. Phys. 110 (1978), 440–471. https://doi.org/10.1016/0003-4916(78)90039-8
- P. Rebeschini, R. van Handel, *Comparison Theorems for Gibbs Measures*. https://arxiv.org/abs/1308.4117
- Park Junhu, 2026 preprint on a volume/rank-uniform strong-coupling Wilson transfer gap (related approach; not independently audited here): https://doi.org/10.5281/zenodo.24363113
- External formalization effort: https://github.com/mrdouglasny/lgt
- Yang–Mills group, initial assessment dated 10 Nov 2026 and repository update 25 Nov: https://github.com/yang-mills-group/YM . The October assessment supports a continuum existence construction but does not establish uniqueness or a mass gap. We did not rebuild the submitted Lean code; newer submissions require separate audit.
