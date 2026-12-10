# QM-83 — Exact relative-gauge character stitching and frustrated swap signs

Baseline a4801443cfbf314eb66e5a1a431b015b69898a18 (QM-82).
Goal: preserve signed representation information in the two-replica source switching formula. We prove an exact local all-spin stitching identity and a sharper conditional obstruction to the unsigned representation, and exhibit a frustrated conditional sign system even on two flat fields. This is not a long-distance signed cancellation estimate.

## 1. Character stitching at switches of replicas

Fix two arbitrary SU(2) configurations and a simple oriented plaquette cycle of four distinct vertices, with oriented link factors U_i,V_i (inverse orientations already included). Let P=prod_i U_i, Q=prod_i V_i in cyclic order. Independently gauge transform the second replica at every vertex, with independent normalized Haar g_i, replacing V_i by g_i V_i g_(i+1)^(-1). Select a nonconstant binary word s_i along the cycle. The first mixed plaquette P' uses the transformed V_i on selected edges and U_i elsewhere; Q' uses the complementary choice. Let b be the number of cyclic switches s_(i-1)!=s_i, so b=2 or 4. In the following identity j,k are SU(2) irreducible spins and d_j=2j+1:

    E_g [chi_j(P') chi_k(Q')]
      = 1_(j=k) chi_j(P) chi_j(Q) / d_j^b.              (1)

Proof: insert unitary representation matrices into the two traces, retaining their matrix indices. At vertices with no switch the adjacent g and g^-1 cancel in the corresponding trace (possibly after cyclic permutation). At a switch the two traces contain respectively one D_j(g) and one D_k(g^-1), or the reverse. Schur orthogonality integrates these two matrix entries into delta_(j=k) times the two crossed index Kronecker deltas divided by d_j. In particular at the switch the deltas reconnect the incoming U factor to the outgoing U factor and the incoming V factor to the outgoing V factor, rather than retaining the original mixed continuations. The g variables at distinct switch vertices are independent; repeating the same contraction at each switch therefore gives one factor d_j^-1 per vertex. The resulting two cyclic index contractions are exactly the original U and V trace words, yielding (1). For b=0 no such delta_(j=k) factor is asserted. The formula also holds for a simple longer loop with nonrepeated vertices by the same reasoning, not automatically for a self-intersecting word with repeated gauge variables.

This is an exact signed character identity conditional on the original fields, not independent randomization of the physical plaquette holonomies. In particular chi_j(P)chi_j(Q) can have either sign. SU(2) characters are real and satisfy |chi_j|<=d_j. The character expansion of the Wilson single-face weight w_t(R)=exp(t Re R) is

    w_t(R)=sum_j a_j(t) chi_j(R),
    a_j(t)=integral w_t(R) chi_j(R) dR.

For t>=0 the coefficients are nonnegative: expand the exponential in powers of the fundamental character divided by two and decompose tensor powers into irreducibles with nonnegative integer multiplicities. This expansion is absolutely and uniformly convergent, since the total absolute contribution at each exponential power is bounded by the value at identity. Hence (1) can be integrated termwise to give

    E_g exp[t(Re P'+Re Q')]
       = sum_j a_j(t)^2 chi_j(P)chi_j(Q)/d_j^b.           (2)

The mixed weight is positive although its individual character contributions can have signs. Its upper bound at fixed t,b is attained at P=Q=1, by |chi_j|<=d_j and nonnegative squared coefficients. This upper is only a single-face estimate; gauge variables shared by neighboring faces do not allow multiplying (2) over a connected plaquette set. In particular a signed termwise bound for a single face is not a signed polymer expansion of the full partition function.

## 2. Alternating exchanges have an extra exact local suppression

Let Z(t)=integral exp(t Re R) dR=a_0(t). For b=2, (2) is bounded by sum_j a_j(t)^2=Z(2t), by character Parseval. For b=4, (2) is bounded by sum_j a_j(t)^2/d_j^2. Since |a_j(t)|<=d_j Z(t), for integer D>=1,

    sum_j a_j(t)^2/d_j^2 <= D Z(t)^2 + Z(2t)/(D+1)^2.   (3)

Here d_j ranges through the positive integers. Haar radial density on S^3 is (2/pi) sin^2(theta) dtheta, 0<=theta<=pi. The inequalities sin^2(theta)<=theta^2 and 1-cos(theta)>=2 theta^2/pi^2 give, by a Gaussian integral extended to infinity,

    e^(-t) Z(t) <= min(1,C t^(-3/2)), t>0,
    C=pi^(5/2)/2^(5/2).

