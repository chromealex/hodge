# Stage 96 — typical exterior pair control and the invariant localization obstruction

Scope: actual finite periodic untwisted 4D SU(2) Wilson law, extents >=4, positive beta (beta=0 trivial for pair bounds). Probability estimates additionally require Stage53: beta>=8, extents divisible by four. New good-exterior maximal-correlation bound, exceptional exterior probabilities, exact energy-weighted anticommutator inequality, and an extension of Stage95's frustrated-pair obstruction to the full GLOBAL GAUGE-INVARIANT subspace. No collective weak-coupling gap, nonperturbative physical scale or continuum construction. Independent review required.

## 1. Good exterior conditional pairs

Fix all links except two distinct links e,f sharing one plaquette. Each of the other five plaquettes incident to e is linear in its unit quaternion q, with a unit staple independent of q,q'; their sum is q dot A. Likewise q' dot B. The shared plaquette half trace is q dot O q' for an orthogonal real-linear map O of R^4 (possibly involving inversion), by quaternion multiplication and cyclicity. Thus the exact two-link conditional law is proportional to
    exp[beta(q dot A+q' dot B+q dot O q')].
Here |A|,|B|<=5 and both depend only on the pair exterior. For 0<d<=2 call the exterior good when |A|,|B|>=5-d. This event is gauge invariant because every constituent staple transforms by the same orthogonal left/right map as its link. The conditional field magnitude of either coordinate given the other is then >=beta(4-d), by reverse triangle inequality. Stage41 gives uniform single-coordinate round Poincare lower
    lambda=max(3,beta(4-d)-3).
