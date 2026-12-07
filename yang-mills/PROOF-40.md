# Stage 40 — relative endpoint energy of the overlapping-block Markov reference

Scope: pure SU(2) finite periodic spatial Wilson model, exact stationary gauge-invariant time path of Stages 35–39. Eliminate a specified cumulative set of spatial columns, retain all temporal links, and bound the sizes and count of its plaquette-conflict components. This stage establishes an actual relative operator comparison for the adjacent-pair block Markov reference of Stage 39 and an exact factorization of its block spectrum. It does NOT prove an independent uniform collective gap for that reference at weak coupling. UV assertions are conditional on H_UV of Stage 17. Paper derivations requiring independent review; no novelty or formal verification claim.

## 1. Endpoint conditional expectation and block transfer

Let H=L2(mu)^gauge be the physical ground-state Hilbert space, P its actual positive selfadjoint Markov contraction, and h=1 the constant vacuum in this representation. Fix a complete retained block Z on [0,d], d>=1, including retained spatial links at all its slices and temporal links inside it. Let W be the L2 space of its gauge-invariant observables in the exact stationary block probability. Use ordinary stationary L2 inner products on both H and W.

Define J0:W->H by J0 F=E[F(Z)|V_0] and J1:W->H by J1 F=E[F(Z)|V_d], identifying both endpoints with the same spatial-slice probability. They are contractions preserving constants; their adjoints B_i=J_i* map f in H to E[f(V_i)|Z]. All maps preserve the invariant spaces: the true joint law is invariant under independent spacetime vertex gauges, conditional expectation is equivariant, and for endpoint observables the fixed spatial action is the same at each endpoint. One may equivalently use compact orbit spaces and their pushforward probabilities. By stationary time reversal within a block, with temporal orientations reversed, the unitary involution U on W of reflecting the block satisfies J1=J0 U, B1=U B0.

Let K act on W by conditional expectation of an observable in the next adjacent block given the current block, using the exact adjacent-pair law, as in Stage 39. Adjacent blocks share a spatial slice. Their complete past and future halves are conditionally independent given the FULL boundary spatial field V_d, by the original restored stationary path splitting of Stage 37. Thus
    K=B1 J0.
For invariant functions the conditional law depends only on the current block orbit: a gauge transformation of the current block extends to the neighboring one by extending the common boundary gauge, and the next observable is invariant. Consequently the Markovization of the raw retained blocks restricts to this K, or equivalently the adjacent-pair Markovization of the block orbit law has the same invariant correlations. It preserves the exact stationary W marginal. No assumption of independence given just the retained boundary slice is made.

Define the endpoint operator on the FULL physical space
    T_d=J0 B1=J0 U B0.
It is a selfadjoint contraction, preserves constants, and is positivity preserving as a composition of conditional expectations. It is a reversible Markov operator, not necessarily positive semidefinite. Interpret it as sampling a retained block conditional on the full start state, then sampling the end state from its posterior given that retained block, without conditioning additionally on the start state. This uses the actual stationary endpoint weights, not a free boundary approximation. It is not claimed to be a reduced single-slice Hilbert space or exact time power.

## 2. Actual relative deficit comparison, including rare states

Set A=P^d and D=I-J0 B0=I-J1 B1; equality of the two posterior deficits follows from reflection U. For every physical f,
    <f,D f>=E Var(f(V_0)|Z)=E Var(f(V_d)|Z).
The equalities use the stationary endpoint law and the norm identity for conditional expectation. For complex f use conditional squared absolute deviations. The identity
    <f,(I-T_d)f>=<f,D f>+(1/2)||B0 f-B1 f||_W^2
shows D<=I-T_d as quadratic forms. This follows by expanding the squared difference and using ||B0 f||=||B1 f||, and selfadjointness of T_d.

By Stage 39 the actual conditional maximal correlation of the FULL endpoint variables given Z is <=b=tanh(D_d/4), or any justified upper below one, where
    D_d=4 beta s m tanh(beta s)^(d-1)
for component size <=s and count <=m. Therefore the difference between the true endpoint covariance and its conditional-product version obeys
    |<f,(P^d-T_d)g>|
       = |E Cov(f(V_0),g(V_d)|Z)|
       <= b sqrt(<f,D f><g,D g>).