Choose D=floor(sqrt(t)) for t>=1. Equation (3) yields the uniform estimate

    e^(-2t) E_g exp[t(Re P'+Re Q')]
       <= C4 t^(-5/2) for b=4, C4=C^2+C/2^(3/2).      (4)

For b=2 the corresponding bound is C (2t)^(-3/2). The extra inverse power for alternating exchange is a consequence of two more Schur contractions. This does not claim that the original physical correlation decays as a power of beta; it concerns a local relative-gauge average of a partial swap.

## 3. Application to the exact QM-82 inactive marks

For QM-82's min-over-swaps representation, let W_p=exp(beta(Re P+Re Q)), m_p=min over all partial swap weights, and I_p=m_p/W_p in [0,1] be the conditional inactive probability. For any chosen alternating exchange and 0<t<=beta,

    I_p <= (W_swap/W_p)^(t/beta)
        = exp[t(Re P'+Re Q'-Re P-Re Q)].

Indeed I_p<=min(1,W_swap/W_p), which is at most the indicated fractional power. With d_P=1-Re P, d_Q=1-Re Q, the independent relative gauge average and (4) yield

    E_g I_p <= C4 t^(-5/2) exp[t(d_P+d_Q)], t>=1.        (5)

This improves the previous use of gauge caps and separate good-defect thresholds. Use the same inherited joint defect moment as QM-82 (PROOF-53, independent review pending), namely for ordinary periodic N divisible by four, beta>=8 and arbitrary distinct faces J in a single replica,

    E exp(alpha sum_(p in J) d_p)<=exp(b0 |J|),
    alpha=7 beta/64,
    b0=12[1+(6+2/N^4) log 2+log(beta/8)/N]+1.

Set t=alpha, restricting beta so alpha>=1. For vertex-disjoint J, independent relative gauge rotations used in (5) involve disjoint sets of variables. Their insertion into the original two-replica expectation is valid by independent local gauge invariance. The original plaquette defects do not change under these rotations. Conditional on the original fields, the product of inactive probabilities thus averages to at most the product of the RHS of (5). Integrating the two independent replicas and applying their respective defect moment bounds gives

    Pr(all J inactive) <= [C4 alpha^(-5/2) exp(2b0)]^|J|.

For arbitrary J choose a vertex-disjoint subset of size at least |J|/96, exactly as QM-82. When v=C4 alpha^(-5/2) exp(2b0)<1, obtain

    Pr(all J inactive)<=exp(-q |J|),
    q=[(5/2)log alpha -log C4-2b0]/96.                  (6)

Along beta->infinity, beta=O(log N), this proves q >= (5/192)log beta - O(1). It improves the coefficient of log beta obtainable from the coarse cap method of QM-82. The dual cut argument of QM-82 then again implies that the two specified embedded-plane links connect with probability tending to one uniformly in their separation. This uses the inherited moment estimate only on the ordinary periodic lattice in its declared domain; no stationary vacuum or arbitrary exterior limit is established. It is an improved quantitative obstruction to the unsigned method, not a proof of signed source decoupling. In deriving (4)-(6) the signs were bounded above, not used to obtain a global cancellation.

## 4. Exact conditional swap signs and frustration

An alternative to the min-over-swaps marks is to retain the unordered link pair and expose a binary labeling variable s_e in {-1,1}. One may implement this without choosing a measurable ordering by sampling two independent replicas and then a uniform independent swap mask, tilting that mask by the two-replica Wilson weight for the swapped configuration. More explicitly take product Haar for the two reference replicas and an independent uniform mask; tilt the joint reference by the Wilson pair density at the swapped fields. The swapped fields have exactly the desired product Wilson law after forgetting the mask, because every fixed swap preserves product Haar. Conditional on the two reference link fields, the mask has the following exact finite sign Hamiltonian.

On each face use the two oriented quaternions U_i,V_i and write a_i=(U_i+V_i)/2, b_i=(U_i-V_i)/2 (these are ordinary quaternions, not necessarily unit ones). The oriented factors after labeling are a_i+s_i b_i and a_i-s_i b_i. Inverse orientations are handled by quaternion conjugation, which is real-linear. The paired log weight is the even multilinear polynomial

    beta Re prod_i(a_i+s_i b_i)+beta Re prod_i(a_i-s_i b_i)
      =2 beta sum_(A subset {1,2,3,4}, |A| even)
               Re prod_i c_i(A) prod_(i in A) s_i,

