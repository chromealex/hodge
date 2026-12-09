# Collective skeleton investigation — inter-block gluing obstruction and a finite-volume trace alternative

Baseline 5a53675fdfa1c496def8280bed04964c87aba0d8, 2026-12-09.
We attempted to establish collective mixing for the actual sparse skeleton of CUBE-MULTISCALE-SKELETON.md by absorbing the strong interactions within each physical block into an exact reference block law and treating inter-block interactions as a small perturbation. The following original-Wilson, gauge-invariant event shows why the proposed independent-block reference does not work in a uniform density or small absolute log-interaction norm. It is not a no-go theorem for collective block mixing or the mass gap. We also inspect a newly available finite-volume partition-function route and distinguish its missing input from elementary spectral facts. No new numbered milestone or global gate closure.

## 1. Product reference that already absorbs arbitrarily strong within-block interactions

Use the original isotropic finite four-dimensional SU(2) Wilson law on a torus of side N=bL, b>=4, even L>=2, beta>=8. Use the actual W_b boundary skeleton with private straight-path interior links removed, as in CUBE-MULTISCALE-SKELETON.md. Partition W_b into blocks indexed by aligned half-open b-cells using positive-link bases (not endpoints). Write nu for its actual marginal. No change of the original Wilson coupling or normalization.

For comparison, take pi to be the product over these blocks of arbitrary probability laws on their raw retained links, each invariant under vertex gauge transformations acting on its block links alone. In particular pi can be the product of the EXACT corresponding block marginals of nu. Thus the comparison is not to product Haar within a block and places no upper bound on the strength, range or complexity of the interactions inside any individual block. Gauge invariance of each actual block marginal follows from gauge invariance of the full law and equivariance of the projection. Different blocks in pi have independent vertex gauges at their common vertices, unlike the single global gauge action of the original law. This distinction is essential and the obstruction concerns precisely this choice of product reference.

## 2. A collection of true crossing plaquettes and Haar law in the reference

Pair the coarse cells in direction 1, using consecutive cell indices (0,1), (2,3), and so on, for each fixed triple of other coarse coordinates. There are L^4/2 disjoint pairs. In a pair use local lifted coordinates with the left cell based at zero and the right cell at b e_1. Choose original positively oriented (1,2) plaquettes with bases

    (b-1,y,0,z),  y=1,3,5,... <= b-2,  z=1,...,b-1.

There are M=floor((b-1)/2)(b-1) such plaquettes in each pair. The two direction-1 links and the direction-2 link on the left have their bases in the left half-open cell. The remaining direction-2 link, at (b,y,0,z), has base in the right cell. All four links are in W_b: coordinate 3 is a transverse coarse grid coordinate for either direction, so the link is on the boundary skeleton, and coordinate 4 is strictly between grid planes, so no link is on a straight coarse path. The private-path deletion cannot remove it. Different selected right links have disjoint endpoints by the spacing in y or different z; all selected plaquettes are genuine original elementary faces. This argument also applies in the periodic cells using lifted coordinates.

Write d_p=1-Re U_p for the original gauge-invariant defect. The joint law of these defects under nu is exactly their original Wilson law, because all four links are observed. Under the product reference pi the M right links are independent normalized Haar, independent of the left block variables. To prove this without assuming anything about correlations among other variables in the right block, integrate those other variables out. The marginal on the selected disjoint right edges is invariant under independent left multiplication on each edge, using gauge rotations at its base vertex while all other selected endpoints are fixed. The unique invariant probability under the resulting product of SU(2) left actions is product Haar (average any bounded test over the independent Haar rotations). The left block is independent by construction. Conditional on it each selected plaquette holonomy is an orthogonal group translate or inverse of its own Haar right link. Hence the selected defects are independent with the Haar plaquette defect law under pi, even with arbitrary gauge-invariant within-block interactions.

## 3. Quantitative obstruction in the actual gauge-invariant distribution

Assume a bounded Stage18 entropy parameter B(beta,N)<=B0 along the sequence. The elementary tree-gauge partition bound of Stage18 gives, by isotropy,

    E_mu d_p <= C0/beta,   C0=8 B0/7

for every original face. This is a true finite-volume mean and needs no additional joint tail or typical-boundary hypothesis. The inherited proof still needs independent review. Set K=max(1,8 C0), t=K/beta, and take beta sufficiently large that t<=1. Let A be the event in a fixed cell pair that at least 3M/4 of its selected faces satisfy d_p<=t (use the ceiling if needed). The expected number of violations is <=M/8 by Markov, so

    nu(A)>=1/2.                                         (1)

