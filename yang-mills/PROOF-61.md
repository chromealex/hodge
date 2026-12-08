# Stage 61 — repeated-history bounds imply actual spectral-band exceptional-mass estimates

Scope: finite periodic SU(2) Wilson theory, beta>=8 and spatial extents divisible by four for the Wilson corollaries. Actual normalized positive physical transfer P in stationary L2(mu), temporal spacing a>0. Uses the earlier Stage 18/19/53 chessboard arguments, subject to independent review. This stage does not prove a weak-coupling mass gap or continuum construction.

## 1. Abstract repeated-event compression lemma

Let P be a positive selfadjoint Markov contraction with a nonnegative kernel, and D a measurable event. For an integer B>=1 put Q=1_D (multiplication projection), K=Q P^B Q on L2(D). Assume the stationary skeleton probabilities obey Pr(U_0,U_B,...,U_((n-1)B) in D)<=exp(-n R) for every n>=1, R>=0. These probabilities equal <1_D,K^(n-1)1_D>. K is positive selfadjoint and positivity preserving. For every bounded f supported on D, |f|<=c 1_D, hence <f,K^k f><=c^2<1_D,K^k 1_D> by the nonnegative kernel. Taking kth roots by the spectral theorem excludes spectral support above exp(-R) for all bounded f; their density gives ||K||<=exp(-R). This works without assuming the indicator projection commutes with P. No probability of D alone suffices: for a reversible two-state chain of stationary rare probability d and centered eigenvalue lambda near one, the rare state's stay probability d+(1-d)lambda is near one and the centered eigenvector has mass 1-d there.

Let H=-log(P)/a and E_band=1_[0,E](H) (or its centered or symmetry-sector subprojection), E>=0. P^B>=exp(-BaE) E_band. Compress by Q and take norms:
    ||Q E_band||^2 <= min(1,exp(BaE-R)).
Thus every normalized vector in the band, including arbitrary superpositions and density mixtures, satisfies the same exceptional mass upper. This is a relative operator estimate, not a vacuum probability used in place of the excited-state law.

## 2. Stronger exponential tilt form

For any bounded real slice function X and alpha>0 suppose for all n the stationary skeleton satisfies E exp(alpha sum_(j=0)^(n-1) X(U_(jB)))<=exp(n C). Put M=exp(alpha X/2), K=M P^B M. The moments equal <M1,K^(n-1) M1>. As M is bounded above and away from zero at each finite cutoff, the bounded-vector domination argument of section 1 gives ||K||<=exp(C). Consequently P^B<=exp(C) exp(-alpha X) as a quadratic form by congruence with M^-1. More directly, P^B>=exp(-BaE) E_band implies ||M E_band||^2=||M E_band M||<=exp(C+BaE). For every normalized psi in the band,
    int exp(alpha X) |psi|^2 dmu <= exp(C+BaE).
Chernoff then gives band mass of X>=x at most min(1,exp(C+BaE-alpha x)). For a mixed state use linearity. This is a multiplicative form estimate on the actual spectral band. It does not assert a log-Sobolev inequality or uniform density ratio between arbitrary eigenstates and vacuum.

## 3. Application to actual Wilson spacetime bounds

Stage 53 section 1's heterogeneous upper-orthant estimate is for arbitrary distinct four-dimensional plaquettes, not just one slice. For fixed finite spatial extents and beta take the temporal circumference through multiples of four to infinity, keeping any finite list of times and specified spatial faces fixed and distinct. The physical cyclic orbit law of Stage 27 converges for bounded measurable cylinder products by the positive trace-class transfer and vacuum projection (insert bounded multiplication operators at the specified time separations). The entropy bound B_ent tends to
    1+6 log 2+(1/4) sum_spatial (1/L_i) log(beta/8).
Thus Stage 53's mixed threshold and positive-increment product argument apply to ANY finite list of distinct spacetime spatial faces on the stationary physical path, including any number of distinct skeleton slices. The bound is uniform in the number of specified times after this limit; take the limit separately for each fixed n, then n->infinity at fixed spatial lattice. No independence of slices or interchange with the spatial continuum is assumed.