For a tangent v at q the derivative of Bop g(q)=E[g(q')|q] is covariance with beta v dot O q'; the variance of this score is <=beta^2 |v|^2/lambda by the tilted Poincare inequality and the unit norm bound on the ambient linear functional's spherical gradient. Applying the same inequality to g gives
    Lip(Bop g)<= (beta/lambda) Lip(g).
The adjoint conditional expectation satisfies the same estimate, using the other coordinate. By the positive spectral argument of Stage42 (iterate Bop* Bop on centered Lipschitz functions, use compact diameter to bound the sup norm, then density), the actual maximal correlation on every good exterior is <=
    rho_good=min(1,beta/max(3,beta(4-d)-3)).
The argument covers arbitrary nonlinear centered functions of the individual pair variables and uses no Gaussian approximation. For fixed small d and beta large this upper approaches 1/(4-d), near 1/4, unlike the worst-exterior bound approaching one. Outside the good set use the trivial upper one. This is a pair estimate, not a row contraction for the whole lattice; even rho_good near 1/4 times the 18 neighbors exceeds one.

## 2. Rare bad exteriors under the actual Wilson law

If |A|<5-d, the sum of the five corresponding original plaquette defects is 5-q dot A>d for EVERY value of the two hidden links. At least one of the five faces therefore has defect >=d/5. The same holds for |B|<5-d. The bad event D depends only on the exterior, and its exterior marginal probability equals the probability of the same event in the full Wilson law. It is contained in the union of at most ten original bad-face events. Under the conditions of Stage53, let B_ent denote its entropy bound and put
    R=(7 beta d/160-24 B_ent)_+.
The actual single-face orthant bound gives Pr(D)<=p=min(1,10 exp(-R)). No arbitrary-boundary concentration is claimed. For k distinct unordered neighboring pairs prescribe their bad exteriors. Choose one of at most ten witness faces for each. A face can be a witness for at most 4*18=72 distinct pairs, since it must contain one of the pair links, and each link has at most 18 conflict neighbors. Thus any witness choice contains >=ceil(k/72) distinct faces; Stage53 and a union over choices give
    Pr(all k bad) <= min(1,10^k exp[-R ceil(k/72)]).
These are bounds in the exact original finite measure, not in an independent pair model. Along Stage17's hypothetical physical scaling with B_ent bounded, for fixed d these are exponentially small local probabilities as beta grows. They do not imply absence of bad exteriors somewhere on a growing lattice.

## 3. Exact exceptional ENERGY term, not its probability

Let E_e,E_f be the one-link conditional expectation projections on full L2, Q_e=I-E_e etc., and M_D multiplication by the bad exterior indicator. M_D commutes with both projections since D depends on neither updated coordinate. On each pair exterior the proof of Stage42 applies with the actual good angle or the trivial angle. Disintegrate to get the genuine global form inequality
    Q_e Q_f+Q_f Q_e >= -rho_good(Q_e+Q_f)
        -(1-rho_good) M_D (Q_e+Q_f).
The last operator is nonnegative, with quadratic form
    E[1_D (Var_e F+Var_f F)],
where Var_e conditions on all links other than e. It is not Pr(D) times the unweighted energy. If F is a bounded real function with global oscillation O, the last form is <=p O^2/2 by the elementary variance bound on an interval; the same estimate summed with nonnegative pair coefficients costs the sum of those coefficients. This gives an actual absolute averaged-exterior anticommutator error on bounded observables, with no total-volume multiplier for one pair. But no relative bound on the full centered L2 space follows from this, nor on heatbath low-energy eigenvectors. Normalizing arbitrary rare-event localized functions can make their oscillation arbitrarily large.

In Stage95's weighted comparison let c_ef=1-C(delta)/S2>=0 be the pair coefficient deficit. Substitution of this inequality gives the same collective lower using rho_good, minus
    (1-rho_good) sum_(neighbor pairs) c_ef <F,M_(D_ef)(Q_e+Q_f) F>.
A relative upper on this expression in units of <F,H F> is the missing estimate. The unweighted vacuum probability does not supply it. Stage61's repeated physical-time event compression bounds probabilities on PHYSICAL transfer spectral bands for slice events; it is not automatically a relative bound for derivatives or conditional energies in the heatbath Hilbert space, and the present bad events may involve temporal links. No such identification is made.

## 4. Invariant-space obstruction: explicit exterior-only Wilson loops

Stage95 constructed two parallel direction-0 links e,f with bases x=(0,0,0,0), x+e1, all perpendicular links identity and five other parallel staples for each assigned unit quaternions I, (-1+i+j+k)/2, (-1-i-j-k)/2, i,-i summing to zero. On extents >=4 these ten assigned parallel links are distinct. At this exterior the exact conditional law is proportional to exp(beta q dot q'), with Haar marginals. We strengthen the earlier result, which only claimed an obstruction on raw functions.

Construct exterior-only return paths from the target of each hidden link back to its source. Use perpendicular links to move in the x0=1 plane to transverse position (x1,x2,x3)=(0,2,0), cross back along the inverse direction-0 link there, and return using perpendicular links in x0=0. The crossing is neither hidden nor any of their ten assigned opposite links, since (0,2,0) is not a nearest neighbor of either hidden transverse base. The paths exist for extents >=4, and every edge on them is identity at the chosen exterior. For arbitrary fields denote their path holonomies R_e,R_f, transforming oppositely to the corresponding hidden links. The functions
    X=s(q R_e), Y=s(q' R_f), F=X+Y
are globally gauge invariant, smooth, and conditional on the specified exterior reduce to the first quaternion coordinates of q,q'. Since the pair conditional law has Haar marginals and E(q'|q)=m(beta)q, with m(beta) the single-link tilted mean, X,Y are centered, have variance 1/4 and covariance m/4. The two conditional projections onto the other coordinate satisfy E_e F=(1+m)Y, E_f F=(1+m)X. Hence (Q_e+Q_f) F=(1-m) F on this fiber and
    <F,(Q_e Q_f+Q_f Q_e)F> = -m <F,(Q_e+Q_f)F>
on the fiber, by expanding the square of Q_e+Q_f. The denominator equals (1-m)(1+m)/2>0 at every finite beta>0, since 0<m<1.

For every exterior let A(Z) and B(Z) be the conditional anticommutator form and conditional energy form of this SAME invariant F. They are continuous, by finite compact integration of positive smooth conditional weights and their conditional expectations. They are invariant under exterior vertex gauge transformations by covariance of the conditional laws and invariance of F. Fix any c<m. The set B>0 and A<-c B is an invariant open exterior set containing the constructed witness. The exact exterior marginal has full support, hence this set has positive probability. Multiplying F by its indicator gives a global invariant L2 function. That indicator commutes with both projections; therefore its global forms are the integrals of the restricted fiber forms and strictly violate an anticommutator lower with constant c. Centering F by its global mean changes neither form, since both annihilate constants. One can also choose a bounded continuous invariant cutoff inside that open set by a continuous function of A,B. This proves that every global uniform anticommutator coefficient for this pair, EVEN RESTRICTED TO CENTERED GAUGE-INVARIANT FUNCTIONS, is at least m(beta), not only the raw maximal-correlation coefficient. Stage30 gives
    rho_invariant_uniform >= m(beta) >= max(0,1-3/(2 beta)).
The coefficient tends to one as beta->infinity. This result is independent of the probability of the witness neighborhood. It uses actual finite Wilson conditional laws, not an abstract rare-spin example. It also shows why the proposed replacement by the unweighted average exterior pair angle cannot give a uniform pair form inequality: for sufficiently large beta the bound in section2 can make the average upper rho_good+(1-rho_good)p strictly less than m(beta), while the invariant localized trial violates it.

There is NO control of the other-link heatbath energy of this localized trial. In particular localization can be expensive in the full H. This does not disprove a relative bound on the SUM of exceptional energies by collective energy using extra information, or a gap for H or the physical transfer. The fixed-box Stage94 upper and Stage95 universal scalar-weight threshold obstruction now apply also to that scalar comparison when its single uniform anticommutator coefficient is optimized on global invariant functions: at large fixed ell, then beta->infinity, the required coefficient is still near one. No joint scaling conclusion is obtained.

## 5. Research conclusion
The good-exterior angle and tail estimates are genuine all-volume local results. The actual invariant localization witness closes a logical loophole in the preceding worst-exterior finite-size approach. To advance, one would need a quantitative collective energy-cost estimate of concentrating conditional gradients on exceptional exteriors, or a different nonperturbative mechanism not based on replacing pair constants by probability averages. Neither is proved. The physical scale, uniform full-spectrum gap, and continuum reconstruction remain open. No novelty or formal verification claim.

exceptional-pair-energy.mjs implements rational angle and Stage53 tail budgets, exact geometry of the exterior return loops, the fiber eigenfunction/anticommutator moment identity, and a localization arithmetic diagnostic. Tests do not evaluate full Wilson integrals or independently verify the analytic arguments.
Internal references: PROOF-30.md, PROOF-41.md–PROOF-42.md, PROOF-53.md, PROOF-61.md, PROOF-92.md–PROOF-95.md.
