# Stage 113 — repeated path events and energy-band boundary weights

Scope: actual finite periodic spatial SU(2) Wilson theory, positive normalized physical transfer P in stationary L2(mu), restored stationary Euclidean path of Stages27,35,37. Extend the repeated slice-event mechanism of Stage61 to events of full finite spacetime intervals, including temporal links. Apply to reflection-symmetric temporal defect events using Stage53 under its hypotheses, and bound a specified class of near-central bare winding boundary events under the long-loop assumptions of Stage104. No physical gap or continuum construction. Independent analytic review required.

## 1. A path-event kernel need not be positive semidefinite

Fix an integer B>=1 and a measurable gauge-invariant event D on the FULL path interval [0,B], including its temporal links. Assume time reflection through B/2 preserves D (up to null sets). Let H=L2(mu)^gauge be the physical slice space, and define K_D by

    <f,K_D g>=E[conj(f(V_0)) 1_D g(V_B)].

This is a bounded operator: Cauchy-Schwarz in the stationary path gives norm <=1. It is positivity preserving (nonnegative integral kernel in the sense of a measure kernel), and is selfadjoint by stationarity and reflection of the actual restored path. It is NOT necessarily positive semidefinite. For example, on a uniform binary reversible chain with transition probabilities 3/4 to stay and 1/4 to switch, the switch-event kernel has eigenvalues +-1/4. No unjustified order 0<=K_D<=P^B is used.

By the full-slice Markov splitting of Stage37, future and past restored variables are conditionally independent given the COMPLETE common spatial slice, and the conditional prediction of any invariant interval function is an invariant function on that slice. Thus concatenating copies of the event on consecutive B-step intervals gives the exact identity

    Pr(D_0,...,D_(n-1))=<1,K_D^n 1>.

Adjacent intervals may share their endpoint spatial fields; this is intentional, and the proof conditions on the full shared slice, not on independent endpoints or on a coarse observation. The identity follows iteratively for bounded functions, using stationarity. It applies to the actual law, not a Markov assumption for the retained or event process.

Suppose these repeated-event probabilities are <=p^n for EVERY n>=1, 0<=p<=1. For bounded f in H, positivity preservation and the nonnegative kernel imply

    0<=<f,K_D^(2n) f> <= ||f||_infinity^2 <1,K_D^(2n)1>
                       <= ||f||_infinity^2 p^(2n).

The first inequality is selfadjointness, and the second follows by absolute value and domination by the constant. The spectral theorem excludes spectral support with |lambda|>p (use the even moments), and density of bounded invariant functions extends the result to all H. Hence ||K_D||<=p, including any negative eigenvalues. The proof does not treat an interval event as multiplication on the physical slice. The conclusion also follows if the repeated bounds hold only at every even n. At p=0 it is interpreted exactly.

## 2. Endpoint weights for arbitrary physical band vectors

For any normalized physical vector psi, put psi_t=psi(V_t), and m_D(psi)=E[1_D |psi_0|^2]. Reflection makes this equal to E[1_D |psi_B|^2]. Expanding the square yields the exact identity

    m_D(psi)=Re <psi,K_D psi> + (1/2) E[1_D |psi_B-psi_0|^2].

The second term is bounded by the unrestricted increment energy <psi,(I-P^B)psi>, by stationarity and reversibility. Thus the actual operator-form bound on the endpoint-weighted path event is

    m_D(psi) <= p ||psi||^2 + <psi,(I-P^B)psi>.           (1)

Here m_D defines a nonnegative multiplication form after conditioning the path event on the initial complete slice; the estimate does not require the event itself to depend only on that slice. For psi in the spectral band H_phys=-log(P)/a<=E, normalized, spectral calculus gives

    m_D(psi)<=min(1,p+1-exp(-BaE))<=min(1,p+BaE).          (2)

This holds uniformly over all superpositions in that band and mixtures by linearity. On a bounded physical band with B a->0, a repeated-event probability bound p->0 therefore controls the endpoint weights of such bad interval histories. It also controls off-diagonal matrix elements of the nonnegative endpoint multiplication form within the band by Cauchy-Schwarz. This is not a relative bound of the exceptional increment energy in units of the total increment energy: the weighted increment could still be concentrated on D. A single stationary rare probability, rather than a repeated bound, does not justify the operator estimate. For nonsymmetric D one can use a symmetric superset (with its own repeated bound); no general symmetric-kernel assertion is made for D alone.