For a prescribed distinct spatial face set F and thresholds u_p in [0,2], let D={e_p>=u_p for every p in F}. Here e_p=1-s_p. At each of n skeleton times the same set of faces is prescribed, yielding n|F| distinct spacetime faces. Stage 53 gives the repeated-event rate
    R=(7 beta/32) sum_F (u_p-768 B_ent/(7 beta))_+.
By section 1 the actual spectral-band mass is <=min(1,exp(BaE-R)). This is new compared with using Stage 53 at a single time in the vacuum.

For deterministic spatial weights 0<=w_p<=1, W=sum w_p and X=sum w_p e_p, the same Stage 53 exponential-moment proof on the list of n distinct skeleton slices gives
    E exp(alpha sum_j X(U_(jB))) <= exp[n(12 B_ent+1)W], alpha=7 beta/64.
Section 2 yields the actual all-band exponential moment and tail
    int exp(alpha X)|psi|^2 dmu <= exp[(12 B_ent+1)W+BaE],
    Pr_psi(X>=x) <= min(1,exp[(12 B_ent+1)W+BaE-alpha x]).
The calculator may use an upper on W and on B_ent. This holds for arbitrary normalized physical band states and no volume factor for specified local weights. It bounds spatial action on raw slice fields; it does not claim that a gradient-flowed distribution is Wilson. The proof of section 2 also applies to the actual even or odd reducing sectors by restricting the band projection, not by using a signed odd kernel as a Markov kernel.

## 4. Connected large-field clusters in spectral states

The spatial face graph has degree <=12. There are at most 48^(j-1) connected j-face sets through a specified root. For chord threshold delta in (0,2], take u=delta^2/2. For each such set the preceding repeated-event rate is j R1, R1=(7beta/32)(u-768B_ent/(7beta))_+. Union over the specified sets in the spectral state's classical multiplication-event law gives
    Pr_psi(root in bad component of size >=j)
      <= min(1,exp[BaE-j R1+(j-1)log48]).
For anywhere on the spatial torus multiply the uncapped upper by M=3V. This uses the spectral-band bound BEFORE the union, with no global density bound on eigenfunctions. Equivalently a per-slice union followed by a spacetime product estimate would charge the same combinatorial factor per time. Code uses outward log enclosures. If the raw rate is negative it reports the trivial bound, never infers an actual failure of regularity.

For fixed threshold delta>0 and bounded entropy B_ent along the conditional Stage 17 UV scaling, R1 grows linearly in beta and BaE can stay bounded at fixed physical skeleton time. Thus the fixed-root large-field spectral mass is exponentially small in beta; on fixed physical boxes log M=O(beta) and a sufficiently large FIXED cluster size j makes the anywhere upper tend to zero. The same caveats as Stage 17 apply: the running scale is not proved and this is not a bound on all possible weak-field excitations. These estimates are upper bounds for the probability of large raw defects measured in states of bounded energy, not estimates of their energy eigenvalues. In particular no suppression of winding cycles follows simply from absence of large plaquette clusters.

## 5. Connection to Stage 60 and remaining central obstacle

If an actual Stage 60 row witness q_chi obeys q_chi<=q0<1 off a set D, and D is contained in an event with the spectral mass bound m above, then every normalized band vector of parity chi has <psi,P psi><=q0+(1-q0)m. If this is strictly less than exp(-aE), the band in that sector is empty. The same comparison can be formulated for an independently justified row witness at an exact power of P. We do NOT have an estimate proving that the true row witness is bounded below one on the good fields, or that its exceptional set is controlled by the raw large-field events here. The dominant Bernoulli bound remains trivial at weak coupling. A near-flat field can carry global holonomy. Therefore the new theorem supplies one half of a possible relative spectral argument, not the weak-coupling gap.

The central-sector separation is not the whole problem: the even sector, actual nonperturbative scale, renormalized nonzero correlation functions, complete quantum spectral control, and spacetime continuum existence remain open. No novelty or formal verification claim. All analytic arguments, notably inherited chessboard bounds, require independent review. Tests check arithmetic and two-state toy diagnostics, not the actual Wilson spectrum.

Internal references: PROOF.md, PROOF-17.md, PROOF-18.md, PROOF-19.md, PROOF-27.md, PROOF-53.md, PROOF-60.md.
