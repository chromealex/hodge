# BP-03 — relative exceptional block energy from commuting separated updates

Baseline 0f63c5e709ca3d16d10ea9bca12ec1d7621684d5, 2026-12-09. Follow BP-03-LOW-BLOCK-ENERGY-NONABELIAN-ANCHORS.md. The previous note controlled the weight of anchor-poor events for low-energy functions, but a small weight of f does not bound the fraction of its Dirichlet energy on such events. Here we obtain a relative estimate for the actual original block energy on configurations with a positive fraction of anchor-poor blocks, including spatially varying neighborhoods of the updated block. The estimate uses commuting separated conditional expectations and the square of the full block generator. It does not control exceptional energy at an immediately adjacent single boundary, prove the interacting conditional angle, or establish BP.

## 1. Setting

Use the original periodic four-dimensional SU(2) Wilson law mu on side N divisible by four, beta>=0. Let 4<=n<=N. For each translated half-open n^4 cube C of positive link bases set
    E_C=E_mu[ . | original links outside C],
    Q_C=I-E_C,
    L_n=n^(-4) sum_C Q_C,
    D_n(f)=<f,L_n f>=n^(-4) sum_C ||Q_C f||_2^2.
All these operators act in actual L2(mu), not a gauge-fixed or Gaussian reference model. Gauge-invariant functions form a reducing subspace. The operator is bounded and nonnegative at each finite volume; we make no assumption on a positive lower bound for its nonzero spectrum.

For each translated n-cube R define D_R as the anchor-poor event in BP-03-LOW-BLOCK-ENERGY-NONABELIAN-ANCHORS.md section 3: at least half the separated based plaquette pairs have the scaled imaginary cross-product norm <=1/38400. Inherit the actual uniform conditional estimate
    E_R 1_(D_R) <= p_n=2^(-floor(n/4)^4).
The event is measurable in the block, gauge invariant and center-neutral. The small-ball proof is inherited, not repeated. The general estimate below works equally for any events with this conditional bound. In particular it does not depend on unconditional independence of markers on different cubes.

## 2. Separated updates commute exactly

Call two cubes C,R separated when the infinity-metric distance of their positive-link base sets is greater than one, with periodic distances. This sufficient condition ensures their link sets are disjoint and no original plaquette has links in both sets: the bases of all links of a single plaquette lie within one unit in every coordinate.

Conditional on all links outside C union R, the original finite Wilson Gibbs density factors into the two normalized conditional densities on C and R. Each plaquette factor depends on at most one of the two sets, the product Haar measure factors, and all factors are strictly positive. Consequently E_C E_R=E_R E_C=E_(C union R), by integrating the independent conditional variables in either order. Thus Q_C,Q_R commute. For every f,
    ||Q_R Q_C f||^2 = <Q_C f,Q_R f> >=0             (1)
on separated pairs. For complex f the right side is real by the commuting orthogonal projection identity. We use this conditional factorization only for separated blocks. It does not assert independence of their marginal laws.

For each C the number of nonseparated R, including C, is at most
    d_n=min(N,2n+1)^4 <=81 n^4.
Indeed the relative start in each cyclic coordinate must lie in an interval of 2n+1 consecutive residues for two n-position intervals to approach within distance one. This count also applies when that interval covers the entire cycle.

Let h_C=Q_C f. The exact ordered double sum of all pairings is
    sum_(C,R) Re <h_C,h_R> = ||sum_C h_C||^2
                         = n^8 ||L_n f||^2.
The sum over nonseparated pairs is bounded below by -d_n sum_C ||h_C||^2, using Re<u,v> >=-(||u||^2+||v||^2)/2 and the symmetric incidence bound. All separated pairings are nonnegative by (1). Hence
    sum_(C,R separated) ||Q_R Q_C f||^2
          <= n^8 ||L_n f||^2 + d_n n^4 D_n(f).      (2)
This is the useful collective gain. An independent Cauchy-Schwarz bound on each separated pair would lose the number of pairs. No spectral gap of L_n is used in (2).

## 3. Relative energy on bad-block neighborhoods

Let W be any nonempty deterministic set of distinct translations on the periodic torus, K=|W|. For each C define a_C(U) = (1/K) sum_(z in W) 1_(D_(C+z))(U). This is the fraction of bad markers among the prescribed neighboring cubes; a_C depends on C, need not be exterior-C measurable, and may include C itself. Define the weighted original energy
    A_W(f)=n^(-4) sum_C integral a_C(U) |Q_C f(U)|^2 dmu(U).
The claim for every f in L2(mu) is
    sqrt(A_W(f)) <= sqrt(p_n D_n(f))
          + sqrt((n^4/K)||L_n f||^2+(2 d_n/K)D_n(f)).  (3)

Proof: for a separated pair (C,R), with R=C+z for z in W, write h_C=E_R h_C+Q_R h_C. The first term satisfies
    ||1_(D_R) E_R h_C||^2
        = E[|E_R h_C|^2 E_R 1_(D_R)] <= p_n ||h_C||^2.
The second term after event multiplication has norm <=||Q_R Q_C f||. For a nonseparated pair use the trivial bound ||1_(D_R) h_C||<=||h_C||, assigning no contribution to the first term. Apply the triangle inequality in the direct sum indexed by (C,z), with counting weight n^(-4)/K. The first term of the squared norm is bounded by p_n D_n(f). The second squared norm is bounded by
    (n^(-4)/K) [sum_(chosen separated pairs) ||Q_R Q_C f||^2
                + sum_(chosen nonseparated pairs) ||h_C||^2].
