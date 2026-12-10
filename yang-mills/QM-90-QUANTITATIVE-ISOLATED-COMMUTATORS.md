# QM-90 — Quantitative random isolated commutators and local Wilson acceptance

Baseline a313a00ab4e72b84cbbaa658c286e917dfdf6cd7 (QM-89).
Result: an all-spin Haar spectral estimate for the isolated translation word, a conditional Wilson comparison, local plaquette witnesses for every positive link, and quantitative actual-law bounds on anchor degeneracy and mean acceptance. No collective Poincare inequality or physical transfer gap is derived.

## 1. Randomize the isolated translation

In the notation of QM-89, hold anchor a fixed. Draw independent normalized Haar h,k,l in SU(2), and put
    q=a^-1 h a h^-1,
    c=k q k^-1 q^-1,
    z=l c l^-1.
The word W(h,k) of QM-89 followed by conjugation of the word by a suitable local chord rotation implements b -> b z, leaving every other chord unchanged. This means the entire word is one proposal, not sequentially accepted individual intermediate moves. The multiplier law nu_a is central by the independent l, and symmetric because inversion preserves the conjugacy class of every SU(2) element. It depends only on the conjugacy class of a. Holding the exterior fixed, the proposal is a reversible Haar convolution on b.

Write r=|Im a|, s=|Im q|. For a fixed imaginary direction of a and Haar h the cosine t between it and its rotated direction is uniform on [-1,1]. Thus
    Re q=1-r^2(1-t),
    E_h s^2=2r^2-(4/3)r^4 >=(2/3)r^2.                (1)
At r=0 this holds deterministically. Similarly conditional on q,
    Re c=1-s^2(1-u), u uniform on [-1,1]
when s>0; at s=0 the identity is deterministic. On u in [0,1] the scalar is nonnegative, so
    E_k(1-|Re c| | q) >= s^2/4.
Combining with (1),
    E(1-|Re z|) >= r^2/6.                             (2)

For any irreducible SU(2) representation of dimension d>=2, its normalized character at group angle theta is sin(d theta)/(d sin theta), with the continuous endpoint values. Regard it as the average of d phases exp(i(d-1-2m)theta), m=0,...,d-1. Group adjacent terms in pairs. Each pair has average modulus |cos theta|; at least 2/3 of the terms are paired. The triangle inequality gives
    |chi_d(z)/d| <=1-(2/3)(1-|Re z|).
By centrality, Schur's lemma and Peter-Weyl, convolution on Haar L2 acts by scalar lambda_d=E chi_d(z)/d on each nontrivial isotypic subspace, and by 1 on constants. Hence (2) proves
    |lambda_d|<=1-r^2/9 for EVERY d>=2.                 (3)
In particular the absolute L2 gap of this single-coordinate reference convolution is >=r^2/9. In dimension two the exact eigenvalue is
    lambda_2=E Re z=1-2r^2+(4/3)r^4.
Thus the gap is also <=2r^2, so the r^2 scale near the center cannot be removed by this proposal. At r=0 the proposal is identity. In U(1) all commutators vanish, also giving identity. These statements are about the reference convolution and not the interacting collective operator.

## 2. Conditional interacting comparison

For a fixed maximal tree, conditional on all other rooted chords, a chord b has Wilson density rho(b)=exp(beta dot(b,A))/Z_A relative to Haar, for its six-unit-quaternion staple sum A, |A|<=6. There is only one occurrence of the chord per incident plaquette. If b has been inverted for cut orientation, replace A by its conjugate. Fix the anchor a among the exterior chords, and apply a single Metropolis-Hastings accept/reject step to b -> b z with z distributed as in section 1. Symmetry of nu_a and exterior invariance give exact detailed balance; no claim is made about adaptive words or separately accepted intermediate operations. In particular the Dirichlet form is the Haar proposal form with edge multiplier min(rho(b),rho(bz)). If m=inf rho and M=sup rho, then
    E_MH(F,F)>=m E_Haar(F,F),
    Var_rho(F)<=M Var_Haar(F).
Consequently the Poincare (not necessarily absolute) gap of this conditional Metropolis operator is
    gap(K_(a,A)^MH) >= (r^2/9) exp(-2 beta |A|)
                   >= (r^2/9) exp(-12 beta).            (4)
