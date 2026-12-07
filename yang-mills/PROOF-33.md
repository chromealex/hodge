# Stage 33 — quantitative UV–IR audit of the existing sufficient estimates

Scope: pure SU(2) Wilson theory. All statements relating beta to a physical lattice spacing are CONDITIONAL on H_UV of Stage 17, including its nonperturbative remainder and monotonicity hypotheses. The finite-beta inequalities are inherited from the indicated prior stages. This stage distinguishes a vanishing sufficient lower bound from an actual vanishing mass. No ultraviolet trajectory, weak-coupling mass gap, continuum existence, or novelty claim.

## 1. Conditional scaling and a symbolic finite physical box

Use beta=4/g0^2, c0=11/(3 pi^2), c1=17/(3 pi^4), q=51/121 from Stage 17. Put s=1/c0=3 pi^2/11. Under H_UV with fixed beta0>=8 and fixed D satisfying the Stage 17 derivative condition, the integrated error in t=log(a0/a) is uniformly bounded as beta->infinity:
    t=s(beta-beta0)-q log(beta/beta0)+O(1).
Thus a/a0 is bounded above and below by positive constant multiples of beta^q exp(-s beta). This notation does not assert existence of a limiting multiplicative normalization. H_UV remains an assumption on the actual physical scale, not a conclusion of perturbative coefficients. For this audit set the reference physical length a0 to one unit; all physical lengths and inverse gaps can be restored by multiplication/division by a0.

Let k=max(2,ceil(t/log 2)), N=2^k. For an isotropic periodic four-dimensional lattice of side N, the physical extent N a is between a0 and 4 a0 (and below 2 a0 once t is sufficiently large); all extents are divisible by four. Use the same spatial side and exact time blocking B=N for comparison at bounded physical time. No spatial blocking equivalence is asserted. The spatial volume is N^3, the regular disjoint spatial plaquette packing of Stage 32 has m=N^3/4, the four-dimensional plaquette count is 6N^4. All may be represented symbolically. The calculator encloses the integer k using Stage 17, with a clamped minimum 2, and uses outward log intervals. It uses no numerical value of a guessed physical lattice spacing.

## 2. Local repair cannot close this scaling estimate, even collectively

The actual Stage 31 one-face uniform repair lower number is epsilon0=exp(-12 beta) delta^3/8 for 0<delta<=1. The dyadic epsilon of Stage 32 is no larger. At fixed physical spatial volume, m=O((a0/a)^3). The success probability of the reference Bin(m,epsilon0) to reach any strictly positive number of successes is at most m epsilon0 by a union bound. Therefore the numerical lower estimate obtained solely by this binomial comparison for the collective exit eta cannot exceed m epsilon0 (this is NOT an upper bound on the actual exit probability). The Markov and exponential fallback lower certificates of Stage 32 are also no larger than m epsilon0: 1-exp(-m epsilon0)<=m epsilon0 and the half-mean version is smaller. Outward weaker arithmetic cannot improve that conclusion.

In Stage 31 the lower gap expression d_*(g,eta) is at most eta for 0<g,eta<=1: its denominator is at least 2g, as sqrt((1-g)^2+4g(1-eta))>=1-g. The simpler product lower is smaller. Even if the good-return gap g were proven as large as one, using only the preceding repair comparison at any exact time power B>=1 gives a reported physical lower number at most m epsilon0/(B a)<=m epsilon0/a. Along H_UV,
    epsilon0/a = O(beta^-q exp[-(12-s) beta])/a0,
    m epsilon0 = O(beta^(-3q) exp[-(12-3s) beta]),
    m epsilon0/a = O(beta^(-4q) exp[-(12-4s) beta])/a0.
Since 12-4s>0, all vanish. The argument also covers smaller thresholds delta(beta)<=1 and any selected private-pivot set of at most O(N^3) faces. This rigorously excludes obtaining a positive uniform lower limit FROM THESE NUMBERS by merely increasing the count of disjoint repairs in a fixed physical box. It does NOT show that the actual repair, actual return-chain gap, or physical mass vanishes. At bounded nonzero coarse physical time the conclusion is even stronger. An unrestricted thermodynamic volume could have far more pivots, but uniform gap control must also cover the specified finite physical boxes if that is the intended construction; changing the volume cannot justify a uniform statement for them.

