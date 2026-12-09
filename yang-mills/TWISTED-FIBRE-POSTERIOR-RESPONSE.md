# Collective posterior response from the four adjacent Wilson fibres

Baseline 142a2d8023c844f6ae0bc2654a8620a2a7c8bc84, 2026-12-09. Follow TWISTED-FIBRE-TRANSPORTED-HESSIAN-OBSTRUCTION.md. The previous all-exterior intrinsic curvature strategy is false. Here we integrate the actual surrounding Wilson fields and bound a definite portion of the posterior score variance that enters the marginal log-density Hessian. This is a genuine unconditional-marginal estimate, not a typical-exterior assumption, but the improvement is only in the coefficient of beta. It does not remove that factor, bound the neutral acceleration, or prove an escape probability or quantum mass gap.

## 1. Statement

Use the original signed compact N-by-N SU(2) fibre in the middle spatial slice, with n=N^2, compact Wilson action S, and round link product metric. Take N>=4, a periodic remaining spatial base direction of length at least four, and the actual restored stationary path on time slices -2,-1,0,1,2. Magnetic signs are on compact plaquettes, with the same twist on all compact fibres. Let rho(U) be the actual unconditional middle-fibre density relative to product Haar. Fix any central compact field U, not necessarily a saddle, and any fixed left tangent w=(w_e) of squared norm W^2=sum |w_e|^2.

For each central compact edge e there are four mixed incident faces, indexed by j=1,2,3,4 (the two base directions and two time directions). Let a_(e,j) in [-1,1] be the expectation of the scalar mixed plaquette trace in the actual posterior exterior law conditional on this fixed U. Define X as the raw conditional log-density directional score at U, considered now as a random function of that exterior. We prove
    Var(X | U) >= beta sum_(e,j) |w_e|^2 a_(e,j)^2/(11+a_(e,j)).   (1)
In particular the actual marginal intrinsic log-Hessian satisfies
    Hess log rho(U)[w,w]
      >= -beta Hess S(U)[w,w]
         -beta sum_(e,j) |w_e|^2 11 a_(e,j)/(11+a_(e,j))
      >= -beta Hess S(U)[w,w] -(11/3) beta W^2.       (2)
The coefficient 11/3 improves the direct conditional all-exterior coefficient 4 after exterior integration. It is not a uniform-in-beta lower bound. No assumption on posterior mixed-face alignment, independence, concentration, or small fluctuations is made.

## 2. Actual posterior and a coordinated exterior variation

Use the restored stationary finite-window law of PROOF-35.md, translated and extended to the five consecutive slices stated above. This is allowed because that law is the restriction of the full stationary path with independent vertex gauges at each slice. Its density relative to product spatial and temporal Haar is the original signed Wilson plaquette factors in the interior, together with the two exterior endpoint vacuum/half-action weights. Those endpoint weights depend only on slices -2 and 2, and are unchanged by every variation below. No surrogate independent-fibre model or perturbative approximation is used.

Condition on the chosen middle fibre U. Denote the posterior on all other links by pi_U, with positive density p_U(z). The unconditional rho is smooth and positive as discussed in the previous score note. Its conditional central score X(z) is the derivative of the joint log density with respect to the central direction w. Equivalently it is the derivative of the raw exterior-conditioned central log density, since the latter's normalization depends on z but not on U.

Each central positive compact edge e from x to y has one corresponding parallel compact edge V_(e,j) in each of the four adjacent fibres. Let K_x,K_y be the base or temporal transports from x,y to that adjacent fibre, using inverse links for a negative direction. The real trace of the mixed face can be written
    M_(e,j)=Re(U_e K_y V_(e,j)^(-1) K_x^(-1)).
Cyclic permutation and inversion preserve its scalar trace, so this expression works for either side. Each such face contains exactly one central edge and one corresponding adjacent compact edge. Set a_(e,j)=E_(pi_U) M_(e,j).

Let D be the central vector field with left tangents w_e. For any deterministic real coefficients b_(e,j), define a posterior exterior vector field V_b changing only those adjacent compact edges by
    V_(e,j)(t)=exp(t b_(e,j) Ad_(K_x^(-1)) w_e) V_(e,j).