This follows at any finite beta>=0 without a defect-moment input. It is an exponentially poor bound at large beta; it is not uniform in a and cannot be promoted to a collective gap simply by taking its expectation.

## 3. Local witness for every physical link

We can realize the proposal with anchor a equal to a local plaquette holonomy, rather than a potentially long fundamental loop. For a positive target link j from x in direction mu, choose distinct positive directions d,e different from mu. Let f and a be the d- and e-links from x, and consider the (d,e) plaquette at x. Its other two edges form a path between the endpoints of f and a outside x. The graph with x deleted is connected: any path through x can bypass that vertex, since two distinct neighbors in different coordinate axes can be joined by the other two sides of a square; opposite neighbors can be connected through a neighbor in a perpendicular axis by two such detours. N>=4 guarantees distinct required vertices. Extend the two-edge path to a spanning tree of the deleted graph, then attach x only via f. Choose the root outside x. In T, x is a leaf, j and the anchor e-link are chords across the fundamental cut of f. The anchor's three other plaquette edges are tree edges, so its real part equals the plaquette half trace, with possible inverse orientation. Apply QM-89 using f and the anchor chord for the pivot and j as the isolated translated chord. Restore original tree frames. Every original link other than j is unchanged; j changes by a left or right multiplication conjugate to z or z^-1, depending on orientation. Its Euclidean displacement equals |z-1|.

Each j can have its own deterministic chart. This construction needs only a local anchor plaquette and pivot of a leaf; the completed move is supported on j, although the proof uses tree charts. It does not assert that a single common tree works for every j simultaneously. The anchor plaquette does not contain j, so it remains unchanged by the proposal. The central law nu_a depends only on its gauge-invariant trace; the resulting proposal is gauge covariant on original links and has a symmetric reference kernel conditional on the exterior. It can therefore be used on the actual original Wilson law, in either replica independently, with exact Metropolis acceptance.

## 4. Actual Wilson measure: uniform anchor small-ball estimate

For any chord under its conditional Wilson density, let kappa=beta |A|. Haar radial density for x=1-Re g is (2/pi)sqrt(x(2-x)) on [0,2]. Using rotational symmetry and integrating x in [0,1/(1+kappa)],
    exp(-kappa) int exp(kappa Re g) dg
        >= c0 (1+kappa)^(-3/2), c0=4/(3 pi exp(1)).
Indeed x<=1, sqrt(x(2-x))>=sqrt(x), and exp(-kappa x)>=exp(-1). Thus the conditional density relative to Haar is everywhere <=(1+kappa)^(3/2)/c0, even when the staple axis is not scalar.

For a Haar SU(2) quaternion the union of the two caps |Im a|<=t for 0<=t<=1/2 has mass
    (4/pi) int_0^t r^2 /sqrt(1-r^2) dr
        <= 8 t^3/(3 pi).
For beta>=1 and any 0<=epsilon<=1/2, using kappa<=6 beta gives
    P(|Im a|<=epsilon/sqrt(beta) | all other chords)
        <= C epsilon^3, C=8*7^(3/2)/(3 pi c0).           (5)
The same estimate applies to a local anchor plaquette by conditioning on its non-tree edge in the local chart (or any single physical edge with the other three fixed), with translations of Haar and the same staple bound. It is uniform in the fixed other fields, including the target chord. In particular, with epsilon0=min(1/2,(2C)^(-1/3)),
    E(|Im a|^2 | all other chords)>=epsilon0^2/(2 beta).
No periodic reflection-positivity input is needed for (5). This is a lower-tail estimate, not concentration around the identity, and not a lower bound pointwise for all anchors. It proves that the anchor does not typically degenerate on a scale much smaller than beta^-1/2. For the anchor's actual Wilson marginal this also bounds the mean reference gap lower bound in (3) by a positive constant times beta^-1. It does not bound the conditional variance of an arbitrary target test on the bad-anchor set or imply a collective gap.

## 5. Actual mean acceptance, with inherited defect input