## 3. Application to actual temporal plaquette defects

Under Stage53 hypotheses beta>=8 and spatial extents divisible by four, its heterogeneous upper-orthant bounds on cyclic four-dimensional Wilson measures yield the weighted exponential-moment upper

    E exp(alpha sum_p w_p e_p) <= exp[(12 B_ent+1) sum_p w_p],
    alpha=7 beta/64, e_p=1-s_p, 0<=w_p<=1.

Here B_ent is the stationary entropy upper of Stage53/61. We explain the extension to full temporal-face events, not only spatial slice multiplication observables. For any fixed bounded gauge-invariant observable on a finite restored interval, integration of its internal spatial and temporal variables in the unfixed cyclic law gives a physical interval operator with kernel bounded in absolute value by the observable sup norm times the positive full interval transfer kernel. This is obtained by inserting the observable in the very same gauge-integrated product of Wilson factors that defines the physical transfer. The orbit endpoints can be gauge averaged since the observable is invariant under the independent slice gauges. The resulting operator is bounded by kernel domination and the norm of the positive full transfer power. The cyclic expectation is its trace against the complementary power of the physical transfer, divided by the cyclic trace with consistent normalization. Normalize by the top eigenvalue and send temporal circumference through multiples of four to infinity with the finite interval fixed. Trace-norm convergence of the complementary powers to the vacuum projection (positive trace-class transfer and simple top eigenvalue, Stages01/27) gives the actual stationary interval expectation; its finite-window law is exactly the restored path of Stage35 after integrating temporal variables as there. This also follows directly by the vacuum endpoint weights in that stage. Boundedness suffices for measurable defect indicators and exponentials on the finite interval. Thus Stage53's moment bound passes to all distinct specified spacetime faces in any fixed finite stationary interval, with B_ent=1+6 log 2+(1/4) sum_i L_i^-1 log(beta/8). This limit is taken separately for each finite list at fixed spatial torus and beta. No uniform interchange of time and spatial limits is made.

Choose reflection-symmetric weights on faces within [0,B] so no positive-weight face is shared by consecutive copies. For instance use temporal plaquettes on bonds 0,...,B-1 with symmetric weights; any included spatial faces must lie strictly inside the interval. Set X=sum w_p e_p, W=sum w_p, D={X>=x}. The same reflection preserves the event. In n consecutive intervals the face sets are distinct and the simultaneous event implies the total weighted defect is >=nx. Chernoff and the preceding moment bound give

    Pr(D_0,...,D_(n-1))<=exp(-n R),
    R=[alpha x-(12 B_ent+1)W]_+.

Using (2), any normalized physical band vector has endpoint-weighted mass of D <=min(1,exp(-R)+BaE). This extends Stage61 from spatial multiplication events to full spacetime events including temporal links, with an explicit extra increment budget. For a fixed local temporal face event (B=1) and fixed threshold x>0, reflection through the bond midpoint preserves the plaquette defect (inversion/conjugation leaves the real trace unchanged). At fixed spatial lattice, B_ent=O(log beta), so R grows linearly at large beta. Along the conditional Stage17 scaling with bounded entropy, the same statement applies at a fixed threshold and bounded W with positive rate. No estimate for a growing slab with small total action threshold relative to W follows; in particular inserting the Stage112 minimum into this extensive raw-defect estimate need not be informative.

## 4. Actual rarity of the near-central bare winding boundaries in long-loop scaling

A separate estimate uses the actual conditional convolution law of Stages103–105, rather than the extensive action tail. Take a spatial direction i of length L, transverse area k, and all k parallel straight winding loops. Stage104 selects a private plaquette-independent union with at least m=floor(L/3) links on each loop, using a transverse proper 3-coloring and longitudinal residues. At a fixed time, condition on the complete three-slice exterior Z of these links (including the full adjacent slices and temporal links). The conditional holonomies are independent, with density rho_i relative to normalized Haar satisfying

    ||rho_i-1||_infinity<=s(q), q=exp[-m/(4 beta+2)],
    s(q)=(1+q)/(1-q)^3-1.