The equality uses the Markov identity for the full endpoint path and the definition of T_d; the inequality is conditional covariance Cauchy-Schwarz, then ordinary Cauchy-Schwarz over Z. The covariance convention conjugates the first argument. In particular -b D<=P^d-T_d<=b D, including on the entire centered physical space. Using D<=I-T_d gives the relative comparison
    (1-b)(I-T_d)<=I-P^d<=(1+b)(I-T_d).
No additive error divided by a tiny physical deficit occurs. The conclusion is valid at every finite beta and volume with the justified separator coefficient b; it includes functions supported in rare sectors and needs no lower bound on their stationary probability. It compares energies on the same full physical Hilbert space. Since 0<=D<=I and P^d>=0, it also proves T_d>=-b I. Negative eigenvalues are allowed but controlled.

On H perpendicular to the constant let delta_A=inf spec(I-P^d), delta_T=inf spec(I-T_d). Then
    (1-b) delta_T<=delta_A<=(1+b) delta_T.
In particular a lower delta>0 on delta_A gives delta_T>=delta/(1+b) and ||T_d|centered||<=max(b,1-delta/(1+b)). Conversely a lower g on delta_T yields delta_A>= (1-b)g. These are comparisons, not a proof of either positive uniform gap without an independent input.

## 3. Exact collective spectrum of the block reference

The invariant centered subspaces of H and W are preserved by all four conditional-expectation maps. On these spaces K=B1 J0 and T_d=J0 B1 give, for every integer j>=1,
    K^j=B1 T_d^(j-1) J0,
    T_d^j=J0 K^(j-1) B1.
The identities follow by multiplication, with exponent zero interpreted as identity. The nonzero spectra of K and T_d agree even without compactness: for z!=0 the invertibility of zI-J0 B1 implies that of zI-B1 J0 with inverse z^-1[I+B1(zI-J0 B1)^-1 J0], by multiplication; interchange the maps for the converse. Hence the nonzero spectrum of the centered block operator is real, although K need not be selfadjoint. This is a statement on the actual adjacent-pair reference, not the original retained multiblock law.

Put t=||T_d|centered||. Since T_d is selfadjoint, ||T_d^j||=t^j; since conditional-expectation maps have norm <=1, for ell>=1,
    t^(ell+1)<=||K^ell|centered||<=t^(ell-1).
Use the convention t^0=1 even if t=0. The left inequality uses the second factorization at j=ell+1. For the stationary Markov reference the norm of K^ell on centered block functions is exactly the maximal correlation between two complete blocks ell transitions apart, without assuming reversibility of K. If blocks share a nonconstant invariant boundary observable, K has one-step centered norm one: a function of the start boundary of the next block is exactly known from the end boundary of the current one and has the same stationary norm. Such boundary sharing is why a one-step norm test on blocks can be vacuous even when t<1.

If an independent proof supplies ||K^ell|centered||<=q<1, then t<=q^(1/(ell+1)), so delta_T>=1-t. The relative comparison yields
    Delta_phys >= -log(1-(1-b)(1-q^(1/(ell+1))))/(a d)
                >= (1-b)(1-q)/[(ell+1) d a].
Here the second inequality uses 1-t^k<=k(1-t) and -log(1-x)>=x. This controls the FULL physical spectrum, without a finite-window reconstruction error, without a density comparison accumulated over ell block transitions, and without assuming K positive or selfadjoint. Its hypothesis concerns the exact adjacent-pair reference K, not an arbitrary approximate reference; q must bound all centered invariant block functions. This uses its exact factorization rather than the Stage 38 approximation through observed test vectors. A reference norm from a model of lower dimension or from selected loop observables is not enough.

