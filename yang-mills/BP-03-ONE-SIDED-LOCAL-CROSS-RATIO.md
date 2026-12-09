# BP-03 — ground-state-independent local conditional innovation and angular-cell refinement

Baseline 37ab7d31614bc6c0988c24be7eb2b95c50f56348, 2026-12-09. Follow BP-03-TWO-SIDED-BRIDGE-GAP-OBSTRUCTION.md. Obtain an actual all-function comparison of the one-sided physical transfer form to spatial conditional variances, without a lower bound on the unknown ground-state density. A refinement retains a much better factor for small angular cells. This is a local comparison, not a collective infrared inequality.

## 1. Temporal-gauge lift of the stationary physical pair

Use the finite spatial SU(2) lattice, beta>=0, with m positive spatial links and product Haar dx. Set b(x)=exp[(beta/2) sum_(spatial p) Re U_p(x)], ignoring constants common to all configurations. The unprojected temporal-gauge kernel is
    K_raw(x,y)=b(x)b(y) exp[beta sum_e x_e dot y_e].
Here x_e,y_e are unit quaternions and x_e dot y_e=Re(x_e y_e^(-1)). The physical transfer is its restriction to spatially gauge-invariant functions: integrating the temporal links is equivalent to projecting by Haar spatial gauge averaging. K_raw commutes with simultaneous spatial gauge transformations, and its strictly positive continuous kernel has a unique positive normalized top eigenfunction psi. Uniqueness and gauge symmetry make psi gauge invariant, so this is also the top physical ground state. This finite-cutoff lifting is used for ONE stationary transition, not to discard the periodic time holonomy in a finite temporal circle.

Put pi(dx)=psi(x)^2 dx and h(x)=b(x)psi(x). The stationary raw pair (X,Y) has joint density proportional to
    h(x)h(y) exp[beta sum_e x_e dot y_e].               (1)
Its two marginals are pi. For a physical f, E[f(Y)|X] is exactly the ground-state-transformed physical transfer P applied to f. Consequently A(f)=E Var(f(Y)|X)=<f,(I-P^2)f>_pi, and D<=A<=2D as in the preceding note. We may condition on additional raw link observations in (1), even though such observations need not be gauge invariant; the resulting averaged inequality applies in particular to every physical f. No identification of raw and physical maximal-correlation norms is required.

## 2. Cross-ratio lemma

Suppose a joint probability has positive density proportional to u(x)v(y)k(x,y) relative to a product of finite measures. Assume k is bounded above and below by positive constants, and its logarithmic cross-ratio has absolute value at most Delta:
    |log k(x,y)+log k(x',y')-log k(x,y')-log k(x',y)| <= Delta.
The one-sided positive weights can be arbitrary integrable weights. For any two conditional x distributions given y,y', their likelihood ratio has supremum/infimum <=exp(Delta), since all one-sided weights cancel. The same holds for the conditional y distributions given x,x'.

For clarity, if a normalized likelihood ratio lies in [l,u], l<=1<=u, its total variation distance from the reference probability is at most (1-l)(u-1)/(u-l), by the chord bound on the convex positive-part function and the unit mean. Maximizing at fixed u/l<=R gives (sqrt(R)-1)/(sqrt(R)+1), attained at l=1/sqrt(R), u=sqrt(R). The degenerate constant ratio gives zero. Thus both conditional Markov kernels have Dobrushin total variation coefficient at most t=tanh(Delta/4). The alternating kernel on y, first sampling x|y and then y'|x, has oscillation contraction at most t^2, by the elementary total variation bound on expectations of bounded functions.

This alternating kernel is the positive selfadjoint product of the conditional expectation map and its adjoint on the y marginal L2. It is compact: the bounded positive k gives bounded density of the joint relative to its two marginals (compare with normalized product of u and v), so the conditional expectation map is Hilbert-Schmidt. Every nonzero eigenfunction of the alternating kernel is essentially bounded since its kernel relative to the y marginal is bounded. An eigenfunction with nonzero centered eigenvalue is nonconstant and has positive essential oscillation, hence that eigenvalue is at most t^2. The same bound on the centered norm follows by the compact positive spectral theorem; if the centered operator is zero it is immediate. Therefore for all square-integrable g(y),
    E Var(g(Y)|X) >= sech^2(Delta/4) Var(g(Y)).         (2)
This argument also applies on measurable restrictions of the product variables with positive mass, and separately to real and imaginary parts. It is a standard type of likelihood-ratio/Dobrushin comparison, not a new general contraction theorem.

## 3. Application to the actual Wilson pair

Fix a nonempty spatial link set B of size k and reveal V=Y_(outside B). For each V the joint law of X and Y_B in (1) is of exactly the form in section 2, with interaction
    k_B(x,y_B)=exp[beta sum_(e in B) x_e dot y_e].
All factors involving V, spatial staples and psi are one-sided weights. The logarithmic cross-ratio is
    beta sum_(e in B) (x_e-x'_e) dot (y_e-y'_e),
whose absolute value is <=4 beta k, with no dependence on the remaining spatial volume. Applying (2) to f(V,Y_B) and integrating over V gives
    A(f) >= E Var(f(Y)|X,V)
         >= sech^2(beta k) E_pi Var(f|Y_(outside B))
         = sech^2(beta k) D_B(f).                     (3)