Here the event A^c means more than M/4 violations, and no independence under nu is asserted. For a Haar quaternion the real coordinate has density (2/pi)sqrt(1-x^2) on [-1,1]. Consequently

    p_H=Pr_Haar(d<=t)
         <=(4 sqrt(2)/(3 pi)) t^(3/2).
    pi(A) <= 2^M p_H^(3M/4)
           <= exp[-M ( (9/8)log beta - C1)],             (2)

where C1=log 2+(3/4)log[(4 sqrt(2)/(3 pi)) K^(3/2)]. The binomial estimate follows by a union over all candidate subsets of size ceil(3M/4); the last inequality uses a cap probability at most one. For large beta the bound is nontrivial. Thus the actual distribution on a single pair is separated in total variation by at least 1/2-exp[-M((9/8)log beta-C1)] from every such product reference. A stronger actual probability tending to one could be obtained by increasing t more slowly than a constant multiple of beta^-1; it is unnecessary here.

For relative entropy use data processing to the two outcomes A,A^c. For p=nu(A), q=pi(A), the binary divergence is
    p log(p/q)+(1-p)log((1-p)/(1-q))
       >= p log(1/q)-log 2.
Combining with (1)-(2) yields for the pair
    D(nu_pair || pi_pair)
        >= (M/2) ((9/8)log beta-C1)-log 2.             (3)
If absolute continuity fails the divergence is infinite, and the inequality remains valid. Since A is invariant under the ORIGINAL common vertex gauges, these event and divergence bounds also hold after pushing the pair laws to that common gauge-orbit quotient. They are not merely a discrepancy between arbitrary gauge-fixed raw coordinates.

For the product of exact block marginals, (3) is a lower bound on the mutual information between the two block link sets. It applies as well to any reference with independent gauge-invariant laws within the two blocks. For the whole torus partition into disjoint pairs, relative entropy to the independent product is at least the sum of the relative entropies of the pair marginals. One way to see this is the chain rule, with the additional nonnegative divergence to the product of the true pair marginals. Equivalently one can use the disjoint pair variables indicating A; their reference law is a product and the same entropy inequality applies even after quotienting by the global gauge action. Thus

    D(nu || pi) >= (L^4/2)
          [ (M/2) ((9/8)log beta-C1)-log 2 ]_+.         (4)

The same lower holds on the global orbit quotient by applying the chain rule to the event variables. The positive part is legitimate because every pair divergence is nonnegative. At bounded B0 and beta sufficiently large this is of order at least L^4 b^2 log beta. It comes from plaquettes straddling a block interface and is independent of the choice of strong internal block reference.

In particular suppose nu has density relative to pi proportional to exp(sum_S Phi_S), where each real bounded term depends on a nonempty finite set S of BLOCKS. Terms involving one block can be absorbed into the block reference (which remains invariant if the terms are gauge invariant); alternatively assume they have already been absorbed. If the remaining sum has a uniform absolute interaction budget
    max_block j sum_(S contains j, |S|>=2) ||Phi_S||_infinity <= eta,
then
    D(nu||pi) <= osc(sum_S Phi_S) <= 2 sum_S ||Phi_S||_infinity <= L^4 eta.
The first inequality uses the normalization constant between infimum and supremum of the log weight, and the last uses |S|>=2. Thus (4) forces eta to grow at least on the order of b^2 log beta. Absorbing all gauge-invariant within-block interactions cannot make the absolute inter-block interaction norm small in this representation.

This does NOT establish large gauge-invariant inter-block maximal correlation for all physical block observables: the independent block gauge actions erase information needed for a crossing plaquette. In particular a reference with shared interface frames, overlapping blocks, a collective non-Haar Gaussian connection reference, or a more sophisticated gauge-invariant conditional comparison is not excluded. Also (4) is not a lower of order one per retained fine link, since their number is of order L^4 b^3. There is no inference that BP for nu is false. The specific independent-block small absolute perturbation method fails, so do not equate its failure with a physical slow mode.

## 4. A genuinely different route: partition-function ratio at finite physical size