Conversely, an actual lower fine physical gap gives an upper on K^ell via section 2 and the upper norm sandwich. In particular the already known Stage 03 strong-coupling ratio r<=beta/(1-6 beta) for beta<1/7, spatial extents >=4 (a weakened form of that stage's temporal spectral rate), gives delta_A>=1-r^d. With justified separator b, the reference correlation is <=max(b,1-(1-r^d)/(1+b))^(ell-1). This recovers a reference estimate in a previously certified regime, not a new strong-coupling range or a weak-coupling gap. The code also accepts an externally supplied actual fine ratio upper explicitly as a hypothesis. At weak coupling, the relative equivalence shows that proving a uniform block-reference gap still addresses the original collective spectral problem, rather than automatically following from small conditional memory.

## 4. Symbolic scale and the missing collective bound

Use the Stage 39 separator plan with no accumulation budget: for m<=2^M, size<=s, and target j>=1, choose d=1+h 2^k, k=ceil(2 beta s/log2_lower), h=M+j+ceil(log2(max(1,4 beta s))). It gives D_d<=2^-j and b<=2^(-j-2), or an outward weakened materialization at finite precision. The actual relative energy comparison needs only this single separator bound, not a factor proportional to the number of blocks. On any chosen slab the Stage 39 separate relative law comparison remains available if needed for other purposes.

Under conditional H_UV, at fixed physical spatial box use M=3 k_UV_upper+2 (an upper on log2 number of components) as in Stage 33. At fixed s,j the sufficient physical block width da is O(a exp(2 beta s)(1+beta)), tending to zero for s=1 since s_UV=3 pi^2/11>2. The finite rational audit uses the slightly more conservative slope s_UV_lower-2s log2_upper/log2_lower; it keeps d symbolic if huge. If 2 d a<=L, a positive integer ell with (ell+1)d a<=L exists. If at such a separation a common q<1 is proved for the actual K^ell, the full gap is >=(1-b)(1-q)/L. Neither the existence of enough blocks nor conditional memory control proves that q. The examples insert q=1/2 merely to illustrate the conditional budget. For s>=2 the sufficient shrinking-width slope is not positive; this does not assert that actual blocks must be large or that the mass vanishes. No exchange of spatial thermodynamic and continuum limits is made.

## 5. Exact finite diagnostics

For finite endpoint/block laws with reflection involution z->Uz, the test module constructs the entire endpoint joint law, exact conditional channels, J0,J1,B0,B1, K, T, posterior deficit D, and verifies all conditional maximal correlation bounds by rational PSD of the complete conditional covariance matrices. It checks reflection, adjoints, weighted reversibility of T, the relative form inequalities, the lower spectral bound -b, and both power factorizations independently. Structural zeros in a conditional endpoint table are handled by removing zero marginal rows or columns, without omitting any supported state. The original exact endpoint channel must be positive semidefinite. These are finite diagnostic models, not computed Wilson spectra.

For a symmetric two-state chain with nonnegative ratio r<1, observing the ordered pair of full endpoints makes conditional b=0 and T=P^d (in the toy d is one). The overlapping pair-reference has one-step centered norm one, and at ell>=1 the norm is r^(ell-1) by the isometries of full endpoint observation and the power factorization. The diagnostic also includes independently noisy observations of the two endpoints.

Positivity of T cannot be inferred merely from positivity of the original endpoint operator and reflection symmetry. For an explicit two-state example, let endpoint signs x,y be +-1, and choose a label z=0 or 1 each with probability 1/2. Given z=0 use probability [1+(x-y)/4+xy/8]/4, and for z=1 transpose the endpoint variables. Both conditional laws are positive, with stationary uniform endpoint marginals after averaging. The exact centered endpoint ratio is 1/8, whereas the conditional-product endpoint ratio is -1/16. The conditional centered correlation is (1/8+1/16)/(1-1/16)=1/5. This example satisfies the relative form comparison and illustrates why the proof uses the selfadjoint endpoint norm including negative spectrum rather than assuming positivity. It is not claimed to occur for Wilson fields.

## 6. Implementation and remaining obligations

block-spectrum.mjs implements the relative deficit, norm-power, inverse reference bridge, separator and conditional UV certificates, as well as exact finite endpoint/block matrix diagnostics. Arithmetic is BigInt rational, or outward dyadic/log enclosures and symbolic powers. The emitted test module is replayed with its mathematical dependencies. Independent mathematical review and formal verification remain open.

The new result is an all-beta relative comparison to the exact block reference and a full spectral reduction with no accumulated additive comparison error. It establishes no independent uniform q at weak coupling. The reference still involves the actual stationary posterior and can encode collective slow modes. The actual nonperturbative physical scale, thermodynamic control, uniform weak-coupling full physical gap, continuum construction/nontriviality, and extension beyond SU(2) remain open. No Millennium solution or novelty claim.

References: PROOF-03.md (or the Stage 03 layer proof, see repository stage numbering) for known strong coupling, PROOF-17.md (conditional scale), PROOF-27.md (actual physical path), PROOF-34.md (conditional covariance), PROOF-35.md and PROOF-37.md (restored path and time splitting), PROOF-38.md and PROOF-39.md (retained-window reference and separator). The endpoint and block comparison is derived above.