At beta=0 each is exactly Haar. Importantly this individual density estimate and conditional independence do NOT require the stronger smallness of k*s(q) used for arbitrary functions in Stage104.

Let C be the central-slice event that EVERY parallel loop satisfies |s(W_i)|>=1/2. Its Haar one-loop probability is <=3/4: the scalar Haar density (2/pi)sqrt(1-u^2) is >=1/4 on [-1/2,1/2] using pi<4 and sqrt(3)>1. If m/(4 beta+2)>=6, then q<=2^-6 and s(q)<=1/8 by the elementary series formula (also at beta=0 without this length condition). Thus each conditional probability is <=(1+1/8)*3/4=27/32<7/8. Conditional product yields

    Pr(C|Z)<= (7/8)^k <= 2^-floor(k/8)=p_C.

The last dyadic bound follows from (7/8)^8<1/2. At beta=0 the same bound follows directly. We deliberately use the weaker common upper for either case. By the local stationary conditional law (Stage73), the same estimate holds conditional on ALL other links outside the selected central variables in a larger finite stationary window: at every specified interior time the incident Wilson factors alone determine the tilted product. In particular any prescribed distinct times have joint C-event probability <=p_C^n by successive conditioning; the events at all other times are measurable off the selected variables of the updated slice. No independence of the stationary slices is assumed. The window can contain all specified times with endpoints outside them.

Apply Stage61 to C at skeleton spacing one. Every normalized physical band state has stationary slice mass

    ||1_C psi||^2 <= min(1,exp(aE) p_C).                  (3)

For a path event D whose initial endpoint lies in C (e.g. simultaneous near-opposite central boundary neighborhoods with all parallel loops on each endpoint close to the corresponding central signs), the endpoint-weighted mass is also bounded by (3), directly by inclusion. Alternatively the symmetric event requiring both endpoints in C has a repeated path probability <=p_C^(n+1), since concatenation imposes C at each of n+1 distinct endpoints, and (2) also applies. The neighborhood radius in the earlier worst-exterior witnesses can be chosen so that C contains all its near-central winding fields. The estimate does not claim that every unfavorable boundary belongs to C, or that center-even observables alone exhaust the physical spectrum.

At fixed positive physical spatial lengths with L and transverse extents of order a^-1, a(1+beta)->0 ensures the length criterion eventually and k of order a^-2 makes (3) vanish exponentially in transverse area for bounded E. These are explicit conditional scaling assumptions, compatible with the unproved Stage17 law; no scale is constructed. This is a different order of limits from Stages111–112 (fixed torus then beta->infinity). At fixed torus and large beta the long-loop certificate generally fails. Only bare winding products are covered, not flowed/dressed fields. Thus the extreme coherent bare winding boundaries of the previous fixed-geometry obstruction are spectrally negligible in this specified joint scaling, without implying that all slow boundary transmission is negligible.

## 5. Remaining obstruction and implementation

Equation (1) is an actual all-function energy-relative ADDITIVE bound for endpoint-weighted path events, with a repeated probability hypothesis; it does not provide a small RELATIVE exceptional energy coefficient. Nor does (3) bound the norm of the full retained-history conditional channel or all coherent boundary events. Local rare events or a specified neighborhood of a worst boundary cannot establish the uniform unconditional correlation target of Stage109. The next obligation is a collective estimate on the complement of the controlled rare events (or a relative bound on their energy contribution) for the actual physical path at growing scales. Neither running scale, continuum existence/nontriviality nor a weak-coupling mass gap is proved.

path-event-spectral-weight.mjs implements rational endpoint budgets, Stage53 defect rate using supplied certified entropy upper and disjoint symmetric face weights, Stage104 long-loop geometry and conservative dyadic central event rate, and an exact binary switch-event diagnostic showing why even powers are needed. Large decay exponents are recorded symbolically and materialization is capped at 4096, which weakens the numeric bound. The code uses exp(aE)<=2^ceil(2aE) for the slice spectral estimate. The tests are finite algebra/arithmetic checks, not Wilson spectrum integration or independent analytic verification. No novelty or formal verification claim.