During this investigation we checked the newly posted version 4, 8 December 2026, of Bhattacharjee et al., Proof of the Yang–Mills Mass Gap from a Finite-Volume Bound, https://www.preprints.org/manuscript/202611.1282 (DOI 10.20944/preprints202611.1282.v4). The public abstract explicitly describes a sufficient inequality involving two finite-torus partition functions and reports that its proof is limited to the specified strong-coupling interval, with the weak-coupling inequality open. This is a preprint, not a peer-reviewed or independently verified solution. Only the abstract and bibliographic record were accessible in this investigation; the version-4 PDF download failed. We do not import the authors' exact threshold, propagation theorem, or coupling normalization from the abstract.

Here is an elementary, independently checked spectral test of the potential route, in our original transfer convention. Fix the spatial torus and the coupling. Let T be the positive compact physical Wilson transfer, with simple maximal eigenvalue lambda_0>0 and remaining eigenvalues lambda_i>=0 in descending order. For integer B>=2 such that the traces are finite, define
    Z_B=Tr T^B,  R_B=Z_(2B)/Z_B^2.
The two partition functions must refer to the SAME spatial torus and coupling, with time circumference B and 2B, and the same per-time-step normalization; this cancels in the ratio. If the partition functions use extra factors independent of T they must be matched before the ratio is identified. Write p_i=lambda_i^B/Z_B. These are nonnegative and sum to one; R_B=sum_i p_i^2. Since p_0 is maximal, R_B<=p_0. If R_B>1/2 then p_0>1/2 and
    R_B <= p_0^2+(1-p_0)^2.
Solving this inequality on p_0>1/2 proves
    p_0 >= (1+sqrt(2 R_B-1))/2,
    (lambda_1/lambda_0)^B = p_1/p_0
        <= (1-sqrt(2 R_B-1))/(1+sqrt(2 R_B-1)).       (5)
For R_B strictly between 1/2 and 1, this gives a strictly positive physical gap lower at that spatial torus if B a has a finite physical upper. The inequality is sharp among probability spectra with two nonzero weights (other arbitrarily small weights approximate it). It is standard spectral probability algebra, not a claim about the full preprint proof.

The missing statement is a bound R_B>=r_*>1/2 on the actual weak-coupling tuned Wilson quantities, with a justified spatial-volume propagation or other independent continuum bridge. Existing elementary Wilson partition bounds of Stage18 do not give it. In fact applying the separate bulk bounds for Z_B and Z_(2B) leaves extensive errors; no volume-independent trace ratio follows from separate free-energy density accuracy. The ratio measures the full excited spectrum, not just a local energy or a renormalized coupling. An estimate on a single finite physical spatial torus does not automatically transfer to larger spatial tori. For example, take any family of positive spectra with one vacuum and a single excited energy 1/R on boxes of spatial size R, and Euclidean time t=cR. Then the ratio analogous to R_B is (1+exp(-2c))/(1+exp(-c))^2, which can be made arbitrarily close to one by increasing the fixed aspect ratio c, whereas the physical gap 1/R vanishes as R tends to infinity. This is a spectral counterexample to an unjustified scale propagation argument, not a Wilson model or a criticism of a full theorem we have not accessed. The actual preprint may impose substantially stronger propagation hypotheses.

We attempted to derive the needed ratio from the exact boundary-cell integration and the independent private-path convolution. Neither controls the thermal trace of the dense interacting boundary law: near-Haar path products discard most of the fine physical information, while (4) rules out a simple independent-block absolute comparison for the extended skeleton. No independent bound at the weak-coupling continuum scale was obtained.

## 5. Decision

The original mass-gap target remains unproved. The genuine contribution here is the quantitative gluing obstruction (1)-(4) for arbitrary gauge-invariant independent block references, not an improved geometric lifting constant. It answers the specific feasibility question posed after the last investigation; it is a candidate negative result, not a positive collective gap theorem. The elementary spectral relation (5) suggests a possible alternative to all-function cube BP, but its original Wilson weak-coupling bound and spatial-volume bridge are not proved. Do not claim a new continuum milestone merely for deriving this sufficient criterion. A future useful attack must either prove a genuinely non-Haar collective skeleton estimate or quantitatively control the actual matched finite-volume partition ratio and its propagation. Do not repeat independent-block absolute norm refinements as progress toward the gap.

Sources actually consulted: Stage18 and Stage87/208/219 in this repository; One Cube Estimate Implies the Yang–Mills Mass Gap v7 public abstract, https://hexagonmath.org/2610.00341v7, still marking the full-tuning estimate open; the version-4 abstract and date at the Preprints.org link above. No exhaustive prior-art search, source PDF theorem audit, numerical tests, formal verification or independent proof review performed. All six original internal gates remain open. No new numbered stage.