For the conditional finite-beta audit log epsilon0 is enclosed using exact rational logs, and log(m epsilon0/(a/a0)) is bounded above by log m_upper + log epsilon0_upper + t_upper. The dyadic repair exponent is replayed independently. These are upper estimates on the available sufficient lower NUMBERS, not upper estimates on the mass. The slope 12-4s is certified positive with rational pi enclosures.

The earlier finite-volume bound exp(-2 beta D_graph) of Stage 28 is also insufficient: D_graph=2N^3+1 grows exponentially in beta, so that lower number divided by a tends to zero much faster. The Stage 16 small-norm canonical RG theorem applies only after the actual interaction enters its norm ball (Wilson bare norm 1536 beta); it supplies no such entry from beta->infinity. None of the large-beta stages have established a volume-uniform return gap or the physical slice variance hypothesis at bounded physical time.

## 3. Large-field cluster bounds do have a useful conditional scale limit

The Stage 18 partition ratio budget on this isotropic four-dimensional torus is
    B_part=1+(6+2/N^4) log 2+(1/N) log(beta/8).
It is bounded along H_UV and tends to 1+6 log 2, using exact logs for the mathematical expression. In the finite-beta arithmetic use N>=2^k_lower, round 1/N upward to a dyadic number if needed, and use outward log upper bounds. The conservative Stage 19 rate is R=(7 beta delta^2/16-96 B_part)_+. For fixed 0<delta<=2,
    R=(7 delta^2/16) beta-O(1).
A union over ALL plaquettes of the individual bad-face upper exp(-R) gives the uncapped expression 6N^4 exp(-R). Its log grows at least (4s-7/4) beta-O(log beta) because R<=7 beta/4 for any delta<=2. The capped upper is therefore eventually one; this particular union estimate does not certify that the whole physical box has no bad face. It does not prove that there are bad faces.

In contrast Stage 19 gives the anywhere-cluster upper
    min(1,6 N^4 80^(j-1) exp[-R ceil(j/4)])
for a connected bad-face component of size >=j. For fixed delta and fixed j, its log upper is negative with linear slope when
    (7 delta^2/16) ceil(j/4)>4s.
Thus for delta=1 the sufficient constant j=97 works asymptotically, for delta=1/2 j=393, and for delta=2 j=25 (the last threshold has a particularly small event and is only an illustration of the inherited bound). These are sufficient sizes, not observed cluster sizes. The probability of such a component anywhere tends to zero under the stated scaling and Stage 19; bounded components have diameter tending to zero in physical units. This is consistent with the earlier failure of the all-face union bound.

More generally if delta=beta^(-gamma), 0<gamma<1/2, R=(7/16) beta^(1-2gamma)-O(1). Choose j=ceil(C beta^(2gamma)) with C>256s/7. Then R ceil(j/4) >=(7 C/64) beta-o(beta), and (j-1)log80=o(beta); log(6N^4)=4s beta+O(log beta). Hence the anywhere-cluster upper tends to zero, with polynomial j and vanishing physical cluster diameter. This is a joint-volume consequence of the actual Stage 19 unconditional estimate, conditional only on the chosen physical scaling. It is not a fixed-exterior transport estimate or a spectral gap. In particular removing small-diameter exceptional clusters still requires relative operator control.

For finite beta, let Lp be an upper on log(6N^4), A80 an upper on log80, and Rlo the rate from an upper B_part. A safe cluster size is ceil((Lp+j_target)/(Rlo/4-A80)) when the denominator is positive; then the anywhere bound is <=exp(-j_target)<=2^-j_target. One may use the exact ceil(size/4) instead to tighten it. If the required size exceeds the number of faces the event is empty; the numerical upper remains safe. The certificate uses symbolic counts and outward dyadic probability rounding.

## 4. Local gauge charts: a mesoscopic regime, not a physical-scale chart

On an isotropic open four-dimensional box of vertex extent L>=2, Stage 21's specific sufficient plaquette chord radius is
    delta_L=1/[64 L^4 ceil(sqrt(4 L^3 (L-1))) 3(L-1)].
Indeed ell=4/L^2, E=4 L^3(L-1), S=3(L-1), and the smaller input restriction is ell^2/(1024 ceil(sqrt E)), divided by S. The other restriction ell/64 is larger. Since L^2<=ceil(sqrt E)<=2 L^2 and (3/2)L<=S<=3L,
    1/(384 L^7) <= delta_L <= 1/(96 L^7).