The connecting base and temporal links are fixed. The varied edges are distinct, none is a connecting link, and none lies at a time-window endpoint. In particular V_b is Haar-divergence-free: conditioned on all other variables, it is a collection of left multiplications with constant generators in the varied coordinates. Its second derivatives involve no derivatives of those coefficients. It commutes with D because the coefficients depend on neither the varied central nor adjacent compact edges. These properties hold globally on the raw link product, without choosing a gauge.

For a single mixed face, the combined variation with b_(e,j)=1 conjugates its product by exp(t w_e) and preserves its scalar trace exactly. More generally the mixed face scalar trace with central parameter t and adjacent parameter v is Re(exp((t-b_(e,j) v) w_e) U_e K_y V_(e,j)^(-1) K_x^(-1)). Thus
    D^2 M_(e,j)=-|w_e|^2 M_(e,j),
    V_b D M_(e,j)=b_(e,j)|w_e|^2 M_(e,j).
The remaining contribution to X is -beta D S(U), deterministic under pi_U. We obtain the exact collective response identity
    E_(pi_U) V_b X = beta sum_(e,j) b_(e,j)|w_e|^2 a_(e,j).      (3)

## 3. Exterior Fisher cost with the same face alignment

Put Y_b=V_b log p_U. Exterior Haar integration by parts gives E Y_b=0,
    Cov(X,Y_b)=-E V_b X,
    E Y_b^2=-E V_b^2 log p_U.                         (4)
All integrals in this proof are under pi_U. These identities are justified by integrating first in the adjacent compact links with all other variables fixed, since the endpoint vacuum factors and the generators do not depend on these varied variables. The finite Wilson plaquette factors are smooth positive there. Uniform finite-size derivative bounds and compactness justify averaging. No derivative of the vacuum factors is required.

The cost in (4) has a particularly simple bound. Each varied adjacent compact edge participates in six original faces in four dimensions: two compact faces and four mixed faces. Exactly one of the mixed faces connects to the central fibre, contributing
    beta b_(e,j)^2 |w_e|^2 a_(e,j)
to -E V_b^2 log p_U, by the preceding single-face identity. The other three mixed faces each contain at most one varied adjacent compact edge. To see the latter, the four adjacent fibres in the two-dimensional base-time grid are the four distinct neighbors of the center; no two are adjacent to one another when the spatial base extent is at least four and time is the stated nonperiodic window. Their corresponding edges can share a compact face only within the same fibre. Thus the other mixed faces contribute at most 3 beta times the sum of b^2|w|^2. For each compact face the magnitude of the second derivative of its signed trace is at most (sum of varied edge tangent norms in that face)^2 <=4 times the sum of those squares, by the product rule and unit quaternion norm. Since each varied edge occurs in two such faces, this contribution is at most 8 beta times that sum. No endpoint factor changes. Altogether
    E Y_b^2 <= beta sum_(e,j) (11+a_(e,j)) b_(e,j)^2 |w_e|^2.  (5)
This cost does not assume any independence of the exterior scores. The denominators 11+a_(e,j) are between 10 and 12.

For beta>0 choose b_(e,j)=a_(e,j)/(11+a_(e,j)), deterministic given the fixed U and its posterior. Write B=sum |w_e|^2 a_(e,j)^2/(11+a_(e,j)). Then (3)-(5) give |Cov(X,Y_b)|=beta B and Var Y_b<=beta B. If B>0, Cauchy-Schwarz proves Var X>=beta B; if B=0 or beta=0 the same lower is trivial. This proves (1).

More generally the family Y_b gives a finite-dimensional projection lower bound for Var X from its exact cross-covariance vector in (3) and its full exterior Fisher Gram matrix. On its range the bound is c^T G^+ c, with G^+ the Moore-Penrose inverse, by orthogonal projection in posterior L2; the covariance vector annihilates the kernel of G. Inequality (5) is a diagonal upper for that matrix, avoiding its inversion. The full Gram matrix or larger exterior families could improve the estimate, but no such improvement is asserted here.

## 4. Marginal log-Hessian and interpretation

The exact log-mixture Hessian identity gives, along the central product geodesic,
    Hess log rho(U)[w,w]=E_(pi_U) D^2 log rho_0^z(U)+Var_(pi_U) X.
The raw central second derivative is exactly
    D^2 log rho_0^z(U)=-beta Hess S(U)[w,w]
                            -beta sum_(e,j) |w_e|^2 M_(e,j).