For the completed single-link proposal b -> bz, QM-89 gives delta=|z-1|<=4r. If the anchor half-trace is Re a and d_a=1-Re a, r^2<=2d_a, so delta^2<=32d_a. At each of the six plaquettes incident to the target, let d_p be its original defect and B its unit staple in the common oriented chord chart. The trace loss is dot(b-bz,B). Since dot(b-bz,b)=delta^2/2 and |B-b|=sqrt(2d_p),
    |dot(b-bz,B)|<=delta sqrt(2d_p)+delta^2/2
                <=delta^2+d_p <=32d_a+d_p.
Summing gives a pointwise action-defect bound for the completed move:
    |Delta|<=192d_a+sum_{p incident to j} d_p.            (6)
In particular no intermediate pivot's potentially large Wilson cost is charged. The proposal is accepted or rejected only as a whole; if a primitive-word dynamics is required, (6) does not compare the Dirichlet forms of those primitive steps.

Use the inherited QM-82 / PROOF-53 joint defect moment, not independently reverified here, in ordinary periodic N divisible by four, beta>=8:
    E_mu exp(alpha beta sum_{p in K} d_p)<=exp(b0 |K|),
    alpha=7/64,
    b0=12[1+(6+2/N^4) log 2+log(beta/8)/N]+1.
Its singleton case yields beta E d_p<=b0/alpha. Therefore (6) and Jensen give
    beta E |Delta| <=198 b0/alpha,
    E min(1,exp(-beta Delta)) >= exp(-198 b0/alpha).      (7)
On beta->infinity, beta=O(log N), b0 is bounded. This is a strictly positive but extremely small uniform lower bound on mean acceptance of the isolated commutator proposal in the actual finite-volume Wilson law on the inherited hypotheses. The cost bound (6) itself is unconditional. It is not a uniform pointwise acceptance estimate, a conditional-gap improvement over (4), or a physical mass estimate. Combining (5) with (7) by multiplying averages is invalid without additional joint control.

## 6. Decision, provenance, tests

The specific algebraic obstacle of QM-89 is quantitatively controlled for one local link: the generated random commutator has Haar gap of order r^2, there is an exact conditional Wilson comparison, the anchor is not too frequently much smaller than beta^-1/2, and the completed proposal has bounded mean cost on the inherited trajectory. The proof uses genuine non-Abelian structure, but it does not establish a uniform physical infrared rate. The local conditional bound still has an exponential beta loss, the random anchor introduces a degenerating weighted Dirichlet form, and no global variance factorization for the retained interacting field has been proved. A local auxiliary heatbath or Metropolis gap would in any case require a separate physical transfer bridge.

Next target: derive a two-link or local block comparison that removes anchor degeneracy and exponential conditional-density loss, then test whether the resulting local dynamics has any quantitative physical transfer implication. Do not equate mixing of auxiliary link updates with the Yang-Mills mass gap. No BP, IR, SSC or continuum gate closed.

Prior art: maximal-tree gauge is standard, see Grabowska, Kane and Bauer, A Fully Gauge-Fixed SU(2) Hamiltonian for Quantum Simulations, https://arxiv.org/abs/2409.10610 (abstract inspected); Haar convolution spectral gap and Peter-Weyl are classical (Lam Pham, Random walks on compact groups and super-approximation: an overview, Oberwolfach Report 2021/50, https://publications.mfo.de/bitstream/handle/mfo/3904/OWR_2021_50.pdf?isAllowed=y&sequence=4, indexed excerpt). Character formula also appears in https://doi.org/10.1017/S1446788700021741, indexed section 7.3. Metropolis Dirichlet comparison and sphere cap bounds are standard. Candidate incremental result: explicit all-spin estimate for this particular QM-89 nested random commutator, local leaf-pivot realization, and the local Wilson defect/anchor estimates in that construction. Preliminary nonexhaustive search; no priority or independent correctness claim.

Tests: qm90-test.mjs, 2731643 deterministic auxiliary checks PASS in isolated JS runtime; maximum scaled algebraic residual 1.644e-13. Random quaternion identities, displacement and energy bounds; finite character quadrature up to dimension 32 (the all-spin result is analytic), local graph witnesses on N=4,6, radial cap arithmetic. No Wilson Gibbs simulation, full repository suite, or independent verification of the inherited joint defect estimate. Reproduce: node yang-mills/qm90-test.mjs.

Changed files: this proof/handoff, qm90-test.mjs, README.md roadmap, ORIGINAL-PROOFS.md append.