These are estimates for this sufficient construction, NOT the largest radius of an actual local gauge chart. Stage 19's rate at this radius can be positive only when beta delta_L^2>1536/7, since B_part>=1. Thus this sufficient positive-rate condition requires beta at least of order L^14. It cannot reach blocks whose L grows exponentially in beta, such as a fixed positive physical length along H_UV.

Nevertheless choose L of order beta^gamma with 0<gamma<1/14. Then beta delta_L^2 is at least a positive multiple of beta^(1-14gamma), dominating log L and the bounded B_part. Stage 21's required E-L^4+1 selected bad-face union bound, using Stage 19, tends to zero for EACH prescribed such open block. Its physical diameter is O(L a)->0. This provides a conditional growing mesoscopic chart-entry regime, not a covering of the physical box by simultaneously good charts. The certificate tests one prescribed block, requires that it fit every enclosed torus, and uses log(selected face count)-Rlo for its failure bound. It makes no claim that the Stage 22 fixed-product integration accounts for all charts or boundary terms.

## 5. Spectral truncation and the remaining UV–IR requirements

Stage 24 yields a sufficient simultaneous representation cutoff on N^3 from D_n>=8 beta+ceil(log2 M)+j, D_n=n(n+2)/(2 beta+2n+1), M=3N^3, for omitted compression <=2^-j. Here ceil(log2 M)=3k+2 exactly. Use the upper enclosed k to certify a cutoff without materializing the lattice. Under H_UV k=O(beta), so a cutoff of order beta suffices for this estimate at fixed target j; monotonicity and a rational binary search give the actual sufficient integer. But even the retained space with cutoff >=1 contains the 2^m independent loop products of Stage 24. Its rank is at least 2^m, and the tree-gauge upper of Stage 24 is d_Ncut^(2N^3+1), where d_Ncut=sum_(n=0)^Ncut (n+1)^2. The code reports symbolic bounds on log2 rank. These are dimension estimates, not an interacting retained-gap computation. Uniformly small omitted compression does not establish a uniform physical gap.

Stage 17's noncommutative telescoping inequality requires a sufficient fine one-step norm budget <=2^(-j-k) to obtain coarse norm error <=2^-j at B=2^k. The calculator reports the safe exponent j+k_upper. This is a sufficient error budget for that particular proof, not a lower bound on errors or impossibility of a different approach. The actual coarse-time norm comparison and the uniform physical return/slice-variance inequalities remain open.

The audit separates conditional scale, actual finite-spacing local estimates, relative exceptional-sector controls, and hypothesized full-spectrum controls. Required next steps are: (i) prove a nonperturbative scale construction or justify an alternative scale definition; (ii) control actual collective gauge-invariant correlations/relative energy at bounded physical time including exceptional sectors; (iii) establish the full-space uniform spectral estimate; (iv) establish reconstruction, continuum convergence, nontriviality and density, not just preservation of an already proved gap. The Clay problem asks for every compact simple gauge group; this work so far studies SU(2) only. No claim that a numerical arithmetic audit resolves these analytic obligations.

## 6. Implementation and review

uv-ir-audit.mjs computes exact rational log/scale intervals using Stage 17 and outward dyadic rounding, symbolic dyadic lattice sizes, explicit asymptotic slopes, collective repair budget degeneration, constructive anywhere-cluster size, the Stage 21 chart radius, and Stage 24 cutoff and rank budgets. Precision, log-series and materialization budgets are explicit. Tests check rational arithmetic, the conditional assumptions and failure cases. These are paper derivations and executable arithmetic checks, not independent mathematical review or formal proof. In particular we have not independently reverified the entire Stage 19 reflection-positivity argument in this stage. All inherited assumptions are retained.

References: PROOF-16.md (small-norm RG), PROOF-17.md (conditional UV scaling and full-space bridge), PROOF-18.md (partition ratio), PROOF-19.md (unconditional cluster bound), PROOF-21.md (chart radius), PROOF-24.md (representation cutoff and rank), PROOF-28.md (finite-volume orbit gap), PROOF-31.md and PROOF-32.md (relative exit, binomial repair and gluing).