There is only one varied central edge in each mixed face, so no mixed-face cross terms between central edge tangents have been omitted. The compact action accounts for all compact face terms. Combining this formula with (1) gives the alignment-resolved first inequality in (2). The scalar function a->11 a/(11+a) increases on [-1,1] and has maximum 11/12. Each central edge has four mixed faces. Hence the second inequality in (2) follows.

For a face with positive posterior alignment a, the variance lower cancels at least the fraction a/(11+a) of its negative expected conditional log-Hessian contribution in this aggregate inequality. At perfect alignment this fraction is 1/12; no positive fraction uniform down to a=0 is claimed. Without any alignment estimate the worst-case coefficient 4 is reduced to 11/3. This is a coefficient improvement, not elimination of O(beta). The posterior variance in (1) is the actual exterior variance with U fixed, not a raw-law score moment averaged over U.

The conclusion applies to the actual unconditional fibre marginal. It is not automatically valid for a marginal conditioned on a neighboring physical orbit, because the exterior variations used here change neighboring slice data. In particular no transfer-band probability estimate follows from (2).

## 5. Consequence for the transported density at a saddle

Take a positive bounded-rescaled-action exact saddle U*, and a unit negative eigenvector w of H=Hess S(U*) with eigenvalue lambda<0. The earlier transported-geodesic construction
    c_s(v)=Phi_s(Exp_(U*)(exp(s lambda) v w))
has tangent w at zero and removes the inverse-flow acceleration term from the second derivative along that curve. Substituting (2) into the exact transported identity gives the unconditional-marginal bound
    (log rho_s o c_s)''(0)
        >= 6(1-exp(2s lambda))
                 -beta (lambda+11/3) exp(2s lambda).   (6)
The corresponding alignment-resolved version uses the a_(e,j) at U* in (2). This improves the beta coefficient but still fails to supply a nonnegative uniform lower at fixed diffusive time s=tau*n when beta diverges. In particular it is only a sufficient lower bound; no sign for the true curvature is inferred. The intrinsic endpoint Hessian additionally contains the neutral acceleration pairing of the preceding note, which is not bounded by (1). The exterior posterior at U* is unchanged under fibre flow, but this alone does not control its neutral response or probability of neighborhoods.

## 6. Handoff and research decision

A collective posterior fluctuation now compensates a rigorously quantified part of the mixed-plaquette log-curvature. The natural next target is a genuinely multilevel exterior response: exploit the full Fisher Gram matrix or a spatial/temporal extension whose energy cost becomes small relative to the mixed-face response, or derive an independent physical-scale correlation estimate. Simply repeating diagonal finite-neighbor bounds without a mechanism eliminating the O(beta) coefficient will not close the problem. A bounded-action entry theorem, a uniform saddle-neighborhood probability bound, autonomous escape, quantum state retention/collective contraction and decompactification remain open. No historical continuum gate or strict IR inequality is closed.

Prior art: the log-mixture Hessian is the standard Louis missing-information identity (T. A. Louis, Finding the observed information matrix when using the EM algorithm, J. R. Stat. Soc. B 44 (1982), 226-233); score covariance and Fisher bounds use the classical information inequality, e.g. https://stat210a.berkeley.edu/fall-2025/reader/score-fisher.html and https://link.springer.com/article/10.1007/s11222-026-10991-w. Background-field Ward identities are also established (Freire and Wetterich, arXiv:hep-th/9601081). Public indexed excerpts/abstracts were searched; these general identities are not novelty claims. Candidate incremental contribution: the actual original-Wilson neighboring-fibre transport variation, face-sensitive Fisher cost (5), and posterior compensation (1)-(2). No exhaustive prior-art audit or independent correctness review.

Diagnostics in JS: 48 tilted-Haar SU(2) single-link cases, beta=.01,.1,1,3,10,30,100,300 and six real two-coordinate field pairs of norm <=6. The actual S^3 moments were integrated by a one-dimensional angular quadrature (transverse second moments obtained by sphere symmetry). Checked the local mixed-score integration-by-parts identity and Fisher identity, absolute residuals at most 1.41e-10 and 7.01e-10, respectively, and the conservative variance lower in (1) in this single-link setting. All passed. These are local numerical consistency checks, not a full five-slice correlated Wilson calculation, independent analytic verification or repository suite. No executable files changed. Archive full candidate proof in ORIGINAL-PROOFS.md. No numbered milestone or historical gate closure.