where c_i(A)=b_i for i in A and a_i otherwise, with the original cyclic factor order. Thus only constant, pair and four-sign terms occur. Odd terms cancel identically; the conditional sign measure on the full lattice has real signed pair and four-body couplings, not in general a ferromagnetic random-cluster law. A difference of any source evaluated on the two labeled copies is an odd function under simultaneous sign reversal on its support, so its Walsh expansion contains only odd-cardinality monomials. The covariance identity of QM-82 can consequently be viewed as an exact conditional expectation of products of two odd sign polynomials; there is no justified positive graph bound for their signed terms.

Explicit obstruction on a flat pair: take one face with U_i=exp(theta_i u), V_i=exp(-theta_i u), a fixed unit imaginary u and theta=(t,t,-t,-t), 0<t<pi/2. Both original oriented plaquettes are identity. These link assignments can be extended to two globally flat pure gauges by choosing site phases around the four distinct vertices (the angle sum vanishes) and extending the site phases arbitrarily elsewhere. On this face the paired log weight is 2 beta cos(sum_i s_i theta_i). Its coefficient for s_i s_j is

    J_ij=-2 beta sin(theta_i) sin(theta_j) prod_(l != i,j) cos(theta_l).

For beta>0 all three pair coefficients of any triangle of the four face labels are nonzero and their product is negative. Replacing s_i by eps_i s_i changes J_ij by eps_i eps_j, leaving this triangle sign invariant; hence no relabeling of the two replicas on individual links makes all the face pair couplings nonnegative. The quartic coefficient is 2 beta prod_i sin(theta_i). The triangle conclusion concerns the individual face interactions; additional adjacent face coefficients could alter the total coupling between a given pair of links, so no assertion about every full conditional sign Gibbs law is needed. The coefficient signs persist in an open neighborhood at finite beta, which has positive product Wilson probability by strictly positive density. No lower bound on this neighborhood probability in the scaling limit is asserted. The example is embedded in an Abelian subgroup of SU(2), so it is NOT evidence for a specifically non-Abelian infrared mechanism. It rules out a universal per-face ferromagnetic reduction based on sign relabeling alone, even at zero original plaquette defects.

## 5. Decision, prior art, handoff

The local signed character stitching (1)-(2) is exact, with a strengthened raw-mark obstruction (6). The conditional sign representation exposes cancellations and frustration but provides no bound on the long-distance odd-odd source product in the interacting full sign model. Neighboring faces share gauge variables and their simultaneous Haar integral involves higher intertwiners; applying independent single-face averages throughout the lattice would be incorrect. The flat frustration example is kinematical and not a confinement theorem.

Next acceptance target: evaluate the coupled relative-frame integration on a connected region with shared vertices and odd source insertions, retaining its normalized denominator and all intertwiners. Require an actual physical-scale signed source contraction, not a further improvement to the inactive-probability upper, which only strengthens the known obstruction. Alternatively pursue a different nonperturbative physical criterion. No BP, IR, SSC or continuum gate closed.

Prior art: Drouffe and Zuber, Strong coupling and mean field methods in lattice gauge theories, Physics Reports 102 (1983), 1-119, https://www.lpthe.jussieu.fr/~zuber/MesPapiers/dz_PR83.pdf, equations 3.15-3.23 (indexed extract inspected); character expansions and Schur contractions are standard. Redner-Machta-Chayes replica cluster literature and the repository's earlier spin-network/replica work are related; general even sign expansion and frustration are not claimed new. Candidate technical combination: the switch-count factor in the specific QM-82 two-replica relative gauge integral, alternating-swap estimate applied to the inherited joint defect moments, and explicit flat per-face sign frustration. No exhaustive novelty audit or independent correctness review.

Tests: qm83-test.mjs, 7324 deterministic auxiliary checks PASS in isolated JS runtime, including exhaustive averaging over the 24 binary tetrahedral group elements at all switch vertices for spins 0,1/2,1 (four sample field pairs, two contiguous and one alternating swap), six radial quadratures, 300 random quaternion sign Walsh expansions, and flat triangle sign arithmetic. The finite-group twirl suffices for these three distinct irreducible restrictions, not for arbitrary SU(2) spins; the all-spin result is analytic. Maximum scaled numerical residual 3.07e-12 (rounded upward). No interacting Wilson Gibbs simulation, independent check of inherited defect moments, or full repository suite. Reproduce: node yang-mills/qm83-test.mjs.

Changed files: this proof/handoff, qm83-test.mjs, README.md roadmap, ORIGINAL-PROOFS.md append.