The first inequality is total conditional variance. In particular
    D(f) >= (1/2) sech^2(beta k) D_B(f).
This holds for all physical L2 functions with the actual ground state, not for a reference product prior. It requires no regularity or uniform bound on psi beyond the finite-cutoff construction. The comparison is useful for a fixed number of links, not a fixed physical cube whose number of links grows.

Sharpness of the abstract input: on two binary signs with uniform base weights and interaction exp(beta x y), the centered correlation is tanh(beta), and (2) is equality. Tying k coordinates to a common sign gives the same model with beta replaced by k beta; positive approximations can approach it. These are control models, not the Wilson prior or physical counterexamples. A stronger exponent cannot be inferred merely from the cross-ratio range of an arbitrary pair.

## 4. Angular-cell improvement without controlling the ground state

For each e in B choose a finite measurable partition of SU(2) into cells of chord diameter at most d_e, where 0<d_e<=2. Such partitions exist by compactness, using a finite cover by small balls and resolving overlaps in a prescribed order. Let L_B(Y_B) record the cell labels. These partitions can be deterministic and need not be gauge equivariant; the comparison below holds on raw L2 and hence for physical f. Conditional on V and the labels, the difference |y_e-y'_e| is at most d_e. The cross-ratio estimate improves to Delta<=2 beta sum_e d_e. Repeating the conditional argument with the labels revealed yields the exact refinement
    A(f) >= sech^2((beta/2) sum_(e in B) d_e)
                E_pi Var(f|Y_(outside B), L_B(Y_B)). (4)
All quantities are averaged with the actual stationary spatial marginal. In particular for fixed k and beta>=1, cells of diameter beta^(-1/2) give a comparison factor sech^2(k sqrt(beta)/2), instead of sech^2(k beta). For beta=O(log(1/a)) this loss is subpolynomial in a: its logarithm is -O_k(sqrt(log(1/a))). Cells of diameter beta^(-1) give the constant sech^2(k/2). No result that the cell conditional variance captures the full single-link variance with an absolute constant is implied. A function constant on these cells may have zero cell conditional variance even when it is not constant on the full slice. Multiple shifted cell covers or a local small-step spatial mixing estimate would be needed for a useful collective comparison.

An additional symmetric restriction on X to cells of diameter c_e improves Delta further to beta sum_e c_e d_e and gives (2) after conditioning on BOTH labels, but then the right side is a conditional variance also given the past cell labels. Removing those labels from the right side is not justified: they can carry physical information. We do not use that double restriction as an improved marginal comparison.

## 5. Infrared limitations and next target

The desired lower A(f)>=c a Var_pi(f) on the full physical space still requires a collective mechanism. From (3) one may average D_B over any family of fixed-size blocks, but cannot sum the inequalities without a multiplicity cost. Indeed in an independent uniform product of m binary variables, the parity function has unit conditional variance under every individual coordinate update, while any conditional innovation A is at most its unit total variance. Thus no universal lower by a constant times the UNNORMALIZED sum of all single-coordinate variances can hold. This issue is present even at independent transfer beta=0. One needs a bounded collective form, a justified spectral truncation, or multiscale comparison, rather than a sum of local inequalities. The massless Gaussian singlet benchmark from BP-01-02 also rules out interpreting local mixing as an infrared gap.

The mechanism in (3)-(4) uses the SU(2) temporal quaternion interaction and cancels the interacting one-sided spatial weights, but the abstract argument applies to Abelian bounded kernels as well; it is not yet a genuinely non-Abelian mass mechanism. It does eliminate the ground-state pointwise density as an extra prerequisite for these particular LOCAL estimates. Next target: a collective physical comparison of the stationary slice variance to a bounded angular-cell refresh form, with control at fixed physical scales and an ingredient that fails in the massless controls. Do not iterate the local comparison for larger k with exponential losses or claim that the required spatial marginal inequality has been proved. BP-03 remains open, no historical continuum gate closure or Yang-Mills mass gap.

Prior art: M. Luescher, Construction of a Selfadjoint, Strictly Positive Transfer Matrix for Euclidean Lattice Gauge Theories, Commun. Math. Phys. 54 (1977), 283–292, DOI 10.1007/BF01614090 (DESY metadata/abstract inspected); S. N. Cohen and E. Fausti, Hyperbolic contractivity and the Hilbert metric on probability measures, arXiv:2309.02413 (abstract inspected), provides related sharp total variation versus Hilbert-metric bounds. Dobrushin coefficient and alternating conditional projection spectral arguments are established. The candidate technical application is (3)-(4) to the exact Wilson stationary physical pair with all spatial and ground-state weights canceled from the cross-ratio. No novelty certification, exhaustive search or independent correctness review.

Diagnostics: 432 deterministic weighted finite quaternion-pair channels, checking the TV coefficients; 1296 conditional-variance inequalities for beta in {.01,.1,.4,1,2,4}, k=1,2,3 and 24 seeds (three test functions), minimum slack 8.38e-5. A further 1080 restricted angular-cell conditional-variance checks over beta in {.1,1,4,16,64} and k=1,2,3, minimum slack 2.69e-4. All passed. These finite controls use arbitrary weights, not a simulation of the actual Wilson ground state. No executable files changed or full repository suite run. Archive the candidate derivation in ORIGINAL-PROOFS.md without incrementing the proof-progress counter.