All chosen separated pairs are distinct and their energies are nonnegative, so enlarge to all such pairs and apply (2). The number of chosen nonseparated pairs for each C is <=d_n, giving (3). This establishes an estimate on the energy density of arbitrary functions, not only on their squared state density.

In particular let P_epsilon=1_[0,epsilon](L_n) on the full raw or invariant space. For f in ran P_epsilon, spectral calculus gives ||L_n f||^2<=epsilon D_n(f). Therefore
    A_W(f) <= [sqrt(p_n)+sqrt((n^4/K)(epsilon+162))]^2 D_n(f).    (4)
It also holds for any individual f satisfying that spectral moment inequality, without a band assumption. The constant 162 comes only from the conservative neighbor count; no improvement of it is asserted as physical progress.

For arbitrary eta>0 let H_C={a_C>=eta}. The weighted exceptional energy then obeys
    n^(-4) sum_C ||1_(H_C) Q_C f||^2
       <= (1/eta)[sqrt(p_n)+sqrt((n^4/K)(epsilon+162))]^2 D_n(f)    (5)
on the band. This is a relative estimate even as D_n(f) tends to zero; in particular constants cause no issue because their energy is zero. It does not assume bounded higher moments of f or of its block differences.

If W is the whole torus then K=N^4 and a_C is the same global bad-block fraction for all C. If W is an m^4 cube of translations with n<=m<=N then K=m^4 and the bound is local on the larger m-neighborhood of each updated cube. At fixed epsilon, growing n and m/n tending to infinity make the coefficient in (4) tend to zero uniformly in beta and N. More quantitatively, for any target relative error and fixed eta>0 one may first take n large enough for p_n to be small, then choose m/n sufficiently large independently of the cutoff (provided that the torus fits this neighborhood). With a fixed ratio m/n this gives a constant error, not necessarily vanishing at refinement. At m comparable to n the crude bound may be entirely vacuous.

## 4. What this does for the conditional-angle problem

The earlier two-projection inequality in BP-03-OVERLAPPING-BLOCK-ANGLE-FILTER.md involves conditional parent residuals, not just the state f. Localization of f on a rare event does not establish a relative bound for those residuals. The present estimate supplies such a relative bound, averaged over translated blocks, for the precise events H_C above and for low spectral bands of the SAME normalized generator L_n.

For example, suppose a future conditional two-child estimate for a parent C proves
    ||1_(H_C^c) Q_C f||^2 <= K0 (||Q_A f||^2+||Q_B f||^2)
with child updates A,B contained in C. If H_C is an exterior-C exceptional event on which the good-angle estimate is not required, and is contained in the set where a_C>=eta, then summing (5) could absorb the discarded parent energy on the low band when its coefficient is <1. This is merely a conditional use of (5). We have NOT proved such a good-angle estimate, or that its exceptional set is described by these markers. In fact typical conditional-angle proofs would need to control precisely the adjacent interface, whereas our relative coefficient becomes small only upon averaging sufficiently many separated blocks. The marker neighborhood can include remote blocks whose fluctuations may have no bearing on the angle. A rare bad configuration at one immediate boundary is not excluded by (5). Also the low band of one scale is not automatically a low band of a different generator; recursive use would need a separate comparison.

The abstract commuting-projection argument works for many local Gibbs models; its only non-Abelian input here is the genuine group-commutator conditional rarity p_n inherited from the preceding proof. In an Abelian group the anchor-poor event is certain, so that particular small p_n input fails. But free three-color Gaussian models can also possess abundant local nonparallel curvature vectors; the present relative energy bound alone cannot be a sufficient mass-gap mechanism. No uniform conditional correlation estimate r(A,B), complete interacting block inequality, BP-03 collective completion, BP-04 through BP-07, or historical continuum gate closure is claimed. It remains an open problem to turn noncommuting fluctuations into suppression of transmission of physical information across an overlapping interface.

## 5. Prior art, diagnostics and handoff

The general locality of conditional Gibbs updates and commuting-projection identities are standard. Related literature on local projection sums and products includes Anshu, Arad and Vidick, Simple proof of the detectability lemma and spectral gap amplification, Phys. Rev. B 93, 205142 (2016), DOI 10.1103/PhysRevB.93.205142, arXiv:1602.01210 (publisher abstract inspected). Its gap amplification results assume a gap and are not invoked here to prove one. The candidate technical increment is (2)-(5) for the actual Wilson block generator and the inherited non-Abelian events, especially the relative energy bound rather than the earlier state-weight bound. No claim that these projection estimates are fundamentally new or that the exact application is absent from literature; independent proof and priority review open.

Diagnostics in JS: 180 numerical inequalities in small interacting one-dimensional binary Gibbs measures (N=6,8, update sizes 1,2, three couplings, five deterministic functions, three translation sets), checking the general weighted-energy estimate with one-dimensional normalization; maximum squared separated-projection commutation residual 1.20e-32. Another 92 cyclic neighbor-count checks over N=8,12,16,24,32 and all n<=N verified min(N,2n+1). These checks concern finite-dimensional algebra/geometry, not Wilson simulations or a computation of its spectral gap. No executable files changed or full repository suite run. Record the candidate derivation in ORIGINAL-PROOFS.md without incrementing the proof-progress counter.

Next acceptance target: establish a genuinely interacting conditional-angle estimate for the immediate physical overlap, or an all-function replacement for it whose exceptional sets can actually be controlled by the relative energy budget. Do not iterate remote bad-fraction estimates in place of that missing mechanism.
