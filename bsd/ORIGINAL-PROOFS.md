# BSD — Original proof candidates and priority register

**Created:** 2026-12-09  
**Branch:** research/birch-swinnerton-dyer  
**Source snapshot:** 70f3da312a0a1abed380c8b61a76996be4608638

## Purpose and status

This is the single maintained register requested by the project owner: collect complete proof arguments developed in this project which may represent independent research contributions, separately from standard background, calculations and conjectures. **No result in this register has a certified claim of worldwide priority as of this date.** An unsuccessful keyword search does not establish absence from the literature. "Candidate" means a project derivation meriting examination, not a peer-reviewed theorem, original discovery claim, or a proof of BSD.

The current tree contains 166 theory notes. This initial pass collects 16 selected proof bundles, including the complete current heat-program sequence and selected earlier rank-two arguments. Proof sections below are archived from the linked immutable snapshot with their assumptions and caveats preserved; only heading levels and selection have been changed. They remain subject to mathematical verification. The other 150 theory notes are indexed at the end for a historical priority and proof audit; they are **not** certified to be unoriginal, original, or fully reviewed. This deliberately distinguishes collection coverage from a verified novelty census.

## Required workflow for all subsequent BSD stages

1. Before calling a result new, state the precise theorem and search existing work for the statement, equivalent formulations, and key proof technique. Record actual references (authors, title, theorem/page, URL or DOI, and the date searched). Report limits of the search and any found overlap.
2. Append every plausible independent result with a stable ID to this file in the same commit as its development: full proof (not merely a summary/link), explicit assumptions and dependencies, exact statement, caveats, and the originating file/commit. Include a short explanation of what might differ from known results. Prefer a self-contained proof; retain source definitions where needed.
3. Classify **candidate — priority pending**, **known/standard — excluded**, **conditional — not proved without the stated premise**, **correction/retracted**, or **externally verified**. External mathematical verification and priority verification are different. Do not mark priority verified merely because a result is independently derived or passes tests.
4. Numerical tests, finite certificates, direct reproductions of published theorems, speculative conjectures and proposed inequalities are not independent general proofs. Keep those in their ordinary stage files. A proven obstruction can qualify as a candidate, but it does not prove the conjecture it obstructs.
5. Never silently delete a superseded candidate: add a dated correction, reference, or counterexample. Retain the immutable history. Each handoff must state which entries were added/updated or why none qualifies. Do not claim BSD, RH, or a rank-two converse from a restatement of the missing estimate.

## Priority audit — actual checks on 2026-12-09

- Maisara Shoeib, *A Topological Perspective on the Birch and Swinnerton-Dyer Conjecture*, arXiv:2505.19796, [version 4, 2026-07-15](https://zenodo.org/records/21368257): height torus, theta identities, heat trace and comparison with analytic zero spectrum are already present. Exclude the height-torus/heat-trace dictionary itself from novelty. The present joint reduction and quantitative two-scale estimates are narrower candidates; their priority is not verified.
- Arshay Sheth, *Euler Product Asymptotics for L-functions of Elliptic Curves*, IMRN 2025(14), rnaf214, [DOI](https://doi.org/10.1093/imrn/rnaf214), introduction and Theorem 1.3: Goldfeld's original product-asymptotic implication to RH and rank equality is known. HEAT-002 uses an independently derived one-sided condition, not a claim to have discovered Goldfeld's theorem. Priority of the one-sided variant remains to be checked against Goldfeld, Conrad, Kuo–Murty, and later literature.
- Niels Ketelaars, *A Journey Through Iwasawa Theory*, MSc thesis, Leiden, 2023, [PDF](https://nielsk.nl/pdfs/msc.pdf), printed p.34, Example 3.2.2 (page index 38 visually verified): the very symmetric norm-compatible cyclotomic unit series used in BSD-002 is displayed there. The unit is **known**. Only its application to ambiguity of the relative BSD coefficient is a candidate.
- Coogan–Jiménez-Urroz, *Mordell–Weil Ranks of Quadratic Twists of Pairs of Elliptic Curves*, J. Number Theory 96 (2002), 388–399, [DOI](https://doi.org/10.1006/jnth.2002.27885): simultaneous rank-zero twists were studied long before this project. The specialized integral point-rigidity plus all-prime defect conclusion of BSD-003 requires a separate priority check.
- Preliminary searches also used the phrases "elliptic curves reduction random walk Mordell Weil lattice return probability simultaneous primes", "marked points Kummer 1 motive Frobenius finite field integral cokernel", "elliptic curve partial Euler product upper bound implies Riemann hypothesis Goldfeld Landau one sided BSD", and "Mordell Weil reduction primes random walk canonical height spectrum". These searches do not establish exhaustive coverage. The source notes retain their earlier bibliographies; this pass did not revalidate every earlier source or every proof.

## Candidate index

| ID | Candidate | Status |
|---|---|---|
| QK-001 | Full BSD for 3899 explicit rank-2 curves E/Q(√D) (both twists rank 1, N<5000), exact #Sha(E/K) incl. 7 cases #Sha=4 | Known/standard mechanism (Weil restriction + Miller 2011); explicit census is data. See bsd/rank2-quadratic/README.md. |
| HEAT-001 | Two-scale mean reduction return | Candidate combination; preliminary priority search. Standard Fourier heat and theta asymptotics are inputs, not originality claims. |
| HEAT-002 | Joint diagonal reduction and logarithmic-size prime samples | Candidate combination; Goldfeld's original Euler-product implication and the trace of convolution are known background. |
| HEAT-003 | Quantitative low-energy spectral count and stationary multiplicity obstruction | Candidate combination of height separation and lattice transference. The underlying transference theorem is known. |
| HEAT-004 | Marked Lang-fiber diffusion and integral Frobenius extension | Candidate combined construction only; Lang, Kummer, localization and rational weight splitting are established tools. No independent novelty claim for the individual formulas. |
| BSD-001 | Full split-prime-power Kummer images and simultaneous densities | Earlier proof candidate; hypotheses and possible overlap with Kummer image literature require a specialist audit. |
| BSD-002 | Relative norm limit and leading-coefficient ambiguity | Application candidate only. The symmetric Coleman unit itself is known: Ketelaars (2023), Example 3.2.2, p.34. Do not claim its construction as new. |
| BSD-003 | Rank-neutral multiquadratic towers preserving points and all primary defects | Candidate consequence of Burungale–Tian and Burungale–Flach. Rank stability and simultaneous rank-zero twists are established research topics; no priority claim. |
| BSD-004 | Strip-positive kernel bound and uniform zero-sum obstruction | Candidate application; the harmonic Poisson/Harnack ingredients are classical and the sharp mass bound needs a priority check. |
| BSD-005 | Signed twist cancellation and nonnormality at the center | Candidate combination; conditional GRH/conductor-growth observations remain conditional. |
| BSD-006 | Quantitative surviving-pole inequality | Candidate application of Hadamard, Blaschke factors and harmonic measure; do not infer a rank bound. |
| BSD-007 | Infinitesimal lifting filtration at an arbitrary prime | Candidate arithmetic application of existing CM main conjecture; elementary divisor identities are standard. No complex converse. |
| BSD-008 | All-layer primary Sha vanishing criterion and application | Prior proof candidate; preserve all source hypotheses, including any preprint results. Independent audit pending. |
| BSD-009 | Auxiliary square class and determinant descent | Mixed proved/conditional research note; only the rank-independent square-class deduction is a proof candidate. Later conditional identities are not proved. |
| BSD-010 | Dyadic fine Bockstein via good-reduction descent | Proof candidate requiring independent specialist audit of mixed extensions, sign conventions, local analytic identity and height descent; do not regard as externally validated. |
| BSD-011 | Compact Selmer lifting and common lattice obstruction | Mostly elementary consequences of standard Kummer theory and Kezuka–Zagier; retain as application candidate, not claimed novel theorems. |
| BSD-012 | CM even-tensor order and motive obstruction | Candidate application only; induced-character decomposition and special values of Hecke L-functions are classical. |

| HEAT-005 | Primary reduction quotient absorption and marked-pair normal form | Candidate application; universal adelic group types, Prüfer and Kummer theory are known. Priority unverified. |

| HEAT-006 | Exact labelled primary logarithmic quotient means and joint/local discrepancy | Candidate explicit Smith-moment and prime-mean deduction; earlier Kummer Haar-integral and reduction-average literature is known. Priority unverified. |

| HEAT-007 | Marked primary quotient generating function and conditional CM-angle mixture | Candidate exact generating law and exponential prime moments; finite-class angular equidistribution is already known (Fité–Sutherland 2014). Priority unverified. |

| HEAT-008 | Marked central Euler-product quadratic coefficient and conditional centering | Candidate elementary deduction from HEAT-007; priority pending. |

| HEAT-009 | Finite Kummer permutation character and inert square central correction | Candidate application; Artin induction and CM L-functions are known. Priority pending. |

| HEAT-010 | Signed first-level Kummer character coefficients and torsion-only positivity obstruction | Candidate application; finite rank Fourier and affine character theory known. Priority pending. |

| HEAT-011 | Marked degree-p mixed rank differences, diagonal aggregation and Euler noncancellation | Candidate application; Artin formalism and Chebotarev known. Priority pending. |

| HEAT-012 | Mixed trace-zero geometric isogeny kernel, regulator lattice and Hom obstruction | Candidate specialized application; twisting and height formalism known. Priority pending. |

| HEAT-013 | Mixed mod-p filtration, torsion-field Selmer bound and local Frobenius dimensions | Candidate application; Selmer and modular augmentation theory known. Priority pending. |

| HEAT-014 | Adjacent marked Kummer cup obstructions and refined Selmer loss bound | Candidate application; generalized Bockstein/Massey framework known. Priority pending. |

| HEAT-015 | Marked cup isotropy, class-group kernel and local duality rank certificate | Candidate application; Tate duality and class field theory known. Priority pending. |

| HEAT-016 | Maximal CM subfield of marked Kummer tower and CM induction obstruction | Candidate application; CM characterization, induction and Katz theory known. Priority pending. |

| HEAT-017 | Anisotropic initial form, two-variable torsion-character valuations and three-value test | Candidate specialized application; Katz height pencil and Monsky theory known. Priority pending. |

| HEAT-018 | Actual anisotropic Katz height certificates and two-variable tower rigidity for E34/E210 | Candidate application of known CM main conjecture and height theorems; priority pending. |

| HEAT-019 | Integral point rigidity, exact Selmer control and quantitative primary Sha growth in two variables | Candidate application of CM main conjecture and module theory; priority pending. |

| HEAT-020 | Integral freeness and exact primary Sha orders and p-ranks in the two-variable tower | Candidate application of known CM main conjecture and Greenberg's theorem; priority pending. |

| HEAT-021 | Relative complex leading coefficient and exact primary BSD valuation in the CM tower | Candidate application of known critical-value interpolation and inherited arithmetic certificates; priority pending. |

| HEAT-022 | Relative rationality, CM norm descent and normalized unit congruence modulo p | Candidate specialized application of known CM special-value equivariance and interpolation; priority pending. |

| HEAT-023 | Inverse-character norm descent and conductor-sensitive higher unit congruences | Candidate specialized application of known CM reciprocity and local norm theory; priority pending. |

| HEAT-024 | Rank-two Coleman unit-norm limit and explicit Euler correction | Candidate specialized application; generalized Coleman norms and reciprocity known. Priority pending. |

| HEAT-025 | Finite jet precision for normalized torsion products and quadratic-form countermodels | Candidate specialized application of local trace theory. Priority pending. |

| HEAT-026 | Actual cyclotomic critical-value products, exact Gaussian period correction and nontrivial relative units | Candidate application of classical formulas; E34 ordinary norms inherited/replayed, E210 computations new to project; priority pending. |

| HEAT-027 | Full relative BSD via primitive rank-zero CM factors; exact new primary groups in the first cyclic layers | Candidate application of the published Burungale--Flach rank-zero theorem and inherited certificates; priority pending. |

| HEAT-028 | Absolute Gaussian (1+i)-descent and vanishing of the base 2-primary Sha for E34 and E210 | Candidate specialized application of known isogeny descent and rank certificates; priority pending. |

| HEAT-029 | Tame theta preprint audit, independent finite certificates and absolute 3-primary replay; relative direct-limit decomposition | Source audit and conditional large-prime certificate; established signed main conjecture for p=3; candidate direct-limit deduction, priority pending. |

| HEAT-030 | Tame trace-kernel rank-zero BSD criterion and exact norm-kernel order | Candidate specialized sufficient implication and primary bound; existing CM theorem and local/Eisenstein theory; priority pending. |

| HEAT-031 | Direct finite-field evaluation of the actual tame theta element, E34 at (5,41) | Independent exact CM torsion computation; prior rank-zero and CM results established; priority pending. |

| HEAT-032 | Kernel-polynomial tame theta compression and Artin--Schreier scalar traces | Candidate specialized application of known addition, CM and trace identities; priority pending. |

| HEAT-033 | Exact Gaussian point-pairing, formal reduction and logarithm-free comparison to the tame quaternion model | Candidate specialized computational deduction; comparison conditional on unverified theta identity; priority pending. |

| HEAT-034 | Minimal tame radical field, normal generation and joint split/inert test-prime witness density | Source audit of known single-prime Theorem 4.2; candidate joint-independence deduction, priority pending. |

| HEAT-035 | Augmentation-isogeny Selmer comparison and elementary abelian tame primary norm kernels | Candidate specialized module consequence of known relative Selmer theory and inherited theta-order calculation; priority pending. |

| HEAT-036 | Status of the universal identity C_(34,p)=1/2: reduction to #Sha(E34)=1 via Tan's refined Mazur--Tate prediction (Tam=16) and exact census of 2852 (p,q) pairs, 689 primes | NOT a proof; no counterexample; computational extension of HEAT-033, no priority claimed. Proof for all p would give Sha(E34/Q)[p]=0 for all good p>=5 (open). |

| HEAT-037 | Exact bad-17 character-component descent and torsion-field reconstruction | Candidate specialized refinement of Jaswal Lemma 8.5; class-rank computation pending, priority pending. |

| HEAT-038 | Unconditional Sha(E34/Q)[p^inf]=0 for all good 5<=p<=1000 via lambda=2/mu=0 main-conjecture certificates (165 primes; p=19 minus sign; p=61 via 61-adic regulator) | Standard method (Rubin, Pollack-Rubin, Greenberg, Schneider/Perrin-Riou); complete verification for this curve is new to the project, no priority claimed. Does not use the Jaswal preprint. |

| HEAT-039 | Audit of Jaswal Theorem 1.1(i),(ii): Sections 2-5 correct; value of C not determined; certificate direction needs only Fitting inclusion | Source audit, no priority. Unchecked: Burungale-Flach Prop 4.1 (inert generation), Theorem 8.2. |

| HEAT-040 | Independent exact norm-five base-case replay of Jaswal Appendix A; autocorrelation audit | Verification of existing lemma, no priority claimed; global Hermitian-square normalization remains unverified. |

| HEAT-041 | Theorem 8.2 and Burungale-Flach audit; C_(34,p)=1/2 for all good p<=5000 conditional only on audited preprint Thms 1.1(i), 8.2; Sha[p^inf]=0 unconditionally for p<=2000; conditional reduction of finiteness of Sha(E34) | Audit + standard reduction. Prior art: Banwait arXiv:2609.08431 (same ordinary criterion, other CM curves). Finiteness for almost all p remains open. |

| HEAT-042 | Propagation of actual tame theta order to higher cyclic layers; exact norm-kernel groups and conductor-congruence witness density | Candidate specialized deduction, priority pending; does not determine the uniform scalar. |
| HEAT-043 | Surjective tame corestriction without assuming Sha finite; exact finite-quotient growth, even residual order and parity bounds | Candidate specialized deduction, priority pending; standard duality and parity inputs. |
| HEAT-044 | Projective cyclic specialization of actual multiconductor theta; finite-order lower bound and quantitative witness count | Candidate specialized deduction, priority pending; multiconductor construction already present in Jaswal. |

| HEAT-045 | Transfer of mod-p nonvanishing methods (Ono-Skinner, Bruinier, Vatsal/Cornut, Finis/Hida, Michel-Venkatesh) to the Jaswal quaternion sums: all-or-nothing lemma in q; precise rank-2 break | Analysis, no new theorem. The lemma is an immediate consequence of Thms 1.1(i)+8.2. |

| HEAT-046 | Integral form of the C_(34,p)=1/2 identity: (34/q)S_q = -N_q j_q^2 modulo the whole odd prime-to-N_q part of (q-1)/2, verified for all 4753 q<=1e5, including prime powers up to 3^7, 5^5, 7^4 and the primes 3, 17 | Numerical conjecture, no proof. Equivalent per prime to C_(34,p)=1/2, so no easier than finiteness of Sha. |

| HEAT-047 | p^k-lift of Jaswal Thm 1.1(i): the tame scalar is defined in Z/p^k, compatibly in k, giving C_(p^infinity) in Z_p^x (assuming Sha[p]=0) | A_q in I^2 mod p^k proved (given Sha[p]=0 and the preprint); q-independence mod p^k CONDITIONAL on (V2'), a Z/p^k version of Bertolini-Darmon Thm 3.18 + Jaswal Thm 4.3 (genuine gap found by review). (V1) closed. Data: C_(p^k)=1/2 for all tested p^k. |

## Collected proof arguments

The following are complete selected argument sections from the source notes, not just theorem summaries. References and assumptions outside a selected section remain available at the immutable source link. Historical statements about source checks or experiments refer to the original stages, not a new verification today.

## HEAT-001. Two-scale mean reduction return

**Status:** Candidate combination; preliminary priority search. Standard Fourier heat and theta asymptotics are inputs, not originality claims.

**Original note:** [theory-heat-reduction-return-diffusion.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-heat-reduction-return-diffusion.md)

### 3. Arithmetic diffusion built from actual rational points

Let P_1,...,P_r be points independent modulo torsion, and A the subgroup they generate, so A is isomorphic to Z^r. It need not be saturated or equal to the full group. Fix Q(n)=n^t G n, the canonical quadratic height on their lattice, using the positive-definite height matrix G in the specified BSD regulator normalization (twice the half-height convention when needed). Define a discrete Gaussian at time t>=1 by
    Z_G(t)=sum_(n in Z^r) exp(-Q(n)/t),
    mu_t(n)=exp(-Q(n)/t)/Z_G(t).
This is a distribution with diffusion scale sqrt(t), not a claim that the discrete Gaussian family is an exact convolution semigroup. An actual discrete-time product random walk is checked separately in Section 6.

For a good prime ell let red_ell:A->E(F_ell) be the reduction homomorphism, and define the return probability
    R_ell(t)=sum_(n: red_ell(sum_i n_i P_i)=O) mu_t(n).
It is a finite-field observable involving the actual reductions of the rational points, not just #E(F_ell). Write H_ell=red_ell(A). The zero-vector return mass is R_infty(t)=1/Z_G(t).

There is an exact finite Fourier trace identity. For every character chi of E(F_ell) let theta_chi in (R/Z)^r have chi(red_ell(P_j))=exp(2*pi*i theta_chi,j). Character orthogonality on the finite group, followed by ordinary Euclidean Poisson summation, gives
    R_ell(t) = (1/#E(F_ell)) sum_chi sum_n mu_t(n) exp(2*pi*i n.dot(theta_chi))
       = ((pi*t)^(r/2)/(sqrt(det G)*Z_G(t)*#E(F_ell))) *
         sum_chi sum_(m in Z^r) exp(-pi^2*t*(m-theta_chi)^t G^(-1)(m-theta_chi)).
In particular every term of the latter sum is nonnegative. At FIXED ell the limit t->infinity is 1/#H_ell, because the terms with theta_chi=0 contribute once each and all nonzero theta_chi have positive distance to Z^r. The number of characters trivial on H_ell is #E(F_ell)/#H_ell. Thus a single finite group necessarily saturates and loses the rank exponent. A second scale is essential.

### 4. Quantitative return theorem with primes tending to infinity

Let P(X) be the set of good primes X<ell<=2X and M_X=#P(X). The prime number theorem gives M_X >= c X/log X for all sufficiently large X, depending on E only through its fixed bad primes. Define
    Rbar(t,X)= (1/M_X) sum_(ell in P(X)) R_ell(t).
For any nonzero n, R=sum n_i P_i is a nonidentity, nontorsion rational point. On a fixed globally minimal integral Weierstrass equation write x(R)=a_R/d_R^2 in lowest terms, d_R>0. At a good prime red_ell(R)=O exactly when ell divides d_R. This follows from the local formal-group criterion v_ell(x)<0 on an integral good model. Thus the number of primes in P(X) annihilating R is at most log(d_R)/log X, since their distinct product divides d_R. It is zero when d_R=1.

The standard bounded difference between the naive logarithmic x-height and the canonical quadratic height implies
    log d_R <= C_E + C Q(n)
for fixed constants (indeed 2 log d_R <= h(x(R)), with the height normalization adjusted if necessary). Summing the nonnegative Gaussian weights and using the prime-count lower bound proves
    0 <= Rbar(t,X) - R_infty(t)
       <= (C'/X) sum_n mu_t(n)*(1+Q(n)).
For all t>=1, the last weighted expectation is O_G(t). To see this without differentiating an asymptotic, use Q(n)*exp(-Q(n)/t) <= C t*exp(-Q(n)/(2t)) and Z_G(2t)/Z_G(t)=O_G(1), from the theta formula or elementary Gaussian comparison. Therefore
    0 <= Rbar(t,X) - 1/Z_G(t) <= C_(E,G) * t/X.         (1)
The constants do not depend on X,t or the individual primes. This is a joint two-scale estimate; not a claim that a finite number of primes determines the rank for arbitrary large t.

Poisson summation at theta=0 yields
    Z_G(t) = (pi*t)^(r/2)/sqrt(det G) * (1+O_G(exp(-c_G*t))),
since the nonzero dual lattice vectors have a positive minimal squared length. It follows that for any epsilon>0, choosing X(t)>=t^(1+r/2+epsilon) gives
    Rbar(t,X(t))
        = sqrt(det G)/(pi*t)^(r/2) *
          (1+O_G(exp(-c_G*t))+O_(E,G)(t^(-epsilon))).       (2)
In rank zero the trivial subgroup has return probability one identically (no need for the bounds); for rank two the sufficient prime scale is X(t)>=t^(2+epsilon). The square of the averaged return has an arithmetic t^(-r) asymptotic with leading constant det G/pi^r. No use of BSD is made. The exponent is the rank of the chosen subgroup. If it is the full free Mordell-Weil lattice, det G is the actual regulator in the chosen convention; otherwise its determinant includes the lattice index squared if the subgroup has finite index.

Equation (1) is the essential arithmetic link between diffusion and reduction. It is elementary and effective apart from the chosen prime-count/height constants. It cannot be obtained just by looking at the size of one finite field group. No claim of originality in lattice asymptotics or height estimates is made.

A useful variant is an actual discrete-time lazy walk: in each coordinate sum k independent increments with probabilities 1/4,1/2,1/4 for -1,0,+1. The probability of n_j=b is binom(2k,k+b)/4^k. For independent coordinate walks the second moment E Q(n)=(k/2) tr G, so the SAME proof of (1) bounds the averaged finite-field return excess by C(1+k)/X. The infinite-lattice return is (binom(2k,k)/4^k)^r ~ (pi*k)^(-r/2) by Stirling. This is an exact semigroup in integer time but depends on a chosen basis; its leading constant is not the regulator. Section 6 tests this version using exact integers.

### 5. What the new comparison does and does not give

For X(t) satisfying (2) we have the exact asymptotic relation between independently defined positive observables:
    A_E(t)/Rbar(t,X(t))^2
      ~ (|c|^2 * pi^r * Gamma(a+1/2) /
         (det G * sqrt(pi) * 2^a)) * t^(r-a).          (3)
This is a deduction from the two separate asymptotics. It is not a proof of any lower or upper bound for the ratio. If r is the known full algebraic rank and r=2 with positive sign, the classical analytic-rank-zero theorem and parity of the functional equation already give a>=2. A new proof of
    A_E(t) >= c_E Rbar(t,X(t))^2,  c_E>0,
uniformly for sufficiently large t, would then give a<=2 and prove equality. It would have to use genuinely new information, not assume a finite positive limiting ratio, which by (3) is already equivalent to rank equality. For general rank, two-sided bounds would give equality. This proposed inequality is a research target, NOT an additional theorem of this note.

The exact finite-character expression in Section 3 makes the open problem more specific: arithmetic returns are positive theta sums involving characters of the very groups E(F_ell) that supply the Euler coefficients a_ell=ell+1-#E(F_ell). But the character phases record reductions of marked rational points, whereas a_ell records only the order of the finite group. No identity has been obtained that couples those phases to the signed Fourier-Mellin coefficients of K or bounds its low-frequency energy from below. Merely having both quantities on the same family of finite fields does not justify such an inequality. Likewise positivity of the arithmetic trace cannot remove analytic cancellation by itself.

One exact warning for any attempted finite-prime comparison: given finitely many good primes S, replace every P_j by M P_j with M=product_(ell in S) #E(F_ell). All points remain independent modulo torsion, but the generated subgroup reduces trivially at every selected prime, and R_ell(t)=1 for every t there. Thus a point-reduction trace based on a fixed finite prime set and arbitrary choice of generators cannot distinguish ranks. A successful construction needs the joint limit and/or invariant full-lattice data, not a finite collection of coincidences. This does not contradict (1), whose constants change with the chosen points. This example also explains why we do not regard a fit at a finite list of primes as evidence of BSD.

Research decision: the next genuinely meaningful task is to derive a rank-sensitive inequality or coupling from the finite-character trace using arithmetic information not already encoded by a rank assumption. If all attempted constructions reduce to (3) or to a restatement of the desired inequality, reject them. No claim is made that the heat formulation alone proves anything new about complex nonvanishing.

---

## HEAT-002. Joint diagonal reduction and logarithmic-size prime samples

**Status:** Candidate combination; Goldfeld's original Euler-product implication and the trace of convolution are known background.

**Original note:** [theory-heat-joint-euler-trace.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-heat-joint-euler-trace.md)

### 2. Diagonal product walk and exact Euler-normalized trace

Let P_1,...,P_r in E(Q) be independent modulo torsion, and let G be their positive definite canonical-height matrix, with Q(n)=n^t G n. All point reductions in this note are at good primes. For a finite prime set S put
    A_S=product_(ell in S) E(F_ell),
    red_S:Z^r -> A_S, n -> (red_ell(sum_i n_i P_i))_ell,
    N_ell=#E(F_ell).
We use the FULL product, not merely the subgroup H_S=im red_S. The distinction is essential: a walk started at O remains in H_S, but its operator on all of A_S has one identical return probability at every state, including all cosets of H_S.

For each coordinate let the one-step increment have probabilities 1/4,1/2,1/4 on -1,0,+1. Simultaneously choose these increments independently across coordinates, then translate every prime component by the reduction of the SAME rational combination. This defines a convolution Markov operator P_S on functions on A_S. It is not the product of independent prime-wise random walks. With T_i translation by red_S(e_i), the commuting factors are (2I+T_i+T_i^(-1))/4. Hence P_S is self-adjoint and positive semidefinite (each factor has eigenvalues cos^2(pi theta) on characters), with spectrum in [0,1]. It need not be irreducible.

At integer time m, the lattice distribution is
    nu_m(n)=product_(i=1)^r [binom(2m,m+n_i)/4^m]
on [-m,m]^r and zero elsewhere. Define
    R_S(m)=sum_(n: red_S(n)=0) nu_m(n),
    R_inf(m)=nu_m(0)=[binom(2m,m)/4^m]^r.
Translation invariance gives the exact operator identity
    Tr(P_S^m)=#A_S * R_S(m).
Since at a good prime L_ell(E,1)^(-1)=1-a_ell/ell+1/ell=N_ell/ell, we obtain the single-object link
    T_S(m):=Tr(P_S^m)/product_(ell in S) ell
          = R_S(m) * product_(ell in S) L_ell(E,1)^(-1).       (1)
It is a finite-dimensional trace on a positive operator, with normalization by the size of the product of additive groups of the residue fields. This is not a trace normalized by the dimension of its own Hilbert space. In particular the elementary operator bound ||P_S||<=1 cannot give T_S<=1.

The same translation argument holds for a Gaussian convolution K_{S,t} with increment distribution exp(-Q(n)/t)/Z_G(t) (the preceding note). Its normalized trace is R_S^G(t) times the same partial Euler product. It is positive semidefinite by the Poisson formula already proved. The Gaussian family is not asserted to be an exact semigroup.

A second exact character description of (1) is
    Tr(P_S^m)=sum_(chi in A_S^hat) product_i cos^(2m)(pi theta_(chi,i)),
where chi(red_S(e_i))=exp(2*pi*i theta_(chi,i)). Thus it is a joint character trace with phases from actual marked rational points, rather than a construction from the group orders alone.

### 3. Simultaneous reductions lower the required prime scale

Let S_X be the good primes X<ell<=2X, M_X=#S_X, and let c_X(n) be the number of these primes annihilating the lattice vector n. For n!=0 the rational point sum_i n_i P_i is nonidentity and nontorsion. On an integral minimal model write its x-coordinate as a_n/d_n^2 in lowest terms, d_n>0. Good reduction to O occurs iff ell divides d_n. The product of its distinct collision primes divides d_n. By the naive/canonical height bound and the prime number theorem, for all sufficiently large X,
    c_X(n)/M_X <= min(1,C(1+Q(n))/X),  n!=0.                 (2)
For n=0 the fraction is exactly one. This is the denominator mechanism established in the previous note.

Choose k DISTINCT primes uniformly among S_X (k<=M_X), and run the joint diagonal walk on their product. For any lattice distribution mu, nonnegative interchange of sums gives the exact factorial-moment formula
    E_S R_S(mu) = sum_n mu(n) * binom(c_X(n),k)/binom(M_X,k).
The quotient is zero when c_X(n)<k and otherwise <=(c_X(n)/M_X)^k, because each successive factor (c_X-j)/(M_X-j) is <=c_X/M_X. If primes are sampled independently with replacement the corresponding formula uses the exact kth power. Repeated primes provide no additional independent reduction condition, but the latter averaging identity is still valid. No independence of the actual point reductions is assumed.

For the Gaussian distribution at t>=1 the moment generating bound
    E_mu exp(Q/(2t)) = Z_G(2t)/Z_G(t) <= C_G
holds uniformly by Poisson summation or elementary Gaussian comparison. Consequently for fixed k>=1, using x^k<=k! exp(x) for x>=0,
    E_mu (1+Q)^k <= e^(1/2) C_G (2t)^k k!.
It follows from (2) that the average joint-return excess above 1/Z_G(t) is O_(E,G,k)((t/X)^k). For any fixed k and epsilon>0 the sufficient prime scale is X>=t^(1+r/(2k)+epsilon), improving the single-prime exponent 1+r/2 in the preceding note.

To allow k to grow, split the nonzero lattice vectors at Q(n)=X/(4C), taking X>=4C. On the lower portion the collision fraction in (2) is <=1/2; on the upper portion Markov's inequality for the displayed exponential moment gives
    0 <= E_S R_S^G(t)-1/Z_G(t)
       <= 2^(-k)+C_G exp(-X/(8Ct)).                         (3)
Thus one can choose k=ceil(A log t), X>=B t log t, with A and B fixed sufficiently large depending on r,epsilon and the height constants, to make the error O(t^(-r/2-epsilon)). There are enough distinct primes, since M_X is asymptotic to X/log X. The return then retains the same leading coefficient sqrt(det G)/(pi t)^(r/2). No effective claim about the best A,B is made.

For the actual lazy walk one obtains the same fixed-k and growing-k conclusions with t replaced by m. Indeed each coordinate is the sum of m independent mean-zero increments bounded by one; the usual exponential Markov bound (Hoeffding, or directly the product of cosh bounds) gives P(|n_i|>=u)<=2 exp(-u^2/(2m)). Since Q(n)<=lambda_max(G) r max_i n_i^2, this gives a uniform exponential tail of the form P(Q>=y)<=2r exp(-c_G y/m), which supplies both the fixed-k moment bound and the high-portion bound in (3) with changed constants. Its infinite return is asymptotic to (pi m)^(-r/2). This construction requires only O(log t) primes of order t log t rather than the earlier prime range t^(1+r/2+epsilon). The bounds are on an AVERAGE over choices of subsets, not on every subset; positivity also yields existence of a subset with no greater error. They do not prove a global Euler-product bound.

### 4. Dense products have an exactly known small-time return

Now use the different deterministic set S(X) of ALL good primes <=X. Their logarithmic product theta_E(X) is asymptotic to X by the prime number theorem. If a nonzero lattice vector reduces to O at every one, the denominator height inequality forces
    Q(n) >= c_E X - C_E
for all large X, since log d_n>=theta_E(X). Thus for Gaussian increments
    0 <= R_{S(X)}^G(t)-1/Z_G(t) <= C_(E,G) exp(-c_(E,G) X/t).
This follows from the same exponential moment bound, with constants adjusted. For the discrete walk, every reachable displacement lies in [-m,m]^r and Q(n)<=lambda_max(G) r m^2. Hence for m<=c_(E,G) sqrt(X), choosing the constant sufficiently small and X sufficiently large, there is NO nonzero reachable displacement annihilated simultaneously at all good primes <=X. We have the exact equality
    R_{S(X)}(m)=[binom(2m,m)/4^m]^r.                        (4)
This is exact in that regime, not just a local central limit theorem. It does not assert the reduction map is injective on the whole group; even injectivity on the full displacement box would require checking differences in a box of twice the radius, which is not needed for (4).

Take m_X=max(1,floor((log X)^2)), with natural logarithm. It satisfies the small-time regime for all sufficiently large X. Write
    Pi_E(X)=product_(ell<=X, good) N_ell/ell,
    T_E(X)=Tr(P_{S(X)}^(m_X))/product_(ell<=X,good) ell.
By (1),(4) and Stirling,
    T_E(X)=Pi_E(X)*[binom(2m_X,m_X)/4^m_X]^r
          ~ Pi_E(X)/(pi^(r/2)(log X)^r),                    (5)
where the meaning of the asymptotic is that the ratio to the right-hand expression tends to one irrespective of any behavior of Pi_E. For the Gaussian convolution at t=(log X)^2, its corresponding trace is asymptotic to sqrt(det G) times the right-hand expression. These are unconditional reductions of the trace to the partial Euler product.

If RH for L(E,s) is assumed, Sheth's theorem gives, outside a set of finite logarithmic measure,
    T_E(X) ~ C_E*pi^(-r/2) (log X)^(a-r),
where a=ord_(s=1)L(E,s) and C_E is the positive Sheth constant with the finitely many bad factors omitted. Therefore on that complement the trace tends to zero if a<r, has a positive finite limit if a=r, and grows unboundedly if a>r. There is no claim of this asymptotic for every X under RH alone. In particular RH plus rank equality is NOT shown to imply uniform boundedness over all X. A positive finite limit over all X would give the original BSD product asymptotic and hence RH and rank equality by Goldfeld.

### 5. A one-sided sufficient criterion WITHOUT assuming RH

We prove the following directly, rather than assuming a central Euler-product asymptotic.

Proposition. Suppose for a fixed rational elliptic curve E there are real b and C>0 with Pi_E(X)<=C(log X)^b for all sufficiently large X. Then every nontrivial zero of L(E,s) is on Re(s)=1 and a=ord_(s=1)L(E,s)<=b.

Proof. Write ell_p=log(N_p/p) at good primes, a real logarithm of a positive number. Let L_bad(s) be the finite product of bad local factors. The good-prime Frobenius roots alpha_p,beta_p have absolute value sqrt(p); set c_(p,j)=alpha_p^j+beta_p^j. The Euler logarithm expansion at each individual prime is absolutely convergent at s=1. For Re z>1/2 summing it yields
    sum_(p good) ell_p p^(-z) = -log L(E,1+z)+D(z),
where
    D(z)=log L_bad(1+z)
       +sum_(p good)sum_(j>=2) c_(p,j)/(j p^j)
                       * (p^(-j z)-p^(-z)).
The logarithm branches in the initial half-plane are those of the Euler series, real at positive real z. The correction D is holomorphic on Re z>0: the j>=2 terms converge absolutely locally uniformly by the Hasse bound, and the finitely many bad factors have no zero/pole there. Also D(delta)=O_E(1) as real delta decreases to zero. For j>=3 the uniform absolute bound is a convergent prime sum of order p^(-3/2). For j=2 the absolute bound is
    sum_p (p^(-1-delta)-p^(-1-2delta))
       <= log zeta(1+delta)-log zeta(1+2delta)=O(1),
by the nonnegative prime-power expansion of log zeta and its simple pole at one. This bound is why no separate prime-square cancellation or Sato--Tate theorem is needed.

Enlarge a real constant B so that g(x)=B+b log log x-log Pi_E(x)>=0 for every x>=2, not just large x. This is locally integrable. Hasse gives log Pi_E(x)=O(sqrt(x)) (sum over integers suffices), so its Mellin transform G(z)=integral_2^infty g(x)x^(-z-1) dx converges absolutely for Re z>1/2. Let
    B_0(z)=z integral_2^infty (B+b log log x)x^(-z-1) dx,
holomorphic on Re z>0. Interchanging the absolutely convergent prime sum with the integral, one has
    z integral_2^infty log Pi_E(x)x^(-z-1) dx
        =sum_(p good) ell_p p^(-z).
Hence
    zG(z)=B_0(z)+log L(E,1+z)-D(z).                         (6)
Exponentiation and the identity theorem give
    L(E,1+z)=exp(zG(z)-B_0(z)+D(z))                         (7)
throughout Re z>max(sigma_c,0), where sigma_c is the abscissa of convergence of the nonnegative Mellin integral. If sigma_c=-infinity this already suffices. Otherwise the integral is holomorphic in Re z>sigma_c, by positivity and dominated convergence on compact subsets.

Assume sigma_c>0. By (7), L is nonzero and positive on the real axis z>sigma_c. If L(E,1+sigma_c)=0, its real logarithm tends to minus infinity as real z decreases to sigma_c. Then (6) makes zG(z) tend to minus infinity, impossible for the nonnegative integral. If L(E,1+sigma_c)!=0, take an analytic local logarithm near sigma_c matching the real logarithm from the right. Equation (6) analytically continues G across its real abscissa, impossible by Landau's theorem. For the latter fact, if G were analytic in a neighborhood of sigma_c, choose a real z_0 just to its right so the Taylor disk at z_0 extends a positive distance to the left of sigma_c. The Taylor coefficients of G(z_0-u) for u>=0 are integrals of g(x)x^(-z_0-1)(log x)^k/k!, all nonnegative. Tonelli and convergence of the Taylor series at some u>z_0-sigma_c would imply convergence of the defining integral left of sigma_c, a contradiction. Differentiation is valid by absolute convergence slightly to the left of z_0. Thus sigma_c<=0.

Consequently (7) proves nonvanishing throughout Re(s)>1, and the completed functional equation proves RH for the nontrivial zeros. The absolute Mellin integral of log Pi_E also converges for all real delta>0 because it is a difference of the integrable baseline and nonnegative g. Now (6) and the bounded correction D imply
    delta integral_2^infty log Pi_E(x)x^(-delta-1) dx
       = -log L(E,1+delta)+O_E(1)
       = a log(1/delta)+O_E(1)
as delta decreases to zero. Here the local Taylor coefficient of the entire L-function at its first nonzero order is positive since L(E,1+delta)>0. On the other hand the assumed upper bound and u=delta log x give
    delta integral_2^infty log Pi_E(x)x^(-delta-1) dx
       <= b log(1/delta)+O_(B,b)(1).
Indeed the integral of log u against exp(-u) on (0,infinity) is finite and the lower endpoint delta log 2 tends to zero. Comparing the logarithmic coefficients proves a<=b. This completes the proposition.

In particular, (5) gives the unconditional implication
    sup_(X sufficiently large) T_E(X)<infinity
      ==> RH for L(E,s) AND a<=r.                          (8)
More generally T_E(X)=O((log X)^d) implies a<=r+d and RH. The result uses an all-large-X bound; a bound only along a subsequence or outside an exceptional set does not automatically give the nonnegative Mellin function above. In our rank-two positive-sign setting the classical analytic-rank-zero theorem and functional equation already imply a>=2 when the rational rank is two. Thus a proof of the bound in (8) would prove a=2 and RH for that curve, without postulating GRH. The upper bound has NOT been proved. Its strength is greater than just the desired rank-two converse. Nor does (8) provide the leading-term BSD formula or Sha finiteness.

---

## HEAT-003. Quantitative low-energy spectral count and stationary multiplicity obstruction

**Status:** Candidate combination of height separation and lattice transference. The underlying transference theorem is known.

**Original note:** [theory-heat-affine-spectral-comparison.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-heat-affine-spectral-comparison.md)

### 2. Kernel separation and uniform spectral phases

The height argument of the preceding stages implies that for any nonzero n in K_X, the denominator of x(sum n_i P_i) is divisible by the square of the product of all good primes <=X. More precisely write x=a/d^2, so prod_(p in S_X) p divides d, and log d>=theta_E(X)~X. The standard height comparison gives log d<=C(1+|n|^2), since the canonical height is a fixed positive-definite quadratic form. Thus there exist positive constants c,X_0, depending on E and the chosen points, such that
    lambda_1(K_X) >= c sqrt(X), X>=X_0.                 (1)

The restrictions of characters of A_X to H_X give exactly all characters of H_X, each with multiplicity [A_X:H_X]. This is the finite abelian character exact sequence (extension of a character from a subgroup follows also from the divisibility of Q/Z). A character of H_X=Z^r/K_X is a phase theta in K_X^*/Z^r, where the dual lattice is
    K_X^*={theta in R^r: theta.dot(n) in Z for all n in K_X}.
The phase set has |H_X| elements. The eigenvalue at theta is
    p(theta)=prod_(j=1)^r cos^2(pi theta_j).
Thus the normalized eigenvalue distribution on A_X is the pushforward of the uniform probability measure on the dual phase set. The unnormalized distribution has the additional factor |A_X|.

Apply the transference theorem to (1). The covering radius of K_X^* satisfies rho_X<=r/(2 lambda_1(K_X))=O(X^(-1/2)). Since K_X^* contains Z^r, the Voronoi tessellation of K_X^* projects to a partition of the standard torus (up to measure-zero boundaries) into |H_X| cells of equal volume 1/|H_X|. For a Haar-uniform torus point U, round to its nearest dual point modulo Z^r, denoted V. Then V is uniform over K_X^*/Z^r, and the torus distance between U and V is at most rho_X. This supplies a coupling, not just equality of finitely many moments. In particular every Lipschitz test g on the phase torus satisfies
    |average_(theta in K_X^*/Z^r) g(theta) - integral_T^r g| <= Lip(g) rho_X.
This is a universal phase limit, independent of the analytic rank.

### 3. Affine reference with exactly the same number of prime factors

Define B_X=prod_(p in S_X) (F_p,+). Assign the ordered primes cyclically to r disjoint blocks S_{X,i}. Map the i-th integer coordinate to its residue in every prime of its block, and zero in other blocks. By the Chinese remainder theorem the resulting map Z^r -> B_X is surjective, with kernel
    K_X^aff=diag(M_1,...,M_r) Z^r, M_i=prod_(p in S_{X,i}) p.
The corresponding lazy coordinate walk Q_X has the same phase symbol p(theta), on (K_X^aff)^*/Z^r. Each block contains at least floor(M_X/r) primes, so M_i>=2^floor(M_X/r). Since M_X~X/log X, the dual covering radius of this reference is at most sqrt(r)/(2 min_i M_i)=o(X^(-1/2)). The state count is exactly prod_(p in S_X) p. No arbitrary choice of dimension or probability normalization is made to force equality.

Couple the two phase distributions by rounding the same Haar-uniform U to each lattice. Their normalized phase distributions differ in Wasserstein distance by O(X^(-1/2)). The same is true of the eigenvalue distributions because p(theta) is a fixed Lipschitz function. This comparison is valid even when the sizes of the two state spaces differ drastically, since it is a comparison of probability measures, not a dimension-preserving map.

### 4. Quantitative spectral count near the stationary eigenvalue

For 0<u<1 let N_E(X,u) count eigenvalues of P_X in [1-u,1], with multiplicities; define N_aff analogously. Put
    F_r(u)=vol_T^r{theta: 1-p(theta)<=u}.
The Haar measure of the standard torus is normalized to one. Define h(theta)=sqrt(1-p(theta)). This function is globally Lipschitz on the torus with constant at most pi sqrt(r): on R^r use the tensor product of the r unit vectors (cos(pi theta_i),sin(pi theta_i)), then project onto the complement of the all-cosine coordinate and take the Euclidean norm. This equals h. The norm is periodic even though the tensor changes sign when a coordinate is increased by an integer. Replacing the r vectors one at a time gives the claimed Lipschitz bound, including across fundamental-domain seams by choosing shortest lifts.

Consequently, with delta_X=pi sqrt(r) rho_X, the rounding coupling gives
    F_r((max(sqrt(u)-delta_X,0))^2)
      <= N_E(X,u)/|A_X|
      <= F_r((sqrt(u)+delta_X)^2),                       (2)
where if the lower argument is zero its Haar volume is zero. For the affine count the same bounds hold with the much smaller affine radius.

As u decreases to zero the only phase giving p(theta)=1 on the torus is theta=0. In the cube [-1/2,1/2]^r, each sin^2(pi theta_i)<=1-p(theta), so the small sublevel set is contained in |theta|=O_r(sqrt u). Taylor expansion there gives
    1-p(theta)=pi^2 |theta|^2+O_r(|theta|^4).
Squeezing between Euclidean balls with radii sqrt(u)/pi times 1+O_r(u) yields
    F_r(u)=v_r u^(r/2)/pi^r * (1+O_r(u)),
where v_r=pi^(r/2)/Gamma(1+r/2) is the Euclidean unit-ball volume. Combining with (2) proves, for u=u(X)->0 and Xu->infinity,
    N_E(X,u)/|A_X|
       = v_r u^(r/2)/pi^r * (1+O_(E,P,r)(u+(Xu)^(-1/2))).
The same theorem holds for N_aff/|B_X| with that error bound. In particular at the natural heat-energy scale u_X=(log X)^(-2),
    N_E(X,u_X)/N_aff(X,u_X)
       = Pi_E(X) * (1+O_(E,P,r)((log X)^(-2)+log X/sqrt X)), (3)
where Pi_E(X)=prod_(p in S_X) #E(F_p)/p. This is a relative estimate with positive counts for sufficiently large X, not a bound on Pi_E. The earlier heat trace formula is therefore not a special accident of using moments: the central partial Euler product also appears in the actual count of eigenvalues in a shrinking low-energy window.

For example r=2 gives N_E/|A_X|~u/pi. A universal upper bound N_E(X,u_X)/prod p=O(1) would again be equivalent to Pi_E(X)=O((log X)^r), by the proved formula. The one-sided analytic criterion in 47b01572 would then yield RH and a<=r, but that spectral bound is still unproved. Normalized spectral convergence alone does not establish it.

### 5. Exact stationary multiplicity obstruction for the CM family

The congruent-number curves have full rational 2-torsion: O,(0,0),(D,0),(-D,0). At every good odd prime these four distinct points exhaust E(F_p)[2]. For a finite abelian group, the doubling map implies |E(F_p)/2E(F_p)|=|E(F_p)[2]|=4. Hence A_X/2A_X is an F_2-vector space of dimension 2M_X in this family (all good primes are odd). The image of H_X in it has dimension at most r, as H_X is generated by r elements. It follows that
    [A_X:H_X] >= [A_X:H_X+2A_X] >= 2^(2M_X-r).            (4)
This holds for every X, including arbitrary finite sets of good primes, and does not rely on saturation of the rational point lattice.

The stationary eigenspace of the actual walk has precisely [A_X:H_X] dimensions: p(theta)=1 iff theta=0, or equivalently the character is trivial on all generators. The affine walk is irreducible by CRT and has stationary dimension one. In particular no all-time trace domination Tr(P_X^m)<=C_X Tr(Q_X^m) with C_X smaller than 2^(2M_X-r) can hold for all m>=0, since taking m->infinity gives (4). A proposed polynomial-in-log-X domination of the *unnormalized* traces for all m is impossible. This does not exclude comparisons restricted to the logarithmic time scale m_X in the previous note.

The distinction also survives changing the normalization. The trivial norm bound on the single connected elliptic image gives |H_X|, but by Hasse
    log Pi_E(X) <= sum_(p<=X, good) log(1+2/sqrt(p)+1/p) = O(sqrt X)
(using all integers as an upper bound). Hence
    |H_X|/prod p = Pi_E(X)/[A_X:H_X]
                <= exp(O(sqrt X)-(2M_X-r)log 2) ->0.
The exponential decay follows from M_X~X/log X. Removing the disconnected components and comparing only the connected walk against the full affine volume therefore discards the original Euler normalization. Conversely, after normalizing by |H_X|, the elliptic connected walk has the same normalized phase law as the original full walk and the same universal limit.

Nor does simply subtracting stationary eigenvectors repair (3). By (1), distinct integer vectors in a ball of radius lambda_1(K_X)/3 map injectively into H_X, so |H_X|>=c' X^(r/2) for sufficiently large X (count a cube inside the ball). The stationary fraction of the full spectrum is 1/|H_X|=O(X^(-r/2)). Relative to the low-energy window count in Section 4 it is O((Xu)^(-r/2)) and tends to zero when Xu->infinity. For the affine spectrum the stationary fraction is even smaller. Removing only the stationary modes leaves the same leading count ratio (3). The obstruction is not resolved by ignoring a single eigenvalue or by using a projection to the complement of its eigenspace.

These statements isolate the issue: probability-normalized spectra are universally close, while dimension normalization includes the full central Euler product. The proof does not rule out a new comparison with additional arithmetic data (e.g. Frobenius and its signed cohomological trace), nor does it claim such a comparison exists. A comparison that merely recovers (3) cannot solve the remaining growth estimate.

---

## HEAT-004. Marked Lang-fiber diffusion and integral Frobenius extension

**Status:** Candidate combined construction only; Lang, Kummer, localization and rational weight splitting are established tools. No independent novelty claim for the individual formulas.

**Original note:** [theory-heat-frobenius-integral-kummer.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-heat-frobenius-integral-kummer.md)

### 2. A marked Lang fiber gives an exact signed cohomological trace

Let E/F_q be an elliptic curve over a finite field, G=E(F_q), N=|G|, F the q-power endomorphism. Let lambda be a rational prime different from char F_q and take cohomology with coefficients in an algebraic closure of Q_lambda (character values then all exist). The isogeny L=F-1 is separable, since its differential is -1. It is finite and surjective and its kernel is exactly G; every geometric fiber is a free transitive G-set.

Fix P in G. The finite set S_P=L^{-1}(P) is Frobenius-invariant and invariant under translations by G. On its geometric points F(Q)=Q+P; in particular F^n(Q)=Q+nP. Set U_P=E minus S_P. The compact-support exact sequence for this open curve is
    0 -> Qbar_lambda -> H^0(S_P) -> H_c^1(U_P) -> H^1(E) -> 0,
    H_c^0(U_P)=0, H_c^2(U_P)=H^2(E).
All these maps respect Frobenius pullback and the deck translations. H^0(S_P) is the space of functions on the finite G-torsor, and constants form its trivial-character summand. Translation acts trivially on H^i(E): for example the pullback by the addition map on H^i(E x E) can be restricted to {g} x E, and Kunneth shows that the result is independent of g, since positive-degree classes of the first factor pull back to zero at a point and degree-zero classes are constant. At g=0 the result is the identity.

Consequently
    Tr(F^n | H_c^1(U_P)) = alpha_q^n+beta_q^n+N*1_{nP=0}-1.
Indeed the trace on H^0(S_P) is the number of fixed geometric points of the permutation F^n. This uses the localization sequence and does not assume a choice of splitting. The same formula with a deck translation by A in G composed with F^n has indicator nP+A=0. As a consistency check the fixed-point equation for F^n alone on E is the usual count N_n=1+q^n-alpha_q^n-beta_q^n, and deleting the stable fiber removes N or zero fixed points.

For marked generator reductions P_1,...,P_r in G define a lazy convolution operator on H_c^1(U_P):
    D = prod_i (2I+tau_{P_i}^*+tau_{-P_i}^*)/4.
It commutes with F. Let nu_m denote the lazy coordinate-walk distribution of the earlier heat notes. Trace additivity gives the exact combined formula
    Tr(F^n D^m | H_c^1(U_P))
      = alpha_q^n+beta_q^n-1
        +N * sum_{v in Z^r} nu_m(v) 1_{nP+sum_i v_i P_i=0}.
For P=0 the last summand is N times the usual return probability. This is a genuine cohomological realization of the walk with Frobenius, not a new equality of complex L-values. It also works for an arbitrary finite probability distribution on deck translations; positivity of D is not needed for the identity. The real-valued trace is obtained from the algebraic formula, not by treating Q_lambda as an ordered field.

### 3. Exact separation: why the rational combined trace is insufficient

The trivial-character part of H_c^1(U_P) maps isomorphically to H^1(E). The nontrivial-character part is exactly the quotient H^0(S_P)/constants. This follows by applying the character idempotents of the finite deck group to the localization sequence; division by N is legitimate in characteristic zero, even when lambda divides N. In a nontrivial character chi the quotient is one-dimensional, with F acting by chi(P) and D by prod_i (2+chi(P_i)+chi(P_i)^(-1))/4. We take the action on functions by pullback, so the character convention f(Q+g)=chi(g) f(Q) gives the displayed sign; inverting all characters is equivalent.

This also gives the canonical splitting for the two operators:
    H_c^1(U_P) = H^1(E) (trivial-character sector)
                  direct sum all chi!=1 of Qbar_lambda(chi).
On H^1(E) the walk is identity and the Frobenius eigenvalues are alpha_q,beta_q, of complex absolute value sqrt(q). On the other summands Frobenius is a root of unity and the walk eigenvalues, in a complex embedding, are in [0,1]. These are distinct weights even without using the deck idempotents. In particular every polynomial in F,D preserves both sectors and its trace separates into their contributions. Products over finitely many primes and tensor products of these already split representations preserve this separation; they do not supply a new off-diagonal map between the sectors. This is a precise obstruction to the proposed coupling by ordinary character-zero cohomological trace alone, not a theorem ruling out all motivic or spectral methods.

For example subtracting the trace of the proper curve removes precisely the elliptic contribution; the remainder is the augmented permutation trace. Inserting a fixed positive scalar or using the determinant of F-D does not change the block structure. Thus the exact identity in Section 2 does not by itself give any estimate of the central Euler product or of the low-frequency analytic heat energy. A stronger invariant must use more than the semisimplified characteristic-zero spectrum.

### 4. Integral marked-point Frobenius extension

Instead of ignoring the information lost under rationalization, retain a different, explicit integral object. Fix marked points P_i in G and define T=T_lambda E, V=T tensor Q_lambda. Choose compatible lambda^j-division points Q_(i,j) of P_i in E(Fbar_q), satisfying [lambda]Q_(i,j+1)=Q_(i,j). Then c_i=(F(Q_(i,j))-Q_(i,j))_j belongs to T. Put C=(c_1,...,c_r) and M=T direct sum Z_lambda^r as a module, with
    F_M = [[F_T,C],[0,I_r]].
This is the Tate-module extension of the marked 1-motive, here defined by explicit division points. Changing the compatible divisions by a Tate vector changes C by (F_T-I) times the corresponding column, i.e. conjugates the block matrix by an integral triangular change of splitting.

Since 1 is not an eigenvalue of F_T by the Weil bound, F_T-I is invertible over Q_lambda. Thus the extension splits after inverting lambda, regardless of the P_i, and its rational characteristic polynomial is always
    (x-1)^r (x^2-a_q*x+q).
But an integral extension need not split. There is a canonical isomorphism
    T/(F_T-I)T -> G[lambda^infinity],
    t -> (F_T-I)^(-1)t mod T.
Here V/T identifies with E[lambda^infinity](Fbar_q), and its F-fixed subgroup is precisely G[lambda^infinity]. Under this isomorphism the column c_i maps to the lambda-primary part of P_i: decompose P_i into primary and prime-to-lambda parts, use its unique prime-to-lambda division in G, and choose a representative v_i in V for the primary part. Taking divisions of the latter represented by v_i/lambda^j gives c_i=(F_T-I)v_i in T. The computation is invariant modulo (F_T-I)T under a different choice.

Let H be the subgroup generated by the marked points in G and H_lambda its lambda-primary part. The exact projection of invariant integral lifts is
    0 -> M^(F_M=1) -> Z_lambda^r -> H_lambda -> 0.
Indeed a vector n has a fixed lift precisely if (F_T-I)t=-C n has a solution in T; such a lift is unique. The last map is n -> sum n_i P_i in G[lambda^infinity]. This gives an integral index |H_lambda|, in contrast to the rank r of the invariant rational subspace, which is independent of the points.

The cokernel of F_M-I has torsion precisely
    Coker(F_M-I)_tors = T/((F_T-I)T+C Z_lambda^r)
                       ~= G[lambda^infinity]/H_lambda,
and free quotient Z_lambda^r. This follows by the block matrix and the invertibility of F_T-I over Q_lambda. The Smith normal form gives, for every j>=1, the exact finite-level formula
    |ker(F_M-I on M/lambda^j M)|
       = lambda^(jr) * |(G[lambda^infinity]/H_lambda)[lambda^j]|.
Indeed the nonzero elementary divisors contribute lambda^min(j,v_lambda(d_i)) and the r zero diagonal entries each contribute lambda^j. Thus the marked point data lives in integral invariant lifts and torsion cokernels even when every rational spectral invariant is blind to it. This is an alternative integral observable for the diffusion's connected components, not yet a new analytic estimate.

There is a simultaneous version. For a finite prime set S, fix lambda and use the direct sum of the T_lambda E(Fbar_p) Tate modules over p in S distinct from lambda, a block diagonal endomorphism with the individual Frobenius actions, and ONE common copy of Z_lambda^r with concatenated Kummer columns. This is a formal local product matrix, NOT a global Galois Frobenius. The same proof gives the primary component of the cokernel of the diagonal reduction subgroup in prod_(p in S,p!=lambda) E(F_p). In our congruent-number family p never divides #E(F_p) at a good prime: full rational 2-torsion gives divisibility by 4, while Hasse gives #E(F_p)<=p+1+2 sqrt(p)<4p for odd p>=3. Hence the omitted p=lambda factor has no lambda-primary part. For this family the product over all lambda of the torsion sizes equals exactly [A_S:H_S], the stationary multiplicity of the preceding diffusion. Only finitely many lambda have nontrivial primary groups for any finite S.

This identifies the previous stationary factor with explicit integral Frobenius extension data, rather than a characteristic-zero trace. It does NOT control its growth relative to prod p or bound the Euler product: the equality is an exact identification of already relevant arithmetic data. In particular no asymptotic independence of the primary components, marked points, or Frobenius traces is assumed.

---

## BSD-001. Full split-prime-power Kummer images and simultaneous densities

**Status:** Earlier proof candidate; hypotheses and possible overlap with Kummer image literature require a specialist audit.

**Original note:** [theory-rank-two-adelic-kummer-independence.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-adelic-kummer-independence.md)

### 1. Hypotheses and local input

Let E=E_D:y^2=x^3-D^2*x over Q, D positive squarefree, and K=Q(i). Let P,Q in E(Q) have independent classes in E(Q)/pE(Q) for every p in a chosen set S of primes p>=5, p=1 mod4, p not dividing 2D. In particular, for two independent rational points this premise holds at all but finitely many such p: the saturation of their rank-two subgroup in the free Mordell–Weil lattice has finite index in that saturation, and the rational torsion is finite. We do not assume rank equality or Sha finiteness. When the rational rank is exactly two the saturation is the full free lattice.

Write V_n=E[p^n], R_n=Z/p^n Z, T_n=(R_n^*)^2, L_n=K(V_n), and M_n=L_n(p^(-n)P,p^(-n)Q). Here division-point notation means adjoining coordinates of one division point for each rational point, equivalently all such points because the torsion is included. Choose compatible division points as n increases. Both fields are Galois over Q, and the previous stage proved Gal(L_1/K)=T_1 and Gal(M_1/L_1)=V_1^2.

For reference, the ordinary inertia representation at p^n has characters the cyclotomic character and the trivial character on its two rank-one pieces. See Calegari, Almost Rational Torsion Points on Semistable Elliptic Curves, IMRN 2001 no.10 p.496, https://www.math.uchicago.edu/~fcale/papers/Almost.pdf (PDF index 9 inspected in this turn). We use the local good ordinary inertia statement, not the global semistability hypotheses of that paper. The usual prime-to-residue-characteristic division-point unramifiedness argument is also given in Math 99r notes, Zijian Yao/Dongryul Kim, Proposition 17.2 proof p.42, https://dongryul-kim.github.io/harvard_notes/Math99r2/Notes_Math99r2.pdf (PDF index 41 inspected; the proposition omits in its statement the prime-to-m condition used in its proof, and we explicitly require that condition). General Kummer theory background: Lombardo–Tronto, Effective Kummer Theory for Elliptic Curves, IMRN 2022, 17662–17712, DOI 10.1093/imrn/rnab216, abstract at https://academic.oup.com/imrn/article-abstract/2022/22/17662/6354128. No claim of priority relative to the general literature.

### 2. Full image at every prime-power level

The split CM idempotents give V_n the direct sum of two free rank-one R_n modules, since the two roots of -1 are distinct modulo p and lift uniquely. Thus the linear image is contained in T_n. At either of the two primes of K over p the field is Q_p, the curve has good ordinary reduction, and the étale rank-one quotient is unramified. The inertia action is diagonal in the CM decomposition and has eigenvalues chi_cyc and 1 by the ordinary sequence and Weil pairing. The CM decomposition makes the connected rank-one piece one of the two eigenlines: it is stable under [i], and the eigenvalues on the two lines are distinct modulo p. Since chi_cyc on inertia surjects onto R_n^* (Q_p(mu_{p^n}) is totally ramified), one coordinate subgroup of T_n is in the image. Complex conjugation exchanges the two CM lines, and the conjugate inertia supplies the other coordinate subgroup. Hence Gal(L_n/K)=T_n for all n. In particular L_n/K is abelian.

First consider the mod-p affine group G_1=Gal(M_1/K)=V_1^2 semidirect T_1 from the preceding proof. Its commutator subgroup is exactly V_1^2. The quotient by translations is abelian, giving one inclusion. For the other, choose a lift of the scalar diag(2,2) in T_1. Its commutator with a translation u is the translation (2-1)u=u (up to the commutator convention). Thus every translation is a commutator. It follows that the maximal abelian subextension of M_1/K is L_1. As L_n/K is abelian and contains L_1, this gives the exact intersection
    M_1 intersect L_n = L_1.
In particular Gal(M_1 L_n/L_n) maps isomorphically to Gal(M_1/L_1).

The Kummer translation image U_n of Gal(M_n/L_n) is an additive subgroup of V_n^2=R_n^4, hence an R_n-submodule. M_n contains M_1 L_n by multiplying division points by p^(n-1). The restriction onto Gal(M_1 L_n/L_n) is surjective by Galois theory, and corresponds exactly to multiplying the translation by p^(n-1), i.e. reduction of its coordinates modulo p. The intersection proved above gives U_n mod p=F_p^4. A submodule of R_n^4 surjecting modulo p is the whole R_n^4: lift four standard coordinate vectors, form their matrix, whose determinant is a unit, and invert it over R_n. Equivalently apply Nakayama's lemma. Therefore
    Gal(M_n/L_n)=R_n^4,
    Gal(M_n/K)=R_n^4 semidirect (R_n^*)^2,
    [M_n:K]=p^(4n)*phi(p^n)^2=(p-1)^2*p^(6n-2).
The equality with the full semidirect product follows from the affine embedding defined by the chosen division points: every linear part has all p^(4n) possible translations, so the image is the entire affine group. At all higher levels as well, the scalar diag(2,2) proves that the maximal abelian subextension is L_n. No extra p-adic saturation premise, higher-level cohomology vanishing, or assumption about the analytic rank has been used.

### 3. Joint linear disjointness by inertia normal generation

For distinct p and q in S use subscripts p,n and q,m to denote the fields above. At a place above p, E has good reduction and q^m is a unit. The extension M_{q,m}/K is unramified there: for any division point R of a rational point (also allowing the identity, for torsion), inertia fixes its reduction, so sigma(R)-R is in the formal group and is killed by q^m. Multiplication by q^m is invertible on the formal group, so sigma(R)=R. This proves unramifiedness even if the point has a denominator at p. The same holds at both places over p and for any finite compositum of M_{q,m} with q different from p.

Let G=Gal(M_{p,n}/K) and let N be the normal subgroup generated by its two inertia groups above the primes of K over p. Their images in T_n include the two full coordinate subgroups from Section 2, so N maps onto T_n. In particular N contains an element h with linear part diag(2,2). For every translation u, the commutator [h,u] lies in N by normality and is translation u. Hence N contains the full translation subgroup and is all of G. Consequently no nontrivial Galois subextension of M_{p,n}/K is unramified at both places over p.

Now let C be any finite compositum of M_{q,m} for distinct q different from p. Its intersection with M_{p,n} is Galois over K and unramified above p. The normal-generation assertion forces this intersection to be K. For finite Galois extensions, trivial intersection with the entire previous compositum implies linear disjointness. Induct on the number of auxiliary primes. This proves full joint disjointness, not merely pairwise intersections:
    Gal(product_{p in A} M_{p,n_p}/K)
        = product_{p in A} [ (Z/p^n_p Z)^4 semidirect ((Z/p^n_p Z)^*)^2 ]
for every finite subset A of S and any n_p>=1. The degree is the product of the displayed degrees. Passing to compatible inverse limits also gives the full product of p-adic affine groups over p in S, in the profinite sense; every finite-level projection is full, and a compact image that is dense in this product is closed and hence full. This does not assert unrestricted independence over Q: complex conjugation is shared, so the groups over Q have the common index-two restriction to K.

### 4. Simultaneous prime-power witnesses and exact densities

For a good prime ell different from p split in K, the earlier mod-p argument works verbatim on V_n. The reduction of a rational combination uP+vQ is divisible by p^n iff the sum of its two translations vanishes in V_n/(g-1)V_n, where g is linear Frobenius. The finite-field Kummer map E(F_ell)/p^n E(F_ell) -> V_n/(g-1)V_n is an isomorphism: the fixed-division-point criterion gives injectivity and the cardinalities agree by the equality of kernel and cokernel cardinalities for endomorphisms of a finite group. In particular on g=1 the target is R_n^2 and the two translation columns form a uniform two-by-two matrix over R_n.

Define the strong event A_{p,n}: all p^n-torsion is rational over F_ell and the reductions of P,Q form a basis of E(F_ell)/p^n E(F_ell) as a free R_n-module. This is not a claim about their generating the full p-primary group when it contains elements of order greater than p^n. Under g=1, a uniform matrix over R_n is invertible iff its mod-p reduction is invertible. The proportion is
    (1-p^(-1))*(1-p^(-2)).
The probability of g=1 conditional on splitness is phi(p^n)^(-2). Thus the conditional density is
    d_{p,n}=(p+1)/p^(2n+1).
This formula for n=1 agrees with a3937191. The full-torsion condition with odd p also forces splitness, since a Frobenius outside Gal(over K) exchanges the two CM lines, hence is not the identity.

The events are conjugacy invariant over Q: their meaning is intrinsic to the reduced curve and rational points, and the two CM coordinates may be exchanged. Apply Chebotarev to the finite compositum and use the exact product image over K. For any nonempty finite A, the density among rational primes of satisfying every A_{p,n_p} is
    (1/2)*product_{p in A} (p+1)/p^(2n_p+1).
The factor 1/2 is shared, not multiplied once per p; conditional on splitness the events are independent, and their complements have the corresponding product law too. In particular every finite set of such local independence requirements has infinitely many rational primes witnessing all of them simultaneously. There is no claim of an effective bound on the smallest witness prime or of a uniform asymptotic when A or n_p grows with the prime-counting cutoff.

For E_34 at p=5 and E_210 at p=13 the previous unit height determinants certified the mod-p premise. Thus for each curve separately all levels satisfy the theorem; e.g.
    E_34: [M_{5,2}:K]=156250000, density A_{5,2}=3/3125;
    E_210: [M_{13,2}:K]=144^1*13^10, density A_{13,2}=7/371293.
These are deductions from the group formulas; no explicit division-field polynomials or new height calculations. The theorem on distinct primes is for one fixed curve and points, not a product assertion for these two different curves. We have not verified a second good auxiliary prime's saturation for either individual fixture at this stage.

### 5. Infinite product versus prime asymptotics

For a fixed curve with independent P,Q the cofinite set of good split saturated primes satisfies sum_p d_{p,1}<infinity, since d_{p,1}=(p+1)/p^3=O(p^-2). The product Haar measure of the event that at least one A_{p,1} occurs is exactly 1-product_p(1-d_{p,1}), by the independence theorem and continuity of probability; the product is positive, as follows from convergence of the sum of -log(1-d_{p,1}). Almost every element of the profinite product satisfies only finitely many A_{p,1} by the first Borel–Cantelli lemma. These are assertions about Haar measure, not automatically natural densities of infinite unions of Frobenius prime events. Finite Chebotarev controls cylinder sets, but an infinite union requires a uniform estimate on its omitted prime tail. Furthermore a prime ell itself has no Frobenius at its own ramified p=ell coordinate, and must be excluded from finite-level statements. No infinite-level exchange of limits is implicit here.

Most importantly even these full p-adic affine images describe the division points of an already known rank-two subgroup. They contain no theorem connecting the central complex logarithmic derivative to the translations. The usual Euler factors depend on the linear action alone; the previous formula for the conditional translation distribution shows why independent finite Frobenius statistics are not by themselves a signed prime asymptotic. The result is a genuine extension of the arithmetic theorem, but is not evidence that the complex rank is two rather than four. Repeating finite density calculations will not resolve this gap. A quantitative uniform theorem and a rank-sensitive link to the central L-function, or a new archimedean reciprocity identity, are still missing.

---

## BSD-002. Relative norm limit and leading-coefficient ambiguity

**Status:** Application candidate only. The symmetric Coleman unit itself is known: Ketelaars (2023), Example 3.2.2, p.34. Do not claim its construction as new.

**Original note:** [theory-rank-two-cyclotomic-coleman-limit.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-cyclotomic-coleman-limit.md)

### 1. Hypotheses, notation, and source scope

For E34 at p=5 (and E210 at p=13), previous exact arithmetic certificates established:
* E/Q has algebraic and complex rank two, globally minimal short model, good ordinary reduction, and the canonical Neron-normalized trivial-Teichmueller p-adic series F(T)=T^2 U(T) with U in Z_p[[T]]^*.
* E(Q_n)=E(Q) for every degree p^n finite ordinary cyclotomic layer Q_n (4febbe72); every nontrivial finite-order cyclotomic complex twist has nonzero central value, by interpolation and the unit power series. Thus analytic rank is two throughout the tower.
* In the known integral symbol construction at c7990147 the raw plus symbols B are sixteen times the Fourier-integral symbol normalized by the full real Neron period Omega. No global Mordell-Weil index enters the RELATIVE regulator ratio, since the actual group of points is unchanged.

Use gamma=1+p and T=gamma-1. Let alpha be the p-adic unit root of X^2-a_p X+p. For a finite-order character chi of exact order p^n on Gamma (extended trivially on the Teichmueller group), its primitive Dirichlet conductor is f_n=p^(n+1). The ordinary interpolation and Birch-Stevens identity with the same period normalization read
   F(chi(gamma)-1)=alpha^(-(n+1))*B_chi/16,
   B_chi/16=tau(chi)*L(E,chi^(-1),1)/Omega,
where B_chi is the finite sum of raw plus symbols weighted by chi. Inversion of the character throughout is an equivalent convention and has no effect on a product over all primitive characters. The lower-level symbol term in the ordinary regularization disappears on a primitive character of conductor f_n. For the actual formula see the Math 258 notes, Modular symbols (continued), February 7 2019, Theorem 2.4 (PDF page index 4 visually inspected this turn), https://bpb-us-e1.wpmucdn.com/sites/harvard.edu/dist/a/189/files/2023/01/MODULAR-SYMBOLS-CONTINUED.pdf . The norm operator below is the multiplicative-formal-group specialization of the usual Coleman norm, see Bley–Hofer, Construction of elliptic p-units, Proposition 3.8, p.15, https://www.math.lmu.de/~bley/ImagSolRank2.pdf (PDF index 14 visually inspected). We prove the norm properties needed below directly; no novel general theorem on Coleman series is claimed.

### 2. Exact adjacent relative quotient

Let m=p^n, d_n=phi(p^n), and let L_n^* denote the first nonzero Taylor coefficient of the Hasse–Weil function over Q_n at 1. Define the real quotient in the usual field-relative height convention by
   Q_n=L_n^* sqrt(disc(Q_n))/(Omega^(p^n) Reg_rel(Q_n)).
Here Reg_rel is the regulator using the height pairing scaled by the degree p^n relative to the rational base. Since the free Mordell–Weil group is unchanged and of rank two, Reg_rel(Q_n)=p^(2n) Reg_Q. The real period is Omega at each embedding: at the ramified prime p the original model has good reduction, and at other places the extension is unramified, so the chosen global minimal differential remains minimal. Alternatively this displayed formula explicitly defines our quotient, without a BSD assertion.

The quotient of the leading coefficients L_n^*/L_(n-1)^* is the product of L(E,chi,1) over exact-order-p^n characters, by Artin factorization. The conductor-discriminant formula gives disc(Q_n)/disc(Q_(n-1))=f_n^d_n. The complex Gauss sum pair identity tau(chi)tau(chi^-1)=chi(-1) f_n=f_n applies to all these characters, and none is self-inverse because p is odd. Hence the product of the Gauss sums is f_n^(d_n/2) with positive sign. Together with the regulator ratio p^2 and the period ratio Omega^d_n, this proves
   Q_n/Q_(n-1) = p^(-2) prod_{ord chi=p^n}(B_chi/16).
The product is the rational norm of the cyclotomic polynomial value obtained from the finite rational symbol sum. It is positive since complex conjugates of B_chi pair, and none vanishes.

Now set K_n=Q_p(zeta_{p^n}), and evaluate F at T=zeta-1. The interpolation identity gives B_chi/16=alpha^(n+1) F(zeta-1) after embedding the algebraic value into Qbar_p. Multiplying over all primitive roots (all conjugates) and using N_{K_n/Q_p}(zeta-1)=p (d_n even) yields the EXACT identity in Q_p:
   r_n := Q_n/Q_(n-1)
        = alpha^((n+1)d_n) * N_{K_n/Q_p}(U(zeta_{p^n}-1)).
The left side is already rational by the complex-symbol calculation. We do not give Q_0 itself a p-adic realization. Since U has integral coefficients and unit constant, its value at zeta-1 is a unit. The cyclotomic local norm group is p^Z*(1+p^n Z_p) (see the local class field theory blueprint https://kbuzzard.github.io/ClassFieldTheory/blueprint/sect0003.html, theorem on the norm group, actual HTML consulted). Thus its unit norms are 1 mod p^n. Euler's theorem also gives alpha^d_n=1 mod p^n. Therefore r_n belongs to 1+p^n Z_p. The cumulative rational ratios u_n=Q_n/Q_0=prod_{k=1}^n r_k converge to a p-adic unit u_infty in 1+p Z_p, with u_infty/u_n=1 mod p^(n+1). This is a relation for the relative quantities only, not a rank-two p-adic BSD identity.

### 3. Compute the limit using the Coleman norm

Put X=1+T, and let N denote the Coleman norm on R=Z_p[[T]]^*, characterized by
   (N h)(X^p-1)=prod_{omega^p=1} h(omega X-1).
One construction is the algebra norm on the rank-p finite free extension Z_p[[S]] -> Z_p[[T]], S=(1+T)^p-1 (Weierstrass division in T by the monic degree-p relation). Identify the source power-series variable S with T after taking the norm. In the mod-p extension, S=T^p, so the norm is the p-th power and the trace is zero. It follows that N h = h mod p (over F_p), and for h=1+p^j b, j>=1, N h=1 mod p^(j+1) by the determinant expansion and divisibility of the trace by p. These also follow from the cited Proposition 3.8. By multiplicativity, N^(n+1) h / N^n h =1 mod p^(n+1), inductively. Thus N^n h converges p-adically in R to a unit h^Col with N h^Col=h^Col; continuity follows from the same congruences. No extra analytic assumption on h is needed.

Iteration at T=0 gives
   (N^n U)(0)=prod_{zeta^{p^n}=1} U(zeta-1)
             = U(0) prod_{k=1}^n N_{K_k/Q_p}(U(zeta_{p^k}-1)).
This follows directly by iterating the displayed defining product, including the trivial root. Consequently, with A_n=sum_{k=1}^n (k+1)d_k,
   u_n=alpha^A_n * (N^n U)(0)/U(0).
Here A_n=(n+1)p^n-1-(p^n-1)/(p-1); each A_n is divisible by p-1 and A_n tends p-adically to -(p-2)/(p-1). Writing <alpha> for the principal-unit part of alpha, ordinary p-adic exponentiation on 1+p Z_p gives the exact limit formula
   u_infty=<alpha>^(-(p-2)/(p-1)) * U^Col(0)/U(0).
In particular for p=5 the exponent is -3/4. This computes the relative limit in terms of a specific Coleman norm-fixed series; it does not identify U^Col(0) with an archimedean determinant. The missing scalar is now explicit, rather than silently discarded.

### 4. A unit ambiguity preserving every relative norm

For any a in Z_p^*, define a symmetric integral unit
   g_a(T)=X^((1-a)/2)*(X^a-1)/(X-1), X=1+T.
Because p is odd the exponents belong to Z_p, and the binomial series defining X^b has integral coefficients for every b in Z_p. The quotient is integral with constant a. Thus g_a is a unit and g_a(0)=a. The substitution X->X^-1 fixes g_a by direct cancellation; hence multiplication by g_a preserves any fixed functional-equation identity F(T)=w(X) F(X^-1-1) where w is unchanged. For primitive p^k-th roots, g_a(zeta-1)=zeta^((1-a)/2)*(zeta^a-1)/(zeta-1), using reduction of the p-adic exponents modulo p^k. Raising to the a-th power permutes the primitive roots. The product of all primitive roots is 1. Therefore
   N_{K_k/Q_p} g_a(zeta-1) = 1 for every k>=1.
Equivalently N g_a=g_a: for the numerator and denominator use prod_{omega^p=1}(omega X-1)=X^p-1, and multiplication by a permutes omega. The monomial factor is likewise fixed. These identities can first be verified for positive odd integers a prime to p, and extended by continuity of binomial powers to all Z_p^*. The exact primitive norm argument already works directly for arbitrary a.

It follows that replacing U by U*g_a preserves r_n for ALL n, the characteristic ideal (T^2), the order of the zero, and the functional equation just described, while changing the leading coefficient from U(0) to a U(0). Thus even the complete relative norm sequence does not determine the leading coefficient, even with those formal constraints imposed. This is stronger than the ambiguity of an arbitrary characteristic ideal generator: it preserves every individual primitive norm, not just valuations and squareclasses.

There is also a finite-interpolation refinement. If a=1 mod p^N, then for every nontrivial root of order dividing p^N, g_a(zeta-1)=1 exactly. Multiplication by g_a therefore preserves all values F(zeta-1) up to level N, including the zero at the trivial character. It preserves the entire pushforward into Z_p[Gamma/Gamma^(p^N)], since that ring embeds into its semisimple Q_p-algebra and evaluation at all characters is injective there. Nevertheless its leading coefficient is multiplied by a, which can differ from 1. Taking a=1+2p^N, a positive odd integer, gives an explicit example. This does not contradict determination of the full modular form by ALL individual twisted values: the modification generally changes those values above level N. Nor do we assert that F*g_a is itself an elliptic L-function. These are formal unit modifications demonstrating exactly the information lost by retaining only norms and finitely many interpolation layers. They are NOT counterexamples to the BSD comparison.

Under the Coleman formula both U(0) and U^Col(0) acquire the same factor a, so the ratio and the relative limit remain unchanged. In particular a theorem identifying just u_infty cannot establish q_p=q_infty without new input fixing the common scalar. The ordinary main conjecture, the exact tower rank and primary Sha statements, and this whole relative norm calculation do not determine that scalar.

---

## BSD-003. Rank-neutral multiquadratic towers preserving points and all primary defects

**Status:** Candidate consequence of Burungale–Tian and Burungale–Flach. Rank stability and simultaneous rank-zero twists are established research topics; no priority claim.

**Original note:** [theory-rank-two-neutral-multiquadratic-defect.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-neutral-multiquadratic-defect.md)

### 1. Verified external input and scope

Ashay A. Burungale and Ye Tian, A rank zero p-converse to a theorem of Gross–Zagier, Kolyvagin and Rubin, Annals of Mathematics 203 (2026), 1–13, DOI 10.4007/annals.2026.203.1.1, https://annals.math.princeton.edu/2026/203-1/p01 . The actual publisher's abstract, retrieved in this turn, states the rank-zero converse for rational CM elliptic curves at any prime and the even-parity Goldfeld consequence for positive squarefree congruent-number twists.

Ashay Burungale and Matthias Flach, The conjecture of Birch and Swinnerton-Dyer for certain elliptic curves with complex multiplication, https://arxiv.org/html/2206.09874v3, actual HTML Corollaries 2 and 3 and the paragraph between them checked in this turn. Corollary 3 states that the full BSD formula holds for a density-one subset of the positive squarefree integers congruent to 1,2,3 modulo 8, using central nonvanishing. Corollary 2 applies to rational CM elliptic curves with nonzero central value and gives finiteness of both the rational point group and the full Sha, together with the exact leading coefficient formula. We use the density statement for nonvanishing, and the rank-zero theorem only at twists with nonzero central value. No analytic-rank-two conjecture is used.

Use the explicit congruent-number root number formula of Root numbers and parity phenomena, Bull. Lond. Math. Soc., DOI 10.1112/blms.12931, Theorem 3.40, https://londmathsoc.onlinelibrary.wiley.com/doi/full/10.1112/blms.12931 (actual theorem statement retrieved). For positive squarefree D, the sign is +1 precisely when D=1,2,3 modulo 8, and -1 when D=5,6,7 modulo 8. We do not use the parity conjecture to infer any algebraic rank.

For the current state of the higher-rank comparison, the actual updated abstract of Castella, Generalised Kato classes on CM elliptic curves of rank 2, https://arxiv.org/abs/2204.09608, confirms the two-dimensional Selmer criterion for a generalized Kato class, not a complex rank-two converse. The newly dated abstract of Burungale–Tian, Notes on the p-converse to the Gross–Zagier and Kolyvagin theorem for odd p, arXiv:2612.09147, submitted 5 December 2026, https://arxiv.org/abs/2612.09147, explicitly concerns coranks 0 and 1 and deduces the odd-prime result from an announced automorphic lower bound. We do not assume the announced general converse or its missing higher-rank extension. No PDF was opened or analyzed in this stage; references were checked at HTML statement/abstract level, not full proof level.

### 2. Simultaneous rank-zero companion twists

Let E_D:y^2=x^3-D^2*x, D positive squarefree with D=1,2,3 mod 8. Put Z={positive squarefree a congruent to 1,2,3 mod 8 with L(E_a,1)=0}. The cited density theorem implies #Z intersect [1,X]=o(X): the positive-sign squarefree set has positive natural density in the positive integers and Z has relative density zero in that set. We use this qualitative little-o, not any effective error term.

Lemma. Fix a finite nonempty list of positive squarefree parameters A_1,...,A_t with positive root numbers. Fix a positive modulus M divisible by 8 and all primes dividing their product. There exist infinitely many positive squarefree integers d>1 with d=1 mod M, coprime to all A_i, having at least two distinct prime factors outside M, such that
    L(E_(A_i d),1) != 0  for EVERY i.

Proof. Choose two distinct odd primes q,r outside M (there are infinitely many primes by Euclid). Set d=q*r*u. Choose u positive squarefree in a fixed unit residue class modulo M*q*r, requiring u=(q*r)^(-1) mod M and u=1 mod q*r. The Chinese remainder theorem applies. Such u have positive density: for a modulus B and unit residue a, the identity mu^2(u)=sum_{e^2|u}mu(e) and counting the allowed residue classes give
    #{u<=Y squarefree, u=a mod B}
      = (Y/B)*prod_{ell not dividing B}(1-ell^(-2)) + O_B(sqrt(Y)).
Indeed e is coprime to B, there is exactly one allowed residue for u/e^2 modulo B, the sum of the O(1) errors for e<=sqrt(Y) is O(sqrt(Y)), and the omitted tail of sum e^-2 contributes O(sqrt(Y)). The Euler product is positive. Thus the candidate d have positive density in d (with q,r fixed at this step), are squarefree, and are divisible by both q,r. Each A_i*d is squarefree and has the same residue mod8 as A_i. For a fixed i the number of candidates d<=X with L(E_(A_i d),1)=0 is at most #Z intersect [1,A_i X]=o(X), because multiplication by A_i is injective on the candidates. A finite union of these exceptional sets is o(X). This proves the lemma, in fact a positive density of valid choices within the specified candidates. The constants may depend on the previously fixed list and modulus. This is not a uniform density estimate for a growing list.

Now construct d_1,d_2,... recursively. At step n+1 take the A_i to be all parameters D*product_{j in J} d_j for J subset {1,...,n}, including the empty subset. Enlarge M to include all primes dividing 2D and the previous d_j, and to include a factor ell for every prescribed odd rational prime ell that must split, with 8 for 2. The lemma gives d_(n+1)=1 mod M, squarefree with at least two fresh odd prime factors and disjoint support from D and every prior d_j. All new vertices, including twists of the original base, have central value nonzero. Old nonempty vertices retain their property. The squareclasses d_j are independent because they have disjoint nonempty prime support. Therefore
    F_n=Q(sqrt(d_1),...,sqrt(d_n)), [F_n:Q]=2^n,
is a nested totally real elementary abelian extension and every nontrivial quadratic twist of E_D occurring in its character decomposition has analytic rank zero, algebraic rank zero and finite full Sha. Each prescribed prime splits completely in every F_n (at odd primes d_j is a unit square by Hensel; at 2 each d_j=1 mod8 is a square in Q_2). One can include an increasing prescribed finite list at each step for splitting in the subsequent increments, but not demand that all rational primes split in a nontrivial extension. No individual d_j was numerically selected here. The proof is existential and gives no bound on its least possible value.

### 3. No new rational points, even integrally

Fix a finite level F=F_n, G=Gal(F/Q). Artin factorization of the Hasse–Weil function over F gives
    L(E_D/F,s)=L(E_D/Q,s) * prod_{empty != J subset {1,...,n}} L(E_(D d_J)/Q,s),
where d_J=product_{j in J} d_j. All the displayed extra factors are nonzero at 1. Hence the complex order is exactly the original order, whether or not BSD holds at the base. The rational group E_D(F) tensor Q splits into the character eigenspaces of G by averaging. The eigenspace for the quadratic character of d_J is isomorphic to E_(D d_J)(Q) tensor Q by the usual quadratic twisting isomorphism: on F-points the Galois conjugation of that isomorphism differs by the scalar sign character. Rational invariants descend after tensoring by trace, or by flatness of Q over Z. Thus all nontrivial eigenspaces vanish and the rational Mordell–Weil rank is unchanged.

We strengthen this to equality of actual groups. Every nontrivial subfield of F contains a quadratic subfield Q(sqrt(d_J)), with J nonempty, and that subfield ramifies at at least two distinct odd primes of good reduction of E_D: each d_j is squarefree with at least two prime factors outside 2D and the supports are disjoint. For any prime ell and any ell^a-torsion point, its division field is unramified at good primes v different from ell. Here is the elementary local argument also used in 22867f2e: at a good reduction place of residue characteristic v not dividing the order, inertia fixes the reduction of a torsion point, so its difference with the original point is torsion in the formal group; multiplication by that order is an automorphism of the formal group, so the difference vanishes. The same proof applies to the field of all b-division points of any fixed rational point when b is prime to v. These fields are finite Galois after including the relevant torsion points, and the argument applies to their inertia groups. Good reduction reduction maps can be used after finite extension by properness and smoothness of the elliptic model.

For each ell^a the intersection F intersect Q(E_D[ell^a]) is trivial: otherwise it would contain a quadratic subfield ramified at two good primes, at least one of which is not ell, contrary to the unramifiedness. Consequently all ell-primary torsion points defined over F are rational over Q. Applying this to each primary component gives equality of the full torsion groups. We did not assume that torsion has order four for this step.

Since the rational rank is unchanged, for any P in E_D(F) the differences gP-P lie in this common torsion group, fixed pointwise by G. Hence g->gP-P is a homomorphism. As G has exponent two, 2P is rational. The field of all halves of that particular rational point, including E_D[2], is unramified at every odd good prime by the same prime-to-v division argument. Its intersection with F is again Q. It contains P, so P is rational. Therefore
    E_D(F_n)=E_D(Q)  for ALL n.
This exact point-rigidity uses the two fresh good ramified primes in each quadratic generator; ordinary rank equality alone would not ensure it. It is not a statement that all rank-neutral multiquadratic fields preserve the integral group.

### 4. All primary coranks and the full finiteness defect are unchanged

Write D_p(E/M)=Sha(E/M)[p^infinity], t_p(E/M)=rank_Zp T_p D_p(E/M), and c_p(E/M)=corank_Zp Sel_(p^infinity)(E/M)=rank E(M)+t_p(E/M). All of these primary groups are cofinitely generated at finite number fields.

For odd p, restriction and corestriction give an actual isomorphism of p-primary Sha groups
    D_p(E_D/F_n) ~= direct sum_{J subset {1,...,n}} D_p(E_(D d_J)/Q).
To see this, on the F-primary group the elementary abelian G has order 2^n, invertible on a p-primary group. Its character idempotents give a direct sum of eigenspaces. For each J, transport the group of the twist over F to the original curve via the F-defined twisting isomorphism, which changes the action by the character chi_J. Restriction from the twist over Q lands in the corresponding eigenspace. Corestriction composed with restriction is multiplication by 2^n, while restriction composed with corestriction on an invariant class is the sum over G, hence also multiplication by 2^n. Both are invertible on the primary groups, so restriction is an isomorphism onto the corresponding eigenspace. These are identities on Weil–Chatelet cohomology and preserve local triviality by functoriality, so hold on Sha. The same proof on Selmer groups is possible, but is unnecessary here. Thus the extra summands at odd p are finite; they need not be zero.

For p=2, do NOT use integral character idempotents in Z_2[G]. Pass to T_2 Sha tensor Q_2 and perform the same restriction/corestriction and twisting argument there, where 2^n is invertible. The Tate module is torsion-free; the identities hold on it by compatibility with multiplication by p, then on its rationalization. Every nontrivial companion twist has finite full Sha, so its Tate module is zero. For all primes p we conclude
    t_p(E_D/F_n)=t_p(E_D/Q),   c_p(E_D/F_n)=c_p(E_D/Q).
In particular finiteness of any individual primary Sha is equivalent over Q and over F_n. At p=2 the finite primary groups need not be isomorphic or have the same size.

There is also an exact full-finiteness equivalence. Let d=2^n. The sum of the restriction maps from all quadratic twists over Q, transported to E_D over F_n, has image containing d*Sha(E_D/F_n): for any x, the unnormalized character projections sum_{g} chi_J(g)*g x lie in these images, by the restriction-corestriction identity for the twist. Summing over J gives d*x by character orthogonality. If base full Sha is finite then all the sources are finite, so d*Sha(E_D/F_n) is finite. Its kernel Sha(E_D/F_n)[d] is finite by the finite d-Selmer group; hence the whole group is finite. Conversely restriction from base Sha has kernel killed by d (again finite by Selmer), so finiteness over F_n implies finiteness over Q. This does not require full-finiteness of the base as an input to constructing the fields.

Combining with Section 3, for EVERY prime p the exact defect
    ord_(s=1)L(E_D/F_n,s)-c_p(E_D/F_n)
equals the corresponding defect over Q. In particular a hypothetical rank-two discrepancy with finite p-primary Sha survives throughout this arbitrarily large degree tower, even with p and any fixed finite collection of other primes totally split. This is an actual structural consequence for the rank-defect research program, not a bound forcing that defect to be zero. Low-corank converse theorems do not apply to a rank-two base by this construction: its corank is not lowered. The December 5 notes only treat coranks zero and one.

### 5. Exact relative real leading coefficient, without the base BSD formula

For definiteness use the standard globally minimal short model of the positive squarefree congruent-number family (at odd bad primes the discriminant valuation is six, at 2 it is six for odd D and twelve for even D; in the latter case nonminimality would force good reduction, contradicted by the standard conductor formula). Choose the prescribed splitting list to include all bad primes. Then the minimal differential stays minimal over F: those places split entirely and all others have good reduction. All archimedean places are real, and the full real Neron period Omega_D is the same at each. Use the same height normalization as the previous real quotient calculations: relative height over F is [F:Q] times the absolute rational height. If r is the known algebraic rank, actual equality of groups proved above gives Reg_rel(F)=d^r Reg_Q, d=[F:Q]. No unknown Mordell–Weil index enters.

For each nonempty J, d_J is odd squarefree and 1 mod8, so the discriminant of Q(sqrt(d_J)) is d_J. The twist E_(D d_J) has full real period Omega_D/sqrt(d_J), by the real isomorphism scaling x,y by d_J,d_J^(3/2) and the invariant differential by d_J^(-1/2). Its short model is globally minimal by the same argument (at old bad places the twisting scalar is a local square unit, at new odd primes the discriminant valuation is six). The conductor-discriminant formula for the multiquadratic field gives disc(F)=prod_{J nonempty} d_J. These are standard exact degree and period conventions, with no conjectural leading-term statement.

Define Q_F=L^*(E_D/F,1)*sqrt(disc F)/(Omega_D^d Reg_rel(F)) and Q_Q=L^*(E_D/Q,1)/(Omega_D Reg_Q). Here L^* is the first nonzero Taylor coefficient at the ACTUAL analytic order; we do not assume that it equals the coefficient at the algebraic rank. Use Artin factorization, exact rank neutrality and the period and discriminant identities to obtain
    Q_F/Q_Q = d^(-r) * prod_{J nonempty} [L(E_(D d_J),1)/Omega_(D d_J)].
Each factor in brackets equals the exact rank-zero BSD quotient
    (#Sha(E_(D d_J)/Q) * prod_v c_v(E_(D d_J))) / #E_(D d_J)(Q)_tors^2
by Burungale–Flach Corollary 2. Thus the relative quotient is a positive nonzero rational number explicitly described by rank-zero arithmetic. In particular Q_F is rational if and only if Q_Q is rational. This does not determine the absolute base coefficient. The field-relative convention is stated explicitly so that no comparison is made to an unspecified height scaling. The formula is independent of the still-unproved rank-defect formula.

---

## BSD-004. Strip-positive kernel bound and uniform zero-sum obstruction

**Status:** Candidate application; the harmonic Poisson/Harnack ingredients are classical and the sharp mass bound needs a priority check.

**Original note:** [theory-rank-two-neutral-tower-positive-kernel-barrier.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-neutral-tower-positive-kernel-barrier.md)

### 1. Setup and references

Fix E=E_D with D positive squarefree and positive root number, and take the rank-neutral multiquadratic tower F_n of the preceding note. Put m=2^n, d_J=product_(j in J) d_j, with d_empty=1, and L_J(s)=L(E_(D d_J),s). The supports of the d_j are disjoint, prime to 2D and each other; d_j=1 mod 8. The previous existence result supplies L_J(1)!=0 for nonempty J, and the base order r_an and every primary Selmer corank remain unchanged. The proof below needs only this exact analytic factorization and rank neutrality, not any rank-two comparison. Let N be the conductor of E_D. The standard congruent-number conductor formula gives N_J=N*d_J^2, since the twisting scalar is squarefree, prime to 2D, and locally a square at 2. Thus the product completed L-function in weight-two normalization has degree 2m and conductor
    C_n=prod_J N_J = N^m * prod_(j=1)^n d_j^m,
    log(C_n)/m=log N+sum_(j=1)^n log d_j -> infinity.
The product formula follows by counting the m/2 subsets containing any fixed j. Equivalently C_n=N^m disc(F_n)^2. We use completed functions, whose zeros are counted with multiplicity; each factor is entire and has nontrivial zeros in |Re(s-1)|<=1/2. All assertions below refer to the product of those completed functions, so no ambiguity about a field gamma factor or omitted bad Euler factor occurs.

Sources actually consulted in this turn:
- S. Omar, On small zeros of automorphic L-functions, C. R. Acad. Sci. Paris Ser. I 352 (2014), 551–556, DOI 10.1016/j.crma.2014.06.004, https://www.numdam.org/item/10.1016/j.crma.2014.06.004.pdf, Lemma 1 and Theorem 2.1 (PDF zero-based page 2 visually inspected). The explicit formula is unconditional for its stated tests; the subsequent small-zero conclusions assume GRH and are NOT imported here. We use the ordinary conductor term of the formula.
- H. Iwaniec and E. Kowalski, Analytic Number Theory (AMS, 2004), Theorem 5.8 and the holomorphic specialization Theorem 5.38. The theorem statements were checked in retrieved text at https://www.scribd.com/document/807332382/Colloquium-Publications-53-Henryk-Iwaniec-Emmanuel-Kowalski-Analytic-Number-Theory-American-Mathematical-Society-2004 and the uniform-error description in J. Lagarias, Li Coefficients for Automorphic L-Functions, section 2 (retrieved text). We use the classical uniform zero-count estimate with fixed weight two and degree two, not a result on low-lying zeros on the critical line. No full independent proof audit of these sources.
- The strip-harmonic estimate below is proved directly from the disk Poisson formula. No originality or priority claim.

### 2. Exact mass lower bound for a strip-positive kernel

Let a>0, S_a={z in C: |Re z|<a}, and let H be holomorphic on S_a with H(0)=1 and u(z)=Re H(z)>=0 there. Positivity at 0 and the harmonic minimum principle imply u>0. We prove
    integral_R u(it) dt >= 2a.
The integral is allowed to be infinite. In particular for the centered critical strip of an elliptic L-function, a=1/2, its mass is at least 1.

First, the simpler Harnack bound comes from the conformal map
    w=tan(pi*z/(4a)): S_a -> unit disk.
It maps 0 to 0 and it to i*tanh(pi*t/(4a)). The disk Harnack inequality gives
    u(it) >= (1-|w|)/(1+|w|) = exp(-pi*|t|/(2a)).
Integrating gives 4a/pi (in particular 2/pi at a=1/2). This already forbids concentrating arbitrary strip-positive tests into intervals of arbitrarily small integral mass.

For the sharp estimate use the positive harmonic function v(w)=u(z(w)) on the disk, with v(0)=1. There is a probability measure mu on the unit circle with
    v(w)=integral P(w,theta) dmu(theta),
    P(w,theta)=(1-|w|^2)/|exp(i theta)-w|^2.
For completeness, apply the disk Poisson formula to v on circles of radius R<1; the boundary measures v(R exp(i theta)) dtheta/(2pi) have mass 1 by the mean-value property. A weakly convergent subsequence as R->1 gives mu; for fixed w the Poisson kernels with w/R converge uniformly to the displayed kernel. This proves the required representation.

On the central axis put r=tanh(pi*t/(4a)), so dt=(4a/pi) dr/(1-r^2). Tonelli applies to the nonnegative Poisson kernel. For a fixed theta its axis integral is
    (4a/pi) integral_(-1)^1 dr/(1-2r*sin(theta)+r^2).
Pair r and -r in the integral. The mean of their integrands is
    (1+r^2)/((1+r^2)^2-4r^2*sin(theta)^2) >= 1/(1+r^2).
Thus the integral is at least (4a/pi)*(pi/2)=2a, independently of theta, including theta for which it diverges. Integrating with the probability measure proves the claim.

The bound is attained in this class by
    H_a(z)=sec(pi*z/(2a)).
It is holomorphic on the open strip, has H_a(0)=1, and Re H_a(z)>0 there: cos(pi*z/(2a)) has positive real part for |Re z|<a, and the reciprocal preserves this property. On the imaginary axis it is sech(pi*t/(2a)), whose integral is 2a (also follows from the preceding formula with boundary measure supported at theta=0 and pi). This establishes sharpness, not merely a bound on a particular rational kernel. At a=1/2 the extremizer has poles on the boundary and need not be an admissible explicit-formula test. For a>1/2 it is analytic past the closed critical strip and decays exponentially on vertical lines inside it. In particular a->1/2 from above makes its mass tend to 1. We do not assume every holomorphic positive kernel automatically meets all technical explicit-formula hypotheses.

For tests satisfying the usual Weil explicit-formula hypotheses and Fourier/Laplace convention
    H(z)=integral_R f(x) exp(z*x) dx,
Fourier inversion yields Re f(0)=(1/(2pi)) integral_R Re H(it) dt. The conductor contribution to the real zero sum is Re f(0)*log(C_n); hence for any admissible strip-positive H with H(0)=1 it is at least
    (a/pi)*log(C_n).
This applies even when H is selected separately for every level n. The result is a bound on the conductor term, NOT by itself a lower bound on the full explicit formula: the prime and gamma terms can have signs and can cancel the conductor term. A claim that the full formula diverges must use additional input, as in the next section.

### 3. Uniform zero-sum obstruction for fixed wider-strip positivity

Fix a>1/2 once and for all, and allow H_n to be an arbitrary level-dependent holomorphic function on S_a satisfying H_n(0)=1, Re H_n>=0 there. Assume its sum over zeros is finite if it is to be used as an upper bound (if the nonnegative sum diverges, it is no useful upper bound). Let
    B_n(H_n)=sum_{J} sum_{rho zero of completed L_J} Re H_n(rho-1),
counted with multiplicities. This is nonnegative, and contains the central order r_an with weight 1. The preceding rank-neutral factorization makes the other central contributions zero. We prove that the *actual upper-bound expression*, rather than just its conductor term, grows without bound uniformly over all such H_n:
    B_n(H_n) >= c_a log(C_n)   for all sufficiently large n,
with c_a>0 independent of n and H_n. In particular B_n(H_n)/m tends to infinity uniformly.

Use the uniform Riemann–von Mangoldt estimate for primitive weight-two cusp forms (Iwaniec–Kowalski 5.8, 5.38 in unitary normalization), with the shift s->s-1/2 back to the elliptic normalization. For T>=2 it gives
    Z_J(T) = (T/pi) log(N_J*(T/(2*pi*e))^2) + O(log(N_J*(T+3)^2)),
where Z_J(T) counts nontrivial zeros with |Im rho|<T, and the implied constant can be chosen uniformly for these fixed-weight degree-two forms. We only need the coefficient T/pi of log N_J and the O(log N_J) uniform error at a fixed T. Including or excluding the boundary heights changes the error by O(log(N_J*(T+3)^2)); choose the strict inequality as in the cited theorem. Summing this formula over the m factors gives, for fixed T,
    sum_J Z_J(T) >= (T/pi-C)*log(C_n)-C_T*m
for some absolute C and a constant C_T depending only on T. Choose a sufficiently large FIXED T so T/pi-C>0. Since log(C_n)/m->infinity, for all sufficiently large n the right-hand side is at least c_T*log(C_n) with c_T>0. No GRH or zero-density result on the critical line is used; all counted zeros are inside the closed critical strip.

The compact rectangle |Re z|<=1/2, |Im z|<=T lies strictly inside S_a because a>1/2. The conformal map w=tan(pi*z/(4a)) has max modulus r_(a,T)<1 on it. By Harnack, for EVERY kernel H_n and EVERY z in that rectangle,
    Re H_n(z) >= (1-r_(a,T))/(1+r_(a,T)) = h_(a,T)>0.
Every zero counted above therefore has weight at least h_(a,T). All other zero contributions are nonnegative. This proves B_n(H_n)>=h_(a,T)*c_T log(C_n), as claimed. Constants may become very small as a approaches 1/2 or T grows, but they are fixed and strictly positive in this theorem.

The distinction between the conclusions in Sections 2 and 3 is deliberate. Section 2 applies to the open critical strip itself and to shrinking positivity margins. Section 3 requires a fixed a>1/2: without it, zeros approaching the strip edges need not have a uniform Harnack lower bound. We have NOT proved an analogous full zero-sum obstruction for arbitrary sequences of shrinking margins, tests positive only at actual zeros, non-harmonic test weights, or GRH-based narrow kernels. Nor do we claim that the fixed-wide-strip obstruction by itself disproves every explicit-formula approach to BSD. It rigorously excludes the suggested strategy within this class, even when the kernel is optimized anew on each field.

### 4. Positive combinations of intermediate-field bounds cannot improve the base bound

This is a separate elementary obstruction that does not require the growth estimate. For a finite level F_n with G=Gal(F_n/Q) and any subgroup H<=G, write F_n^H for its fixed field. Artin factorization of the completed functions gives
    Z(H,K)=sum_{chi in Ghat, chi|_H=1} Z_chi(K),
where K is any *single common* strip-positive kernel for which the sums converge, and Z_chi(K) is the corresponding real weighted zero sum for the completed twisted L-function. The conductor and gamma factors match under completed Artin factorization (or define the left by the completed product). In this neutral tower the central orders of every nontrivial twist are zero.

Allow any finite real linear combination of intermediate-field expressions with coefficients a_H. Collecting characters gives
    sum_H a_H Z(H,K)=sum_chi b_chi Z_chi(K),
    b_chi=sum_{H: chi|_H=1} a_H.
If b_triv=1 and every b_chi>=0, then the combined expression is at least Z_triv(K), the same kernel bound for the original curve. This remains true even if some a_H are negative; it is positivity on the character factors that matters. Thus no such positive combination can improve the direct bound for that common kernel. Taking an infimum over a class of common kernels also cannot give a better optimal bound than the infimum of the base expressions over the same class. If each field is assigned a different kernel, this particular comparison no longer follows, and we do not claim it.

One can exactly eliminate every companion contribution by taking b_triv=1, all other b_chi=0 (for example just take the base field; or subtract all companion completed factors from the full product). But that gives the original L-function and its original zeros, not a new order-sensitive estimate. Negative residual weights can reduce the expression but then nonnegativity of the uncounted zero contributions no longer follows by the same reasoning. New information about actual companion zeros or signed prime cancellation is necessary. Formal central-order neutrality is not that information.

---

## BSD-005. Signed twist cancellation and nonnormality at the center

**Status:** Candidate combination; conditional GRH/conductor-growth observations remain conditional.

**Original note:** [theory-rank-two-signed-twist-central-obstruction.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-signed-twist-central-obstruction.md)

### 1. Inputs and sources

Fix E=E_D:y^2=x^3-D^2*x with D positive squarefree and positive root number. The previous note at 1b92eaa4 constructs, for any finite list of primes required to split, independent positive squarefree d1,d2, both 1 mod8, with pairwise disjoint supports prime to 2D and the prescribed primes, such that E_(D*d1), E_(D*d2), E_(D*d1*d2) have nonzero central values. This uses the even-parity Goldfeld theorem of Burungale–Tian, A rank zero p-converse to a theorem of Gross–Zagier, Kolyvagin and Rubin, Annals of Mathematics 203 (2026), 1–13. Actual publisher abstract checked in this turn:
https://annals.math.princeton.edu/2026/203-1/p01
DOI 10.4007/annals.2026.203.1.1. We take the elementary simultaneous-choice deduction in 1b92eaa4 as input, rather than claiming effective control of the discriminants. In particular we may require every prime <=X and every prime dividing 2D to split. We use no hypothesis about the analytic rank of E itself. If its known algebraic rank is two, the rank-zero converse in the opposite direction (classical analytic rank-zero theorem) and the positive sign give analytic order a>=2 even. No rank-two converse is assumed.

For the explicit formula use S. Omar, On small zeros of automorphic L-functions, C. R. Acad. Sci. Paris Ser. I 352 (2014), 551–556, DOI 10.1016/j.crma.2014.06.004, https://www.numdam.org/item/10.1016/j.crma.2014.06.004.pdf . Actual PDF zero-based page 2 inspected: Theorem 2.1 gives the unconditional explicit formula, in unitary normalization. Its later applications assuming GRH are not used in our unconditional result. The ordinary zero-count estimate with fixed GL2 degree and weight is the classical Riemann–von Mangoldt estimate used in the previous stage. For the normal-family argument below only the classical identity theorem and meromorphic normal convergence (spherical metric) are used. No novelty or priority claim.

### 2. Signed log derivative and exact local filter

Let chi1,chi2 be the quadratic Dirichlet characters of discriminants d1,d2, extended by zero at ramified primes, and let L_J be the four elliptic L-functions for J subset {1,2}, with L_empty=L(E,s). Define
    R_X(s)=L_empty(s)*L_{12}(s)/(L_1(s)*L_2(s)),
    D_X(s)=R_X'(s)/R_X(s).
The subscript X records the chosen splitting cutoff, not a differentiation variable. All four curves have the same weight-two gamma factor and positive root number. The conductors are N_J=N*product_{j in J} d_j^2, because the discriminants have disjoint support prime to the old conductor and are local squares at the old bad primes. Thus N_empty*N_12=N_1*N_2. The ratio of completed functions equals the ratio of uncompleted functions as a meromorphic identity: the powers of 2pi, Gamma(s), and the conductors cancel. The functional equations therefore give R_X(s)=R_X(2-s) and D_X(s)=-D_X(2-s). The central orders of the three companion factors are zero. Hence ord_{s=1} R_X=a and Res_{s=1} D_X=a, exactly. This statement remains true if a is larger than two.

For any good rational prime ell write A_ell,B_ell for the two Frobenius roots, |A_ell|=|B_ell|=sqrt(ell), and c_{ell,k}=A_ell^k+B_ell^k. At a new ramified prime of a twist, the curve has additive reduction (quadratic twist of a good curve at an odd prime of the j=1728 family), so its Euler factor is 1, corresponding to chi_J(ell)=0. At an old bad prime all twists are locally isomorphic to the base by the splitting condition, so those local terms cancel. Thus the logarithmic derivative Dirichlet series, absolutely convergent for Re(s)>3/2, gives the exact identity
    -D_X(s)=sum_{ell good} sum_{k>=1}
       c_{ell,k} log(ell) ell^(-ks)
       * (1-chi1(ell)^k)*(1-chi2(ell)^k).
The factorization of the signed coefficient is elementary expansion of the four signs. At every ell at most one character is zero (disjoint ramification). Hence for even k at least one factor is zero, including at a newly ramified prime. For odd k at unramified ell the factor is 4 if chi1(ell)=chi2(ell)=-1 and zero otherwise. At a prime ramified in one character it is 2 if the other character is -1, zero otherwise. At every ell<=X the factor is zero, since all chosen primes split and old bad terms cancel. Consequently the entire signed Dirichlet series is supported on odd powers of primes above X. This is stronger than cancellation of first Euler coefficients and uses exact signs, not an independence heuristic. It is not a theorem about the sign of c_{ell,k}.

The same argument for n>=2 independent twists and Walsh weights (-1)^|J intersect S|, for any S subset {1,...,n} of size at least 2, cancels the conductors and gamma factors and every even prime power. Indeed the signed sums of 1 and of each indicator j in J are zero, and the local filter is product_{j in S}(1-chi_j^k)*product_{j notin S}(1+chi_j^k). At most one chi_j is zero at a prime, so some factor with j in S vanishes for even k. The central residue is again a when all nontrivial companions have nonzero center. We use only the four-factor case below, with no growth in the number of functions.

### 3. Exact signed explicit formula with no short-prime contribution

Let f be a real even C-infinity function of compact support on R, with integral 1, and define the entire test
    H(z)=integral_R f(x) exp(z*x) dx.
In particular H(0)=1. Its decay along vertical lines in any fixed strip follows by repeated integration by parts. The zero sum in the explicit formula converges absolutely for these tests by the classical zero count. In the weight-two normalization the conductor term is f(0)*log N_J, and the gamma integral is independent of J. Taking the same signed combination of the four explicit formulas, both vanish. The prime part is
    Z_X(H):=sum_J (-1)^|J| sum_{rho in Z_J} H(rho-1)
     = -2 sum_{ell good} sum_{k>=1}
        f(k log ell) * c_{ell,k} log(ell)/ell^k
         * (1-chi1(ell)^k)*(1-chi2(ell)^k).
Here Z_J denotes the zeros of the completed L_J, with multiplicity. This is the weight-two form of Omar Theorem 2.1 (shift unitary s by 1/2, so the coefficient at the prime power has the additional factor ell^(-k/2)); for the four self-dual curves and even f the two prime terms coincide. There is no pole term since the completed cusp-form functions are entire. If supp(f) subset [-log X,log X], the prime sum is identically zero by Section 2 (all ell<=X vanish and for ell>X, k log ell>log X). Thus Z_X(H)=0. Isolating the central zeros yields
    sum_J (-1)^|J| sum_{rho != 1 in Z_J} H(rho-1) = -a.
This is an exact signed cancellation of ALL remaining zeros, not an estimate of a. It holds without GRH, and holds for every such test, not just a single optimally chosen one. The total central order is retained in the noncentral signed sum. No inequality giving a<=2 follows without independent arithmetic information on that signed sum.

For comparison only, under GRH for these four functions, choose f by scaling a smooth compactly supported autocorrelation. Specifically take a real nonnegative smooth bump b with integral 1 and support in [-1/2,1/2], put f0=b*b_reflected and f_A(x)=f0(x/A)/A with A=log X. Then H_A(it)=|integral b(x)exp(iAtx)dx|^2>=0, H_A(0)=1, and f_A is supported in [-A,A]. In that conditional setting the exact signed identity forces the negative companion zero contributions (L_1,L_2) to have total H_A-weight at least a, since the noncentral contributions of L_empty and L_12 are nonnegative. It does NOT force the negative companions to have central zeros: their central values are nonzero by construction. Rapid decay alone cannot make that weight negligible uniformly over the varying fields with uncontrolled conductors. For example for any fixed epsilon>0 and any positive integer M>1, if neither negative companion has a zero with |Im rho|<epsilon, rapid decay and the classical upper zero count bound their combined weight by
    O_{b,epsilon,M}( (log(N_1 N_2)+1)/A^M )
for A>=1: split the ordinates into unit intervals (and the first compact interval outside epsilon) and sum the bounds (1+A|t|)^(-M), using O((T+1)*log(N_J*(T+3)^2)) for cumulative counts or summation by parts. Thus, conditional on GRH and a polynomial upper bound in A for log(N_1 N_2), some negative companion must have noncentral zeros arbitrarily close to the center as X grows when a>0. We do not have that uniform conductor bound from the qualitative density theorem, and make no unconditional claim on near-center zero locations. This illustrates the difference between signed cancellation and an estimate that would actually identify the central order.

### 4. Exterior convergence and a rigorous obstruction to uniform continuation

The local filter is bounded by 4 and |c_{ell,k}|<=2 ell^(k/2). On Re(s)>=3/2+epsilon, for any fixed epsilon>0, the log derivative therefore has the uniform bound
    |D_X(s)| <= C_epsilon sum_{ell>X} log(ell) ell^(-1-epsilon)
             <= C'_epsilon X^(-epsilon) log(2X).
The first inequality sums the geometric series in k, with denominator uniformly bounded away from zero. The second can simply sum over all integers and compare to an elementary integral; no prime-number theorem is needed. The Euler logarithms, chosen by the absolutely convergent expansions, give the analogous
    |log R_X(s)| <= C''_epsilon X^(-epsilon).
Thus R_X tends uniformly to 1 and D_X tends uniformly to 0 on every such closed half-plane as X tends to infinity. By the exact functional equation the same convergence holds on Re(s)<=1/2-epsilon, with the appropriate sign for D_X. This is genuine signed cancellation with an arbitrarily distant prime cutoff and no conductor term. It uses neither a rank comparison nor a zero-density assumption.

Nevertheless suppose a>0, as for the known rank-two curves. Then R_X(1)=0 for every choice and its logarithmic derivative has fixed residue a. We show that the meromorphic functions R_X cannot form a normal family (in the spherical metric) on any connected open domain containing 1 and an open subset of Re(s)>3/2. Indeed take X along any sequence tending to infinity. If the family were normal on such a domain, some subsequence would converge locally uniformly in the spherical metric to a meromorphic function or the identically infinite limit. The limit must be 1 on the open right-half-plane subset, so it is identically 1 by the identity theorem (and cannot be infinity). But its value at 1 must be 0 by spherical convergence there, a contradiction. This proves an unconditional failure of normality, not merely a lack of a known estimate. In particular a locally uniformly bounded holomorphic family on such a domain is impossible. The argument does not assert there is a pole in any specified disk, or that zeros of individual companions accumulate at the center unconditionally; nonnormality could manifest in other ways.

The central limit problem is therefore precise. Even exact agreement of all local coefficients to an arbitrarily large cutoff, exact conductor cancellation and uniform estimates in the exterior half-planes do not justify continuation of the limit to the center. Such a theorem for the raw ratios would contradict the already established positive central order. A successful analytic method would have to resolve the nonuniform central behavior with information sensitive to the arithmetic subgroup (or an independent reciprocity identity), rather than erase it by uniform convergence. The signed explicit formula itself only transfers the unknown order to a signed noncentral zero sum; it does not determine it.

---

## BSD-006. Quantitative surviving-pole inequality

**Status:** Candidate application of Hadamard, Blaschke factors and harmonic measure; do not infer a rank bound.

**Original note:** [theory-rank-two-signed-pole-quantitative-obstruction.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-signed-pole-quantitative-obstruction.md)

### 1. Inputs and literature scope

Use the four twists of the preceding note, all of positive root sign and with nonzero central values for the three nontrivial companions. For each cutoff X>=2, the companion existence lemma from 1b92eaa4 permits choosing disjoint positive squarefree discriminants d1,d2 with all primes up to X and all old bad primes split. This construction is qualitative: no uniform upper bound for d1,d2 as X grows has been proved. Put L_J=L(E_(D d_J),s), J subset {1,2}, and
    R_X(s)=L_empty(s)L_12(s)/(L_1(s)L_2(s)),
    D_X(s)=R_X'(s)/R_X(s).
Let r=ord_(s=1)L_empty(s)>0, and let C_X=product_J N_J be the product of the four positive integer conductors. The four-factor sign is (-1)^|J|. We use completed weight-two functions Lambda_J with center 1; the completed ratio is exactly the uncompleted ratio by conductor and gamma cancellation. Thus D_X is the signed sum of the four completed logarithmic derivatives. Its residue at 1 is r. The previous note proves R_X(s)=R_X(2-s) and, for every fixed epsilon>0,
    |D_X(s)| <= C_epsilon X^(-epsilon) log(2X)
on Re(s)>=3/2+epsilon and Re(s)<=1/2-epsilon, uniformly in Im(s) and the companion choices. The estimate follows directly by bounding the absolute Euler series beyond the cutoff, and then using the functional equation on the left. No GRH or rank-two converse is assumed.

Current literature check: Francesc Castella, Generalised Kato classes on CM elliptic curves of rank 2, arXiv:2204.09608, https://arxiv.org/abs/2204.09608 (retrieved abstract); the result concerns a generalized Kato class and Selmer dimension, not an implication from Selmer corank two to complex order two. M. Calonge Fabregat, arXiv:2611.09192 (retrieved abstract at https://borowiecki.dev/abs/2611.09192), describes its complex/p-adic quotient comparison as conjectural. We do not import a rank-two real reciprocity theorem. For standard completed L-function logarithmic derivatives see Iwaniec–Kowalski, Analytic Number Theory, Proposition 5.7 (retrieved text; supplementary discussion https://mathoverflow.net/questions/495368/bounds-for-logarithmic-derivatives-of-automorphic-l-functions). The estimate we actually need is proved below by the paired Hadamard product. For the two-constants principle see Encyclopedia of Mathematics, Harmonic measure, principle of, https://encyclopediaofmath.org/wiki/Harmonic_measure%2C_principle_of (retrieved text); we also give the direct subharmonic proof in the rectangle. No PDF was analyzed in this turn, and no claim of a full literature or priority audit is made.

### 2. A uniform weighted bound on the individual zeros

In this section write z=s-1. Let alpha be the shifted noncentral zeros of any one of the four completed functions, counted with multiplicity. They satisfy |Re alpha|<=1/2 and occur in pairs alpha,-alpha, since the functions are entire of order one with positive-sign functional equation. Their paired Hadamard expansion is
    Lambda_J'(1+z)/Lambda_J(1+z)
       = r_J/z + sum_{pairs} 2z/(z^2-alpha^2).
Indeed the paired canonical factors are 1-z^2/alpha^2, whose product is locally normally convergent since sum |alpha|^-2<infinity; the possible remaining exponential factor is constant by evenness after removing the central zero. Logarithmic differentiation is locally normally convergent away from zeros. This is the same paired expansion used in bc661b33 and 5f2356b9.

At z=1 each pair contributes real part
    (1-u)/((1-u)^2+v^2) + (1+u)/((1+u)^2+v^2),
where alpha=u+iv. This is >= 4/(9*(1+v^2)), since |u|<=1/2. The central term is nonnegative. At s=2 the completed derivative is
    (1/2)log N_J -log(2pi)+Gamma'(2)/Gamma(2)+L_J'(2)/L_J(2).
The last term is bounded absolutely by a universal constant, using the absolutely convergent Euler series and the Hasse bound at good primes, with the bad local factors bounded by the same estimate (in this family the bad factors are 1). Thus
    sum_{alpha !=0} multiplicity(alpha)/(1+(Im alpha)^2)
        <= C*(1+log N_J)
with an absolute constant for the weight-two family. This also follows from the usual zero-count estimate, but the paired-product proof avoids choosing an ordinate with a uniform error term.

Let mu_X(rho) be the signed multiplicity of a point rho, namely the sum of (-1)^|J| times its multiplicity as a zero of Lambda_J. A noncentral rho is a pole of D_X iff mu_X(rho)!=0; all such poles are simple, with residue mu_X(rho), even if the underlying zeros have high multiplicity. The absolute signed multiplicities are bounded by the sum of the four unsigned multiplicities. Put ell_X=1+log C_X. Hence
    sum_{rho !=1} |mu_X(rho)|/(1+(Im rho)^2) <= C'*ell_X.
Here the sum is over DISTINCT positions; multiplicities are included in mu_X. The factor 4 in summing the constants is absorbed in C'. No assumption about coincidences of zeros of the four distinct curves is made.

### 3. Remove precisely the surviving poles in a rectangle

Fix A>1/2 and H>0, independently of X. Let epsilon=A-1/2, z=s-1, and consider the open rectangle
    Q={z: |Re z|<A, |Im z|<H}.
The conformal map of the vertical strip |Re z|<A to the unit disk is
    w(z)=tan(pi*z/(4A)), w(0)=0.
For verification, |tan(x+iy)|^2=(cosh(2y)-cos(2x))/(cosh(2y)+cos(2x)), which is <1 exactly for |x|<pi/4 in this strip. It extends holomorphically past the compact closed rectangle, has no poles there, and |w|=1 on the two vertical sides.

Let P_X be the finite set of DISTINCT shifted noncentral poles alpha=rho-1 of D_X for which |Im alpha|<=H+1. They lie in the closed critical strip and hence strictly inside the vertical strip of width 2A. We include the buffer of one unit of height so poles just outside the rectangle cause no boundary problem. For alpha in P_X put
    b_alpha(z)=(w(z)-w(alpha))/(1-conj(w(alpha))*w(z)).
The denominator does not vanish on the closed rectangle: |w(alpha)| is uniformly bounded strictly below one on the compact set |Re alpha|<=1/2, |Im alpha|<=H+1. Each b_alpha has absolute value <=1 on the closed rectangle and a simple zero at alpha (w is univalent and has nonzero derivative). Define
    B_X(z)=prod_{alpha in P_X} b_alpha(z),
    F_X(z)=z*D_X(1+z)*B_X(z).
The product includes one factor per distinct surviving pole, NOT one per occurrence of an auxiliary zero, nor one per absolute residue. The central pole is canceled by z. Thus F_X extends holomorphically across every pole in the closed rectangle. It is continuous there and holomorphic on an open neighborhood of it: the extra-height buffer, A>1/2, and the finite factors ensure this for each X. At the center,
    |F_X(0)|=r prod_{alpha in P_X}|w(alpha)|>0.
The product is 1 if P_X is empty, and every included alpha is nonzero.

We claim a uniform bound
    sup_(z in closed Q) |F_X(z)| <= C_(A,H)*ell_X.
Here constants are independent of X and the actual companions. Proof: apply the signed paired expansion of Section 2, with a symmetric height cutoff T0>2*(A+H+2). The pairs with |Im alpha|<=T0 may be written as simple fractions mu_X(1+alpha)/(z-alpha), one per zero position. For alpha in P_X, the factor b_alpha removes the pole and
    |b_alpha(z)/(z-alpha)| <= C_(A,H)
on the closed rectangle (with the removable value at z=alpha). This follows from the bound on w' on the compact rectangle enlarged to H+1, the straight-line integral for w(z)-w(alpha), and the uniform denominator lower bound just proved. The remaining factors have modulus <=1. For the other finite-cutoff poles, |Im alpha|>H+1 gives |z-alpha|>=1. Their sum is bounded by the weighted estimate in Section 2, times the fixed constant 1+T0^2. The central term is r*B_X(z), bounded by r<=C ell_X. The tail of paired fractions is absolutely bounded by a fixed constant times the sum of |mu_X(1+alpha)|/(1+(Im alpha)^2): indeed |alpha|>2|z|, and |2z/(z^2-alpha^2)|<=C_(A,H)/|alpha|^2. Multiplying by the bounded z and by B_X gives the claimed bound. All estimates extend at the removable poles by continuity. In particular this bound does not require the auxiliary functions to be zero-free in the rectangle.

On the two vertical sides we have the substantially stronger estimate
    |F_X(z)|<=C_(A,H) X^(-epsilon) log(2X)
from the exterior Euler bound and |B_X|<=1. There is no comparable smallness assumption on the horizontal sides.

### 4. A quantitative inequality for the signed pole mass

Let theta=theta(A,H) be the harmonic measure of the union of the two vertical sides of Q, at its center. Thus 0<theta<1, with boundary values 1 on the vertical sides, 0 on the horizontal ones (corners irrelevant). Let
    P_X(A,H)=sum_{alpha in P_X} log(1/|w(alpha)|).
This is a nonnegative finite real number, with zero for the empty set; it records distances of surviving poles to the center in the strip metric. By the two-constants theorem for F_X,
    log |F_X(0)| <= theta log(delta_X)+(1-theta)log(M_X),
where delta_X=C_(A,H) X^(-epsilon) log(2X) and M_X=C_(A,H) ell_X, increasing the fixed constant if needed. This inequality follows immediately by comparing the subharmonic function log|F_X| with the harmonic function having the two constant logarithmic boundary bounds. At a zero of F_X the logarithm is -infinity, which does not obstruct the upper comparison; alternatively regularize by log(|F_X|+eta) and let eta decrease to zero. Corner values are harmless by the maximum principle with bounded boundary data.

Substitute the value at zero and rearrange to get the unconditional quantitative inequality
    P_X(A,H) >= log r
       + theta*epsilon*log X
       - theta*log log(2X)
       - (1-theta)*log(ell_X)
       - C_(A,H).
This is the principal result of this note. All terms are actual well-defined quantities for the constructed four L-functions; the constant is independent of the companions and of X, but is not made numerically explicit. No prime-distribution assumption beyond the prior qualitative companion existence is used. It is not a bound on r in terms of the Mordell-Weil group.

One can choose theta close to one by increasing the fixed height H. An explicit sufficient estimate is
    1-theta <= sqrt(2)/cosh(pi*H/(4A)).
Indeed the harmonic measure of the horizontal sides is dominated by the nonnegative harmonic function
    sqrt(2)*cos(pi*Re z/(4A))*cosh(pi*Im z/(4A))/cosh(pi*H/(4A)).
On the horizontal sides its value is at least one, since the cosine is at least 1/sqrt(2), and on the vertical sides it is nonnegative. Evaluate the comparison at zero. This argument does not require computing harmonic measure numerically.

### 5. Consequences and the exact missing input

Suppose, as an ADDITIONAL hypothesis on the selected companions, that ell_X<=X^b for a fixed b>0 along a sequence of cutoffs tending to infinity. This is a polynomial bound on LOG conductor, not on conductor. Fix A>1/2 and then H sufficiently large that theta*epsilon-(1-theta)*b>0. The explicit estimate for theta shows this is possible. There is then a constant c>0, depending on A,H,b, such that for all sufficiently large X on that sequence,
    P_X(A,H) >= c log X.
The quantitative consequence is a dichotomy:
* If every surviving pole in the height buffer has |alpha|>=delta for a fixed delta>0, then each term in P_X(A,H) is bounded by a fixed constant depending on A,H,delta. This is compactness away from the zero of w at the center. Hence the number of DISTINCT surviving poles must be >= c' log X.
* If the number of these poles is at most a fixed integer M>=1, then some pole satisfies |w(alpha)| <= X^(-c/M), by the product bound. For sufficiently large X this is at most 1/2, and the inverse map z=(4A/pi)arctan w gives |alpha|<=C_A X^(-c/M) (for example bound its derivative on |w|<=1/2). Thus bounded signed pole complexity forces a power-scale approach to the center.
These implications use no GRH, unlike a statement about ordinates on the critical line. They concern surviving signed poles, so exact coincident-zero cancellation has already been taken into account. Without the additional conductor-growth bound the main inequality still holds, but its right-hand side can be negative and it need not force either alternative. The preceding companion existence theorem gives no such effective conductor control. Nor is there a theorem here giving a bounded number of surviving poles in the rectangle; even the total unsigned zero count normally grows with conductor. In particular the dichotomy cannot be used to conclude that r=2 or to rule out r>=4.

An equivalent way to state the obstruction, without assuming any growth bound, is that if the weighted signed pole mass remains bounded as X grows, then ell_X must grow at least as a positive power of X (up to logarithmic factors), with exponent theta*epsilon/(1-theta). This follows simply by rearranging Section 4. The exponent can be made arbitrarily large by taking a larger FIXED H, but the pole mass being bounded for that larger H is a separate premise. We do not infer simultaneous conductor or zero bounds that have not been proved.

In the CM family the odd-power prime filter also vanishes at all inert good rational primes: their Frobenius trace is zero and their two roots are negatives of one another, so their odd power sums are zero. This elementary strengthening of the support statement in 9858080a gives no extra sign control at split primes. The sign of a split-prime Frobenius trace and its Kummer translation data remain different kinds of information, as the earlier Kummer analysis showed.

---

## BSD-007. Infinitesimal lifting filtration at an arbitrary prime

**Status:** Candidate arithmetic application of existing CM main conjecture; elementary divisor identities are standard. No complex converse.

**Original note:** [theory-rank-two-kato-lifting-exponent.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-kato-lifting-exponent.md)

### 1. Source scope

Ashay A. Burungale and Ye Tian, A rank zero p-converse to a theorem of Gross–Zagier, Kolyvagin and Rubin, Annals of Mathematics 203 (2026), 1–13, DOI 10.4007/annals.2026.203.1.1, https://annals.math.princeton.edu/2026/203-1/p01 . The publisher abstract was checked. The actual preprint HTML at https://arxiv.org/html/2506.03465v1 was inspected at Theorems 2.3, 2.4, 2.6 and 3.1 and the proof of 3.1. Theorem 2.6 establishes the equality of characteristic ideals of rational Iwasawa H^2 and the quotient of rational Iwasawa H^1 by the Beilinson–Kato submodule for CM newforms, for any prime p. Theorem 3.1 concerns vanishing of the Bloch–Kato group, not rank two. Its proof uses disappearance of H^2 at the central specialization. No integral main conjecture at p=2 or at nonsplit primes is imported.

The actual abstract of F. Castella, Generalised Kato classes on CM elliptic curves of rank 2, https://arxiv.org/abs/2204.09608, was also checked: it relates generalized Kato classes to Selmer dimension and nonzero localization under its stated ordinary hypotheses. It is not a complex rank-two converse. The abstract of Calonge Fabregat, https://arxiv.org/abs/2611.09192, still describes the real/p-adic quotient comparison as conjectural. We do not apply that preprint's auxiliary-field theorem here. No PDF was analyzed, and no full independent proof audit or priority claim is made.

### 2. Rational local/global cohomology

Let E/Q be a rational CM elliptic curve with rank E(Q)>0, p ANY prime, and V=V_p E in the self-dual Tate-module convention. Put S_p=Sel(Q,V), the rational compact classical Selmer group (the usual Bloch–Kato group for an elliptic curve); write c=dim_Qp S_p. Its dimension equals the corank of the discrete primary Selmer group. No assumption on the complex rank or full Sha is made.

Let S be a finite set containing p, all bad primes and the real place. Write C_0=R Gamma(G_(Q,S),V) and W=H^1(C_0). The rational local cohomology H^i(Q_l,V) vanishes for l!=p and i=0,1,2. Indeed the local torsion subgroup of the elliptic point group is finite, so H^0(Q_l,V)=0. The Weil pairing identifies V with V^*(1), giving H^2=0 by Tate local duality. The local Euler characteristic away from p is zero, giving H^1=0. At the real place higher rational cohomology vanishes by averaging, including when p=2 since 2 is invertible in Q_2.

At p the same torsion and duality facts give H^0=H^2=0, and the local Euler characteristic gives dim H^1(Q_p,V)=2. The rational Kummer image U=E(Q_p) completed at p and tensored with Q_p has dimension 1, by the local formal logarithm on a sufficiently small open subgroup. It is its own annihilator for the local Tate pairing (the standard self-duality of the local Kummer condition for an elliptic curve).

The localization image of W is isotropic for that pairing, by global reciprocity for the cup product and Weil pairing: all the other local terms vanish, including the archimedean one. As E(Q) has a nontorsion rational point, the localization image contains a nonzero vector in U. To justify nonvanishing, the map to the local group tensored with Q_p is injective on each nontorsion cyclic subgroup: the local point group has an open formal subgroup with injective logarithm and finite quotient, and its rationalized logarithm has torsion kernel. Thus a nontorsion rational point cannot map to zero. Since U is its own annihilator, the full image of W is exactly U. The finite local conditions away from p impose no rational restriction and the condition at p is now automatic. Consequently
    W = S_p,
    image(loc_p:W -> H^1(Q_p,V))=U,
    dim ker(loc_p)=c-1.
This argument uses no good-reduction assumption at p. The rational Poitou–Tate sequence also identifies H^2(C_0) with the Q_p-linear dual of ker(loc_p), since V is self-dual, the local H^2 groups vanish, and the dual of localization has cokernel the dual of its kernel. Thus dim H^2(C_0)=c-1. Equivalently the global Euler characteristic is -1. We use only the standard global reciprocity, local/global Tate duality and Kummer exact sequences, not a new local Selmer theorem.

### 3. Central DVR and the exact Kato order

Let Gamma be the Z_p part of the cyclotomic Galois group and select the component at the arithmetic specialization for V, after the appropriate Tate twist. In the notation of Burungale–Tian this is the specialization in the proof of Theorem 3.1, for weight k=2, with character sigma_u -> u^(-1) in the untwisted modular-form representation convention. After twisting and taking that component, write Lambda_Q=Z_p[[Gamma]][1/p], t=gamma-1, and R=(Lambda_Q)_(t). This is a DVR with residue field Q_p. At p=2 take the appropriate component of the order-two finite character group AFTER inverting p; no integral projection by 1/2 is asserted.

Let C be the localized rational Iwasawa cohomology complex in that component, and C_n=C derived-tensor_R R/(t^n), n>=1. We use the usual derived specialization of Iwasawa cohomology (Shapiro with the cyclotomic coefficient module, then its quotient by t^n). In particular C_1 computes C_0 in Section 2; to avoid ambiguity, the subscript 0 there names the BASE cohomology, while n>=1 denotes the thickening parameter here. The exact sequences used below can equally be obtained from the multiplication-by-t^n short exact sequences of cyclotomic coefficient modules. The localization and rationalization are exact. Kato's formulation uses etale cohomology with the Galois sheaf at primes away from p; replacing it locally at (t) by the cohomology with the finite bad primes removed does not change this argument. The local rational correction at a bad prime l!=p is acyclic at the specialization, by the local vanishing in Section 2 (or the localization triangle for the unramified condition). It remains acyclic in all t^n thickenings by the successive quotient filtration with graded pieces V. The derived comparison at (t) follows from this specialization and Nakayama for the finitely generated localized cohomology modules. Thus no extra rational bad-prime summands are silently counted. These are standard rational cohomological specialization facts, not an integral control assertion. The exact specialization used at n=1 is also the one used in the proof of Burungale–Tian Theorem 3.1.

By their Theorem 2.3, M=H^1(C) is free of rank one and A=H^2(C) is a finitely generated torsion R-module. By their Theorem 2.6, the localized submodule Z generated by the Beilinson–Kato elements satisfies
    length_R(M/Z)=length_R(A).
Here the right-hand side is the length at the central prime only. This is precisely the localized statement of the characteristic ideal equality, not a comparison of absolute leading coefficients.

From the multiplication triangle at n=1,
    0 -> M/tM -> H^1(C_1) -> A[t] -> 0.
The middle term is S_p of dimension c by Section 2. Hence dim_Qp A[t]=c-1. Write the elementary divisor decomposition over the DVR
    A ~= direct sum_{j=1}^{c-1} R/(t^(e_j)),   e_j>=1.
The number of summands is exactly c-1 because each contributes one dimension to A[t]. For c=1 this is the zero module and the empty sum is zero. Therefore
    e := ord_t(Z in M) = length_R A = sum_j e_j >= c-1.
In particular for c=2,
    A ~= R/(t^e),   e>=1,   Z=t^e M.
Every Beilinson–Kato element vanishes at the central specialization before division by t. At least one of the generating elements has exact order e, since the nonzero ideal in a DVR generated by all of them has order equal to the minimum of their orders. After dividing such an element by t^e, its specialization in the one-dimensional image M/tM in S_p is nonzero. We make no assertion that an arbitrary choice of a particular normalized zeta element attains the minimum, or that its scalar in this line has been evaluated.

This extends the arithmetic divisibility deduction to the arbitrary-prime CM setting of the cited rational theorem; at ordinary primes related divisibility and derived-class statements already exist. No novelty claim relative to that literature. The proof does not identify this cyclotomic derivative with Castella's generalized Kato class or require them to span the same line.

### 4. Recover every elementary divisor from infinitesimal lifting

For each n>=1 put
    L_n=im[H^1(C_n) -> H^1(C_1)]
under coefficient reduction R/(t^n)->R/(t). These are vector subspaces of S_p, not finite-layer Selmer groups at a finite number field. Their meaning is lifting through infinitesimal cyclotomic deformations, rather than restriction to a deeper field.

The multiplication-by-t^n triangle gives
    0 -> M/t^n M -> H^1(C_n) --delta_n--> A[t^n] -> 0.
The reduction map from C_n to C_1 is induced by the morphism of triangles whose left multiplication map on the original C is t^(n-1) and whose middle map is the identity:
    C --t^n--> C
    |t^(n-1)  |id
    C --t----> C.
Consequently delta_1(reduction(x))=t^(n-1) delta_n(x). The reduction of M/t^n M surjects onto M/tM. The exact image in the quotient S_p/(M/tM)=A[t] is therefore t^(n-1) A[t^n]. For a cyclic summand R/(t^j), this subspace of its t-torsion has dimension one if n<=j and zero if n>j: A[t^n] is t^max(j-n,0) times the summand. It follows that
    dim_Qp L_n = 1 + #{j: e_j>=n},
    L_1=S_p,  L_(n+1) subset L_n,  intersection_n L_n=M/tM.
In particular
    e= sum_{n>=1}(dim L_n-1).
This exact equality also follows by counting the boxes of the elementary-divisor diagram. The sum is finite because A is torsion over a DVR. It identifies exactly the arithmetic information lost by merely knowing the base Selmer dimension. The finite-dimensional ranks at all thickening levels determine every e_j, not only their sum.

In the desired c=2 case there is a single exponent:
    dim L_n=2 for 1<=n<=e,
    dim L_n=1 for n>=e+1.
Hence e is exactly the largest n at which every rational Selmer vector lifts through C_n. In particular the first divided Beilinson–Kato element can be nonzero at the base precisely when e=1 (choose an element attaining the minimal order), or equivalently not every vector in S_p lifts to C_2.

The first Bockstein map beta:H^1(C_1)->H^2(C_1), defined by the exact coefficient sequence with middle module R/(t^2), is red composed with delta_1. Indeed lift a cocycle to C, apply its differential and divide by t, then reduce modulo t. The map A/tA->H^2(C_1) is injective by the same multiplication triangle. Thus for c=2 beta has rank one exactly when e=1, and is zero if e>1, because A[t] is generated by t^(e-1) in R/(t^e). Its kernel equals L_2, either the specialization line or all S_p. This is a precise first-order obstruction criterion without ordinary-reduction assumptions. No comparison of this Bockstein map to a real height is asserted.

### 5. Application and the remaining p-converse input

The previously certified algebraic-rank-two congruent-number fixtures with trivial 2-primary Sha (for example E34 and E210, and the four-vertex square in ab18c634 as audited in the preceding work) have c=2 at p=2 by the compact Kummer sequence. For each such fixture, including the dyadic case of additive reduction, the localized rational module in Section 3 is cyclic and all the filtration identities in Section 4 apply. At any good supersingular prime with c=2 and positive algebraic rank they apply as well, but we have not certified c=2 at a new supersingular prime in this turn. No actual dyadic exponent e or higher-level infinitesimal cohomology was calculated. This is an application of an unconditional rational CM main-conjecture theorem, not an application of ordinary interpolation at a bad prime or of the recent anticyclotomic preprint.

The proof of Burungale–Tian Theorem 3.1 in rank zero uses A=0 and the fact that its specialized zeta element has localization OUTSIDE the finite local condition. Kato's explicit reciprocity then gives a nonzero central complex L-value. In the present positive-rank situation, the rational localization image of the entire global H^1 is the finite local condition U. Therefore even the leading divided Kato element, which is an actual nonzero Selmer vector for a minimal-order choice, lies in the finite condition at p. Its dual exponential vanishes. Simply applying the same rank-zero reciprocity map to the divided class cannot recover a nonzero complex second derivative. A genuinely derived reciprocity statement, or a different argument, is needed.

The strongest result obtained here for c=2 is the exact arithmetic description of the cyclic obstruction module and its lifting threshold. Even if e=1 were proved for all relevant primes and curves, the result would concern the first derived Kato class and the rational Iwasawa module; no known step here relates it to L''(E,1). In particular the order e of the Kato submodule is NOT the analytic order r_an, and this note does not prove r_an=c. The main open problem remains an order-sensitive complex comparison.

---

## BSD-008. All-layer primary Sha vanishing criterion and application

**Status:** Prior proof candidate; preserve all source hypotheses, including any preprint results. Independent audit pending.

**Original note:** [theory-rank-two-all-layer-sha-vanishing.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-all-layer-sha-vanishing.md)

### 1. Precise inputs and source verification

Let E:y^2=x^3-1156*x, F=Q(sqrt(-111)), p=5, F_n/F the anticyclotomic degree p^n layers, G_n=Gal(F_n/F), Gamma=Gal(F_infty/F), Lambda=Z_p[[Gamma]], T=sigma-1 for a compatible generator. Let A=E(F) tensor Z_p and L_n=E(F_n) tensor Z_p. The following are inputs from our previous concrete calculations and deductions:
- At 0cd6d314, 15c9e70a and c88a904a the rank-one auxiliary twist, mixed height, and logarithm on the primitive radical were certified. At b44189ee both primary Sha groups of E_34 and its twist E_3774 were proved zero, hence Sha(E/F)[p^infinity]=0 and rank A=3.
- Both places above p are split over Q, and totally ramified throughout the anticyclotomic tower (2c968c8e). At either base completion Q_5 the good reduction group has order 8. There is no global or local p-torsion at the base.
- At a9564e32, applying the stated formulas of Calonge Fabregat (Theorems 5.9, 7.4 and 7.6) to the independently certified fixture, we deduced a norm-compatible system y=(y_n) in L_n whose base D=y_0 is primitive and whose logarithm at either p-place has exact valuation 1. The last valuation follows from the actual mixed height and rational logarithm residues and the unit multiplier in the source's formula; D is in the rational plus eigenspace. The integral division into actual Mordell–Weil completions uses 2a2bad7c. We also deduced that rank E(F_n)=p^n+2 and the same is the classical p-primary Selmer corank, so Sha(E/F_n)[p^infinity] is finite for every n. Finally the dual X_Gr of the relaxed/strict anticyclotomic Selmer group has characteristic ideal (T^2) after base extension to the unramified coefficient ring, by the integral BDP main conjecture and the unit leading coefficient. In particular X_Gr is a finitely generated torsion Lambda-module, mu=0, lambda=2. These are precisely the hypotheses needed in the present note. The complex rank premise H1 of the preprint is satisfied in this example because the base complex rank was already certified. It is not being removed or proved anew.

Actual source check in this turn: Calonge Fabregat, arXiv:2611.09192v1, https://arxiv.org/html/2611.09192v1, Theorem 7.4 and equation (7.3), Theorem 7.6 and the definition of X_Gr immediately before it. This confirms that the relevant group is relaxed at one prime over p and strict at the other, NOT the classical group. No independent full audit of its proofs or of the preceding fixture arithmetic was conducted here. For the pairing argument below, T. Fisher, The Cassels–Tate pairing and the Platonic solids, J. Number Theory 98 (2003), 105–155, DOI 10.1016/S0022-314X(02)00038-0, Theorem 2 and Proposition 2.16 (the actual HTML text of both statements was retrieved this turn). Also A. Morgan and I. Smith, Field change for the Cassels–Tate pairing and applications to class groups, Res. Number Theory 10 (2024), DOI 10.1007/s40993-024-00545-2, introduction and Corollary 4.9 reference (actual HTML introduction retrieved). The needed statements are the kernel of the Cassels–Tate pairing and adjointness of restriction and corestriction. No PDF was analyzed in this turn.

### 2. Integral local generation at every layer

Fix the strict p-place v of F in the definition of Sel_Gr and its unique extension v_n in F_n. Put K_n=F_{n,v_n}, U_n=E(K_n)^wedge_p (the inverse limit of its quotients by p^r). Because K_0=Q_5, the formal group E_1(K_0) is identified by the elliptic logarithm with 5 Z_5. The reduction group has order 8, prime to p. Thus U_0 is this formal group, with log_E(U_0)=5 Z_5. At every n the residue field remains F_5 by total ramification. The group E(K_n)[p] is zero: a finite p-group G_n acting on the vector space of p-torsion points would, if the latter were nonzero, have a fixed-point set with cardinality divisible by p, contradicting E(K_0)[p]=0. Consequently U_n is a free Z_p-module of rank [K_n:Q_p]=p^n, identified with the pro-p formal subgroup (the reduction group has prime-to-p order). This rank follows from the formal logarithm on a sufficiently small open subgroup; we do NOT assume it is an integral isomorphism to the additive maximal ideal at arbitrary n.

Its invariants under G_n are exactly U_0, since the formal groups are defined over K_0 and invariants of K_n-points descend. Hence U_0 is saturated in U_n: if p*x is invariant then p*(g*x-x)=0 in the torsion-free U_n and x is invariant. The localization of D is primitive in U_0, by its exact log valuation 1, so it remains nonzero modulo p U_n. Write u_n=loc_v(y_n). Norm compatibility and the uniqueness of v_n give
    N_n u_n=loc_v(D),
where N_n=sum_{g in G_n}g; restriction of the base point on the right is implicit. This is an equality in U_n, not only modulo p.

The algebra F_p[G_n] is F_p[t]/(t^m), m=p^n, t=sigma-1, and its norm element equals t^(m-1). The map F_p[G_n] -> U_n/p U_n sending 1 to u_n mod p has zero kernel: every nonzero ideal in that truncated polynomial ring contains t^(m-1), whose action here is nonzero. Both vector spaces have dimension m, so the map is an isomorphism. The Z_p-linear map Z_p[G_n] -> U_n sending 1 to u_n is therefore an isomorphism as well (its determinant modulo p is a unit). This proves
    U_n=Z_p[G_n] u_n,
    loc_v:L_n -> U_n is surjective
for every n. The same proof works at the other p-place separately, using the earlier log valuation there. It does NOT claim simultaneous surjectivity to the direct sum of the two local lattices.

There is an exact compatible splitting. Let C=ker(A -> U_0), free of rank two. The global submodule R_n=Z_p[G_n] y_n maps isomorphically to U_n, by the preceding isomorphism, so L_n=R_n plus ker(loc_v). The latter is free of rank two. It contains C by restriction, and C is saturated in it: A=L_n^(G_n) is saturated, and C=A intersect ker(loc_v), hence the quotient has no p-torsion. Equality of ranks then gives ker(loc_v)=C. In particular
    L_n=Z_p[G_n] y_n direct sum C.
This chooses one localization and one given system y; no claim of canonical splitting independent of these choices. The splittings are compatible with norm and restriction: norm sends y_(n+1) to y_n and is the ordinary quotient map on their group-ring coefficients; on C it is multiplication by p. Restriction sends y_n to the relative norm applied to y_(n+1), as follows from norm compatibility and restriction-corestriction; on C it is the identity. Thus the compact Mordell–Weil inverse limit under norms is exactly Lambda*y, free of rank one. Its base image is Z_p D. This upgrades the finite-level abstract splitting of a9564e32 to a compatible one.

### 3. Inject the entire primary Sha tower into a fixed finite group

Write D_p=Q_p/Z_p. Let S_n=Sel_(p^infinity)(E/F_n) be the classical discrete Selmer group. Its Kummer exact sequence is
    0 -> W_n -> S_n -> Sha_n -> 0,
    W_n=E(F_n) tensor D_p = L_n tensor D_p,
    Sha_n=Sha(E/F_n)[p^infinity].
The analogous local Kummer group is U_n tensor D_p, canonically embedded in H^1(K_n,E[p^infinity]). These tensor identifications follow by writing the torsion-free completed lattices and taking the direct limit of quotients by p^r with transition multiplication by p. The classical Selmer condition ensures that localization of S_n is contained in the local Kummer group. The surjection L_n -> U_n just proved induces a surjection W_n -> U_n tensor D_p, and its kernel is precisely C tensor D_p (the integral splitting proves this exactness, not merely a dimension count).

Let S'_n be the subgroup of S_n with zero localization in H^1(K_n,E[p^infinity]). For every class of Sha_n choose a lift to S_n; subtract a suitable element of W_n to make its localization zero. Therefore
    0 -> C tensor D_p -> S'_n -> Sha_n -> 0.
The group on the left is independent of n, and the inclusions are compatible under restriction. At n=0, Sha_0=0, so S'_0=C tensor D_p; write K_* for its common image. The notation K_* denotes a group, not a local field.

Let S_Gr=Sel_Gr(E/F_infty) be the relaxed/strict group of Section 1. The restriction map H^1(F_n,E[p^infinity]) -> H^1(F_infty,E[p^infinity]) is injective: the kernel in inflation–restriction has coefficients E(F_infty)[p^infinity]=0 (all finite layers have no p-torsion by the p-group fixed-point argument). For a class of S'_n the strict local condition remains zero after restriction, the relaxed local condition at the other p-place is automatic, and away from p its Kummer localization is zero. Indeed E(F_{n,w}) tensor D_p=0 for any finite w away from p: the formal group is p-divisible and the quotient by it is finite; tensoring with D_p kills both. This also holds at complex places. Thus it satisfies the defining non-p conditions of S_Gr, regardless of whether they are phrased as unramified or zero at those places. This establishes compatible injections S'_n -> S_Gr; no surjective integral control theorem is invoked.

It follows from the exact sequence and the common K_* that
    Sha_n = S'_n/K_* -> S_Gr/K_*
is injective for every n. In particular all restriction maps Sha_n -> Sha_(n+1) are injective. This is stronger than the earlier trivial base capitulation kernel; the latter alone does not imply injectivity between higher layers.

By the structure theorem of one-variable Iwasawa modules, the characteristic ideal (T^2) for X_Gr implies it is finitely generated over Z_p with Z_p-rank 2. More explicitly, its pseudo-isomorphic elementary module has only distinguished factors T with total degree two and has no p-power factors because mu=0. Finite kernels and cokernels do not affect rank or finite generation over Z_p. Equivalently one can use Weierstrass preparation. The unramified scalar extension in the characteristic ideal statement is faithfully flat and yields the same mu and lambda over Lambda. Dualizing the inclusion K_* -> S_Gr gives a surjection X_Gr -> K_*^vee=Z_p^2. The kernel is a finitely generated Z_p-module of rank zero, hence finite. Therefore S_Gr/K_* is a finite p-group. We do NOT infer from the characteristic ideal that X_Gr has no finite submodule; this argument deliberately allows such a finite kernel.

We have thus shown that the actual finite Sha_n inject compatibly into one fixed finite p-group. Their orders are bounded independently of n and nondecreasing. This conclusion uses the primitive local generator, not just the previously known equality of rational ranks.

### 4. Cassels–Tate eliminates the finite groups

Here is a general lemma independent of CM. Suppose an elliptic curve in a Z_p-tower has finite primary Sha_n at every layer, and restriction is injective with uniformly bounded group orders. Then every Sha_n is zero.

Proof: the orders stabilize at some n_0, so restriction Sha_(n_0) -> Sha_(n_0+r) is an isomorphism for every r>=0. Let p^e annihilate Sha_(n_0). The Cassels–Tate pairing on each finite primary part is nondegenerate: its radical is the infinitely divisible part of the full Sha, whose p-primary component is zero when that primary group is finite. Different primary components pair to zero, since an element of order prime to p paired with a p-power torsion element has value killed by relatively prime integers. This proves nondegeneracy on the finite p-primary part without assuming finiteness of the entire Sha at all primes.

Adjointness of restriction and corestriction (Fisher Proposition 2.16, cited in Section 1) and cor*res=[F_(n_0+r):F_(n_0)]=p^r give
    <res a,res b>_(n_0+r) = p^r <a,b>_(n_0).
For r>=e the right side is zero. But every pair of elements in Sha_(n_0+r) is of the displayed form by surjectivity of restriction after stabilization. Its pairing is identically zero, so nondegeneracy forces the entire group to be zero. Injectivity back down the tower then gives zero at every level. This argument is purely cohomological; no conjectural leading-term comparison, odd-prime uniformity estimate, or finite-index-submodule theorem is needed.

Apply this lemma to Section 3. We obtain the exact conclusion
    Sha(E_34/F_n)[5^infinity]=0  for EVERY n>=0.
The conclusion is conditional only in the sense that it relies on the earlier fixture deductions from the stated recent preprint, which have not undergone full independent proof audit. It is not a new unconditional proof of those inputs. In particular the complex rank premise H1 was independently known for this fixture before the preprint was applied.

### 5. Exact ordinary Iwasawa module and remaining leading-term issue

From Section 4 the classical discrete Selmer group at every layer is its Kummer group W_n. In the compatible decomposition of Section 2 it is (Z_p[G_n] tensor D_p) direct sum (C tensor D_p), with restriction given by the relative norm map on the first summand and identity on the second. For the first summand, the Z_p-group ring is canonically self-dual via the coefficient-of-identity pairing (or the pairing of corresponding coefficients with the contragredient action). The dual of the relative norm injection is the group-ring quotient map. Thus the inverse limit of the duals is Lambda direct sum C^vee_lattice, where C^vee_lattice=Hom_Zp(C,Z_p) has trivial Gamma action and rank two. In other words, for the direct-limit classical Selmer group S_ord=colim_n S_n under restriction,
    S_ord^vee ~= Lambda direct sum Z_p^2
as actual Lambda-modules, not just up to pseudo-isomorphism. This formulation needs no claim that a separately defined infinite-level Greenberg Selmer group agrees integrally with this direct limit. The compatible finite-layer Kummer decomposition is the proof. In particular no hidden finite summand occurs in this classical direct-limit dual. We make no corresponding assertion about X_Gr itself beyond its characteristic ideal and the finite quotient used above.

The preceding real leading-term identity at 1b2983c7 gives rational ratios u_n=Q_n/Q_0, all congruent to 1 modulo p at this fixture. The new Sha result determines the actual p-primary arithmetic factor at every layer, independently of any analytic BSD formula there. It does NOT identify the p-adic limit u_infty with a canonical BDP or cyclotomic L-value, determine the unknown prime-to-p Heegner indices, prove rationality of Q_0, or compare the base complex and p-adic quotients. The characteristic ideal is still an ideal, not a canonical scalar. In particular one cannot assign a p-adic valuation to Q_0 without first justifying its rationality or other p-adic realization. The base complex rank was independently known; none of these results proves the general rank-two converse.

---

## BSD-009. Auxiliary square class and determinant descent

**Status:** Mixed proved/conditional research note; only the rank-independent square-class deduction is a proof candidate. Later conditional identities are not proved.

**Original note:** [theory-rank-two-determinant-square-descent.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-determinant-square-descent.md)

### 1. Source audit

Read Calonge Fabregat, arXiv:2611.09192v1, https://arxiv.org/html/2611.09192v1, Hypotheses 5.1, Theorem 5.9, Lemma 6.1, Theorems 6.2–6.4, Corollary 6.5 and Questions 9.3. Theorem 5.9 assumes H1, which includes analytic rank two. The proof of Theorem 6.4, on the other hand, uses the even root number to find a rank-zero positive twist, and the rank-one auxiliary negative twist in an ordinary genus-character Gross–Zagier formula. It does not evaluate the base second derivative. We spell out the restriction to positive even squarefree congruent-number parameters, for which the new Tamagawa factors are all squares.

The full CM rank-zero BSD theorem is an established input, not an assumption of BSD in rank two: Burungale–Flach, The conjecture of Birch and Swinnerton-Dyer for certain elliptic curves with complex multiplication, Cambridge J. Math. 12 (2024), 357–415, DOI 10.4310/CJM.2024.V12.N2.A2, arXiv:2206.09874v3, https://arxiv.org/html/2206.09874v3, Corollary 2 and the following paragraph (actual HTML statement checked). The latter explicitly applies to rational CM elliptic curves with nonzero central value. We use it only in that case. The Bump–Friedberg–Hoffstein prescribed-splitting nonvanishing theorem, Invent. Math. 102 (1990), 543–618, introduction theorem (ii), and Cai–Shu–Tian, Explicit Gross–Zagier and Waldspurger formulae, Algebra Number Theory 8 (2014), 2523–2572, Theorem 1.1, were checked at statement/excerpt level. We use the precise normalization of the genus-character calculation in the proof of Calonge Fabregat Theorem 6.4. No full independent proof audit of these external theorems is claimed.

### 2. Auxiliary square-class theorem without the rank-two complex premise

Let E=E_n:y^2=x^3-n^2*x with n positive even squarefree, n=2 mod 8, rank E(Q)=2. Its root number is +1, conductor N=16*n^2. The known rank-zero theorem gives L(E,1)=0. No condition on L''(E,1) is imposed.

Let F=Q(sqrt(-d)) have odd fundamental discriminant -d and all primes of N split. Assume that the twist E^chi by F has analytic rank one. Let P_3 be a generator of its rational free Mordell–Weil group, regarded in E(F) by the twist identification. Rank-one theory guarantees the existence of this generator and nonzero height. In the exact period and height convention of the cited preprint, define the auxiliary scalar
    S_F = (sqrt(d)*Omega_E^+*deg(phi)*L'(E^chi,1))
           /(2*Omega_f*h(P_3)).
Here phi is the modular parametrization normalized at infinity, Omega_f is the area normalization used in the explicit Gross–Zagier formula there, and h is the rational Neron–Tate height in that convention. Equivalently S_F=c_E^2 s_F as in its Section 6, where c_E is the nonzero Manin constant. Here Omega_E^+ is the full real Neron period: Lemma 6.1 and section 2.1 of the source explicitly give Omega_E^+=2*omega_1 for the positive coefficient case, with omega_1 the least positive real period. The same convention applies to the positive twist.

Put C_E=prod_(ell|N) c_ell(E), a positive integer. We claim S_F*C_E is a nonzero rational square, without knowing the base analytic rank is two.

By the cited prescribed-splitting theorem (ii), choose a positive fundamental discriminant B for which all primes of 2*N*d split and L(E^(B),1)!=0. The sign of E is the required positive sign. Since L(E,1)=0, B is nontrivial. In particular B is odd squarefree, B=1 mod8, and coprime to 2*n*d. Put M=Q(sqrt(-Bd)), and take the genus character eta of its ordinary ideal class group corresponding to the coprime fundamental discriminants B and -d. Induction of eta to Q gives the two quadratic characters of those fields. All conductor primes split in M and the discriminant of M is odd, prime to N, with unit count two. Artin factorization and the explicit genus-character Gross–Zagier formula give
    L(E^(B),1)*L'(E^chi,1)
       = Omega_f/(sqrt(B*d)*deg(phi)) * h_M(P_eta).
The genus trace P_eta belongs, after tensoring with Q, to the quadratic-character summands for E^(B) and E^chi over their biquadratic compositum. The first has rank zero by the rank-zero theorem and the second rank one. Therefore P_eta=a P_3 for a in Q, a!=0 by the nonzero derivative and height formula. The height over M in this formula is twice the rational height of the twist point, as in the source, so h_M(P_eta)=2*a^2*h(P_3).

The short models for n and nB are minimal: at odd bad primes the discriminant exponent is 6, and at 2 the exponent 12 cannot be reduced to zero, since both curves have additive reduction at 2 by the conductor formula. Their real isomorphism scales the invariant differential by B^(-1/2); both curves have two real components. Thus Omega_(E^(B))^+=Omega_E^+/sqrt(B). Substituting these identities into the definition of S_F gives the exact equality
    S_F * (L(E^(B),1)/Omega_(E^(B))^+) = a^2.
In particular S_F is rational and positive: the rank-zero normalized value is positive by the exact rank-zero BSD theorem. This derivation is the genus-point argument in Theorem 6.4 with the only use of base complex rank replaced by its already established positive sign and central vanishing.

The real-period normalization here is important: the actual proof of Lemma 6.1 states Omega_E^+=2*omega_1 and Omega_(E^chi)^+=2*omega_1/sqrt(d) in the positive-coefficient case. Thus the rank-zero quotient in the displayed equality uses the full real period, as required by Burungale–Flach. There is no missing factor of two from using a least positive period. All period comparisons are in the same normalization.

At every old conductor prime the new twist is locally isomorphic to E since B is a local square. At a prime ell|B the curve has type I_0^* and its Tamagawa factor is 4: in the Tate algorithm the cubic x*(x-nu)*(x+nu), with u=B/ell a unit, has three distinct roots over F_ell. Thus C_(E^(B))=C_E*4^omega(B). The finite Sha in rank zero has square order by the Cassels–Tate pairing. The cited exact rank-zero formula hence yields q_0/C_E a rational square. The desired conclusion follows from S_F*q_0=a^2. The relative class-number premise H4, a choice of p, and the mixed-height premise H6 do not enter this argument. This is a deduction from existing rank-zero and rank-one results for the specified family.

### 3. Determinant root and auxiliary-field independence (conditional on the derived identity)

Now choose a split ordinary prime p and let W=E(Q) tensor Q, Delta=exterior^2 W. A Z-basis P_1,P_2 of the free Mordell–Weil group defines the volume element e=P_1 wedge P_2, unique up to sign. Write v_F for the covector on W tensor Q_p given by the mixed anticyclotomic pairing against P_3. Its contraction sends e to v_2 P_1-v_1 P_2 (use the corresponding sign convention). If v_F!=0 this is a Q_p-linear isomorphism from Delta tensor Q_p onto ker(v_F). It is well defined even when the kernel is not a rational line.

Suppose the actual nonzero derived class D_F belongs to that kernel and satisfies the EXACT identity (5.7) of Calonge Fabregat in compatible normalizations. Thus D_F=zeta_F*(v_2 P_1-v_1 P_2) and
    q_p*S_F = (2*ell_a(sigma_a)*zeta_F/(1-alpha^(-1))^2)^2.
This remains an explicit premise outside H1; it is not proved by section 2. In the source convention put r_F=sqrt(C_E*S_F) in Q_{>0}. Define the local determinant element
    Z_(F,p) = [2*ell_a(sigma_a)/((1-alpha^(-1))^2*r_F)]
                  * contraction_(v_F)^(-1)(D_F).
Its square in Delta^(tensor 2) tensor Q_p is
    Z_(F,p)^2=(q_p/C_E)*e^2.
This follows directly by substitution. It is independent of the auxiliary field and of sign of the volume basis, given the exact identities in the same normalization. The root is determined up to sign, and different auxiliary fields give the same unordered pair {Z,-Z}. In particular the p-adic direction of D_F need not itself descend to Q. Changing the sign of the rank-one generator changes contraction by a sign and so does not change the square. Changes of anticyclotomic generator are covered by the exact formula's normalization invariance.

The determinant-square construction cancels the auxiliary covector, but does not make Z rational. If q_p/C_E happens to be the image of a positive rational square, there is a rational determinant root (up to sign). Otherwise no such conclusion follows. Even a rational determinant root for a given p would not relate it to L''(E,1).

### 4. Detecting a rational square class using split primes

A separate elementary local-global observation clarifies what would be required to descend these roots simultaneously. Suppose q is a common nonzero POSITIVE rational scalar and q/C_E is a square in Q_p for every p in a set S of primes splitting in Q(i). If S has lower natural density >1/4 among all rational primes (equivalently relative lower density >1/2 among the split primes), then q/C_E is a rational square.

Proof: if the positive rational number a=q/C_E is nonsquare, Q(sqrt(a)) is a real quadratic field distinct from Q(i). Their compositum is biquadratic. Outside finitely many ramified primes, a is a square in Q_p precisely when p splits in Q(sqrt(a)); among the primes splitting in Q(i), the primes also splitting in this real field have natural density 1/4 among all primes by Chebotarev. Thus S cannot have the stated lower density. Positivity is essential: a negative rational number in the squareclass of -1 is locally square at every split prime of Q(i). This also gives the classification without positivity: the only two rational squareclasses invisible at almost all split primes are 1 and -1.

This is conditional on a common rational scalar q, not a theorem asserting rationality of the actual q_p or equality across primes. It cannot replace the unknown existence of admissible auxiliary fields at a sufficiently large set of primes. Any finite set of odd primes is insufficient for squareclass descent: choose a prime B=1 modulo 8 times the product of those primes, by Dirichlet. B is a positive rational nonsquare but is a local square at all the selected places, including 2 and infinity. This is an exact obstruction to using finitely many squareclass checks as a proof of rational descent.

---

## BSD-010. Dyadic fine Bockstein via good-reduction descent

**Status:** Proof candidate requiring independent specialist audit of mixed extensions, sign conventions, local analytic identity and height descent; do not regard as externally validated.

**Original note:** [theory-rank-two-dyadic-fine-bockstein-descent.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-dyadic-fine-bockstein-descent.md)

### Scope and dependencies

This note continues the dyadic computation in `20affa72`. Let
[
E_D:y^2=x^3-D^2x,quad D\in\{34,210\},\qquad V=V_2E_D.
]
Use the previously established rank-two and trivial 2-primary Sha certificates, and the rational CM Kato main-conjecture reduction recorded in `e4d95d17`: the localized second Iwasawa cohomology is cyclic of the form R/(T^e), with e >= 1, and its first global Bockstein is nonzero if and only if e=1. These earlier inputs are not reproved here. We prove a sufficient implication for the nonvanishing of that Bockstein; we do not assert a full comparison of bad-reduction height pairings.

### 1. A cochain criterion on the fine Selmer line

Write W=H^1_f(Q,V)=E(Q) tensor Q_2 and F=ker(log_E:W -> Q_2).
For q in F its local cohomology class is zero at every place. At 2 this follows from the Kummer identification and the injectivity of the logarithm on the rationalized local point group. At a finite place away from 2, the rational local Kummer group is zero; at the archimedean place rational cohomology vanishes by averaging.

Let eta denote the additive cyclotomic character, normalized by a fixed nonzero logarithm of a topological generator (the finite sign is killed by the logarithm). The first Bockstein of the cyclotomic deformation is, up to convention sign, cup product with eta. Indeed the action modulo T^2 is g -> (1+T eta(g))g. In particular beta(q)=0 implies eta cup q=0 in global cohomology. Restriction to any finite extension preserves this equality.

Let L be a number field over which E has good reduction at all places above 2. Denote the restricted q by x in H^1(L,V), and its image under the Weil pairing by y in H^1(L,V^*(1)). Both classes are locally zero. In the following use inhomogeneous continuous cochains with rational coefficients and enlarge the finite set of allowed ramification as needed.

The extension Y_y of V by Q_2(1) associated with y has underlying action
g(u,v)=(gu+y(g)(gv),gv).
The obstruction to lifting x to H^1(L,Y_y) is y cup x. It vanishes: all local restrictions vanish, and the global degree-two class with coefficients Q_2(1) is detected by its local restrictions (the rational Kummer sequence and Brauer--Hasse--Noether, with the finite class-group contribution killed). Thus there is a degree-one cochain a with da=-y cup x. The pair (a,x) represents a mixed extension.

At each place w choose a degree-zero cochain b_w with db_w=y_w. Then c_w=a_w+b_w cup x_w is a closed degree-one Q_2(1)-cochain. It is the projection of the local lifted class in the splitting of Y_y given by (u,v) -> u+b_w(v). Since x_w is zero in cohomology, the local mixed-extension height is simply the idelic logarithm applied to this Q_2(1)-class, up to the common overall sign convention. No choice of a Hodge complement can affect this value. This is the locally split case of Nekovar's construction, sections 4.6 and 4.8, and Besser's local construction, definitions 4.1 and 4.3.

Suppose beta(q)=0. By restriction and the Weil pairing, eta cup y is exact over L. Choose a degree-one cochain z with dz=eta cup y. The cochain
xi=eta cup a-z cup x
is closed: both terms have differential eta cup y cup x. Locally,
xi_w-eta_w cup c_w=-(z_w+eta_w cup b_w) cup x_w.
The first factor on the right is closed, because d(eta cup b_w)=-eta cup y_w. The second is exact, so their product is exact. Consequently the global reciprocity law gives
sum_w inv_w(eta_w cup c_w)=sum_w inv_w(xi_w)=0.
By local Tate reciprocity the left side equals the sum of the local idelic logarithms of c_w, up to the fixed nonzero normalization and sign. Use the logarithm on L obtained by composing the rational cyclotomic idelic character with the norm.

We have proved the implication
beta_Q(q)=0 => h_Nek,L(res q,res q)=0.
In particular a nonzero self-height of the restricted fine class disproves beta_Q(q)=0. This is a vanishing implication, not a formula identifying the complete Bockstein matrix with the height at an additive prime.

### 2. A good-reduction extension without ramification at the odd bad primes

Take L=Q(E_1[11],sqrt(2)), where E_1:y^2=x^3-x. Its torsion field is unramified outside 2 and 11. E_1 is potentially good at 2 because j=1728 is integral; over this torsion field the finite inertia image on T_11 lies in the torsion-free congruence subgroup 1+11 M_2(Z_11), hence is trivial. The Neron--Ogg--Shafarevich criterion therefore gives good reduction at 2.

For both D in question, D/2 is congruent to 1 modulo 8, hence is a square in Q_2. Since sqrt(2) belongs to L, E_D and E_1 are isomorphic over each L_w above 2. Thus E_D has good reduction at all such w. The odd bad primes of E_D are disjoint from {11}, so L is unramified at them. Their original minimal models stay minimal, and smooth reductions of the points used below persist. At the other odd primes good reduction persists under extension.

### 3. Identify the descended height in this specific computation

Use the original invariant differential omega=dx/(2y) even at the places where the model has become nonminimal. Over L choose the de Rham complement spanned by [x omega]. The good-reduction comparison theorem of Besser (math/0209006, theorem 1.1) identifies the Nekovar and Coleman--Gross heights with the same idelic character and Hodge complements. It applies over number fields with good reduction above p, not just over Q or at ordinary primes. The theorem on the Coleman--Gross local height in Balakrishnan--Besser (1201.6016, theorem 4.1) applies to an arbitrary such complement. In its cup convention the normalized second-kind differential for this complement is -x omega. With the tangent dual to omega, the local function on the formal disk is consequently -2 log sigma(t), where t=-x/y and sigma is the odd formal solution with leading term t and D_omega^2 log sigma=-x. The integration constants are fixed by symmetry and the tangent normalization. This argument uses the general theorem 4.1, not the ordinary unit-root corollary.

For clarity, the local identity can be used on the actual multiples in this certificate even if the original model becomes nonminimal over L_w. The original formal disk at O maps into the good-reduction disk by the map from the smooth locus to the Neron model. The good parameter divided by t is an analytic unit on the original open disk: the only point of the good disk at which its parameter is zero is O, and the generic-fiber map is the identity. Its logarithm, after removing the nonzero constant, is analytic on smaller closed disks, by the unit criterion for power series. Thus the local Coleman function plus 2 log t is analytic on the original formal disk; the second-kind differential has zero residue and the normalized double integral has just the indicated logarithmic singularity. Equality of analytic germs at O extends to the disk on which the explicit sigma-logarithm series converges. In particular it holds for v_2(t)>=3, where the direct coefficient estimates of `20affa72` give convergence. No analytic continuation to other residue disks is used.

For a rational R=8P,8Q,8(P+Q) write x(R)=a/d^2 in lowest terms with d>0. At an odd prime the local intersection calculation of Balakrishnan--Besser, corollary 4.3, gives the denominator contribution 2 log_2(d) after summing over rational odd primes. Under our extension this contribution at each odd rational prime is multiplied by [L:Q]: at odd bad primes the extension is unramified and the models remain minimal; at good primes minimality persists. More explicitly the intersection multiplicity scales by the ramification index and the norm-logarithm of a uniformizer by the residue degree. All points here reduce to nonsingular points at the odd bad primes. At 2 the chosen local logarithm is log_2 with log_2(2)=0 and the trace map to Q_2, so the rational value -2 log_2 sigma(t(R)) at w contributes [L_w:Q_2] times that value. Summing these local contributions gives
h_CG,L(R,R)=[L:Q] 2 log_2(d/sigma(t(R))).
The same identity for P,Q,P+Q follows by dividing by 64. By polarization and scalar extension it follows for every vector in their Q_2-span, including q, that its descended height equals [L:Q] times the previously computed Bernardi height, with the same normalization (or a common nonzero convention factor). In particular the computed fine self-height is sufficient for nonvanishing over L.

### 4. Independent arithmetic replay and conclusion

The companion script `rank-two-dyadic-fine-replay-check.mjs` recomputes the fine height modulo 2^20 using exact rational coordinates, verifies smooth reductions at odd bad primes and v_2(t)>=3, and uses just the first terms of the two analytic series:
log(sigma(t)/t)=-5D^2 t^4/12+O(2^25),
log_E(t)=t-2D^2 t^5/5+O(2^32).
The error bounds follow from the coefficient estimates in the preceding note. It compares all entries of the matrix and normalized logarithm with the preceding 40-bit calculation, and checks the self-height valuation independently. The initial comparison run had a transcription typo in one expected residue (E210's second normalized logarithm); after correction the actual old and new values agree.

Modulo 2^20:
| D | matrix H=-64 times height matrix | normalized logarithm l | q^t H q (q=(l2,-l1)) | v_2(h(q,q)) |
|---|---|---|---|---|
| 34 | [[941568,630528],[630528,488448]] | (864429,511343) | 325632 | 5 |
| 210 | [[713600,620032],[620032,430720]] | (334251,438579) | 483840 | 3 |

The exact script passed both cases. In each case q spans the fine line and has nonzero Bernardi self-height. By sections 1--3, beta_Q(q) cannot vanish. Therefore, subject to the earlier rank, Sha, and rational CM Iwasawa inputs,
H^2_Iw localized at (T) is R/(T), i.e. e=1, for E34 and E210 at p=2. The first global Bockstein has rank one. This completes the previously missing dyadic nonvanishing deduction, without assuming the good-ordinary/good-supersingular BKS comparison at an additive prime.

### Sources checked

- A. Besser, *The p-adic height pairings of Coleman--Gross and of Nekovar*, https://arxiv.org/abs/math/0209006, theorem 1.1 and definitions 4.1, 4.3.
- J. Balakrishnan and A. Besser, *Coleman--Gross height pairings and the p-adic sigma function*, https://arxiv.org/abs/1201.6016, theorem 4.1 and corollaries 4.2--4.3.
- J. Nekovar, *On p-adic height pairings*, https://webusers.imj-prg.fr/~jan.nekovar/pu/height.pdf, sections 4.6--4.8.
- BKS, https://kurihara.math.keio.ac.jp/bks4.pdf, lemma 5.8: its ordinary and good-supersingular proof is not used at the additive dyadic prime.

---

## BSD-011. Compact Selmer lifting and common lattice obstruction

**Status:** Mostly elementary consequences of standard Kummer theory and Kezuka–Zagier; retain as application candidate, not claimed novel theorems.

**Original note:** [theory-rank-two-common-selmer-lattice-defect.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-common-selmer-lattice-defect.md)

### 1. Scope and actual source check

Y. Kezuka and D. Zagier, A Birch–Swinnerton-Dyer dichotomy, https://people.mpim-bonn.mpg.de/zagier/files/preprints/BSD_Dichotomy.pdf, Conjecture 1 on printed page 4 and Section 6 on pp.12–13. Actual PDF text and images of zero-based pages 2,3,11,12 checked this turn. Their conjecture separates three statements: independence of the primary divisible coranks t_p from p, equality of that common number with the analytic minus algebraic rank, and finiteness of the reduced Sha. In Section 6 they suggest an enlarged integral group with an extended height pairing and consider points over various Q-algebras and on locally soluble torsors. They explicitly do not have a candidate for this group; they also report Xiao's observation that the Galois coinvariants of algebraic points modulo torsion have only the rational Mordell–Weil rank. We do not present that observation as a new discovery.

The paper's conjecture is not a theorem; in particular one finite primary Sha group does NOT presently imply complex rank equality in general. See also Calonge Fabregat, arXiv:2611.09192, actual abstract checked this turn, which explicitly leaves the rank-two real/p-adic quotient comparison conjectural. Burns–Kurihara–Sano, On derivatives of Kato's Euler system for elliptic curves, DOI 10.2969/jmsj/90699069, Theorem 7.8, p.911, PDF index 56 visually inspected: the determinant construction provides the Kato element on the p-adic side under its stated hypotheses, and the proof of Theorem 7.6 separately assumes Conjecture 4.8 for the real comparison. We do not infer that comparison or remove its order issue.

Throughout let E/Q be any elliptic curve, A=E(Q), r=rank A, D=Sha(E/Q), and D_p=D[p^infinity]. Every D_p is a cofinitely generated p-primary group (by the finite number field Selmer theorem and Kummer exact sequence). Thus D_p has maximal divisible subgroup D_p^div isomorphic to (Q_p/Z_p)^{t_p}, and finite reduced quotient F_p=D_p/D_p^div. The notation F_p in this note denotes that finite abelian group, NOT the residue field. This structure is recalled on p.3 of Kezuka–Zagier. No full Sha finiteness or prime independence is assumed.

### 2. Exactly which finite Selmer classes lift indefinitely?

Define C_p=lim_n Sel_{p^n}(E/Q) with transition induced by multiplication by p on E[p^{n+1}]->E[p^n]. Let A_p=A tensor Z_p, T_pD=lim_n D_p[p^n] with transition multiplication by p. The Kummer exact sequence at every finite level is
    0 -> A/p^n A -> Sel_{p^n} -> D_p[p^n] -> 0.
The transition on the left is ordinary reduction, not multiplication by p. The left transition maps are surjective, so inverse limits preserve exactness:
    0 -> A_p -> C_p -> T_pD -> 0.
The finite reduced quotient has zero Tate module, and T_pD=T_p(D_p^div) is free of rank t_p. Hence C_p is a finitely generated Z_p-module and this exact sequence splits as modules, not canonically. In particular its rank is r+t_p and its torsion subgroup is exactly the image of the p-primary rational torsion in A_p.

For each n>=1, evaluation of a Tate module sequence at its nth coordinate induces an isomorphism
    T_pD/p^n T_pD -> D_p^div[p^n].
Indeed the projection of any compatible sequence to the finite quotient F_p is zero: every coordinate is a p^k multiple of a later coordinate, and a fixed p-power kills F_p. On the divisible subgroup, the asserted isomorphism follows from D_p^div=(Q_p/Z_p)^{t_p} and the standard Tate module of Q_p/Z_p. Thus the image of the finite-level map from C_p is precisely the inverse image of D_p^div[p^n] in Sel_{p^n}. For full detail, reduce the compact exact sequence modulo p^n, which is still exact on the left because its quotient T_pD is free. Compare to the finite Kummer sequence. The left map A_p/p^n->A/p^n is an isomorphism; the right map is the displayed injection with image D_p^div[p^n]. The resulting diagram shows the middle map C_p/p^n C_p -> Sel_{p^n} is injective with the stated image. The quotient is F_p[p^n], since the map D_p[p^n]->F_p[p^n] is onto: for a lift whose p^n multiple belongs to D_p^div, subtract a divisible element with that same multiple. We have proved the canonical exact sequence
    0 -> C_p/p^n C_p -> Sel_{p^n}(E/Q) -> F_p[p^n] -> 0.
No choice of splitting of D_p enters this formula. It explicitly measures the loss when only a compact Selmer lattice is retained.

Consequences:
* A finite Selmer class has a compatible lift through all higher division levels exactly when its Sha image is divisible.
* The map above is onto at every n iff F_p=0. In particular when primary Sha is finite, the indefinitely liftable classes are exactly the Kummer images of rational points, even if primary Sha is nonzero.
* If d_{p,n}=log_p #Sel_{p^n}, then for every n,
      d_{p,n}=n(r+t_p)+log_p #A[p^n]+log_p #F_p[p^n].
  The increments d_{p,n+1}-d_{p,n} equal r+t_p once n exceeds the exponents of both finite groups. This is an elementary exact arithmetic characterization of the defect, NOT an effective stopping criterion for deciding stabilization from finite data and NOT a relation to a complex Taylor coefficient.

### 3. Necessary and sufficient conditions for an abstract common integral lattice

Here is a precise restricted version of a common arithmetic realization. Ask for a finitely generated abelian group S containing A, and for each prime p an isomorphism
    S tensor Z_p -> C_p
whose restriction to A tensor Z_p is the canonical compact Kummer inclusion. No period, height, canonical choice or functoriality is part of this restricted definition.

Proposition. Such a system exists if and only if t_p is independent of p. In that case S/A is a free abelian group of rank t, where t is the common corank.

Proof. If S exists, flatness of Z_p gives (S/A) tensor Z_p isomorphic to T_pD for every p. Hence the rank of S/A is t_p for every p. Any torsion of S/A would have a nonzero p-primary component for some p, contradicting the freeness of T_pD. Thus S/A is free. Conversely if all t_p=t, take the abstract group S=A direct sum Z^t, and choose at each prime a Z_p-linear splitting of the compact Kummer sequence and a basis of the free T_pD. These give the required isomorphisms. None is canonical. This proves only the claimed abstract existence criterion.

In particular, if D_p is finite for even one p, any such S must be A itself, and all primary groups must be finite. This does not imply the reduced groups F_q vanish for almost all q; that additional assertion is exactly the finite-support part of Kezuka–Zagier's conjecture. Nor does it imply equality with the analytic rank.

An additional requirement that the reductions S/p^n S recover the full finite Selmer groups by the canonical maps from Section 2 is much stronger: in addition to constant t_p, it forces F_p=0 for all p. Conversely under constant t_p and F_p=0 these maps are isomorphisms. Thus an abstract integral lattice alone cannot encode a nonzero finite reduced Sha contribution; a larger complex or an additional finite arithmetic term is required. This is an obstruction to confusing an extended regulator lattice with the entire Selmer system.

There is an immediate determinant consequence: the common lattice, if constructed, supplies a rational exterior line of rank r+t with each compact local realization. This gives no preferred real height on its additional directions, no canonical generator, and no theorem comparing its rank with the analytic order. The exact Kato zeta-element comparison from the previous stage concerns those further properties, not just abstract existence.

### 4. Persistent torsors cannot be split over one finite extension

For any finite extension L/Q, restriction and corestriction on H^1 of E satisfy cor res=[L:Q]. They preserve local triviality and therefore satisfy the same relation on Sha. Passing to primary Tate modules gives
    T_p Sha(E/Q) -> T_p Sha(E/L)
injective, since [L:Q] is a nonzero integer and the source is torsion-free. This does NOT claim that restriction is injective on finite-level Sha itself. It proves that genuine divisible defect directions survive every fixed finite base change.

More quantitatively let x be a nonzero vector of T_pD and let s>=0 be its largest integral p-divisibility exponent. For n>s, its nth coordinate in D_p^div[p^n] has exact order p^(n-s), by the Tate module evaluation isomorphism. If a number field L_n splits the torsor representing that coordinate (i.e. its restriction is zero in H^1(L_n,E)), then p^(n-s) divides [L_n:Q], by restriction-corestriction. Thus no fixed finite number field splits all coordinates of a nonzero Tate-module element. Each torsor individually has an algebraic point over some finite extension, but the splitting degrees must be unbounded. Taking a filtered union of splitting fields and taking the compatible inverse limit cannot be silently interchanged.

There is also an exact all-prime criterion: full Sha is finite iff there is one finite number field L/Q splitting every locally soluble E-torsor over Q. If Sha is finite, choose a finite splitting field for each of its finitely many classes and take their compositum. Conversely, if L splits every class then [L:Q] kills D, so D=D[[L:Q]] is finite by the finite Selmer group and the Kummer exact sequence. This strengthens the distinction between allowing different algebraic splitting fields for different torsors and a single uniform finite field. For a single primary group the corresponding criterion is likewise equivalent to its finiteness. This elementary implication does not provide such a uniform field.

### 5. Galois-invariant algebraic marked points do not supply a larger rational space

Use the marked-torsor group X of Section 6 in Kezuka–Zagier with the Q-algebra Qbar: equivalence classes of pairs (C,P), where C is a locally trivial E-torsor over Q and P is an algebraic point on C; equivalence is by E-equivariant isomorphisms over Q carrying the mark to the mark. The Baer sum of torsors with the sum of the marks gives the abelian group. The maps of their equation (6.3) give a Galois-equivariant exact sequence
    0 -> A -> E(Qbar) -> X -> D -> 0.
Indeed the kernel of the map to D consists of a trivial torsor with mark modulo rational translations, and each torsor has a point over Qbar. Galois acts on marks; on A and D it acts trivially. Tensoring with Q is exact and kills D, since D is torsion, so
    X tensor Q = (E(Qbar) tensor Q)/(A tensor Q)
equivariantly. We now check the rational coinvariants, extending the algebraic-point observation cited in the source to the marked torsors.

For a smooth rational representation V of the absolute Galois group (each vector fixed by an open subgroup), the averaging map V->V^G is well-defined: for a vector fixed by an open normal subgroup H, average its orbit using G/H. The result is independent of H by refinement, is linear, fixes invariants and kills differences gv-v. Conversely v minus its average is a rational linear combination of such differences. Hence invariants and coinvariants are canonically isomorphic. Averaging also proves exactness of invariants for these representations: lift an invariant vector in a quotient and average its lift. Smoothness holds here because every vector is a finite rational combination of algebraic points.

For V=E(Qbar) tensor Q the invariant space equals A tensor Q. To prove this without assuming descent of arbitrary rationalized points, multiply a vector by a nonzero integer to represent it by one point over a finite Galois extension L; averaging is then the normalized rational trace of that point, and the trace belongs to E(Q). Thus
    (E(Qbar) tensor Q)_G = A tensor Q,
    (X tensor Q)_G = 0.
The first equality is the rational coinvariant result already noted by Kezuka–Zagier; the second follows by their marked-torsor exact sequence and averaging. Consequently a rational-linear Galois-invariant map from algebraic marked-torsor points, respecting the above group law, to a trivial rational vector space is zero. A rational-linear Galois-invariant map from E(Qbar) tensor Q factors through the normalized trace to A tensor Q. Adding algebraic marks to locally soluble torsors in this particular way cannot supply additional rational regulator directions. This does not exclude constructions using adelic points, inverse limits of marked torsors with nonuniform splitting fields, nontrivial realizations, or new motivic data. In particular it is not an objection to the authors' general conjecture.

### 6. Consequence for the rank-two project and honest research boundary

Suppose E_D has known algebraic rank two and positive root number. The known rank-zero theorem and functional equation force central order a>=2 even. If a hypothetical discrepancy a>=4 exists, a-2 is at least two. The proposed rank-defect equality at just ONE prime would identify a-2=t_p. Consequently any independently certified finite primary Sha at that prime would exclude the discrepancy, without proving exact rationality or equality of the leading coefficients. This is a sufficient new theorem to target, but it is precisely the still conjectural order-sensitive bridge, not a consequence of Sections 2–5. Uniform primary coranks alone would not prove it.

Our concrete E34 and E210 examples already have independent rank equality and selected primary vanishing certificates. They therefore satisfy the proposed rank-defect formula at those selected primes; this is a check, not a proof of prime independence. The abstract lattice criterion explains why constructing a compatible rational realization for all compact Selmer groups would be meaningful, and why algebraic marked torsors alone will not accomplish it by ordinary Galois descent. Further finite computations of known q_p residues do not solve the open equality. We do not claim new progress on actual complex nonvanishing in arbitrary rank two here.

Handoff:
- Actual PDF source audit: Kezuka–Zagier's Conjecture 1 and Section 6 (four displayed pages inspected); BKS Theorem 7.8 (one displayed page inspected); Calonge Fabregat abstract. No full independent proof audit.
- Proved exact finite-level lifting sequence, abstract common integral lattice equivalence to primary-corank invariance, finite splitting-field criterion, persistence of nonzero Tate-module directions under finite extensions, and the rational marked-torsor coinvariant consequence.
- Theoretical stage: no new numerical tests or full repository suite, no new Heegner/Kato classes, no computation of higher primary groups, no proof of prime independence, rank-defect equality, full Sha finiteness or BSD. No originality claim; the proofs are elementary deductions from standard Kummer theory and the cited proposal.
- Next: target an independent order-sensitive comparison, for example a proof of the rank-defect equality at a single suitable prime for a genuinely uniform CM family, rather than relabel the conjecture as a proved lemma. The full problem remains open.

---

## BSD-012. CM even-tensor order and motive obstruction

**Status:** Candidate application only; induced-character decomposition and special values of Hecke L-functions are classical.

**Original note:** [theory-rank-two-zeta-tensor-motive-audit.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-zeta-tensor-motive-audit.md)

### 1. Source audit: an existing p-adic zeta element is not yet a common rational zeta element

D. Burns, M. Kurihara and T. Sano, On derivatives of Kato's Euler system for elliptic curves, J. Math. Soc. Japan 76 (2024), 855–919, DOI 10.2969/jmsj/90699069, https://kurihara.math.keio.ac.jp/bks4.pdf . Actual published PDF checked in this turn, including screenshots of pages 859 (index 4), 867 (index 12), 870 (index 15), 882 (index 27) and 911 (index 56), and the text of Hypothesis 2.2, Conjecture 4.8, Proposition 4.14 and Theorem 7.8.

Under Hypothesis 2.2 and their determinant formulation of the Iwasawa main conjecture (Conjecture 7.1), Theorem 7.8 constructs the specialized Kato element eta_x^Kato in the rank-r exterior line, with its precise integral lattice, and gives
    kappa_infty = Boc_{infty,x}(eta_x^Kato).
The theorem does not prove that the image equals the complex BSD element; that additional equality is Conjecture 4.8, and is used in their proof of Theorem 7.6. A nonzero Bockstein regulator makes the map injective, so an exact comparison of the two vector images would imply equality of the two elements. Equality of their generated Z_p-lattices does not do this.

A useful correction/clarification to theory-rank-two-kato-directions.md: the introductory statement Conjecture 1.6 explicitly assumes r_alg=r_an. In the actual general statement Conjecture 4.8 and Definition 2.4, the complex number used is L_S^*(E,1), the first NONZERO Taylor coefficient at the analytic order, not the Taylor coefficient of degree r_alg regardless of vanishing. Proposition 4.14 makes this precise. Consequently it is not correct to regard the full Conjecture 4.8 as a zero-transfer theorem for the coefficient of degree two, or to describe every formulation of it as requiring rank equality. If rank equality is separately known, the two coefficients coincide and the formulation in the introduction applies. Even proving equality of the normalized nonzero leading terms alone would not give rank equality without an additional order assertion. This distinction is essential in a hypothetical analytic-rank-at-least-four discrepancy.

The source of the rank-two CM comparison is M. Calonge Fabregat, arXiv:2611.09192v1, https://arxiv.org/html/2611.09192v1 (actual HTML checked, abstract, Theorem 4.2 and Corollary 4.4, and Hypotheses 5.1). Its statement explicitly requires rationality of the real quotient as well as equality in Q_p, and its exact p-adic elliptic-unit identities alone do not provide the real formula. This note does not assume the recent preprint's auxiliary-field hypotheses for an unknown rank-discrepancy example. In the concrete E34 fixture, rank equality was already independently certified.

### 2. An embedding-independence criterion for rational descent

This is an elementary field-theoretic criterion, useful for distinguishing exact comparison from rational descent. The BKS period-regulator isomorphism in Section 2.2 uses a fixed embedding R -> C_p. With the choices held fixed on the p-adic side, Proposition 4.14 expresses Conjecture 4.8 as an equality
    kappa_infty = iota(q_lead) * C * R_Boc
where q_lead=L^*(E,1)/(Omega^+ R_infty), C is the nonzero rational period/Euler-factor correction, and R_Boc is their Bockstein regulator in the chosen augmentation coordinate. This is a schematic rewriting of the exact source formula with C=v_xi times the product of the omitted Euler factors, not a new identity for actual classes. If the Bockstein vector is nonzero and the conjectural equality is true, the proportionality scalar iota(q_lead) is uniquely determined by the fixed p-adic vectors. All p-adic inputs, including the normalization of the Kato element, must be held fixed in the following criterion.

Lemma. Let q be a real number and b a fixed element of C_p. Suppose iota(q)=b for every field embedding iota:R -> C_p. Then q is rational. The same conclusion holds if the set of tested embeddings is obtained by composing one fixed abstract field isomorphism C -> C_p with every automorphism of C over Q, and restricting to R.

Proof. Every automorphism of C over Q fixes q, by injectivity of the chosen isomorphism. The fixed field of Aut(C/Q) is Q: for an algebraic nonrational q, an automorphism carrying it to a distinct algebraic conjugate extends to C by choosing a transcendence basis and extending to the algebraic closure. For transcendental q, extend q to a transcendence basis of C over the algebraic closure of Q. The map on the rational-function field sending q to q+1 and fixing the other basis elements and algebraic numbers is an automorphism and extends to its algebraic closure C. It moves q. This proves the lemma. If embeddings are required to agree on all algebraic numbers, the same transcendence-basis argument yields algebraicity, not necessarily rationality; the fixed field is then the algebraic closure of Q in C. No continuity is asserted for these embeddings (there cannot be a continuous embedding for the usual real and p-adic topologies).

Conversely, an equality under a single fixed abstract embedding, even if its value belongs to Q_p or Z_p, is not a rationality proof. For example choose a positive integer d that is not a rational square but is a square in Q_p. Then sqrt(d) can be sent to a Q_p root without being rational. For p=5 take d=6: it is 1 mod5 and Hensel's lemma gives the two roots in Q_5. This example only concerns field embeddings, not an actual leading BSD coefficient.

Application (conditional): if a comparison of the form in Proposition 4.14 were established for all embeddings, with the same normalized nonzero p-adic Bockstein vector and Kato derivative, the lemma would force rationality of the complex leading quotient, and then its unique p-adic realization would be identified by the equality. The source fixes an embedding; no theorem giving the necessary comparison for every embedding was proved here. Nor does the lemma remove the unknown analytic order, since it is about q_lead. In particular a common rational zeta-element construction needs actual comparison data, not merely a formal period-regulator isomorphism followed by scalar extension.

### 3. New December 2026 Beilinson paper and why a tensor of CM curves is not the desired motive

L. A'Campo, H. Bekki and A. Horawa, On a rank-two case of Beilinson's conjecture, arXiv:2612.03407, 2 December 2026, https://arxiv.org/abs/2612.03407 (actual abstract read). The paper concerns H^3_M(C^2,Q(2)) and the value at s=1 of h^2(A)=exterior^2 h^1(C) for a genus-two Jacobian A, with proven cases and numerical examples. We did not audit its full 68-page construction or its hypotheses; the following obstruction concerns only the particular candidate A obtained from products of our congruent-number curves.

Let E_1:y^2=x^3-x, K=Q(i), and kappa the quadratic character of K/Q. All E_D:y^2=x^3-D^2*x are quadratic twists of E_1; write chi_D for the quadratic character of Q(sqrt(D))/Q (trivial for D=1). Let V denote the two-dimensional compatible H^1 motive/representation in the elliptic L-function convention (Frobenius eigenvalues have magnitude sqrt(q) at good rational primes q). Write N for the weight-two one-dimensional norm/Tate factor, with L(N,s)=zeta(s-1). We use notation N^j to avoid sign ambiguity in Tate twists. By the standard CM description V is induced from a weight-one algebraic Hecke character psi of K, and over K its two characters are psi and psi^c with psi psi^c=N|_K. The corresponding complex unitary character xi=psi/N_K^(1/2) has nonzero angular type 1, up to complex conjugation convention. For finite local factors use the genuine CM compatible representations (including inertia invariants at ramified primes); do not arbitrarily remove Tate factors at bad primes, which could create spurious zeros at the point considered.

For the analytic input use the classical nonvanishing on Re(s)=1 for a unitary Hecke character of nonzero angular type, and its functional equation, with complex gamma factor Gamma_C(s+|j|/2) for angular type j. The boundary nonvanishing theorem and proof for nonquadratic characters are stated in Theorem 10.6 of Hecke L-functions and the Dedekind zeta function, https://openmaths.org/courses/NT-ADL/NT-ADL-10.html (actual webpage checked). The usual Dirichlet L-function special-value facts at zero follow from its functional equation and nonvanishing at one: L(chi,0) has a simple zero for nontrivial even primitive quadratic chi, is nonzero for odd chi, and zeta(0)=-1/2. These are standard classical results, not conjectural rank input.

#### 3.1. Complete order formula for even tensor powers

Take 2m (m>=1) congruent-number curves E_{D_1},...,E_{D_{2m}}. Put chi=product chi_{D_j}, a quadratic character or the trivial character. Their tensor product of H^1 representations is V^(tensor 2m) tensor chi. On restriction to K, choose the two character basis vectors of V. A tensor word with a occurrences of the first and b of the second, a+b=2m, has character psi^a(psi^c)^b times chi|_K. Its conjugate word exchanges the two choices at every position. Complex conjugation has order two and pairs these basis words without fixed words. For a!=b this gives an induced two-dimensional constituent. For a=b=m the two-dimensional summand on the pair is induced from N^m chi|_K, which extends to Q, and hence is the sum of its two extensions N^m chi and N^m chi*kappa. This follows directly by diagonalizing the row swap, or by the induction-restriction identity for an extendible character. Thus the representation decomposes as
    ((N^m chi) direct sum (N^m chi*kappa))^{direct sum b_m}
      direct sum
    direct sum_{j=1}^m (Ind_K^Q(psi^(2j) N_K^(m-j) chi|_K))^{direct sum binom(2m,m-j)},
    b_m=binom(2m,m)/2.
For a>=b take a=m+j,b=m-j to count the pairs. The count at a=b is half the central binomial coefficient. This proof works in characteristic zero and only uses the CM induced representation. In particular the full finite L-function factors, by direct sum and induction, as
    [L(s-m,chi) L(s-m,chi*kappa)]^{b_m}
       * product_{j=1}^m L_K(s-m, xi^(2j) chi|_K)^{binom(2m,m-j)}.
Here chi|_K on Hecke characters is pullback along the norm. This is an identity of compatible L-functions: the two-dimensional factors are Hecke inductions, and the degree-one factors are the indicated Tate twists. Equivalently one can verify it at every good prime and use the exact representation decomposition on local Weil representations to get the full finite factors. The use of genuine full factors matters at s=m for the degree-one pieces.

At s=m, each angular factor is evaluated at 0. Its functional equation relates that value to the dual at 1. Its angular type is 2j!=0 (a finite twist cannot change it), so the two gamma factors at 0 and 1 are finite nonzero, and the dual Hecke value at 1 is nonzero by the boundary theorem. Therefore every angular factor is nonzero there. Among chi and chi*kappa one is even and one is odd. If chi is 1 or kappa, the even one is trivial and the two Dirichlet factors are nonzero at zero. Otherwise the even one is nontrivial and contributes exactly one simple zero. We obtain the exact order:
    ord_{s=m} L(V^(tensor 2m) tensor chi,s)
      = 0 if chi is 1 or kappa,
      = binom(2m,m)/2 otherwise.
This order is independent of every Mordell-Weil rank of the input curves. Notice that s=m is the left adjacent integer to the center m+1/2 of this even-weight motive; it is not the central point s=1 of an elliptic H^1 motive.

In particular for m=1, Kunneth gives h^2(E_D x E_{D'}) as two additional Tate factors N plus V tensor V tensor chi_D chi_D'. Since L(N,1)=zeta(0) is nonzero, the order at 1 is zero if chi_D chi_D'=1 or kappa and one otherwise. For D,D'>0 the product character is even, so the case kappa is excluded (unless it is interpreted as a trivial character, which it is not); order zero occurs when the twists are identical. This also applies to an abelian surface isogenous over Q to this product. We do not claim the same result for arbitrary genus-two Jacobians or nonsplit abelian surfaces. Thus the recent rank-two Beilinson case cannot be obtained simply by taking two of our CM quadratic twists and using their H^2 motive at s=1.

#### 3.2. Symmetric powers and odd tensor powers

For the un-twisted even symmetric power Sym^(2m)(V), the same basis count gives one induced angular factor for each j=1..m and a balanced line N^m*kappa^m. The latter sign follows from the fact that complex conjugation fixes the balanced symmetric monomial, while N(c)=-1 and kappa(c)=-1. Both zeta(0) and L(kappa,0) are nonzero, so
    L(Sym^(2m)(V),m) != 0.
Moreover Sym^(2m)(V tensor chi_D) = Sym^(2m)(V) because chi_D^(2m)=1. Thus even symmetric powers forget the quadratic twist altogether. These are exact nonvanishing statements for the indicated higher-weight L-functions, not for L(E_D,1) or its derivatives.

For 2m+1 tensor factors, the same argument with a=m+j+1, b=m-j, j=0..m, gives only induced factors with angular types 2j+1, at the central point s=m+1. The factor j=0 is the norm-shifted original elliptic twist L(V tensor chi,s-m) with multiplicity binom(2m+1,m). At s=m+1 its central vanishing order is exactly that of the corresponding elliptic twist. The higher angular factors are at their OWN centers, not on the nonvanishing boundary. Hence this factorization supplies no independent nonvanishing estimate for the original central order. It may be used for bookkeeping if independent higher-rank analytic theorems are obtained, but not as a proof of BSD from the tensor decomposition.

These statements follow directly from the CM representation and elementary analytic special-value facts. They distinguish exterior powers of the two-dimensional H^1 motive from exterior powers of a rank-two Mordell–Weil vector space. The latter is the arithmetic determinant line used earlier, and is not the same motive as exterior^2 H^1(E), which is just N. We make no claim that all motivic constructions are incapable of proving BSD; only the indicated tensor-power shortcut has been excluded.

---
## HEAT-005. Primary reduction quotient absorption and marked-pair normal form

**Status:** Candidate — priority pending. The specific absorption and marked-pair deduction is recorded for review; the classical inputs are not claimed as new. Preliminary literature overlap and precise limitations appear below.

**Origin:** [theory-heat-primary-reduction-absorption.md](theory-heat-primary-reduction-absorption.md), developed from d970c4ac80d44e764fd3a8add9a6d451c9ce66a0.

Continuation of 70f3da31 (integral Frobenius blocks) and d970c4ac (original-proof candidate register). This stage answers a concrete question about the proposed cross-prime integral invariant: what survives if all local cokernels are assembled into a compact group and the individual prime labels are forgotten? We prove an absorption result even for an arbitrary topologically finitely generated closed subgroup. Under the earlier full marked Kummer-image hypotheses we also give a constructive normal form of the pair consisting of the ambient product and its embedded rank-two lattice. The statements are about algebraic/topological data, not complex L-functions. They give a restriction on the proposed method, not a proof of BSD.

### 1. Literature and hypotheses

Let E=E_D:y^2=x^3-D^2*x over Q, D positive squarefree, and K=Q(i). Fix an auxiliary prime p>=5, p=1 mod4, p not dividing 2D. All products indexed by ell below use rational primes of good reduction different from p; omitting any fixed finite further set does not affect the results.

Use the earlier rank-independent split CM torsion image in theory-rank-two-adelic-kummer-independence.md, Section 2:
    Gal(K(E[p^n])/K) = ((Z/p^n)^*)^2.
The proof there uses good ordinary inertia in the two split CM lines at the two primes above p; it does not require independent rational points. We reuse this established project input rather than claiming a new CM open-image theorem. For the marked results only, additionally assume P,Q independent modulo p in E(Q)/pE(Q), with the full affine image in that note, Sections 1–2. In particular the previously certified pairs E34,p=5 and E210,p=13 satisfy those hypotheses according to the earlier certificates. We do not rerun their saturation calculations.

Priority checks in this turn:
- A. Angelakis and P. Stevenhagen, Adelic point groups of elliptic curves, Acta Arithmetica 199 (2021), 221–236, DOI 10.4064/aa171025-27-3, publisher abstract at https://www.impan.pl/en/publishing-house/journals-and-series/acta-arithmetica/all/199/3/114247/adelic-point-groups-of-elliptic-curves . Universal topological types of adelic point groups are already a subject of the literature. Our group is the different product of primary groups of *finite reductions*, and the extra question is the quotient by and position of a marked closed subgroup. No novelty is claimed for universal adelic group types.
- The classical second Prüfer theorem is explicitly stated as Theorem 2.9 in Generically computable Abelian groups and isomorphisms, Journal of Logic and Computation, DOI 10.1093/logcom/exaf044, https://doi.org/10.1093/logcom/exaf044 (retrieved theorem text). A countable abelian p-group with no elements of infinite height is a direct sum of finite cyclic p-groups. We use this established theorem and standard Pontryagin duality.
- B. Creutz and S. (Victor) Lu, The local-global principle for divisibility in CM elliptic curves, J. Number Theory 250 (2023), 139–154, publisher abstract https://www.sciencedirect.com/science/article/abs/pii/S0022314X23000719 ; F. Campagna and P. Stevenhagen, Cyclic reduction densities for elliptic curves, Res. Number Theory 9 (2023), article 61, https://doi.org/10.1007/s40993-023-00463-9 (abstract and Theorem 1.2 retrieved). These are relevant established local-global and reduction-density topics. We do not identify their conclusions with our universal marked-pair statement.
- Search phrases included "elliptic curve adelic point group topological structure universal product cyclic groups quotient closure Mordell Weil", "elliptic curve product reduction groups quotient closure Mordell Weil profinite torsion group", and "compact abelian pro p group product cyclic quotient finitely generated subgroup absorption Pontryagin dual". Only a preliminary overlap check was performed. No full paper or PDF was analyzed, no specialist priority review, and no claim that this result is absent from all earlier literature.

### 2. Infinitely many exact blocks of every exponent

Define A_p(E)=prod_ell G_ell with G_ell=E(F_ell)[p^infinity], with its compact product topology.

For every n>=1 there are infinitely many ell with G_ell isomorphic to (Z/p^n)^2. In fact impose splitness in K and require the two CM components of Frobenius modulo p^(n+1) to lie in
    1+p^n*(Z/p)^*.
There are (p-1)^2 such diagonal pairs among phi(p^(n+1))^2 possible pairs over K, and this condition is stable under interchange of the lines by complex conjugation. Chebotarev over Q therefore gives natural density
    (1/2)*(p-1)^2/phi(p^(n+1))^2 = 1/(2*p^(2n)).
For these primes the two p-adic valuations of F-I are precisely n. The identity
    E(F_ell)[p^infinity] = ker(F-I on T_p(E) tensor Q_p/Z_p)
gives the claimed exact primary group, not just its reduction modulo p^n. This is a sufficient Frobenius condition; we do NOT need to characterize all primes with this group structure. Its positive density persists on deletion of any finite set.

Each G_ell is a finite abelian p-group, a sum of at most two cyclic groups, and there are countably many primes. Decomposing all the factors into cyclic factors, the preceding witnesses show that every cyclic order p^n occurs countably infinitely often. Consequently there is a noncanonical topological isomorphism
    A_p(E) ~= U_p := prod_(n>=1) (Z/p^n)^(N).
Here N denotes countably many copies, with the product topology, not a direct sum. This conclusion requires no Mordell–Weil rank assumption, no Selmer computation and no BSD.

### 3. Absorption theorem for any finitely generated closed subgroup

Theorem. For the A_p(E) just defined, and ANY closed topologically finitely generated subgroup H of A_p(E),
    A_p(E)/H ~= U_p ~= A_p(E)
as compact topological groups. In particular this applies to the closure of the primary diagonal reductions of any finitely generated subgroup of E(Q), including the zero subgroup.

Proof. Choose topological generators h_1,...,h_r of H. For each n use infinitely many distinct factors G_ell isomorphic to (Z/p^n)^2 supplied by Section 2, choosing an arbitrary identification of each with this finite group. The chosen n-sets are disjoint because they have different group exponents. The ordered r-tuple of images of h_i takes only finitely many values in the fixed group. Choose an infinite subsequence where it is constant, and pair those factors disjointly into countably many pairs. On each pair apply the continuous group automorphism (x,y)->(x,y-x), identifying the two factors by the chosen coordinates. For every generator the new second coordinate is zero. The same holds for all H by continuity, since the generators topologically generate H. Taking the product of these coordinatewise automorphisms, for all n simultaneously, is a continuous automorphism with continuous inverse. The product of second coordinates gives a direct factor B isomorphic to U_p, on which the transformed H is identically zero. Write the transformed ambient group as B times A', where A' is still a countable product of finite abelian p-groups, and transformed H lies in A'.

Thus the quotient is B times (A'/H). The dual of A' is a countable direct sum of finite cyclic p-groups. By exactness of Pontryagin duality for a closed subgroup of a compact abelian group, the dual of A'/H is a subgroup of this countable discrete group. No nonzero element can have infinite p-height in that subgroup: its image in the ambient direct sum has some nonzero finite coordinate, and hence is not in the intersection of p^k times the ambient group for all k. The second Prüfer theorem therefore makes the dual of A'/H a countable direct sum of finite cyclic p-groups. Dually A'/H is a countable product of finite cyclic p-groups. Multiplying it by B changes none of B's countably infinite multiplicities of cyclic orders. Rearrangement of the countable product coordinates gives the desired topological isomorphism. QED.

The result is stronger than an abstract equality of cardinalities, and does not rely on any independence of marked Frobenius translations. It concerns a single auxiliary prime p at a time; we do not assert this for a bad, inert, or dyadic auxiliary prime, or identify the full adelic quotient in the Angelakis–Stevenhagen paper. It also does not identify any preferred isomorphism, preserve prime labels, or preserve norm/height filtrations. A topological invariant of the unlabelled quotient alone cannot even distinguish the zero marked subgroup from a nonzero finitely generated one.

### 4. Constructive normal form of the embedded rank-two lattice

Now assume the full marked rank-two affine image from Section 1. At level n+1 impose the two exact Frobenius valuation conditions of Section 2, and additionally require the two marked translation columns modulo p^n to form an invertible matrix over Z/p^n. Conditional on the specified linear component, the two columns are uniform independent vectors modulo p^n because the entire translation subgroup is present. Invertibility is equivalent to invertibility mod p, whose fraction is (1-p^(-1))*(1-p^(-2)). The combined event is stable under affine conjugation: changing division points adds (F-I) times the changing vectors, which vanishes modulo p^n under this Frobenius condition, and changing the torsion basis preserves invertibility. It is also stable under complex conjugation. Chebotarev therefore gives the positive density
    (1-p^(-1))*(1-p^(-2))/(2*p^(2n)).
For each such ell the group G_ell is exactly (Z/p^n)^2 and the primary components of the reductions of P,Q form a basis. Indeed the finite-field Kummer criterion identifies E(F_ell)/p^n with E[p^n]/(F-I)E[p^n], and the exact exponent condition makes the natural map from G_ell onto this quotient an isomorphism. The marked columns are the images of the two generators under this isomorphism.

Write j:Z_p^2->A_p(E) for the continuous homomorphism taking (x,y) to the primary components of xP+yQ in every finite reduction. Each coordinate map is defined on Z_p^2 because the target is a finite p-group. The image is exactly the closure H_p of the integer-span images, by density of Z^2 and compactness. For every n choose one distinct witness ell_n from the event above. On this coordinate use the isomorphism from (Z/p^n)^2 that sends the standard basis to the two marked primary points. Thus with
    W=prod_(n>=1) (Z/p^n)^2,     B=prod_(ell not among ell_n) G_ell,
the ambient group becomes W times B and j(x)=(J(x), b(x)), where J(x)_n=x mod p^n. B is still isomorphic to U_p since for each n we removed only one of infinitely many exact-exponent witnesses. J is injective, so H_p is isomorphic to Z_p^2.

For each remaining ell choose an exponent p^m_ell annihilating G_ell (take m_ell=1 if it is trivial). Its coordinate of b factors through reduction modulo p^m_ell by a homomorphism f_ell:(Z/p^m_ell)^2->G_ell. Define the continuous homomorphism S:W->B by
    S(w)_ell=f_ell(w_(m_ell)).
It is continuous coordinate by coordinate and S(J(x))=b(x). The shear automorphism
    (w,z)->(w,z-S(w))
therefore carries H_p exactly to J(Z_p^2) times zero. Its inverse adds S(w). We have the explicit topological normal form of pairs
    (A_p(E),H_p) ~= (W times U_p, J(Z_p^2) times {0}).
This result is uniform in D and the chosen independent p-saturated pair subject to the stated image hypotheses. It is a noncanonical normal form, not a comparison of the original Frobenius-labelled systems. In particular even the unlabelled pair retains no curve-specific information within these hypotheses beyond its abstract rank-two structure.

For this saturated situation the quotient can also be exhibited without Prüfer's theorem. Define the continuous difference map
    Delta:W->W,   Delta(w)_n=w_n-(w_(n+1) mod p^n).
Its kernel is the compatible inverse limit J(Z_p^2). It is surjective: choose w_1 arbitrarily, then recursively choose w_(n+1) lifting w_n minus the prescribed Delta(w)_n. Since W is compact and Hausdorff, the induced bijection W/J(Z_p^2)->W is a homeomorphism. Combined with the shear it gives the explicit quotient A_p(E)/H_p ~= W times B ~= A_p(E). This uses the stronger marked witnesses but no abstract classification of arbitrary subgroups.

There are two further precise structural facts. H_p is pure in A_p(E), in the sense H_p intersect p^n A_p(E)=p^n H_p for every n: in the witness coordinate of exponent n, any j(x) in p^n A_p(E) has x=0 mod p^n. Conversely all p^n H_p lies in the intersection. Nevertheless the short exact sequence
    0 -> H_p -> A_p(E) -> A_p(E)/H_p -> 0
does NOT split in the category of compact topological abelian groups. A continuous retraction onto H_p~=Z_p^2 would vanish on the dense subgroup of finite-support elements of A_p(E), because those elements have finite order while H_p is torsion-free. Continuity would force that retraction to be zero everywhere, a contradiction. Thus purity and quotient absorption do not trivialize the embedding as a split extension. The rank remains detectable from the embedded lattice; it is erased only when forgetting that embedding, and its embedding normal form is universal in the sense above.

### 5. Exact finite anchor elimination

The same construction has a finite statement that may be useful for avoiding spurious cross-prime statistics. Let S be any nonempty finite set of good reduction primes different from p, and suppose p^m annihilates all their primary factors, with m>=1. Choose a marked exact-exponent witness ell outside S at level m, as in Section 4. Put A_S=prod_(v in S) G_v, and b_S:Z_p^2->A_S the marked map. It factors through f_S:(Z/p^m)^2->A_S. After identifying G_ell with (Z/p^m)^2 by the marked basis, the simultaneous image in A_S times G_ell is exactly {(f_S(x),x):x in (Z/p^m)^2}. The homomorphism
    (a,x)->a-f_S(x)
is surjective onto A_S and has precisely that graph as kernel. Hence
    (A_S times G_ell)/H_(S union {ell}) ~= A_S.
This is an exact elimination identity, not an independence approximation. It shows that even the finite unlabelled stationary quotient can be changed to any prescribed earlier ambient block by adding a single appropriately chosen reduction prime. The witness exists with positive density, but no bound on its least size relative to S or m has been proved here. The statement says nothing about the order-sensitive Euler product when the prime label of that additional witness is retained.

### 6. Handoff and limits

- Reused the earlier split CM linear and affine image theorems with their exact hypotheses. Derived the sufficient exact-exponent witness densities, proved the general quotient absorption theorem using duplicate finite coordinates and the classical Prüfer theorem, and gave the explicit marked-pair shear, difference-map quotient, purity, nonsplitting, and finite-anchor elimination.
- These results are independent of complex rank or full Sha finiteness. They require a good split auxiliary prime; the marked-pair parts additionally require the earlier p-saturation/full affine image. The quotient theorem requires only finite topological generation of H.
- Theoretical stage: no new numerical experiment, actual witness-prime search, full repository test suite, CAS verification or formal proof audit. The finite witness sets have positive Chebotarev density but there is no uniform effective estimate with n growing.
- Preliminary literature overlap recorded; universal adelic groups and countable p-group classification are already known. The candidate contribution is the specific absorption and marked-pair/anchor deduction for the labelled reduction system when labels are forgotten; its priority is unverified. It is not a new general theorem in Kummer theory or a claim that no earlier related result exists.
- Next: keep the actual prime labels and the norm filtration when investigating a global invariant, for example study a cutoff-dependent extension or weighted reduction character sum. Abstract primary-group isomorphism, finite-anchor elimination and characteristic-zero traces cannot supply the needed curve-dependent analytic estimate alone. No complex rank-two converse, bound on the central Euler product, or proof of BSD.


---

## HEAT-006. Exact labelled primary logarithmic quotient means and joint/local discrepancy

**Status:** Candidate — priority pending. The specific closed logarithmic moment and the cutoff-dependent diagonal/local comparison are recorded for specialist review. Standard Kummer, Chebotarëv, Smith and uniform prime-count ingredients are not claimed as new.

**Origin:** [theory-heat-labelled-primary-moments.md](theory-heat-labelled-primary-moments.md), developed from ce352ae5394657b648332d396c73a7af2d8ef3f5.

Continuation of theory-heat-primary-reduction-absorption.md at ce352ae5. Unlike the preceding abstract topological quotient, retain each reduction prime label. We compute an actual unconditional prime average of the logarithmic marked primary quotient for a fixed good split auxiliary prime. We then compare local quotients with the simultaneous quotient and identify which part of the mean is lost under diagonal aggregation. This is a result about reduction of marked rational subgroups, not a complex rank converse.

### 1. Hypotheses, sources and priority status

Let E=E_D:y^2=x^3-D^2*x over Q, D positive squarefree, K=Q(i), and fix p>=5 split in K with p not dividing 2D. Let P,Q be the two rational points with independent images in E(Q)/pE(Q), as in the earlier full split-prime-power Kummer image theorem in theory-rank-two-adelic-kummer-independence.md, Sections 1–2. We use its full affine image over K at every p-power level:
    Gal(K(E[p^n],p^(-n)P,p^(-n)Q)/K)
      = ((Z/p^n)^2)^2 semidirect ((Z/p^n)^*)^2.
This earlier result is an input, not reproved in this stage. We may mark the first r of these points, r=1 or 2, by projecting the full image. No assumption about the analytic rank, full Sha finiteness, or GRH.

For the uniform prime-count tail we use A. Akbary and V. Kumar Murty, Reduction mod p of Subgroups of the Mordell-Weil Group of an Elliptic Curve, https://www.cs.uleth.ca/~akbary/npr2.pdf, Lemma 2.1 and Proposition 2.2. The actual PDF text and zero-based pages 4 and 7 were inspected on 2026-12-09. Their Proposition 2.2 gives, for split prime powers p^k <= sqrt(X/log X), the bound
    #{ell<=X good: p^k divides #E(F_ell)}
      <<_K (k+1) X/(phi(p^k) log(X/p^(2k))).
Their estimates for reduction sizes and the normal order of prime divisors are relevant established literature. We use the uniform upper bound, not a new Brun–Titchmarsh theorem. Finitely many omitted primes have no effect.

Further overlap checked on 2026-12-09: T. Freiberg and P. Pollack, The Average of the First Invariant Factor for Reductions of CM Elliptic Curves mod p, IMRN 2015, DOI 10.1093/imrn/rnv027 (publisher abstract); F. Campagna and P. Stevenhagen, Cyclic reduction densities for elliptic curves, Research in Number Theory 9 (2023), DOI 10.1007/s40993-023-00463-9 (publisher abstract and displayed examples); P. Pollack, A Titchmarsh divisor problem for elliptic curves, Math. Proc. Cambridge Phil. Soc. 160 (2016), 167–189 (publisher abstract). Antonella Perucca, Reductions of elliptic curves, 4th Mini Symposium on Number Theory 2019, https://www.rnta.eu/4MSRNTA/Perucca-MSRNTA4.pdf (search excerpt, not a full PDF audit), describes earlier Haar-integral Kummer methods for reduction orders of marked points. Searching for fixed-primary reduction-index moments and random Kummer cokernels produced this substantial related literature. We do not claim novelty of Haar-integral methods, Smith normal form, Chebotarev, or average reduction-index research. Candidate contribution: the particular closed logarithmic moment below, with the explicit uniform tail and diagonal/local distinction. Priority remains pending. No exhaustive literature or formal proof audit.

### 2. The finite and limiting local model, including inert primes

Write G_ell=E(F_ell)[p^infinity] for rational good primes ell!=p, H_ell for the subgroup generated by the p-primary components of the r marked reductions, and
    d_p(ell)=log_p |G_ell/H_ell|,  a_p(ell)=log_p |G_ell|.
These are nonnegative integers and d_p<=a_p. Here a_p(ell) is a valuation of a group order, NOT the elliptic Frobenius coefficient.

At each finite level p^n the standard finite-field Kummer identification gives
    (G_ell/H_ell)/p^n(G_ell/H_ell)
       ~= coker([F-I | C] on (Z/p^n)^2),
where C contains the marked translation columns and F is torsion Frobenius. Indeed E(F_ell)/p^n E(F_ell) is identified with E[p^n]/(F-I)E[p^n] by division-point Frobenius differences. The prime-to-p part of E(F_ell) contributes zero; quotienting by the marked columns gives the displayed presentation. Thus the truncated length d_(p,n)(ell)=log_p |(G_ell/H_ell)/p^n| is a bounded conjugacy-invariant function of the finite affine image. Inverting Frobenius conventions gives the same cokernel type.

Condition on ell split in K. The full affine image says that F is uniformly diagonal on the two CM lines modulo p^n, with both entries independently uniform units, and C is independent uniform in the 2-by-r matrices. Chebotarev gives this exact conditional finite-level average, and split primes have density one half. Passing to the compatible Haar model over Z_p, write a,b for the valuations of the two entries of F-I. They are independent with
    Pr(a>=k)=1/((p-1)p^(k-1))  (k>=1), 
    Pr(a=0)=(p-2)/(p-1), Pr(a=k)=p^(-k) (k>=1).
Valuations equal to infinity have Haar probability zero. Multiplying unit factors out of the two diagonal columns does not change the cokernel, so the model presentation is [diag(p^a,p^b) | C].

We also account for the other half of the primes. In the affine representation over Q, complex conjugation interchanges the distinct split CM lines. Since the affine image over K is already full, the other coset consists of all anti-diagonal linear parts with arbitrary unit entries u,v and arbitrary translation columns. To see the latter, multiply one fixed affine coset representative by the full translation subgroup and by all the diagonal linear elements; every anti-diagonal linear part and every translation occurs. Haar on the coset makes u,v independent uniform units and makes C independent. The matrix F-I has unit off-diagonal entries and determinant 1-uv; elementary integral row/column operations identify its cokernel with a cyclic group of order p^a, where a=v_p(1-uv) has the same distribution as above. Conditional on F, the row transformation is invertible and preserves uniformity of each independent translation column. The quotient by the marked columns is therefore cyclic of length min(a,m), where m is the least valuation of r independent uniform p-adic integers. This agrees with finite-level calculations even when F-I is singular modulo p^n. All conjugacy-invariant finite averages may be computed on these cosets by Chebotarev over Q; no independent prime-to-prime random model is asserted.

### 3. Exact expectation from Smith minors

Let r=1 or 2. For a uniform row U in Z_p^r let m=v_p(U) be the minimum of its entry valuations. Then
    Pr(m>=k)=p^(-rk), Pr(m=j)=(1-p^(-r))*p^(-rj).
For a independent of this row valuation put
    s_r = E min(a,m)
        = sum_(k>=1) Pr(a>=k) Pr(m>=k)
        = p/((p-1)(p^(r+1)-1)).
This is exactly the inert-coset expected quotient length.

In the split model take independent rows U,V of C with minimum valuations m,n. Write U=p^m U_0, V=p^n V_0 with primitive rows. Conditional on the two minima the primitive rows are independent uniform on primitive vectors, and independent of a,b. The index of the image of the 2-by-(2+r) presentation is the valuation of its ideal of 2-by-2 minors by Smith normal form. Thus the quotient length is
    L = min(a+b, a+n, b+m, m+n+w),
where w is the least valuation of the 2-by-2 minors of [U_0;V_0], with w=infinity when r=1. The possibility that an actual row is identically zero has probability zero. The same formula can be derived by listing all minors of the two diagonal and r translation columns; it does not assert that a,b,m,n are independently distributed from unnormalized minors.

Factor row powers min(a,m) and min(b,n) from the presentation. If a<=m or b<=n there is a diagonal unit in one normalized row and a unit somewhere in the other normalized row, so a unit minor exists and no further length occurs. If a>m and b>n, the remaining length is min(a-m,b-n,w). Hence
    L = min(a,m)+min(b,n)+min((a-m)_+,(b-n)_+,w).
Here x_+=max(x,0). By sending the first primitive row to (1,0,...,0) under a GL_r(Z_p) column transformation, the condition w>=k requires that the second primitive row modulo p^k be a unit scalar multiple of the first. Its probability is
    D_r(k)=phi(p^k)/(p^(rk)-p^(r(k-1)))
          =(p-1)/(p^r-1) * p^(-(r-1)(k-1)), k>=1.
For r=1 this is 1, exactly as required. The conditional probability is constant for every first primitive row.

Put T_r=E p^(-m)=(1-p^(-r))/(1-p^(-(r+1)))=p(p^r-1)/(p^(r+1)-1).
For k>=1,
    Pr(a-m>=k)=p^(1-k)*T_r/(p-1).
The two rows/minima and two diagonal valuations are independent and the primitive-vector dependence probability is as above. Summing the tail of the third nonnegative length term gives
    e_r = sum_(k>=1) [p^(1-k)*T_r/(p-1)]^2 * D_r(k)
        = p^(r+3)*(p^r-1)/((p-1)*(p^(r+1)-1)^3).
All terms are nonnegative, so there is no conditional rearrangement of an infinite series. The split expected length is 2s_r+e_r. Averaging the two cosets with weights one half gives the claimed exact Haar mean
    mu_(p,r) = (3*s_r+e_r)/2.                              (1)
For r=2, e_r simplifies to p^5*(p+1)/(p^3-1)^3. For r=0, meaning no marked points, compute instead directly from the valuations: E a=sum_(k>=1)Pr(a>=k)=p/(p-1)^2, so the full Haar mean of a_p is
    mu_(p,0)=3p/(2(p-1)^2).                               (2)
No claim about the full distribution of rational-point ranks is made. The integer r counts the marked points, not necessarily the full algebraic rank of the curve. Formula (1) is conditional on the specified full image, already proved in earlier notes for the stated split saturated setting.

### 4. Upgrade finite densities to the actual prime mean

This step is essential: a Haar integral by itself need not give the average of an unbounded statistic over actual rational primes.

Let A(ell)=a_p(ell). Write pi(X) for the number of rational primes <=X. Fix p. Proposition 2.2 of Akbary–Murty, for p^k<=X^(1/4) and sufficiently large X, yields uniformly
    #{ell<=X good : A(ell)>=k}/pi(X) <= C_p (k+1)p^(-k),
by the prime number theorem, phi(p^k)=(p-1)p^(k-1), and log(X/p^(2k))>= (log X)/2. Define k_X=floor(log_p X /4). Hasse gives A(ell)<=log_p((sqrt X+1)^2)=O_p(log X). For k>k_X, use monotonicity of the tail count at k_X, rather than incorrectly applying a small-modulus estimate to arbitrary p^k. Thus
    sum_(k>k_X) #{ell<=X : A(ell)>=k}/pi(X)
       = O_p(log X * (k_X+1)p^(-k_X)) = o(1).
For any fixed N the sum of tails from k=N+1 to k_X is bounded by C_p sum_(k>N)(k+1)p^(-k), which tends to zero as N grows. It follows that
    lim_(N->infty) limsup_(X->infty) (1/pi(X)) sum_(ell<=X) (A(ell)-N)_+ = 0.      (3)
This also holds for the truncation error of the marked quotient: if its at most two cyclic elementary divisors have exponents t_1,t_2 (allowing zeros), then
    0 <= d_p(ell)-d_(p,N)(ell)
       = (t_1-N)_+ + (t_2-N)_+ <= (A(ell)-N)_+.
If both exponents exceed N, their sum of excesses is at most total length minus N; if only one exceeds N the same inequality holds; otherwise the difference is zero. The length is at most A(ell). This is a uniform-integrability estimate, not an effective Chebotarev claim at a growing extension level.

At fixed N finite Chebotarev identifies the prime average of d_(p,N) with its finite Haar-model expectation, including both cosets. As N grows these expectations tend monotonically to (1) by the Smith calculation (or by the integrable linear valuation bound). Combining with (3), first letting X grow for fixed N and then N grow, gives the unconditional theorem
    lim_(X->infty) (1/pi(X)) sum_(ell<=X good,ell!=p) d_p(ell) = mu_(p,r).         (4)
The same argument without marked columns proves the actual prime mean (2) for A(ell). This proves existence and the precise rational limit for the logarithmic statistic, not for the unbounded cardinality |G_ell/H_ell| itself. The latter requires stronger uniform tail estimates; its formal finite-level moments cannot be interchanged with prime averages by this argument.

For the two marked-point fixtures under the earlier p-saturation certificates:
    E34, p=5: split mean = 28595/953312, inert mean=5/496,
               full mean = 38205/1906624 ~= 0.0200380358162.
    E210,p=13: split mean=7823335/5295012768, inert mean=13/26352,
                full mean=10435477/10590025536 ~= 0.000985406217.
These are theoretical prime limits, not empirical estimates from a finite list of primes. No new saturation check was executed in this stage. For the unmarked group the full means are respectively 15/32 and 13/96. Neither mean involves L''(E,1).

### 5. The labelled local sum differs from the joint diagonal quotient

Retain S(X) of good primes <=X different from p, A_X=prod_(ell in S(X)) G_ell, and H_X the image of the same diagonal marked Z_p^r map. Let
    B_p(X)=log_p |A_X/H_X|, 
    D_p(X)=sum_(ell in S(X)) d_p(ell).
The local quotients and joint quotient are not interchangeable. The exponent of A_X is a power of p no larger than (sqrt X+1)^2 by Hasse: each primary factor has order at most that number and the lcm of p-powers is their maximum. Hence H_X, generated by r elements, has order at most ((sqrt X+1)^2)^r. Thus
    0 <= log_p |H_X| <= 2r log_p(sqrt X+1)=O_(p,r)(log X).
Consequently
    B_p(X)=sum_ell A(ell) - log_p |H_X|,
    B_p(X)/pi(X) -> mu_(p,0),
while by (4)
    D_p(X)/pi(X) -> mu_(p,r).
This shows explicitly that even the cutoff-dependent diagonal quotient length has a leading average independent of the marked subgroup. Only its subleading term records the joint image index.

On the other hand the quotient of the product of the local marked subgroups by the diagonal image has length
    log_p |(prod_ell H_ell)/H_X|
        = B_p(X)-D_p(X)
        = sum_ell log_p |H_ell| - log_p |H_X|.
It satisfies the exact asymptotic
    (B_p(X)-D_p(X))/pi(X) -> mu_(p,0)-mu_(p,r).             (5)
This invariant quantifies the difference between independent local choices and one common global marked combination. The leading constant for each fixed p and r is universal within the assumed full-image family. It can distinguish the number of marked independent generators but it is not curve-specific enough to recover the unknown complex rank. No effective rate for the o(pi(X)) terms, no precise asymptotic for the O(log X) joint image term, and no all-p sum is asserted. In particular no passage with p depending on X or correlated Frobenius angles follows from this theorem. Such information, or a new coupling with the complex L-function, remains necessary.

### 6. Exact finite model replay

The companion heat-labelled-kummer-moment-check.mjs exhaustively enumerates two independent rows modulo p^N for p=3,5, N=1,2 and r=1,2, weighted by the exact diagonal valuation distribution truncated at N. Here p=3 is merely a finite algebraic model, NOT an application of the split-prime theorem for an actual CM curve. The split quotient length is computed by the 2-by-2 minor formula independently of the probabilistic tail calculation; the cyclic length is checked too. In the comparison formula the tail of a at k is unchanged for k<=N; E p^(-m) in the extra-term tail is replaced by the finite sum over 0<=m<=N-k. This is because a-m>=k forces m<=N-k in the truncated model. The primitive dependence probabilities still apply at the required precision since k<=N-m and k<=N-n. For the rank-one model the determinant term is omitted (represented by valuation 2N, which never cuts the length). Zero row valuations may be capped at N without changing the presented quotient. The expectation uses rational BigInt arithmetic, with exact bounded integer enumeration sums.

Executed PASS for eight configurations, including 390625 matrices at p=5,N=2,r=2. At that setting the truncated split mean is 292881/9765625, and the inert mean is 63/6250. At p=5,N=1,r=2 the means are 37/1250 and 1/100. These are exact checks of the finite model and truncation identities; they do not establish an actual prime asymptotic by testing. The prime asymptotic is proved in Section 4 with the external uniform bound. The script also emits the exact limits of (1) at p=5 and p=13. No actual reduction-prime search, full repository suite, external CAS or formal proof checker was run.

### 7. Handoff and limits

- Proved the exact local primary logarithmic moment formula using Smith minors in both Frobenius cosets. Controlled unbounded valuation tails using Akbary–Murty Proposition 2.2, and proved the actual unconditional prime mean. Derived the joint/local discrepancy formula.
- Recorded the previous full affine-image and saturation hypotheses; no new general Kummer theorem. Verified eight finite model configurations, not curve-rank experiments.
- This is a potential contribution to reduction statistics. Earlier work on reduction index, Haar Kummer integrals and average invariant factors was located; priority for the specific formula and joint/local distinction is unverified. Full external proof and priority audits remain pending.
- The result shows the limitation of the simple weighted-by-cutoff arithmetic filtration: its leading diagonal quotient mean discards the rank, and the local moment is universal under full image. It supplies no analytic central-order estimate. A new weighted statistic must preserve correlations with the archimedean Frobenius angles, and proving a genuinely order-sensitive coupling remains open. Do not equate local finite-image independence with uniform prime-angle cancellation. No rank-two converse, RH, full Sha theorem, or BSD proof.


---

## HEAT-007. Marked primary quotient generating function and conditional CM-angle mixture

**Status:** Candidate — priority pending. The finite-level angular independence theorem is known and excluded from the originality claim. The particular exact generating law, prime-tail deduction and mixed-moment formulas are collected for review.

**Origin:** [theory-heat-labelled-kummer-angle-law.md](theory-heat-labelled-kummer-angle-law.md), developed from 7af2e5728015ba30870f71a01fc34759524f861a.

Continuation of theory-heat-labelled-primary-moments.md at 7af2e572. We test the proposed joint statistic of the marked primary quotient and the archimedean Frobenius angle. The result is a closed probability generating function, an actual-prime exponential integrability bound, and a conditional-on-splitting angular independence theorem. This identifies a precise limitation of ordinary mixed moments: their correlation comes entirely from the common CM splitting type. It does not rule out finer prime-scale correlations or prove a complex rank converse.

### 1. Inputs and literature status

Retain E=E_D:y^2=x^3-D^2*x over Q with CM by K=Q(i), and a good split auxiliary prime p>=5, p not dividing 2D. Mark r=1 or 2 of the two rational points satisfying the full split affine Kummer-image hypotheses in theory-rank-two-adelic-kummer-independence.md. For several auxiliary primes require the stated joint full-image hypotheses of that note at each one. The earlier theorem supplies the full product image over K at every FIXED finite collection of prime-power levels. We do not rerun its proof or the saturation certificates. No analytic-rank premise or GRH.

Actual literature checked on 2026-12-09:

- F. Fité and A. V. Sutherland, Sato–Tate distributions of twists of y^2=x^5-x and y^2=x^6+1, Algebra & Number Theory 8 (2014), 543–585, DOI 10.2140/ant.2014.8.543, https://msp.org/ant/2014/8-3/ant-v8-n3-p02-p.pdf . Proposition 3.6 and Corollary 3.8, printed pp.558–559 (PDF zero-based indices 17,18 visually inspected), give angular equidistribution for a CM elliptic curve over a field containing its CM field in EACH Frobenius conjugacy class of an arbitrary finite Galois extension. This is precisely the finite-level angular independence needed here and is known literature, not a new theorem of this project. In particular there is no need to assume Artin holomorphy or GRH.
- A. Akbary and V. Kumar Murty, Reduction mod p of Subgroups of the Mordell-Weil Group of an Elliptic Curve, International Journal of Number Theory 5 (2009), 465–487, DOI 10.1142/S1793042109002225, https://www.cs.uleth.ca/~akbary/npr.pdf . Proposition 2.2, manuscript p.8 (PDF index 7 visually inspected), bounds divisibility of the reduction order uniformly for small moduli; Proposition 2.3 is a weaker lattice-count bound. Below we give the elementary Gaussian-integer count directly for all large moduli, so we need not interpret whether the cutoff in Proposition 2.2 is part of the wording of Proposition 2.3.
- D. Lombardo and A. Perucca, Reductions of points on algebraic groups, published online 2019, https://www.cambridge.org/core/journals/journal-of-the-institute-of-mathematics-of-jussieu/article/abs/reductions-of-points-on-algebraic-groups/5D269C56C86C1D9DBE27712ADB4DA050 (actual abstract checked); F. Campagna and P. Stevenhagen, Cyclic reduction densities for elliptic curves, DOI 10.1007/s40993-023-00463-9 (actual abstract checked). The established literature includes Kummer Haar integrals and reduction-density laws. The former concerns the order of the reduction of a point and the latter cyclicity of the group, not a verified priority exclusion for our marked-quotient generating function. No full proof or priority audit of these articles was performed.
- Searches included "CM elliptic curve joint Sato Tate Chebotarev equidistribution Frobenius conjugacy class finite Galois extension Hecke characters", "elliptic curve reduction subgroup index Kummer probability generating function distribution valuations CM Perucca Lombardo index", and variants. Candidate contribution: the particular closed marked-quotient generating function, its upgrade to exponential moments over primes, and their joint conditional angular law. The finite-level angle theorem, Smith calculation method, Chebotarev, and elementary CM norm estimates are established ingredients. No claim that this combination or formulas are absent from all earlier work.

### 2. Exact generating functions in the two CM components

Use the preceding note's notations
    G_ell=E(F_ell)[p^infinity],
    H_ell= subgroup generated by the r primary marked reductions,
    d(ell)=log_p |G_ell/H_ell|, A(ell)=log_p |G_ell|.
Ignore the finitely many bad primes and p. For split primes the Haar model is the cokernel of [diag(p^a,p^b)|C], with a,b independent valuations of uniform units minus 1, and independent uniform 2-by-r translation matrix C. For inert primes the same model reduces to a cyclic quotient of length min(a,m), m the minimum valuation of a uniform row of length r. These are the two finite-field Kummer/Frobenius cosets proved in the preceding note; its argument using the anti-diagonal linear parts applies at every fixed finite level.

Let m,n be the two independent row minima in the split case and w the least valuation of the two-by-two minors of the two primitive rows after extracting p^m and p^n. Put w=infinity for r=1. Recall the exact Smith-length identity
    L = min(a,m)+min(b,n)+J,
    J = min((a-m)_+,(b-n)_+,w).
The primitive-row dependence probability is
    Pr(w>=k | m,n) = D_r(k)
          = (p-1)/(p^r-1) * p^(-(r-1)(k-1)), k>=1,
independent of m,n and of a,b. Indeed after a GL_r change of columns sending the first primitive row to the first coordinate vector, the second primitive row must be a unit scalar multiple modulo p^k of that vector. These formulas are reused from the preceding proof.

For complex z initially with |z|<=1, write
    c=p^(-(r+1)), B=(p-1)*p^r,
    I(z)=E z^min(a,m).
Use the finite identity z^u=1+(z-1)*sum_(k=1)^u z^(k-1) for nonnegative integer u, including z=0 with 0^0=1. Absolute convergence and the tail probabilities
    Pr(a>=k)=p^(1-k)/(p-1), Pr(m>=k)=p^(-rk)
give
    I(z) = 1 + (z-1)/(B*(1-c*z)).                         (1)
This is the inert probability generating function.

Put S(z)=E z^L for the split case. Expand z^J by the same finite identity, multiply by z^min(a,m)+min(b,n), and take expectation (the exponent here is the sum of the two minima). More explicitly,
    S(z)=I(z)^2+(z-1)*sum_(k>=1) z^(k-1) D_r(k) F_k(z)^2,
    F_k(z)=E[z^min(a,m) 1_(a-m>=k)].
On the event a-m>=k, min(a,m)=m, so
    F_k(z)=p^(1-k)/(p-1) * (1-p^(-r))/(1-c*z).
Substitution and a geometric sum yield the exact closed law
    S(z) = I(z)^2
            +(z-1)*(p^r-1)/((p-1)*p^(2r)*(1-c*z)^3).       (2)
For clarity the term preceding the sum is I(z)^2, not the generating function of independent prime reductions: it comes from the independent two rows in one Haar model. The same derivation works for all |z|<p^(r+1), by absolute convergence. For real 1<=z<p^(r+1) the expansion has nonnegative summands and its geometric series is finite, then domination by the real radius gives the complex result. No analytic continuation of a probability series beyond its convergence radius is claimed.

The full Haar law is the half-and-half mixture (S+I)/2. Differentiating at 1 recovers the earlier exact means
    s=I'(1)=p/((p-1)*(p^(r+1)-1)),
    e=p^(r+3)*(p^r-1)/((p-1)*(p^(r+1)-1)^3),
    S'(1)=2s+e, mu=(3s+e)/2.
For example at r=2,p=5 the probabilities of zero defect in the inert and split components are respectively 99/100 and 1941/2000, giving full probability 3921/4000. At r=2,p=13 they are 2027/2028 and 315901/316368, giving 632113/632736. These formulas describe a fixed auxiliary prime and marked rank, not the distribution of analytic ranks.

### 3. Uniform control of exponential moments over actual primes

The finite Haar model alone does not justify passage to a prime mean of an unbounded statistic. We strengthen the earlier logarithmic uniform-integrability proof.

For each fixed p as above let T_X(k)=# {ell<=X good,ell!=p : A(ell)>=k}/pi(X). Proposition 2.2 of Akbary–Murty, with modulus p^k, gives
    T_X(k) <<_p (k+1)p^(-k)
uniformly for p^k<=X^(1/4) and sufficiently large X, by the prime number theorem and log(X/p^(2k)) >= (log X)/2. For the other k we use a direct lattice count.

If ell splits in K, an elliptic Frobenius eigenvalue is a Gaussian integer pi with norm ell, and #E(F_ell)=Norm(1-pi). This is the CM Hecke-character description for the fixed curve, including its finite twist. Write p=mathfrak p*bar mathfrak p as ideals. If p^k divides the order then for some a,b>=0, a+b=k,
    pi-1 in mathfrak p^a * bar mathfrak p^b.
Since Z[i] is principal, the indicated ideal is generated by a complex integer of absolute value p^(k/2). Hence pi=1+u*gamma with nonzero Gaussian integer gamma, |gamma|<=(sqrt X+1)/p^(k/2). The number of such gamma is zero if this radius is less than one, and O(radius^2) otherwise, by the elementary disk lattice count. Thus there are O(X/p^k) possibilities for each a,b. Counting possible eigenvalues overcounts rational primes harmlessly. For inert primes a_ell=0 and #E(F_ell)=ell+1, so at most floor((X+1)/p^k) positive integers ell can meet the condition, also O(X/p^k). This proves, for ALL k>=1,
    T_X(k) <<_p (k+1) (log X) p^(-k)
for large X. There is no uniform prime-angle or Chebotarev estimate hidden in this bound.

Fix real R with 1<R<p, and k_X=floor(log_p X /4). The identity for R^A and the preceding estimates give
    limsup_(X->infty) sum_(k>N) R^(k-1) T_X(k)
       <<_p,R sum_(k>N) (k+1)(R/p)^k.
Indeed for N<k<=k_X use the small-modulus estimate, and for k>k_X use the all-modulus bound and sum a geometric tail of size O(log X*(k_X+1)*(R/p)^k_X)=o(1). The right side tends to zero as N grows. Also R^N T_X(N+1) has limsup tending to zero. Since
    E_X[R^A 1_(A>N)] = R^N T_X(N+1)
                         +(R-1)*sum_(k>N) R^(k-1) T_X(k)
where E_X denotes empirical average over the primes counted (divided by pi(X)), this proves uniform integrability of R^A as X tends to infinity. In particular all polynomial moments of A and d<=A are uniformly integrable. This is stronger than the earlier proof for d alone, but it does not reach the full Haar radius p^(r+1) for exponential moments of d.

Let d_N=log_p|(G_ell/H_ell)/p^N|, a bounded conjugacy-invariant statistic of the p^N affine representation. Then d_N=d whenever A<=N. For any |z|<p choose max(1,|z|)<R<p. The difference z^d-z^d_N is bounded in absolute value by 2 R^A 1_(A>N). Consequently all the finite-level generating-function averages converge to the true prime averages as N->infinity after X->infinity, also after multiplication by any bounded angular test. We have not proved an actual-prime exponential moment for |z|>=p, even though (1),(2) describe a Haar distribution with a larger radius.

### 4. Conditional angular independence and the exact joint law

Write x_ell=a_ell/sqrt(ell), and let
    M(f)=(1/pi)*integral_0^pi f(2 cos theta) dtheta
for bounded continuous f on [-2,2]; this is the CM arcsine expectation. At good inert primes x_ell=0 identically. At split primes, use Fité–Sutherland Corollary 3.8 with base F=K and extension F'=the finite p^N Kummer field. Almost all prime ideals of K counted by norm are degree one over Q: the degree-two prime ideals have norm ell^2, so their count is O(sqrt X), negligible relative to pi(X). For split rational primes each gives two degree-one ideals. The normalized rational trace and the quotient statistic are the same for the two ideals (the Frobenius conjugacy classes over K are exchanged by the involution over Q). This makes the conditional split-rational average exactly the same limit as the prime-ideal average. The normalized trace in the source is the negative of x in one convention; the symmetric arcsine law is unchanged.

At every fixed finite level the quotient statistic is constant on conjugacy classes. Applying the known angular equidistribution on each class and finite Chebotarev yields a product expectation conditional on splitness. For inert primes use only the finite coset Chebotarev average and x=0. Section 3 now removes the truncation, and monotone or dominated convergence in the Haar model gives the unconditional formula, for |z|<p:
    lim_(X->infty) 1/pi(X) sum_(ell<=X good,ell!=p)
                    f(x_ell) z^d(ell)
        = (1/2) M(f) S(z) + (1/2) f(0) I(z).              (3)
In the Haar passage one may use R^A, with finite expectation for R<p by the geometric unit-valuation law. There is no growing-level angular equidistribution assertion. The actual-prime distribution of d and x is therefore the stated mixture. In particular the distribution of d alone has generating function (I+S)/2 for |z|<p. All individual defect-level probabilities follow as well: for each d=j the difference of the bounded indicators for d_N=j and d=j is supported on A>N, whose prime density tends to zero. Apply the same class argument. This establishes weak convergence on the countable defect levels and compact angular interval, not merely convergence of the first mixed moment.

For several FIXED distinct good split auxiliary primes p_i, all satisfying the earlier joint full affine-image theorem with the marked points, replace F' by the finite compositum. The conditional linear/translation distributions over K are a product by that theorem. The inert coset over Q is one fixed representative times the full product subgroup over K, so also has product Haar law conditional on inertness. This is a common splitting type, not independently chosen at each p_i. At fixed finite levels, repeat the class argument. With |z_i|<=1 the truncation errors are bounded by a constant times the union of events A_i>N. Thus
    lim E_X[f(x_ell) prod_i z_i^d_i(ell)]
       = (1/2) M(f) prod_i S_i(z_i)
          +(1/2) f(0) prod_i I_i(z_i).                     (4)
It also holds for all polynomial functions of the defect vector in place of its bounded generating test: the uniform higher moments of each A_i, Hölder's inequality and a union-tail cutoff give uniform integrability of every fixed product of powers. The same argument applies to conditional moments by inserting the split/inert indicator. No formula with an increasing set of p_i, or an unrestricted product of unbounded generating tests, is asserted.

### 5. Exact correlations and what they exclude

From the arcsine moments M(x)=0, M(x^2)=2 and the inert atom at zero, E x=0 and E x^2=1. With s,e as in Section 2, the split mean of d is 2s+e and the inert mean is s. Therefore in the actual prime-mean limit
    Cov(d,x)=0,
    Cov(d,x^2)=(s+e)/2.
For r=2,p=5 the latter equals 18985/1906624, and for p=13 it is 5211193/10590025536. This nonzero correlation is entirely the between-component effect, not a within-component coupling to the angle. If d^circ=d-E_Haar[d | splitting type], with the conditional expectations just computed, then
    lim E_X[d^circ f(x_ell)] = 0
for every continuous f. More generally any centered polynomial of the fixed finite defect vector within each component has vanishing mixed moment against f. For two distinct auxiliary primes p_i,p_j with the joint-image hypotheses, their exact covariance is
    Cov(d_i,d_j)=((s_i+e_i)*(s_j+e_j))/4.
The conditional covariance in either component is zero. These statements follow directly from the product law, not an independence assumption about actual primes.

In particular for positive angular Fourier modes T_m(x/2), the Chebyshev polynomials with T_m(cos theta)=cos(m theta), the split expectation vanishes for m>=1. Before centering the whole mixed moment E[d*T_m(x/2)] is (s/2)*cos(m*pi/2); after conditional centering it is zero. This quantifies exactly which common splitting bias must be removed.

Even knowing these limiting laws for every fixed finite collection of auxiliary primes gives no estimate of the central complex order. As a basic scale check let b_ell be any of the centered mixed tests above, so B(X)=sum_(ell<=X) b_ell=o(X/log X). Partial summation gives sum_(ell<=X) b_ell/ell=o(log log X), by splitting off a fixed initial interval and using |B(t)|<=epsilon*t/log t for sufficiently large t. But the first prime-power terms at the complex elliptic central point s=1 involve x_ell/sqrt(ell), not x_ell/ell. At that weight the same estimate supplies only o(sqrt X/log X), far larger than a logarithmic central-order term. The central analytic problem therefore cannot be solved by substituting the mean-zero assertion at a stronger weight or interchanging the limits in auxiliary p, conductor and prime cutoff. This leaves finer cancellation, exceptional zeros and central-scale secondary terms open. No lower bound on the analytic heat energy or upper bound on the original Euler product follows.

### 6. Exact replay, register and handoff

The new script heat-labelled-kummer-generating-check.mjs independently enumerates weighted Smith-minor histograms over Z/p^N for p=3,5, N=1,2, r=1,2. The p=3 case is an algebraic model only, not a split CM application. With valuation cap N the inert polynomial is the finite tail sum in (1). For the split correction the sum in (2) is truncated to k<=N; the factor E[z^m p^(-m)] in F_k is replaced by the sum of its geometric row masses for 0<=m<=N-k. The primitive dependence formula remains valid at the required precision since k<=N-m and k<=N-n. Thus the finite polynomial has degree <=2N. Exact rational comparison at z=0,1,...,2N proves equality of the two computed polynomials, not just of their means.

Executed PASS for eight configurations, 32 polynomial evaluation points across them, each checking both split and inert laws. Largest enumeration p=5,N=2,r=2: 390625 row pairs. Its split histogram numerators are (151640625,4533000,76030,344,1) over 156250000, and its inert histogram is (12375,124,1) over 12500. The script emits the exact Haar zero-defect probabilities and angle covariances above. This is a finite-model algebraic test, not a numerical experiment with actual prime angles or proof of a prime limit; those limits follow from Sections 3–4. No new numerical curve saturation check, full repository suite, external CAS or proof-assistant verification.

Added as HEAT-007 to ORIGINAL-PROOFS.md with priority pending. The published conditional angular independence is explicitly excluded from the novelty claim. Candidate contribution is the specialized exact generating law, uniform prime exponential-tail deduction and joint mixture/covariance formulas; no comprehensive priority audit or external proof review. This theoretical stage shows a limitation of the fixed-auxiliary-prime mixed-moment strategy. Next research test should concern genuinely central-weight secondary terms, not another ordinary moment or a restatement of the desired L'' nonvanishing. No proof of analytic rank equality, RH or BSD.


---

## Historical audit backlog (not yet classified result by result)

Each item is an immutable source note. A heading or filename alone does not establish novelty or validity. Review each note's actual theorems, assumptions, and references before adding additional independent proof entries. A note may contain multiple results; add separate stable IDs if appropriate.

- [theory-constructive-companion-all-factors.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-constructive-companion-all-factors.md)
- [theory-constructive-companion-monsky-reduction.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-constructive-companion-monsky-reduction.md)
- [theory-constructive-family-cm-quotient-obstruction.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-constructive-family-cm-quotient-obstruction.md)
- [theory-constructive-family-generic-basis.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-constructive-family-generic-basis.md)
- [theory-constructive-family-graph-specialization.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-constructive-family-graph-specialization.md)
- [theory-constructive-family-prime-specialization.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-constructive-family-prime-specialization.md)
- [theory-constructive-family-reparametrization-obstruction.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-constructive-family-reparametrization-obstruction.md)
- [theory-constructive-genus-one-complementary-form.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-constructive-genus-one-complementary-form.md)
- [theory-constructive-genus-one-denominator-sequence.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-constructive-genus-one-denominator-sequence.md)
- [theory-constructive-genus-one-disjoint-support.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-constructive-genus-one-disjoint-support.md)
- [theory-constructive-genus-one-generic-and-small-support.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-constructive-genus-one-generic-and-small-support.md)
- [theory-constructive-genus-one-governing-character-descent.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-constructive-genus-one-governing-character-descent.md)
- [theory-constructive-genus-one-governing-field.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-constructive-genus-one-governing-field.md)
- [theory-constructive-genus-one-odd-primitive-factors.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-constructive-genus-one-odd-primitive-factors.md)
- [theory-constructive-genus-one-paired-support.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-constructive-genus-one-paired-support.md)
- [theory-constructive-genus-one-parameter.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-constructive-genus-one-parameter.md)
- [theory-constructive-genus-one-prime-index.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-constructive-genus-one-prime-index.md)
- [theory-constructive-genus-one-semiprime-progression.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-constructive-genus-one-semiprime-progression.md)
- [theory-constructive-genus-three-analytic-rank.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-constructive-genus-three-analytic-rank.md)
- [theory-constructive-genus-three-central-model-transfer.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-constructive-genus-three-central-model-transfer.md)
- [theory-constructive-genus-three-cm-class-bound.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-constructive-genus-three-cm-class-bound.md)
- [theory-constructive-genus-three-cm-class-character.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-constructive-genus-three-cm-class-character.md)
- [theory-constructive-genus-three-cm-class-selmer.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-constructive-genus-three-cm-class-selmer.md)
- [theory-constructive-genus-three-cm-fixed-class-number.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-constructive-genus-three-cm-fixed-class-number.md)
- [theory-constructive-genus-three-cm-local-logarithm.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-constructive-genus-three-cm-local-logarithm.md)
- [theory-constructive-genus-three-cm-prime-averages.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-constructive-genus-three-cm-prime-averages.md)
- [theory-constructive-genus-three-cm-reflection.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-constructive-genus-three-cm-reflection.md)
- [theory-constructive-genus-three-coupled-norm-type-ii.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-constructive-genus-three-coupled-norm-type-ii.md)
- [theory-constructive-genus-three-cross-twist-decorrelation.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-constructive-genus-three-cross-twist-decorrelation.md)
- [theory-constructive-genus-three-eisenstein-type-ii.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-constructive-genus-three-eisenstein-type-ii.md)
- [theory-constructive-genus-three-exact-rank-two.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-constructive-genus-three-exact-rank-two.md)
- [theory-constructive-genus-three-explicit-formula-criterion.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-constructive-genus-three-explicit-formula-criterion.md)
- [theory-constructive-genus-three-gaussian-differencing.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-constructive-genus-three-gaussian-differencing.md)
- [theory-constructive-genus-three-joint-divisor-lattices.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-constructive-genus-three-joint-divisor-lattices.md)
- [theory-constructive-genus-three-local-conditioning.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-constructive-genus-three-local-conditioning.md)
- [theory-constructive-genus-three-mean-euler-product.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-constructive-genus-three-mean-euler-product.md)
- [theory-constructive-genus-three-one-quadratic.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-constructive-genus-three-one-quadratic.md)
- [theory-constructive-genus-three-padic-jet-compression.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-constructive-genus-three-padic-jet-compression.md)
- [theory-constructive-genus-three-padic-jet.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-constructive-genus-three-padic-jet.md)
- [theory-constructive-genus-three-padic-regulator.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-constructive-genus-three-padic-regulator.md)
- [theory-constructive-genus-three-primitive-gaussian-transfer.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-constructive-genus-three-primitive-gaussian-transfer.md)
- [theory-constructive-genus-three-projective-fourier.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-constructive-genus-three-projective-fourier.md)
- [theory-constructive-genus-three-rare-set-transfer.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-constructive-genus-three-rare-set-transfer.md)
- [theory-constructive-genus-three-squarefree-kernel-transfer.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-constructive-genus-three-squarefree-kernel-transfer.md)
- [theory-constructive-genus-two-four-gluing-obstruction.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-constructive-genus-two-four-gluing-obstruction.md)
- [theory-constructive-genus-two-odd-gluing-obstruction.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-constructive-genus-two-odd-gluing-obstruction.md)
- [theory-constructive-genus-two-uniform-gluing-obstruction.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-constructive-genus-two-uniform-gluing-obstruction.md)
- [theory-constructive-local-symbol-limit.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-constructive-local-symbol-limit.md)
- [theory-constructive-rank-two-family.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-constructive-rank-two-family.md)
- [theory-rank-two-archimedean-reconstruction.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-archimedean-reconstruction.md)
- [theory-rank-two-atkin-lehner-positivity-obstruction.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-atkin-lehner-positivity-obstruction.md)
- [theory-rank-two-augmentation-gluing.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-augmentation-gluing.md)
- [theory-rank-two-auxiliary-field.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-auxiliary-field.md)
- [theory-rank-two-auxiliary-log-bdp.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-auxiliary-log-bdp.md)
- [theory-rank-two-auxiliary-mixed-height.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-auxiliary-mixed-height.md)
- [theory-rank-two-auxiliary-sha-vanishing.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-auxiliary-sha-vanishing.md)
- [theory-rank-two-binary-selmer-cubes.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-binary-selmer-cubes.md)
- [theory-rank-two-brauer-cubes.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-brauer-cubes.md)
- [theory-rank-two-canonical-quotient.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-canonical-quotient.md)
- [theory-rank-two-cassels-stable-cubes.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-cassels-stable-cubes.md)
- [theory-rank-two-cm-plane-control.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-cm-plane-control.md)
- [theory-rank-two-common-multiplier-genus.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-common-multiplier-genus.md)
- [theory-rank-two-complex-cyclotomic-rigidity.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-complex-cyclotomic-rigidity.md)
- [theory-rank-two-converse-fine-line-determinant.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-converse-fine-line-determinant.md)
- [theory-rank-two-cyclotomic-moments.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-cyclotomic-moments.md)
- [theory-rank-two-cyclotomic-rigidity.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-cyclotomic-rigidity.md)
- [theory-rank-two-derived-heegner-congruences.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-derived-heegner-congruences.md)
- [theory-rank-two-dyadic-bernardi-certificate.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-dyadic-bernardi-certificate.md)
- [theory-rank-two-exact-anticyclotomic-tower.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-exact-anticyclotomic-tower.md)
- [theory-rank-two-geometric-cubes.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-geometric-cubes.md)
- [theory-rank-two-geometric-fiber-bound.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-geometric-fiber-bound.md)
- [theory-rank-two-global-basis-quotient-audit.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-global-basis-quotient-audit.md)
- [theory-rank-two-gluing-sha-capitulation.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-gluing-sha-capitulation.md)
- [theory-rank-two-hadamard-bound.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-hadamard-bound.md)
- [theory-rank-two-hadamard-two-derivatives.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-hadamard-two-derivatives.md)
- [theory-rank-two-heegner-analytic-offset.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-heegner-analytic-offset.md)
- [theory-rank-two-heegner-augmentation-equality.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-heegner-augmentation-equality.md)
- [theory-rank-two-heegner-conductor-gaps.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-heegner-conductor-gaps.md)
- [theory-rank-two-heegner-hypothesis-audit.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-heegner-hypothesis-audit.md)
- [theory-rank-two-integral-heegner-division.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-integral-heegner-division.md)
- [theory-rank-two-joint-kummer-density.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-joint-kummer-density.md)
- [theory-rank-two-kato-directions.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-kato-directions.md)
- [theory-rank-two-kato-transversality.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-kato-transversality.md)
- [theory-rank-two-katz-rankin-comparison.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-katz-rankin-comparison.md)
- [theory-rank-two-kummer-fibers.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-kummer-fibers.md)
- [theory-rank-two-kummer-functional-equation.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-kummer-functional-equation.md)
- [theory-rank-two-kummer-hecke-residue.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-kummer-hecke-residue.md)
- [theory-rank-two-kummer-positive-root-sign.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-kummer-positive-root-sign.md)
- [theory-rank-two-local-cubes.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-local-cubes.md)
- [theory-rank-two-local-packet-obstruction.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-local-packet-obstruction.md)
- [theory-rank-two-minimal-selmer-complex.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-minimal-selmer-complex.md)
- [theory-rank-two-mixed-height-obstruction.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-mixed-height-obstruction.md)
- [theory-rank-two-modular-symbol-reconstruction.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-modular-symbol-reconstruction.md)
- [theory-rank-two-ordinary-symbol-certificate.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-ordinary-symbol-certificate.md)
- [theory-rank-two-oriented-frobenius.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-oriented-frobenius.md)
- [theory-rank-two-paired-symbol-cubes.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-paired-symbol-cubes.md)
- [theory-rank-two-primitive-heegner-index-norms.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-primitive-heegner-index-norms.md)
- [theory-rank-two-real-tower-leading-terms.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-real-tower-leading-terms.md)
- [theory-rank-two-reduction-trace.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-reduction-trace.md)
- [theory-rank-two-rubin-primitive.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-rubin-primitive.md)
- [theory-rank-two-supersingular-kato-certificates.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-rank-two-supersingular-kato-certificates.md)
- [theory-stage01.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-stage01.md)
- [theory-stage02.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-stage02.md)
- [theory-stage03.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-stage03.md)
- [theory-stage04.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-stage04.md)
- [theory-stage05.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-stage05.md)
- [theory-stage06.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-stage06.md)
- [theory-stage07.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-stage07.md)
- [theory-stage08.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-stage08.md)
- [theory-stage09.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-stage09.md)
- [theory-stage10.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-stage10.md)
- [theory-stage11.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-stage11.md)
- [theory-stage12.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-stage12.md)
- [theory-stage13.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-stage13.md)
- [theory-stage14.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-stage14.md)
- [theory-stage15.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-stage15.md)
- [theory-stage16.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-stage16.md)
- [theory-stage17.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-stage17.md)
- [theory-stage18.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-stage18.md)
- [theory-stage19.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-stage19.md)
- [theory-stage20.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-stage20.md)
- [theory-stage21.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-stage21.md)
- [theory-stage22.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-stage22.md)
- [theory-stage23.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-stage23.md)
- [theory-stage24.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-stage24.md)
- [theory-stage25.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-stage25.md)
- [theory-stage26.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-stage26.md)
- [theory-stage27.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-stage27.md)
- [theory-stage28.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-stage28.md)
- [theory-stage29.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-stage29.md)
- [theory-stage30-abelian-height-audit.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-stage30-abelian-height-audit.md)
- [theory-stage30-abelian-ramification-cost.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-stage30-abelian-ramification-cost.md)
- [theory-stage30-adelic-one-motive-audit.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-stage30-adelic-one-motive-audit.md)
- [theory-stage30-all-prime-geometry-audit.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-stage30-all-prime-geometry-audit.md)
- [theory-stage30-anabelian-audit.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-stage30-anabelian-audit.md)
- [theory-stage30-bounded-ramification-splitting.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-stage30-bounded-ramification-splitting.md)
- [theory-stage30-conjugate-katz-source-audit.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-stage30-conjugate-katz-source-audit.md)
- [theory-stage30-conjugate-splitting-countermodel.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-stage30-conjugate-splitting-countermodel.md)
- [theory-stage30-euler-discriminant-audit.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-stage30-euler-discriminant-audit.md)
- [theory-stage30-fine-line-transcendence.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-stage30-fine-line-transcendence.md)
- [theory-stage30-finite-direction-reduction.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-stage30-finite-direction-reduction.md)
- [theory-stage30-higher-rank-audit.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-stage30-higher-rank-audit.md)
- [theory-stage30-hyperbolic-lifting-obstruction.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-stage30-hyperbolic-lifting-obstruction.md)
- [theory-stage30-local-defect-audit.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-stage30-local-defect-audit.md)
- [theory-stage30-minimal-abelian-splitting-audit.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-stage30-minimal-abelian-splitting-audit.md)
- [theory-stage30-parity-audit.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-stage30-parity-audit.md)
- [theory-stage30-prescribed-splitting-audit.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-stage30-prescribed-splitting-audit.md)
- [theory-stage30-residual-class-group-audit.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-stage30-residual-class-group-audit.md)
- [theory-stage30-zilber-section-audit.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-stage30-zilber-section-audit.md)
- [theory-stage30.md](https://github.com/chromealex/hodge/blob/70f3da312a0a1abed380c8b61a76996be4608638/bsd/theory-stage30.md)

## Verification log

2026-12-09: collected 16 selected bundles, indexed 150 additional theory notes, checked the exact source section counts and recorded three substantive literature overlaps plus earlier simultaneous-twist work. No full independent proof review, new numerical run, formal proof-assistant verification, or comprehensive priority audit was performed. No proof of the general Birch–Swinnerton-Dyer conjecture is claimed.

2026-12-09: HEAT-005 appended with full proof and explicit priority-pending classification. Angelakis–Stevenhagen's universal adelic groups and the classical Prüfer classification were checked as overlapping background. No full priority or formal proof audit. No numerical run for this theoretical stage.

2026-12-09: HEAT-006 appended with full proof, priority pending, and source overlap (Akbary–Murty, Freiberg–Pollack, Campagna–Stevenhagen, earlier Kummer Haar-integral methods). Eight finite Smith-model configurations passed. No full independent proof or priority audit, no general BSD proof.

2026-12-09: HEAT-007 appended with full proof, priority pending, and verified overlap with Fité–Sutherland Proposition 3.6 and Corollary 3.8 (2014), Akbary–Murty Proposition 2.2, and existing Kummer reduction-density literature. Eight finite generating-polynomial models passed. No comprehensive novelty or external mathematical audit, no BSD proof.


---

## HEAT-008. Marked central Euler-product quadratic coefficient and conditional centering

**Status:** Candidate deduction — priority pending. No new claim for conditional Sato–Tate or the generating law.

**Origin:** [theory-heat-marked-central-euler.md](theory-heat-marked-central-euler.md), from 2de013e8f2bfbd01bb68822a67de39174f39459b.

Continuation of theory-heat-labelled-kummer-angle-law.md at 2de013e8f2bfbd01bb68822a67de39174f39459b. Parallel work from 7af2e572 independently reproduced mixed-angle moments with a weaker exponential tail. That overlapping result is superseded by HEAT-007; retain only the central-product deduction here. No new claim for conditional Sato–Tate, generating laws, covariance, or the exponential-tail theorem.

### 1. Assumptions and prior art

Use HEAT-007, Sections 3–5: E_D:y^2=x^3-D^2*x over Q, K=Q(i), fixed good split auxiliary prime p>=5, r=1,2 marked points with the stated full split affine Kummer-image hypotheses, and good rational reduction primes ell!=p. Put A=v_p(#E(F_ell)), d=log_p|G_ell/H_ell|<=A, x=a_ell(E)/sqrt(ell). The unmarked weight d=A (r=0) can be treated by the same finite-level conjugacy and uniform-tail argument. Weight 1 is different from r=0.

Known input: Fité–Sutherland, Sato–Tate distributions of twists of y^2=x^5-x and y^2=x^6+1, Algebra & Number Theory 8 (2014), 543–585, Corollary 3.8, p.559, DOI 10.2140/ant.2014.8.543, https://msp.org/ant/2014/8-3/ant-v8-n3-p02-p.pdf, zero-based PDF page 18 visually inspected 2026-12-09. Finite-level joint angular equidistribution is established literature. HEAT-007 has already extended it to unbounded polynomial tests using Akbary–Murty and a Gaussian-integer count. No need to weaken that result or reproduce its proof here.

Earlier HEAT-002 cites Arshay Sheth, Euler Product Asymptotics for L-functions of Elliptic Curves, IMRN 2025, rnaf214, DOI 10.1093/imrn/rnaf214, for unweighted partial-product asymptotics. Taylor expansion and partial summation are standard, not new. Search on 2026-12-09 for "elliptic curve CM Kummer reduction index weighted Frobenius trace Sato Tate marked points logarithmic index Euler product" and "elliptic curve reduction order rational point Sato Tate joint distribution Kummer reduction index moments" located related Kummer reduction densities (Antonella Perucca, Reductions of elliptic curves, RNTA 2019, https://www.rnta.eu/4MSRNTA/Perucca-MSRNTA4.pdf, search excerpt only) and conditional Sato–Tate. The specific weighted quadratic coefficient below is a candidate deduction only; no exhaustive prior-art audit or priority claim.

### 2. Exact coefficient and asymptotic decomposition

Let S=E_Haar[d|split]=2s_r+e_r, I=E_Haar[d|inert]=s_r, with
    s_r=p/((p-1)(p^(r+1)-1)),
    e_r=p^(r+3)(p^r-1)/((p-1)*(p^(r+1)-1)^3).
The unmarked case has I=p/(p-1)^2 and S=2I. By HEAT-007 the split limiting trace measure is the arcsine probability measure, independent of d, with second moment 2. The inert trace is exactly zero and the two components have density 1/2. Thus for actual prime averages, denoted by angle brackets,
    <d>=(S+I)/2, <d*x>=0, <d*x^2>=S,
    <d*(1-x^2/2)>=I/2.                                     (1)
For r=2,p=5 the last constant is 5/992; for r=2,p=13 it is 13/52704.

Define
    W_p(X)=sum_(ell<=X good,ell!=p) d(ell) log(#E(F_ell)/ell).
This is a weighted sum of real logarithms of positive local Euler factors, not the log of a known automorphic L-function. Uniformly for sufficiently large ell, Hasse and Taylor expansion give
    log(#E(F_ell)/ell)
       = -x(ell)/sqrt(ell)+(1-x(ell)^2/2)/ell+O(ell^(-3/2)).
The remainder after multiplication by d is absolutely summable because d<=A=O_p(log ell). Finitely many small primes contribute O(1).

For any real b_ell with actual prime mean M, partial summation yields
    sum_(ell<=X) b_ell/ell = M log log X+o(log log X).
Proof: subtract M, and let B(t)=sum_(ell<=t)(b_ell-M), treating omitted primes as zero in the original sequence. Then B(t)=o(pi(t)). The boundary term B(X)/X=o(1/log X). For any epsilon>0 take T sufficiently large that |B(t)|<=epsilon*pi(t) for t>=T. The integral of B(t)/t^2 on [T,X] has absolute value at most epsilon times a prime-count integral of order log log X, by the prime number theorem. The fixed interval is O_T(1). Since epsilon is arbitrary the remainder is o(log log X). The constant part uses Mertens' prime sum. No pointwise boundedness of b is needed once its mean is known.

Apply this lemma to (1). We obtain
    W_p(X) = -sum_(ell<=X good,ell!=p) d(ell)*x(ell)/sqrt(ell)
             + (I/2) log log X + o(log log X).                (2)
For comparison, taking weight one instead of d gives
    log Pi_E(X) = -sum_(ell<=X good) x(ell)/sqrt(ell)
                   + (1/2) log log X + o(log log X),
because the full trace second moment is 1.

### 3. Centering cancels the entire quadratic logarithmic coefficient

Let c(ell)=S on split primes, I on inert primes, and d^circ=d-c. By HEAT-007, <d^circ f(x)>=0 for every continuous f. The same Taylor and partial summation argument, with |d^circ|<=A+max(S,I), gives
    sum_(ell<=X good,ell!=p) d^circ(ell) log(#E(F_ell)/ell)
      = -sum_(ell<=X good,ell!=p) d^circ(ell)*x(ell)/sqrt(ell)
            + o(log log X).                                  (3)
Thus the quadratic logarithmic contribution is completely removed by conditional centering, not merely approximated by a global mean. In contrast subtracting the global mean mu=(S+I)/2 would leave coefficient I/2-mu/2=(I-S)/4, which is nonzero. This is a distinction between the two normalizations.

The first prime sum in (3) is the central signed residual. Ordinary prime-mean zero only yields o(sqrt X/log X) by partial summation, not o(log log X). There is no bound at central scale here. Even such a bound for the centered weighted sum would require an additional arithmetic-to-analytic identity to imply the unweighted rank criterion of HEAT-002. Do not equate this weighted product with L(E,s), claim RH, or infer a rank-two converse.

### 4. Handoff

- Derived the exact log-log coefficient for the defect-weighted central partial product, including the distinction between global and conditional centering.
- HEAT-007's stronger exponential integrability and generating law remain intact. This is a narrow theoretical deduction, not an actual-prime computation.
- Exact rational replay of the moment and Euler-coefficient identities: 9 configurations (p=5,13,17, r=0,1,2), 45 checks previously executed in the JavaScript environment. The companion Node script is the same checked algebra, not a proof of the analytic estimate. Full suite and actual-prime tests not run.
- Candidate HEAT-008, priority pending, in ORIGINAL-PROOFS.md. Next: isolate a central-scale signed residual using genuinely quantitative input; ordinary moments are insufficient. No proof of BSD or RH.


---

## HEAT-009. Finite Kummer permutation character and inert square central correction

**Status:** Candidate application — priority pending. The specific quotient square identity and regularized coefficient are candidates; Artin induction and Hecke theory are standard.

**Origin:** [theory-heat-finite-character-central-order.md](theory-heat-finite-character-central-order.md), from 89e57848f3d27d526328deea072564bf9d3a470a.

Continuation of HEAT-008 at 89e57848f3d27d526328deea072564bf9d3a470a. This stage gives an exact finite-level reduction to central orders over number fields and a square-Frobenius correction. It does NOT evaluate those orders, prove convergence of the original central prime sum, or establish BSD.

### 1. Inputs and priority audit

Use the CM family E_D:y^2=x^3-D^2*x over Q, K=Q(i), fixed good split auxiliary prime p>=5 and r=1,2 marked points with full affine Kummer image from HEAT-006/007. For N>=1 put R=Z/p^N, T=R^2, M=K(E[p^N],p^(-N)P_1,...,p^(-N)P_r), G=Gal(M/Q). The index-two subgroup G_+=Gal(M/K) has full diagonal-unit affine image; G_- has anti-diagonal linear parts. Write an element g=(F,C) with translation columns C. Define
    d_N(g)=log_p |T/(im(F-I)+im C)|,
    S_N=mean_(G_+) d_N, I_N=mean_(G_-) d_N,
    c_N(g)=d_N(g)-S_N on G_+, d_N(g)-I_N on G_-.
At eligible good unramified primes, this is precisely the centered truncated quotient of HEAT-008. The means S_N,I_N are finite rational numbers.

Literature checks 2026-12-09: Mark L. Lewis, On a theorem of Artin and the dimension of the space spanned by the rational valued characters of a group, published Nov 15 2026, DOI 10.1007/s13366-026-00876-4, https://link.springer.com/article/10.1007/s13366-026-00876-4, Theorems 1–3 (web text checked), explains the known cyclic-permutation character basis. Thomas Oliver, Automorphicity and mean-periodicity, JMSJ 69 (2017), 25–51, DOI 10.2969/jmsj/06910025, https://www.jstage.jst.go.jp/article/jmath/69/1/69_25/_pdf/-char/en, printed p.39 (zero-based PDF page 14 visually checked), states the CM Hecke L-factorization over arbitrary number fields. Parity of ranks of Jacobians of curves, DOI 10.1112/plms.70083, Theorem 1.5 (publisher text checked), illustrates established relations between permutation representations and L-functions. Searches for Kummer division fields and weighted Frobenius prime sums returned related Artin L-function and Brauer-relation literature; no exhaustive specialist priority audit. Fité–Sutherland Corollary 3.8 remains the known fixed-level angular input from HEAT-007. Candidate contribution is only the specific marked quotient square identity and the resulting central correction, not Artin induction, CM continuation, or general Euler prime-power expansion.

### 2. A rational permutation-character realization

For any g and positive k, the affine power has linear part F^k and translations C_k=(I+F+...+F^(k-1))C. Both F^k-I and C_k have images contained in im(F-I)+im C: modulo im(F-I), F acts as identity, so C_k is congruent to kC. Consequently d_N(g^k)>=d_N(g). If gcd(k,ord(g))=1 choose a positive j with g=(g^k)^j and get equality. Conjugation preserves d_N: changing torsion basis transforms the entire quotient, and changing a division-point origin adds columns in im(F-I). Thus d_N and c_N are rational class functions constant on generators of conjugate cyclic subgroups (the splitting type is also constant on such generators).

Let H range over representatives of conjugacy classes of cyclic subgroups of G, and chi_H(g)=#(G/H)^g. These functions form a Q-basis of the rational functions on conjugacy classes of cyclic subgroups: evaluate on a generator of each cyclic subgroup J; chi_H is zero unless J is conjugate into H, and chi_J(generator J)=|N_G(J)|/|J|>0. Ordering by subgroup size gives a triangular matrix with nonzero diagonal (equal-sized distinct conjugacy classes cannot contain each other). Hence unique rational b_H satisfy
    c_N=sum_H b_H chi_H.
Choose positive integer m clearing all denominators, n_H=m b_H. Since c_N has mean zero separately on the two cosets, its inner products with the trivial character and the CM quadratic character are both zero. This removes those two constituents in the virtual representation, not every twist. No positivity is asserted.

Let F_H=M^H and let L_H^*(s) be the L-function of E over F_H with factors over the finite set of rational bad or M-ramified primes (also p) omitted. Set
    Z_N(s)=prod_H L_H^*(s)^(n_H).
By CM Hecke-character theory every such base-change L-function is meromorphic (indeed entire before removing local factors); the omitted finite factors are nonzero and finite near s=1 by local weight bounds, so their removal does not change central order. The CM Hecke description holds whether or not F_H contains K (see Oliver p.39). Therefore Z_N is a nonzero meromorphic function. Define
    R_N=(1/m) ord_(s=1) Z_N
       =sum_H b_H ord_(s=1)L(E/F_H,s).
Negative R_N is possible in principle for a virtual combination; no sign bound is proved.

For Re(s)>3/2 the absolutely convergent Euler logarithm is
    (1/m) log Z_N(s)
      =sum_(ell eligible) sum_(j>=1)
          c_N(g_ell^j)*(alpha_ell^j+beta_ell^j)/(j ell^(js)).       (1)
Proof: for each H, the action of g_ell on G/H has cycles of length f corresponding to primes of F_H over ell of residue degree f. A cycle of length f contributes f fixed points to g_ell^j iff f divides j. Its base-change Euler logarithm uses alpha^f,beta^f and norm ell^f; setting j=f*k exactly reproduces the fixed-point coefficient divided by j. Sum over cycles and H. This proof avoids any unproved Artin holomorphy theorem. Real logarithms are valid on the initial real half-line because local factors there are positive.

### 3. Exact inert square identity

For g in G_- write F=[[0,u],[v,0]], t=uv a unit, so F^2=tI, and set a_N=min(N,v_p(t-1)). We prove
    d_N(g^2)=d_N(g)+a_N.                                     (2)
If t-1 is a unit then F-I and F^2-I are invertible and both lengths are zero. Otherwise t=1 mod p, and since p is odd Hensel lifting gives a unit lambda in R with lambda^2=t, lambda=1 mod p. F is conjugate over R to diag(lambda,-lambda): its two eigenspaces are free rank-one direct summands (use the explicit eigenvectors (u,lambda),(u,-lambda), with unit determinant -2u lambda). In those coordinates write C=(U;V). Then F-I=diag(lambda-1,-lambda-1) has a unit in the second coordinate, and d_N(g) is the cyclic length of R/(lambda-1,U). Since lambda+1 is a unit, v_p(lambda-1) capped at N equals a_N. For g^2 the torsion columns give (t-1)R^2 and translations are ((1+lambda)U;(1-lambda)V). The second row translations lie in (t-1)R and the first row is a unit multiple of U. Thus the quotient is the direct sum of R/(t-1,U) and R/(t-1), proving (2) also when t=1 in R.

On the inert coset t is a uniform unit by the full image. Put
    A_N=E_(G_-) a_N
       =p/(p-1)^2*(1-p^(-N)).
This follows by summing Pr(a_N>=k)=1/((p-1)p^(k-1)), k=1..N. Since g^2 belongs to G_+,
    J_N=E_(G_-) c_N(g^2)=A_N+I_N-S_N.                       (3)
This is not in general zero despite c_N having conditional mean zero. Centering c_N(g) does not center c_N(g^2).

### 4. The central logarithmic coefficient via base-change orders

Define x_ell=a_ell/sqrt(ell), and for real delta>1/2 define
    P_N(delta)=sum_(ell eligible) c_N(g_ell) a_ell / ell^(1+delta).
Write Q_N(delta) for the j=2 part of (1) at s=1+delta:
    Q_N(delta)=1/2 sum_(ell eligible)
               c_N(g_ell^2)(x_ell^2-2)/ell^(1+2delta).
All j>=3 terms, denoted V_N(delta), converge absolutely and uniformly for real delta>=0 by Hasse and |c_N|<=2N. Q_N converges absolutely for delta>0. Over split primes, fixed-level conditional angular equidistribution for the class function c_N(g^2) and the arcsine second moment 2 gives mean zero for c_N(g^2)(x^2-2). Over inert primes x=0, finite Chebotarev gives conditional mean -2J_N. The full prime mean is therefore -J_N.

If a bounded prime sequence has prime mean mu then
    sum_l b_l/l^(1+2delta)=mu log(1/delta)+o(log(1/delta))
as delta decreases to zero. Indeed partial summation for the cumulative centered sequence o(pi(t)) bounds its tail by epsilon times the corresponding prime sum; the finite prefix is O(1). The unweighted prime sum is log(1/delta)+O(1) from log zeta(1+2delta), with higher prime powers absolutely bounded. Thus
    Q_N(delta)=-(J_N/2) log(1/delta)+o(log(1/delta)).          (4)

For delta>1/2 equation (1) gives P_N=(1/m)log Z_N-Q_N-V_N. Define the REAL REGULARIZED expression for small positive delta by
    P_N^reg(delta)=(1/m)log|Z_N(1+delta)|-Q_N(delta)-V_N(delta).
The definition is meaningful in a sufficiently small punctured real interval because Z_N is meromorphic and not identically zero. It agrees with the original Euler sum where absolutely convergent; intermediate real zeros/poles may obstruct a single holomorphic logarithm. This is a regularization by L-functions, NOT a proof that the original series converges for 0<delta<=1/2 or at delta=0. Near the center, (1/m)log|Z_N(1+delta)|=R_N log delta+O_N(1). Combining with (4) proves
    P_N^reg(delta)=(-R_N+J_N/2) log(1/delta)
                   +o_N(log(1/delta)).                     (5)
In particular the coefficient in the NEGATIVE signed sum of HEAT-008 is R_N-J_N/2 under this regularization. A bound on the actual prime sum requires further analytic input. Even the regularized coefficient is unknown until R_N is controlled. No use of BSD, GRH, or interchanging N with delta was made.

For fixed p,r, HEAT-007 gives S_N->S=2s_r+e_r, I_N->I=s_r by dominated convergence in Haar. Hence J_N->p/(p-1)^2+I-S. There is no uniform control of R_N, the error in (5), or the convergence of regularized sums as N increases. The finite-level rational character has no trivial or CM-quadratic constituent, so the central order of the original L(E/Q,s) is not isolated by this projection. The arithmetic analogue sum_H b_H rank E(F_H) is likewise a virtual multiplicity by Frobenius reciprocity and Galois descent of E(M) tensor Q; this does not establish equality to R_N. This is a precise obstruction, not a proof of BSD.

### 5. Exact finite check and handoff

The companion script independently computes the length of the cokernel of a 2-by-k matrix modulo p^N from its Smith minors, adding implicit p^N identity columns (equivalent to min of all ordinary 2-minor valuations and N plus the least capped entry valuation). It checks (2) exhaustively for F=[[0,t],[1,0]] and all translation columns at p=3,5, N=1,2, r=1,2 except p=5,N=2,r=2. This suffices for arbitrary u,v by a diagonal basis change; p=3 is a purely algebraic model. 55,132 cases across 7 configurations PASS in JavaScript. No analytic-rank values, actual prime sums, full Node suite, or proof assistant checked. The exact character basis and analytic identity are proved in the text, not by the test.

Record HEAT-009 in ORIGINAL-PROOFS.md as candidate, priority pending. Next: investigate whether rational character weights can be chosen to isolate a controlled family of central orders, or show an obstruction via representation multiplicities. Do not equate regularized and genuine prime sums or claim a rank converse.


---

## HEAT-010. Signed first-level Kummer character coefficients and torsion-only positivity obstruction

**Status:** Candidate application — priority pending. The specific application to the Kummer central-order method is a candidate; rank Fourier transforms and character theory are established.

**Origin:** [theory-heat-signed-character-obstruction.md](theory-heat-signed-character-obstruction.md), from a82f1b943d00323d931bb258ebbabd34bc97f945.

Continuation of HEAT-009 at a82f1b943d00323d931bb258ebbabd34bc97f945. This is a finite-level obstruction to using positivity of central orders in the marked-defect character method. It is not a rank converse, and it does not rule out a different arithmetic-to-analytic identity.

### 1. Hypotheses and priority audit

Retain the CM family E_D:y^2=x^3-D^2*x over Q and K=Q(i), with two marked rational points satisfying the full split affine Kummer image of HEAT-006/007 for a fixed good split auxiliary prime p>=5. Take N=1 and r=2. Put M=K(E[p],p^(-1)P,p^(-1)Q), G=Gal(M/Q), H=Gal(M/K), V=F_p^2. The assumed full image gives
    H=B x B,  B=V semidirect F_p^*,
where the complement acts by scalar multiplication on V. Write h=((U,u),(W,v)) for its two affine rows. The notation x here denotes a direct product, not a Frobenius trace. Define d(h)=dim_Fp coker([diag(u-1,v-1)|C]), C having rows U,W. Write c(h)=d(h)-mean_H d, the restriction of the centered class function c_1 of HEAT-009.

Prior art actually searched 2026-12-09: Serre, Linear Representations of Finite Groups (1977), Section 8.2 (reference identified in Brian Conrad, Mackey theory handout, Example 2.1, https://math.stanford.edu/~conrad/210BPage/handouts/mackey.pdf ; indexed text only), gives the standard little-groups method. The publisher text of A supercharacter theory and Frobenius groups, DOI 10.1007/s10801-026-01608-6, Proposition 3.1, gives the standard irreducible characters for a Frobenius group. P. Delsarte, Bilinear forms over a finite field, with applications to coding theory, JCTA 25 (1978), 226–241, DOI 10.1016/0097-3165(78)2990015-8 (publisher abstract) establishes the rank-metric association-scheme Fourier framework. Gurevich–Howe, Ranks for representations of GLn over finite fields, their agreement, and positivity of Fourier transform, https://www.sciencedirect.com/science/article/pii/S0019357721000616, Section 0.5 (publisher excerpt) treats fixed-rank matrix Fourier transforms. Thus finite-field rank Fourier coefficients and the general character method are established, not new. For arithmetic context: V. Dokchitser, R. Evans, H. Wiersema, On a BSD-type formula for L-values of Artin twists of elliptic curves, DOI 10.1515/crelle-2020-0036 (UCL abstract, https://discovery.ucl.ac.uk/id/eprint/10112651/); M. Bisatt and V. Dokchitser, On the Birch–Swinnerton-Dyer conjecture and Schur indices, BLMS 50 (2018), 1027–1034, DOI 10.1112/blms.12199 (publisher abstract). Twisted rank constraints and Artin formalism are known. Queries combined Kummer reduction index, affine group characters, fixed rank Fourier transforms and CM twists. No exhaustive proof/priority audit, no PDF was opened as a document. The candidate is the application of the explicit signed coefficients to the marked Kummer central-order method and its torsion-only correction obstruction, not discovery of character theory or the rank Fourier transform.

### 2. Exact character coefficients

For a projective line L in V^* (the space of nonzero linear forms up to scalar), choose a nonzero form l in L. The additive character exp(2*pi*i*l(U)/p) has an orbit of size p-1 under scalar multiplication. Induction from V to B gives an irreducible character tau_L. Indeed the restriction to V is a sum of distinct characters in that orbit; a B-invariant subspace must be a sum of their weight spaces, and the complement acts transitively, so it is zero or the whole space. The induced character formula gives
    tau_L(U,u)=0 if u!=1;
    tau_L(U,1)=p-1 if l(U)=0, and -1 otherwise.
This is real-valued and independent of the representative l. Distinct L give inequivalent characters by disjoint V-orbits. The remaining irreducibles are the p-1 scalar characters inflated from F_p^*: the displayed irreducibles exhaust B because their squared dimensions sum to (p-1)+(p+1)(p-1)^2=p^2(p-1)=|B|. Hence tau_L tensor tau_J are irreducible characters of H, and unique coefficients in the complex character expansion of any class function.

A direct rank case split gives
    d(h)=A(U,u)+A(W,v)+D(U,W,u,v),
    A(U,u)=1_(u=1,U=0),
    D=1_(u=v=1,U!=0,W!=0, U and W proportional).
If both diagonal entries are units in F_p, d=0; if exactly one is zero only its row can survive. If both are zero, d=2-rank(C), yielding the displayed formula.

Use the normalized inner product over H. For any L,J the terms A and the constant mean have zero inner product against tau_L tensor tau_J, by nontriviality of each factor. Only D contributes. For each one-dimensional subspace Z of V, the nonzero row pairs with common span Z contribute
    sum_(U in Z\{0}) tau_L(U,1) = (p-1)*(p*1_(Z=ker(l))-1).
The analogous sum for J holds. There are p+1 choices of Z. Thus
    sum_Z (p*1_(Z=ker(l))-1)*(p*1_(Z=ker(j))-1)
       = p^2-p+1 if L=J,
         1-p if L!=J.
Here distinct projective forms have distinct kernels in dimension two. Dividing by |H|=p^4(p-1)^2 cancels the factor (p-1)^2, proving
    <c,tau_L tensor tau_J>_H =
       (p^2-p+1)/p^4  if L=J,
       -(p-1)/p^4      if L!=J.                            (1)
The same holds for d. The coefficients include p+1 positive diagonal entries and p(p+1) negative off-diagonal entries. Their sum is (p+1)/p^4, but this small aggregate is not an estimate of a weighted sum of unequal central orders. For p=5 the respective entries are 21/625 and -4/625; for p=13 they are 157/28561 and -12/28561.

### 3. A robust obstruction to positivity

Let q be any class function on H inflated from its scalar quotient H/(V x V), or a sum of two arbitrary class functions depending on only one B factor. Every such q is orthogonal to tau_L tensor tau_J. For inflation this follows by averaging over V in each factor: the restriction of tau_L to V is a sum of nontrivial additive characters, of average zero. For row-only terms use the average of the other nontrivial irreducible over B. Hence (1) is unchanged by any such correction. This includes mean subtraction, torsion-only normalization, and additive row-wise subtraction.

If a positive scalar multiple of c+q were a nonnegative linear combination of genuine characters of H, its irreducible coefficients would be nonnegative by semisimplicity. Equation (1) contradicts this for L!=J. The same holds for any class function on G restricting to c+q, because restriction of genuine characters remains genuine. This is stronger than observing that c has negative values: it identifies specific negative irreducible multiplicities that survive an entire class of proposed corrections. It is not a claim about all conceivable weights, nonlinear operations, or analytic identities specific to E.

There is also a CM-specific observation at every fixed level N, not just N=1. For a class function f on G supported on G\H, the logarithmic Euler functional of HEAT-009 vanishes identically in its absolutely convergent half-plane. Indeed split prime powers stay in H. For inert primes g is outside H and g^j is outside precisely for odd j; CM gives alpha+beta=0 at such primes so alpha^j+beta^j=0 for odd j. For even j, f(g^j)=0. Thus changing the values only on the inert coset cannot alter this Euler functional or remove the signed obstruction on H. This argument concerns the common good unramified factors. It does not assert a global nonvanishing theorem.

More explicitly, for any rational permutation-character combination f on G and its restriction f_H, the same functional over Q equals one half of the corresponding logarithmic Euler functional for E/K weighted by f_H. Split primes give two degree-one factors with equal weights because f is G-conjugacy invariant. Inert primes give one degree-two factor; the Q expansion has only even powers j=2k and its denominator 2k supplies the factor one half. This is an exact Euler identity, not a claim that the original prime series converges centrally. With common omitted factors, continuation of the finite-level meromorphic products by the base-change construction of HEAT-009 gives equality of the corresponding normalized central orders as well.

Consequently, a proof based solely on replacing the given weight by a positive genuine-character combination while preserving its split character up to the corrections in Section 3 cannot succeed. Even on H the coefficient of every off-diagonal tau_L tensor tau_J is strictly negative. Positivity of individual orders of holomorphic twisted L-functions is not enough to control a signed combination. No assertion that these particular twist orders are independent, positive, equal, or nonzero is made. Additional CM-specific coincidences between L-functions or relations among their orders might change the analytic problem and are not ruled out.

### 4. Marked rational vectors cannot directly supply these components

For any finite division extension M of the marked points, E(M) tensor_Q here means E(M) tensor_Z Q. A division point R with p^N R=P has R tensor 1 = p^(-N) (P tensor 1), fixed by every element of Gal(M/Q). Torsion has zero image. Thus the rational span of all such division points contributes only to the trivial representation. In particular it cannot by itself furnish the tau_L tensor tau_J components in (1). This is an elementary observation, not a new Mordell–Weil rank theorem; other points in E(M) could contribute nontrivial representations. The equality between arithmetic multiplicities and analytic orders is exactly the additional kind of information one would need and is not assumed.

### 5. Exact replay and handoff

The companion script enumerates all pairs of affine rows for p=3,5,7 and r=2,N=1, evaluates d independently by the rank cases, verifies d=A+A+D, computes the normalized character numerators directly and checks every entry in (1). It executed PASS in the JavaScript tool environment for 96,760 group elements and 116 character-coefficient entries. p=3,7 are algebraic fixtures only, not good split CM applications in Q(i). The proof is uniform in p; finite checks do not prove an analytic theorem. No actual curve-rank experiment, twisted central-value computation, full Node suite, or proof-assistant verification ran.

Added HEAT-010 to ORIGINAL-PROOFS.md as candidate application, priority pending, with prior rank-Fourier and character literature explicitly excluded from novelty. Next: investigate whether the off-diagonal twists admit a structural relation or an independent bound (for example via their monomial inducing fields), or abandon this positivity method. Do not iterate more fixed-level moments merely to restate the obstruction. No BSD or RH proof, no bound on R_N.


---

## HEAT-011. Marked degree-p mixed rank differences, diagonal aggregation and Euler noncancellation

**Status:** Candidate application — priority pending. Standard Artin formalism and finite character theory are established; the marked-family application and precise noncancellation are candidates.

**Origin:** [theory-heat-mixed-field-rank-obstruction.md](theory-heat-mixed-field-rank-obstruction.md), from 5dfaa485850cc4c89704520051995fda4430444b.

Continuation of HEAT-010 at 5dfaa485850cc4c89704520051995fda4430444b. This stage replaces the signed double-row character contribution by mixed differences over explicit small-degree fields, and proves that exact Euler-product identities cannot cancel the distinct unordered double-row twists. Central-order coincidences remain possible. No BSD or RH proof.

### 1. Hypotheses and literature

Keep E_D:y^2=x^3-D^2*x over Q, K=Q(i), two rational marked points P,Q with the full split affine Kummer image from HEAT-006/007 at a fixed good split auxiliary prime p>=5. Take N=1, M=K(E[p],p^(-1)P,p^(-1)Q), G=Gal(M/Q), H=Gal(M/K)=B x B, B=V semidirect F_p^*, V=F_p^2. The two rows of translations correspond to the two split CM eigenspaces; the two coordinates within each row correspond to P,Q. Use HEAT-010's irreducibles tau_L for projective lines L of V^*, of dimension p-1, and write tau_L tensor tau_J for the outer tensor product on H. Set T=K(E[p]), the fixed field of V x V.

Prior-art audit, 2026-12-09: Rank Growth of Elliptic Curves in Non-Abelian Extensions, IMRN 2021(24), 18411ff, https://academic.oup.com/imrn/article/2021/24/18411/5673238, Section 3, equation (3.1), retrieved publisher text, explicitly states the augmentation-representation factorization of a base-change elliptic L-function. Dokchitser–Evans–Wiersema, On a BSD-type formula for L-values of Artin twists of elliptic curves, DOI 10.1515/crelle-2020-0036, https://discovery.ucl.ac.uk/id/eprint/10112651/, retrieved abstract, and Bisatt–Dokchitser, On the Birch–Swinnerton-Dyer conjecture and Schur indices, BLMS 50 (2018), 1027–1034, DOI 10.1112/blms.12199, retrieved abstract, show established work on twisted ranks and L-values. Searches for Gassmann equivalence and Chebotarev Euler factors also locate classical arithmetic-equivalence results. The permutation representation, Artin formalism, Hecke-character induction and Chebotarev are known ingredients. Candidate contribution is the specific degree-p marked Kummer mixed-difference reduction, its diagonal-versus-total aggregation and exact Euler noncancellation after the CM involution. No exhaustive novelty or independent specialist audit. No source PDF was analyzed in this stage. CM Hecke-character factorization used below is the standard input already documented in HEAT-009.

### 2. Degree-p and degree-p^2 fields

For a line L choose nonzero l:V->F_p representing it and put B_L=ker(l) semidirect F_p^*. It is a subgroup of index p. The B-action on F_p by z -> u*z+l(U) is transitive with stabilizer B_L at zero. Its fixed-point character is
    pi_L(U,u)=1+tau_L(U,u):
if u!=1 there is exactly one fixed point, if u=1 and l(U)=0 there are p, and otherwise zero. This also proves the augmentation realization without invoking general classification of doubly transitive groups.

Define fields inside M by
    A_L=M^(B_L x B),  B_J'=M^(B x B_J),
    C_LJ=A_L B_J'=M^(B_L x B_J).
Their degrees over K are p,p,p^2, respectively. The compositum identity follows from intersection of subgroups, and the degree follows from the product-group structure. No claim these fields are Galois over K. Their permutation characters on H are 1+tau_L tensor 1, 1+1 tensor tau_J, and (1+tau_L) tensor (1+tau_J), respectively, with the first two expressions understood as the single-row augmentation plus the trivial character. Consequently the double-row irreducible is the virtual character
    tau_L tensor tau_J = pi_(C_LJ)-pi_(A_L)-pi_(B_J')+1.
By Artin formalism (or the explicit Frobenius-cycle proof of HEAT-009), the corresponding partial twisted elliptic L-function satisfies
    F_LJ(s):=L^*(E/K,tau_L tensor tau_J,s)
      = L^*(E/C_LJ,s)*L^*(E/K,s) /
        (L^*(E/A_L,s)*L^*(E/B_J',s)).                     (1)
Here all factors omit the same finite set of rational bad or M-ramified primes, also p. Each field omits all primes above that set. All these local factors are nonzero and finite near the center, by the usual elliptic local weight bounds.

There is no need to assume holomorphy of a general Artin twist. In this case tau_L tensor tau_J is induced from the one-dimensional finite character chi_l tensor chi_j of V x V (induction commutes with the outer tensor product). Over K the CM Tate representation splits into two Hecke characters psi and its conjugate, of infinity types (1,0) and (0,1). Restricting them to T corresponds to norm pullback; tensoring there with the finite character and applying induction yields two Hecke L-functions over T. Their infinity types are nontrivial, hence neither is the norm-power character that could give a pole. These Hecke L-functions are entire and the omitted factors do not introduce a pole. Thus F_LJ is holomorphic near s=1 and its order t_LJ there is a nonnegative integer. Moreover the two Hecke factors have conjugate Dirichlet coefficients: conjugating chi_l tensor chi_j gives its inverse, which is conjugate under scalar multiplication by -1 in both B factors, and those automorphisms of T over K preserve the norm-pulled-back CM characters. Equivalently the induced finite character is real, so the two twisted CM L-functions over K have conjugate coefficients directly. Their orders at real s=1 are equal. Hence t_LJ is even. This does not imply nonvanishing.

Write a(F)=ord_(s=1)L(E/F,s), rho(F)=rank E(F). Then exactly
    t_LJ=a(C_LJ)-a(A_L)-a(B_J')+a(K) >=0.                (2)
The arithmetic mixed difference
    m_LJ=rho(C_LJ)-rho(A_L)-rho(B_J')+rho(K)
equals the multiplicity of tau_L tensor tau_J in E(M) tensor_Z C, by Galois descent of invariants and Frobenius reciprocity. It is also nonnegative. One may additionally see its evenness from the action of i on E(M) tensor Q, which commutes with H, and the fact the irreducible in question has a rational form as the outer tensor product of rational augmentation modules with endomorphism ring Q. The rational multiplicity space therefore carries an operator squaring to -1. No equality t_LJ=m_LJ is assumed or proved.

### 3. Collapse of the off-diagonal family into a mixed difference

Let D=F_p^* inside B be the scalar complement fixing the origin of V. Put
    A=M^(D x B), B'=M^(B x D), C=AB'=M^(D x D).
The degrees over K are p^2,p^2,p^4. The action of B on V by affine transformations has permutation character
    pi_V=1+sum_L tau_L.
Proof: when u!=1 there is exactly one fixed point in V and every tau_L vanishes. For u=1,U=0 there are p^2 fixed points and the right side is 1+(p+1)(p-1)=p^2. For u=1,U!=0 there is exactly one projective linear form vanishing on U, so the sum of tau_L is (p-1)-p=-1 and there are zero fixed points. Multiplying the two row characters, and subtracting the individual row characters and adding the trivial one, proves
    sum_(L,J) tau_L tensor tau_J = pi_C-pi_A-pi_(B')+1.
It follows that
    T_all:=sum_(L,J) t_LJ=a(C)-a(A)-a(B')+a(K).           (3)
The same identity holds for the arithmetic multiplicities with rho in place of a. Define T_diag=sum_L t_LL. HEAT-010 computes the double-row part of the expansion of c on H with coefficients (p^2-p+1)/p^4 on the diagonal and -(p-1)/p^4 off it. Its contribution to the normalized central order over K is therefore exactly
    R_double=(p^2*T_diag-(p-1)*T_all)/p^4.                (4)
The corresponding contribution to the Q Euler functional of HEAT-009 is one half of (4), by the CM restriction identity in HEAT-010. Other character constituents of c remain and are not evaluated. Formula (4) replaces O(p^2) separate central orders by one total mixed difference and p+1 diagonal mixed differences. It is an exact compression, not a bound. In particular R_double>=0 iff p^2*T_diag >=(p-1)*T_all. There is no established reason that this inequality holds for the actual orders.

### 4. CM symmetry and exact Euler noncancellation

Complex conjugation on the Galois extension interchanges the two CM torsion lines. The marked points are rational, so it exchanges the two translation rows up to a nonzero scalar on each row and a change of division-point origins. The latter is an affine conjugation by a translation in H, and scalar row changes leave projective forms and tau_L unchanged. More explicitly, on the translation subgroup conjugation sends U to a scalar multiple of the other row because both marked columns are acted on by the same linear map on E[p]; any choice of division-point origins adds a coboundary that vanishes for pure translations. On nontranslation elements tau_L is zero when its scalar is not one, and when that scalar is one the coboundary in that row is zero. Thus conjugation sends tau_L tensor tau_J to tau_J tensor tau_L. Since E is defined over Q, conjugation of fields in (1), or the resulting conjugate twists, gives
    F_LJ=F_JL, t_LJ=t_JL, m_LJ=m_JL.                     (5)
Partial factors use rational-prime omissions and respect conjugation.

We now show that after identifying this symmetry the distinct F_LJ have multiplicatively independent Euler functions, in the precise sense of integer-power identities. Suppose integers n_LJ indexed by unordered pairs L<=J satisfy
    product_(L<=J) F_LJ(s)^n_LJ = 1
identically in Re(s)>3/2. All factors tend to 1 as real s->+infinity. The absolutely convergent Euler logarithms therefore sum to zero (take the branch vanishing at +infinity). Expand as a Dirichlet series over positive integers via norms of prime ideals of K; absolute convergence and uniqueness of Dirichlet series imply each coefficient is zero.

Fix a good rational split prime ell unramified in M. It has two prime ideals of K of norm ell. If h in H represents one Frobenius, the other is its complex-conjugate transform. The coefficient at the rational prime ell in the sum of the logarithms is
    a_ell(E) * sum_(L<=J) n_LJ *
         (tau_L tensor tau_J + tau_J tensor tau_L)(h).
There are no higher prime powers contributing at ell. The trace a_ell is nonzero at every such split prime: the CM Frobenius eigenvalue is a Gaussian integer of norm ell, and trace zero would make its norm a perfect square, impossible for a rational prime. By Chebotarev over Q for M/Q, every G-conjugacy class contained in H occurs at infinitely many such split rational primes, excluding the finitely many omitted primes. The symmetrized character sum is G-conjugacy invariant on H, so it vanishes on all H. The outer tensor product irreducibles are pairwise inequivalent for ordered pairs by HEAT-010. Symmetrized characters for different unordered pairs are thus linearly independent: the diagonal contributes twice its irreducible, and an off-diagonal pair contributes two different irreducibles disjoint from all other pairs. Hence every n_LJ is zero.

The same argument for rational powers uses a common denominator; even complex coefficients of the logarithms must vanish. This statement concerns exact identities of analytic functions, not algebraic independence of their special values or independence of their zeros. It also implies that no nontrivial product of these double-row twists can be replaced by a product involving solely the trivial, scalar-only or single-row irreducibles of H (with conjugation-symmetric aggregate weights): orthogonality leaves the double-row coefficients unchanged. No general assertion about arbitrary other automorphic L-functions is intended.

The negative terms in HEAT-010 therefore cannot be canceled by identifying their entire Euler functions with diagonal terms or by an exact Euler-product identity within the listed family. They can still have equal central orders for reasons not visible in Euler-function identities; (5) is a real symmetry but does not equate different unordered pairs. Evenness, nonnegativity and Euler independence of t-indexed functions do not imply any ordering of the t_LJ. For example arbitrary nonnegative even symmetric arrays can give either sign in (4); such arrays are logical countermodels to deriving a sign from these numerical constraints alone, not asserted realizable analytic orders.

### 5. Handoff and limits

- Introduced degree-p single-row fields and degree-p^2 double-row composita, with exact analytic and arithmetic mixed differences. The monomial CM factorization yields nonnegative even central orders.
- Compressed all mixed terms using the degree-p^2 row fields and their degree-p^4 compositum; retained the diagonal-versus-total sign issue.
- Proved exact noncancellation of distinct unordered double-row partial Euler functions, via Dirichlet uniqueness, the nonzero split CM trace and Chebotarev.
- Exact algebraic replay in JavaScript: p=3,5,7,13, 2,440 single-row group elements; 47,062 checks of degree-p fixed counts, aggregate permutation character, orthogonality, symmetrized double-row Gram matrix and aggregate coefficients. p=3,7 are finite models only, not CM-split applications. The checks do not prove actual analytic properties and are not a full Node suite, prime search, or twisted-rank computation.
- Register HEAT-011, candidate application, priority pending. Standard Artin formalism and representation theory explicitly excluded from novelty. Next: do not keep trying Euler-function cancellations in this family. Either prove a genuinely arithmetic inequality relating the mixed ranks/orders to diagonal marked subfields (without assuming twisted BSD), or leave the fixed-level approach for a different central mechanism. No rank-two converse, no RH, no BSD proof.


---

## HEAT-012. Mixed trace-zero geometric isogeny kernel, regulator lattice and Hom obstruction

**Status:** Candidate application — priority pending. General twisting, representation theory and regulator identities are established. Specialized kernel and lattice deductions are candidates.

**Origin:** [theory-heat-mixed-trace-isogeny.md](theory-heat-mixed-trace-isogeny.md), from e982b0103dc63be446dd3dac8fc6135e7eae3d7b.

Continuation of HEAT-011 at e982b0103dc63be446dd3dac8fc6135e7eae3d7b. This stage establishes the geometry of the mixed degree-p field factors, including an explicit geometric isogeny kernel, an arithmetic regulator identity, and a precise obstruction to comparing diagonal and off-diagonal factors by K-isogenies. It does not evaluate their Mordell-Weil ranks or analytic orders.

### 1. Hypotheses and literature

Keep E_D:y^2=x^3-D^2*x over Q, K=Q(i), and two rational marked points satisfying the full split affine Kummer-image hypotheses at a fixed good split auxiliary prime p>=5. Take N=1 and M, H=Gal(M/K)=B x B, B=F_p^2 semidirect F_p^*, as in HEAT-010/011. Let L,J be projective lines in the dual of F_p^2, with corresponding index-p subgroups B_L,B_J. The degree-p fields A=A_L=M^(B_L x B), B'=B_J'=M^(B x B_J), and degree-p^2 compositum C=C_LJ=M^(B_L x B_J) are as in HEAT-011. The Galois set of K-embeddings of C into M is the Cartesian product of the two degree-p embedding sets. All geometric endomorphisms of E are defined over K and End^0(E)=Q(i): the curve has j=1728 and the CM automorphism is defined over K.

Literature audit on 2026-12-09: B. Mazur, K. Rubin, A. Silverberg, Twisting commutative algebraic groups, Journal of Algebra 314 (2007), 419–438, DOI 10.1016/j.jalgebra.2007.02.052, https://www.sciencedirect.com/science/article/pii/S0021869307001779 (publisher abstract), https://arxiv.org/abs/math/0609066 (abstract). The indexed text of the authors' preprint, Proposition 1.6 and Corollary 2.5, describes the general Hom and isogeny construction; direct PDF open failed, so no complete PDF inspection is claimed. Torsion and twists of abelian varieties, DOI 10.1112/blms.12952, https://londmathsoc.onlinelibrary.wiley.com/doi/full/10.1112/blms.12952, Definition 2.1 and Example 2.2 (retrieved HTML), also describes twists and restriction of scalars. Searches additionally located the established regulator finite-index identity and normalization issues in Dokchitser–Evans–Wiersema, On a BSD-type formula for L-values of Artin twists of elliptic curves, DOI 10.1515/crelle-2020-0036 (indexed excerpt, not a full PDF inspection). General twisting, trace-zero factors, Schur's lemma and regulator index formulas are not claimed as new. Candidate contribution is the specialized tensor isogeny kernel and saturated mixed-lattice control for this Kummer family, with the precise no-isogeny obstruction. No exhaustive priority or independent proof audit.

### 2. Explicit four-factor isogeny

Write X=Res_(C/K) E, X_A=Res_(A/K) E, X_B=Res_(B'/K) E. Let T_A=ker(Tr_(A/K):X_A->E) and T_B=ker(Tr_(B'/K):X_B->E). Here trace is the morphism obtained by summing conjugate points; each kernel is connected, since over M it is the kernel of the sum E^p->E, isomorphic to E^(p-1). The natural inclusions X_A->X and X_B->X become replication of the corresponding row or column coordinate over M.

Define Y_LJ as the intersection inside X of the two trace kernels Tr_(C/A) and Tr_(C/B'), where the target restrictions to K are implicit. Over M identify X with E^(p x p). The two trace maps are row and column sums. Their common kernel is isomorphic to E^((p-1)^2) by freely choosing the upper-left (p-1) by (p-1) block and solving the last row and column by negative sums. In particular it is connected, so the common kernel is an abelian subvariety over K, not just its identity component.

There is a K-morphism
    f:E x T_A x T_B x Y_LJ -> X
given by the sum of the four inclusions (E is replicated constantly). Over M let e_1,...,e_p denote the standard lattice of one p-element embedding set. The zero-sum sublattice has basis e_i-e_p, i=1,...,p-1, and the constant sublattice has basis 1=(1,...,1). Denote by D_p the p-by-p integer matrix with columns (e_1-e_p,...,e_(p-1)-e_p,1). The two single-row factors, constant factor and mixed factor of f have exactly the tensor-product columns of D_p tensor D_p, up to reordering. The mixed lattice is the tensor of the two zero-sum lattices, as also follows from the free upper-left block description. Thus f is an isogeny.

Add the first p-1 rows of D_p to its last row and then subtract the first p-1 columns from the last column. These integral unimodular operations give diag(1,...,1,p). Tensoring the two unimodular transformations proves that the Smith diagonal of D_p tensor D_p consists of
    1 repeated (p-1)^2 times,
    p repeated 2(p-1) times,
    p^2 repeated once.
The entries may be ordered as written by a permutation. Consequently, over M, the kernel of f as a group scheme is isomorphic to
    E[p]^(2(p-1)) x E[p^2].
This is an M-isomorphism, not an asserted decomposition of the kernel as a K-Galois module. E is an elliptic curve in characteristic zero, so deg[n]=n^2. The geometric degree is therefore exactly
    deg(f)=p^(4p).
Equivalently det(D_p tensor D_p)=p^(2p) in absolute value. No computation of E(C) or BSD is used in this argument. The geometric kernel is killed by p^2, but the exponent of an arithmetic point-lattice index must be justified separately.

### 3. Mixed trace projectors on Mordell-Weil and exact regulator identity

Let V_C=E(C) tensor_Z Q. Use the absolute canonical height on E (not the height multiplied by the number-field degree), with pairing defined by half the quadratic polarization. It is positive definite on V_C after extension to R, and Galois invariant on E(M) tensor Q because E is defined over Q. Put
    e_A=P->(1/p) Tr_(C/A) P,
    e_B=P->(1/p) Tr_(C/B') P,
viewing the target spaces inside V_C. They are the orthogonal projections onto E(A) tensor Q and E(B') tensor Q. Indeed identify V_C with the B_L x B_J invariants of E(M) tensor Q. Galois descent of invariants holds after tensoring: averaging over the subgroup sends any invariant rational vector to a rational multiple of a trace of a point. On this invariant space the trace averages are the full group averages over, respectively, the second B and the first B factor. To check the first equality, average over the second B factor, whose action on the embeddings of B' has stabilizer B_J of index p; the vector is B_J-invariant. The second equality is analogous. These two group averages commute since the two factors commute, and are self-adjoint by height invariance.

Hence the four commuting orthogonal idempotents are
    e_0=e_A e_B, e_1=e_A(1-e_B),
    e_2=(1-e_A)e_B, e_3=(1-e_A)(1-e_B).
They sum to identity and their images are pairwise orthogonal for the absolute canonical height. The first projects to E(K) tensor Q; the last image W is the common zero trace space on rational vectors. Its dimension equals
    dim_Q W=rho(C)-rho(A)-rho(B')+rho(K)=m_LJ.
It is also the rational Mordell-Weil space of Y_LJ under X(K)=E(C) and the identification by the two trace morphisms. Kernel-after-tensoring equals tensor-of-kernel by exactness of rational localization, and connectedness of Y_LJ was proved above.

For the free lattice Lambda=E(C)/E(C)_tors, inside V_C, define Lambda_i=Lambda intersect im(e_i). All four are saturated in Lambda. Write Lambda_sum=direct sum_i Lambda_i. Each p*e_A and p*e_B sends Lambda into Lambda (trace of a point is a point, torsion maps to torsion). Each p^2 e_i is therefore integral on Lambda, and
    p^2 Lambda subset Lambda_sum subset Lambda.
In particular Lambda/Lambda_sum is a finite p-primary group killed by p^2, with index I satisfying 1<=I<=p^(2 rho(C)). This bound is valid for the saturated lattices as defined, with no assumption that all invariant vectors modulo torsion have invariant point representatives. In particular do not replace Lambda_0 by the image of E(K) modulo torsion without a separate saturation calculation.

Define Reg_abs(Lambda_i) using the restricted absolute height pairing on a Z-basis of Lambda_i, and use determinant 1 in rank zero. Since the spaces are orthogonal, the Gram matrix for the concatenated bases is block diagonal. Since the change-of-basis matrix from a basis of Lambda has determinant of absolute value I, we obtain the exact identity
    Reg_abs(E/C)= product_i Reg_abs(Lambda_i) / I^2.
If a conventional regulator normalized by the degree of C is used, the determinant scales by [C:Q]^rho(C); the identity here deliberately uses a single absolute pairing on all lattices. It does not determine the mixed regulator or its rank. The geometric degree of f does not imply equality with the arithmetic index I.

### 4. No isogeny comparing different mixed factors over K

Over M the four factors are powers of E. The action of H on the geometric coordinate lattice of Y_LJ is the tensor product of the two zero-sum representations of the degree-p embedding sets. Rationally this is the absolutely irreducible representation W_LJ with character tau_L tensor tau_J, by HEAT-010/011. This assertion follows also from the explicit common-kernel embedding over M; the coordinate action permutes the two sets separately.

For any pair Y_LJ, Y_UV, every geometric rational homomorphism over M is a matrix with entries in End^0(E)=K, using their M-isomorphisms with E^((p-1)^2). All these endomorphisms of E are fixed by H. A matrix descends to K exactly when it intertwines the two coordinate actions (Galois descent of morphisms). Tensoring with Q commutes with the finite invariants; clearing denominators gives the corresponding genuine homomorphisms up to rational scaling. Thus
    Hom_K^0(Y_LJ,Y_UV)=Hom_(K[H])(W_LJ tensor_Q K,W_UV tensor_Q K).
The same description applies to geometric rational homomorphisms, since all coordinate matrices with entries in End^0(E) are already defined over M. By absolute irreducibility and inequivalence of the ordered-pair characters,
    Hom_K^0(Y_LJ,Y_UV)=0 if (L,J)!=(U,V),
    End_K^0(Y_LJ)=K.
The latter is a field; Poincare complete reducibility over K would give a nontrivial idempotent if Y_LJ had a nontrivial proper K-abelian subvariety. Hence Y_LJ is K-simple, although over M it is a power of E and is generally not geometrically simple. Different ordered pairs are not K-isogenous, even for (L,J) and (J,L) with L!=J. This last assertion is consistent with the equality of rational-norm Dirichlet series from conjugation in HEAT-011: it is not equality of labeled local Euler factors at every prime ideal of K.

For clarity, complex conjugation sends Y_LJ up to K-isomorphism to the conjugate of Y_JL by the same row-swap argument in HEAT-011; at least a K-isogeny follows from the corresponding coordinate representations. The Q-Weil restrictions Res_(K/Q) Y_LJ base-changed to K are products of Y_LJ with its K-conjugate. Therefore if the two unordered pairs {L,J} and {U,V} differ, any Q-homomorphism of their Weil restrictions would base-change to a K-homomorphism between products of disjoint ordered-pair factors. All four block Hom spaces vanish. In particular no Q-isogeny between such restrictions exists.

The L-function of Y_LJ over K, with common omitted factors, is the mixed quotient F_LJ of HEAT-011: this follows from the isogeny f and the corresponding single-row trace-zero isogenies, or directly from its coordinate representation. The rank of Y_LJ(K) is m_LJ. Thus the central-order comparison t_LJ=m_LJ is precisely a BSD rank statement for these twisted abelian varieties, not a consequence of their geometric realization.

### 5. What height positivity alone cannot show

The positive definite H-invariant height on E(M) tensor Q makes its distinct rational isotypic subspaces orthogonal. One proof uses the central rational idempotents for the absolutely irreducible real-valued W_LJ, whose adjoint under a Galois-invariant pairing is obtained by replacing h by h^(-1); their real characters give self-adjoint idempotents. For any two different such representations their idempotents multiply to zero. This supplies orthogonality, not maps between different factors.

There is no purely representation-theoretic implication p^2*sum_L m_LL >=(p-1)*sum_LJ m_LJ from positivity of a Galois-invariant height and the CM complex structure. To see the limitation, construct abstract rational H-modules by taking arbitrary direct sums of the rational W_LJ tensored with K; give each its invariant positive form by averaging a positive form over H, and use the standard Euclidean form on K in the basis (1,i) so multiplication by i is orthogonal. Use equal multiplicities for swapped pairs and let the involution swap the ordered factors and act by conjugation on K, to model the CM involution. Such modules can have only one diagonal block (plus any chosen trivial summand), or only one swapped off-diagonal pair. Their mixed multiplicity sums have opposite signs in the proposed inequality. These are abstract countermodels to a deduction from these structural constraints alone, NOT realizability claims for actual Mordell-Weil groups, and do not rule out inequalities using Selmer conditions, ramification, point geometry or analytic nonvanishing.

Thus this particular isogeny/height route gives exact lattice and regulator information but cannot on its own resolve the central-order obstacle. The distinction between an arithmetic rank inequality and its analytic analogue must also remain explicit.

### 6. Handoff and limits

- Proved the explicit four-factor K-isogeny with geometric kernel E[p]^(2(p-1)) x E[p^2] over M and degree p^(4p); no assertion on its K-Galois splitting.
- Proved four orthogonal rational trace projections, the saturated p-primary lattice index bound and regulator product identity with absolute normalization.
- Proved K-simplicity and the ordered-pair Hom obstruction, and the corresponding distinct-unordered-pair obstruction over Q after Weil restriction. These follow from standard twisting and representation theory; the specialized application is candidate only.
- Executed exact integer matrix checks in JavaScript for p=3,5,7,13: 65,104 checks, including explicit unimodular Smith transformations for the tensor matrix, Smith multiplicities and projector resolution/orthogonality on all coordinate basis vectors. p=3,7 are algebraic fixtures only. These checks are not tests of actual curve ranks, actual point-lattice indices, or L-function orders. Full Node suite and independent formal proof checking not run.
- Added HEAT-012 to ORIGINAL-PROOFS.md with priority pending. Next: use additional arithmetic beyond the isogeny/height formalism, e.g. local Selmer conditions in the mixed trace-zero factors, or abandon the fixed-level approach if that does not supply an analytic bridge. No proof of BSD or RH, no bound on the actual mixed analytic orders.


---

## HEAT-013. Mixed mod-p filtration, torsion-field Selmer bound and local Frobenius dimensions

**Status:** Candidate application — priority pending. No new claim for general Selmer or modular representation theory.

**Origin:** [theory-heat-mixed-selmer-filtration.md](theory-heat-mixed-selmer-filtration.md), from d3e3764bf69c3cba60a3901be09e46b02114910e.

Continuation of HEAT-012 at d3e3764bf69c3cba60a3901be09e46b02114910e. This stage chooses multiplication-by-p descent on the mixed trace-zero variety rather than treating the geometric kernel of the four-factor isogeny as a split Galois module. We prove a uniform computable-in-principle class-group upper bound on the arithmetic rank and an exact local dimension formula. Neither a concrete class group nor the exceptional local Selmer conditions are evaluated here. No analytic rank bound or BSD proof.

### 1. Hypotheses and established inputs

Keep E_D:y^2=x^3-D^2*x over Q, K=Q(i), and two marked points satisfying the full split affine Kummer-image hypotheses at a fixed good split auxiliary prime p>=5. Take N=1 and M, H=B x B, B=V semidirect F_p^*, V=F_p^2 as in HEAT-010--012. Set T=K(E[p]) and Delta=Gal(T/K)=(F_p^*)^2. The two scalar coordinates define characters u,v of the absolute Galois group of K into F_p^*. The full-image assumption is essential. For projective forms L,J choose l,j representing them. The degree-p fields A_L,B_J' give the mixed trace-zero variety Y=Y_LJ of dimension (p-1)^2.

Known literature checked 2026-12-09: Mazur, Rubin, Silverberg, Twisting commutative algebraic groups, J. Algebra 314 (2007), 419–438, DOI 10.1016/j.jalgebra.2007.02.052, publisher abstract and indexed text of Section 4 (https://studyres.com/doc/7907669/twisting-commutative-algebraic-groups-introduction-in). The tensor-twist construction is established. Bjorn Poonen, The Selmer group, the Shafarevich-Tate group, and the weak Mordell-Weil theorem, https://math.mit.edu/~poonen/f01/weakmw.pdf, indexed page 8, describes unramified Selmer conditions and finite class-group computation. Poonen, Lectures on rational points on curves, https://www-math.mit.edu/~poonen/papers/curves.pdf, indexed Lemma 4.6.6, gives the good-reduction local condition. Strong Selmer Companion Elliptic Curves, https://escholarship.org/uc/item/17d2s662, indexed Lemmas 1.3.3–1.3.4, discusses local dimensions for twists. Brian Conrad, Abelian Varieties, Spring 2015, indexed discussion around Exercise 3.9.9, https://math.stanford.edu/~conrad/249CS15Page/handouts/abvarnotes.pdf, concerns the Kummer unramified cohomology and S-units. Only web text/abstracts and indexed excerpts were retrieved; no full PDF or page-image audit is asserted. The usual Selmer exact sequence, Kummer class-group sequence, augmentation-ideal filtration of a cyclic group in characteristic p, and elementary Jordan theory are established mathematics. Candidate contribution is the specialized filtration, the common torsion-field bound, and the local formula for the marked mixed varieties. No exhaustive priority or independent proof audit.

### 2. A torsion filtration with a common semisimplification

Let A_0 be the augmentation submodule of F_p[F_p], the permutation space of the p-element affine line, with sum of coefficients zero. The first B acts by z -> u*z+l(U) and the second by z -> v*z+j(W). By the connected common trace kernel of HEAT-012, over M the geometric p-torsion consists of matrices of E[p] entries with every row and column summing to zero. This description is Galois equivariant, hence
    Y[p] = E[p] tensor A_0(L) tensor A_0(J)
as F_p Galois modules. Here the two augmentation modules refer to the indicated actions, not to an arbitrary choice of a splitting over K. The Galois action on E[p] is the sum of the two characters u and v.

Identify the first permutation space with F_p[t]/(t^p-1)=F_p[x]/x^p, x=t-1; the basis t^z indexes the affine line. Translation by b=l(U) acts by multiplication by t^b. Scaling by u sends t to t^u, hence x to (1+x)^u-1=u*x modulo x^2. The augmentation subspace is the ideal (x), with stable filtration (x^i), i=1,...,p, and one-dimensional quotient (x^i)/(x^(i+1)) of character u^i for i=1,...,p-1. Translation acts trivially on these quotients. The other row gives v^j for j=1,...,p-1. Tensor the two filtrations over F_p (for instance filter by total degree, then refine within each degree). Tensoring with the two lines of E[p] gives composition factors
    u^(i+1) v^j and u^i v^(j+1), 1<=i,j<=p-1.
Each character of Delta occurs exactly twice, since residues 1,...,p-1 exhaust Z/(p-1) and shifting an exponent permutes that set. Thus the semisimplification of Y[p] is two copies of the regular module of Delta, inflated to H. It is the same for every ordered pair L,J. This is a semisimplification, NOT an isomorphism of the full Galois modules: the translations in H can act nontrivially.

The translation subgroup V x V acts on each row through the full additive group F_p because l and j are nonzero. Its invariants on a single augmentation module are the line spanned by x^(p-1), equivalently the constant vector sum_z t^z. This line is fixed by scaling as well. Taking invariants separately under the two independent translation groups gives (Y[p])^(V x V) = E[p] tensor two constant lines; E[p] is trivial under translations. The remaining Delta action is just u plus v, neither a trivial character under full image. Therefore
    Y(K)[p]=0.                                               (1)
This also excludes all nonzero K-rational p-power torsion by taking a suitable p-power multiple of a hypothetical point.

### 3. Global cohomological rank bound using only the torsion field

Let S be the finite set of places of K above p, the bad primes of E, the places ramified in M/K, and the archimedean places; S_T denotes the places above S. Including the ramified places explicitly avoids any implicit ramification claim. All mixed Y have good reduction outside S: over an unramified extension there they become powers of the good-reduction E, and the unramified descent of the abelian scheme is effective (equivalently apply the good-reduction criterion to a prime-to-residue-characteristic Tate module of the permutation twist). Their p-torsion and its filtration are unramified outside S.

Write G_(K,S) for the Galois group of the maximal extension of K unramified outside S, and H^1_S(K,F) for its continuous cohomology with a finite module F unramified outside S. This equals the unramified-outside-S subgroup of absolute H^1 by inflation-restriction. Kummer theory and good reduction give
    0 -> Y(K)/pY(K) -> Sel_p(Y/K) -> Sha(Y/K)[p] -> 0,
    Sel_p(Y/K) subset H^1_S(K,Y[p]).
No finiteness of the entire Sha is needed. By (1), dim_Fp Y(K)/pY(K) is the rank m_LJ.

For every short exact sequence of finite modules of G_(K,S), the long cohomology sequence bounds the middle H^1 dimension by the sum of the two outer H^1 dimensions. Iterating along the filtration in Section 2 yields
    m_LJ <= dim Sel_p(Y/K)
         <= 2 sum_(chi in Delta^) dim H^1_S(K,F_p(chi)).       (2)
In this notation Delta^ denotes all F_p-valued multiplicative characters of Delta. All factors are defined over F_p because Delta has exponent p-1. Since |Delta|=(p-1)^2 is prime to p, positive-degree Delta-cohomology on F_p-vector spaces vanishes by averaging. Inflation-restriction for T/K identifies each H^1_S(K,F_p(chi)) with the Delta-invariants of H^1_(S_T)(T,F_p) tensor F_p(chi). Indeed the maximal extensions unramified outside S and S_T can be taken equal over T: a normal closure of a finite extension unramified outside S_T remains unramified outside S, as T/K itself is unramified outside S. The restriction to T trivializes chi. The character eigenspaces over F_p form a direct sum, and as chi runs through all characters its inverse also runs through all. Thus
    sum_chi dim H^1_S(K,F_p(chi))
       = dim H^1_(S_T)(T,F_p).
The field T contains mu_p by the Weil pairing. Choose a primitive p-th root in T to identify the constant F_p module with mu_p over T (no Delta equivariance of this choice is required for the dimension). Kummer theory identifies this H^1 with the elements of T^*/T^*p having valuations divisible by p outside S_T: at such places residue characteristic differs from p, a unit has a p-th root in an unramified extension by Hensel's lemma and finite residue extension, and valuation of a p-th power in an unramified extension is divisible by p. Mapping the fractional divisor divided by p into the class group of the S_T-integers gives the exact sequence
    0 -> O_(T,S_T)^*/(O_(T,S_T)^*)^p
      -> H^1_(S_T)(T,mu_p) -> Cl(O_(T,S_T))[p] -> 0.
Surjectivity follows by representing an S_T-ideal class killed by p by a divisor whose p-fold multiple is principal outside S_T. The kernel consists of S_T-units modulo p-th powers after subtracting a principal divisor. T contains K and is totally imaginary, with r_2(T)=[T:K]=(p-1)^2 and no real places. The S-unit rank is r_2(T)-1+s_T, where s_T counts FINITE places in S_T. The root-of-unity factor contributes exactly one F_p dimension since roots of unity form a finite cyclic group and contain mu_p. Therefore, putting c_T=dim_Fp Cl(O_(T,S_T))[p], we have the unconditional upper bound under the fixed full-image hypotheses
    m_LJ <= dim Sel_p(Y/K)
         <= 2*((p-1)^2+s_T+c_T).                            (3)
Only the degree-(p-1)^2 torsion extension of K is needed on the right, not the much larger marked Kummer field. The use of S includes its ramification support, not its class group. This is an upper bound, not a computed Selmer dimension; it is uniform in L,J and may be very weak. Neither s_T nor c_T has been evaluated for any particular E in this stage. In particular (3) does not by itself establish the sign inequality from HEAT-011, and arithmetic bounds cannot be substituted for analytic orders without an additional theorem.

### 4. Exact local dimension outside S, retaining the nonsemisimple action

Let w be a finite place of K outside S and let Frobenius in H be ((U,u),(W,v)); the scalar eigenvalues on E[p] are u,v. The standard good-reduction Kummer condition is
    image(Y(K_w)/pY(K_w)) = H^1_ur(K_w,Y[p])
       = Y[p]/(Frob_w-1)Y[p].
For completeness, multiplication by p is etale on the good abelian scheme at w and a local point admits a p-division point over an unramified extension (solve in the algebraic closure of the finite residue field and lift). Thus the Kummer image is unramified. Reduction identifies Y(K_w)/pY(K_w) with the finite reduction group modulo p, since p is invertible on the formal group. Its dimension equals that of the rational p-torsion in the finite reduction, which equals dim ker(Frob_w-1) on Y[p]. Evaluation at Frobenius identifies unramified H^1 with the cokernel, whose dimension equals that kernel dimension. This proves equality.

Define a multiset B(u,b) of pairs (eigenvalue, Jordan size) for the augmentation module acted on by z -> u*z+b:
    if u!=1: {(u^i,1):1<=i<=p-1}, counting repetitions;
    if u=1,b=0: p-1 copies of (1,1);
    if u=1,b!=0: one copy of (1,p-1).
When u!=1, shifting the unique affine fixed point to zero conjugates the map to scalar multiplication. Its order divides p-1 so it is diagonalizable, and the filtration of Section 2 gives the eigenvalues with multiplicity. When u=1,b!=0, multiplication by t^b-1 is x times a unit in the truncated polynomial ring. On (x) it is a single nilpotent Jordan block of size p-1: the kernel of its kth power has dimension min(k,p-1). This proves the third case.

For z in {u,v}, consider a pair of blocks J_s(a), J_t(d) in the two rows. The tensor with the z-line contributes zero fixed vectors unless z*a*d=1, and contributes min(s,t) if z*a*d=1. To justify this even in characteristic p, identify the tensor with Hom from the dual of the first block to the second. Fixed vectors are intertwiners from the inverse transpose of the first block to the z-scaled second block (equivalently move the scalar to either block). Inversion preserves a single Jordan block size for nonzero eigenvalue; its nilpotent part is the original nilpotent times a unit polynomial. Equal eigenvalues reduce the Hom space to maps of cyclic F_p[t]-modules of lengths s,t, dimension min(s,t); unequal eigenvalues give zero. No characteristic-zero tensor Jordan decomposition is assumed.

Consequently
    dim H^1_ur(K_w,Y[p])
      = sum_(z in [u,v]) sum_((a,s) in B(u,l(U)))
          sum_((d,t) in B(v,j(W))) 1_(z*a*d=1) min(s,t).      (4)
The first sum counts multiplicity even when u=v. In particular for u=v=1 the dimension is 2(p-1)^2 if both affine translations vanish, and 2(p-1) if at least one is nonzero. Thus equal semisimplification does not determine the local dimension. For u=v=1 the individual translation projections depend on L,J; a fixed nonzero row vanishes for exactly one projective form. The full affine image supplies such conjugacy classes, and Chebotarev gives eligible places realizing them. This is an actual distinction of local dimensions, not a claim that the global Selmer dimensions differ.

### 5. Handoff and limits

- Established the common mod-p composition factors, absence of rational p-torsion, and the bound (3) for arithmetic ranks and p-Selmer dimensions, with no assumption of BSD or finiteness of Sha beyond its p-torsion.
- Derived (4) using the actual affine actions, including their nonsemisimple translation blocks. The companion script computes matrices of the augmentation action in the basis e_i-e_(p-1), independently takes modular matrix rank of z*(A tensor B)-I, and compares to (4) for all affine maps and both scalar choices at p=3,5,7. Executed 4,400 checks PASS in JavaScript. p=3,7 are algebraic models only, not CM-split applications. The checks concern local linear algebra, not actual global or local Selmer computations at exceptional places.
- HEAT-013 recorded in ORIGINAL-PROOFS.md as candidate application, priority pending. No claim that general Selmer descent or modular augmentation theory is novel.
- Next: exploit the extension data in the torsion filtration, impose the finite exceptional local conditions and compute a genuine example; a uniform bound cannot resolve the diagonal/off-diagonal comparison. In particular no analytic rank equality or bound, no global class-group calculation, no full Node suite or independent proof-assistant verification. No proof of BSD.


---

## HEAT-014. Adjacent marked Kummer cup obstructions and refined Selmer loss bound

**Status:** Candidate application — priority pending. The general augmentation-filtration Bockstein/Massey theory is established.

**Origin:** [theory-heat-mixed-cup-obstructions.md](theory-heat-mixed-cup-obstructions.md), from c3572ba7ee2fc0ac7b7ecb0f5aaef49e6a407f1e.

Continuation of HEAT-013 at c3572ba7ee2fc0ac7b7ecb0f5aaef49e6a407f1e. This stage retains extension data in the mod-p mixed torsion module and proves a refined arithmetic upper bound, with explicit adjacent cup-product matrices. It does not evaluate these matrices over a number field or prove any analytic-rank assertion.

### 1. Hypotheses and literature

Keep E_D:y^2=x^3-D^2*x over Q, K=Q(i), p>=5 a good split prime, and the two marked points with full first-level split affine image of HEAT-010--013. Write M for their first division extension, T=K(E[p]), Delta=Gal(T/K)=(F_p^*)^2. Use the same S and S_T as HEAT-013, including the ramification support of M and primes over p. Put Gamma=G_(K,S), and write H^q_S for its cohomology. Fix the two marked projective forms L,J, with nonzero representatives l,j. Set b(g)=l(U_g), c(g)=j(W_g), where U_g,W_g are the two affine translation rows. The scalar coordinates u(g),v(g) are F_p^*-valued characters. The affine composition law says b(gh)=b(g)+u(g)b(h), c(gh)=c(g)+v(g)c(h). Thus b and c are cocycles with coefficients F_p(u) and F_p(v), respectively. Their restrictions to G_(T,S_T) are nonzero homomorphisms by the full image and the nonzero forms.

Literature checked on 2026-12-09: Yeuk Hay Joshua Lam, Yuan Liu, Romyar Sharifi, Preston Wake, Jiuya Wang, Generalized Bockstein maps and Massey products, Forum of Mathematics, Sigma (2023), DOI 10.1017/fms.2022.103, https://doi.org/10.1017/fms.2022.103, publisher HTML abstract and introductory Theorem A; https://arxiv.org/abs/2004.11510, abstract. The paper explicitly studies augmentation-filtration connecting maps and Massey products. That general framework is established and is not claimed as new. Searches also retrieved the indexed discussion in Colliot-Thelene and Skorobogatov, The Brauer-Grothendieck group, Section 1.3.4, of Kummer sequences, cup products and cyclic algebras. No complete source PDF analysis is claimed. The elementary long exact sequence, truncated logarithm, Kummer cup product, and Hilbert norm-residue symbol are known ingredients. Candidate contribution is the specialized two-variable adjacent obstruction and the resulting exact loss of two dimensions plus the sum of obstruction ranks for the marked mixed Selmer bound. Priority pending; no exhaustive specialist audit.

### 2. A logarithmic coordinate basis for the entire affine module

In the first row write x=t-1 in F_p[t]/(t^p-1)=F_p[x]/x^p, and use
    X=log(1+x)=sum_(n=1)^(p-1) (-1)^(n+1)*x^n/n.
All denominators are invertible. This change of coordinate has linear coefficient one, and thus gives the same truncated algebra F_p[X]/X^p. In the second row use the corresponding variable Z. The identities
    log(t^u)=u X,    t^b=exp(b X)=sum_(n=0)^(p-1) b^n X^n/n!
hold modulo x^p. They follow from the characteristic-zero formal identities truncated in degrees less than p: every coefficient involved in those degrees has denominator prime to p, so reduction mod p is valid. Integer representatives of u,b may be used, with the result independent of the representative since t^p=1. The affine action t^a -> t^(u*a+b) is substitution t -> t^u followed by multiplication by t^b, not an algebra automorphism when b!=0.

For either torsion character z=u or z=v, the corresponding direct summand W_z of Y[p] has basis e_ij=X^i Z^j for 1<=i,j<=p-1. From HEAT-013 and the preceding identities its exact action is
    g e_ij = z(g) u(g)^i v(g)^j
             exp(b(g) X) exp(c(g) Z) X^i Z^j,
with X^p=Z^p=0. The tensor with the z-line of E[p] is implicit. This is a linear action on the ideal spanned by the indicated monomials, not an action by algebra automorphisms. In particular it retains all translation data, unlike the semisimplification.

Let F^k W_z be the subspace spanned by monomials of total degree >=k. For 2<=k<=2p-2 the associated grade A_(k,z)=F^k/F^(k+1) is the direct sum of the characters chi_ij=z*u^i*v^j over i+j=k. Write F^k and A_k for the direct sums over both z-lines. Put F^(2p-1)=0. The composition factors are those of HEAT-013; the semisimplification is still two copies of the regular Delta module.

### 3. Exact first obstruction matrices

The adjacent two-grade extension is
    0 -> A_(k+1) -> F^k/F^(k+2) -> A_k -> 0.
Write D_k^q for its connecting map H^q_S(K,A_k)->H^(q+1)_S(K,A_(k+1)). In the monomial splitting, the only nonzero off-diagonal action terms from e_ij to degree k+1 are the factors chi_ij(g)b(g) on e_(i+1,j) and chi_ij(g)c(g) on e_(i,j+1), omitting indices >=p. No off-diagonal terms connect the two z-summands.

For a tuple h=(h_ij) in H^1_S(K,A_(k,z)), the component of D_k^1(h) at a degree-(k+1) monomial e_ab is therefore
    b cup h_(a-1,b_index) + c cup h_(a,b_index-1),
where in this formula b_index is the second integer index (not the cocycle b), and a missing source is zero. Equivalently, writing the target indices i,j:
    (D_k^1 h)_ij = [b] cup h_(i-1,j) + [c] cup h_(i,j-1).    (1)
The coefficient modules match because chi_ij=u*chi_(i-1,j)=v*chi_(i,j-1).

Proof: choose continuous cocycle representatives in the individual graded lines and lift to the monomial splitting of the extension. The inhomogeneous differential of a degree-one lift f is
    df(g,h)=g f(h)-f(gh)+f(g).
The diagonal part cancels by the cocycle condition. The remaining target component contributed by the first edge is b(g)*chi_(i-1,j)(g)*f_(i-1,j)(h), exactly the inhomogeneous cup product of b with that cocycle; the second edge is identical with c. This gives (1) with the displayed plus sign. The same computation for a lifted invariant vector gives D_k^0 as multiplication by the corresponding b,c classes. Changing a representative of l,j rescales the coordinate basis and does not change the ranks of the obstruction maps.

By exactness a class in H^1_S(K,A_k) lifts to the two-grade quotient precisely when D_k^1 vanishes. Lifting through the full remaining filtration requires more: this is only the first adjacent obstruction, not a sufficient global criterion. Higher connecting maps may involve compatible choices of lifts, as in the established generalized Bockstein/Massey theory.

Restriction to T is injective on H^q_S(K,F_p(chi)) for q>=0 by Hochschild-Serre and averaging over Delta, whose order is prime to p. More precisely it identifies the group with the Delta-invariant subspace of H^q_(S_T)(T,F_p) tensor F_p(chi). Thus (1) may be evaluated in eigenspaces over T, where all coefficient characters become trivial. After choosing a primitive p-th root in T, the images in absolute H^2 of cup products of degree-one Kummer classes can be tested by Hilbert norm-residue symbols. A nonzero such symbol certifies a nonzero obstruction. The converse is not asserted: H^2 of the restricted-ramification Galois group may contain classes that disappear in absolute cohomology. Local symbol tests alone are not claimed to compute the full D_k^1.

### 4. Refined global bound with no double counting

Set h^q(F)=dim_Fp H^q_S(K,F), and define the full connecting maps delta_k^q for
    0 -> F^(k+1) -> F^k -> A_k -> 0.
All H^0 and H^1 dimensions in this calculation are finite by HEAT-013; the ranks in question are finite since their domains are finite-dimensional. Exactness gives
    h^1(F^k)=h^1(F^(k+1))+h^1(A_k)
                  -rank(delta_k^0)-rank(delta_k^1).
Indeed the image of H^1(F^(k+1)) in H^1(F^k) has kernel im(delta_k^0), and the quotient by that image is ker(delta_k^1). Also
    rank(delta_k^0)=h^0(A_k)+h^0(F^(k+1))-h^0(F^k).
Summing over the complete filtration, the H^0 terms telescope. By HEAT-013, H^0(Y[p])=0. There are exactly two trivial composition factors across the two z-summands, so sum_k h^0(A_k)=2. By the regular semisimplification and torsion-field calculation of HEAT-013,
    sum_k h^1(A_k)=2*((p-1)^2+s_T+c_T)=B_T.
Here s_T counts finite places of S_T and c_T is the dimension of Cl(O_(T,S_T))[p]. Hence the exact identity
    h^1(Y[p])=B_T-2-sum_k rank(delta_k^1).                  (2)
In particular the loss of two dimensions is unconditional under the full image; no cup-product nonvanishing hypothesis is needed. It can also be seen at the top adjacent step: the two trivial graded lines are the monomials (p-2,p-1) in W_u and (p-1,p-2) in W_v, of degree 2p-3. Their connecting images into the top grade are the nonzero b and c classes in separate torsion summands. This gives rank two, agreeing with the telescoping computation.

Naturality of the long exact sequence for the quotient map F^k->F^k/F^(k+2) shows that the composite of delta_k^1 with the map H^2(F^(k+1))->H^2(A_(k+1)) is precisely D_k^1. In particular rank(delta_k^1)>=rank(D_k^1) separately for each k. Summing these inequalities in (2) is legitimate: each term is a distinct loss in a telescoping exact dimension formula, not a repeated subtraction from the same graded space. Define D_(2p-2)^1=0. We obtain
    rank Y(K) <= dim Sel_p(Y/K) <= h^1(Y[p])
                <= B_T-2-sum_(k=2)^(2p-3) rank(D_k^1).     (3)
This is a sharper version of HEAT-013. The two-dimensional loss is proved uniformly, and every additional certified nonzero cup-obstruction rank further sharpens the bound. There is no positive lower bound for the sum of cup ranks claimed here. The data b,c depend on the pair L,J, so the formula gives a concrete mechanism to distinguish pairs despite their common composition factors. It does not prove that the ranks actually differ for any particular curve.

This bound is on arithmetic rank and the p-Selmer dimension. The right side has not been evaluated numerically for an actual number field. Exceptional local Selmer conditions at places in S can reduce the dimension further. No Sha finiteness assumption and no BSD assumption is used, but there is also no bridge to analytic order. In particular (3) does not imply the inequality on t_LJ in HEAT-011.

### 5. Handoff and limits

- Derived the exact affine action in truncated logarithmic coordinates, the adjacent two-variable cup obstruction (1), the exact full cohomology loss formula (2), and improved rank bound (3).
- Exact JavaScript checks at p=3,5,7,13 verified the truncated exponential and logarithm identities, the independently substituted affine action, and adjacent coefficients. 79,212 scalar/vector identity checks PASS. The two-variable edge checks are elementary coefficient consistency checks, not actual cohomology computations. p=3,7 are algebraic fixtures only. No class group, Hilbert symbol, global Selmer matrix or exceptional local condition was computed. Full Node suite and independent proof-assistant verification not run.
- HEAT-014 added to ORIGINAL-PROOFS.md as candidate application, priority pending; established generalized Bockstein and Massey theory excluded from novelty.
- Next: do not count merely proposed cup obstructions as nonzero. Construct actual Kummer representatives over the fixed torsion field, evaluate certified cup-map ranks (including restricted-ramification issues), and impose the exceptional local Selmer conditions. Alternatively, redirect to a genuine analytic mechanism if rank computations do not offer such a bridge. No proof of BSD or RH.


---

## HEAT-015. Marked cup isotropy, class-group kernel and local duality rank certificate

**Status:** Candidate application — priority pending. Classical local/global duality and Hilbert symbols are established.

**Origin:** [theory-heat-marked-cup-duality.md](theory-heat-marked-cup-duality.md), from 751152e075fb0356ede867c985e9ad9b57fa4862.

Continuation of HEAT-014 at 751152e075fb0356ede867c985e9ad9b57fa4862. This stage establishes a vanishing result for cups of marked classes, a class-group description of what local symbols can miss, and an exact rank criterion for the cross-character cup maps on the original ramification set. It also constructs provably nonzero adjacent obstructions after enlarging that set, but does not use this enlargement to claim an improvement of the original numerical rank bound. No BSD or RH proof.

### 1. Hypotheses and sources

Retain E_D:y^2=x^3-D^2*x over Q, K=Q(i), fixed good split auxiliary prime p>=5, and two marked rational points P,Q with full first-level split affine image as in HEAT-010--014. Write E[p]=F_p(u) direct sum F_p(v), T=K(E[p]), Delta=Gal(T/K)=(F_p^*)^2, and omega=u*v, the mod-p cyclotomic character by the Weil pairing. Use the same S as HEAT-013, containing all archimedean places, primes over p, and ramification and bad-reduction support. Write H^i_S for restricted-ramification Galois cohomology. Let B be the span of the two first-row Kummer classes of P,Q in H^1_S(K,F_p(u)), and C the corresponding second-row span in H^1_S(K,F_p(v)). The full image gives dimension two for each span. In HEAT-014, b is a nonzero element of B and c is a nonzero element of C.

Known inputs checked 2026-12-09: T. Fisher, The Cassels–Tate pairing and the Platonic solids, Journal of Number Theory, DOI 10.1016/S0022-314X(02)00038-0, https://doi.org/10.1016/S0022-314X(02)00038-0, Lemmas 2.3–2.4 (retrieved text), states local annihilator properties for unramified classes and dual-isogeny Kummer images. For the Brauer injection see K. Kedlaya, Class Field Theory, Theorem 7.2.13, https://kskedlaya.org/cft/sec_ideles-cohom2.html (retrieved HTML). K. Cesnavicius, Poitou–Tate without restrictions on the order, https://www.imo.universite-paris-saclay.fr/~kestutis.cesnavicius/poitou-tate.pdf, Theorem 5.1 and Example 5.4, printed pp.22–23, actual PDF pages 21–22 visually inspected, gives the relevant global duality and class-group kernel formula. Ordinary reduction of CM elliptic curves at good split primes and the connected-etale inertia characters are standard; A. Lozano-Robledo, Uniform boundedness, indexed Lemma 8.2, https://alozano.clas.uconn.edu/wp-content/uploads/sites/490/2014/01/lozano-robledo_ramification_bounds_v30.pdf, retrieved excerpt only, gives the ordinary inertia description. No complete source audit for that last excerpt. Generalized Bockstein theory remains the established input cited in HEAT-014. These classical duality and linear algebra ingredients are not claimed as new. Candidate contribution is their specific application to the marked mixed-module obstruction and the explicit rank and auxiliary-prime certificates below. Priority pending; no exhaustive specialist audit.

### 2. The marked classes have vanishing pairwise local cups

Let k=K_w for any finite place. Because p splits in the CM ring Z[i], the two eigenvalues of i on E[p] are distinct roots of X^2+1 modulo p. The two idempotent projectors can be represented by polynomials in the endomorphism i with integer coefficients, reduced modulo p. The Kummer image of E(k)/pE(k) is preserved by these endomorphisms by functoriality. Thus each projection of each marked Kummer class, regarded as an E[p]-valued class on its own line, is itself in the local Kummer image. This is stronger than merely knowing that the original unprojected class is in the image.

Local Tate duality for the self-dual isogeny [p] and the principal polarization says that the Kummer image is its own annihilator for the cup pairing induced by the Weil pairing. The restriction of the Weil pairing to the product of the two distinct lines is perfect and identifies their tensor with mu_p. Therefore, for any b_0 in B and c_0 in C,
    loc_w(b_0 cup c_0)=0 in H^2(k,mu_p).
This is a vanishing of the individual cross cup, not just of the sum of two cross terms for unprojected points.

We also show that all same-row marked cups vanish locally. For w not over p, the formal group E_1(k) is a CM-stable open subgroup of E(k) on which multiplication by p is an automorphism. The finite quotient E(k)/E_1(k) has p-torsion equivariantly isomorphic to E(k)[p]: lift a p-torsion coset and subtract the unique p-division in E_1(k) of its p-multiple. Its quotient modulo p has the same dimension in each of the two CM eigenspaces as its p-torsion. To see the eigenspace equality, restrict the finite group to its p-primary part and use the two idempotents of Z_p[i]=Z_p x Z_p; the equality of dimensions of A[p] and A/pA holds separately for each finite abelian p-group. Each line in E(k)[p] has dimension at most one. Hence each projected local Kummer image has dimension at most one, so two marked classes in the same row are proportional there. Graded commutativity of cup product in degree one, with p odd, makes the self-cup into the tensor-square character zero, and hence all same-row local cups zero.

For w over p, k=Q_p since p splits in K. E has good ordinary reduction by CM and the good split prime hypothesis. Its two residual inertia characters are the nontrivial mod-p cyclotomic character and the trivial character (the connected-etale ordinary sequence, and p>=5). In particular u and v restrict differently to inertia. Local Tate duality identifies H^2(k,F_p(u^2)) with the dual of H^0(k,F_p(v/u)); the latter is zero. Similarly H^2(k,F_p(v^2))=0. Thus the same-row cups vanish here too, without assuming any nonvanishing of the local marked Kummer images at p. The complex place contributes zero.

Restrict to T, where all coefficient characters are trivial and mu_p is contained in the field. Choosing a primitive p-th root identifies each coefficient line with mu_p. Every local cup just proved zero remains zero under restriction to any completion of T. The identification H^2(T,mu_p)=Br(T)[p] in absolute cohomology and the Brauer-Hasse-Noether injection therefore give zero globally after restriction. Since [T:K]=(p-1)^2 is prime to p, restriction on absolute H^2 over K is injective by corestriction. In conclusion every pairwise cup of the four marked directions is zero in absolute cohomology (with the matching tensor character), and every corresponding Hilbert symbol over T is trivial. This is a theoretical vanishing result, not a numerical symbol calculation.

### 3. Restricted-ramification kernel and unconditional cross-cup vanishing

The previous conclusion by itself does not imply zero in H^2_S. Define
    K_chi = ker(H^2_S(K,F_p(chi)) -> sum_(w in S) H^2(K_w,F_p(chi))).
Poitou-Tate duality identifies K_chi with the F_p-linear dual of the strict kernel
    ker(H^1_S(K,F_p(omega/chi)) -> sum_(w in S) H^1(K_w,F_p(omega/chi))).
For the strict kernel restrict to T. The degree of T/K is prime to p, so inflation-restriction identifies H^1 with the Delta-invariant twisted Hom space as in HEAT-013. The local restriction to T at each place is likewise injective because its degree divides (p-1)^2. The strict homomorphisms over T are unramified everywhere and vanish on the decomposition groups of all finite places in S_T. By abelian class field theory they factor exactly through Cl(O_(T,S_T))/p. Put A=Cl(O_(T,S_T))/p as an F_p[Delta]-module. The restriction condition on a homomorphism f:A->F_p is
    f(delta*a)=(omega/chi)(delta) f(a).
Thus the strict kernel has dimension dim A_(omega/chi), where A_eta is the eta-isotypic eigenspace of the actual class-group action. Consequently
    dim K_chi = dim A_(omega/chi).                          (1)
This derivation does not assume a K(pi,1) comparison for arbitrary etale sheaves.

In particular for chi=omega the dual coefficient is trivial over K itself. Its strict kernel consists of unramified cyclic p-characters of K with S split, and is zero since Z[i] has class number one. It follows that
    B cup C = 0 in H^2_S(K,mu_p).                           (2)
This is unconditional under the stage hypotheses and holds for the original S or any finite enlargement. Same-row cups land in K_(u^2) and K_(v^2), of dimensions dim A_(v/u) and dim A_(u/v), respectively. They vanish in restricted cohomology if the indicated eigenspaces are zero; in particular this holds if c_T=0. No claim is made that c_T or those eigenspaces vanish in an actual fixture. These kernels cannot be evaluated by local Hilbert symbols alone.

As a result, choosing candidate h entries in HEAT-014's D_k^1 only from the marked spans of the matching coefficients never yields a nonzero local symbol. Cross cups are actually zero in H^2_S; same-row cups can at most reveal the specified class-group kernels, and do not supply a local-symbol certificate. This delimits the proposed marked-only method.

### 4. Exact rank criterion for an opposite-character cup map

For fixed b in B consider the map
    C_b:H^1_S(K,F_p(v)) -> H^2_S(K,mu_p), h -> b cup h.
Let U and V' be the localization images in the sums over S of the local H^1 with coefficients u and v, respectively. All complex terms in degree one vanish. These are finite-dimensional dual ambient spaces under the sum of the perfect local cup pairings. Outside S the two global classes are unramified and the unramified subspaces are exact annihilators; equivalently use the finite-S Poitou-Tate exact sequence. Thus V'=U^perp. Put b_w=loc_w b and S_b={w in S finite:b_w!=0}. Let W_b be the direct sum of the independent one-dimensional lines F_p b_w supported at their individual places in the u-local ambient space. Then dim W_b=|S_b| and loc(b) belongs to W_b intersect U. The individual local invariant values of C_b(h) form exactly the restriction of the functional given by loc(h) in V' to W_b, in the basis of b_w. The annihilator of that image in W_b is W_b intersect (V')^perp=W_b intersect U. Hence its dimension is
    rank C_b = |S_b| - dim(W_b intersect U).               (3)
Equality here uses injectivity of H^2_S(K,mu_p) into the local sum, established in Section 3 using class number one. The local invariant coordinates satisfy the reciprocity sum zero; the formula explains this constraint because the total vector loc(b) is in U. In particular rank C_b<=max(0,|S_b|-1). It vanishes when b is supported at at most one place, and is positive exactly when some individually supported multiple of b_w is absent from the global localization image U. Identical statements hold with u,v and b,c exchanged.

This is an exact rank criterion for the cross-character component of the adjacent map D_(p-1)^1: in the u torsion summand, source e_(p-2,1) has coefficient v and its b-edge to e_(p-1,1) has coefficient omega. In the v torsion summand, source e_(1,p-2) has coefficient u and its c-edge to e_(1,p-1) has coefficient omega. Each is a projection of D_(p-1)^1 restricted to the indicated source summand. Because the two z-summands are independent, their ranks add as a lower bound for rank D_(p-1)^1. Thus HEAT-014 implies
    rank Y(K) <= B_T - 2 - rank C_b - rank C_c,
where C_c uses the opposite-character domain H^1_S(K,F_p(u)).
The two ranks are exact if U,V' and the localized marked vectors are given; no actual global localization matrix was calculated here and no strictly positive rank for the original S is asserted. This bound does not require the marked-only classes to have any nonzero cups. They are in the kernel by (2).

### 5. Provably nonzero auxiliary-prime obstructions, with the cost stated

There is a way to certify nonzero ranks without numerically searching for a symbol, but it changes the ramification set and must not be used to claim a free improvement of HEAT-014.

By full affine image and Chebotarev over K choose any n distinct finite places q_i outside S whose Frobenius has u=v=1 and b,c both nonzero. These are available in positive density: the scalar identities and the two nonzero translation projections occur in the full affine image, and are conjugacy invariant conditions. Each q_i splits completely in T. Since K is a PID, take a generator pi_i of its prime ideal, with valuation one at q_i and zero at other finite places. Let S'=S union {q_i}. The Kummer class h_i of pi_i lies in H^1_(S')(K,mu_p). At q_i all three characters u,v,omega are locally trivial, and b and c are nonzero unramified characters. Local reciprocity (or the local Hilbert symbol between an unramified character and a uniformizer) gives nonzero inv(b cup h_i) and inv(c cup h_i) after identifying their local target lines with mu_p. More precisely an unramified character evaluates on a uniformizer through its nonzero value on Frobenius, up to reciprocity convention and chosen nonzero line identifications. At every q_j with j!=i both classes are unramified, so the cup is zero. This proves independent local certificate vectors for the n inputs in each of the two torsion summands.

In W_v, the source e_(1,p-1) has coefficient omega and its only available adjacent edge is b to e_(2,p-1), coefficient u*omega. In W_u, the source e_(p-1,1) has coefficient omega and its only available adjacent edge is c to e_(p-1,2), coefficient v*omega. Both source degrees are p. Thus in H^1_(S') we get
    rank D_p^1 >= 2n.
These are rigorous existence certificates in the enlarged restricted-ramification group, not computed prime identities or numerical Hilbert symbols. The dimension constant B_T in HEAT-014 increases by 2n*(p-1)^2 from the finite-place term alone because every q_i splits in T, while the S-class group quotient can shrink. Its actual change depends on the classes of the primes. We cannot simply subtract 2n from the original bound or conclude an improvement by adjoining primes. Actual Selmer conditions at q_i would also exclude extra ramified classes. This exercise identifies why auxiliary-prime nonvanishing is not by itself a solution to the original fixed-S problem.

### 6. Handoff

- Proved local pairwise marked-cup vanishing in all characters, absolute global vanishing, exact class-group eigenspace description of the restricted kernel, and unconditional restricted cross-cup vanishing since K has class number one.
- Derived exact local-duality rank criterion (3) and its contribution to HEAT-014 on the original S. No actual numerical rank for the fixed S has been computed.
- Constructed provably nonzero adjacent obstructions on enlarged S', explicitly accounting for the enlargement cost. No concrete q_i or field-specific Hilbert symbol evaluated.
- Exact finite linear-algebra replay: 6,144 checks PASS in JavaScript, p=3,5,7,13, local duality toy models of dimensions 1 through 6, 64 deterministic fixtures each. Tests verify rank, annihilator, reciprocity and support-bound identities for arbitrary subspaces, not global arithmetic. Full Node suite and independent proof-assistant verification not run.
- HEAT-015 recorded in ORIGINAL-PROOFS.md as candidate application, priority pending. The classical duality and Hilbert symbol statements are excluded from novelty. Next: compute actual original-S localization images for a specific curve, or leave this finite descent approach if no analytic connection emerges. No proof of BSD or RH.


---

## HEAT-016. Maximal CM subfield of marked Kummer tower and CM induction obstruction

**Status:** Candidate application — priority pending. Standard CM and induction theory excluded from novelty; no p-adic or complex rank order proved.

**Origin:** [theory-heat-maximal-cm-induction-obstruction.md](theory-heat-maximal-cm-induction-obstruction.md), from 8e97db4d9394083f860f5e639cae84d2350436e6.

Continuation of HEAT-015 at 8e97db4d9394083f860f5e639cae84d2350436e6. This is a field-theoretic obstruction to a particular proposed passage from the mixed Selmer calculation to p-adic Hecke L-functions. It does not rule out nonabelian Iwasawa theory, other constructions of p-adic L-functions, or a complex rank converse by a different method.

### 1. Hypotheses and literature

Keep E_D:y^2=x^3-D^2*x over Q, K=Q(i), p>=5 a good split auxiliary prime and two marked rational points P,Q with the full split affine image at every p-power level as in HEAT-006. For N>=1 put R=Z/p^N, U=R^*, M_N=K(E[p^N],p^(-N)P,p^(-N)Q), T_N=K(E[p^N]). Write G_N=Gal(M_N/Q) and H_N=Gal(M_N/K). These fields are normal over Q since the curve and marked points are rational. The full image assumption gives H_N=R^4 semidirect (U x U), with independent scalar multiplication of the two rank-two translation rows. Write V_N=R^4 for the translation subgroup, and D_N for the kernel of (u,v)->uv in U x U.

The standard characterization of CM fields by the embedding-independent complex conjugation and its centrality in a Galois closure is used below. Literature check 2026-12-09: Hida, The Iwasawa mu-invariant of p-adic Hecke L-functions, Ann. of Math. 172 (2010), 41–137, DOI 10.4007/annals.2010.172.41 (publisher abstract); Büyükboduk and Sakamoto, L-Invariants, p-Adic Heights, and Factorization of p-Adic L-Functions, IMRN 2023(4), 2867ff, DOI 10.1093/imrn/rnab322, introduction and Section 5.2 (retrieved HTML), describe the CM-field and ordinary hypotheses for Katz constructions and their factorization. Of particular relevance is Hara and Ochiai, On the p-adic L-function and Iwasawa main conjecture for an Artin motive over a CM field, J. Math. Soc. Japan 78 (2026), 751–797, DOI 10.2969/jmsj/94589458, https://www.jstage.jst.go.jp/article/jmath/78/3/78_751/_article/-char/en (publisher abstract): their construction includes a p-unramified Artin representation hypothesis and other technical conditions. The abstract alone is not a full theorem audit; we do not assert that every other construction of a p-adic L-function has that restriction. Searches also retrieved the standard CM characterization (Galois groups associated with CM-fields, DOI 10.1017/S0017089500009046, indexed Lemma 1.1; not a full PDF inspection). The existing CM main conjecture and infinitesimal lifting calculations in BSD-007, and the Bockstein work in BSD-010, are not repeated. The candidate deduction here is the precise maximal CM subfield of the marked full-image extension and the resulting obstruction to monomial induction of its translation-sensitive twists from CM subfields. General CM theory, Weil pairing, induction, and Katz theory are established, not new. No exhaustive proof or priority audit; no PDF was analyzed as a document.

### 2. Maximal CM subfield at every finite level

Let j be the actual complex conjugation in G_N. It interchanges the two distinct CM eigenspaces of E[p^N], because it acts on i by i->-i. Hence conjugation by j swaps the scalar coordinates (u,v) of H_N/V_N. On V_N it swaps the rows up to fixed invertible scalar factors; the proof below does not depend on these factors or the affine choice of division-point origins.

Let J_N be the normal subgroup of G_N generated by all commutators [j,g], g in G_N, where [a,b]=aba^(-1)b^(-1). It lies in H_N, since G_N/H_N has order two. Its image in U x U is exactly D_N: the commutator with an element of scalar coordinates (u,v) has coordinates (v/u,u/v), and every (a,a^(-1)) occurs. To prove containment in the inverse image of D_N even after normal closure, note that the product of scalar coordinates is preserved by conjugation by G_N. Equivalently it is the determinant on the torsion module and defines a character on H_N extending to G_N via the cyclotomic character.

In particular J_N contains some lift k of the scalar pair (-1,-1). Such an element acts on the translation group V_N by negation, regardless of its translation part. For every w in V_N the commutator [k,w] is the translation -2w. Since J_N is normal, [k,w] lies in J_N. Since p is odd, multiplication by -2 is a bijection on R^4. Thus V_N is contained in J_N. Together with its scalar image, this proves exactly
    J_N = V_N semidirect D_N
where the right-hand side means the full inverse image of D_N in H_N. It is also the kernel on H_N of the determinant uv.

By the Weil pairing M_N contains mu_(p^N), and the action of H_N on these roots of unity is precisely its torsion determinant. Therefore
    M_N^(J_N) = K(mu_(p^N)).                              (1)
The right-hand side is a cyclotomic CM field (indeed Q(mu_(4*p^N))) and is Galois over Q. Its degree over K is phi(p^N), since K and Q(mu_(p^N)) are linearly disjoint (their intersection would be K, which is ramified at 2 whereas the cyclotomic field of odd prime-power conductor is not).

We explain why (1) is the maximal CM subfield, including possibly nonnormal subfields. Any CM subfield F of M_N has CM normal closure inside M_N. One direct justification is the embedding characterization: every conjugate of F has an involution induced by the same complex conjugation on the algebraic closure, and each embedding of the compositum intertwines this involution with complex conjugation. This involution is nontrivial on the compositum, which is totally imaginary, and its fixed field is totally real since all embeddings carry fixed elements to real elements. Thus the normal closure is CM. Complex conjugation is central in the Galois group of a Galois CM field by that same embedding characterization. Hence all [j,g] and their conjugates act trivially on the normal closure of F. It follows that F is contained in M_N^(J_N). Conversely (1) is CM and is contained in M_N. This proves
    maximal CM subfield of M_N = K(mu_(p^N)).
No numerical number-field computation is involved.

The analogous torsion-field calculation is obtained by projecting away V_N: the maximal CM subfield of T_N is also K(mu_(p^N)). Its degree over K is phi(p^N), whereas [T_N:K]=phi(p^N)^2. In particular T_N is not CM under the stated full image. The degree-p fields A_L,B'_J and degree-p^2 composita C_LJ at N=1 from HEAT-011 are not CM: if they were, their degrees over K would divide p-1, which is impossible. The union of the M_N has no finite CM subfield outside the union of K(mu_(p^N)), since every finite subextension of the increasing union lies in some finite stage. This is not a statement that all subfields of that infinite union are Galois.

### 3. No CM-field monomial realization of translation-sensitive irreducibles

At a fixed level N consider a finite-dimensional complex representation rho of the absolute Galois group of K which factors through H_N and is nontrivial on V_N. Suppose it is isomorphic to an induced one-dimensional finite-order character Ind_(G_F)^(G_K) theta for a finite CM field F containing K (inside the same algebraic closure), where G_F denotes the absolute Galois subgroup. We do not initially assume F is contained in M_N.

In an induced representation, the group permutes the coset lines indexed by G_K/G_F. An element acting as identity must fix each line; in particular it belongs to G_F. Thus the kernel of rho, containing G_(M_N), is contained in G_F, and F is contained in M_N by Galois correspondence. Restriction of the action of G_(M_N) on the identity coset line also shows theta is trivial on G_(M_N). Therefore the inducing character factors through the subgroup H_F=Gal(M_N/F) of H_N. By the maximal CM result H_F contains J_N and hence V_N and a lift k of (-1,-1). The commutators [k,w]=-2w exhaust V_N. Every one-dimensional character of H_F is trivial on its commutator subgroup, hence theta is trivial on V_N.

Because V_N is normal in H_N, the induced representation is also trivial on V_N: the action on each coset line is through a conjugate of theta evaluated on an element of V_N. This contradicts the hypothesis on rho. We conclude that no such monomial realization exists. In particular this applies at N=1 to every double-row irreducible tau_L tensor tau_J in HEAT-010/011, since each factor is nontrivial on its translation row. It also applies to the single-row augmentation twists. Their explicit complex monomial induction over the torsion field T_1 from HEAT-011 is valid, but T_1 is not CM; there is no replacement by a single inducing finite-order Hecke character over a CM field.

More narrowly, any linear combination of induced characters from CM intermediate fields inside M_N with one-dimensional inducing characters factoring through their subgroups is trivial on the translation action in the representation-ring sense (inflated from H_N/V_N). Therefore such a virtual expression cannot equal a translation-sensitive irreducible. This does not exclude arbitrary virtual Brauer inductions through fields outside M_N, cancellation among larger representations, or other constructions using nonabelian Iwasawa algebras.

### 4. A separate ramification obstruction at the same prime

At N=1, for each place of K above p, the good ordinary CM representation E[p] has inertia characters the mod-p cyclotomic character and the trivial character, on the two different lines (as in HEAT-015). The cyclotomic character on inertia of Q_p is surjective onto F_p^*. Consequently there exists inertia g with u!=1 at one of these places (or v!=1 at the conjugate place). The character formula of HEAT-010 gives tau_L(U,u)=0 for u!=1, independently of translations. Hence the trace of tau_L tensor tau_J on that inertia element is zero, while its dimension is (p-1)^2>0. The element cannot act as the identity. Thus the finite Artin representation used for every mixed twist is ramified at p (in fact at both primes of K over p by swapping the rows). This excludes a direct invocation of a theorem requiring the Artin representation itself to be p-unramified, such as the construction described in the Hara–Ochiai abstract cited above. This does not show that a ramified twist lacks a p-adic L-function; other hypotheses or theories may apply.

### 5. Consequences for the research plan

The four-factor isogeny of HEAT-012 and exact Selmer obstruction formulas of HEAT-013--015 remain intact. They yield arithmetic information. However the complex Hecke factorization over T_1 in HEAT-011 cannot simply be converted into a product of the usual Katz functions by treating T_1 as a CM field, and a monomial replacement through a CM intermediate field cannot fix this. The ordinary hypothesis for E over K alone is not sufficient to apply every CM Hecke main conjecture to these twists. The two obstructions are precise and are independent of any unknown central zero. In particular neither an analytic upper bound nor a p-adic central order for Y_LJ has been proved in this stage. Even a suitable main conjecture relating the twisted Selmer module to a p-adic L-function would need a further comparison with the complex order to prove BSD.

A viable next direction, if pursuing this family, must either establish an applicable p-ramified Artin-twist Iwasawa theory (including control and interpolation hypotheses) or return to the original elliptic curve over K where known CM Iwasawa theory applies and seek genuinely new central-derivative information. Do not equate p-adic and complex orders, and do not assume the existence or nonvanishing of the missing p-adic functions. No proof of BSD or RH.

### 6. Handoff and checks

- Proved the maximal CM subfield identity uniformly at every level under full image, including nonnormal CM subfields.
- Proved the single-character induction obstruction for any finite CM inducing field and the p-ramification obstruction for the mixed Artin representation.
- Exact finite group arithmetic replay in JavaScript: p=3,5,7,13 and N=1,2, 55,728 checks PASS of the scalar commutator image, determinant fibers, (-1,-1) lift in the row-swap model and translation commutator formula. The model uses a pure row swap; the proof also covers affine origins and conjugation scalars. p=3,7 are algebraic fixtures only, not CM-split applications. Tests do not verify a specific number field or analytic theorem. Full Node suite and independent formal proof checking not run.
- Added HEAT-016 to ORIGINAL-PROOFS.md as candidate application, priority pending. No new claim for general CM characterization or Hecke induction.


---

## HEAT-017. Anisotropic initial form, two-variable torsion-character valuations and three-value test

**Status:** Candidate application — priority pending. The height pencil itself and general torsion-zero theory are established; the specific all-level valuation and finite certificate are candidates.

**Origin:** [theory-heat-katz-torsion-directions.md](theory-heat-katz-torsion-directions.md), from dcb31d0396c0f4e48682388b4b0c0e994165bf80.

Continuation of HEAT-016 at dcb31d0396c0f4e48682388b4b0c0e994165bf80. Return to the original elliptic curve over K, not the non-CM marked division fields. This stage gives an all-level sufficient criterion for nonvanishing at finite-order characters of an integral two-variable measure, exact valuation and exceptional-direction counts, and a three-value certificate for the criterion. It is not a theorem transferring the order of the p-adic zero to the complex zero at the original curve.

### 1. Scope and prior art

Miquel Calonge Fabregat, Elliptic units, derived Heegner classes and the p-adic Birch and Swinnerton-Dyer quotient of CM elliptic curves of rank two, arXiv:2611.09192v1, submitted 2026-11-06, https://arxiv.org/html/2611.09192v1, actual HTML read on 2026-12-09 at Sections 2.1–2.3, 3.1–3.4, Lemmas 3.1 and 3.4, Theorem 3.5 and Corollary 3.6. In particular the standing assumptions in Section 2.1 are algebraic rank two and root number +1. Theorem 3.5 additionally assumes finite primary Sha over K; the exact scalar formula assumes det H nonzero. We use that theorem only under its stated assumptions. The quadratic height pencil itself is already known, attributed there to Perrin-Riou. The preprint still treats the comparison q_p=q_infinity as conjectural. We do not cite numerical agreement as a proof of it.

P. Monsky, On p-adic power series, Math. Ann. 255 (1981), 217–227, DOI 10.1007/BF01450672, bibliographic page checked, https://scholarworks.brandeis.edu/esploro/outputs/journalArticle/On-p-adic-power-series/9924117679801921. The general finite-union-of-flats theorem for zeros on finite-order characters is established; a retrieved secondary text of Pontryagin duality for Iwasawa modules and abelian varieties, Theorem 3.2.5, states it. We do not rely on that theorem for the elementary local criterion below. A further recent note, Jannik Wappler, The quadratic term of the Katz measure and the p-adic BSD quotient for rank-two CM elliptic curves over Q, https://hexagonmath.org/2612.00723v1, dated 2026-12-07, abstract read, also treats the quadratic pencil and its normalization. The site labels the work primarily AI-generated; we do not use it as an established arithmetic theorem. Searches on two-variable Iwasawa power series, torsion zero sets, anisotropic initial forms and CM Katz measures found substantial established overlap. No exhaustive novelty or independent specialist audit. The candidate is the specialized exact valuation and direction count, all-level sufficient test and its three-critical-value implementation, not Katz interpolation, the height formula or Monsky's theorem. No PDF was analyzed as a document.

Earlier project notes theory-rank-two-cyclotomic-coleman-limit.md and theory-rank-two-complex-cyclotomic-rigidity.md already treat the one-variable unit-quadratic case and its relative norm and rank stability. theory-rank-two-mixed-height-obstruction.md treats a distinct cubic pencil over an auxiliary imaginary quadratic field. This stage concerns finite characters of both directions of the original CM field, using a homogeneous form reduced on F_p-rational directions.

### 2. Torsion-character valuation theorem

Let p>=5, O a complete unramified coefficient DVR over Z_p (allow the ring of integers of the completed maximal unramified extension), with uniformizer p and residue field k containing F_p. Normalize v_p(p)=1. Let
    F(X,Y) = Q(X,Y) + R(X,Y) in O[[X,Y]],
    Q(X,Y)=A X^2+B XY+C Y^2, R in (X,Y)^3,
where lower degree terms are EXACTLY zero and the reduction q of Q is not identically zero. Define
    s = #{[a:b] in P^1(F_p): q(a,b)=0 in k}.
A projective F_p-rational direction is required; when k is larger than F_p we do not assert anisotropy over all k.

For n>=1 fix a primitive p^n-th root zeta and put pi=zeta-1, e_n=(p-1)p^(n-1). The cyclotomic polynomial Phi_(p^n)(1+Z) is Eisenstein at p, so pi is a uniformizer over O, v_p(pi)=1/e_n, with residue field k unchanged. Every pair of roots whose maximum order is p^n has a unique representation (zeta^a,zeta^b) for 0<=a,b<p^n with (a,b) not both divisible by p. By the binomial theorem,
    (zeta^a-1)/pi = a mod pi, (zeta^b-1)/pi = b mod pi.
All higher terms in R have valuation at least 3/e_n; the infinite sum converges since both arguments have positive valuation (the zero argument is allowed). Thus
    F(zeta^a-1,zeta^b-1)/pi^2 = q(a mod p,b mod p) mod pi.    (1)
It follows that, with v_p(0)=+infinity,
    v_p(F(zeta^a-1,zeta^b-1))=2/e_n if q(a,b)!=0,
    v_p(F(zeta^a-1,zeta^b-1))>=3/e_n if q(a,b)=0.
The second case need not give an actual zero. In particular s=0 implies every nontrivial finite-order specialization is nonzero, at every level, with the displayed exact valuation. The proof does not extrapolate a finite enumeration and does not require the two roots to have the same order.

There are p^(2n)-p^(2n-2) primitive pairs at level n. Each projective direction occurs (p-1)p^(2n-2) times, since it has p-1 nonzero vectors modulo p and each vector has p^(2n-2) lifts. Consequently the number certified to have exact valuation 2/e_n is
    (p+1-s)(p-1)p^(2n-2),
and the number with higher valuation or zero is s(p-1)p^(2n-2). For a nonzero binary quadratic form s is 0,1, or 2. These counts apply even if coefficients lie in k rather than F_p. If s=0, multiplying all the primitive evaluations gives a nonzero element of valuation exactly
    2(p+1)p^(n-1).                                         (2)
Equivalently each orbit under Gal(Frac(O)(zeta)/Frac(O)) has size e_n (at least one root is primitive), and the norm of its value has valuation 2. There are (p+1)p^(n-1) such orbits. This is the two-dimensional counterpart of the earlier one-variable primitive norm calculation, but does not determine the augmentation scalar or the real leading term. A common integral unit factor in F does not alter these valuations. If F=p^h G with G satisfying the hypotheses, add h to each valuation; merely dividing the quadratic part by p^h without proving divisibility of the entire series is invalid.

The criterion s=0 is invariant under integral changes of basis of the pro-p group Z_p^2: their linear parts on the augmentation variables are matrices in GL_2(Z_p), inducing a bijection of projective F_p-rational directions. A unit multiple scales q by a nonzero residue. The statement concerns finite-order characters, not every analytic point of the two-dimensional open disk over C_p.

### 3. A finite three-value certificate and the Katz pencil

Choose u_1,u_2 topological generators of 1+p Z_p, so L_i=log_p(u_i)/p are units. Put M(a,b)=F(u_1^a-1,u_2^(-b)-1). At integral a,b,
    M(a,b)/p^2 = Q(L_1 a,-L_2 b) mod p.
This follows from log/exp modulo p^2 and the same degree-three remainder estimate, now at arguments in pZ_p. In particular use (a,b)=(1,0),(1,1),(2,1). Denote the three normalized residues by U,V,W_0, respectively. If the reduced transformed quadratic is A' a^2+B' ab+C' b^2, then exactly
    A'=U, B'=W_0-3U-V, C'=2V+2U-W_0.                     (3)
Indeed the three linear equations have coefficient rows (1,0,0),(1,1,1),(4,2,1) and determinant -1. Thus evaluations modulo p^3 suffice, provided the exact absence of degree-zero and degree-one terms is already established independently and the measure is integral. They cannot establish those exact vanishings by themselves. The diagonal linear coordinate change preserves s. For a scalar multiple of a quadratic over F_p one may test its discriminant, but in general it is enough to inspect its p+1 projective F_p directions.

Apply this conditional recipe to the original E_D:y^2=x^3-D^2*x over Q with K=Q(i), rank two, positive root number, p>=5 good split. To match Calonge Fabregat's notation his fourth-power-free parameter is D^2 here, for positive squarefree D. His central branch is mu_psi=x*mu, and G(S,T) is the bounded integral series in Section 3.2, not the unshifted Katz branch. His variables u_1^a-1,u_2^(-b)-1 correspond to characters x^(a(p-1)) y^(-b(p-1)). The pro-p scalar characters give topological generators in the full split torsion image setting of our earlier notes; more generally take this coordinate normalization as a separate premise. His Theorem 3.5 gives the quadratic part of the arithmetic weight function
    M_2(a,b)=Ctilde_p*((a-b)^2 det H-(a+b)^2 j^2),
where H and j are his cyclotomic height matrix and alternating anticyclotomic entry, respectively. This formula, and the normalization of Ctilde_p by q_p, are published in the cited preprint, not results newly proved here. Keep its finite-primary-Sha, rank and det H hypotheses as appropriate. For a non-anomalous prime, H and j in the stated normalized form give det H_0=p^(-2)det H in Z_p and j_0=p^(-1)j in Z_p. If Ctilde_p is an O-unit (for example with the verified non-anomalous factors and q_p a unit in the source normalization), the reduction of M_2/p^2 is a nonzero scalar times
    det(H_0) * (a-b)^2 - j_0^2 * (a+b)^2.
Since 2 is invertible, this has no F_p-rational zero precisely when det H_0 mod p is a nonsquare nonzero element and j_0 is a unit. If either coefficient is zero its reduction has a zero direction, or is zero entirely. This is a sufficient arithmetic criterion for applying Section 2, not a proof of the required height residues for an arbitrary curve. The nonzero anticyclotomic height theorem cited in Section 2.3 of the preprint does not imply that its normalized residue is nonzero. The known rank-two examples with unit cyclotomic series do not by themselves establish the new two-variable criterion.

The three points in (3) satisfy a>=b>=0, so the arithmetic weights k=a(p-1), l=b(p-1) are all in the range of Proposition 2.1 of the preprint. That formula expresses M(a,b) through the corresponding normalized critical Hecke values and the common period factors appropriate to each weight. In the source notation the weights of the three Hecke powers are p, 2p-1, and 3p-2. The factors must be included exactly, not removed independently; different weight period powers matter for the residue reconstruction. Thus three such values, evaluated with the stipulated normalization to mod p^3, certify the direction condition without constructing the entire measure. This is a concrete future computation, not a numerical claim here.

### 4. Conditional consequence for towers and the remaining central problem

Let K_infty/K be the compositum of the cyclotomic and anticyclotomic Z_p extensions. Suppose the actual central CM Katz branch satisfies the criterion of Section 2, and its finite-order interpolation at the characters in question expresses each evaluation as a finite scalar times the corresponding normalized complex central Hecke L-value. We state this interpolation hypothesis explicitly: the algebraic-weight formula in Section 2.2 alone is not a proof of all the finite-character conductor conventions. Check the primitive/imprimitive local factors and the branch before an application. Nonvanishing of the evaluation then implies nonvanishing of the corresponding central Hecke value, regardless of the scalar's nonzero valuation.

Over any finite subextension L/K, Artin factorization of the Hasse-Weil L-function into the two CM Hecke characters twisted by the characters of Gal(L/K) then shows, if the same interpolation covers all those characters, that
    ord_(s=1) L(E/L,s) = ord_(s=1) L(E/K,s).
For the conjugate CM character the central values are conjugates of the corresponding values with conjugate finite-order twists; the set of finite characters is closed under conjugation of values. This is a relative analytic-rank stability statement, not an absolute rank certificate. It leaves the original untwisted central order unknown. In particular even complete stability of every finite layer does not force that order to be two over Q.

There is also a separate arithmetic control issue. Suppose an actual torsion Selmer dual over Lambda=O[[X,Y]] has characteristic ideal (F). A sufficient additional module-theoretic condition is that, after inverting p, all associated primes have height one (equivalently no nonzero pseudo-null submodule for this finitely generated torsion module over the noetherian ring). Then its support is contained in the zero locus of F. At every finite nontrivial character where F is nonzero, the corresponding rational character specialization vanishes. Indeed support is the union of closed sets of associated primes, and every height-one associated prime occurs in the characteristic ideal. For this statement one may use a finite coefficient DVR or extend to a coefficient ring containing the character values. Together with a justified finite-layer control theorem and the analogous statement for the conjugate CM component, this would exclude growth in those character components. No such global control hypotheses are proved here. Characteristic ideals alone do not suffice in two variables: the pseudo-null module Lambda/(Phi_(p^n)(1+X),Y) has characteristic ideal (1) but a nonzero specialization at (zeta-1,0) after inverting p. Thus one cannot apply the one-variable control proof from the earlier repository notes without additional work.

The original rank-two converse still needs independent control of L''(E,1). Neither the height criterion, the exact valuations, nor interpolation at all nontrivial finite characters differentiates the untwisted complex L-function with respect to s. This stage avoids repeating the Kummer obstruction or claiming a complex zero-transfer theorem.

### 5. Checks and handoff

- Proved the exact finite-character valuation and exceptional-direction count at every level, primitive norm valuations, and three-value reconstruction criterion.
- Audited the actual November preprint's height formula and critical-value range. The conditional arithmetic application uses its hypotheses, not a proof of the preprint or of the complex/p-adic quotient conjecture.
- The companion script independently builds (1+pi)^a in F_p[pi]/pi^3, substitutes four types of quadratic forms with additional cubic terms, and checks (1) and the counts for p=5,7,13 and n=1,2. For these odd p>=5, e_n>=4, so the truncated residue algebra used really is the quotient of the cyclotomic integer ring modulo pi^3. Executed 126,408 checks PASS in JavaScript. These are exact local algebraic checks, not evaluations of actual Katz measures. p=7 is an algebraic fixture only, not a split application over Q(i).
- Register HEAT-017, candidate application, priority pending; established height and torsion-zero theory excluded from novelty. Full Node suite and independent formal proof checking not run; no new arithmetic height, critical Hecke value, Selmer group or complex derivative computed.
- Next: use the three-value certificate on a known base curve with finite primary Sha, or independently compute j_0 and det H_0, then verify actual interpolation and control. This would give relative tower results, not the missing absolute complex rank converse. A useful complex breakthrough still requires a genuinely rank-sensitive bridge, and we must not advertise more equivalent reformulations as a proof of BSD.


---

## HEAT-018. Actual anisotropic Katz height certificates and two-variable tower rigidity

**Status:** Candidate application — priority pending. The base ranks are inherited independently certified inputs; the specialized all-layer result is not a general rank converse.

**Origin:** [theory-heat-katz-tower-rigidity.md](theory-heat-katz-tower-rigidity.md), from 4efa33863cdd81afd28b594fa59dd7fea109149d.

Continuation of HEAT-017 at 4efa33863cdd81afd28b594fa59dd7fea109149d. This stage checks the previously missing alternating height for two actual curves, E_34 at p=5 and E_210 at p=13. Under the previously established base certificates and the stated CM Iwasawa and height theorems, it deduces rank equality at every finite layer of the original CM field's two-variable pro-p tower. The base complex ranks were already independently certified. This is not a general rank-two converse.

### 1. Inputs and literature audit

Write E_D:y^2=x^3-D^2*x, K=Q(i), and K_infty the compositum of the cyclotomic and anticyclotomic Z_p-extensions of K. Use (D,p)=(34,5),(210,13). The earlier repository notes theory-rank-two-canonical-quotient.md (c7990147) and theory-rank-two-complex-cyclotomic-rigidity.md (4febbe72) provide algebraic rank two over Q, exact complex rank two, p-saturated rational bases, normalized c_2 residues 3 mod5 and 7 mod13, and Sha(E/Q)[p^infinity]=0. These inputs were read, not independently recomputed in full. Since the -1 quadratic twist is isomorphic over Q to E itself (the coefficient of x is unchanged), quadratic restriction/descent gives rank E(K)=4 and Sha(E/K)[p^infinity]=0: the two eigenspaces are those of E and its -1 twist, and 2 is prime to p. Thus the rank over Z[i] is two. The two marked rational points form a basis up to an index prime to p, also after allowing the CM action over K. Indeed the plus and minus rational lattices over Z_p are exchanged by [i], and the two idempotents for conjugation are integral at odd p.

Miquel Calonge Fabregat, arXiv:2611.09192v1, https://arxiv.org/html/2611.09192v1, Sections 2.3 and 3.1--3.4, Proposition 3.2, Theorem 3.5 and Corollary 3.6 (actual HTML checked 2026-12-09), supplies the specific Katz pencil and height convention. The equality q_p=q_infinity remains conjectural in that source and is not used. J. S. Balakrishnan, M. Ciperiani, J. Lang, B. Mirza, R. Newton, Shadow lines in the arithmetic of elliptic curves, arXiv:1610.08729, https://math.bu.edu/people/jbala/ShadowLines.pdf#page=6, extracted text of Lemmas 2.1--2.2, equations (7)--(9), Proposition 2.4 checked; direct full PDF access failed. The local anticyclotomic term at a conjugation-fixed finite place is zero (Lemma 2.2). Mazur--Stein--Tate, Computation of p-adic heights and log convergence, Documenta Math. Extra Volume Coates (2006), 577--614, is the established sigma-height input from the earlier canonical quotient note. No fresh full proof audit of these height formulas.

A. Agboola and B. Howard, Anticyclotomic Iwasawa theory of CM elliptic curves, Annales de l'Institut Fourier 56 (2006), 1001--1048, https://web.math.ucsb.edu/~agboola/papers/bisi_aif_2006.pdf, printed pp.1002,1016,1029 (PDF indices 2,16,29 visually inspected) supplies the ordinary two-variable main conjecture, Katz interpolation (Theorem 2.1.1) and the absence of nonzero pseudo-null submodules (Proposition 2.4.9). Its standing assumptions are class number one, E/Q with full CM order and p>3 good ordinary, all satisfied here. The intro identifies the characteristic ideal of X^*(K_infty) with the central Katz branch, and the conjugate branch handles the other component. Standard interpolation and Iwasawa theory are not new. The specialized computation and all-layer deductions are recorded as a candidate application; priority pending. The 2026 preprint itself reports many height computations, so we make no claim that these specific height residues or examples have never been computed. Searches for the quadratic Katz term, two-variable Selmer support and CM height formulas located the substantial established literature. No comprehensive literature or independent proof audit.

### 2. Exact arithmetic certificate for the missing height

For E_34 take P=(306/8,6936/64), Q=(850/9,69360/81), M=8; for E_210 take P=(210*5/2,210^2/4), Q=(210*6,210^2), M=20. They satisfy the triangle identity m*n*(m^2-n^2)=D*s^2 with parameters (9,8,6),(25,9,60) and (5,2,1),(6,1,1) respectively. Here M=#E(F_p), prime to p. Check the five points P,Q,P+Q,[i]P,[i]P+Q by exact Gaussian rational arithmetic, [i](x,y)=(-x,iy). Multiply each by M with exact elliptic addition. All five multiples lie in the formal group at both p-places, verified by the positive valuations of t=-x/y; all are nontorsion by independence of the known basis. For the rational inputs the short model over Q is globally minimal by the earlier conductor/discriminant argument; the script checks actual formal or nonsingular reductions at every rational bad prime. For the mixed inputs only split bad places are needed for the anticyclotomic height: the formula (7) of Shadow lines is a sum of local contributions, and at nonsplit or ramified places conjugation fixes the place, so the anticyclotomic local character vanishes identically. At the split bad places the model is the minimal rational model, and the script verifies smooth affine or formal reduction at both roots. In particular no claim of global minimality of the short model after the ramified extension at 2 is needed. Changing a denominator contribution at a conjugation-fixed place only multiplies the conjugate ratio by a unit of Z[i], whose logarithm is zero. One may use the local height formula directly on the split good-component inputs; the nonsplit terms vanish even if the point is not in the identity component there.

For R=M times an input write x(R)=(a+bi)/c with rational integers and c>0. The Gaussian denominator ideal is (c)/(g) where g=gcd(a+bi,c) in Z[i]. The script computes g by nearest-Gaussian-integer Euclidean division, checking each strict decrease of norm. Consequently d=c/g generates the denominator ideal of x; it is integral, and this ideal is the square of the point denominator ideal at the relevant places. The choice of associate has no effect on a p-adic logarithm since the units of Z[i] are fourth roots of unity. We use d (the squared denominator) and a factor 1/2, so no Gaussian square-root extraction or factorization is required. At each p-place the script checks v_p(d)=2v_p(t). The two embeddings are i=2,3 mod5 and i=5,8 mod13, lifted by Hensel with certified enough digits to compute the unit parts modulo p^2.

Put ell(u)=log_p(u)/p mod p for a p-adic unit, computed as (u^(p-1)-1)/(p*(p-1)) mod p; set log_p(p)=0. Since the ordinary integral odd sigma function has sigma(t)/t in 1+p^2 Z_p at a formal point, t can replace sigma for this precision. In the exact convention of Calonge Fabregat (2.4), h^plus=h_p+h_pbar and h^minus=h_p-h_pbar, with h_p=-log_p(sigma(t)/delta). On rational inputs the cyclotomic formula is the rational one of (2.4) (verified earlier); on mixed inputs use the anticyclotomic local formula with the negative sign and the factor p consistent with that convention. In terms of the two unit-part logarithms, the residues of h^plus/p on rational points and h^minus/p on all five inputs are
    Hplus(P) = -M^(-2)*(ell(t+)+ell(t-)-(ell(d+)+ell(d-))/2),
    Hminus(P) = -M^(-2)*(ell(t+)-ell(t-)-(ell(d+)-ell(d-))/2).
The latter is the negative of the 1/p-normalized anticyclotomic quadratic height of Shadow lines. The value of the mixed h^plus from this calculation is not used, since we have not audited minimality/identity components at all nonsplit places for those inputs. Polarize with half the difference of the quadratic values as in (2.4). The anticyclotomic height is zero on a plus or minus eigenspace by conjugation; compute j'=h^-([i]P,Q)/p using the polarization of [i]P+Q. No unknown sigma coefficient enters.

Executed residues:
    D=34,p=5: Hplus(P),Hplus(Q),Hplus(P+Q)=(1,2,2);
      Hminus([i]P),Hminus(Q),Hminus([i]P+Q)=(0,0,3).
      H'= [[1,2],[2,2]], det H'=3, j'=4.
    D=210,p=13: Hplus(P),Hplus(Q),Hplus(P+Q)=(3,9,4);
      Hminus([i]P),Hminus(Q),Hminus([i]P+Q)=(0,0,4).
      H'= [[3,9],[9,9]], det H'=11, j'=2.
Here H'=H/p. Both determinants independently agree with the prior canonical quotient normalization: H=-2p H0, and the prior residues were H0=[[2,4],[4,4]] mod5 and [[5,2],[2,2]] mod13. All checks execute in exact BigInt arithmetic. The script also emits the exact unit parts of the local parameters and denominator generators and checks all p+1 projective directions. No critical Hecke values have been computed.

### 3. All finite-order specializations are nonzero

At both primes a_p is a unit different from 1 modulo p, since a_5=-2 and a_13=-6. Hence both primes are nonanomalous, and the previous canonical q_p values are units (1 mod5 and 3 mod13). They also follow from the already certified c_2 and the new determinant via the formula in (3.1). Theorem 3.5 and Corollary 3.6 give a unit Ctilde_p in the arithmetic-weight normalization (the factor f0*omega_E is a unit as in Corollary 3.6, the ordinary formal period is a unit and (1-alpha^(-1)) is a unit). The measure G(S,T) of Section 3.2 is integral, and Proposition 3.2 kills the terms of degree 0 and 1 exactly. The pro-p scalar coordinates parametrize the entire Z_p^2 tower: the full CM image of the earlier notes, or the two split ordinary inertia directions, gives the two independent principal-unit generators. We use the shifted elliptic central branch, not the unshifted trivial character of Katz's measure.

By Theorem 3.5 the quadratic reduction in arithmetic weights, after division by p^2, is a unit times
    det(H')*(a-b)^2 - (j')^2*(a+b)^2.
For E_34 this is 3(a-b)^2-(a+b)^2 mod5; for E_210 it is 11(a-b)^2-4(a+b)^2 mod13. In each case det H' is a nonsquare and j'!=0. Since 2 is invertible, a nonzero pair cannot make this expression zero. The change from weight coordinates to the augmentation variables has invertible diagonal linear part after removing p, as in HEAT-017. Thus the actual Katz series has an initial form with no F_p-rational zero direction. Apply HEAT-017:
    for each nontrivial finite character chi of Gal(K_infty/K) of order p^n,
    v_p(G(chi)) = 2/((p-1)*p^(n-1)).
In particular all these evaluations are nonzero. This is an all-level statement from a finite height calculation and the stated height theorem, not an extrapolation from numerical L-values. It also gives the primitive orbit-norm valuations of HEAT-017.

### 4. Analytic rank stability with the actual interpolation input

Agboola--Howard Theorem 2.1.1 covers Hecke characters of type (k,j) with 0<=-j<k and conductor dividing f*p^infinity, including the elliptic character (1,0) times any finite character of this pro-p tower. The introduction, p.1002, specifically identifies the twisted Katz branch with interpolation of twists of L(psi^(-1),s) at zero. Thus we do not need to extrapolate an interpolation theorem stated only for unramified algebraic weights. Identify the branch of Section 3.2 of the 2026 preprint by the stated CM character twist and reciprocity conventions; swapping the two primes or inverting the finite-character variable only permutes all nontrivial characters, and common unit normalization does not change nonvanishing. The interpolation formula has nonzero period/Gauss normalization, an Euler multiplier and the imprimitive Hecke L-value at zero. A nonzero measure evaluation forces that L-value nonzero. The identity psi^(-1)=bar(psi)*Norm^(-1) converts the value to the complex central value of bar(psi) times the inverse finite twist. The omitted factors are polynomials in the local Frobenius values, so a zero of the primitive value cannot turn into a nonzero imprimitive value; hence the primitive value is nonzero. The conjugate character is handled by complex conjugation and the full set of finite characters is closed under conjugation and inversion.

For any finite L/K inside K_infty, Artin formalism now proves
    ord_(s=1) L(E/L,s)=ord_(s=1)L(E/K,s)=4.
The last equality uses the earlier independent complex rank-two certificates over Q and the isomorphic -1 twist; not a new proof of that rank or a transfer of complex derivatives from p-adic derivatives.

### 5. Arithmetic rank stability without assuming surjective integral control

Use the full ordinary CM Selmer dual X=X_p plus X_pbar over Lambda=Z_p[[Gal(K_infty/K)]]. By the ordinary two-variable CM main conjecture and the branch matching in Theorem 3.5, the characteristic ideals of the two summands after extending to the unramified coefficient ring are the two conjugate Katz branches; they have the same all-nontrivial-character nonvanishing property. Agboola--Howard Proposition 2.4.9 gives no nonzero pseudo-null submodule for X^*(K_infty); conjugation gives the same for the other summand. This is important: a characteristic ideal alone would not exclude a height-two character specialization.

Here is a direct way to use the result over the original finite coefficient algebra. For a finite nontrivial character chi, evaluate Lambda at chi into its finite cyclotomic coefficient field, with p inverted. If a height-one characteristic prime were contained in the character kernel, the characteristic generator after scalar extension would vanish there, contrary to the evaluation. Since a finitely generated torsion module with no nonzero pseudo-null submodule has only height-one associated primes (an associated prime of height>=2 would give an embedded cyclic pseudo-null module), its support is the union of those height-one prime loci. Therefore the rational chi-specialization of X vanishes. This argument uses the known absence of pseudo-null submodules over Lambda and the characteristic ideal after coefficient extension; it does not assert that every scalar extension preserves that property. Equivalently localize at the character prime before scalar extension. Complex conjugation, or inversion conventions on duals, permute nontrivial characters.

For any finite subextension L/K the restriction from the classical p-primary Selmer group over L into the infinite-level group is injective. Indeed E(K)[p]=0: ordinary CM inertia at each split p-place acts nontrivially on its connected line (or use the full residual image). No p-torsion appears in a finite p-extension by the p-group fixed-point argument. Thus E(K_infty)[p^infinity]=0 and inflation-restriction gives injectivity in H^1. Local Kummer conditions respect restriction. Its image is fixed by Gal(K_infty/L); upon Pontryagin duality and tensoring with Q_p, the finite-level Selmer dual is a quotient of the rationalized coinvariants of X. These coinvariants have no nontrivial character component by the support argument and the semisimple character decomposition of the finite abelian group Gal(L/K) in characteristic zero.

To bound the trivial component, use restriction and corestriction of the classical Selmer groups at K and L. The Kummer local conditions are respected by these maps (local traces of points); res*cor is the sum of Galois conjugates and cor*res is multiplication by [L:K]. On rationalized duals this implies that the trivial character component over L is isomorphic to the rationalized Selmer dual over K. This step only uses multiplication by a nonzero integer being invertible over Q_p, not integral surjectivity of a control map. Its dimension is four by the previous base rank and primary Sha certificate. The four independent base points over K force rank at least four over L, whereas the Kummer exact sequence bounds rank above by this Selmer corank. Hence for both curves at every finite L,
    rank E(L)=4,  Sha(E/L)[p^infinity] finite.
The latter follows because the primary Sha is cofinitely generated over Z_p as a quotient of the finite-number-field Selmer group and has corank zero. No bound on the sizes or vanishing of the finite primary Sha groups is asserted. In particular there is no assumption that a two-variable module is cyclic or has a presentation of length one.

This proves rank equality in the full two-variable tower for two previously independently rank-certified base curves, not for arbitrary congruent-number curves. Even a hypothetical rank mismatch at a different base could persist throughout a tower with no nontrivial character zeros; this relative argument cannot prove the missing base complex rank-two converse.

### 6. Handoff

- Actual new Gaussian rational height computation for both known bases: alternating height residues 4 mod5, 2 mod13. Exact agreement of the independently recomputed rational height matrices with earlier normalizations. Zero exceptional directions in each case.
- Applied HEAT-017, the stated height theorem, Katz interpolation and CM Selmer support theorem to obtain all-level nonvanishing, exact valuations, rank 4 and finite p-primary Sha in every finite subextension over K. The input base rank and primary Sha certificates are explicitly inherited. No new proof of the external main conjectures.
- The standalone JavaScript script executed PASS for both actual fixtures (ten height evaluations, all specified point equations, Gaussian Euclidean operations, formal/smooth reduction checks and 20 projective directions). No full Node suite or independent CAS rerun; no new critical L-value computation, no explicit higher-layer point search, no full Sha order or absolute BSD leading term. Mixed cyclotomic values are not used in the proof.
- HEAT-018 added to ORIGINAL-PROOFS.md as candidate application, priority pending. Next: distinguish integral stability (torsion and point divisions, primary Sha sizes) from the now established rational rank stability for these fixtures. For the general BSD problem, do not repeat already known-rank certifications as if they were a rank converse; a separate rank-sensitive complex argument remains required.


---

## HEAT-019. Integral point rigidity, exact Selmer control and quantitative primary Sha growth

**Status:** Candidate application — priority pending. The specific quantitative lower bound uses the inherited integral characteristic and rank certificates. No new general BSD proof.

**Origin:** [theory-heat-two-variable-sha-growth.md](theory-heat-two-variable-sha-growth.md), from 93e51aed4595ab19a17bdc1e8559867eaa809274.

Continuation of HEAT-018 at 93e51aed4595ab19a17bdc1e8559867eaa809274. Contrary to the proposed hope of all-layer primary Sha vanishing, the integral two-variable module forces growth of the finite primary Sha groups along full square layers. The conclusions use the actual anisotropic pencils, established CM theorems and independent base certificates in HEAT-018; no new general BSD converse.

### 1. Hypotheses, source checks and normalization

Keep K=Q(i), E_D:y^2=x^3-D^2*x, (D,p)=(34,5),(210,13), Gamma=Gal(K_infty/K)=Z_p^2, Lambda=Z_p[[X,Y]] for any basis of Gamma. K_infty is the compositum of the cyclotomic and anticyclotomic Z_p-extensions. All finite subextensions L/K are abelian p-extensions. The inherited conclusions of HEAT-018 are:
- rank E(K)=4, Sha(E/K)[p^infinity]=0, rank E(L)=ord_(s=1)L(E/L,s)=4 and finite Sha(E/L)[p^infinity] for all finite L;
- the actual two-variable integral central Katz branch for each CM constituent has characteristic series with zero constant and linear terms and a quadratic initial form whose reduction has no nonzero F_p-rational zeros; the conjugate branch has the same property. In particular its mu-invariant is zero.
- p is good ordinary and nonanomalous, with #E(F_5)=8 for E_34 and #E(F_13)=20 for E_210.
We do not reprove the base rank, height certificates, or the branch-matching argument of HEAT-018. The results here inherit those assumptions and the published CM main conjecture, not an assumption of BSD in general.

Rechecked 2026-12-09: A. Agboola and B. Howard, Anticyclotomic Iwasawa theory of CM elliptic curves, Annales de l'Institut Fourier 56 (2006), 1001--1048, DOI 10.5802/aif.2206, https://web.math.ucsb.edu/~agboola/papers/bisi_aif_2006.pdf. Printed pp.1005--1007 and 1029 (PDF indices 5,6,7,29) visually inspected, introduction p.1002 and Proposition 2.3.4 p.1025 extracted text checked. The finite-place Kummer local conditions for the two CM constituents are spelled out in Section 1.1. The introduction states the two-variable main conjecture, and Theorem 2.4.7 and Proposition 2.4.9 supply the characteristic-ideal and no-pseudo-null inputs. For integral Coleman comparison Proposition 2.3.4 records the extra ray-class prime-to-p condition. It holds in both fixtures: every prime dividing the Hecke conductor lies over a bad prime of E. In K, primes over 2,17 have norms 2,17, and those over 2,3,5,7 have norms 2,9,5,49. For the respective p, neither these norms nor norm-minus-one is divisible by p. By the ray-class exact sequence and class number one, p does not divide [K(f):K], whatever the conductor exponents at these places. Thus no p-power normalization error is allowed in the integral characteristic identity. A rational-only equality of characteristic ideals would not suffice for the mod-p conclusion below. The unramified coefficient-ring extension in the source is faithfully flat. The characteristic generator over Z_p has the same mod-p quadratic order and no F_p-rational zero directions, since a unit over the unramified coefficient ring has unit constant and the group-coordinate changes used in HEAT-018 are integral invertible changes fixing augmentation.

Earlier notes theory-rank-two-complex-cyclotomic-rigidity.md and theory-rank-two-all-layer-sha-vanishing.md prove point rigidity in a totally ramified one-variable tower and primary Sha vanishing in a different auxiliary tower, respectively. Neither theorem permits extrapolating Sha vanishing to the full two-variable tower. Literature searches on ordinary CM two-variable Selmer control and integral characteristic ideals locate the established Rubin/Greenberg theory above. Class field theory, the usual Kummer exact sequence, Weierstrass preparation and the structure theorem for modules over a DVR are standard. No exhaustive priority audit or external proof review. Candidate contribution is the specialized quantitative lower bound in Section 4, together with the point-rigidity and exact-control application; not a new general control theorem.

### 2. Integral Mordell-Weil rigidity without a totally ramified place

All finite L/K in K_infty are unramified away from p. One way to see this is that the inertia image at a place away from p in an abelian pro-p extension is finite: the pro-p completion of local units is finite there. Gamma is torsion free, so this finite inertia image is zero. Let G=Gal(L/K) and let J be generated by the inertia subgroups at the two primes over p. Then the fixed field L^J/K is unramified at every finite place and abelian. K is imaginary and has class number one, so L^J=K and J=G. We do not assume there is a single place totally ramified in L.

There is no E(K)[p]. At each of the split p-places the curve has good ordinary reduction, with group order prime to p. The formal subgroup over Q_p has no p-torsion (the logarithm is injective there, for odd p), so there is no local p-torsion even at one such place. A finite p-group acting on a nonzero F_p-vector space has a nonzero invariant vector: the number of fixed vectors is congruent to the total number of vectors modulo p and includes zero. Thus E(L)[p]=0 for every finite layer, and there is no p-primary torsion.

For every integer m prime to p the good-reduction group scheme E[m] at a p-place is finite etale over the integers. Its points have trivial inertia action. Thus both inertia subgroups of G fix the prime-to-p torsion of E(L), and, because they generate G, all torsion points of E(L) descend to K. In particular E(L)_tors=E(K)_tors and this group has order prime to p.

By the inherited rank equality E(K) spans E(L) tensor Q, so every g in G acts trivially on E(L) modulo torsion. For a point P in E(L), g -> gP-P is a homomorphism G -> E(K)_tors since the latter is fixed. A homomorphism from a p-group to a prime-to-p finite group is zero. Therefore
    E(L)=E(K)                                               (1)
as actual groups, including torsion, and hence also E(K_infty)=E(K). This argument extends the earlier one-variable point-rigidity lemma to the case where the inertia subgroups together generate the Galois group. It supplies no primary Sha vanishing assertion.

### 3. Exact control in these nonanomalous CM fixtures

Write W=E[p^infinity]=W_1 direct sum W_2, the two CM lines. For any finite layers K subset F subset L, global inflation-restriction gives an isomorphism
    H^1(F,W) -> H^1(L,W)^Gal(L/F)
because W(L)=0 by Section 2. We check that the inverse image of the finite-layer classical Selmer group under this isomorphism is the classical Selmer group of F. This is stronger than just a rationalized bounded-error control statement.

At a finite place away from p the discrete primary Kummer image is zero: E(F_w) has a pro-residue-characteristic open formal subgroup and finite quotient, and its tensor with Q_p/Z_p is zero. The local extension L_z/F_w is unramified. If a local W-valued cohomology class becomes zero over it, its restriction to inertia is zero, so it lies in H^1_ur(F_w,W)=W^I/(Fr-1)W^I. If E has good reduction at the place, W^I=W is divisible and Fr-1 is surjective, since the elliptic Frobenius has complex eigenvalues of absolute value sqrt(Nw)>1; in particular 1 is not an eigenvalue on the rational Tate module. If E still has bad reduction there, its integral j=1728 implies potentially good reduction. Its inertia action is finite and scalar on each CM line, because the CM endomorphisms are defined over K. A nontrivial finite subgroup of Z_p^* has order prime to p and nontrivial residual action. The determinant is unramified away from p, so both lines have nontrivial inertia if either does. By the good reduction criterion this is precisely the remaining bad case. Then W^I=0. Either way H^1_ur=0 and the local restriction is injective. This also covers a bad rational prime that becomes good over K; there is no assumption of unchanged minimal model.

At either place above p the good ordinary CM representation splits into its connected and unramified lines W_conn and W_unr. Over every finite extension of K_w=Q_p of p-power degree, W_unr has no invariants: its residual Frobenius is the ordinary unit root alpha mod p, and the residue degree is a p-power, so alpha^f mod p is alpha mod p !=1. The connected line is Tate-dual to the unramified line. By local Tate duality H^2(F_w,T_conn)=0, hence H^1(F_w,W_conn) is the image of the rational cohomology and is divisible. By the finite-place Kummer conditions stated in Agboola--Howard Section 1.1, the classical W-valued local Kummer condition is therefore all of H^1(F_w,W_conn) in the connected component and zero in H^1(F_w,W_unr). Equivalently, connected local classes impose no further restriction in these nonanomalous fixtures. On the unramified component local inflation-restriction gives injective restriction since W_unr(L_z)=0. Thus the local Kummer condition descends exactly. Complex places impose no condition.

Combining these facts gives the exact isomorphism
    Sel_(p^infinity)(E/F) = Sel_(p^infinity)(E/L)^Gal(L/F)   (2)
via restriction, for every pair of finite layers. The same holds for the infinite union: all finite restrictions are injective, so an invariant class in the direct limit is represented at a finite layer containing F and is invariant there by injectivity. Apply (2). Let M_1,M_2 be the two compact Pontryagin duals of the infinite-level constituent Selmer groups. For L fixed by H<=Gamma, Pontryagin duality of (2) identifies
    Sel_(p^infinity)(E/L)^vee = (M_1)_H direct sum (M_2)_H. (3)
In particular M_i/(X,Y)M_i=Z_p^2 by the base rank and base primary Sha certificate; the rank two in each constituent follows from the CM decomposition and conjugation exchanging them.

The finite-layer Kummer sequences now also show injectivity of primary Sha restriction. Indeed the divisible Mordell-Weil subgroup is the same at every layer by (1), and the Selmer restriction is injective; a class whose image lands in the higher Mordell-Weil subgroup must already lie in the same base subgroup. Thus Sha(E/F)[p^infinity] -> Sha(E/L)[p^infinity] is injective. This fact alone gives no uniform size bound and does not imply Sha vanishing.

### 4. A quantitative mod-p growth lemma

Let M be either M_i. Its characteristic ideal over Lambda has generator f, with no factor p, and its mod-p reduction has quadratic initial form anisotropic on F_p^2. M has no nonzero pseudo-null submodule by Agboola--Howard Proposition 2.4.9 and conjugation. We first establish several precise module-theoretic facts.

- M[p]=0: at all height-one primes of Lambda the p-torsion submodule localizes to zero, since p is not a characteristic prime and is invertible at every other height-one prime. Thus M[p] is pseudo-null and must vanish.
- f annihilates M: at any height-one prime P, Lambda_P is a DVR and the local length of M_P is ord_P f. A DVR module of length d is killed by the d-th power of its uniformizer. Therefore f M has zero localization at all height-one primes, so is pseudo-null and zero. This uses the characteristic ideal, not a tacit equality with a Fitting ideal.
- Write A=Z_p[[Y]]. The restriction of f to Y=0 modulo p has order exactly 2 in X, since the direction [1:0] is not a zero. By Weierstrass preparation in X, f is a unit times a monic polynomial h(X)=X^2+a(Y)X+b(Y) over A with a,b in (p,Y). Modulo p the quadratic initial form remains of exact total degree two with a nonzero X^2 coefficient. Hence a mod p is in Y F_p[[Y]] and b mod p is in Y^2 F_p[[Y]]. In particular M is finite over A, since Lambda/(f)=A[X]/(h) is finite free of rank two.
- The A-rank of M is exactly two, even though we do not claim M is A-free. Here are details: invert every nonzero element of A in the finite algebra Lambda/(f). The resulting algebra is Frac(A)[X]/(h). Its simple factors are indexed by the monic irreducible factors of h over Frac(A), with local lengths counted by their multiplicities. Equivalently these factors correspond to the height-one primes dividing f in Lambda, which are disjoint from A minus zero: by Weierstrass factorization each divisor of f is associated to a monic distinguished factor of h, and the quotient by such a factor is finite free over A. The localizations of M have lengths equal to the corresponding exponents of the characteristic ideal. Summing length times the residue-field degree over Frac(A) gives deg h=2. This is just the characteristic-length identity after finite algebra localization.
- Localize the finite A-module M at the prime (p) of A. This is a DVR, and M has no p-torsion, so the localized module is free of rank two. Consequently N=M/pM is a finite module over B=F_p[[Y]] with rank two. Its B-torsion submodule is stable under X, because the actions commute. Thus the torsion-free quotient N_0 is a free B-module of rank two, acted on by a B-linear endomorphism T induced by X.

Write bar a,bar b for the polynomial coefficients modulo p. The endomorphism satisfies T^2=-bar a T-bar b Id, with bar a in YB and bar b in Y^2 B. By induction for every m>=1,
    T^m = Y^(m-1) c_m(Y) T + Y^m d_m(Y) Id,                (4)
for some c_m,d_m in B (start m=1, c_1=1,d_1=0, then multiply by T and use the quadratic relation). Modulo Y, T has square zero on a two-dimensional vector space, so its rank there is at most one. Therefore in N_0/Y^m N_0, the image of T^m is contained in the last Y-adic layer Y^(m-1)N_0/Y^m N_0 and has dimension at most one, by (4). Since dim_Fp N_0/Y^m N_0=2m, it follows that
    dim_Fp N_0/(Y^m,T^m)N_0 >= 2m-1.
The original quotient N/(Y^m,X^m)N surjects onto this quotient, giving
    dim_Fp M/(p,X^m,Y^m)M >= 2m-1.                        (5)
No freeness of M over A, no projective-dimension-one presentation, and no absence of finite B-torsion in N is assumed. The estimate can be strict. The anisotropy is used to guarantee the distinguished quadratic order and was essential to the earlier rank stability; the module lemma only needs the specified polynomial and rank properties.

For n>=1 set m=p^n and take the FULL square layer L_n=K_infty^(p^n Gamma), with [L_n:K]=p^(2n). Its coinvariant relations reduce modulo p to X^m and Y^m, by Frobenius in characteristic p:
    (1+X)^m-1 = X^m mod p, similarly for Y.
Use (3) and (5) for both constituents. The dimension of Sel_(p^infinity)(E/L_n)[p] equals the dimension of the compact dual modulo p, so is at least 4m-2. The Kummer sequence identifies this dimension with
    rank E(L_n) + dim_Fp Sha(E/L_n)[p].
Indeed E(L_n) has no p-torsion, its divisible Kummer subgroup is (Q_p/Z_p)^4, and the map on p-torsion to Sha[p] is surjective because multiplication by p on the divisible subgroup is surjective. Thus
    dim_Fp Sha(E/L_n)[p] >= 4p^n-6.                        (6)
In particular the primary Sha groups are nonzero already at L_1 for both curves: p-rank at least 14 for E_34 and 46 for E_210. Their order is at least p^(4p^n-6), since the inherited rank result gives finiteness of the primary groups. These are lower bounds, not exact sizes or a full finite-level BSD leading coefficient. They are for the square layers, not a claim for every cyclic line. Section 3 gives monotonicity via restriction at all finite layers. Any conjecture that primary Sha stays zero throughout the full tower of these fixtures is incompatible with (6) and the inherited integral main-conjecture/anisotropic assumptions.

### 5. Checks and handoff

The companion exact finite-algebra script checks (4)--(5) on two families of rank-two B-modules with X-action either the companion of the quadratic or its scaled matrix, with nonsquare quadratic coefficient and varying higher coefficients, for p=5,13, n=1,2. It computes the powers by modular polynomial multiplication in B/Y^m, verifying the concentration in the last layer, rank bound, and quotient dimension. Both rank-one and rank-zero image cases occur. It also checks the ray-class norm factors of Section 1 for the actual bad-prime supports. These are checks of the local algebra and explicit prerequisites, not direct computations of Sha in degree p^(2n) fields. No fresh height computation, full repository Node suite, actual finite-layer class group or independent formal proof audit was performed. The matrix proof works for arbitrary M satisfying the stated hypotheses; finite tests do not establish the external arithmetic theorems.

- HEAT-019 recorded in ORIGINAL-PROOFS.md as candidate application, priority pending. The published main conjecture, classical local duality and elementary module theory are excluded from novelty.
- Next: a sharper description of the integral Selmer module (e.g. actual presentation/finite errors) may give exact p-ranks or orders and an integral relative leading-term comparison. But the general BSD problem still requires independent complex central-order information. The two base ranks here were already known; no new general rank converse, no full Sha finiteness, no absolute BSD leading term.


---

## HEAT-020. Integral freeness and exact primary Sha orders and p-ranks

**Status:** Candidate application — priority pending. Inherited arithmetic and main-conjecture hypotheses are essential; no new general BSD theorem.

**Origin:** [theory-heat-two-variable-exact-sha.md](theory-heat-two-variable-exact-sha.md), from 7a3e1a2fdfc36010e44295328b537e5914e2e0ca.

Continuation of HEAT-019 at 7a3e1a2fdfc36010e44295328b537e5914e2e0ca. This stage upgrades the earlier lower bound to exact p-ranks and orders, conditional only on the inherited arithmetic certificates and established Iwasawa/height theorems used there. It does not evaluate complex leading coefficients or prove the general BSD conjecture.

### 1. Inputs and literature

Keep E_D:y^2=x^3-D^2*x, K=Q(i), (D,p)=(34,5),(210,13), Gamma=Gal(K_infty/K)=Z_p^2. Let M_1,M_2 be the two compact constituent Selmer duals over Lambda=Z_p[[Gamma]]. Inherit from HEAT-018 and HEAT-019 the base rank 4 over K, trivial base primary Sha, equality of all finite-layer point groups E(L)=E(K), finite primary Sha at every finite layer, exact classical Selmer control, the two-variable integral CM characteristic ideal equality, absence of pseudo-null submodules, and anisotropic quadratic initial forms of the characteristic generators (mod p). Their constant and linear terms vanish exactly. All these inherited hypotheses matter; this stage is not a new independent verification of the previous height and interpolation certificates.

A new input is R. Greenberg, Iwasawa theory for elliptic curves, in Arithmetic Theory of Elliptic Curves, LNM 1716 (1999), pp.51--144, arXiv:math/9809206, https://arxiv.org/pdf/math/9809206, Proposition 4.14, p.52 of the preprint (zero-based PDF index 51 visually inspected on 2026-12-09). For the cyclotomic Selmer group under cotorsion and no rational p-primary torsion, it rules out proper finite-index Lambda-submodules; equivalently the dual has no nonzero finite submodule. The earlier ordinary one-variable certificate and CM main conjecture in theory-rank-two-canonical-quotient.md supply characteristic ideal (T^2) over Q for both curves (the normalized c_2 is a unit). This is an integral, not merely rational, characteristic ideal. Good ordinary reduction and no p-torsion are already verified. Greenberg's theorem is established, not new. The source of the two-variable characteristic ideals and exact control is recorded in HEAT-019, including Agboola--Howard, Anticyclotomic Iwasawa theory of CM elliptic curves, AIF 56 (2006), 1001--1048, DOI 10.5802/aif.2206, https://archive.numdam.org/articles/10.5802/aif.2206/. Its original PDF was inspected in HEAT-019, not re-audited here. Related prior work: Bertolini, Iwasawa theory for elliptic curves over imaginary quadratic fields, JTNB 13 (2001), 1--25, https://doi.org/10.5802/jtnb.300, Theorem 4.5 (indexed text) discusses absence of finite Selmer-dual submodules; this general result is not claimed as new. Searches for Greenberg's no-finite-submodule theorem, cyclotomic specialization and Selmer structure were performed. Weierstrass preparation, Nakayama, finite free module determinants and character decomposition are standard. No exhaustive novelty or independent specialist audit. Candidate contribution is the specialized free-module deduction and exact all-layer formulas from the anisotropic pencils. We do not claim no earlier computation of these curves or growth formulas exists.

### 2. A genuine integral specialization, not merely characteristic ideals

Choose generators so X is the cyclotomic variable and Y the anticyclotomic variable (thus quotienting by Y passes to the cyclotomic extension of K). Write Q_cyc for the cyclotomic Z_p-extension of Q and K_cyc=K Q_cyc. Let U_Q be the classical primary Selmer dual over Q_cyc. Its characteristic ideal is (T^2) by the earlier exact ordinary symbol, period and CM main-conjecture certificates. The one-variable structure theorem gives Z_p-rank two and finite generation over Z_p; the characteristic ideal has mu=0, lambda=2 and only the augmentation zero. Greenberg Proposition 4.14 applies and kills its finite Z_p-torsion submodule (it is stable under the group action). Hence U_Q is Z_p-free of rank two. Its quotient by T is Z_p^2: the ordinary base control is exact for these fixtures. Alternatively, the exact control argument of HEAT-019 applies after quadratic restriction to K, as detailed below, and base Selmer rank two forces the same conclusion. To avoid any extra integral control assertion over Q, note that the rational rank of U_Q/T U_Q is two: the base Selmer injects into the infinite invariants since no p-torsion appears in the pro-p tower, so the quotient has rank at least two, and U_Q has rank two. Thus T U_Q has rank zero and is zero by Z_p-freeness. This already proves U_Q=Z_p^2 with trivial cyclotomic action, without using exact control over Q.

Quadratic restriction and twisting identify the primary Selmer group over K_cyc with the direct sum of the Selmer groups of E and its (-1)-twist over Q_cyc. The degree-two idempotents act integrally because p is odd; inflation-restriction and local restriction/corestriction give the decomposition at every finite layer, and direct limits preserve it. The (-1)-twist is Q-isomorphic to E since the x coefficient is unchanged. Therefore the full dual over K_cyc is Z_p^4 with trivial cyclotomic action.

The exact finite-layer control of HEAT-019 passes to K_cyc: an invariant class of the direct limit over K_infty is represented in some finite Galois layer L, and injectivity of restrictions implies that it is invariant under the image of Gal(K_infty/K_cyc) in Gal(L/K); apply the finite-layer control to L and L intersect K_cyc. Hence the full cyclotomic dual is (M_1/Y M_1) direct sum (M_2/Y M_2). The CM idempotents and complex conjugation exchange the constituents, so each quotient is Z_p^2 and X acts by zero on it. In particular there are no integral specialization errors here. This conclusion would not follow from a characteristic ideal alone.

### 3. Free module structure and all changes of direction

Let M be either constituent. Section 4 of HEAT-019 proves that M is finite over A=Z_p[[Y]], of A-rank two, and is annihilated by its characteristic generator f, using absence of pseudo-null submodules. Its proof uses the anisotropic quadratic initial form to make f distinguished of degree two in X. Since M/YM=Z_p^2, Nakayama gives a surjection A^2 -> M by lifting a basis of M/YM. The kernel has rank zero by the rank equality and is a submodule of a free module over the domain A; hence it is zero. Consequently
    M = A^2,  X acts as Y B(Y) with B(Y) in Mat_2(A).       (1)
The second assertion holds because X acts trivially modulo Y.

For clarity the presentation of this finite free module over Lambda is the square matrix X I - Y B(Y). Indeed powers of X act through powers of the matrix T=Y B, which tend to zero in the Y-adic topology; division of a vector power series by X I-T evaluates it at T, with kernel exactly the image of X I-T (by the usual telescoping identity for X^j I-T^j). Its determinant is a characteristic generator: localize at each height-one prime and use Smith form over the DVR. Thus we may choose
    f(X,Y)=det(X I-Y B(Y)).
The initial quadratic reduction is det(x I-y B(0) mod p), and its anisotropy means B(0) mod p has no eigenvalue in F_p. In particular det B(Y) is a unit, so X M=Y M.

This argument also gives integral control after any change of the basis of Gamma. For a primitive group element g with coordinates (r,s) in the original basis, its action minus one is
    g-1 = (I+Y B(Y))^r (1+Y)^s - I = Y C_g(Y).
The binomial series for Z_p exponents converges formally, and C_g(0)=r B(0)+s I. Since (r,s) is primitive (not both zero mod p), anisotropy makes this matrix invertible modulo p, hence C_g(Y) is invertible over A. Consequently (g-1)M=YM and its quotient is Z_p^2 with all of Gamma acting trivially.

Take any new integral basis of Gamma with variables X',Y'. The new Y' is of the preceding primitive form. M/Y'M=Z_p^2; its A'=Z_p[[Y']]-rank is two by the same Weierstrass/characteristic argument of HEAT-019 in the new coordinates (anisotropy is invariant under GL_2(Z_p)). Repeating Nakayama gives M=(A')^2, X'=Y' B'(Y'), with invertible B' and no rational residual eigenvalues. In particular every finite cyclic subextension has primary Sha zero: its compact Selmer dual is a quotient of M/Y'M for each constituent, and in fact equal since the other coinvariant generator acts trivially there. This is compatible with, but stronger than, the previous cyclotomic-line result. No such claim for a rank-two finite quotient follows from this alone.

### 4. Exact order and p-rank in all finite subextensions

Let L/K be a finite subextension of K_infty. By Smith normal form over Z_p, there is a basis of Gamma in which Gal(L/K)=Z/p^a x Z/p^b, a>=b>=0, and the coinvariant relations are omega_m(X),omega_l(Y), where m=p^a, l=p^b and omega_d(Z)=(1+Z)^d-1. From now on use this basis and the structure (1) just proved in it. The result is independent of the chosen basis. If b=0, Y is a relation and the preceding proof gives zero primary Sha, which is also the formula below. Assume b>=1.

For one constituent put R=A/(omega_l(Y)), finite free over Z_p of rank l, with T=Y B(Y) acting on R^2. The finite-layer compact Selmer dual of this constituent is exactly
    Q_L=R^2 / omega_m(T) R^2
by HEAT-019 control. The augmentation R^2 -> Z_p^2 is surjective, has kernel Y R^2, and factors through Q_L since T is divisible by Y. The kernel of the factored map is finite because the rank is two (HEAT-018/019). Thus this kernel equals the torsion subgroup of Q_L. The same also follows below from the nonzero determinant. The dual finite-layer Kummer sequence identifies that torsion subgroup with the corresponding constituent of Sha(E/L)[p^infinity]^vee: its quotient is the free dual of the unchanged Mordell-Weil group.

Write nu_l(Y)=omega_l(Y)/Y, a monic polynomial of degree l-1. The map R^2 -> YR^2 given by multiplication by Y has kernel nu_l R^2, so YR^2 is canonically (A/(nu_l))^2. Write C_m(Y)=omega_m(T)/Y (entrywise division in A). Under this identification the torsion subgroup is
    (A/(nu_l))^2 / C_m(Y)(A/(nu_l))^2.                    (2)
In particular the correction from the trivial character is explicit, rather than discarded. The matrix of this endomorphism over Z_p has size 2(l-1). Over Qbar_p, the algebra A/(nu_l) splits into its evaluations at eta-1 for the l-th roots eta!=1; the polynomial has distinct roots in characteristic zero. The determinant of C_m equals the product of its two-by-two determinants at these evaluations. For eta!=1, at Y=eta-1,
    det C_m(Y) = det omega_m(T(Y))/Y^2
               = product_(xi^m=1) f(xi-1,Y) / Y^2.
The last equality follows by factoring omega_m as a monic product of its roots and taking determinants (the matrix size is even). The polynomial f is the actual characteristic generator just constructed, so the HEAT-017/018 valuation formula applies unchanged by units or basis changes. For every (xi,eta) not both trivial, of maximum order p^j,
    v_p f(xi-1,eta-1)=2/((p-1)p^(j-1)).
In particular the determinant in (2) is nonzero and the finite order of this torsion subgroup is p to the power of its determinant valuation, by integral Smith form. We compute this valuation exactly.

Let V(a,b) be the sum of the valuations of f over ALL nontrivial pairs xi^m=1, eta^l=1. The number of pairs of maximum order p^j is p^(min(j,a)+min(j,b))-p^(min(j-1,a)+min(j-1,b)). Therefore
    V(a,b)=2*(p+1)*(p^b-1)/(p-1)+2*(a-b)*p^b.
The contribution with eta=1 and xi!=1 is 2a, since each primitive one-variable level contributes 2. Also sum_(eta!=1) v_p(eta-1)=b, since the product of all such differences is l up to sign. Thus the valuation of the determinant in (2) is
    V(a,b)-2a-2b.
The two constituents have identical valuation formulas, not necessarily identical characteristic generators. Add the two contributions to obtain
    log_p #Sha(E/L)[p^infinity]
       = 4*((p+1)*(p^b-1)/(p-1)+(a-b)*p^b-a-b).           (3)
This also holds for b=0 as established above. It is an exact order, not a heuristic based on leading Iwasawa invariants. It uses no equality between complex and p-adic leading coefficients.

The p-rank is also exact. Reduce the two coinvariant relations modulo p. They act by T^m=Y^m B(Y)^m and Y^l. Since B(Y) is invertible and m>=l, their joint image on M/pM is exactly Y^l (M/pM). Hence the dimension of Q_L/pQ_L for one constituent is 2l. The full compact dual has rank four, so its torsion subgroup has p-rank
    dim_Fp Sha(E/L)[p]=4p^b-4.                              (4)
The free quotient splits over Z_p, making this subtraction exact. For b=0 the result is zero. In particular a finite noncyclic quotient gives nonzero primary Sha, while every cyclic quotient gives zero.

For the full square layer L_n with a=b=n, the formulas become
    log_p #Sha(E/L_n)[p^infinity]
         =4*(p+1)*(p^n-1)/(p-1)-8n,
    dim_Fp Sha(E/L_n)[p]=4p^n-4.
At n=1 the order exponent equals the p-rank 4p-4, so the entire finite primary group is elementary abelian: (Z/5)^16 for E_34, (Z/13)^48 for E_210. At n=2 the order exponents are 128 and 768, and p-ranks are 96 and 672, respectively. These determine orders and p-ranks, but do not determine the full invariant factors in higher layers. The restrictions of the primary groups remain injective by HEAT-019.

### 5. Checks and limits

The companion JavaScript code independently builds the endomorphism C_m in (2) for the model B=[[0,d],[1,0]] with d a nonsquare mod p. It reduces polynomial powers modulo nu_l over Z, constructs the full integer matrix, computes its determinant by exact fraction-free Bareiss elimination, and verifies its p-adic valuation against (3) per constituent and the independently summed primitive character counts. Five models at p=5,13, (a,b)=(1,1),(2,1),(2,2) (the largest p=13 case omitted) executed PASS; sizes up to 48. This verifies determinant/character-count arithmetic, not the actual matrices B(Y) of the two elliptic curves, which have not been computed. The mod-p rank formula follows by the exact module argument; the script checks its numerical outputs for the fixtures. No actual higher-layer number-field Sha group was directly computed, no full Node suite or independent proof-assistant verification ran. No external theorem is newly proved.

- HEAT-020 added to ORIGINAL-PROOFS.md, priority pending. The specific application and exact formulas need independent review; no claim of worldwide originality.
- This is a deduction about primary Sha under the inherited HEAT-018/019 arithmetic and integral main-conjecture inputs, with Greenberg's theorem now explicitly supplying the missing freeness. No full Sha order or absolute BSD leading coefficient is obtained. The base complex ranks of E34 and E210 were previously known. Relative complex leading coefficient comparison requires a separately justified interpolation/period/Gauss-sum and regulator calculation, including local factors in the higher fields. The general rank-two converse remains open.


---

## HEAT-021. Relative complex leading coefficient and exact primary BSD valuation

**Status:** Candidate application — priority pending. Relative valuations only; not an absolute BSD formula or a general rank converse.

**Origin:** [theory-heat-relative-complex-bsd.md](theory-heat-relative-complex-bsd.md), from 9931583f437f2825caf050407588b3546dbc6c56.

Continuation of HEAT-020 at 9931583f437f2825caf050407588b3546dbc6c56. This stage compares the actual complex leading coefficients at different finite layers of the two-variable CM tower, without assuming the absolute BSD leading-term formula at the base. The result is a relative p-valuation identity for two previously rank-certified curves. It inherits the arithmetic and integral Iwasawa certificates of HEAT-018--020; it is not a general rank-two converse, an absolute leading-term equality, or a full Sha finiteness theorem.

### 1. Inputs and literature audit

Keep K=Q(i), E_D:y^2=x^3-D^2*x, (D,p)=(34,5),(210,13), Gamma=Gal(K_infty/K)=Z_p^2. The inherited results of HEAT-018--020 give rank and complex order four over K and every finite L inside K_infty, E(L)=E(K), finite p-primary Sha in every finite L, trivial base p-primary Sha, and the exact formula
    log_p #Sha(E/L)[p^infinity]
       = 4*((p+1)*(p^b-1)/(p-1)+(a-b)*p^b-a-b)
when Gal(L/K) has invariant factors p^a,p^b, a>=b>=0. We also inherit the central shifted integral Katz measure G and its exact finite-character valuation 2/((p-1)*p^(j-1)) at every nontrivial character of order p^j. The two-variable height, integral main conjecture, branch identification and exact Selmer control hypotheses in those notes are essential. This stage does not independently re-establish them.

Sources actually checked on 2026-12-09:
- Kenichi Bannai and Shinichi Kobayashi, Algebraic theta functions and p-adic interpolation of Eisenstein-Kronecker numbers, Duke Math. J. 153 (2010), 229--295, DOI 10.1215/00127094-2010-024, arXiv:math/0610163v4, https://arxiv.org/pdf/math/0610163. The actual PDF, zero-based indices 25,43,44,45 (preprint pp.26,44--46) was visually inspected: Corollary 2.11 (Damerell algebraicity), Theorem 3.11 (including its ramified Gauss-sum multiplier and the trivial local character convention), and Corollary 3.12. This is the full interpolation input, rather than only the nonzero unnamed constant of Agboola--Howard Theorem 2.1.1.
- Miquel Calonge Fabregat, Elliptic units, derived Heegner classes and the p-adic Birch and Swinnerton-Dyer quotient of CM elliptic curves of rank two, arXiv:2611.09192v1, https://arxiv.org/html/2611.09192v1, actual HTML Section 2.1 (period and embedding), Proposition 2.1, Lemma 3.1, Section 3.2 and introduction read. This identifies the Bannai--Kobayashi measure, shifted by x, used in HEAT-017/018 and its unit period normalization. The absolute complex/p-adic quotient comparison remains conjectural in that source and is NOT used here.
- Hida--Tilouine, Anti-cyclotomic Katz p-adic L-functions and congruence modules, Ann. Sci. ENS 26 (1993), 189--259, DOI 10.24033/asens.1671, https://www.numdam.org/item/10.24033/asens.1671.pdf, pp.192--193 (zero-based PDF indices 4,5 visually inspected), independently displays the local epsilon factors and the primitive interpolation convention. We use the precise Bannai--Kobayashi formula for our measure, not a tacit equality of every normalization of the Katz measure.
- For the number-field BSD quotient convention: On the Iwasawa Invariants of Mazur--Tate Elements of Elliptic Curves at Additive Primes, QJM, DOI 10.1093/qmath/haag041, Section 3.3, Conjectures 3.6--3.7 (publisher text retrieved), and Jetchev--Skinner--Wan, The Birch and Swinnerton-Dyer formula for elliptic curves of analytic rank one, Cambridge J. Math. 5 (2017), section 7.1, equation (7.1.b) (indexed excerpt only, not a full PDF inspection). We use the relative field height convention and the discriminant factor explicitly.
- Searches on relative BSD for CM curves in abelian towers, finite-order Katz interpolation and growth of Sha located substantial standard Iwasawa and CM literature. No comprehensive literature or proof audit. Artin factorization, Damerell algebraicity, local Gauss identities, conductor-discriminant and all the published interpolation and Iwasawa theorems are established. The candidate is the specialized relative comparison for every finite subextension of these two towers, using their anisotropic height certificates and exact primary orders. No claim of worldwide priority or proof of the published inputs.

### 2. Exact relative quotient, with all geometric factors retained

Let L/K be finite inside K_infty, d=[L:K]=p^(a+b), G_L=Gal(L/K) and C_L its finite character group. For F=K or L use the BSD-normalized quotient
    Q_F=L^*(E/F,1)*sqrt(|Delta_F|)/(Omega_(E/F)*Reg_rel(E/F)).
Here the period Omega_(E/F) includes the usual Neron differential ideal correction; the Tamagawa component group orders are not included. Reg_rel uses the height pairing scaled by the degree over Q, i.e. the unnormalized sum of local heights. If an absolute-height convention is used, that scaling must be inserted to make the BSD formula equivalent. The first nonzero Taylor coefficient is L^*(E/F,1)=lim_(s->1) (s-1)^(-4)L(E/F,s), including the factorial when written as a derivative.

Since E(L)=E(K), the actual free Mordell-Weil lattice is unchanged. Therefore
    Reg_rel(E/L)/Reg_rel(E/K)=d^4.
The torsion subgroup is unchanged by the same theorem. All finite Tamagawa factors are prime to p: good reduction gives one, and potentially good reduction has geometric component group order at most four. The curve has integral j and hence potentially good reduction at all finite places, also after extension. These component-order facts hold in residue characteristic 2 and 3 as well; no potentially multiplicative reduction occurs.

Use omega=dx/(2y) from the rational equation. At either p-place it is a Neron differential and remains so after any extension (good reduction). All other places of L/K are unramified, so the base local minimal differentials remain minimal. Thus the finite differential-ideal norm correction for omega over L is the d-th power of the corresponding correction over K; that correction is a rational p-unit, since all its support is away from p. This avoids silently assuming that the short equation remains globally minimal over K at 2 or that L has class number one. All archimedean places are complex, with d such places for L and one for K. The period lattice of omega is Omega_infty*Z[i], with Omega_infty real positive, as in Calonge Fabregat Section 2.1 for the positive parameter D^2. The complex period in the convention integral of |omega wedge conjugate(omega)| is 2*Omega_infty^2; another standard convention differing by a power of 2 gives the same p-valuation, but one convention is fixed throughout. Consequently
    Omega_(E/L)/Omega_(E/K)=u_L*Omega_infty^(2(d-1)),
where u_L is a nonzero rational p-unit (indeed a power of the base differential correction times 2^(d-1)). It has no hidden p-power factor.

Write psi for the type (1,0) Hecke character of E. Artin factorization and rank stability give
    L^*(E/L,1)/L^*(E/K,1)
       = product_(chi in C_L, chi!=1) L(psi*chi,1)*L(bar(psi)*chi,1).
All factors are nonzero by HEAT-018. Define the algebraic normalized product
    P_L = product_(chi!=1) (L(psi*chi,1)/Omega_infty)
                              *(L(bar(psi)*chi,1)/Omega_infty).
Its algebraicity is the critical-value theorem (Damerell, as in Bannai--Kobayashi Corollary 2.11) applied to the inverse type (1,0) character in their conventions: L((psi*chi)^(-1),0)=L(bar(psi)*chi^(-1),1) since psi*bar(psi)=Norm. The conductor period in that theorem may be Omega_infty/f_phi rather than Omega_infty; their ratio is a nonzero algebraic number because K has class number one. Thus every normalized critical value here is algebraic. The same applies to the conjugate CM character by conjugating ideals or coefficients. This does not prove algebraicity or rationality of either base leading coefficient divided by the regulator.

The tower is unramified outside p, so let Delta(L/K)=v_p(N_(K/Q) disc(L/K)). The tower discriminant identity gives
    sqrt(|Delta_L|/|Delta_K|)=2^(d-1)*p^(Delta(L/K)/2).
The BSD-normalized ratio is therefore exactly
    Q_L/Q_K = d^(-4)*sqrt(|Delta_L|/|Delta_K|)*P_L/u_L.     (1)
In particular this ratio is a nonzero algebraic number, independently of any rationality conjecture for Q_K itself. Fix the algebraic embedding into Qbar_p used in the Katz interpolation, extending the selected embedding of K. We use its valuation, normalized v_p(p)=1; no rationality or independence from every possible embedding is asserted without proof.

### 3. The full ramified interpolation multiplier

Fix the prime mathfrak p of K used for the measure, with i_p(psi(mathfrak p))=beta=p/alpha of valuation one, and i_p(psi(bar(mathfrak p)))=alpha a unit with alpha!=1 modulo p. Put e_mathfrak p(chi) for the conductor exponent of a finite character at that prime; exponent zero means unramified. The conductor support of psi is prime to p, and twisting by a character of K_infty/K does not change it away from p. Thus in Bannai--Kobayashi Theorem 3.11 one may fix their auxiliary conductor f and put phi=psi*chi, k=1,l=0.

In their notation, the formula specializes to
    Omega_p^(-1) L_(p,f)(phi)
       = (1-phi(mathfrak p)/p) tau_phi(chi_mathfrak p)
                  L_(f bar(mathfrak p))(phi^(-1),0)/Omega,
where the period Omega generates the lattice Gamma_E/f; hence Omega=Omega_infty/f_0 for a generator f_0 of f. In particular its conversion to Omega_infty contributes only f_0, a p-unit. Omega_p is a unit by the formal multiplicative group isomorphism at good ordinary reduction. The measure here is the central shifted Bannai--Kobayashi measure of HEAT-018, as in Calonge Fabregat Section 2.2: L_(p,f)(psi*chi) is evaluation of x*mu at the finite character chi. Its restriction to the pro-p branch and its group-coordinate parametrization are the ones in Section 3.2 of that source. Any integral unit multiple from the inherited characteristic-ideal normalization does not change a finite-character valuation.

For a ramified local finite character theta=chi_mathfrak p of conductor p^e, e>=1, the multiplier in Theorem 3.11 is
    tau_phi(theta) = (phi*tilde(theta)^(-1))(mathfrak p^e)
                         /p^e * G(theta).
Here tilde(theta)=theta composed with the rational norm, with precisely the unramified extension at mathfrak p described in the theorem, and G(theta) is the ordinary primitive local Gauss sum with a primitive additive character of Z/p^e. The source states tau_phi=1 when theta is trivial. The algebraic Hecke character phi*tilde(theta)^(-1) is psi times an unramified finite-order character at mathfrak p, since this operation removes its local finite ramification without changing its infinity type. The factor involving its value on mathfrak p^e divided by p^e has valuation zero: psi(mathfrak p) has valuation one and the finite-order value is a root of unity. This is why the conductor power p^e in the interpolation formula must not be dropped separately.

The Euler factor at mathfrak p is 1 if ramified; if unramified it is 1-alpha^(-1) times a root-of-unity modification in the second term, i.e. 1-alpha^(-1)*chi(mathfrak p). A root of unity of p-power order reduces to 1 modulo the maximal ideal of Qbar_p, so this is a unit by nonanomalous reduction. Removing the Euler factor at bar(mathfrak p) likewise gives 1 if ramified or 1-alpha^(-1)*chi(bar(mathfrak p))^(-1) if unramified. The bad conductor Euler factors are already absent from the primitive L-function because the p-power twist is unramified there. Thus ALL the omitted Euler factors have valuation zero, with the stated conventions. The period/conductor constants also have valuation zero.

Write F(chi)=G evaluated at chi in the shifted elliptic central branch (the notation F does not refer to a field here). The preceding formula proves the exact valuation relation
    v_p(F(chi)) =
      v_p(L(bar(psi)*chi^(-1),1)/Omega_infty)
             + v_p(G(chi_mathfrak p))                      (2)
for chi!=1, with G(1)=1 in this formula. It is not legitimate to replace the Gauss valuation by zero. No choice of a particular p-power character's Gauss sum is needed below.

### 4. Pairing inverse characters cancels the discriminant

For any finite subgroup C of the characters of Gamma, the involution chi -> chi^(-1) preserves C and the local conductor exponent. The local Gauss identity for a primitive character theta of conductor p^e is
    G(theta)G(theta^(-1))=theta(-1)*p^e.
Here theta has p-power order, so theta(-1)=1; even without that equality the sign is a p-unit. One may change a primitive additive character by a unit without altering valuations. Thus the sum of the two Gauss valuations is e. There is no nontrivial self-inverse global character since p is odd. The trivial local character contributes zero by convention even for a nontrivial global character. Consequently
    sum_(chi in C,chi!=1) v_p(G(chi_mathfrak p))
           = (1/2) sum_(chi in C) e_mathfrak p(chi).        (3)

For C=C_L, the inherited anisotropic valuation theorem gives
    V(a,b):=sum_(chi!=1) v_p(F(chi))
       =2*(p+1)*(p^b-1)/(p-1)+2*(a-b)*p^b.
Indeed each nontrivial character of order p^j contributes 2/((p-1)*p^(j-1)), and the number of characters of order dividing p^j is p^(min(j,a)+min(j,b)). Apply (2)--(3), using inversion to permute the characters:
    sum_(chi!=1) v_p(L(bar(psi)*chi,1)/Omega_infty)
       = V(a,b)-(1/2) sum_(chi in C_L) e_mathfrak p(chi).  (4)

For the other CM character, use the ideal-conjugation identity
    L(psi*chi,s)=L(bar(psi)*chi^c,s),
where chi^c(a)=chi(conjugate(a)). This is an identity of complex functions by changing ideals in the Dirichlet series, not a claim that the two algebraic values have the same valuation under an arbitrary embedding without this identity. The two-variable tower is invariant under conjugation. Its conjugate subgroup C_L^c is the character group for the conjugate field L^c and has the same abstract invariant factors p^a,p^b, even if L itself is not Galois over Q. Apply (4) to that subgroup, noting e_mathfrak p(chi^c)=e_bar(mathfrak p)(chi). Adding both CM contributions gives
    v_p(P_L)=2 V(a,b)
          -(1/2) sum_(chi in C_L)(e_mathfrak p(chi)+e_bar(mathfrak p)(chi)).
By the abelian conductor-discriminant formula the sum on the right is exactly Delta(L/K), since both primes have norm p and there is no ramification elsewhere. Hence
    v_p(P_L)=2 V(a,b)-Delta(L/K)/2.                        (5)
This accounts for arbitrary finite subextensions, not just those in which the two local conductor exponents are symmetric. Pairing only the conjugate CM branches without the separate inverse-character pairing would not justify the factor 1/2.

For additional explicit discriminant control, if the two inertia images in G_L have orders p^r,p^s, respectively, character restriction onto each cyclic image is surjective, with fibers of size d/p^r or d/p^s. Local principal units at either split p-place form Z_p; the image of the tame units is trivial in the pro-p tower. A local character of inertia order p^j (j>=1) therefore has conductor exponent j+1, and an unramified character has exponent zero. Consequently
    Delta(L/K) =
      (d/p^r)*sum_(j=1)^r (j+1)*phi(p^j)
      +(d/p^s)*sum_(j=1)^s (j+1)*phi(p^j).
This is independent of the number of unramified local characters in the decomposition group once the inertia images are fixed. In particular the conductor-discriminant exponent need not depend only on (a,b), but the normalized comparison below does. The two sums are even in total because inverse pairs have equal exponents.

### 5. Relative primary BSD valuation identity

Take valuations in (1). The period unit u_L and the factor 2^(d-1) are p-units, and the regulator contributes -4(a+b). Substituting (5) gives the cancellation
    v_p(Q_L/Q_K)
       = -4(a+b) + Delta(L/K)/2 + 2 V(a,b)-Delta(L/K)/2
       = 2 V(a,b)-4(a+b)
       = 4*((p+1)*(p^b-1)/(p-1)+(a-b)*p^b-a-b).           (6)
The HEAT-020 primary order formula has exactly this exponent. In particular
    v_p(Q_L/Q_K)
       = log_p #Sha(E/L)[p^infinity]
           - log_p #Sha(E/K)[p^infinity].
The last base term is zero for both fixtures. Since torsion and all finite Tamagawa factors are p-units (torsion is even unchanged), this is precisely the relative p-part of the BSD leading-term prediction in the stated convention. Dividing by the primary Sha order ratio gives an algebraic p-unit at the fixed embedding. This does not identify that unit or prove that it equals 1. It also does not give a p-adic realization of Q_K itself or show that the quotient is rational; the expression v_p(Q_L/Q_K) is justified by the algebraicity of the ratio, not by an assumed p-adic embedding of a real transcendental regulator.

For example, the first full square layer has d=p^2 and r=s=1. The discriminant exponent is 4p(p-1), while V(1,1)=2(p+1). For E34 at p=5 this gives Delta=80, v_p(P_L)=24-40=-16, and v_p(Q_L/Q_K)=-16+40-8=16. For E210 at p=13 it gives Delta=624, v_p(P_L)=56-312=-256, and v_p(Q_L/Q_K)=-256+312-8=48. The negative valuations of the uncorrected algebraic product are consistent with the very large positive discriminant term. Dropping that term or the Gauss factors separately would lead to the wrong comparison. Every cyclic finite subextension has b=0 and relative valuation zero, in agreement with HEAT-020.

If the absolute p-part of BSD over K were independently established in a suitable rational realization, (6) would propagate that valuation identity to every finite L. Conversely the present proof merely compares relative valuations and leaves the absolute base quotient unknown. It supplies no general complex order upper bound and does not prove the conjecture q_p=q_infinity. Even the inherited base ranks were established independently before this argument. No argument here implies full Sha finiteness or the full BSD leading-term formula.

### 6. Exact checks and handoff

The companion JavaScript script executes:
- two direct polynomial-ring checks of the primitive wild Gauss identity at conductors 25 and 169, representing the character and additive roots by powers of a primitive p^2-th root, multiplying integer polynomials and reducing modulo Phi_(p^2);
- 24 finite character enumeration fixtures at p=5,13, with (a,b)=(1,0),(1,1),(2,1),(2,2), and three invertible inertia-basis matrices, checking individual conductor sums, discriminant parity, and (6) against the HEAT-020 order exponent. In particular the same invariant factors can give different discriminant exponents under changes of inertia images.
All executed PASS in the JavaScript tool environment. These are exact checks of the Gauss identity and combinatorial arithmetic, not direct evaluations of the actual Hecke L-values or of the primary groups over high-degree fields. No full repository Node suite, fresh arithmetic height replay, actual higher-field regulator computation or independent formal proof checking was performed.

- HEAT-021 recorded in ORIGINAL-PROOFS.md as candidate application, priority pending. The argument uses known theorems and inherited arithmetic certificates. No new general BSD theorem.
- Next: a rationality/Galois-equivariance audit of the relative normalized product and a precise account of its p-adic unit (beyond the valuation) may refine this relative comparison. The main research bottleneck remains the absolute base rank-sensitive complex comparison; repeating relative tower computations cannot by itself solve the general BSD problem.


---

## HEAT-022. Relative rationality, CM norm descent and the first unit congruence

**Status:** Candidate application — priority pending. Standard CM special-value and interpolation results excluded from novelty. The unit is not fully determined.

**Origin:** [theory-heat-relative-rational-unit.md](theory-heat-relative-rational-unit.md), from 7f8f907a0572474368248c3036b90209551df194.

Continuation of HEAT-021 at 7f8f907a0572474368248c3036b90209551df194. This stage establishes rationality of the relative complex BSD quotient, a norm constraint over Q(i), and a congruence modulo p of its normalized unit. It retains all previous arithmetic and interpolation hypotheses. It does not determine the entire unit or the absolute base coefficient.

### 1. Scope and actual source audit

Keep K=Q(i), E_D:y^2=x^3-D^2*x, (D,p)=(34,5),(210,13), Gamma=Gal(K_infty/K)=Z_p^2. Inherit from HEAT-018--021 the rank and complex order four over K and every finite L inside K_infty, E(L)=E(K), finite primary Sha, base primary Sha zero, the exact primary order exponent S(a,b) of HEAT-020, the integral central Katz measure and anisotropic quadratic reduction, and the explicit interpolation/period conventions of HEAT-021. We use the actual Katz measure, not an arbitrary characteristic generator. The earlier independent one-variable certificates, in theory-rank-two-canonical-quotient.md and theory-rank-two-cyclotomic-coleman-limit.md, give the ordinary Neron-normalized series F_ord(T)=T^2 U(T), U in Z_p[[T]]^*, for both curves. Their canonical normalization and rank certificates are inherited, not recomputed.

Actual literature checked on 2026-12-09:
- Catherine Goldstein and Norbert Schappacher, Series d'Eisenstein et fonctions L de courbes elliptiques a multiplication complexe, J. Reine Angew. Math. 327 (1981), 184--218, https://irma.math.unistra.fr/~schappa/NSch/Publications_files/1981_CGNSchCrelle.pdf. PDF pages 7--9 (printed pp.191--193) visually inspected, especially Theorem 2.1 and Corollary 2.3. Theorem 2.1 gives algebraicity of the E_1^* values at torsion points and their action by the Artin symbol through the CM character. The classical decomposition of partial Hecke L-values into Eisenstein values and their Galois behavior is established (the paper also treats Deligne rationality questions). Our simple full-character-product argument below specializes this known machinery; it is not a new special-value algebraicity theorem.
- Kenichi Bannai and Shinichi Kobayashi, Algebraic theta functions and p-adic interpolation of Eisenstein-Kronecker numbers, Duke Math. J. 153 (2010), 229--295, arXiv:math/0610163v4, https://arxiv.org/pdf/math/0610163. Theorem 3.11 and Corollary 3.12, PDF pages 43--45 (printed pp.44--46) visually inspected again. They give the same full ramified interpolation multiplier and ordinary cyclotomic comparison used in HEAT-021. We account for the unit residues of those factors, not only their valuations.
- Guido Kings and Johannes Sprang, Eisenstein--Kronecker classes, integrality of critical values of Hecke L-functions and p-adic interpolation, Ann. Math. 202 (2025), 1--109, https://doi.org/10.4007/annals.2025.202.1.1, publisher abstract checked; much more general integrality/algebraicity theory is already known. Searches on Galois equivariance of CM critical values, Eisenstein--Kronecker torsion and cyclotomic norms found substantial established overlap. The current proof is a specialized product calculation, not a proof of these external theorems. No exhaustive priority or independent specialist audit. The candidate contribution is the rational norm descent of the specific relative quotient, the comparison of unit residues across equal-degree subextensions, and its application to these two previously certified towers. Priority pending.

### 2. Rationality via a complete product of ray-class Fourier coefficients

Let C be any finite character subgroup of Gamma^dual, corresponding to L/K, and d=|C|, an odd p-power. Define
    A_C = product_(chi in C, chi!=1) L(bar(psi)*chi,1)/Omega_infty.
Here psi is the type (1,0) character of E, and Omega_infty is the positive real generator of the square period lattice Lambda_E=Omega_infty Z[i] of the fixed rational differential from HEAT-021. We prove A_C in K, which is stronger than its mere algebraicity. Do not assume the individual L-values divided by Omega_infty belong to K(chi); in general the Fourier coefficients carry an additional Artin phase.

Choose a common integral ray modulus g=(g0), divisible by the conductor of psi and of every chi, and sufficiently large that the only unit of Z[i] congruent to 1 modulo g is 1. The class number is one. Let H_g be the ray class group. For each h choose an integral ideal a_h prime to g in that class. The CM character psi(a_h) is a generator of a_h. Put rho=Omega_infty/g0 and
    e_h = E_1^*(psi(a_h)*rho,Lambda_E).
This is independent of the chosen ideal representative, since if a_h is changed by (z) with z congruent to 1 modulo g, its psi-value is multiplied by z. The Eisenstein value is periodic modulo Lambda_E. Also rho is a nonzero g-division point. Theorem 2.1 of Goldstein--Schappacher gives e_h in K(E[g]) and for every sigma in G_K, if its restriction is represented by the Artin symbol of a ray class h0, then
    sigma(e_h)=e_(h h0).
We take the arithmetic Artin convention of that theorem; replacing all Artin symbols by inverses changes only the sign of the later phase. The torsion field is contained in the ray class field of modulus g because the Frobenius action on E[g] is psi(a) modulo g and principal ray generators congruent to 1 act trivially. This is the ordinary CM reciprocity description used in the theorem.

For completeness the partial Hecke-value formula in this simple class-number-one case follows directly from its series. The map b -> psi(b) bijects integral ideals b in the ray class h, prime to g, with nonzero Gaussian integers z congruent to psi(a_h) modulo g. Indeed b=a_h*(t) with t congruent to 1 modulo g, so psi(b)=psi(a_h)*t. Conversely such z generates an ideal in the class and the conductor relation gives psi((z))=z. The restriction on units ensures uniqueness. Norm(b)=|z|^2. For Re(s)>3/2 the partial L-series of bar(psi) is therefore the sum of bar(z)/|z|^(2s) over that residue class. Scaling the lattice and continuing to s=1 (the weight-one Eisenstein--Kronecker value, as defined in Section 1 of the cited paper) yields
    L_g(bar(psi),h,1)/Omega_infty = e_h/g0.
The subscript g means all Euler factors at g are omitted. Consequently
    A_chi^g := L_g(bar(psi)*chi,1)/Omega_infty
             = (1/g0) sum_(h in H_g) chi(h)*e_h.            (1)
The sign convention on the finite character is immaterial if used consistently. The scaling factor is 1/g0, not its conjugate, since bar(g0)/|g0|^2=1/g0. This derivation only uses the standard special-value theorem for E_1^*, not a new analytic continuation result.

For sigma in G_K, apply it to (1). Character values are roots of unity, so chi^sigma still belongs to C, since C is a subgroup and sigma acts by a power prime to p. Relabel the summation by h h0. This gives
    sigma(A_chi^g)=chi^sigma(h0)^(-1) A_(chi^sigma)^g.
The product of all nontrivial characters of C evaluated at any h0 is 1: nontrivial characters pair with their inverses, and the trivial character contributes 1. Therefore the product of A_chi^g over chi!=1 is fixed by all sigma in G_K. It lies in K.

The omitted Euler factors needed to pass from imprimitive to primitive L-values are nonzero and themselves equivariant over K under chi -> chi^sigma. Indeed at an unramified prime they are 1-bar(psi)(q)*chi(q)/Nq, with absolute value of the second term less than one; at a ramified prime the primitive factor is already absent. The set of ramified primes of each character is unchanged under a power prime to its order. These factors have no Artin phase, and their full product over C is G_K-invariant. Dividing by them proves A_C in K for the primitive values as well. This also handles a subgroup C for which the associated field L is not Galois over Q.

Complex conjugation of the Dirichlet series, using that Omega_infty is real, exchanges bar(psi)*chi and psi*chi^(-1). Thus the two-branch product P_L of HEAT-021 is exactly
    P_L = A_C * conjugate(A_C) = Norm_(K/Q)(A_C).
It is a strictly positive rational number. HEAT-021 gives
    Q_L/Q_K = d^(-4) * sqrt(|Delta_L|/|Delta_K|) * P_L / u_L.
Write u_L=c_K^(d-1), where c_K is the rational p-unit consisting of the complex period factor 2 and the fixed differential-ideal norm correction over K; the equality follows from the unchanged differential correction and identical complex embeddings proved in HEAT-021. The square-root discriminant ratio is 2^(d-1) p^(Delta/2), with Delta even by the inverse-pair conductor-discriminant formula. Therefore the ratio is positive rational. In fact it is a norm from K: d^(-4) and (2/c_K)^(d-1) are rational squares, and p splits in K, so any integral power of p is a norm from K^*. In particular after division by p^S(a,b), it is still a positive rational norm, since S(a,b) is an integer. Every inert rational prime has even valuation in this remaining unit. This says nothing about its exact valuation at split primes other than p or its numerator and denominator.

### 3. The residue of the full primitive-character product

Use the actual shifted integral Katz series F(X,Y) of HEAT-018--021 with coefficients in the integers O of a complete unramified p-adic coefficient field, with residue field k. Its constant and linear terms vanish exactly. Its quadratic reduction is lambda*q_0 with lambda in k^* and q_0 a nonzero quadratic form over F_p having no F_p-rational zero direction. To justify this scalar form, either use the specific height pencil of HEAT-018 or use the integral characteristic generator over Z_p and the equality up to an integral unit over O. The integral basis changes reduce to GL_2(F_p), and the quadratic part of a unit multiple is scaled by the unit's constant. We do not assume lambda belongs to F_p, and do not replace the actual measure by a characteristic generator in an interpolation identity.

Let e_j=(p-1)p^(j-1), and choose pi_j=zeta_(p^j)-1 for a primitive root. For a character chi of exact order p^j, represented by a primitive exponent pair (x,y) modulo p^j, HEAT-017 gives
    F(chi)/pi_j^2 mod pi_j = lambda*q_0(x mod p,y mod p).
The extension generated by zeta over Frac(O) is totally ramified of degree e_j, so its Galois orbit on chi has e_j elements. Every such orbit is contained in C. The norm of pi_j is p (e_j is even). Each conjugate of F(chi)/pi_j^2 has the same reduction, since the base coefficient ring is unramified. Thus, writing N for the orbit product,
    N F(chi) / p^2 mod p = (lambda*q_0(x,y))^(e_j)
                          = lambda^(e_j),
because q_0(x,y) is a nonzero element of F_p and p-1 divides e_j. This is an equality in k after reduction of an integral unit. It is not a claim about equality of the units themselves. Multiply over all nontrivial orbits to obtain
    (product_(chi!=1) F(chi)) / p^(V(C)) mod p
       = lambda^(d-1),                                   (2)
where V(C) is the valuation sum V(a,b) of HEAT-021. In particular this residue depends only on the group size d, not on its invariant factors or position relative to the two inertia directions. The integer V(C) is twice the number of these orbits.

### 4. Keep the interpolation units, not only their valuations

Fix the prime mathfrak p and the normalization of HEAT-021. The explicit Bannai--Kobayashi Theorem 3.11 at k=1,l=0 used there has the following factorization for nontrivial finite chi, in the chosen embedding:
    F(chi)=C_0 * U(chi) * alpha^(-e_p(chi)) * root(chi)
              * G(chi_p) * A_(chi^-1),
where A_chi=L(bar(psi)*chi,1)/Omega_infty, C_0 is the fixed ordinary formal period/conductor unit (Omega_p*f_0 in the convention of HEAT-021), alpha is the ordinary unit root in Z_p^*, and e_p(chi) is the conductor exponent at mathfrak p. The symbol G is the primitive local Gauss sum, 1 for a trivial unit character. The finite-order factor root(chi) comes from removing local ramification by the finite character extended through the norm in Theorem 3.11; it is a p-power root of unity, hence has residue 1. Any harmless choice of a primitive additive character multiplies the Gauss sum by another such root of unity. The exponent alpha^(-e) is the factor psi(mathfrak p)^e/p^e in the formula. When e=0 this multiplier is 1. The factor U(chi) consists of the Euler multiplier at mathfrak p and the removal of the Euler factor at its conjugate, as in HEAT-021. Each factor is 1 if ramified at that prime; otherwise its residue is the fixed nonzero u_0=1-alpha^(-1) mod p. Bad-conductor factors are already absent. This is the exact interpolation with the unit factors made explicit; if a character convention reverses chi, it only permutes C. A unit multiple of the entire measure would modify (2) by its common augmentation residue to the power d-1; the interpolation here uses the actual fixed measure, so there is no free independent rescaling.

Write E_p(C)=sum_(chi in C) e_p(chi). Restriction onto the inertia image of order p^r is surjective, and the number of local characters of order p^j (j>=1) is phi(p^j). Each fiber has size d/p^r. Hence E_p(C) is divisible by p-1. The corresponding unramified count excluding the trivial global character is d/p^r-1, also divisible by p-1, including r=0. The same holds at the conjugate prime. Therefore
    product_(chi!=1) alpha^(-e_p(chi))*root(chi)*U(chi)
       has residue 1.
The Gauss sums themselves multiply exactly to p^(E_p(C)/2) by inverse pairing (as in HEAT-021); a compatible additive-character convention at a fixed conductor suffices, and changing conventions only inserts unit roots of residue 1. The exponent is integral by odd order and inverse pairing. It follows from (2) and the interpolation formula that the normalized A_C has residue
    A_C / p^(V(C)-E_p(C)/2) mod p
        = (lambda / bar(C_0))^(d-1).                      (3)
This equality is at the selected embedding K -> Q_p, and the left hand side is a Q_p-unit by Section 2 and HEAT-021. The residue on the right, a priori in k, therefore lies in F_p. Equation (3) makes the dependence on the common unit explicit; it is not justified to set that unit equal to 1 merely because it is a unit.

### 5. Calibrate using the cyclotomic subgroup of the same size

Take the cyclotomic character subgroup C_cyc of size d=p^h in the very same two-variable tower, where h=a+b. Equation (3) implies that its normalized A product and that of C have the same residue. We can evaluate the former using the ordinary one-variable certificate, rather than determine the possibly unramified period unit C_0 itself.

The characters in C_cyc are norm pullbacks of the even p-power Dirichlet characters of Q_h/Q. For these characters the Deuring identity (Bannai--Kobayashi Corollary 3.12 and equation (41)) gives
    L(bar(psi)*chi,1)=L(E/Q,chi_Dir,1),
up to inversion of the labeling, which does not change the product. If the character has order p^j its conductor at each split p-place is p^(j+1). The ordinary interpolation used in the earlier theory-rank-two-cyclotomic-coleman-limit.md says that tau(chi_Dir)*L(E,chi_Dir^(-1),1)/Omega_R equals alpha^(j+1) F_ord(zeta_(p^j)-1), with the fixed rational Neron period Omega_R. Inverse pairs of ordinary Gauss sums multiply to p^(j+1), so after taking the product and using F_ord=T^2 U(T),
    A_Ccyc / p^(2h-E_p(C_cyc)/2)
       = (Omega_R/Omega_infty)^(d-1)
           * alpha^(sum_(j=1)^h (j+1)*phi(p^j))
           * product_(j=1)^h Norm(U(zeta_(p^j)-1)).
The ratio Omega_R/Omega_infty is a rational p-unit: the real lattice has generator Omega_infty and the full real Neron period is a finite integer multiple (factor 1 or 2), with the fixed differential; any convention correction here is a p-unit. Each norm of U has residue U(0)^phi(p^j)=1. The exponent of alpha and d-1 are multiples of p-1. Hence the displayed product has residue 1. This conclusion requires the genuine one-variable ordinary unit series and the shared period convention, not merely a unit leading coefficient of a differently normalized series.

Since V(C_cyc)=2h, this calibrates (3) for size d and proves for every C:
    A_C / p^(V(C)-E_p(C)/2) = 1 mod p.                    (4)
For the trivial subgroup the empty product satisfies the statement. In particular no need to identify lambda or C_0 individually. Complex conjugation of ideals identifies the other CM branch with the subgroup C^c, of the same size and type, with the opposite inertia conductor sum. Apply (4) also to C^c. We obtain
    P_L / p^(2V(C)-Delta(L/K)/2) = 1 mod p.
Now the geometric factors of (1) of HEAT-021 yield
    U_L := (Q_L/Q_K) / p^S(a,b) = (2/c_K)^(d-1)
                       * P_L / p^(2V(C)-Delta(L/K)/2).
The rational p-unit 2/c_K has its (d-1)-st power congruent to 1 by Fermat. Thus the main strengthened conclusion is
    U_L in Q_{>0} intersection (1+p Z_p),
    U_L in Norm_(K/Q)(K^*).                              (5)
Equivalently Q_L/Q_K is a positive rational number with exact p-valuation S(a,b) and its normalized residue is 1. This also makes the valuation independent of the chosen p-adic embedding of the relative rational quotient. Since p is odd, U_L is a square in Q_p by Hensel; no claim it is a rational square. In the first full layer U_L is the rational unit remaining after division by 5^16 or 13^48, respectively. We have not proved U_L=1, nor the analogous congruences modulo arbitrarily high powers of p. Information on other primary Sha and Tamagawa factors is also needed for a full relative BSD formula, not just the primary-order comparison.

### 6. Exact checks and handoff

The companion JavaScript script enumerates the nontrivial finite characters for p=5,13, types (a,b)=(1,0),(1,1),(2,1),(2,2), and three invertible coordinate transformations. It uses the two actual residual quadratic forms in arithmetic weight coordinates from HEAT-018 (3(x-y)^2-(x+y)^2 and 11(x-y)^2-4(x+y)^2) and an arbitrary nonzero scalar lambda=1+sqrt(d0) in F_(p^2), d0 the corresponding nonsquare. It checks all nonzero directions, computes the product of residual values over the whole character subgroup, compares it with lambda^(d-1), verifies cancellation of all character translation phases by summing their exponents, and verifies that the two conductor sums and two nontrivial unramified counts are multiples of p-1. All 24 configurations, 95,136 character occurrences, executed PASS. These are exact checks of the combinatorial residue and phase identities, not computations of actual L-values or of the unknown coefficient lambda. The proof of rationality uses the established CM special-value theorem and is not proved by the finite tests. Full repository suite, independent formal proof checking and actual higher-field leading terms were not run.

- HEAT-022 added to ORIGINAL-PROOFS.md as candidate application, priority pending. The theorem of Goldstein--Schappacher, ordinary interpolation, and the other standard results are excluded from novelty.
- Next: if useful, investigate higher congruences of U_L through cyclotomic norms and higher coefficients of the actual Katz measure, or the remaining prime valuations of the rational quotient. Neither rationality nor a mod-p unit congruence determines an entire rational number. The absolute base quotient and the general rank-sensitive complex comparison remain open. No proof of the general BSD conjecture or full finiteness of Sha.


---

## HEAT-023. Inverse-character norm descent and higher relative-unit congruences

**Status:** Candidate application — priority pending. The specific higher congruences and cofinal limit are candidate deductions from the inherited results. Standard local reciprocity and CM theory are established; the limit and fixed units are not evaluated.

**Origin:** [theory-heat-relative-higher-congruences.md](theory-heat-relative-higher-congruences.md), from 73fdcc3a0c6001099072e2dee6cec839a9450d09.

Continuation of HEAT-022 at 73fdcc3a0c6001099072e2dee6cec839a9450d09. This stage upgrades the residue-one assertion to a conductor-sensitive congruence for each primitive cyclic character orbit. It proves convergence of normalized relative complex leading coefficients across the full two-variable tower, with a certified error bound in terms of the level. It does NOT prove that a fixed relative unit, or the limiting unit, equals one.

### 1. Inputs and literature audit

Keep K=Q(i), E_D:y^2=x^3-D^2*x, (D,p)=(34,5),(210,13), Gamma=Gal(K_infty/K)=Z_p^2. Use all the inherited arithmetic, height, integral main-conjecture, branch identification and interpolation hypotheses of HEAT-018--022. In particular use the rank stability and exact primary Sha orders of HEAT-020, the relative complex valuation of HEAT-021, and the Galois-equivariant critical-value formula and mod-p calibration of HEAT-022. These were read, not independently re-established in this stage. Nothing here assumes the absolute complex BSD formula over K.

Actual literature checked 2026-12-09:
- Catherine Goldstein and Norbert Schappacher, Series d'Eisenstein et fonctions L de courbes elliptiques a multiplication complexe, J. Reine Angew. Math. 327 (1981), 184--218, https://irma.math.unistra.fr/~schappa/NSch/Publications_files/1981_CGNSchCrelle.pdf. Theorem 2.1, printed p.191 (zero-based PDF page 7 visually inspected), supplies the algebraic torsion-value reciprocity used to derive HEAT-022's Fourier equivariance. We use that existing theorem and the explicit earlier Fourier derivation, not a new special-value theorem.
- Kiran S. Kedlaya, Class Field Theory, Section 4.1, Example 4.1.4, https://kskedlaya.org/cft/sec_localrecip.html (retrieved HTML); Local fields, Cyclotomic, quadratic and Kummer extensions of local fields, Proposition 2.1 and equation (2.2), https://kokunoyumeto.github.io/open-math-courses-public/courses/NT-LOC/NT-LOC-12.html (retrieved HTML). Explicit local reciprocity identifies the norm subgroup for the cyclotomic extension of Q_p with p^Z(1+p^n Z_p). For the index-two fixed subfield below the norm subgroup is the inverse image of {1,-1} modulo p^n. This is a classical local class-field-theory fact, not a new norm theorem.
- The Gauss-sum and interpolation valuation identity of HEAT-021 is the specific Bannai--Kobayashi Theorem 3.11 application documented there, and the residue-one identity of HEAT-022 is retained. The Bannai--Kobayashi paper's abstract (arXiv:math/0610163, https://arxiv.org/abs/math/0610163) was checked again; its original interpolation pages were visually inspected in earlier stages, not newly audited here.
- Searches on cyclotomic unit norms and higher relative BSD congruences returned established norm theory, e.g. Masanori Asakura, Local units are generated by certain cyclotomic units (2009), and standard CM Iwasawa literature. No comprehensive literature or independent proof audit. The candidate contribution is the inverse-pair descent to the inversion-fixed cyclotomic field, the consequent conductor-level congruence in this particular relative BSD calculation, and the cofinal limit statement. No worldwide priority claim.

Earlier project note theory-rank-two-cyclotomic-coleman-limit.md already proves adjacent congruences and convergence in a one-variable cyclotomic tower by ordinary modular-symbol interpolation, and proves a Coleman-unit ambiguity. The result below instead handles every primitive cyclic orbit in the full two-variable character group, including characters ramified in both directions. It does not silently assume that the two-variable measure has coefficients in Z_p; the coefficient ring may be unramified as in HEAT-022.

### 2. Inverse-pair descent before taking norms

For a nontrivial finite character chi of Gamma write
    A(chi)=L(bar(psi)*chi,1)/Omega_infty.
Let D=<chi> be its cyclic character subgroup of order p^n, n>=1, and write e_n=phi(p^n)=(p-1)p^(n-1). Every generator chi^a of D has the same local conductor exponent at the selected mathfrak p, denoted f_p(chi), since a is prime to p. The value A(chi) is algebraic and nonzero by HEAT-018, HEAT-021 and HEAT-022.

Recall the precise equivariance established in HEAT-022 Section 2: choose a common ray modulus for D, large enough to include the conductor of psi and of all the characters. For sigma in G_K, let h_sigma be its image in the ray class group. Then
    sigma(A(chi)) = chi^sigma(h_sigma)^(-1) A(chi^sigma).
The Euler factors that convert the imprimitive Eisenstein Fourier coefficient into the primitive L-value are equivariant without the phase. This formula applies simultaneously to all powers of chi with this same modulus. In particular for the inverse character the phase is the inverse of the phase above. Therefore
    sigma(A(chi) A(chi^(-1)))
        = A(chi^sigma) A((chi^sigma)^(-1)).                 (1)

Let zeta be a primitive p^n-th root of unity containing the character values. Equation (1) shows that the paired value belongs to K(zeta): every sigma fixing K and zeta fixes that product. Since K is disjoint from Q(zeta) (K ramifies at 2 whereas the cyclotomic field of odd prime-power conductor does not), the automorphism acting by zeta -> zeta^(-1) and fixing K is available. The product is also fixed by this automorphism. Set
    J_n = K(zeta+zeta^(-1)).
Then
    A(chi) A(chi^(-1)) belongs to J_n.
Here J_n contains K and is not asserted to be a real number field: the fixed condition concerns only the cyclotomic factor with K fixed. Its conjugates over K are indexed by (Z/p^n)^*/{1,-1}, and the conjugate labeled by a is A(chi^a) A(chi^(-a)). Even if some values happen to coincide, the norm counts all embeddings with their multiplicity. Thus the product of A over the generators of D is exactly a norm from J_n to K.

This descent avoids a possible gap in using the norm directly on the unramified coefficient field of the Katz measure. Without (1) one cannot simply apply the Q_p cyclotomic norm theorem to an evaluation in an arbitrary unramified coefficient field.

### 3. Exact primitive orbit congruence

Write f=f_p(chi), with f=0 if unramified at mathfrak p. HEAT-021's exact valuation identity for the actual Katz measure, applied to chi and its inverse, and the Gauss product identity give
    v_p(A(chi) A(chi^(-1))) = 4/e_n - f.
Indeed the two measure values each have valuation 2/e_n; the two local Gauss valuations sum to f, including zero in the unramified case. All previous Euler and period valuation hypotheses are retained.

Define the algebraic number
    w_chi = p^f A(chi) A(chi^(-1)) / (2-zeta-zeta^(-1))^2.
This belongs to J_n. At the selected prime of K over p, K_p=Q_p, so the completion of J_n under the chosen embedding is J_(n,p)=Q_p(zeta+zeta^(-1)). It has degree e_n/2 and is totally ramified. The element t_n=2-zeta-zeta^(-1)=(1-zeta)(1-zeta^(-1)) has valuation 2/e_n, is a uniformizer, and has norm p:
    Norm_(J_(n,p)/Q_p)(t_n)
        = product_(a in (Z/p^n)^*/{+/-1}) (1-zeta^a)(1-zeta^(-a))
        = Phi_(p^n)(1)=p.
Consequently w_chi is a local unit. Taking the norm over J_n/K or its corresponding completion gives the same embedded value, since that completion has full degree [J_n:K]. Use (1) to obtain the exact normalized orbit product
    R_D := p^(f*e_n/2 - 2) * product_(theta generator of D) A(theta)
         = Norm_(J_n/K)(w_chi) in K^*.                      (2)
In particular it is a local unit and a norm from the inversion-fixed cyclotomic completion, not just from some extension with an unramified coefficient part.

By explicit local reciprocity, the norm subgroup from J_(n,p) consists of p^Z times units whose reduction modulo p^n lies in {1,-1}. Thus R_D = +/-1 mod p^n. To select the sign, use the actual mod-p conclusion of HEAT-022, not a positivity claim about complex or p-adic units: define for any finite character subgroup C
    R(C) = p^(-V(C)+E_p(C)/2) * product_(theta in C,theta!=1) A(theta),
where V(C) is the sum of the Katz valuations, and E_p(C) is the conductor sum at the selected prime. Both normalizing exponents are integers by primitive orbit counts and inverse pairing. HEAT-022 proves R(C) in 1+p Z_p under its inherited actual normalization. The subgroup D^p=<chi^p> contains precisely the non-generators of D, including the trivial character. Its complement consists of e_n generators, so V(D)-V(D^p)=2 and E_p(D)-E_p(D^p)=f e_n. Hence R_D=R(D)/R(D^p), and R_D=1 mod p. Since p is odd this excludes the minus sign. We have proved
    R_D in 1+p^n Z_p.                                      (3)

This is the promised conductor-sensitive higher congruence. It uses no numerical value of a higher Katz coefficient, no assertion about coefficients of the actual measure descending to Z_p, and no new assumption of complex leading-term equality.

There is no purely local reason for replacing p^n by p^(n+1) in (3). For example the unit 1+p in J_(n,p) has norm (1+p)^(e_n/2), which has v_p(norm-1)=n by the binomial identity (or the elementary lifting-the-exponent lemma). This norm has residue one and satisfies the same local norm constraints, but does not satisfy the next congruence. This example is only a countermodel to a stronger deduction from norm membership alone; it is not asserted to arise from an elliptic L-value.

### 4. Congruences for arbitrary nested subextensions

For a finite C, every nontrivial character belongs to the generator set of exactly one nontrivial cyclic subgroup D of C. These sets partition C minus {1}. From the definitions and the additivity of V and the conductor sums on this partition,
    R(C) = product_(D cyclic nontrivial subgroup of C) R_D. (4)
This is exact, with no approximations. If C' is a proper subgroup of C, write n_0 for the smallest j>=1 for which C minus C' has a character of exact order p^j. Equivalently n_0 is the smallest log_p |D| of a cyclic subgroup of C not contained in C'. All its generators are outside C'. By (3)--(4),
    R(C)/R(C') in 1+p^n_0 Z_p.
The same is true of their conjugates C^c,C'^c, with the opposite local conductor sums; conjugation preserves the orders of characters. If C'=C the ratio is one.

Let L, L' be the corresponding fields, so L' subset L. Put
    S(C) = log_p #Sha(E/L)[p^infinity],
    U(C) = (Q_L/Q_K) p^(-S(C)).
The exact relative identity of HEAT-021 and the algebraic norm descent of HEAT-022 give, at the selected embedding, the equality
    U(C) = (2/c_K)^(|C|-1) R(C) R(C^c),
where the fixed rational p-unit c_K is the complex period factor times the base differential correction defined there. Indeed conjugating ideals permutes the other CM-character product onto C^c, and the p-power regulator and discriminant corrections cancel in the normalized expression. Each U(C) is also a positive rational norm by HEAT-022. The difference |C|-|C'| is the sum of the generator-set sizes e_j for all new cyclic subgroups, hence divisible by e_(n_0). For any rational p-unit v, Euler's theorem gives v^e_(n_0)=1 mod p^n_0. Taking the quotient in the displayed equality proves
    U(C)/U(C') in 1+p^n_0 Z_p.                            (5)
This holds for arbitrary nested finite subextensions, not just the square layers or cyclotomic line. It is a congruence for the normalized quotient between TWO layers. It does not imply U(C)=1 modulo p^n_0 unless U(C') already has that property.

### 5. Convergence in the full two-variable tower

Take C_n=Gamma^dual[p^n], the full finite subgroup of characters killed by p^n, with |C_n|=p^(2n) and C_0={1}. Let L_n be its field and U_n=U(C_n). Every character of C_n minus C_(n-1) has exact order p^n. By (5),
    U_n/U_(n-1) = 1 mod p^n.                              (6)
All U_n are p-adic units. Completeness of Z_p shows that they converge to a unit U_infty in 1+p Z_p, and
    U_infty/U_n = 1 mod p^(n+1).
This supplies a controlled precision for the infinite relative-unit product. In fact it is independent of the chosen exhaustive nested sequence of finite subgroups. If C contains C_n, then every new character has order at least p^(n+1), so (5) gives U(C)/U(C_n)=1 mod p^(n+1). Every cofinal sequence eventually contains C_n for each n, and any two finite subgroups lie in a common finite subgroup. Equivalently the directed net of normalized relative coefficients has the same limit. No claim is made for a noncofinal sequence lying on a single line, which can have its own relative limit.

The square-layer Sha exponent difference is explicitly
    S(C_n)-S(C_(n-1))=4(p+1)p^(n-1)-8
by HEAT-020. Thus the adjacent unnormalized complex quotient satisfies
    (Q_(L_n)/Q_(L_(n-1))) /
       p^(4(p+1)p^(n-1)-8) = 1 mod p^n.
At p=5 this exponent is 24*5^(n-1)-8; at p=13 it is 56*13^(n-1)-8. The congruences become stronger at deeper layers while the underlying relative coefficients may grow or shrink in the real embedding. The convergence here is solely p-adic. For example, from U_1 and all the adjacent congruences we know that U_infty=U_1 modulo p^2, not that U_1=1 modulo p^2.

Neither the norm condition nor this convergence forces a fixed U_n to be one. A positive rational norm such as (1+p)^2 is congruent to 1 modulo p but not modulo p^2, and a formal sequence with U_0=1 and U_n=(1+p)^2 for all n>=1 satisfies (6) and the norm constraints. This is only a logical example of information insufficiency, not a sequence of actual L-values. Determining the actual U_infty or exact U(C) requires additional arithmetic information; the other primary Sha components and local Tamagawa factors still matter for a full relative BSD formula. In particular the absolute base complex coefficient and the general rank-sensitive complex comparison remain unknown.

### 6. Exact checks and handoff

The companion JavaScript script performs 80 exact modular-arithmetic checks:
- For p=5,13 and n=1,2, multiplication of conjugates in Z/(p^(n+2))[Z]/Phi_(p^n)(Z) verifies the uniformizer norm p and the norm residue +/-1 modulo p^n for four explicit units in the inversion-fixed field. It checks the plus-sign selection when the residue modulo p is one and demonstrates exact sharpness for the constant unit 1+p.
- For p=5,13 and n=1..4 it verifies the number of primitive characters and cyclic generator-orbits in the full square layer, and checks the exponent increment above against the exact formula of HEAT-020.
All executed PASS in the JavaScript tool environment. The tests verify finite algebra and exponent arithmetic, not the actual algebraic numbers w_chi, which are not computed here. The proof of (3)--(6) uses known reciprocity and the inherited HEAT-022 normalization. No numerical evaluation of actual higher-field L-functions, actual U_n values beyond inherited mod-p information, full Node suite or independent proof-assistant verification was performed.

- HEAT-023 added to ORIGINAL-PROOFS.md as candidate application, priority pending; established local reciprocity and CM special-value theory excluded from novelty.
- Next: either evaluate actual finite-level normalized units to higher precision using explicit algebraic Eisenstein values (with a certified bound if attempting rational reconstruction), or return to the absolute base central-order problem. The convergent relative-unit product does not itself solve that problem. No general BSD proof or full Sha finiteness theorem.


---

## HEAT-024. Two-variable unit norms and separation of the limiting normalization

**Status:** Candidate application — priority pending. Generalized Coleman norm theory is established. The actual limiting characteristic product and augmentation unit have not been evaluated.

**Origin:** [theory-heat-two-variable-coleman-limit.md](theory-heat-two-variable-coleman-limit.md), from 9060d6848014104f14b296d7355eafe336e140cd.

Continuation of HEAT-023 at 9060d6848014104f14b296d7355eafe336e140cd. This stage establishes a two-variable Coleman norm estimate, isolates the unit contribution to the limiting relative coefficient, and evaluates the limiting ordinary Euler correction for the two fixtures. It does NOT compute the remaining nonunit characteristic product or prove an absolute BSD formula.

### 1. Hypotheses and literature

Keep E_D:y^2=x^3-D^2*x, K=Q(i), (D,p)=(34,5),(210,13), Gamma=Gal(K_infty/K)=Z_p^2. Inherit all arithmetic, rank, integral characteristic-ideal, height and actual interpolation hypotheses of HEAT-018--023. In particular use the anisotropic quadratic reduction of the characteristic generator, its exact order two at augmentation, and the explicit interpolation normalization and mod-p calibration of HEAT-021/022. None is independently re-established here. In HEAT-020 the monic characteristic generator for one constituent was f(X,Y)=det(X I-Y B(Y)) after choosing a basis of Gamma; the arguments below also apply to any integral generator differing by a unit.

Literature actually checked 2026-12-09: Peter Schneider and Otmar Venjakob, A splitting for K_1 of completed group rings, Comment. Math. Helv. 88 (2013), 613--642, DOI 10.4171/CMH/298, https://ems.press/journals/cmh/articles/12188 (publisher abstract read), explicitly generalizes the Coleman norm to uniform pro-p groups. Romyar Sharifi, Iwasawa Theory, Chapter 5, Coleman theory, https://www.math.ucla.edu/~sharifi/notes/iwasawa-ch05.html (HTML retrieved, Coleman norm definition and subsequent congruence discussion) treats the usual one-variable operators. These are established constructions, not newly discovered here. The earlier repository note theory-rank-two-cyclotomic-coleman-limit.md already proves a one-variable Coleman limit and a norm-fixed unit ambiguity. We instead consider the simultaneous rank-two norm, whose behavior is different. The previous interpolation formulas and CM reciprocity are inherited from HEAT-021--023 and their documented source audits, not freshly re-audited in full. No external PDF was analyzed as a document in this stage. No exhaustive priority or independent proof audit. Candidate contribution is the specialized quantitative estimate and its application to separation of the relative BSD unit and Euler contributions, not a novelty claim for generalized norms or the formal logarithm.

### 2. Simultaneous rank-two norm: the unit contribution has a simple limit

Let O be the integers of a complete unramified extension of Q_p (allow the completed maximal unramified extension), with residue field k and Witt Frobenius sigma. Write R=O[[X,Y]], z=1+X,w=1+Y. Define the injective O-linear ring map
    phi(h)(X,Y)=h(z^p-1,w^p-1).
The source ring R is finite free of rank p^2 over phi(R) with basis z^i w^j, 0<=i,j<p, by Weierstrass division in both variables (equivalently the completed group-ring coset basis). Define N h as the algebra norm with its result transported back along phi. It is multiplicative, and
    phi(N h)=prod_(xi^p=eta^p=1) h(xi*z-1,eta*w-1).
The product identity follows by splitting the finite extension over the fraction field after adjoining the roots; the determinant identity then holds integrally. In particular N(phi h)=h^(p^2).

Modulo p the extension is the purely inseparable degree-p^2 extension with phi(X)=X^p, phi(Y)=Y^p. Its norm is the p^2-th power in the source algebra. The resulting identity in the target variables is
    N h = phi(sigma^2 h) mod p.
Here sigma acts on coefficients only; the two-variable substitution phi on the right is essential. For O=Z_p this is N h=phi(h) mod p, not N h=h mod p as in the one-variable norm.

The trace of multiplication by z^i w^j in the indicated basis is zero unless i=j=0, when it is p^2. Indeed the action permutes basis positions by translation of (i,j) modulo p; it has no diagonal entry unless this translation is zero. Thus every trace from R to phi(R) lies in p^2 phi(R). For any k>=1 and h in 1+p^k R, apply the p-adically convergent log series and log Norm = Trace log (a standard determinant identity, or verify after diagonalizing in the fraction field). Since log h belongs to p^k R and the trace is divisible by p^2, exponential gives
    N(1+p^k R) subset 1+p^(k+2) R.
This proof includes k=1; merely discarding higher terms of a determinant expansion would not justify that case. The operators commute with coefficient Frobenius.

For h in R^* define P_n(h)=(N^n h)(0,0). Iterating the norm identity gives
    P_n(h)=prod_(xi^(p^n)=eta^(p^n)=1) h(xi-1,eta-1),
including the trivial pair. From the mod-p identity write N h=phi(sigma^2 h)*u with u in 1+pR. For n>=2,
    N^n h = (sigma^2 N^(n-2) h)^(p^2) * N^(n-1)u,
so
    P_n(h) = sigma^2(P_(n-2)(h))^(p^2) mod p^(2n-1).       (1)
All P_n are units. Reduction gives bar(P_n)=bar(h(0,0))^(p^(2n)). Write [a] for the Teichmuller lift of a residue and <v>=v/[bar(v)] for the principal-unit part. Frobenius preserves p-adic valuation, and the p^2-th power raises the valuation of a principal unit minus one by two (or the unit is one). Equation (1), starting with <P_0>,<P_1> in 1+pO, proves inductively
    <P_n(h)> = 1 mod p^(n+1) for n even,
    <P_n(h)> = 1 mod p^n for n odd.
For n=0 the even statement is just the definition. For even n>=2, the error exponent 2n-1 is at least n+1; for odd n>=3 it is at least n. This is a uniform bound, not a claim of optimal precision.

If the residue of h(0,0) belongs to F_(p^2), its p^(2n)-th powers are the same residue. Consequently
    lim_n P_n(h) = [bar(h(0,0))],
    lim_n prod_((xi,eta)!=(1,1), orders dividing p^n)
                h(xi-1,eta-1) = 1/<h(0,0)>.              (2)
In particular this holds for all Z_p-coefficient units and for the units of the actual measure needed below. For arbitrary unramified coefficients we only assert the principal-unit estimate; the Teichmuller factor can vary with n. Formula (2) differs from the one-variable norm-fixed limit: the higher coefficients of a rank-two unit do not contribute to this full square-layer limit.

### 3. Apply to the characteristic and interpolation products

Use F for the actual shifted integral Katz measure of HEAT-021/022 in the chosen augmentation coordinates, C_0 for its fixed period/conductor interpolation unit, and f for an integral characteristic generator over Z_p as above. The inherited integral main-conjecture matching gives
    F/C_0 = f*h,    h in O[[X,Y]]^*.
The mod-p quadratic form of f is defined over F_p and anisotropic; the quadratic form of F/C_0 is its nonzero scalar multiple by bar(h(0,0)). By the calibration of HEAT-022 for a cyclic subgroup of size p, that scalar has (p-1)-st power one: any extra nonzero F_p scalar in choosing the form is killed by that exponent. Thus bar(h(0,0)) belongs to F_p. Equation (2) applies, including when the actual coefficients of F are not in Z_p.

For the full square layer let C_n be the group of all characters killed by p^n and d_n=p^(2n). Put V_n=2(p+1)(p^n-1)/(p-1) as in HEAT-021 and define
    D_n(f)=p^(-V_n) prod_(chi in C_n, chi!=1) f(chi).
Each primitive cyclic orbit of order p^j contributes a normalized unit in 1+p^j Z_p: evaluate f at the corresponding primitive roots, divide by (zeta-1)^2, and take the ordinary local cyclotomic norm (the value divided by (zeta-1)^2 is a unit by anisotropy). The norm of zeta-1 is p, so exactly p^2 is removed for each orbit. Hence D_n(f) is in 1+pZ_p and D_n(f)/D_(n-1)(f)=1 mod p^n. Let D_infty(f) be the resulting limit. This definition uses a NONUNIT series f and cannot be simplified by the unit-norm argument of Section 2.

In the notation of HEAT-022 write R(C_n)=p^(-V_n+E_p(C_n)/2)*prod_(chi!=1) A(chi), with A(chi)=L(bar(psi)*chi,1)/Omega_infty. The exact interpolation formula of that stage gives
    R(C_n)=D_n(f) * [P_n(h)/h(0,0)] *
             alpha^(E_p(C_n)) / U_eul(C_n).                (3)
Here U_eul is the product of the two indicated Euler multipliers over nontrivial characters unramified at their respective places. To see the equality rather than just an equality of valuations, pair inverse characters: their Gauss products are exactly p^e for a compatible fixed primitive additive character, and the finite-order factors from removing local ramification are inverse to one another (the conductor exponent is fixed in each pair and the finite character and its norm pullback are inverted together). Thus they multiply to one. The period unit is already divided out in F/C_0. Equation (3) uses exactly the HEAT-021/022 interpolation convention; if another convention is used, its factors must be rechecked.

We now evaluate the limit of U_eul for these actual primes. The pro-p ray-class description over K gives Gamma equal to the product of the two local principal-unit groups up to the finite prime-to-p global units. Indeed K has class number one and |O_K^*|=4, and the pro-p completion of the local units at each split p-place is 1+pZ_p. Its product is torsion-free of rank two and gives this full Z_p^2 extension. In the quotient by inertia at one p-place, the Frobenius there is, up to inversion, the principal-unit component of a Gaussian generator of that prime evaluated at the other p-place. This follows by dividing the local uniformizer idele by the global generator, leaving its unit at the conjugate place; finite units and reciprocity inversion do not affect whether it is primitive. It is a topological generator of the remaining Z_p if its Fermat quotient modulo p is nonzero.

For p=5 take the Gaussian prime 2+i, and the other embedding i=7 modulo 25. Its unit value is 9 mod25, with (9^4-1)/5=2 mod5. For p=13 take 3+2i, and the other embedding i=99 modulo 169. Its unit value is 32 mod169, with (32^12-1)/13=2 mod13. The indicated roots square to -1 modulo p^2; at the other prime the Gaussian generator is a uniformizer by its norm p. The conjugate prime has the same primitivity property. Thus at both p-places, in both fixtures, Frobenius generates the inertia quotient. This check is independent of the height computations.

For C_n the characters unramified at a given place form a cyclic group of order p^n. Their values on Frobenius run through all p^n-th roots of unity once. Let u=alpha^(-1), where the ordinary unit root alpha is in Z_p^* and u mod p is not 1. By the explicit HEAT-021 Euler factors, the product over these characters excluding the trivial global character is
    prod_(xi^(p^n)=1,xi!=1) (1-u*xi)
       = (1-u^(p^n))/(1-u).
Inverting the character values has no effect. Multiplying the two p-place contributions gives exactly
    U_eul(C_n) = ((1-u^(p^n))/(1-u))^2.
Since u^(p^n) tends to [bar(u)] in Z_p, the limit of U_eul is the square of the unit (1-[bar(u)])/(1-u). Also E_p(C_n)=p^n sum_(j=1)^n (j+1)phi(p^j). It is divisible by (p-1)p^n, so alpha^(E_p(C_n)) tends to one, including its Teichmuller part. Hence (2)--(3) give the exact reduction
    R_infty = D_infty(f)/<h(0,0)> * ((1-u)/(1-[bar(u)]))^2. (4)
Here R_infty is the limit of the actual normalized one-branch critical-value product. All factors except D_infty(f) and the augmentation unit of h are explicit or fixed by the inherited period convention. Equation (4) does not give a new formula for the actual numerical value of h(0,0).

### 4. Relative BSD limit and what still cannot be inferred

Let v=2/c_K, the rational p-unit of HEAT-022 accounting for the fixed differential-ideal correction. The full square character subgroup C_n is stable under complex conjugation, so HEAT-023 gives
    U_n = v^(d_n-1) R(C_n)^2.
Since d_n=p^(2n), the geometric factor tends to 1/<v>. Therefore the resulting expression for the relative limit is
    U_infty = <v>^(-1) *
        ( D_infty(f)/<h(0,0)> * ((1-u)/(1-[bar(u)]))^2 )^2. (5)
This is a separation of the unknown characteristic-product contribution and leading normalization, not an evaluation of them. Formula (5) is invariant under replacing f by f*g for an integral unit g and h by h/g: by (2), D_infty(f*g)=D_infty(f)/<g(0,0)>, which cancels the change in the denominator. This checks that the formula does not depend on the arbitrary generator of the characteristic ideal.

It follows in particular that higher coefficients of the UNIT h, with h(0,0) held fixed, cannot alter this limit. Conversely an arbitrary multiplication of the measure by a constant principal unit c, with interpolation units artificially held fixed, changes the resulting normalized character product limit by c^(-1) on one branch, hence c^(-2) on the full square product. It preserves the characteristic ideal, all finite-character valuations, residual quadratic form and higher norm congruences (its contribution at order p^j is c^phi(p^j), in 1+p^j Z_p). Taking c=1+p gives a formal countermodel to determining the limit from those constraints alone. This is NOT a different normalization of the same actual L-function with its periods fixed; it is a logical illustration of the insufficiency of the formal constraints. It need not preserve actual interpolation values. The absolute base quotient remains unknown, and neither (5) nor equality of the relative leading-term valuations supplies a general complex rank-sensitive comparison.

### 5. Checks and handoff

The companion exact arithmetic check computes full square character products of four model units c+aX+bY+dXY at p=5,13, n=1,2. Write the unit as A(w)+B(w)z and use the exact product over z^m=1, A(w)^m+B(w)^m for odd m=p^n, then compute the product over w as the circulant determinant in Z/(p^(n+2))[w]/(w^m-1). Modular Gaussian elimination uses only unit pivots (the matrix is invertible modulo p because the original element is a unit in the local finite group ring). It checks the principal-unit norm estimate, without assuming independent roots or approximate numerical evaluation. It also checks both actual Gaussian prime unit residues above. 18 checks PASS in JavaScript, with circulant dimensions up to 169. These are model unit-norm checks and two exact local Frobenius checks, not evaluations of the actual Katz series, f, h(0,0), or U_infty. Full Node suite and independent formal verification were not run.

- HEAT-024 added to ORIGINAL-PROOFS.md as candidate application, priority pending. Standard generalized Coleman norms and reciprocity excluded from novelty.
- Next: use actual critical values or an actual presentation of the Selmer module to evaluate D_infty(f) and the normalized augmentation unit; these are genuinely missing inputs. More formal restatements alone will not determine them. The general BSD conjecture, absolute complex leading term and full Sha finiteness remain open.


---

## HEAT-025. Finite jet precision for normalized torsion products

**Status:** Candidate application — priority pending. Established trace and norm theory excluded from novelty. Model residues are not actual elliptic Selmer products.

**Origin:** [theory-heat-finite-jet-product.md](theory-heat-finite-jet-product.md), from c49407c8f54dc64fa9996c1604ae381b8a0f9f39.

Continuation of HEAT-024 at c49407c8f54dc64fa9996c1604ae381b8a0f9f39. This stage establishes a finite precision theorem for the nonunit characteristic-product limit, and gives concrete determinant-model counterexamples to its determination by the exact quadratic initial form. It does not evaluate the actual characteristic products for E34 or E210.

### 1. Scope and established inputs

Keep the notation and inherited arithmetic hypotheses of HEAT-018--024 for E_D:y^2=x^3-D^2*x over K=Q(i), (D,p)=(34,5),(210,13). HEAT-020 gives the characteristic generator f(X,Y)=det(X I-Y B(Y)) for a rank-two free Z_p[[Y]] constituent, with anisotropic quadratic reduction. HEAT-024 separates the actual relative BSD limit into the normalized characteristic-product limit D_infty(f), a leading normalization unit and explicit geometric and Euler factors. None of those arithmetic hypotheses is independently re-established here. The following finite-precision lemma is purely local algebra, applies for every odd p, and does not require the arithmetic hypotheses for a model power series.

Literature checked 2026-12-09: "Local L-factors and epsilon factors", Lemma 2.2, https://openmaths.org/courses/LG-GAL/local-l-factors-and-epsilon-factors.html, states and proves the trace-ideal formula; "Cyclotomic, quadratic and Kummer extensions of local fields", equation (1.1), https://kokunoyumeto.github.io/open-math-courses-public/courses/NT-LOC/NT-LOC-12.html, records the cyclotomic ramification index and different exponent. Both are HTML sources, not PDF document analysis. No claim is made that the trace formula, the local logarithm, the norm group, or the cyclotomic facts are new. No exhaustive literature or independent specialist audit has been performed. The candidate contribution is the specialized finite jet estimate and determinant-model comparison for the normalized torsion product. This is not a priority claim.

### 2. Normalized products and local trace gain

Let R=Z_p[[X,Y]], m=(X,Y). Let f be in m^2 with homogeneous degree-two reduction q over F_p having no zero in F_p^2 except (0,0). For n>=0 let
    C_n = mu_(p^n)^2,
    V_n = 2(p+1)(p^n-1)/(p-1),
    D_n(f) = p^(-V_n) prod_(chi in C_n minus {(1,1)}) f(chi_1-1,chi_2-1).
At n=0 the empty product equals one. At an order-p^j pair choose a primitive root zeta and write its two entries zeta^a,zeta^b, at least one exponent not divisible by p. Put e_j=(p-1)p^(j-1), L_j=Q_p(zeta), pi=zeta-1. The value f/pi^2 is a unit in O_(L_j) because its residue is q(a,b). The orbit under the cyclotomic Galois group has size e_j. Its product divided by p^2 is the norm of f/pi^2, since Norm(pi)=p. It is in 1+p^j Z_p by local reciprocity, whose norm-group statement was documented in HEAT-023. Summing orbit counts at levels 1..n gives V_n, so D_n(f) in 1+pZ_p and
    D_n(f)/D_(n-1)(f) in 1+p^n Z_p.
Thus D_infty(f) exists and D_infty(f)/D_(k-1)(f) in 1+p^k Z_p. These conclusions concern integral Z_p coefficients, not arbitrary coefficients in an unramified extension.

Let g be another such series and suppose for a given orbit the ratio g/f is in 1+pi^s O_(L_j), where the integer s>p^(j-1)=e_j/(p-1). The cyclotomic different exponent is
    d_j = j e_j - p^(j-1).
Indeed the derivative of Phi_(p^j)(Z)=(Z^(p^j)-1)/(Z^(p^(j-1))-1) at zeta equals p^j*zeta^(-1)/(zeta^(p^(j-1))-1), whose normalized L_j-valuation is d_j. The ring of integers is Z_p[zeta], so the different is generated by this derivative.

The trace ideal is
    Tr_(L_j/Q_p)(pi^s O_(L_j)) = p^floor((s+d_j)/e_j) Z_p.
For completeness, containment of the left side in p^r Z_p is equivalent by the inverse different definition to pi^s O_(L_j) being contained in p^r D^(-1), i.e. s>=r e_j-d_j. The maximal such integer r is the stated floor. Since s/e_j>1/(p-1), the p-adic logarithm sends 1+pi^s O_(L_j) into pi^s O_(L_j). This follows term by term from v_p(u^k/k)>=v_p(u) for v_p(u)>1/(p-1). The norm of the ratio has reduction one; log Norm=Trace log, and log and exp preserve valuations on 1+pZ_p and pZ_p for odd p. Consequently
    Norm(g/f) in 1+p^floor((s+d_j)/e_j) Z_p.             (1)
The strict logarithm threshold is necessary for the stated argument; we do not apply it at s=e_j/(p-1). The norm is taken over each whole primitive orbit, not over independently chosen roots.

### 3. Finite jet theorem

For every k>=2 suppose
    g-f in p^k m^2 + m^(p^(k-1)+2).                     (2)
For a pair of exact order p^j, 1<=j<=k-1, both inputs have pi-valuation at least one (allowing zero), and f has valuation exactly two. Thus g/f-1 has valuation at least
    s_j = min(k e_j, p^(k-1)).
The required threshold for (1) to imply congruence modulo p^k is
    s_j >= (k-j)e_j + p^(j-1).
This holds for the first term of the minimum since j e_j>=p^(j-1), and for the second by Bernoulli's inequality:
    p^(k-1) = p^(j-1) p^(k-j)
            >= p^(j-1) (1+(k-j)(p-1)).
Since j<=k-1 this also ensures s_j>p^(j-1). Formula (1) proves that the ratio of normalized orbit products is 1 mod p^k at every relevant j. For j>=k both normalized orbit products are individually 1 mod p^j by the local norm-group argument. Multiplying the finitely many orbits through level k-1 and applying the tail bound in Section 2 yields
    D_infty(g) = D_infty(f) mod p^k.                     (3)
In particular the data needed consist of the coefficients of total degrees 2 through p^(k-1)+1, modulo p^k. For k=1 all products have residue one without further data. This is a sufficient uniform bound, not a proof of optimality or minimal precision. A more economical coefficientwise condition is that each coefficient c_ab of g-f satisfy
    e_j v_p(c_ab) + a+b-2 >= (k-j)e_j+p^(j-1)
for all j=1..k-1; zero coefficients impose no restriction. It implies the same orbit valuation bound. All these conditions assume exact absence of degree zero and one terms in both series.

For f=det(X I-Y B(Y)) and g defined using another matrix B'(Y), equality of the matrices modulo the ideal (p^k,Y^(p^(k-1))) implies (2). In detail the determinant equals X^2-X Y tr B+Y^2 det B, and trace and determinant respect that ideal congruence. Therefore the coefficients of B of degree less than p^(k-1), modulo p^k, suffice. The bound concerns a chosen integral presentation; the separate leading normalization unit in HEAT-024 is still necessary when translating D_infty(f) into the actual U_infty. No assertion is made that a fixed finite jet determines the entire p-adic number at all precisions.

### 4. A finite, exact computation without high-degree field arithmetic over Q

Given the indicated finite jet, replace f by its polynomial truncation; (3) justifies this replacement. To compute D_infty(f) mod p^k it suffices to compute D_(k-1) mod p^k. For j=1..k-1 enumerate the primitive exponent pairs modulo p^j up to multiplication by units (Z/p^j)^*. Each pair defines a cyclic subgroup, and the number of orbits is (p+1)p^(j-1). In the finite ring
    (Z/p^(k+2))[Z]/(Phi_(p^j)(Z))
compute the product of f(Z^(a u)-1,Z^(b u)-1) over u in (Z/p^j)^*. Exponents can be reduced modulo p^j. The product is the reduction of an ordinary integral norm, a scalar divisible by p^2. The quotient by p^2 is unambiguously defined mod p^k. Multiplying these scalar quotients gives the requested result. If the polynomial coefficients are only known mod p^k, choose any integer lifts of them and use those fixed lifts modulo p^(k+2); the result is independent of the lifts by (3). One must not merely perform division by p^2 inside a ring modulo p^k. The per-orbit normalization avoids a giant global denominator p^V. This is an exact algorithm with an exponential precision-dependent degree bound, not a claim that it is computationally optimal.

### 5. The quadratic form does not determine the answer

Consider the following determinant models, for p=5 and p=13, with d=2 a nonsquare modulo either prime:
    f_0 = X^2 - 2Y^2,
    f_1 = X^2 - 2Y^2 - Y^3.
Both have the same EXACT quadratic part. They are of the determinant form with B(Y)=[[0,2],[1,0]] and [[0,2+Y],[1,0]] respectively. They satisfy the local hypotheses. The norm calculation at k=2 only needs level one; the p+1 projective representatives (1,t), t=0,...,p-1, and (0,1) enumerate the orbits. Exact arithmetic in (Z/p^4)[Z]/(1+Z+...+Z^(p-1)) gives:
    p=5:  D_infty(f_0)=6 mod 25,   D_infty(f_1)=11 mod 25;
    p=13: D_infty(f_0)=118 mod 169, D_infty(f_1)=105 mod 169.
The numbers are different for both primes. Adding -Y^(p+2) to f_0 instead leaves these residues unchanged, in agreement with the sufficient precision theorem. The models are NOT the actual characteristic series of E34 and E210 and do not claim that those series have the computed residues. This establishes that even knowledge of the complete quadratic initial form (not merely its residue) cannot determine D_infty for the whole class of determinant models. It does not establish that no larger fixed finite jet could determine the exact limit under additional arithmetic constraints.

### 6. Reproducibility and next research target

The companion exact JavaScript check ran PASS, 242 checks. It computes the orbit products modulo p^4 for the two model examples and a high-degree perturbation, verifies the trace ideal on selected powers of pi at j=1,2 using the integer Ramanujan trace sums Tr(zeta^a), and checks the precision inequality for k=2..10. These are exact finite algebra checks, not a proof by enumeration and not computation of the true Katz measure or Selmer matrix. No full repository suite, actual higher-field leading terms, or formal proof-assistant verification was run.

- HEAT-025 registered in ORIGINAL-PROOFS.md as candidate application, priority pending. The local theory itself is established.
- Next: obtain actual higher coefficients of the characteristic series or actual normalized finite-order critical values, and independently fix the leading normalization unit. Without these data the model counterexamples show why the existing height calculations alone cannot determine the limit. No general BSD proof or complex rank-sensitive comparison.


---

## HEAT-026. Actual cyclotomic products and the nontrivial relative unit

**Status:** Candidate application — priority pending. Standard modular-symbol and formal-group theorems are established. The exact results concern the cyclic line and are not an evaluation of the full two-variable limit.

**Origin:** [theory-heat-actual-cyclotomic-units.md](theory-heat-actual-cyclotomic-units.md), from cd35535175021875baa1f778d8ac8a9d8298e644.

Continuation of HEAT-025 at cd35535175021875baa1f778d8ac8a9d8298e644. This stage returns to actual CM elliptic curves rather than synthetic matrices. We compute exact twisted central-value products at the first two layers of the ordinary cyclotomic line for E34 and E210, determine the factor at the ramified prime 2 in the number-field period convention, and exhibit actual finite layers where the remaining relative p-unit is not one. This is not a general rank-two converse, absolute BSD proof, or evaluation of the full two-variable limit.

### 1. Scope and source audit

Let E_D:y^2=x^3-D^2*x, K=Q(i), (D,p)=(34,5),(210,13). Inherit the previous independently certified algebraic and complex ranks two over Q, trivial base p-primary Sha, factor-16 canonical plus-modular-symbol normalization, integral ordinary unit quadratic series, and rank, point-rigidity and exact primary Sha results of HEAT-018--020 for the two-variable pro-p tower K_infty/K. The present stage does not repeat the proof of the Manin-vector rank certificate or independently validate every external Iwasawa theorem used there. In particular exact primary Sha vanishing on cyclic subextensions of K is an inherited HEAT-020 conclusion. Only the actual central products on the cyclotomic line are evaluated now.

Known inputs: Birch--Stevens' modular-symbol formula (publisher HTML of Petridis and Risager, Arithmetic statistics of modular symbols, https://link.springer.com/article/10.1007/s00222-017-0784-7, and indexed Theorem 2.4 of the Harvard Math 258 notes Modular symbols (continued), https://bpb-us-e1.wpmucdn.com/sites/harvard.edu/dist/a/189/files/2023/01/MODULAR-SYMBOLS-CONTINUED.pdf#page=5). Direct opening of that PDF failed this turn; we use the retrieved statement, not an asserted fresh visual PDF audit. Checked 2026-12-09. For formal groups, Silverman, Arithmetic of Elliptic Curves, Ch. IV Section 7 and V Theorem 3.1, and indexed discussion in Alvaro Lozano-Robledo, Uniform boundedness and potential supersingular reduction, https://alozano.clas.uconn.edu/wp-content/uploads/sites/490/2014/01/lozano-robledo_uniform_supersingular_v1.pdf#page=5, state the standard height-two property and the leading degree p^2 in the reduced multiplication series. The characteristic-two criterion j=0 is the supersingular case (indexed section 3.2 at https://users.cs.utah.edu/~snagy/courses/cs4440/texts/smart.pdf#page=42). Only indexed excerpts were retrieved for these PDFs; the local minimality argument below is supplied explicitly. Artin factorization, conductor-discriminant and invariance of minimal differentials under unramified extension are standard. No exhaustive novelty or independent specialist audit was conducted. These classical tools are not claimed as new.

Existing project inputs: theory-rank-two-canonical-quotient.md gives B_D=16 times the full-real-Neron-period normalized symbol, and the saturated rank-two lattice and canonical ordinary coefficient data. theory-rank-two-cyclotomic-coleman-limit.md previously calculated E34's exact first three adjacent relative cyclotomic ratios, including r_1=121 and r_2=22465352338736884201. We reproduce the first two; their rediscovery is not a new result. The actual E210 products, the explicit minimal differential over K and the comparison below are the new contributions of this stage relative to the project notes inspected. Scientific priority is pending, not asserted. The earlier finite-jet result HEAT-025 remains valid; no coefficients of a synthetic model are assigned to either actual curve.

### 2. Exact cyclotomic critical-value calculation

Let Q_n/Q denote the degree d=p^n finite cyclotomic layer. Denote by q_F the BSD-normalized complex quotient for a totally real field in the same relative-height convention as HEAT-021:
    q_F=L^*(E/F,1)*sqrt(|Delta_F|)/(Omega_(E/F)*Reg_rel(E/F)).
Write r_n=q_(Q_n)/q_(Q_(n-1)) and R_n=q_(Q_n)/q_Q. These ratios are well-defined since the previous base and tower rank certificates give order two over all Q_n and the actual point group is unchanged. No assertion about rationality of the absolute q_Q is used.

For exact-order-p^n Dirichlet characters on the principal units (trivial on the finite Teichmuller group), the primitive conductor is m_n=p^(n+1). The integer symbol sum B_D(a/m_n) in the inherited normalization is formed from the level-32 plus Manin vector via the primitive quadratic twist of discriminant 4D. Write
    H_n(Z)=sum_(j=0)^(p^n-1) b_j Z^j,
    b_j=sum_(a mod m_n, p not divide a, a in class j) B_D(a/m_n).
The class j is the discrete logarithm of the principal-unit part of a relative to 1+p, modulo p^n. It is computed by raising a to p-1 and multiplying the resulting discrete log by the inverse of p-1 modulo p^n. The values H_n(zeta) at primitive p^n-th roots give exactly the character-weighted symbol sums, not the ordinary regularized distribution. For these primitive characters Birch--Stevens gives
    H_n(zeta)/16=tau(chi)*L(E,chi^(-1),1)/Omega_R.
The possible inverse labeling does not affect a full primitive product. Here Omega_R is the full real Neron period from the previous normalization proof, not an independently chosen period at each twist.

The conductor-discriminant ratio at the adjacent layer is m_n^phi(p^n). The product of the Gauss sums is m_n^(phi(p^n)/2), by inverse-character pairing; the characters are even and none is self-inverse. The unchanged free lattice makes the adjacent relative regulator ratio p^2. The real period ratio is Omega_R^phi(p^n), because good reduction at p and unramified extension elsewhere preserve the base minimal differential. Artin factorization therefore gives the exact equality, also established in the earlier E34 note,
    r_n = Norm_(Q(zeta)/Q)(H_n(zeta))/(16^phi(p^n)*p^2).    (1)
In particular this is a rational number, computed by the determinant of multiplication by H_n in the integral cyclotomic quotient. The inherited ordinary unit-quadratic certificate gives r_n in 1+p^n Z_p and the tail precision
    R_infty/R_n in 1+p^(n+1) Z_p.
Here R_infty denotes the limit along Q's ONE-variable cyclotomic line, not the cofinal two-variable limit U_infty of HEAT-024. The first-layer values in Section 3 already suffice for the nonidentity result without using the tail precision.

### 3. Executed exact arithmetic

The companion script reuses the certified 48-coordinate Manin vector, computes the exact twisted integer symbols using continued fractions and Jacobi symbols, and checks central vanishing and the character-bin sum. It constructs the full integer multiplication matrices modulo the monic cyclotomic polynomial and uses fraction-free Bareiss elimination, checking each exact division. The two first-layer raw bin vectors, in order of exponents of 1+p, are
    E34:  [-48,-48,64,-32,64];
    E210: [-416,64,-416,320,576,-224,144,-432,-432,144,-224,576,320].
The exact results are:
    E34, p=5:
       r_1=121=11^2,
       r_2=22465352338736884201,
       R_2=71 mod125.
    E210, p=13:
       r_1=6876568063755625=5^4*389^2*8527^2,
       r_2=1015 mod2197,
       R_2=365 mod2197.
The exact positive integer r_2 for E210 is emitted in full by the script; no rounding or approximate L-value is used to get its residue. The script certifies denominator one for all four adjacent ratios and the congruence modulo p^n, and factors both first-layer integers by exact trial division. The respective first-layer r_1 residues modulo p^3 are 121 and 1548. Matrix dimensions are 4,20,12,156. Both completed replays PASS. The E34 values agree with the older independent replay; the E210 values are actual new data here. This computation gives critical-value products on the cyclotomic line, not the full two-variable measure or its matrix B(Y).

### 4. Determine the previously unspecified finite period correction

We use the exact period convention of HEAT-021: each complex place contributes integral |omega wedge conjugate(omega)|, with the finite correction if the fixed differential is not locally minimal. We now show that the short equation over Q is globally minimal and that a globally minimal model over K is
    E'_D: y'^2=x'^3+(D/2)^2*x',
obtained by x=(1+i)^2*x', y=(1+i)^3*y'. Its differential is omega'=(1+i)*omega under this isomorphism. The equation is integral because D is even squarefree. The discriminants of the two equations are 64 D^6 and -64(D/2)^6, respectively; the latter equals the former divided by (1+i)^12=-64. At any odd bad place the valuation is 6, since the base extension K/Q is unramified there, so the equation is minimal; at every other odd place it has good reduction. At the prime over 2 the normalized Gaussian valuation of the original discriminant is 24, and that of the new equation is 12.

It remains to exclude reduction of the valuation 12 to zero (good reduction). The following elementary local argument proves this over both Q_2 and Q_2(i). Suppose E with j=1728 and full rational 2-torsion had good reduction over one of these fields. Since j reduces to zero in characteristic two, the reduction would be supersingular. In particular its geometric 2-torsion has no nonidentity point, and the formal group has height two. All three nonzero rational 2-torsion points would then belong to the formal group over the maximal ideal. In a formal parameter T, [2](T)/T has constant 2 and its reduction begins in degree 3 with unit coefficient, by the height-two property. Weierstrass preparation makes this series a unit times a distinguished degree-three polynomial whose constant term has valuation v(2). The three distinct nonzero torsion parameters would be all its roots and each would have integral valuation at least one, so their product would have valuation at least three. But v(2) is one over Q_2 and two over Q_2(i). This is a contradiction. Thus neither field permits good reduction. Since integral discriminant valuations of isomorphic equations differ by multiples of 12, the displayed equation over K with valuation 12 is minimal at 2, and the original rational equation, of rational 2-valuation 12, is minimal over Q.

The full real period for the rational equation is 2*Omega_infty, where Omega_infty is the positive real generator of its square lattice Omega_infty*Z[i] (as in HEAT-021/022). Indeed the real locus of this curve has two components, each with period Omega_infty for the absolute invariant differential. Equivalently in the rectangular uniformization the two real components are the two horizontal circles of real length Omega_infty. The complex period for the original differential at K's one complex place is 2*Omega_infty^2. Replacing the differential by the globally minimal omega' multiplies its complex period by |1+i|^2=2. Consequently
    Omega_K=4*Omega_infty^2=Omega_R^2.
In the notation of HEAT-022 the constant c_K is therefore exactly 4, not merely a rational p-unit, and the geometric constant v=2/c_K of HEAT-024 equals 1/2. In particular the geometric limit factor 1/<v> there is <2>, the principal-unit part of 2. This calculation uses the full-real and complex-period conventions stated above; changing conventions independently would change the powers of two. At all finite layers inside K_infty the minimal model over K remains minimal by good reduction at the ramified p-places and unramifiedness at every other finite place. No Tate-algorithm implementation is claimed: the local argument gives the required minimality directly.

### 5. Transfer the actual critical-value data to the CM tower

Let L_n=K Q_n, a cyclic degree d=p^n extension of K within the two-variable tower. This notation in this note refers to the CYCLIC line, not the full square layer of HEAT-020. Since the (-1)-quadratic twist of E_D is Q-isomorphic to E_D, Artin formalism gives L(E/L_n,s)=L(E/Q_n,s)^2 and the same identity at the base K/Q. The rank/leading coefficient conventions are consistent: analytic rank four over K and over L_n, and rank two over Q and Q_n. The first nonzero Taylor coefficient of the square is the square of the first nonzero Taylor coefficient, with no derivative-factorial discrepancy.

The discriminants of K and Q_n are coprime, since they are supported at 2 and p respectively. Thus the conductor-discriminant formula, or the coprime discriminant compositum identity, gives
    |Delta_(L_n)|=4^d * |Delta_(Q_n)|^2.
The relative regulator ratios are d^4 over K and d^2 over Q by equality of the actual point groups. The CM period ratio is Omega_K^(d-1)=Omega_R^(2(d-1)), by the preceding minimality argument. Taking the ratio of the two BSD-normalized expressions proves the exact identity
    Q_(L_n)/Q_K = 2^(d-1) * R_n^2.                         (2)
By HEAT-020 the primary Sha group at p is trivial in this cyclic extension (b=0), so this is precisely U(L_n), not merely its quotient by a nonzero p-power. The same conclusion follows at the level of valuations from (1)--(2). In the one-branch notation of HEAT-022, Deuring factorization identifies the individual Hecke central values on the norm-pullback characters with the rational twists; thus their normalized product satisfies
    R(C_cyc,n)=2^(d-1)*R_n.
In this last equation R(C_cyc,n) denotes the normalized one-branch critical-value product of HEAT-023, while R_n denotes the real-line relative quotient from Section 2; they are not the same object. Indeed the inverse Gauss products remove half the local conductor sum, the primitive valuation normalization is p^(2n), and Omega_R/Omega_infty=2. Equation (2) is independently proved above and does not rely on that one-branch calculation.

In particular the first cyclic layer has EXACT relative units:
    E34: U(L_1)=2^4*121^2=234256, which is 6 mod25;
    E210: U(L_1)=2^12*6876568063755625^2
                 =193688323422059665222777729600000000,
                 which is 92 mod169.
The latter integer contains the odd factors 5^8*389^4*8527^4. These actual units are not one and do not even equal one modulo p^2; they are nevertheless positive rational norms and equal one modulo p, as predicted by HEAT-022. The result is not just a synthetic countermodel to a proposed implication. At the second cyclic layer the actual relative units are 106 mod125 for E34 and 1444 mod2197 for E210. Along the cyclotomic line the limit of U(L_n) exists, by HEAT-023 or the earlier ordinary norm theorem, with these same residues modulo p^3. The cyclic line is not cofinal in K_infty, so these residues are NOT certified residues of the full two-variable U_infty of HEAT-024.

This forces a change of research target: it is false that U(L)=1 for every finite subextension of the tower, where U was normalized only by the chosen p-primary Sha order. One must not attempt to prove arbitrarily high congruences to one for such a fixed L. The actual positive odd factors in (2) are compatible with other-primary Sha and Tamagawa contributions in the full relative BSD formula, but do not by themselves determine those arithmetic contributions. In particular we do NOT infer from the analytic factor 11^4 in the first E34 CM layer that its 11-primary Sha has that exact order, without an independent arithmetic proof and a Tamagawa comparison. The normalized quantity in the full BSD conjecture divides by the full finite Sha order and local factors, not just one primary order. The proof of (2) therefore supplies no counterexample to BSD, and leaves the full relative formula unresolved.

### 6. Handoff and limits

- Executed exact symbol norms at two actual curves and two cyclotomic levels, including the new E210 products. The previous Manin vector and factor-16 normalization are inherited. No full independent Manin rank re-derivation was run. The script includes the local discriminant checks and verifies the exact first CM-layer values and second-layer residues. It computes the full enormous E210 second adjacent integer without estimating it numerically. PASS. Initial final-replay assertion used an incorrect value for (1+i)^12; corrected to -64 before the successful run. The critical-value norms had already been computed successfully without that added check.
- Established the explicit Gaussian minimal differential by the height-two 2-torsion argument and fixed the factor c_K=4 in the stated convention. Established the exact CM cyclotomic-line relative quotient (2), and genuine nonidentity of both first-layer U values.
- No computation of all other p-power character directions, no actual two-variable higher Katz coefficients, no evaluation of D_infty(f) or U_infty for the full square tower, no higher-field Sha computation at primes other than the chosen p, no full Node suite or independent proof-assistant verification. We do not represent the partial calculation as fulfillment of the full two-variable evaluation goal.
- HEAT-026 registered in ORIGINAL-PROOFS.md as candidate application, priority pending. The published modular-symbol and formal-group facts are excluded from novelty, and the previous E34 calculation is explicitly acknowledged.
- Next useful arithmetic target: independently certify the other-primary contributions in the first cyclic layers, or compute actual normalized Hecke values in noncyclotomic directions by algebraic Eisenstein reciprocity. The general rank-sensitive complex comparison and the absolute base BSD leading term remain unresolved; further formal norm identities alone do not prove them.


---

## HEAT-027. Relative BSD via primitive CM rank-zero factors

**Status:** Candidate application — priority pending. Uses the existing Burungale--Flach theorem and the inherited HEAT-018--026 results; not an absolute or general BSD proof.

**Origin:** [theory-heat-relative-bsd-cm-factors.md](theory-heat-relative-bsd-cm-factors.md), from 507c60e3cc26f9cff3d160aba47ac565995cd121.

Continuation of HEAT-026 at 507c60e3cc26f9cff3d160aba47ac565995cd121. This stage establishes the full relative leading-term identity for the two previously certified towers from the rank-zero CM BSD theorem of Burungale and Flach. This is a deduction from an existing theorem and inherited arithmetic certificates, not a proof of that theorem, a new general rank-two converse, or an absolute BSD formula. In particular no finiteness of the entire base Sha group is assumed.

### 1. Scope and source verification

Keep E_D:y^2=x^3-D^2*x, K=Q(i), (D,p)=(34,5),(210,13). Inherit the results of HEAT-018--026: rank and analytic order four over K and every finite L inside its two-variable pro-p tower K_infty; E(L)=E(K) as actual groups; base p-primary Sha zero, finite p-primary Sha at all finite layers, the exact primary order formula of HEAT-020 and the relative p-valuation identity of HEAT-021. Also inherit the relative cyclotomic products and period conventions in HEAT-026. These inputs are essential. This note does not independently re-establish the earlier height, main-conjecture, branch identification or control arguments.

Actual literature checked on 2026-12-09:
- Ashay A. Burungale and Matthias Flach, The conjecture of Birch and Swinnerton-Dyer for certain elliptic curves with complex multiplication, Cambridge Journal of Mathematics 12 (2024), DOI 10.4310/CJM.2024.V12.N2.A2. Actual revised arXiv HTML https://arxiv.org/html/2206.09874v3, Theorem 1.2 and Corollaries 6--7 read. The theorem applies to a CM abelian variety over an imaginary quadratic field K with End_K(A) the maximal order O_M of a CM field M of degree 2 dim A, and the specified nonzero CM L-value. Corollary 6 states finiteness and the full rank-zero BSD formula over K. This theorem has no ordinary-prime or prime-to-discriminant restriction on the primary part being considered. In particular it covers inert 11, which is not an ordinary prime of our original E34. We use Theorem 1.2 for new rank-zero abelian factors, NOT Theorem 1.1 on the rank-four original elliptic curve over L. The publication record is also indexed at https://portal.mardi4nfdi.de/wiki/Item:Q6639654 (MaRDI search record identifying the DOI and date); the arXiv HTML is the theorem source.
- Matthias Flach and Daniel Siebel, Special values of the zeta function of an arithmetic surface, J. Inst. Math. Jussieu 21 (2022), 2043--2091, DOI 10.1017/S1474748021000104. Actual published PDF page indices 41--42 (pp.2084--2085) visually checked, Lemma 18. In the totally imaginary case its determinant-period convention equals the product of the complex volume integrals with the discriminant and integral differential-lattice corrections. This is the period convention cited by Burungale--Flach Corollary 6. The preprint arXiv:1909.07465, p.33, was also inspected; the published lemma contains the more explicit formula.
- Weil restriction of Neron models follows directly from the Neron mapping property and smoothness of Weil restriction along finite flat maps; see Bosch--Lutkebohmert--Raynaud, Neron Models, Ch. 7 and 10; the indexed statement of Proposition 2.2.11 in https://ngtriant.github.io/papers/Triantafillou-Thesis_Final.pdf#page=41 and the component-group discussion in https://webusers.imj-prg.fr/~anis.zidani/Brahm_Thesis.pdf#page=37 were retrieved. These are indexed excerpts, not a claimed fresh PDF audit of those books/theses. For Cassels--Tate, use the usual functoriality, alternation for elliptic curves and radical equal to the maximal divisible subgroup (e.g. the statement of Section 6 in Trihan--Wuthrich, Parity conjectures for elliptic curves over global fields of positive characteristic, indexed excerpt discussing Milne and the corrected proofs, and the Fisher reference in the earlier notes). We do not assume the whole base Sha is finite to use the radical statement.
- Standard Shapiro lemma, isogenies, cyclic characters, local Neron component theory and rank-zero BSD are established mathematics. The specialized deduction below and the application to these actual towers are recorded for reproducibility. No comprehensive literature or independent proof audit; priority pending. We make no claim that the relative argument is unprecedented.

### 2. Separate every nontrivial character block as an actual CM abelian variety

Let L/K be any finite subextension of K_infty, G=Gal(L/K) abelian of order d=p^h. Put B=Res_(L/K) E. Let C be its finite character group. For every nontrivial cyclic subgroup D of C of order m=p^j, let H_D be the common kernel of the characters in D, and F_D=L^(H_D). The extension F_D/K is cyclic of degree m. Let F_(D^p) be its unique subfield of degree m/p over K (K itself for j=1). Define the connected primitive factor
    A_D = ker(Res_(F_D/K) E -> Res_(F_(D^p)/K) E),
where the map is relative trace. Over an algebraic closure this is a product of the kernels of p-term addition maps on E; each such kernel is connected and isomorphic to E^(p-1). Thus dim A_D=phi(m), and its multiplicity representation is exactly the primitive part of the cyclic permutation representation. The map into B by repetition of coordinates on the appropriate fibers is a closed embedding after base change to the algebraic closure, hence an embedding over K.

We check the maximal-order hypothesis, rather than only asserting that A_D is geometrically a power of a CM curve. The geometric rational endomorphism algebra is Mat_(phi(m))(K). All endomorphisms of E are defined over K. Thus the rational endomorphisms of A_D defined over K are exactly the commutant of the primitive cyclic action. That primitive representation over K is K[Z]/(Phi_m(Z)), a field because K and Q(zeta_m) are disjoint (their discriminants have disjoint support). Its centralizer in the full matrix algebra is itself. Consequently
    End_K^0(A_D)=K(zeta_m)=:M_D.
The action of Z[i] and of the cyclic generator on A_D supplies the integral ring Z[i,zeta_m]. The generator satisfies Phi_m=0 on the kernel of the trace to the preceding cyclic layer; this is also immediate from its rational minimal polynomial, since the endomorphism group is torsion-free. The two constituent number fields have coprime discriminants, so their product order Z[i,zeta_m] is the full ring of integers of M_D. For example, locally at every rational prime at least one of the two integer algebras is unramified/etale and their tensor is integrally closed; hence the global order is maximal. M_D is a CM field and [M_D:Q]=2 phi(m). Since every endomorphism is integral over Z, the integral ring containing this maximal order is exactly O_(M_D). This is precisely the End_K hypothesis of Burungale--Flach Theorem 1.2.

For clarity, the rational central idempotents of K[G] or Q[G] in this decomposition can be written
    e_0 = d^(-1) sum_(g in G) g,
    e_D = |H_D|^(-1) sum_(g in H_D) g
           - |H_(D^p)|^(-1) sum_(g in H_(D^p)) g.
On the character group these are the indicators of the trivial character and the set of generators of D, respectively. Their sum is 1, they are pairwise orthogonal, and multiplying by d gives integral elements. Each e_D is self-adjoint under g->g^(-1), because each subgroup is inversion invariant. The corresponding abelian subvarieties of B are the embedded E (trivial diagonal) and the A_D above. The sum map
    Phi:E x product_D A_D -> B
is an isogeny. It admits a reverse morphism obtained from d times the integral-denominator projections onto each embedded subvariety. The two compositions equal [d], as follows from the idempotent identities; thus the isogeny has p-power degree. The product polarization on B obtained from the principal polarization of E is defined over K and principal. The restricted polarizations of the A_D have p-power degree: away from p, the isogeny identifies the Tate lattice with the direct sum of the self-adjoint orthogonal blocks, each therefore perfect for the polarization. Equivalently pull back the product polarization by Phi, which is block diagonal, and its total degree is a p-power.

Artin factorization gives
    L(A_D/K,s)= product_(chi generator of D) L(E/K,chi,s)
with both CM branches included for each character. All these central factors are nonzero by the inherited HEAT-018 rank/nonvanishing certificate. In particular the CM Serre--Tate L-value required by Theorem 1.2 is nonzero (the full L-function is its product over embeddings). By Burungale--Flach Corollary 6, for every D:
    A_D(K), A_D^t(K), Sha(A_D/K) are finite,
    L(A_D/K,1)/P_K(A_D)
       = #Sha(A_D/K) * c(A_D/K)
                    / (#A_D(K) * #A_D^t(K)).              (1)
Here P_K is the discriminant-normalized determinant-period, and c is the finite Tamagawa product; there are no real places of K. We use this published rank-zero theorem, not an assumed rank-two BSD statement. Moreover A_D(K)=0: by point rigidity every point of E(F_D) is from E(K), and trace to the preceding field on a base point is multiplication by p. There is no p-torsion over K. The prime-to-p torsion of A_D^t(K) is zero by the polarization of p-power degree. The weaker conclusion that both torsion orders are p-units at each ell != p is all that will be needed.

### 3. Integral relative identity away from p, with no finiteness assumption at the base

Use Sha(X/F) for the full, possibly infinite torsion Tate--Shafarevich group. For a prime ell != p, the above isogeny, which has a quasi-inverse up to [d], induces an isomorphism on ell-primary Sha. Shapiro identifies Sha(B/K) with Sha(E/L) by the same restriction-of-scalars identification globally and locally. Under that identification the trivial E-factor of Phi induces restriction. Therefore
    Sha(E/L)[ell^infinity]
        = res Sha(E/K)[ell^infinity] direct sum N_L[ell^infinity],
    N_L[ell^infinity] ~= direct sum_D Sha(A_D/K)[ell^infinity],
where N_L denotes the quotient by restriction. These statements can be made without supposing the base primary group finite: multiplication by d is an automorphism of any ell-primary torsion group, so restriction is split injective by corestriction. The complementary factor is ker cor and is finite by (1).

We record the period comparison explicitly to avoid applying isogeny invariance of the full BSD formula to positive-rank groups of unknown finiteness. For any abelian variety V over a totally imaginary field F, let P_F(V) denote the positive determinant of the real integration isomorphism from the direct sum of the integral homology lattices at one embedding from each complex pair to Lie of the Neron model, viewed as a Z-lattice in its real scalar extension. In the usual complex-period convention it equals
    P_F(V)=Omega_(V/F)/|Delta_F|^(dim(V)/2).
For the elliptic curves this is exactly the convention of HEAT-021: each complex integral is 2 times the ordinary complex area; the covolume of O_F in its complex embeddings is 2^(-r_2)*sqrt(|Delta_F|), and the determinant comparison includes any index of the invariant differential lattice. This agrees with the published Lemma 18 of Flach--Siebel. In our case HEAT-026 supplies a global minimal differential over K and all L; the abelian varieties over K also have free Lie/differential lattices because O_K is a PID.

The Neron model of B is the restriction of the Neron model of E/L along O_L/O_K: smoothness, separatedness and the mapping property follow by adjunction and finite flatness. Its Lie lattice, as a Z-module, is exactly the Lie lattice over O_L. The Betti lattice over K's complex embedding is the direct sum of those at the embeddings of L extending it, and integration is the same map. Therefore P_K(B)=P_L(E) exactly. Alternatively, in complex coordinates the invariant differential lattice of B is the trace-DUAL of the O_L Lie lattice, not the naive O_L lattice of scalars; its embedding determinant supplies the inverse relative discriminant factor. For the isogeny Phi the maps on Betti and Neron Lie lattices have finite cokernels killed by a power of p, since its reverse morphism composes to [d]. Consequently
    P_K(B)/(P_K(E) * product_D P_K(A_D))
is a positive rational power of p. This uses only lattice determinants, not any BSD conjecture.

Similarly c(B/K)=c(E/L). Away from p the local extensions are unramified and the restriction of the special fiber is over the residue extension, giving the product of rational component-group orders. At p, E has good reduction over L, and the Weil restriction of the smooth connected special fiber along the possibly ramified finite algebra is connected: reduction to its residue algebra has connected smooth kernels filtered by additive tangent groups, and the reduced restriction is connected. Thus the Tamagawa number is one at those places on both sides. The isogeny Phi and its reverse induce inverse isomorphisms after removing p-primary torsion on the finite geometric component groups and their residue-rational points, because their composition is multiplication by d. Therefore, for every ell != p,
    v_ell(c(E/L)/c(E/K)) = sum_D v_ell c(A_D/K).           (2)

Use the rank/order stability and E(L)=E(K) to compare the complex leading coefficients and regulators. With the relative heights of HEAT-021, the regulator over L equals d^4 times that over K. Artin factorization gives L^*(E/L,1)/L^*(E/K,1)=product_D L(A_D/K,1); all additional factors have rank zero. Hence the relative BSD-normalized quotient satisfies
    Q_L/Q_K
       = d^(-4) * product_D L(A_D/K,1) * P_K(E)/P_K(B).
By (1) and the determinant-period comparison, this is a positive rational number. This gives another rationality proof independent of the Eisenstein argument of HEAT-022. Its ell-valuation for ell != p is, by (1), (2) and prime-to-p torsion vanishing,
    v_ell(Q_L/Q_K)
       = log_ell #N_L[ell^infinity]
                + v_ell(c(E/L)/c(E/K)).                   (3)
Only finitely many of the prime-to-p complementary factors can be nontrivial, since the product of the actual finite Sha groups in (1) is finite. We have NOT taken a quotient of two unknown infinite cardinalities.

### 4. Include the already-established p-primary contribution

For ell=p, use HEAT-019's injective restriction and HEAT-020's finiteness at all finite layers with trivial base primary group. The inherited HEAT-021 proves
    v_p(Q_L/Q_K) = log_p #Sha(E/L)[p^infinity]
                = log_p #N_L[p^infinity].
All Tamagawa factors at finite places in these fixtures are p-units: the reduction is good or potentially good (integral j), with geometric component group order at most four, and p>=5. This is the only use of the earlier exact p-part calculation in the full relative comparison. Together with (3), it proves that restriction on full Sha is injective, N_L is finite, and the following equality of positive rational numbers holds by equality of all prime valuations:
    Q_L/Q_K = #N_L * c(E/L)/c(E/K).                       (4)
This is the full RELATIVE BSD identity for these finite subextensions, conditional on the inherited arithmetic certificates and known rank-zero theorem. It does not assert absolute BSD over K or finiteness of Sha(E/K). In particular even (4) at all finite layers leaves the absolute rank-four leading coefficient at K untouched. A hypothetical error in an inherited p-adic premise would need a separate audit; (3) and the finite prime-to-p result do not need that p-part valuation proof.

### 5. Actual first cyclotomic layers and the new 11-primary group

For this section write Q_1 for the degree-p cyclic real cyclotomic subfield of Q(zeta_(p^2)), and L=K Q_1. This is a cyclic, NOT full square, layer. Every bad finite prime of E over K is unramified in L. We check that it is inert in L/K. The Frobenius order is the order of the principal-unit part of its norm modulo p^2; it is p exactly when norm^(p-1) != 1 modulo p^2. The actual residue checks are
    E34, p=5: Nw=2,17, residues 16,21 mod25;
    E210, p=13: Nw=2,9,5,49, residues 40,40,14,66 mod169.
Here 2 is ramified in K, primes 3 and 7 are inert in K, and primes 5 and 17 split in K; the norms include all bad places (including repeated split places with the same norm). All residues differ from one. The local component groups have geometric order at most four. The residue Frobenius automorphism on such a group has order with prime divisors only 2,3. Raising it to the p-th power leaves its fixed subgroup unchanged. Thus an unramified degree-p extension at a bad place preserves its rational Tamagawa number, and inertness means there is no duplication of places. Good places contribute one. Consequently c(E/L)=c(E/K) for both actual first cyclic layers.

HEAT-026 obtained exact relative ratios on these layers, from the independently replayable exact modular-symbol norms and the Gaussian minimal period correction:
    E34: Q_L/Q_K=2^4 * 121^2=2^4*11^4=234256;
    E210: Q_L/Q_K=2^12*(6876568063755625)^2
                  =2^12*5^8*389^4*8527^4
                  =193688323422059665222777729600000000.
Hence (4) gives exactly these orders of N_L, with all other-primary contributions determined in size, not merely by an analytic Sha prediction. The underlying rank-zero theorem supplies the arithmetic equality; no direct higher-number-field descent was performed. In particular the 11-primary NEW subgroup for E34 over L has order 11^4. We emphasize that this does not assert that the entire 11-primary group of Sha(E/L) has that order; the base contribution is separate.

We can also identify the finite-group structure in these first layers. On every ell-primary relative kernel with ell != p the cyclic Galois group C_p has no nonzero fixed point: on invariants the norm acts as [p], which is invertible, while it vanishes on the kernel of corestriction. For ell=2, the space N_L[2] is a module over F_2[C_p] with no trivial summand. The multiplicative orders of 2 modulo 5 and 13 are 4 and 12, respectively, and the total order exponents of the relative 2-groups are exactly 4 and 12. A nonzero such module has dimension at least that order, so the whole group is elementary abelian.

For odd ell != p, use the commuting Galois involution of L/Q_1. Its plus/minus idempotents act on the ell-primary groups integrally, since 2 is invertible. Restriction identifies the plus eigenspace with the corresponding group over Q_1; the same holds at the base, and restriction/corestriction commute with this comparison. The endomorphism [i] anticommutes with the involution and is invertible; it gives an isomorphism from plus to minus. Hence the relative kernel over L is two copies of the relative kernel over Q_1/Q at odd ell. For E34 and ell=11, the latter group has order 11^2 and the restriction of the Cassels--Tate pairing is nondegenerate alternating: it is orthogonal to the invariant base summand by restriction/corestriction adjointness, and its intersection with the maximal divisible subgroup is zero because it is a finite direct summand. Its radical is therefore zero. A cyclic group of order 11^2 admits no nondegenerate alternating form. Thus the new 11-primary group over Q_1 is (Z/11)^2, and the new group over L is (Z/11)^4.

For E210 the odd new groups over Q_1/Q at 5,389,8527 have orders 5^4,389^2,8527^2. They have no trivial C_13 summand in their ell-torsion. The multiplicative orders of these primes modulo 13 are 4,2,2, respectively; every nontrivial simple F_ell[C_13]-module has that dimension. The exponents of the orders are exactly these minimal dimensions, so each group is elementary abelian, by the same argument as for ell=2 over K. Together, the two full new relative groups over K are
    E34: (Z/2)^4 direct sum (Z/11)^4;
    E210: (Z/2)^12 direct sum (Z/5)^8
          direct sum (Z/389)^4 direct sum (Z/8527)^4.
This is a finite-group conclusion from the known rank-zero formula, the inherited relative calculations and elementary module theory, not a point or torsor enumeration.

### 6. Checks, limits and handoff

The companion exact JavaScript check tests the integral multiples of the character projectors for cyclic and square finite groups at p=5 and 13, including the partition of unity and convolution orthogonality. It also checks the actual bad-prime Frobenius residues, prime factorizations, relative integer orders and the residual representation degrees in Section 5. All checks execute in exact safe-size integer or BigInt arithmetic. The tests do not themselves prove the published CM BSD theorem, the Neron-period comparison or the inherited arithmetic inputs.

- Registered HEAT-027 in ORIGINAL-PROOFS.md as candidate application, priority pending. No claim of novelty for the existing rank-zero theorem or ordinary isogeny theory.
- Actual order and group structure above concern the new quotient, not the entire Sha of the positive-rank base curve or its extensions. No independent direct 11-descent, no general-rank BSD proof, no full repository suite, no independent formal proof checking.
- The genuinely useful next target is now the absolute coefficient over K (or Q), not another formal relative-tower normalization. The relative formula alone cannot resolve the base rank-sensitive complex comparison or base full Sha finiteness. One can separately audit the other primary base groups or search for a rank-sensitive motivic reciprocity theorem.


---

## HEAT-028. Absolute Gaussian (1+i)-descent at the base

**Status:** Candidate application — priority pending. Classical isogeny descent and Gaussian Selmer methods are established. Absolute 2-primary vanishing only, not the full BSD formula.

**Origin:** [theory-heat-gaussian-primary-descent.md](theory-heat-gaussian-primary-descent.md), from 611d7274b7ff79c84754f61807f4ab60ebadfaa5.

Continuation of HEAT-027 at 611d7274b7ff79c84754f61807f4ab60ebadfaa5. This stage establishes triviality of the entire 2-primary Tate–Shafarevich group over K=Q(i) for the actual E34 and E210, using the known base rank and an explicit upper bound on the self-isogeny Selmer group. It supplies genuinely absolute arithmetic information at one prime; it does not prove full Sha finiteness or the absolute leading-term formula.

### 1. Scope and literature

Write E_D:y^2=x^3-D^2*x, D=34 or 210, K=Q(i). The earlier exact rational rank certificates give rank E_D(Q)=2. Quadratic twisting by -1 preserves the equation up to Q-isomorphism, so rank E_D(K)=4 (also an input of HEAT-018). We use this rank result, not a conjectural analytic-to-algebraic implication. No base Sha finiteness is assumed. The CM endomorphism ring Z[i] acts over K.

The standard 2-isogeny descent and Kummer x-coordinate formula are in Silverman, Arithmetic of Elliptic Curves, Chapter X Proposition 4.9 (indexed text retrieved 2026-12-09; not a full PDF audit). A relevant recent article, A graph-theoretic approach to computing Selmer groups of elliptic curves y^2=x^3+bx over Q(i), Journal of Number Theory, publisher https://www.sciencedirect.com/science/article/pii/S0022314X26001939 (abstract and introduction retrieved 2026-12-09), specifically uses Gaussian primes, quartic residue conditions and a linear system over F_2 for the same family. Its general algorithm and the isogeny-descent framework are established and NOT claimed as new. We give the following simpler necessary local conditions for the special square-coefficient case and an exact two-fixture computation; no comprehensive literature priority search or independent full proof audit. The application is recorded with priority pending, not as a new general descent theory. No external PDF was opened as a document.

### 2. A self-isogeny and its squareclass interpretation

For D even set c=D/2, an odd squarefree integer. Over K the substitution x=(1+i)^2*x', y=(1+i)^3*y' identifies E_D with E': y'^2=x'^3+c^2*x'. This is the same equation as in HEAT-026, but the following descent does not require the minimality or period conclusions of that note. Rename x',y' as x,y. Put pi=1+i. On E' the endomorphism [i] sends (x,y) to (-x,i*y) and [pi] has kernel {O,(0,0)}. Indeed these are precisely the points fixed by [-i]. The usual degree-two isogeny with this kernel maps E' to E'': y^2=x^3-4c^2*x. Scaling the coordinates of E'' by the powers of 1+i gives an isomorphism E'' -> E', since (1+i)^4=-4. The resulting self-isogeny has the same kernel as [pi] and differs only by an automorphism of E'. Consequently its image and associated Selmer group agree with those of [pi] up to the canonical coefficient identification. The x-coordinate squareclass on the target is unchanged by the scaling, which divides x by the square (1+i)^2. Equivalently this follows by using the dual 2-isogeny, which is an associate of [pi].

Under H^1(K,E'[pi])=K^*/K^{*2}, the Kummer map on E'(K) sends a point with x nonzero to the class of x, sends O to 1, and sends (0,0) to the class of c^2=1 modulo squares. The same description holds over every completion. The isogeny Selmer sequence is
    0 -> E'(K)/pi E'(K) -> Sel_pi(E'/K) -> Sha(E'/K)[pi] -> 0.
We will prove an upper bound of three for the F_2 dimension of Sel_pi; a matching lower bound follows from the actual point rank. In particular we need only NECESSARY local conditions, not a complete local-solubility solver or a search for a point on each quartic.

### 3. Necessary local conditions for the square-coefficient case

Let w be any finite place, with integer-normalized valuation v. For a finite local point with x!=0, if v(x)<0 then v(x^3+c^2*x)=3v(x) since c is integral. Thus v(x) is even. If v(c)=0 and v(x)>0, then the same equation has valuation v(x), which must be even. In particular the valuation of the Kummer class is even at every place outside c, including the dyadic Gaussian prime pi. The latter observation is important: although the usual descent support permits primes dividing 2c, pi cannot occur in a Selmer squareclass for this square-coefficient model with odd c. The Kummer images of O and (0,0) obey the same condition.

Since Z[i] is a PID, every class with even valuations outside c has a unique squareclass representative
    d=i^a product_(q|c) q^(e_q),  a,e_q in {0,1},
after choosing one Gaussian prime generator q for each place. The unit quotient is generated by i, since the four Gaussian units have square subgroup {1,-1}. These generator classes are independent by valuations and the fact that i is not a square in K.

Now let q be an odd Gaussian prime dividing c; v_q(c)=1. Put c0=c/q. The residue field has odd characteristic, and -1 is a square in it because i belongs to K and remains a unit. Suppose a local point with x!=0 represents d, so x=d*t^2 with t in K_q^*. Let e=e_q, and let d0=d/q^e, a local unit. The following two conditions are necessary:

If e=0, then v_q(x) is even. For v_q(x)<0 the dominant term is x^3, so after removing the even power of q its unit leading coefficient must be square. That unit has the squareclass of d0. If v_q(x)=0, reduction gives y^2=x^3 and again the unit x must be square. If v_q(x)>=2, the dominant term is c^2*x (its valuation v_q(x)+2 is strictly smaller than 3v_q(x)); c0^2 is a unit square, so d0 again must be square in the residue field. Thus e=0 implies that d0 is a nonzero residue square.

If e=1, v_q(x) is odd. Negative valuation is excluded as above, and v_q(x)>=3 gives an odd valuation v_q(x)+2 on the right, impossible. Therefore v_q(x)=1. Put u=x/q a unit. The equation becomes y^2=q^3*u*(u^2+c0^2). An even valuation of the right requires u^2+c0^2=0 in the residue field. Thus the residue of u equals plus or minus i*c0. Since -1 is square, both possibilities have the same squareclass, and u has the squareclass of d0. We conclude that d0*(i*c0) must be a nonzero square (multiplication or division by the latter is equivalent for squareclasses). This necessary conclusion also covers the other nonzero two-torsion points, whose y is zero. For O or (0,0) the class is one, which satisfies the e=0 test.

Together the local tests are
    d/q^(e_q) * (i*c/q)^(e_q) is square in (O_K/(q))^*.   (1)
This is linear on the exponent vector over F_2, since the nonzero-square character is multiplicative. No sufficiency of (1) at all places is asserted. An upper bound from (1) suffices once it equals the dimension contributed by the known Mordell--Weil group.

### 4. Exact local computation on the two curves

For c=17, the odd support is (4+i),(4-i). There are three generators i,4+i,4-i, so the entire space permitted by the even-valuation condition has dimension three. The two rows of (1) at the split prime 17 are zero, as is also verified by the script. In particular Sel_pi has dimension at most three; no dyadic solubility check is needed.

For c=105, use the basis (i,3,2+i,2-i,7). The primes 3 and 7 are inert with residue fields F_9,F_49; 2+i and 2-i are Gaussian primes over 5, with residue field F_5. The script constructs the set of squares by multiplication in these actual finite fields (for inert primes use F_l[i] with i^2=-1, for split primes substitute the corresponding root of -1). It tests (1) for every exponent vector and checks the resulting binary matrix by linearity. In the order of local primes (3,2+i,2-i,7) and the displayed basis, the matrix is
    [0 0 1 1 0]
    [1 1 1 0 1]
    [1 1 0 1 1]
    [0 0 1 1 0].
The rank is two. Explicitly the constraints are e_(2+i)=e_(2-i) and a+e_3+e_(2-i)+e_7=0. Only eight of the original 32 squareclasses survive:
    1, 3i, 5i, 15, 7i, 21, 35, 105i.
These are an upper bound on the actual Selmer squareclasses; we have not assumed any of their quartic covers globally or locally soluble at 2. As below, the lower bound forces equality. The complete finite check is small because the local valuation argument has already reduced the infinite set of possible classes to this finite group; it is not an unbounded point search.

### 5. Absolute primary Sha vanishing

The finitely generated group E'(K) is a Z[i]-module. Modulo torsion it is free of rank two over Z[i], because its Z-rank is four and Z[i] is a PID. Its quotient by pi therefore has F_2 dimension two. The finite torsion subgroup T has #T/pi T=#T[pi]=2, since the kernel of [pi] on the entire elliptic curve over K consists of O and (0,0). The short exact sequence of Z[i]-modules with torsion-free free quotient splits (or use injectivity of pi on the free quotient and the snake lemma). Consequently
    dim_F2 E'(K)/pi E'(K)=3.
The Kummer injection implies Sel_pi has dimension at least three. Sections 3--4 proved the reverse inequality for both curves. Therefore
    Sel_pi(E_D/K) ~= F_2^3,  Sha(E_D/K)[pi]=0.
In particular the eight upper-bound classes are exactly the actual Selmer classes in each example, without separate dyadic-cover witnesses. No finiteness conjecture on Sha is involved.

Since pi^2=2i, any element killed by a power of 2 is killed by a power of pi. If such a nonzero element existed, successive multiplication by pi until the first zero would produce a nonzero element of Sha[pi], contradiction. Hence
    Sha(E34/K)[2^infinity]=Sha(E210/K)[2^infinity]=0.        (2)
This is a base result, unlike the relative new quotient of HEAT-027. It follows from a known rank, ordinary isogeny descent and exact necessary residue conditions. It is not a proof of finite full Sha.

### 6. Consequences for first cyclic layers, conditional on earlier relative results

HEAT-027 proved that the new quotient N_L=Sha(E_D/L)/res Sha(E_D/K) for the first cyclic layer L=KQ_1 has 2-primary part (Z/2)^4 for E34 and (Z/2)^12 for E210, using the existing rank-zero CM theorem and inherited relative arithmetic. Since (2) kills the base 2-primary part, these are also the entire corresponding 2-primary groups over L, not merely new parts. This consequence inherits HEAT-027's premises; the base proof (2) does not depend on them.

For E34 at 11, the prior repository note theory-rank-two-supersingular-kato-certificates.md already supplies trivial 11-primary Sha over Q by a signed main-conjecture certificate. By odd-primary quadratic restriction and the self-twist, it also vanishes over K. Thus, retaining that earlier certificate and HEAT-027, the first cyclic layer of E34 has whole 11-primary group (Z/11)^4. This is a deduction from existing project results, not a new independent 11-descent. No other base prime is ruled out by the present proof.

### 7. Checks and handoff

The companion exact JavaScript script executed 580 checks PASS: Gaussian support products and exact divisions, finite field square counts, nonzero unit residues, all 40 candidate exponent vectors, row linearity and matrix rank. The rank-four input is inherited, not proved by the checks. No full repository test suite or independent proof-assistant verification ran. No external arithmetic descent package or direct high-degree torsor calculation was used.

- HEAT-028 recorded in ORIGINAL-PROOFS.md as candidate application, priority pending; classical isogeny descent and related Gaussian graph methods are known.
- The absolute 2-primary contribution over K is now eliminated for both curves, but the remaining all-prime finiteness and absolute normalized complex leading coefficient still require new input. One cannot infer full Sha finiteness from any finite list of vanishing primary groups or from HEAT-027's exact relative formula.
- Research decision: this stage closes a concrete base-primary gap. Do not start an unbounded prime census as a substitute for the general BSD problem; further progress toward the general theorem requires a new uniform arithmetic bound or a genuinely rank-sensitive complex comparison. No general BSD proof.


---

## HEAT-029. Tame theta audit, finite certificates and relative direct-limit decomposition

**Status:** Source audit and candidate specialized deduction — priority pending. The high-prime implication is conditional on an unverified preprint; the p=3 computation follows the preprint's observation using established Pollack--Rubin results and is not claimed as original.

**Origin:** [theory-heat-tame-theta-audit.md](theory-heat-tame-theta-audit.md), from 89f9faac6c5892f2ca132160e15c457a40afb5b5.

Continuation of HEAT-028 at 89f9faac6c5892f2ca132160e15c457a40afb5b5. This is a research redirection and source audit with independent exact arithmetic, not a proof of the new tame theorem or the general BSD conjecture. The absolute 3-primary result below uses the established Pollack--Rubin theorem; the larger-prime conclusion explicitly remains conditional on a freshly released preprint. The prior relative formula cannot bound the support of the absolute base Sha by itself.

### 1. Newly located preprint and exact scope

Manvir Jaswal, Tame theta elements and the Tate--Shafarevich group of congruent number curves of rank two, dated 2026-12-09, https://hexagonmath.org/pdf/2612.00903v1, author's indexed page https://manvirjaswal.github.io/papers/congruent-rank-two/. The actual 114-page PDF was opened; pages 2--4, 59--62 and 111 (zero-based indices 1--3,58--61,110) visually inspected, with the text of the end of Section 8.2 and Question 5.5 also checked. The author's website could not be opened directly. The declaration on p.111 states that an AI research system produced the paper and its results; the author takes responsibility and reports checking and rerunning computations. This is a newly released PREPRINT; the proof of its deep Fitting-ideal and derived-height assertions (and its quaternion identity) has NOT been independently verified in this research. We do not import them as established published theorems.

Use the preprint notation n for the congruent-number parameter and p for the tested prime. Theorem 1.1 claims, for rank-two E_n/Q and good p>=5, a scalar C_(n,p) in F_p independent of the admissible auxiliary prime q, with
    M_2(A_q) = - C_(n,p) #E_n(F_q) j_q^2,
    C_(n,p)=0 iff Sha(E_n/Q)[p] !=0.
Admissibility requires q split in Q(i), q not dividing 2n, p|(q-1)/2 and p not dividing #E_n(F_q). The tame pairing j_q is defined by a division-polynomial construction; its claimed nonzero density is in Theorem 4.2. Theorem 1.3 claims vanishing of every primary subgroup for E34 and primes <=840000. Theorem 8.2 specializes the quadratic coefficient for E34 to a finite weighted sum of Gaussian quaternion data. Corollary 1.4 and Question 5.5 explicitly leave the uniform nonvanishing and common arithmetic value of C_(n,p) open. In particular neither the claimed finite range nor the squareclass assertion implies finiteness of the base Sha.

The new theorem is directly relevant to the uniform-support objective of HEAT-028: it replaces the Selmer obstruction at each good prime by a finite-field scalar. The remaining uniform problem is to rule out zeros of that scalar at all but finitely many primes, AND to exclude infinite primary groups at the exceptional primes. It would be circular to assume C_(n,p) equals a fixed expression involving the order of the full Sha, because that is precisely the unproved comparison raised by Question 5.5. Even a finite bound on the set of primes with nonzero Sha[p] is not sufficient for full finiteness unless each surviving primary group is known finite. We do not claim a new uniform theorem.

### 2. Independent finite reproduction, including a prime outside the stated range

We implemented the finite formula in Section 8.1 and Theorem 8.2 of the preprint, without using the author's deposited code or data. It evaluates a sum over integer quaternions of norm q. Write the matrix of a quaternion as [[a0+a1*i,a2+a3*i],[-a2+a3*i,a0-a1*i]], with a0 positive odd and a1,a2,a3 even. Its determinant is q. Its reduction at i=b modulo q, b^2=-1, has a unique kernel line. For q=17 use i=4; the complete list of 18 normal-form quaternions yields a sign table on the 18 projective lines. The sign of a quaternion of norm r is (2/r)*(-1)^(a2/2). The computed norm-17 table agrees with the sign values stated on p.60 of the preprint.

For an invertible mod-17 matrix M, the weight used by the source is the half-sum of the product of the quadratic character of z and the norm-17 sign on the line M(1,z), over z in F_17^*. These weights are integral and have absolute value <=8. Our implementation caches weights by the four matrix entries modulo 17. To enumerate the norm-q quaternions efficiently, store all signed pairs (u,v) with u^2+v^2 <=(q-1)/4 in buckets indexed by that sum. For each positive odd a0 and each signed a1/2, retrieve the matching pairs a2/2,a3/2. This enumerates the required four-square representations without looping over three independent coordinates. The program checks that exactly q+1 distinct projective lines occur. It finds the least primitive root g by factoring q-1 and checking the standard prime-divisor conditions, constructs the complete discrete logarithm table, and computes the required kernel-slope logarithm by subtracting two logarithms of nonzero entries. The two axis lines contribute no term.

In the notation of the source, let S_q be the weighted sum of squared discrete logarithms over nonzero finite slopes; only its residue modulo p is needed. Under Theorem 8.2, M_2(A_q)=(34/q) S_q/2 mod p. All p and q below are proved prime by trial division; point counts are computed by exact quadratic residue enumeration, not inferred from a floating-point approximation or assumed trace. We choose the least positive root b modulo q and the root 4 modulo 17; an even lift satisfying the source's simultaneous square-modulus congruences exists by Hensel and CRT. Arithmetic is exact in binary64 integers: the largest q is 3360557, and all products used in modular multiplication and reduced moment sums are bounded by 8 q^2 < 2^53. The enumeration and count checks use ordinary typed integer arrays; no probabilistic primality test or approximation to a critical value is involved.

Executed output:
    p       q        #E(F_q)  S_q mod p  M_2 mod p   normal forms
    5       41       52       2          4           42
    7       29       40       2          1           30
    11      89       80       8          4           90
    13      53       68       3          5           54
    840139  3360557  3364040  825893     833016      3360558
All five finite computations passed. The first case agrees with the paper's stated M_2=4. The last p is greater than 840000 and is not included in its stated Theorem 1.3 range. At that pair q=4p+1, the least primitive root is 2 and b=884052. All admissibility checks and the nonzero moment are verified.

**Conditional consequence only:** if Theorem 8.2 and the vanishing criterion (Corollary 1.4(i), or Theorem 1.1) of the preprint are correct, the last certificate proves Sha(E34/Q)[840139^infinity]=0. Since the group is primary torsion, a nonzero element would have a nonzero multiple of order p. This is an independently executed new finite certificate, not a new unconditional proof of the theorem or a verification of all 66887 good-prime entries in the paper. We did not independently verify the preprint's proof of Theorem 8.2, the entire Fitting-ideal argument, the additive-prime class-number calculation at 17, or its other claimed results. We did not access the deposit. We make no priority claim for the formula or algorithm. This does not justify replacing the remaining all-prime problem by an unbounded census.

### 3. Absolute 3-primary result using established signed Iwasawa theory

This result is independent of the newly proposed tame criterion. Jaswal's Lemma 8.4 points out that at p=3 one may use all three character values on the first cyclotomic quotient, including the trivial character, rather than only the primitive-character quotient. The earlier project signed computation had left the p=3 plus coefficient inconclusive because the primitive quotient has degree two and does not determine the coefficient of T^2 modulo 3.

We checked the actual original Pollack--Rubin paper, The main conjecture for CM elliptic curves at supersingular primes, Annals of Mathematics 159 (2004), 447--464, DOI 10.4007/annals.2004.159.447, https://annals.math.princeton.edu/wp-content/uploads/annals-v159-n1-p11.pdf. PDF indices 3,12--16 (pp.450,459--463) visually inspected. Section 1 includes every odd good supersingular prime, not just p>=5, because a_p=0 for these CM curves. Equations (10),(12), Theorem 7.3, Lemma 8.3, and the no-finite-submodule assertion recalled in the proof of Theorem 8.2 supply the needed inputs. These are established results. We reproduce the small exact arithmetic using the project's inherited certified integer Manin vector and factor-16 canonical period normalization. We acknowledge the preprint's independent observation; no novelty claim.

For E34, 3 is good supersingular with a_3=0. Let gamma correspond to 4 modulo 9, T=gamma-1. Let H be the unregularized raw plus-symbol group-ring sum at conductor 9 as in the earlier signed and relative calculations. The new exact replay gives coefficients [128,-64,-64] in the basis [1,gamma,gamma^2]. Thus
    H = -192 T -64 T^2.
The factor-16 normalization makes H/16 the full-real-period symbol sum. For the two characters of order 3, equation (10) of Pollack--Rubin and Birch--Stevens give evaluation of L^+ equal to -H/16; the even-index cyclotomic product in the denominator is empty at n=1. At the trivial character both sides vanish exactly: H has zero augmentation, and (12) gives (3-1)L(E34,1)/Omega=0. Thus the pushforwards of the two series agree in Z_3[Gamma/Gamma^3]; equality follows from character evaluation after inverting 3 and torsion-freeness of this finite group algebra. Modulo 3 the relation gamma^3-1 becomes T^3, not the degree-two primitive cyclotomic relation. Consequently
    L^+ = T^2 mod (3,T^3).
In particular its coefficient of T^2 is a unit.

Let X^+ denote the compact signed Selmer dual. Theorem 7.3 identifies its characteristic ideal with L^+. Weierstrass preparation gives mu=0, lambda=2; the structure theorem gives finite generation over Z_3 and rank 2. By the established absence of nonzero finite submodules it has no Z_3-torsion. Lemma 8.3 gives X^+/T X^+ as the dual of the classical base Selmer group. Its rank is at least two by the inherited rank-two Mordell--Weil certificate. Hence T X^+ has Z_3-rank zero, and vanishes because X^+ is Z_3-free. The base Selmer group is therefore divisible of corank two, and its Kummer subgroup has that same corank. Dualizing the Kummer inclusion gives a surjection Z_3^2 -> Z_3^2, hence an isomorphism. The Sha quotient is zero:
    Sha(E34/Q)[3^infinity]=0.
Odd-primary restriction and the (-1) self-twist then give Sha(E34/Q(i))[3^infinity]=0 as well. This result uses no unverified tame theorem and no absolute BSD leading-term formula. It extends the earlier project's independent signed-prime certificate at a prime where that earlier coefficient test did not suffice. The original paper's general theorem is not reproved here.

### 4. Why relative BSD alone does not close the all-prime gap

Here is a separate structural limitation, with a precise description of the infinite-layer prime-to-p contribution. Fix the tower prime P=5 for E34 or P=13 for E210 (capital P denotes the tower prime, not the newly tested prime). Inherit the point rigidity, rank stability, CM factor decomposition and exact control conclusions of HEAT-018--020 and HEAT-027. Define S_infty as the direct limit of the actual finite-layer Sha groups via restriction; no separate definition of Sha over an infinite field is needed.

For a prime ell!=P let C_infty be the group of all finite characters of Gamma, and index primitive factors A_D by its nontrivial finite cyclic subgroups D, as in HEAT-027. There is a direct-limit decomposition
    S_infty[ell^infinity] =
       Sha(E/K)[ell^infinity] plus
       direct sum_D Sha(A_D/K)[ell^infinity].
Indeed at each finite layer the integral Z_ell character projectors exist since the degree is a P-power. The same primitive factor A_D lives already over the cyclic field cut out by D, and its embedding into each later restriction of scalars is the repeated-coordinate embedding; under Shapiro this is exactly restriction of classes. Thus the finite direct sums in HEAT-027 are compatible as the finite character group increases. More explicitly, on the old summands restriction is identified with the identity through these embeddings, and newly appearing cyclic subgroups provide the new orthogonal summands. Restriction is injective at every finite stage by HEAT-027. The direct sum over all D is a reduced torsion group: the projection of any divisible subgroup to each finite Sha(A_D/K)[ell^infinity] is divisible and therefore zero. Hence the maximal divisible subgroup of S_infty[ell^infinity] is precisely the one inherited from the base. Finiteness of the new factors gives no bound on the base component at any ell!=P. This also applies simultaneously to all ell!=P by the primary decomposition of torsion groups. A relative identity is not a uniform support theorem.

For comparison, at ell=P the compact Selmer dual over K_infty is free of rank four over Z_P[[Y]] by the two constituent presentations of HEAT-020. In particular it has no P-torsion, so the infinite-level discrete Selmer group is P-divisible. Exactness of filtered direct limits in the finite-layer Kummer sequences identifies its quotient by E(K) tensor Q_P/Z_P with S_infty[P^infinity], since E(L)=E(K). This quotient is divisible. Its P-torsion has countably infinite F_P dimension: the dual of the P-torsion of the infinite-level Selmer group is the compact module (F_P[[Y]])^4, and subtracting the finite-dimensional P-torsion of the divisible rank-four Kummer subgroup does not change infinite dimension. Thus
    S_infty[P^infinity] ~= direct sum_{j>=1} Q_P/Z_P.
This is compatible with trivial base primary Sha and finite primary Sha in every finite layer. It is an exact consequence of the inherited integral free module structure, not a statement that any finite-layer group is infinite. We have no new absolute base finiteness theorem from this decomposition.

The actual new unconditional arithmetic in this note is Section 3, and the new high-prime certificate is conditional on the preprint. A useful next theoretical task is an independently checked proof or disproof of the uniform tame coefficient comparison in Section 1, or an arithmetic bound on its zeros independent of the test prime. It would be insufficient merely to enlarge the finite prime range. General BSD and the absolute complex leading-term comparison remain open.

### 5. Reproducibility and handoff

The companion JS executes the five exact quaternion sums and the conductor-9 modular-symbol replay, and asserts the exact large-prime and signed residues. Both computations passed in the JavaScript tool. It inherits the earlier Manin vector rather than independently proving its nullspace normalization. No direct high-prime Selmer descent, full preprint proof verification, full repository Node suite, actual finite-layer Sha calculation at the new prime, or formal proof-assistant verification ran. No external theoretical claim is promoted from preprint to established status by the tests. The formulas of local and global Iwasawa theory are prior art. HEAT-029 is a source audit and a finite certificate, not a claim of original theorem priority; the direct-limit consequence is a candidate specialized deduction, priority pending.


---

## HEAT-030. Tame trace-kernel criterion via rank-zero CM BSD

**Status:** Candidate application — priority pending. The sufficient implication for an actual theta coefficient is separated from the unverified quaternion evaluation and the uniform nonvanishing problem.

**Origin:** [theory-heat-tame-trace-kernel.md](theory-heat-tame-trace-kernel.md), from 708bb1e2e6df18a9aadd0b725cacac41e184a11d.

Continuation of HEAT-029 at 708bb1e2e6df18a9aadd0b725cacac41e184a11d. This note isolates a route to the sufficient half of the proposed tame theta criterion, using the published rank-zero theorem of Burungale and Flach rather than the derived-height and Fitting-ideal assertions of the new Jaswal preprint. The result is a bound on the base primary Sha from the first nonzero residual coefficient, and an exact order for the p-primary norm kernel. It is not a uniform nonvanishing theorem, a proof of Jaswal's full theorem, or an absolute rank-two BSD formula.

### 1. Scope and actual literature audit

Let K=Q(i), E=E_D:y^2=x^3-D^2*x for positive even squarefree D, with rank E(Q)=2, L(E/Q,1)=0, and no odd rational torsion (in particular the earlier actual E34 and E210 satisfy these inputs). The (-1)-twist is Q-isomorphic to E, hence rank E(K)=4 and E(K)[p]=0 for every odd p: the plus/minus idempotents at p in the quadratic extension identify the corresponding eigenspaces of E(K)[p] with the p-torsion of E and its (-1)-twist. Do not assume base Sha is finite. Fix p>=5 of good reduction and an admissible q as in HEAT-029: q split in K, q not dividing 2D, p dividing (q-1)/2, and p not dividing #E(F_q). In particular q!=p. Let L/K be the degree-p cyclic subextension of the ring class field of conductor q, and G its Galois group. The notation p is the test prime, not necessarily a prime of either earlier two-variable tower. This proof does not assume the previous two-variable main-conjecture, rank-stability, or relative BSD conclusions in the new tame field L.

Sources checked on 2026-12-09:
- Manvir Jaswal, Tame theta elements and the Tate-Shafarevich group of congruent number curves of rank two, https://manvirjaswal.github.io/papers/congruent-rank-two/, indexed text of the introduction, equations (1.2)--(1.4), Theorem 1.1 and Question 5.5 discussion. The direct PDF https://hexagonmath.org/pdf/2612.00903v1 could not be opened in this turn. HEAT-029 records the earlier source inspection. We do NOT invoke Theorem 1.1, the derived-height assertion, the Fitting-ideal assertion, or Theorem 8.2 as proved inputs. The quaternion evaluation from HEAT-029 still needs the last theorem's independent verification.
- Ashay Burungale and Matthias Flach, The conjecture of Birch and Swinnerton-Dyer for certain elliptic curves with complex multiplication, https://arxiv.org/html/2206.09874v3, actual HTML lines 239--260, Theorem 1.2 and Corollary 6 checked. The maximal CM order and nonzero Serre--Tate L-value are required. The theorem supplies the full rank-zero BSD formula over K, including the p-part, with no ordinary-prime assumption. Use it only on a rank-zero auxiliary factor.
- NIST DLMF https://dlmf.nist.gov/23.10, equations 23.10.2 and 23.10.9 (actual HTML), gives the zeta addition and doubling formulas. The periodic modification of zeta is described in the indexed equation (1.1.8)--(1.1.9) in https://link.springer.com/content/pdf/10.1007/s00029-017-0369-8.pdf#page=5. No PDF was opened as a document for this check.
- Local norms at good unramified places and at additive unramified places are classical: Ellerbrock--Nickel, On formal groups and Tate cohomology in local fields, indexed Proposition 4.3 and Remark 4.2, https://www.unibw.de/timor/mitarbeiter/nickel/formal-groups.pdf#page=12; Morgan, Algebra & Number Theory 13 (2019), p.896, indexed Lemma 11.4, https://msp.org/ant/2019/13-4/ant-v13-n4-p03-p.pdf#page=60, gives the norm comparison away from p. We provide a direct local norm argument below.
- The elementary Eisenstein Fourier decomposition, ring-class reciprocity, CM Galois representation, Weil restriction, and determinant-period argument are established mathematics; see the verified sources and explicit formulas of HEAT-022 and HEAT-027. We do not claim new proofs of those external theorems. No full independent literature or proof-assistant audit. The candidate contribution is the specialized tame norm-kernel bound obtained by combining these inputs; priority pending. In particular related results may already exist under different Selmer or norm-kernel formulations.

### 2. The actual theta element is integral at a good test prime

By the ray/ring class description for class-number-one K, the ring class group at the split prime q is the quotient of (F_q^*)^2 by the diagonal copy of F_q^* and the Gaussian units; its order is (q-1)/2. Either single local factor surjects onto this quotient. Hence the degree-p field L is totally ramified at both primes above q, unramified at every other finite place, in particular at p; every nontrivial character of G has conductor at both primes above q. This also follows from the usual ring-class exact sequence. Complex conjugation acts on G by inversion. The ramification assertions are independent of whether p splits in K.

Use the actual tame theta element, with character evaluation
    chi(Theta)=L^(q)(bar(psi)*chi,1)/Omega_infty,
where psi is the type (1,0) Hecke character of E, Omega_infty is the positive real generator of the square period lattice for dx/(2y), and superscript (q) removes the Euler factors at the two primes above q. The source uses psi instead of bar(psi) and its real period: conjugating ideals interchanges psi and bar(psi) and sends each ring-class character to its inverse. Any ratio between the full real period and Omega_infty is 1 or 2 (here the real locus has two components and the ratio is 2). Thus its theta element is obtained from ours by inversion of G and multiplication by a fixed p-unit, with possibly the reciprocal unit depending on the direction of comparison. Nonzero augmentation order, and nonzero quadratic coefficient when the lower coefficients vanish, are unchanged. Keep one normalization throughout.

For a proof of coefficient integrality independent of the new preprint's Selmer argument, let f be the conductor ideal of psi. Choose the common ray modulus g=f*(q), with a generator g0 prime to p. The conductor relation on principal ideals ensures that the only unit congruent to 1 modulo g is 1. For a ray class h, choose an integral representative a_h prime to g. Put
    e_h = E_1^*(psi(a_h)*Omega_infty/g0, Omega_infty Z[i]).
Here E_1^* is the periodic modification of the Weierstrass zeta function with its real-linear correction. As in HEAT-022, summing over Gaussian integer generators in the congruence class psi(a_h) modulo g and scaling the lattice gives the partial L-value formula
    L_g(bar(psi),h,1)/Omega_infty = e_h/g0.
The formula can be checked for the absolutely convergent Hecke sum first and continued to the Eisenstein--Kronecker value at s=1. Equivalently it is the standard CM partial L-value identity cited in HEAT-022. Grouping by the image of h in G gives coefficients of Theta as sums of e_h/g0 (up to a choice of inverses of class representatives). Indeed their Fourier transforms give the specified evaluations; all character evaluations determine an element of C[G]. The ramification of psi at its conductor is unchanged by the characters, and the extra factors at q are omitted in the definition; thus no imprimitive-to-primitive division is being silently used in the coefficient formula.

We include an elementary integrality check for these E_1^* values. Let Z be a nonzero prime-to-p torsion point on E, of integer order N, with uniformizing coordinate z. At a good prime above p the points of order prime to p reduce injectively, and every nonidentity such point is in the affine chart with integral x,y in a minimal model. The given short model is integral and good at p, so its x=wp(z), y=wp'(z)/2 can be used there. If N=2, oddness and lattice periodicity give E_1^*(z)=0. Otherwise the ordinary zeta addition theorem, also valid for E_1^* because its correction is real-linear, says
    E_1^*(u+v)-E_1^*(u)-E_1^*(v)
       = (wp'(u)-wp'(v))/(2*(wp(u)-wp(v))).
At doubling use the limit wp''/(2wp'), equivalently the tangent slope (3x^2-D^2)/(2y). Since Z has order N>2 prime to p, 2y(Z) reduces nonzero. Add Z to [k]Z for k=2,...,N-2. At every such step x([k]Z)-x(Z) reduces nonzero: equality would identify [k]Z with +/-Z on the reduction, contradicting injectivity and the range of k. Thus all these differences of zeta values are p-integral algebraic numbers in the torsion coordinate field. Iterating from z to (N-1)z=-z gives
    N E_1^*(z) = -sum of the N-2 integral slopes
(the sum consists of the doubling slope and the subsequent addition slopes). Division by N is allowed. This proves algebraicity and p-integrality in that prime-to-p torsion field without any division by the group order p. Good reduction implies the field of prime-to-p torsion is unramified at p. All the e_h above are of this type. Since g0 is a unit at p, every coefficient of Theta belongs to the ring of integers O of a finite unramified p-adic field under the chosen embedding. For the argument below it is not necessary to establish the sharper descent to L claimed in the preprint.

Choose a generator sigma of G, put t=sigma-1, and write uniquely
    Theta=sum_(k=0)^(p-1) c_k t^k
over O, since O[G]=O[t]/((1+t)^p-1). At augmentation c_0=0 EXACTLY: the untwisted central Hecke value vanishes, as L(E/K,1)=L(E/Q,1)^2=0 and the two conjugate Hecke values agree by ideal conjugation. Omitting Euler factors cannot turn the zero into a nonzero value. Suppose the reduction of Theta modulo p is not identically zero, and let r be the least k with c_k a unit. Thus 1<=r<=p-1. This r is the residual augmentation order.

### 3. Primitive valuations imply rank-zero twists, before any Selmer calculation

Let zeta be a primitive p-th root and pi=zeta-1. Since O is unramified at p, pi has ramification valuation 1 and p has valuation e=p-1 in the totally ramified cyclotomic extension of its fraction field. Evaluation at any nontrivial character replaces t by zeta^a-1, also of valuation one, a not divisible by p. The r-th term has valuation r and every later term has strictly larger valuation. Every earlier nonconstant term has valuation at least e+k>=e+1>r. The constant term is exactly zero, which matters at the boundary r=e. Consequently
    v_p(chi(Theta))=r/(p-1) for every nontrivial chi.      (1)
In particular all primitive central values are nonzero. At q the nontrivial character is already ramified at both split primes, so the omitted factors do not affect its primitive L-value. The full twisted elliptic L-function has the product of the two CM branches; the other branch gives the same set of values by ideal conjugation and inversion of the character. Hence the product of all nontrivial full twisted values normalized by Omega_infty^(2(p-1)) has p-valuation 2r at the chosen embedding. This does not use a Fitting-ideal formula or a derivative of a complex L-function.

Put B=Res_(L/K) E and A=ker(N:B->E), the connected trace kernel, of dimension p-1. Over an algebraic closure, trace is addition on E^p, so the kernel is E^(p-1). The argument of HEAT-027 applies without assuming point rigidity: its rational endomorphism algebra over K is the commutant of the primitive C_p action on K[Z]/Phi_p, hence K(zeta_p). The integral actions of Z[i] and the generator supply the maximal order Z[i,zeta_p], by coprime discriminants. Thus End_K(A)=O_(K(zeta_p)). Artin factorization and (1) give L(A/K,1)!=0, and every CM branch has nonzero central value. Apply the established Burungale--Flach Theorem 1.2 and Corollary 6. This proves A(K) and Sha(A/K) finite and supplies
    L(A/K,1)/P_K(A)=#Sha(A/K)*c(A/K)/(#A(K)*#A^t(K)),    (2)
where P_K is the discriminant-normalized determinant-period, in the same convention as HEAT-027.

It also proves rank E(L)=rank E(K)=4, because B is isogenous to E x A, and the new factor has rank zero. Since E(K)[p]=0, E(L)[p]=0 by the fixed-point argument for a finite p-group on an F_p-vector space. Over L the varieties A and A^t are both products of copies of E, so A(K)[p]=A^t(K)[p]=0 as well.

### 4. All period and Tamagawa corrections at p are units

At any place over p the field L/K is unramified and E has good reduction. The local restriction of scalars B is an abelian scheme (the base algebra is finite etale) and the trace map is smooth surjective with abelian-scheme kernel A: these facts can be checked after the etale splitting, when it is addition on E^p. In particular the sequence of Lie lattices is exact at p, and A has good reduction there. The integral Betti lattice sequence over the complex embedding of K is exact, since addition E^p->E is the split addition map over C. The integration maps commute with the sequence. Taking real determinants in compatible bases for Betti and Neron Lie lattices shows
    P_K(B)/(P_K(E) P_K(A)) is a rational p-unit.
To make the rationality statement precise, Lie lattices over O_K (a PID) give Z-lattices. Any failure of exactness at other primes contributes only finite index factors; localized at p the sequence is exact. The compatible real integration maps give the determinant identity up to exactly those indices. This is the same determinant-period normalization of Burungale--Flach Corollary 6 and HEAT-027. The restriction-of-scalars Neron mapping property identifies P_K(B)=P_L(E); the Lie lattice is the O_L Lie lattice viewed over O_K, not a naive product of uncorrected differential lattices.

The period of E over L relative to K has ratio Omega_infty^(2(p-1)) times an algebraic p-unit: there are p complex places over K's one, the fixed differential is minimal at all p-places, and the relative discriminant is supported on q, not p. The finite minimal-differential corrections away from p and the factor 2 per complex place are p-units. Thus (1) and the period comparison give
    v_p(L(A/K,1)/P_K(A))=2r.                            (3)
In particular the valuation in (3) is of the rational algebraic quotient in (2), not of a transcendental period or of the raw complex L-value alone.

At every place other than q and p, the extension is unramified, and after an unramified extension A becomes E^(p-1). Its geometric component group therefore has order prime to p: good E has trivial component group and the potentially good bad reduction of E (integral j) has geometric component group of order at most four. The same holds for rational component groups. At q, let F=K_w, L_w/F totally ramified degree p. The points A(F) are exactly the kernel of the local norm E(L_w)->E(F). Their reduction lies in the kernel of multiplication by p on E(F_q), which is zero by admissibility. Hence A(F) lies in the formal group E_1(L_w). This is a pro-q group with multiplication by p an automorphism. The kernel of the norm on it is p-divisible: the unique division by p of a norm-zero point again has norm zero. Therefore A(F)/p A(F)=0. Surjectivity of the reduction map onto the rational component group (smooth Hensel lifting and Lang's theorem on the identity component) shows the rational component group has order prime to p. All Tamagawa factors in (2) are now p-units. Together with the torsion observations of Section 3, (2)--(3) give the exact arithmetic identity
    #Sha(A/K)[p^infinity]=p^(2r).                       (4)
No assumption about the finite or divisible parts of the base Sha of E is involved.

### 5. The norm exact sequence subtracts the full base rank

We first check local norm surjectivity E(L_w)->E(K_v) everywhere (use the product over w when v splits). At a split place it is immediate. At a good unramified place the norm on the reduction group over finite fields is surjective: Lang's theorem gives H^1 for the cyclic finite-field extension zero, and for a finite cyclic module the Tate H^0 and H^1 have equal orders. The formal norm is surjective by lifting in the filtration of the formal group, whose graded maps are residue-field traces of the unramified extension; completeness gives the lift. This argument also applies at p, without an ordinary or nonanomalous condition there. At q, multiplication by p is an automorphism on E(K_v), since the good residue group is prime to p and the formal group is pro-q. Thus the image of the norm contains pE(K_v)=E(K_v). At all other bad places the reduction is additive potentially good, its connected reduction group has residue-characteristic-power order, its component group has order at most four, and the formal group is pro-residue-characteristic. Since these places are not above the good test prime p, multiplication by p on E(K_v) is again an automorphism. Complex places are split. This proves the asserted surjectivity, including at the bad prime 2.

Globally the exact rank equality just proved makes G act trivially on the free lattice E(L)/torsion. Indeed the base rational point vectors span it over Q. The torsion has order prime to p, so its positive-degree G-cohomology vanishes by averaging. Hence the invariant sequence on E(L) -> E(L)/torsion is onto, and every free class has a representative in E(K). On the free quotient trace is multiplication by p, and on the base torsion it is onto (multiplication by p is an automorphism there). Thus
    E(K)/N E(L) ~= (Z/p)^4.
Moreover H^1(G,E(L))=0: use the torsion sequence, H^1 of the torsion is zero, and H^1 of the trivial free lattice is Hom(G,Z^4)=0. Inflation-restriction therefore gives injectivity of restriction on H^1(K,E), hence on Sha.

Apply global and local cohomology to the exact sequence of abelian varieties
    0 -> A -> B -> E -> 0.
The connecting homomorphism sends E(K)/N E(L) injectively into Sha(A/K), because local norms are surjective. Local norm surjectivity also implies each map H^1(K_v,A)->H^1(K_v,B) is injective. Consequently every globally locally trivial class in ker(H^1(K,B)->H^1(K,E)) lifts to a locally trivial A-class: lift globally by exactness, then use local injectivity. Under Shapiro's identification of global and local cohomology, the maps from B to E are corestriction, and Sha(B/K)=Sha(E/L). We obtain the exact sequence
    0 -> E(K)/N E(L) -> Sha(A/K)
       -> ker(cor:Sha(E/L)->Sha(E/K)) -> 0.
No surjectivity of corestriction on Sha is claimed. Taking p-primary parts is exact for torsion abelian groups; (4) gives
    #ker(cor:Sha(E/L)[p^infinity]->Sha(E/K)[p^infinity])
        = p^(2r-4).                                    (5)
In particular r>=2. Restriction is injective on Sha, and cor*res=[p], so the image of Sha(E/K)[p] embeds in this finite kernel. Therefore
    dim_Fp Sha(E/K)[p] <= 2r-4.
Odd-primary quadratic descent and the (-1) self-twist identify the primary group over K with two copies of that over Q. This proves the announced bound
    dim_Fp Sha(E/Q)[p] <= r-2.                           (6)
If M_2(Theta)!=0, the reduction is nonzero and r<=2, so the inequalities force r=2. Then (5)--(6) prove triviality of the entire base p-primary Sha (a nonzero primary torsion element has a nonzero multiple of order p). In fact the kernel of corestriction on the new field is zero, and its target p-primary base group is zero, so the full p-primary Sha of E/L is also zero.

This is an independent proof of the sufficient implication from the ACTUAL nonzero theta coefficient for this rank-two family, using only the explicitly stated rank, central vanishing and CM assumptions plus established rank-zero BSD and the elementary local arguments. It needs no assumption of analytic rank exactly two at the base (central vanishing suffices) and no p-adic height nondegeneracy or split ordinary restriction. It does NOT prove the converse or the invariant scalar factorization of Jaswal Theorem 1.1. Nor does it prove the identity between the quaternion sum of HEAT-029 and the actual theta coefficient. Consequently the high-prime certificate at 840139 is still conditional on that latter identification, though the separate sufficient vanishing implication has now been justified by a different argument.

### 6. Why this is not yet a uniform bound

For all good p>=5 a single admissible q with a nonzero actual quadratic coefficient suffices, and (6) even provides a bound if the residual augmentation order is greater than two. But existence of such a q for all sufficiently large p is exactly the missing arithmetic nonvanishing problem. There is no proof here of independence of C_(D,p) from q or of its arising as reductions of a fixed nonzero rational number. If such a fixed nonzero rational scalar were shown to represent C_(D,p) for all good primes outside a fixed finite set, and the stated equivalence of its vanishing with nonzero Sha[p] were established, it would bound the support of the base Sha. Finiteness of the remaining primary groups would still be needed. Assuming that scalar is already the BSD quotient would assume the missing comparison. Theorem (6) is a new route to a finite certificate, not a substitute for the uniform argument. A further useful target is independent computation/proof of the quaternion-to-theta identity and a genuinely uniform nonvanishing theorem, not an unbounded prime census.

### 7. Checks and handoff

The companion exact JS checks 96 model cyclotomic multiplication determinants for p=5,7,11,13 and all 1<=r<=p-1 (three possible earlier p-divisible terms). The boundary r=p-1 is included. Each determinant is computed by fraction-free Bareiss elimination, with every division checked. It also checks the actual prime-to-p torsion addition denominator exclusions on 48 finite-field points of E34 for p=5,7,11,13,19. The combined execution passed 28,422 assertions, including the intermediate Bareiss divisibility checks. These tests are checks of elementary algebra and the denominator mechanism, not evaluations of actual theta coefficients, computation of actual Sha, or formal verification of the full argument. No direct quaternion identity proof, new critical Hecke value calculation, full repository suite, or proof-assistant verification ran.

- HEAT-030 recorded in ORIGINAL-PROOFS.md as candidate specialized deduction, priority pending; established rank-zero CM BSD, standard local norm theory and Eisenstein formulas are excluded from novelty.
- The earlier p=840139 calculation remains conditional on verification of the actual theta value. No claim that every prime in the new paper's finite range is independently certified. No general rank-two converse, uniform support bound, full Sha finiteness, or absolute BSD proof.


---

## HEAT-031. Direct finite-field CM theta evaluation

**Status:** Candidate specialized application — priority pending. Direct nonvanishing verification in a previously rank-certified example; no new uniform theorem or quaternion identity.

**Origin:** [theory-heat-direct-tame-theta.md](theory-heat-direct-tame-theta.md), from aaafe88d1ddd3964bf85ff17c426c3093c9a2420.

Continuation of HEAT-030 at aaafe88d1ddd3964bf85ff17c426c3093c9a2420. This stage supplies a genuine calculation of the residual tame theta coefficient at (E34,p,q)=(34,5,41) by reduction of classical CM torsion values. It does not evaluate the large-prime example from HEAT-029 by this method, prove a uniform theorem, or settle the general BSD problem. The base 5-primary vanishing was already known from earlier ordinary Iwasawa certificates; the new contribution is a different direct computation of the actual theta element.

### 1. Scope and source audit

Write E:y^2=x^3-34^2*x over K=Q(i), and use the square period lattice Lambda=Omega_infty Z[i] of dx/(2y) from the earlier notes. Retain the proven base rank and central vanishing certificates and the trace-kernel criterion of HEAT-030. Do not invoke the new Jaswal preprint's Fitting-ideal, derived-height or quaternion identity.

Actual HTML consulted on 2026-12-09: Xuejun Guo, Dongxi Ye and Hongbo Yin, Central values of L-functions of congruent number elliptic curves, arXiv:2505.13133v1, https://arxiv.org/html/2505.13133v1, Section 2, especially the conductor choice and the displayed definition of the Hecke character preceding Section 3. It records the classical primary-generator times quadratic-twist formula used here. NIST DLMF https://dlmf.nist.gov/23.10, equations 23.10.1--2, supplies the Weierstrass addition identities. Ashay Burungale and Matthias Flach, The conjecture of Birch and Swinnerton-Dyer for certain elliptic curves with complex multiplication, https://arxiv.org/html/2206.09874v3, introduction rechecked; the precise Theorem 1.2/Corollary 6 application is the inherited HEAT-030 argument. The new Jaswal web page was indexed, but direct opening failed. No fresh inspection of its proof of the quaternion formula is claimed. No external PDF was analyzed as a document. The established CM and local algebra identities are not new. The specialized independent calculation and Frobenius-orbit implementation are recorded with priority pending; no exhaustive originality or independent specialist audit.

### 2. Explicit finite sum for the actual theta element

Let f=68 and N=f*q=2788, with q=41. The integer modulus (f) is a valid conductor modulus for the Hecke character by the classical formula above. For alpha=a+bi relatively prime to N in O_K, choose the unique unit u(alpha) in {1,i,-1,-i} with u(alpha)*alpha primary, meaning congruent to 1 modulo 2+2i. Equivalently its real coefficient is odd, imaginary coefficient even and their sum 1 mod4. Put
    epsilon(alpha)=u(alpha)*(34/Norm(alpha)),
where the second factor is the Jacobi symbol (the norm here is positive odd and coprime to 34). Then psi((alpha))=epsilon(alpha)*alpha, and epsilon is a multiplicative finite character, defined modulo f. For the conjugate CM character the unit factor is epsilon(alpha)^(-1). The integer N is prime to p=5.

The degree-five quotient of the ring class group at q is represented by
    lambda(a+bi)=log_6((a+9b)/(a-9b)) mod5,
with 9^2=-1 mod41 and 6 a primitive root. Multiplication by a rational residue or a Gaussian unit does not change this quotient. Every unit modulo N has nonzero numerator and denominator here. Write sigma for the generator of the cyclic quotient, and T=sigma-1.

Let P0 be the N-division point corresponding to Omega_infty/N. Let Z(P) denote E_1^*(z,Lambda) for the corresponding nonzero torsion point P with uniformizing coordinate z. The Eisenstein Fourier identity in HEAT-030, equivalently grouping the Hecke sum by residues alpha modulo N before continuation to the central point, gives the ACTUAL theta coefficients
    b_j(P0)=1/(4N) sum_(alpha in (O_K/N)^*, lambda(alpha)=j)
                        epsilon(alpha)^(-1) Z([alpha]P0).
Indeed the sum over Gaussian generators counts each ideal four times, and in the half-plane of absolute convergence the conjugate Hecke summand is epsilon(alpha)^(-1)*bar(alpha)/Norm(alpha)^s. At s=1 summing the corresponding lattice coset and scaling by N yields Z([alpha]P0)/N after division by Omega_infty. The Euler factors omitted at q are exactly those imposed by the condition prime to N; no primitive correction at a nontrivial ring class character is required because it is ramified at both q-places. The coefficients in the group algebra are the displayed b_j, up to inversion of the labeling and a fixed p-unit if the full real period 2*Omega_infty is used instead. This is the same classical partial L-value formula as in HEAT-030, not the preprint's quaternion identity.

All the torsion in this sum has order prime to p. The algebraic addition calculation in HEAT-030 shows the values Z are integral at p and lie in the unramified torsion coordinate field. More explicitly for a point R of exact order m>2 prime to p, define s_1=0 and recursively add the slopes of [k]R+R for k=1,...,m-2, using the tangent at k=1. The zeta addition identity gives
    Z([j]R)=j Z(R)+s_j,   Z(R)=-s_(m-1)/m,
because [m-1]R=-R and the periodic correction to zeta is additive on arguments. Every denominator is a unit at good reduction: the reduction map is injective on the relevant torsion, and the denominator would otherwise identify [k]R with +/-R. The tangent at a point of order >2 has nonzero reduced y. Also Z([i]R)=-i Z(R), since the lattice is square and the Eisenstein function has weight one. Thus all terms in the displayed finite sum can be calculated directly in the residue field, with no numerical complex L-value evaluation.

### 3. Generator independence and the finite field certificate

We can use ANY generator P of E[N] as a Z[i]/N module, rather than recognize the transcendental choice P0. By good reduction and prime-to-5 torsion comparison, a generator in the reduction lifts to a generator of characteristic-zero torsion under the chosen embedding. For P=[v]P0 with v a unit, the change of variable beta=alpha*v in the finite sum gives
    b_j(P)=epsilon(v)*b_(j+lambda(v))(P0).
Hence the reduced theta element computed with P is epsilon(v)*sigma^(-lambda(v)) times the actual one. The order in T is unchanged because this multiplier is a unit. In particular different nonzero quadratic residues may be obtained for different generators; no numerical identity of normalized coefficients is being inferred from their nonzero status.

The program uses
    k=F_5[z]/(z^80+4*z^16+2).
It certifies irreducibility by verifying z^(5^80)=z and that z^(5^40)-z and z^(5^16)-z are invertible modulo the polynomial (the inverse checks are exact Bezout arithmetic). These are the Rabin irreducibility conditions for the two prime divisors of 80. The reduced equation is y^2=x^3-x, and [i](x,y)=(-x,2y). Arithmetic is exact modular polynomial arithmetic, with Boost cpp_int used only for the large integer exponents and Gaussian projection scalars. No floating-point approximation is used.

The Frobenius endomorphism at the selected embedding on the curve has trace -2 and norm 5. The program identifies the sign of the imaginary coordinate by exact point comparison and verifies on the certified generator
    Fr(P)=[-1-2i]P.
A random-seed point search and Gaussian multiplication by ((-1-2i)^80-1)/N provide candidate generators. Their correctness is checked independently of the search: they lie on the equation, [N]P=0 and [N/rho]P!=0 for each distinct Gaussian prime rho dividing N, namely 1+i,4+i,4-i,5+4i,5-4i. Since the prime-to-p CM torsion is a free rank-one O_K/N module, this proves generation. All tested inverses and Gaussian scalar quotients use exact arithmetic. Random choices affect the candidate search, not the verified generation condition.

The CRT projectors decompose P into P68=[205]P and P41=[2584]P, and the program checks their sum and annihilators. Their respective integral orders are 68 and 41. The grids of values Z([a+bi]P68) and Z([a+bi]P41) are computed by repeated addition, the order-m formula above, and the CM action. The values for the origin are assigned zero solely as a bookkeeping convention for a sum with an identity argument; the origin is never evaluated in the unit-residue sum. Nonzero summands from the two grids have coprime orders, hence their x-coordinates are distinct. Their combination uses the single additional slope Z(R+S)=Z(R)+Z(S)+slope(R,S).

### 4. Frobenius-orbit compression and executed results

The unit group modulo N has cardinality
    8 * 16^2 * 40^2 = 3276800.
Multiplication by pi=-1-2i acts on this group with order 80. The program verifies each orbit has length 80, visits each unit once, checks that epsilon(pi)=1 and lambda(pi)=1, and verifies the total number of units and orbits. The periodic function values are computed by algebraic formulas over the base field, so the reduction satisfies Z([pi]R)=Z(R)^5 on the chosen torsion module. Thus one may accumulate the weighted values for the representative of each orbit in seed bins; iterating Frobenius of the five seed bins then gives exactly the contribution of the full unit group, shifting the bin by lambda(pi) at every iteration. This is an exact compression of the classical finite sum, not sampling. There are 40960 representative evaluations, with all orbit memberships checked.

The compiled C++17 program ran twice with seeds 31 and 47. Initial development had a C++ equality and name-resolution compilation error; corrected before execution. Both final executions of the attached source completed with assertions enabled:
    irreducibility PASS
    generator frob -1,-2
    count 3276800 reps 40960 step 1

In the basis 1,z,...,z^79 of k the output bins were:

    j     seed 31                   seed 47
    0     3+4z^32                   3+2z^16+z^32
    1     4+4z^16+4z^32             3+3z^16+z^32
    2     2+3z^16+4z^32             1+4z^16+z^32
    3     2+2z^16+4z^32             2+z^32
    4     4+z^16+4z^32              1+z^16+z^32

Taking c_k=sum_j binom(j,k) b_j gives exactly c0=c1=0 for both runs, c2=2 for seed 31 and c2=3 for seed 47. The lower coefficients and the nonzero c2 are checked in the actual field, not by inspecting only one arbitrary scalar coordinate. Both outputs certify residual augmentation order r=2. The difference between the two nonzero scalar values is allowed by the explicit generator transformation; we have not identified the torsion generator used in Jaswal's numerical normalization. In particular the calculation is an independent nonvanishing check, not a proof of equality with the previously computed quaternion value 4 in that convention.

For reproducibility use a C++17 compiler and Boost multiprecision headers (no link to a CAS is required):
    g++ -O3 -std=c++17 bsd/heat-tame-direct-theta-check.cpp -o /tmp/heat-tame-direct
    /tmp/heat-tame-direct 31
    /tmp/heat-tame-direct 47
The published blob is byte-identical to the tested source, Git blob 63aebf9e74d06dc5e0f72bf942ed7a01524921cc. Do not compile with NDEBUG if the assertions are required.

### 5. Arithmetic consequence and limits

Both primes 5 and 41 satisfy the tame hypotheses: good reduction, 41 split, 5 divides (41-1)/2, and #E(F_41)=52 prime to 5 (the exact point count was executed in HEAT-029). With the known base rank and central vanishing certificates, HEAT-030 gives r=2 => Sha(E34/Q)[5^infinity]=0 and the p-primary norm kernel, hence the whole p-primary Sha in the tame degree-five field over K, is zero. This uses the published Burungale--Flach rank-zero theorem and the proved norm-kernel reduction in HEAT-030. It does not use either of the new Jaswal assertions. The vanishing at the base was already certified in previous work; we do not claim a new prime of vanishing. The tame field is not the cyclotomic degree-five field of HEAT-026/027.

The actual new certificate is the direct evaluation of the theta element on this fixture, independently of quaternions. The case p=840139 from HEAT-029 is still conditional on the quaternion-to-theta identity. This algorithm by itself has poor asymptotic cost and supplies no uniform nonvanishing theorem. In particular a finite collection of successful tests, even exact ones, does not bound the set of exceptional primes. No new proof of the published CM theorem, full proof-assistant verification, full repository suite, or general BSD proof was performed.

Next useful theoretical task: exploit the Frobenius-trace reduction or compare the classical torsion sum and quaternion expression through an explicit modular/CM identity, rather than expanding an unbounded prime census. Any uniform bound still requires additional arithmetic input.


---

## HEAT-032. Kernel-polynomial compression and scalar trace moments

**Status:** Candidate application — priority pending. Classical kernel and finite-field identities are established. The exact replay is a single actual fixture, not a uniform nonvanishing theorem.

**Origin:** [theory-heat-tame-kernel-traces.md](theory-heat-tame-kernel-traces.md), from 2ed14d1ec29a883e0a2c04042e91abfb8914f9dd.

Continuation of HEAT-031 at 2ed14d1ec29a883e0a2c04042e91abfb8914f9dd. This stage supplies a new exact evaluation of the same actual E34 tame theta element, using a line-kernel formula and an independent JavaScript implementation. It also proves a scalar Artin--Schreier trace formula under explicit Frobenius hypotheses. The test prime is still p=5, for which base primary vanishing was known. No uniform nonvanishing or high-prime certificate is claimed.

### 1. Scope and established inputs

Keep E_D:y^2=x^3-D^2*x over K=Q(i) with positive even squarefree D, the good test prime p>=5 and admissible split q of HEAT-030. Let f be an integer conductor modulus for the CM character, prime to p and q, and N=fq. The genuine residual theta expression of HEAT-031 is the input, in the same fixed period convention:
    b_j(P)=1/(4N) sum_(alpha in (O_K/N)^*, lambda(alpha)=j)
                        epsilon(alpha)^(-1) Z([alpha]P).
Here P generates E[N] as an O_K/(N)-module, Z is the periodic Eisenstein value E_1^*, epsilon is the finite unit character of the primary-generator formula, and lambda is the projection onto the degree-p ring-class quotient at q. The dependence on an arbitrary generator is exactly the unit/translation ambiguity proved in HEAT-031; residual order is unaffected. No identification with Jaswal's quaternion expression is assumed. The explicit epsilon, f=68, and lambda for D=34,q=41 are as in HEAT-031, not asserted for arbitrary twists without checking their conductor and character. For the general algebra below only the conductor support, the CM unit relation and the stated finite-group quotient are needed.

Literature checked in this turn, 2026-12-09: NIST Digital Library of Mathematical Functions, https://dlmf.nist.gov/23.10, equations 23.10.1--2, actual HTML lines 40--65, gives the Weierstrass addition formulas. The indexed abstract of Miret, Moreno and Rio, Generalization of Velu's formulae for isogenies between elliptic curves, Publ. Mat. extra (2007), 147--163, https://ddd.uab.cat/pub/pubmat/pubmat_a2007vEXTRA/pubmat_a2007vextrap147.pdf, discusses the standard kernel-point power-sum approach; no full PDF was opened or analyzed here. The classical special-value formula, torsion integrality and CM reciprocity are inherited from the source-checked HEAT-030/031 arguments, not independently re-established in this stage. Kernel polynomials, batch inversion, finite-field traces and Artin--Schreier theory are standard. No exhaustive literature or independent specialist audit. The candidate contribution is the specialized compression of this theta sum and scalar-moment formula, with a second implementation on the actual fixture; priority pending, not a worldwide originality claim.

### 2. Kernel-polynomial identity removes the q-torsion Eisenstein values

Let S be a nonzero torsion point of order prime to pq, and let H be a cyclic subgroup of E[q] of order q. The two orders are coprime, so S+R is never the origin for R in H. Also x(S) differs from x(R) for every nonzero R in H, both before and after reduction at p: equality would identify S with R or -R, which is impossible by the good-reduction injectivity on prime-to-p torsion. Let
    h_H(X)=product_(pairs {R,-R} in H minus {O}) (X-x(R)).
This is the usual monic kernel polynomial of degree (q-1)/2. Work initially in characteristic zero with the specified differential; all the torsion values and denominators are integral at p by HEAT-030. The periodic linear correction to Weierstrass zeta is additive, so its addition identity gives
    Z(S+R)=Z(S)+Z(R)+(y(R)-y(S))/(x(R)-x(S)).
The terms Z(R) cancel under R -> -R by oddness. For each unordered pair the sum of the two slopes is
    (y(R)-y(S))/(x(R)-x(S))
      +(-y(R)-y(S))/(x(R)-x(S))
        =2y(S)/(x(S)-x(R)).
Thus the exact identity, before reduction, is
    sum_(R in H minus {O}) Z(S+R)
       =(q-1)Z(S)+2y(S) h'_H(x(S))/h_H(x(S)).           (1)
The rational function evaluation can be done without constructing h_H as a polynomial, by summing the reciprocals of its linear factors. Since p divides q-1 for admissible q, the first term of (1) vanishes after reduction at p. The compressed sum is
    K(S,H)=2y(S) h'_H(x(S))/h_H(x(S))                  (2)
in the actual residue field. In particular NO computation of Z on q-torsion or on the conductor-torsion part is required for this residual formula. This identity is a direct consequence of addition and is not a new general isogeny theory.

The CRT decomposition of the torsion generator P gives P_f+P_q=P, with P_f and P_q generating their respective CM torsion modules. The decomposition of the unit alpha modulo N is a pair alpha_f in (O_K/f)^* and alpha_q in (O_K/q)^*. The conductor part determines epsilon(alpha), while the q-part determines lambda. In the split q-torsion plane, alpha_q ranging over units gives the complement of the two coordinate axes; its nonzero elements partition into the q-1 non-axis one-dimensional F_q subspaces H, each of size q-1 after removal of the origin. Here F_q is the coefficient field of the abstract q-torsion module, not the characteristic-p coordinate field. The character lambda on the split coordinate ratio is invariant under multiplication by a nonzero rational scalar modulo q, hence constant on each of these lines. Summing over a line gives exactly (2) with S=[alpha_f]P_f. Therefore the genuine residual coefficients become
    b_j=1/(4N) sum_(alpha_f,H, lambda(H)=j)
                       epsilon(alpha_f)^(-1) K(S,H).    (3)
This is an exact grouping of the original HEAT-031 sum, not sampling or an approximation to complex values. Batch inversion of the (q-1)/2 nonzero factors x(S)-x(R) needs just one field inversion and O(q) multiplications per pair. For example compute prefix products, invert the total product, and walk backwards to recover each reciprocal. No claim of sublinear total complexity in q is made: the kernel roots still need to be obtained.

### 3. Combined Gaussian-unit and Frobenius compression

The diagonal action of any Gaussian unit v on (alpha_f,H) does not change lambda, since its split coordinate ratio is 1 or -1 and p is odd. The finite character satisfies epsilon(v alpha_f)=v^(-1) epsilon(alpha_f), because the Hecke value on a principal ideal is unchanged by changing its generator by v. The Eisenstein values satisfy Z([v]T)=v^(-1) Z(T); equivalently this follows for (2) from x([i]T)=-x(T), y([i]T)=i y(T) and the transformation of the kernel roots. Thus epsilon(alpha_f)^(-1) K(S,H) is invariant under the diagonal unit action. It is legitimate to quotient these pairs by the unit action, keeping the orbit multiplicity.

In a split good test-prime setting in which the CM Frobenius is pi, assume its chosen scalar satisfies epsilon(pi)=1 (as in the fixture), and let h=lambda(pi) in F_p. If the torsion is realized over k=F_(p^d), Frobenius permutes the pairs, shifts lambda by h and sends the weighted value to its p-th power. If the action of <Frob, units> on a set of pairs is free of size 4d, then taking one representative per such orbit and multiplying its complete Frobenius contribution by 4 counts that orbit exactly. For nonfree orbits one must instead account for stabilizers, not blindly multiply by 4d. The special formula below requires this freeness and h!=0; it is not assumed for inert p or arbitrary q.

For the actual (D,p,q)=(34,5,41) and f=68, the earlier field k=F_5[z]/(z^80+4z^16+2) has d=80, pi=-1-2i and h=1. There are exactly 2048 conductor units and 40 q-lines. The number of pairs is 81920, representing 81920*40=3276800 original residues. The combined action is free: the companion program checks all 320 distinct pairs in every orbit, all orbit closures, and coverage of the entire pair set. Equivalently a Frobenius power acts as a Gaussian unit on the conductor generator and as the same unit up to rational scalar on a q-line only for the identity among the 80 powers and four units. The resulting number of representative pairs is 256. The prior direct HEAT-031 algorithm evaluated 40960 representatives of Frobenius orbits of individual residues. Each new pair evaluation needs 20 denominators, so there are 5120 denominator factors in the main kernel summation, plus auxiliary grid and generator costs and four independent direct slope-sum checks. There are 256 batch inversions in that main summation. The count 160-fold concerns representative OBJECTS, not an asserted measured speedup. It reduces the main number of denominator factors eight-fold; no runtime comparison or asymptotic uniform bound is claimed.

### 4. Scalar moments by an Artin--Schreier trace

Let s_j be the sum of weighted kernel evaluations at representatives of label j, before the unit multiplicity and normalization. Under the freeness hypotheses in Section 3, the reduced coefficients are
    b_j=N^(-1) sum_(j0,k with j0+k*h=j mod p) Frob^k(s_j0),
with 0<=k<d. The factor 4 of the Gaussian units has canceled the denominator 4 in (3). Assume h!=0; then p divides d, since a full Frobenius orbit fixes the label. There exists u in k with u^p-u=h: the image of Frob-1 is the trace-zero hyperplane, and the trace of h to F_p is d*h=0. One can choose u in F_(p^p) inside k. For every integer r>=0 define the scalar
    T_r=N^(-1) sum_(j0) Tr_(k/F_p)((u+j0)^r s_j0).
Let M_r=sum_j j^r b_j be ordinary power moments, with the exponent-zero convention j^0=1 even at j=0. Expanding the trace using Frob^k(u)=u+k*h gives the exact triangular identity
    T_r=sum_(a=0)^r binom(r,a) u^(r-a) M_a.             (4)
Indeed each trace term has the factor (u+j0+k*h)^r and the indicated Frobenius conjugate of s_j0. The left side is a scalar in F_p. Consequently T_0=T_1=...=T_(r-1)=0 if and only if the corresponding M's vanish, and in that situation T_r=M_r. For 0<=r<p the coefficient c_r in the expansion in T=sigma-1 of sum_j b_j sigma^j is sum_j binom(j,r) b_j; the polynomial binom(j,r) has leading coefficient 1/r!. Therefore the first nonzero scalar trace moment of order r gives the first nonzero augmentation coefficient c_r=T_r/r!. In particular, if T_0=T_1=0, then
    c_2=T_2/2.                                          (5)
One may certify nonvanishing by three scalar traces, without storing or reconstructing the p bins as field elements. This formula does not remove the need to find the representative sums or compute in the torsion field. At the example's field, u=2 z^16 satisfies u^5-u=1 by the defining polynomial, verified directly. The program computes both the full reconstructed bins and the three scalar traces, and checks their agreement. No assumption of the vanishing of the first two moments is made in implementing the check.

A related equivalent description is useful for diagnosing the required field data: since b_(j+h)=Frob(b_j), b_0 is fixed by Frob^p and belongs to F_(p^p). After choosing a root v with v^p-v=1, F_(p^p)=F_p[v], with the Frobenius acting by v->v+1. If h=1, the generating-function identity sum_(j=0)^(p-1) binom(j,r) X^j=(-1)^r X^r (X-1)^(p-1-r) shows c_r=(-1)^r Frob^r (Frob-1)^(p-1-r) b_0. Thus residual order r equals p-1 minus the degree of the polynomial representing b_0 in v, when b_0 is nonzero. This is just finite difference theory, since differences lower degree by one with nonzero leading multiplier for degrees <p. This provides a second characterization of the nonvanishing but does not prove that the degree is p-3 uniformly.

### 5. Executed independent finite-field replay

The standalone JavaScript companion implements exact F_5^80 polynomial arithmetic, Rabin irreducibility checks, polynomial Euclidean inversion, Tonelli--Shanks with checked square roots, exact elliptic group operations, Gaussian CM projection and generation checks, the kernel grouping (3), combined orbits and the trace moments (4). It does not import the previous C++ executable or its output. It uses the same mathematically chosen field polynomial and conductor data, and a different deterministic generator search. Its generator is verified by annihilation by N and nonannihilation by N/rho for each Gaussian prime dividing N. It uses coordinate grids of the f- and q-torsion, not a polynomial of degree N^2. The reduction of the field polynomial is exact; only integer arithmetic within safe ranges is used, with BigInt for large exponents. The trace evaluations operate in the full certified finite field.

Actual executed results (basis 1,z,...,z^79):
    reps=256, pairs=81920, original unit residues=3276800
    kernel roots per representative=20
    b0 = 2+2z^16+2z^32
    b1 = 1+4z^16+2z^32
    b2 = 1+z^16+2z^32
    b3 = 2+3z^16+2z^32
    b4 = 4+2z^32
    c0=0, c1=0, c2=1
    T0=0, T1=0, T2=2.
809303 exact assertions PASS, including many Euclidean arithmetic and orbit coverage assertions. Four representative kernel sums were independently compared with all 40 direct signed-point slopes. The c2 difference from earlier C++ values 2 and 3 is allowed by the different torsion generator, as proved in HEAT-031; no absolute normalization equality with Jaswal's quaternion value is claimed. The augmentation order is exactly 2 in every run.

The exact calculation is new relative to the prior code and uses the genuine classical CM sum. It confirms the HEAT-030 sufficient criterion for this small actual example, including the already known base 5-primary vanishing and the tame degree-five field conclusion. It does NOT certify the high prime 840139, prove the quaternion identity, or verify its claimed range. The full repository test suite and an independent formal proof audit have not been run.

### 6. Handoff and next genuine bottleneck

- HEAT-032 is registered in ORIGINAL-PROOFS.md as candidate application, priority pending; established Weierstrass, kernel-polynomial and trace theory are excluded from novelty.
- The scalar traces remove a costly explicit reconstruction but still depend on genuine field sums. The q-line kernels, conductor-unit sum and possibly large residue-field degrees remain. The next useful goal is a uniform arithmetic identity linking those scalar traces to a fixed nonzero invariant, or a provable comparison with the quaternion formula. A new small-prime replay alone cannot provide the missing uniform nonvanishing.
- No new theorem of general BSD, absolute leading-term comparison, or full Sha finiteness is asserted.


---

## HEAT-033. Actual tame pairing and logarithm-free comparison

**Status:** Candidate specialized deduction — priority pending. Standard division polynomials and finite-field arithmetic are established. The comparison uses the unverified quaternion-to-theta formula and does not prove a uniform scalar identity.

**Origin:** [theory-heat-tame-pairing-comparison.md](theory-heat-tame-pairing-comparison.md), from f2ad9373fa0d6e3f9e990e5284fe8ee126346dad.

Continuation of HEAT-032 at f2ad9373fa0d6e3f9e990e5284fe8ee126346dad. This note develops a separate arithmetic computation of the point-pairing appearing in Jaswal's proposed comparison. It reproduces its predicted scalar for 22 configurations, including the large prime outside the paper's stated range. The comparison to the quaternion model remains conditional on its unverified theta identity. We do not prove the derived-height factorization, the uniform nonvanishing, or absolute BSD.

### 1. Scope and source verification

Use E=E34:y^2=x^3-1156*x, K=Q(i) and the two explicit rational points P1=(-16,120), P2=(-2,48), in the order used in Jaswal's example. Keep the inherited rank and central-vanishing certificates of HEAT-030 and the actual theta construction of HEAT-031/032. This note verifies the explicit point calculations; it does not redo the integral global Mordell--Weil basis proof.

Sources actually consulted 2026-12-09:
- Manvir Jaswal, Tame theta elements and the Tate--Shafarevich group of congruent number curves of rank two, https://hexagonmath.org/pdf/2612.00903v1 and https://manvirjaswal.github.io/papers/congruent-rank-two/. Direct PDF opening and HTML find failed. Indexed text of the introduction, Definition 4.1 on printed p.25, equation (4.1) on p.26, and the example on p.35 were retrieved through searches. We do not claim a fresh full-page visual PDF audit. These give the pairing formula and the predicted value C_34,p=1/2. The deposit record https://hexagonmath.org/2612.00903v1 explicitly declares primarily AI-generated text and no human checking/understanding of the contribution. Earlier project notes mention computational checks reported by the author; that is not evidence of independent human mathematical review. Treat the theoretical claims of this fresh preprint as unverified. In particular neither Theorem 1.1 nor Theorem 8.2 is invoked as an established theorem.
- Classical division polynomial recurrence: MIT 18.783 Elliptic Curves, Fall 2025, Lecture 5, p.16, https://ocw.mit.edu/courses/18-783-elliptic-curves-fall-2025/mit18_783_f25_lec_s_05.pdf#page=16, indexed excerpt retrieved. See also Washington, Elliptic Curves: Number Theory and Cryptography, Section 3.2, Lemma 3.3, indexed excerpt. These are standard recurrences, not new mathematics. No external PDF was directly opened in this turn.
- The independent theta sufficiency argument of HEAT-030 uses established rank-zero CM BSD. HEAT-029's quaternion computation assumes the identification of its finite sum with the true theta moment, while HEAT-031/032 evaluate the true theta on a single fixture up to generator unit. These are DIFFERENT data sources. Do not equate the latter normalized nonzero residue with the exact coefficient in Jaswal's chosen convention merely because both are nonzero.

The candidate contribution is the specialized exact implementation including all formal-reduction cases, the explicit logarithm-free comparison and its multi-q replay, not an originality claim for division polynomial or discrete-log algorithms. No exhaustive priority or independent specialist audit.

### 2. Reduce the point-pairing to two explicit Gaussian points

Put X1=[i][2]P1, X2=[2]P2, Xplus=X1+X2, Xminus=-X1+X2. Conjugation exchanges Xplus and Xminus. Definition 4.1 uses d_X generating the square root of the denominator ideal of x(X). Over the PID Z[i] it can be computed without factoring: if x=a/b and y=c/d are individually reduced Gaussian fractions, then at any prime where x is nonintegral, v(b)=2h and v(d)=3h by the integral Weierstrass equation, and both are zero otherwise. Hence d/b generates that square-root ideal. The exact Gaussian Euclidean implementation verifies this by comparing (d/b)^2 with b up to a unit. The points are computed from the displayed P1,P2 by exact group addition, not supplied by an approximate calculation.

For Xplus the replay gives a generator dplus=-4740-8436i; use dminus=conjugate(dplus). The x-coordinate of Xplus is
    (711449375-1891243200i)/(-48698496+79973280i),
and its y-coordinate is
    (-114489383611680-6554694894895i)/(905485461120+31747165056i).
The companion verifies the curve equation and the conjugate coordinate identities. These are rational Gaussian fractions, not numerical approximations.

Let q be admissible, b a square root of -1 modulo q specifying the prime lambda, and g a primitive root of F_q^*. Let Nq=#E(F_q), p>=5 and p not divide Nq. Write Y(X) for the unique local p-division of X. For the two points whose x-coordinate reduces to a finite point at lambda, reduce X, compute Ybar=[p^(-1) mod Nq] Xbar in E(F_q), and set
    U(X)=Psi_p(Ybar)/d_X mod lambda.
The division polynomial is nonzero at Ybar because p not divide Nq and Ybar!=O; denominator d_X is a unit. Equation (4.1) then gives
    4 j_q = log_g(U(Xplus)/U(Xminus)) mod p.
The same equation applies at a formal point with the alternative computation of U below. The equality is a calculation of the explicit point expression defined in the source; it does not assert the source's claimed identification with a derived height.

### 3. Formal-reduction case: no p-adic precision loop is necessary

At lambda suppose X reduces to O, so z_X=-x(X)/y(X) has valuation h=v(d_X)>0. Good reduction and q!=p imply [p](z)=p z+O(z^2) and the formal group inverse gives z_Y=z_X/p times a principal unit. The division polynomial normalization (leading coefficient p at the origin) implies
    Psi_p(Y)=p*z_Y^(1-p^2) times a principal unit.
It follows that
    Psi_p(Y)/d_X = (z_X/d_X) * (p/z_X)^(p^2) times a principal unit.
Both principal units reduce to 1 after normalization of valuation, and the second displayed factor is a p-th power. The valuation of the whole expression is a multiple of p, as required by the source's tame logarithm. Thus its logarithm modulo p is exactly the logarithm of the unit z_X/d_X. We may set
    U(X)= (z_X/d_X) mod lambda
instead of evaluating Psi_p in a q-adic extension. The factor involving the uniformizer q disappears modulo p even when d_X has positive valuation. This proves the branch used for q=89 and q=281 in the actual replay. The first development run failed on an attempted inverse at a formal point; this local formula fixes the issue without dropping the case.

All choices of generators for denominator ideals affect the unit by a Gaussian unit, killed by the logarithm since p is odd and p divides q-1. Thus the comparison is well defined.

### 4. Efficient evaluation of Psi_p and verification without a discrete logarithm

Use the usual recursion on E:y^2=x^3+A*x, with A=-1156. At a finite point Y with y!=0 initialize Psi_0=0,Psi_1=1,Psi_2=2y,Psi_3=3x^4+6A*x^2-A^2,Psi_4=4y*(x^6+5A*x^4-5A^2*x^2-A^3). For m>=2 in the odd case and m>=3 in the even case,
    Psi_(2m+1)=Psi_(m+2)*Psi_m^3-Psi_(m-1)*Psi_(m+1)^3,
    Psi_(2m)=Psi_m/(2y)*(Psi_(m+2)*Psi_(m-1)^2-Psi_(m-2)*Psi_(m+1)^2).
At each recursion level every requested index lies in an interval of bounded length: the child indices lie between floor(a/2)-2 and floor(b/2)+2 for a parent interval [a,b]. Starting at a single index, the width is bounded by an absolute constant (for example 10). All non-base indices decrease and the maximum decreases geometrically up to an additive constant. Memoization therefore uses O(log p) distinct index evaluations, not a polynomial of degree (p^2-1)/2. Arithmetic here is in F_q, after the point count and p-division of the point. In the actual large fixture only 126 non-base evaluations are required per point.

For y=0 use the separate identity
    Psi_(2m+1)(Y)=(-1)^m*(3x^2+A)^(m(m+1)).
Indeed all even division polynomials vanish there, Psi_1=1 and Psi_3=-(3x^2+A)^2 since x^3+A*x=0. Substituting these into the odd recursion proves the identity by induction (only one of the two terms is nonzero); the exponents and signs agree for both parities of m. The derivative 3x^2+A is nonzero at a smooth nonzero two-torsion point. This branch is included for completeness but the 22 selected fixtures do not use it.

For the comparison define W=U(Xplus)/U(Xminus), G=g^((q-1)/p) and V=W^((q-1)/p). Then G has exact order p and V=G^(4 j_q). Thus j_q!=0 is equivalent to V!=1, no discrete logarithm required. More generally let M be a proposed coefficient of T^2 of the actual theta in the source's normalization, and c a proposed nonzero scalar in F_p. The comparison
    M=-c*Nq*j_q^2 mod p
is equivalent to the following purely modular check:
    s=-M/(c*Nq) mod p;
    find a square root a of s in F_p (fail if no root);
    V equals G^(4a) or G^(-4a).
Proof: squaring in F_p has exactly the roots +/-a (with the single root zero when s=0); the exponent map F_p-><G> is injective, and 4 is invertible. This check also works if both sides are zero and does not divide by j_q. For c=1/2 it uses s=-2M/Nq. After the local point count and given M, modular exponentiation and finite-field square root suffice; no enumeration of all p-th roots and no discrete log is needed. The replay nevertheless recovers j_q independently with baby-step giant-step and verifies this equivalence in every configuration. The search for a nonsquare in Tonelli--Shanks is not claimed to have a uniform deterministic polylogarithmic bound.

This is an efficient certificate of a PROPOSED numerical comparison at one pair (p,q). It cannot compute M from the rational points without assuming the very comparison being tested. In particular it must not be used to replace an independent theta computation by its conjectural value in a Sha certificate.

### 5. Executed exact comparisons, including multiple conductors

We replayed the quaternion summation of HEAT-029 for every admissible q<600 at p=5,7,11,13, plus the pair p=840139,q=3360557. The finite code is included, adapted from the earlier repository implementation. It verifies primality by trial division, exact point counts, projective-line coverage, and primitive-root logs. We then compute j_q using the independent Gaussian point and division polynomial method above. Define C_model=-M_quaternion/(Nq*j_q^2) when j_q!=0. The arithmetic comparison of C_model with 1/2 does NOT rely on the unproved assertion that it equals the genuine C_34,p of the source. It is an exact agreement of two separate finite expressions.

    p | q | Nq | j_q | M_quaternion | C_model | local branches
    5 | 41 | 52 | 4 | 4 | 3 | affine/affine
    5 | 61 | 72 | 4 | 4 | 3 | affine/affine
    5 | 241 | 212 | 3 | 1 | 3 | affine/affine
    5 | 281 | 272 | 2 | 1 | 3 | formal/affine
    5 | 401 | 404 | 1 | 3 | 3 | affine/affine
    5 | 421 | 452 | 2 | 1 | 3 | affine/affine
    5 | 541 | 584 | 4 | 3 | 3 | affine/affine
    7 | 29 | 40 | 1 | 1 | 4 | affine/affine
    7 | 113 | 100 | 6 | 6 | 4 | affine/affine
    7 | 197 | 200 | 1 | 5 | 4 | affine/affine
    7 | 281 | 272 | 2 | 2 | 4 | formal/affine
    7 | 337 | 356 | 1 | 4 | 4 | affine/affine
    7 | 421 | 452 | 1 | 5 | 4 | affine/affine
    7 | 449 | 436 | 3 | 5 | 4 | affine/affine
    11 | 89 | 80 | 10 | 4 | 6 | formal/affine
    11 | 353 | 320 | 8 | 1 | 6 | affine/affine
    11 | 397 | 360 | 10 | 7 | 6 | affine/affine
    13 | 53 | 68 | 1 | 5 | 7 | affine/affine
    13 | 157 | 180 | 12 | 1 | 7 | affine/affine
    13 | 313 | 340 | 4 | 10 | 7 | affine/affine
    13 | 521 | 500 | 9 | 4 | 7 | affine/affine
    840139 | 3360557 | 3364040 | 386990 | 833016 | 420070 | affine/affine

All 22 configurations have j_q nonzero and give C_model=1/2 in F_p. In the large fixture this is 420070; j_q=386990, M_quaternion=833016 and Nq=3364040. The previously published p=5,q=41 example j_q=4 is reproduced. Other conductors for the same p agree, and the comparison includes three formal-reduction rows. 2554 exact assertions in the point/comparison routine PASS, besides the quaternion replay's primality and coverage assertions. No floating-point approximation of an L-value is used; modular arithmetic for the pairing uses BigInt. The count 126 concerns non-base recursion evaluations, not the entire computation of M.

We do not claim that these residues prove Theorem 1.1, the quaternion identity, the density theorem, or the preprint's entire range. In particular the p=840139 Sha conclusion of HEAT-029 remains conditional on the quaternion-to-actual-theta identification. The actual theta nonvanishing at p=5 was independently computed in HEAT-031/032 and does not depend on these comparisons.

### 6. Uniform problem and handoff

The computations give concrete evidence for a fixed scalar 1/2 and an exact candidate comparison to target. To conclude uniform nonvanishing one needs a mathematical identity relating the true scalar trace T2 of HEAT-032 to this independently defined point-pairing expression and the FIXED normalization, plus existence of a suitable q with nonzero pairing for every relevant p. The existing preprint proposes such a factorization with an unknown C_p and explicitly leaves its arithmetic value open. A finite list of matches cannot establish that the C_p are reductions of 1/2, or even of some nonzero rational number. An independent proof would need to control the CM theta coefficient rather than infer it from the candidate equality. Also, the original all-prime finiteness problem includes any bad-prime exceptions; this note supplies no new unconditional primary vanishing at a previously unresolved prime.

HEAT-033 records a specialized arithmetic implementation and log-free verification lemma; priority pending. No new proof of the existing CM rank-zero theorem, uniform-support theorem, absolute rank-two BSD formula, full base Sha finiteness, full repository suite, or proof-assistant verification. Next target: a genuine reciprocity or determinant identity that identifies the independently computed scalar trace and pairing, with normalization controlled, instead of enlarging the finite list.


---

## HEAT-034. Minimal tame radical fields and joint independence

**Status:** Source audit and candidate specialized joint-independence deduction — priority pending. The single-prime pairing-density argument already appears in Jaswal, Theorem 4.2. The analytic comparison and general BSD remain open.

**Origin:** [theory-heat-tame-joint-radical-density.md](theory-heat-tame-joint-radical-density.md), from 7d7b0c09ea6e03ac83922807022f51b16c6aca75.

Continuation of HEAT-033 at 7d7b0c09ea6e03ac83922807022f51b16c6aca75. This note audits the pairing-density argument of Jaswal and adds a specialized joint-independence deduction for the fields generated by a SINGLE ratio radical. The single-prime density is already Theorem 4.2 of the preprint and is not claimed as original. The new project target here is simultaneous witnesses at any finite set of good test primes, not a proof of the unknown uniform scalar C_(34,p).

### 1. Scope and source audit

Let K=Q(i), E=E_D:y^2=x^3-D^2*x over Q, and let P1,P2 be two rational points whose classes in E(Q)/pE(Q) are independent at each prime p in a fixed finite set S of good primes p>=5. In particular use the rank-two curve E34 and the basis points (-16,120),(-2,48) of HEAT-033. The earlier global-basis proof for E34 gives the basis (306/8,6936/64),(850/9,69360/81). These are, in the respective order, the negatives of P2+(−34,0), P1+(−34,0): the addition formula for the rational 2-torsion point with x=-34 has x'=-34+2312/(x+34) and y'=-2312*y/(x+34)^2. Thus the HEAT-033 points also form a free integral basis, so all good odd p meet the independence premise. This uses the inherited global-basis result; no new rank or saturation search. For E210 we only assert the theorem at primes with the indicated independence premise. No assumption of Sha finiteness or analytic rank is needed for the field construction.

Actual literature checked on 2026-12-09:
- Manvir Jaswal, Tame theta elements and the Tate--Shafarevich group of congruent number curves of rank two, https://hexagonmath.org/pdf/2612.00903v1#page=27. The PDF was successfully opened by this page URL (the bare PDF URL initially failed). Visually inspected PDF page indices 25,26,27 (printed pp.26--28), especially (4.1),(4.2), the proof of Theorem 4.2 and the start of Theorem 4.3. The original paper ALREADY proves the single-prime density by a commutator argument using radicals of individual division-polynomial values. Our reconstructed argument below is an audit/alternative formulation of that argument using the ratio radical and the classical Weil pairing. Do not list the single-prime existence result as an original theorem. The preprint is recent and its other difficult assertions (derived-height comparison, Fitting-ideal formula, quaternion identity, scalar identification) are not assumed as verified here.
- J. E. Cremona et al., Explicit n-descent on elliptic curves, indexed text p.12, https://mathe2.uni-bayreuth.de/stoll/papers/paperI-01-03-06.pdf#page=12; Damien Robert, Fast pairings via biextensions and cubical arithmetic, indexed Example 2.1, https://www.math.u-bordeaux.fr/~damienrobert/pro/publications/articles/biextensions.pdf#page=11. These give the theta-group commutator as the Weil pairing, including the sign-convention issue. Indexed excerpts only, not a claim of fresh full PDF inspection. The standard formal-group height statements used below were already used in HEAT-026. The split-Cartan and ordinary Kummer calculations in the earlier notes theory-rank-two-joint-kummer-density.md and theory-rank-two-adelic-kummer-independence.md supply the earlier project context.
- Chebotarev in its natural-density form: Lenstra, The Chebotarev Density Theorem, indexed Theorem 3.1 p.3, https://websites.math.leidenuniv.nl/algebra/Lenstra-Chebotarev.pdf#page=3. Standard theorem, not a new analytic estimate. No new effective bound for witness primes is asserted.
- No exhaustive literature priority audit. The candidate specialized extension is the normal generation, disjointness and finite-set joint-density calculation for the ratio radical fields (including inert test primes), not a claim that theta groups, Chebotarev, or single-prime pairing nonvanishing are new.

### 2. Full mod-p CM Kummer image, including inert p

Put V=E[p], R=O_K/p O_K, T=R^*, F0=K(V). V is free of rank one over R by CM. All CM endomorphisms are defined over K, so the linear image is contained in T. At split p the two ordinary inertia groups at the primes above p generate both factors of T=(F_p^*)^2, as proved in the earlier split-Cartan note (connected character cyclotomic, etale character unramified, and complex conjugation exchanges the two coordinates).

For inert p, K_p is the unramified quadratic extension of Q_p and the good reduction is supersingular (the CM Frobenius trace over Q is zero at inert primes). All geometric p-torsion reduces to the identity and lies in the formal group. Its height is two. In an integral formal parameter, the [p] series has linear term pT, coefficients divisible by p in degrees 2 through p^2-1, and unit coefficient in degree p^2. The remaining coefficients are integral. For a nonzero p-torsion parameter of positive valuation w, the linear and degree-p^2 terms must tie for the minimum: if w<1/(p^2-1) the latter is uniquely smallest, whereas if w>1/(p^2-1) the former is uniquely smallest. Thus w=1/(p^2-1). The ramification index of a field containing such a point is divisible by p^2-1. But the full local torsion Galois image embeds in T=F_(p^2)^*, of order p^2-1. Therefore the inertia image is the whole T. This is the usual elementary CM good supersingular inertia argument. In either case Gal(F0/K)=T, and the inertia groups above the test prime generate it. Its order is prime to p.

Use X1=[2i]P1, X2=[2]P2, Xplus=X1+X2, Xminus=-X1+X2, as in HEAT-033. They form an R-basis of their generated mod-p subgroup over K: conjugation plus/minus projections, valid at odd p, show P1,P2,iP1,iP2 independent in E(K)/pE(K), using restriction/trace to Q. Multiplication by 2i and 2 is invertible modulo p. Fix division points Y1,Y2 with pYj=Xj and let M=F0(Y1,Y2). This is Galois over K and Q, because conjugation sends X1 to -X1 and fixes X2. The translation image Gal(M/F0) is an additive T-stable subspace of V^2. At inert p it is R-linear, since nonzero scalars span the field R. At split p it splits into the two coordinate subspaces by the two coordinate scalar actions. If the image were proper, an R-linear functional nonzero on at least one component would annihilate it. Its coefficients, lifted to O_K, then give a nontrivial combination of X1,X2 divisible by p over F0, hence over K by trace since [F0:K] is prime to p. This contradicts independence. Thus
    Gal(M/F0)=V^2,   Gal(M/K)=V^2 semidirect T.
The latter equality is the full affine image (all translations occur above every linear element).

### 3. A single ratio radical suffices, and its extension degree is exactly p

Let Psi_p be the usual odd-index division polynomial, an even function with simple zeros at the nonidentity p-torsion and pole of order p^2-1 at O. For t in V there is a function Lambda_t in F0(E)^* with
    Lambda_t(W)^p = Psi_p(W+t)/Psi_p(W).
For t=0 take 1. Otherwise the quotient has divisor p^2((O)-(-t)); the divisor p((O)-(-t)) is principal. A function with that divisor can be uniquely normalized by value -1 at the nonzero point -t/2 (not a zero or pole). At this point the ratio of the two Psi_p values has removable singularity with value -1, by simple zeros and evenness of Psi_p. Therefore the normalized function has the asserted p-th power and is defined over F0 by descent of the divisor and normalization. This is exactly the translate lemma in Jaswal (4.2), rechecked here. Its commutator identity
    Lambda_t(W) Lambda_s(W+t) /
       (Lambda_s(W) Lambda_t(W+s))
is a constant in mu_p equal, up to a common convention of inversion, to the Weil pairing e_p(t,s), by the classical degree-p theta group. In particular it is nondegenerate. In the rest of the proof a common sign of the alternating form is immaterial.

Let dplus,dminus be Gaussian denominator-root generators for Xplus,Xminus as in HEAT-033, chosen conjugate. Put Yplus=Y1+Y2, Yminus=-Y1+Y2 and
    W = Psi_p(Yplus) dminus / (Psi_p(Yminus) dplus).
All values are nonzero and finite, since the base points are nontorsion by independence. Adjoin just one radical:
    F_p = M(rho), rho^p=W.
Here F_p denotes a number field indexed by the test prime; finite fields are written mathbb F_p. The field M contains mu_p. Changing Y1,Y2 by p-torsion multiplies W by a p-th power in M, via the translate identity. Therefore F_p is normal over K. Under complex conjugation the plus and minus points are exchanged up to translations, and the denominators are exchanged, so W is sent to its inverse times a p-th power in M. Thus F_p is Galois over Q also. Changing division points and denominator generators does not change it: Gaussian units are p-th powers when p is odd.

We prove [F_p:M]=p, rather than only an upper bound or an unspecified larger radical extension. For translations x=(u,v) and y=(s,t) of Y1,Y2, the commutator of arbitrary lifts to F_p/M's larger group over F0 fixes M. Applying the translate identity to rho, each lift multiplies it by a constant p-th root of unity times the ratio of the corresponding Lambda functions at Yplus,Yminus. Since lifts of translations fix F0, these constants cancel from the commutator. Its action on rho is multiplication by
    e_p(u+v,s+t) / e_p(-u+v,-s+t)
      = e_p(u,t)^2 e_p(v,s)^2,
up to common inversion, by bilinearity. Choose x=(u,0), y=(0,t) with e_p(u,t) primitive. As p is odd, this multiplier is nontrivial. If rho were already in M, translations would commute on it, a contradiction. Hence the radical extension has degree exactly p. In particular
    [F_p:K] = p^5 * |T|.
The displayed cross-commutator is a nondegenerate alternating form on V^2 (test against each of the two independent slots). The kernel Gal(F_p/M)=mu_p is central in Gal(F_p/F0). No presentation or exponent claim for the entire nonabelian group is needed. This is a more economical field for the ratio than adjoining all the separate individual radicals; the commutator argument itself is known from the source.

### 4. Good-prime ramification and normal generation

At any good place w of E with residue characteristic r different from p, the prime-to-r torsion and the p-division points of K-rational points are unramified. One direct proof is that inertia acts trivially on reductions, while multiplication by p is invertible on the formal group, so differences of inertial conjugates that are p-torsion must vanish. This proves M unramified at w.

Check the additional radical, rather than assume that all Kummer radicals are unramified. Work over an unramified extension containing the torsion and division points at w. For X=Xplus or Xminus let d_X generate its denominator-root ideal. If X has nonidentity reduction, every p-division Y of X reduces to a point outside the p-torsion; Psi_p(Y) is a unit and d_X is a unit. If X reduces to O, take its unique formal p-division Y (multiplication by p is an automorphism of the formal group) before using any translated division point. The parameter z_Y has the same positive valuation h as z_X, because p is a unit. The leading term of Psi_p near O is p z^(1-p^2) times a unit; thus v(Psi_p(Y)/d_X)=(1-p^2)h-h=-p^2 h. It is divisible by p. For another division point the translate lemma changes the radicand by a p-th power, preserving divisibility of the valuation. Hence v(W) is divisible by p at every such place. In a field with residue characteristic r!=p a p-th root of an element whose valuation is divisible by p gives an unramified extension: remove the uniformizer p-th power, then take a root of a unit in the maximal unramified extension by Hensel. Consequently F_p is unramified at every good place with residue characteristic different from p. This proof includes denominator primes of the rational points; they need not be added as exceptional bad places.

Now let H be the normal subgroup of Gal(F_p/K) generated by all inertia at the places above p. Its image in Gal(M/K) maps onto T by Section 2. In the full affine group the normal image must contain all translations: take a lift of the scalar 2 in T, and commute it with any translation; the difference is multiplication by 2-1=1. Hence H maps onto Gal(M/K). In particular H contains lifts of the translations x,y used in Section 3, and their commutator generates Gal(F_p/M). Thus H equals all of Gal(F_p/K). This gives a precise ramification separation: there is no nontrivial Galois subextension of F_p/K unramified at every place above p.

### 5. Joint linear disjointness for finitely many distinct good primes

For the fixed curve and points, take any finite S satisfying the mod-p independence premise. For distinct primes p,r in S, the preceding section proves F_r/K unramified at all places over p, since E is good there. A finite compositum of these other fields is likewise unramified there. Its intersection with F_p is Galois over K and unramified above p; normal generation forces the intersection to be K. Inducting gives joint linear disjointness over K, not just pairwise disjointness:
    Gal(product_(p in S) F_p/K) = product_(p in S) Gal(F_p/K).
The extensions over Q share the quadratic field K, so the splitness factor is counted only once. This deduction is the new joint result relative to the earlier split-prime ordinary-Kummer note. It applies also to good inert test primes. It requires the two fixed rational points and their saturation at the selected primes; it does not assert independence for arbitrary curves simultaneously.

### 6. Exact single-prime and joint witness densities

For a good split rational auxiliary prime q outside finitely many exclusions, consider its Frobenius at one prime over q. It is admissible at test prime p iff its linear part a in T has determinant one (the Weil pairing gives q=1 mod p) and a-1 invertible on V (equivalent to p not dividing #E(F_q)). The condition q=1 mod4 already holds by splitness, so p|(q-1)/2. In the split Cartan the determinant-one elements are (z,z^(-1)); exactly p-2 are admissible, excluding identity. In the inert Cartan the norm-one group has order p+1 and again exclude identity, leaving p. Put
    t_p = (p-1)^2 if split, p^2-1 if inert;
    a_p^* = p-2 if split, p if inert.
Here a_p^* is a COUNT of Cartan elements, not the elliptic trace a_p.

For each affine lift of an admissible a, its action on the p-division torsors has a unique fixed point over each Xplus and Xminus, since a-1 is invertible. Use those points to compute a ratio W_fixed; W_fixed differs from W by a p-th power in M, so its root belongs to F_p. A lift of the affine Frobenius fixes W_fixed and mu_p, and acts on its root by multiplication by an element of mu_p. The p different lifts over M give every such element exactly once by the central radical action. After removing the uniformizer valuation (a multiple of p as proved in Section 4), this multiplier reduces to the ((q-1)/p)-th power of the unit part of W_fixed. Equation (4.1) of Jaswal, reproduced in HEAT-033, identifies this residue with the multiplicative encoding of 4 j_q. This follows simply from Frobenius acting by q-th power in the residue field and the unique local p-division point. Thus j_q=0 iff the multiplier is one. The condition is conjugacy-invariant: conjugation changes roots by transport and acts on mu_p by an automorphism; conjugation over Q also exchanges Xplus,Xminus and inverts the ratio. Nonzero status is unchanged. This recovers the source's Theorem 4.2 using the single ratio field, with explicit counts. In particular
    density(j_q !=0 | q admissible at p)=1-1/p.
For any finite set S, apply joint disjointness and Chebotarev to the product group over K, and count rational split primes by the single factor 1/2. The exact natural density of rational q simultaneously admissible with j_(q,p)!=0 for every p in S is
    delta(S)= (1/2) product_(p in S) (a_p^*/t_p)*(1-1/p).
All factors are positive, so infinitely many such q exist for every finite S. The result is a fixed finite-set density, not a uniform effective least-prime bound, and cannot be extended to an infinite simultaneous S (a fixed q has only finitely many prime divisors of q-1). For E34 and S={5,7,11,13}, the exact density is 11/199680. This is a genuinely simultaneous consequence of the field disjointness proof, not another enumeration of candidate primes. It supplies witnesses for the point pairing only, not the analytic nonzero theta coefficient.

### 7. Exact checks and remaining obstruction

The companion JS checks Cartan sizes at 5,7,11,13,19, the count of determinant-one/no-fixed-vector elements, nondegeneracy and alternation of the cross-commutator form over V^2, its determinant-similitude identity, and invertibility of a-1 on each admissible linear element. It calculates the field-degree and lift-count formulas and verifies the joint rational density by exact BigInt rational arithmetic. 187698 assertions PASS. These are finite linear-algebra and counting checks, not construction of the actual number fields or a proof by enumeration. No full repository suite, independent formal proof checking, or source audit of the analytic parts of Jaswal's preprint was performed.

- HEAT-034 documented as source audit plus candidate joint-independence deduction, priority pending; single-prime density explicitly excluded from novelty.
- The uniform existence of a q with nonzero point pairing for every good p with saturated points is now separated from the analytic problem. Even simultaneous nonzero pairings at many primes do NOT prove that the corresponding actual M_2 is nonzero, or that its scalar is 1/2. The latter remains the genuinely missing reciprocity/comparison theorem. No inference of base Sha finiteness, no new unconditional prime of Sha vanishing, no general BSD proof.


---

## HEAT-035. Augmentation-isogeny Selmer comparison and tame primary structure

**Status:** Candidate specialized deduction — priority pending. Relative Selmer theory is established. The uniform scalar comparison is unresolved, and the structure result requires nonzero actual residual theta.

**Origin:** [theory-heat-tame-augmentation-structure.md](theory-heat-tame-augmentation-structure.md), from bce22ffc67e68d0032354cf51ac4807788fa03a2.

Continuation of HEAT-034 at bce22ffc67e68d0032354cf51ac4807788fa03a2. This note isolates a further structural consequence of the actual nonzero residual theta criterion of HEAT-030. It does NOT prove the predicted scalar C_(34,p)=1/2. In particular it supplies no new unconditional prime of base Sha vanishing, no uniform support theorem and no absolute rank-two BSD formula.

### 1. Scope and literature audit

Use K=Q(i), E=E_D:y^2=x^3-D^2*x, the known rank two over Q, central vanishing and no odd rational torsion, and the good test prime p>=5 and admissible split q of HEAT-030. Put L/K for the degree-p cyclic ring-class subextension, B=Res_(L/K) E, A=ker(N:B->E), sigma a generator of Gal(L/K), and delta=sigma-1 on B and A. In particular L/Q is dihedral. In the main assertion below require that the ACTUAL reduced theta element of HEAT-030 has finite residual order r (nonzero in the group algebra modulo p), so 1<=r<=p-1. Retain the proofs and hypotheses of HEAT-030, including its exact order #Sha(A/K)[p^infinity]=p^(2r), rank stability, absence of p-torsion, local norm surjectivity and exact norm-kernel sequence. These are inherited arguments, not independently re-established in all their details here. The exact augmentation-isogeny local comparison in Section 2 itself needs only local norm surjectivity and the cyclic degree-p setup, not nonzero theta or rank zero.

Actual source audit on 2026-12-09:
- Jaswal, Tame theta elements and the Tate-Shafarevich group of congruent number curves of rank two, https://manvirjaswal.github.io/papers/congruent-rank-two/, retrieved indexed abstract, introduction, Theorem 1.1 and discussion of the constant after it, and introductory account of the Fitting-ideal and derived-height proof. Direct page and PDF inspection was not performed successfully in this stage. The source explicitly distinguishes its claimed conductor independence from determining the constant, with the latter a refined Mazur--Tate prediction. Its difficult new theorems are NOT assumed in the proof below.
- Tan, Refined theorems of the Birch and Swinnerton-Dyer type, Ann. Inst. Fourier 45 (1995), 317--374, https://www.numdam.org/article/AIF_1995__45_2_317_0.pdf#page=27, indexed introduction and Conjecture 1 (not a fresh visual PDF audit). The result is conditional on classical BSD in the relevant fields. It is not an unconditional evaluation of the rank-two scalar. Burns--Kurihara--Sano, On derivatives of Kato's Euler system and the Mazur--Tate Conjecture, arXiv:2103.11535, indexed Hypothesis 2.2 includes full G_Q image on E[p], which fails for these CM curves. Calonge Fabregat arXiv:2611.09192, actual retrieved abstract, distinguishes its exact p-adic identities from the conjectural comparison with the real leading term. Bullach--Honnor arXiv:2511.07203 abstract retrieved, but full HTML unavailable. We have not audited its theorem hypotheses; do not claim it proves or disproves applicability here. No unconditional theorem fixing the scalar was established in this audit.
- Mazur--Rubin, Finding large Selmer rank via an arithmetic theory of local constants, Ann. Math. 166 (2007), 579--612, https://annals.math.princeton.edu/2007/166-2/p08, publisher abstract and indexed Proposition B.3. See also Strong Selmer Companion Elliptic Curves, https://escholarship.org/uc/item/17d2s662, indexed Definition 1.3.1 and Lemma 1.4.2 (referring to Mazur--Rubin--Larsen Lemma 8.4). Morgan, Algebra Number Theory 13 (2019), indexed Lemma 11.4, https://msp.org/ant/2019/13-4/ant-v13-n4-s.pdf#page=150, identifies the local-condition discrepancy with the norm cokernel. Relative Selmer groups and their twist realizations are established theory, not a discovery here. We give a direct diagram proof in the particular norm-surjective case.
- Standard local Tate duality and functoriality: Brian Conrad's MathOverflow answer, https://mathoverflow.net/questions/177204/why-is-the-norm-map-dual-to-restriction-under-tate-local-duality, actual retrieved explanation of norm/restriction adjointness, and indexed Theorem 2.6 in https://wwwf.imperial.ac.uk/~anskor/abel%20var%20notes.pdf#page=20. These are supporting expositions of the standard theorem; no full PDF was opened.
- Burungale--Flach, The conjecture of Birch and Swinnerton-Dyer for certain elliptic curves with complex multiplication, https://arxiv.org/html/2206.09874v3, actual HTML introduction retrieved; full Theorem 1.2/Corollary 6 application and local period/Tamagawa checks are inherited from HEAT-030.
- No comprehensive priority or independent proof audit. The candidate contribution is the specialized deduction of the exponent and finite module structure in Section 3 from the inherited theta-order calculation. The augmentation-isogeny Selmer comparison is a special case of known twist Selmer theory and is excluded from a novelty claim.

### 2. Exact Selmer identification at the augmentation isogeny

Over a separable closure B is E^p, N is addition of the p coordinates, the inclusion i:E->B is diagonal, and sigma permutes the coordinates cyclically. The kernel A is connected. The map delta:B->B has image A: its kernel is the diagonal E, and the image is contained in A with the same dimension. Consequently there is an exact sequence of abelian varieties
    0 -> E --i--> B --delta--> A -> 0.
The restriction of delta to A is an isogeny with kernel i(E[p]): its fixed points are precisely diagonal points whose sum pP is zero. This identification is G_K-equivariant and O_K-linear. Use it to identify both isogeny Kummer groups with H^1(K,E[p]).

At a completion k=K_v, HEAT-030 proves N:B(k)->E(k) surjective, including split places where B is a product. Under local Tate duality and the canonical principal polarizations of E and B, the map H^1(k,E)->H^1(k,B) induced by i is dual to N. Thus it is injective. The exact sequence above now shows that delta:B(k)->A(k) is surjective. At complex places this is immediate from the geometric sequences.

For a in A(k) choose b in B(k) with delta b=a. Pick Y in A(bar k) with delta Y=a. Then Y-b=i(e) for some e in E(bar k). Applying N gives p e=-N b. Its isogeny Kummer cocycle is
    gamma Y-Y=i(gamma e-e).
Under A[delta]=i(E[p]) this equals the ordinary p-Kummer class of -N b. Conversely for any x in E(k) choose b with N b=-x and set a=delta b. The same argument shows the ordinary p-Kummer class of x is realized by a. Hence the local Kummer subgroups coincide at EVERY place, not merely away from the test prime. Changing the sign of delta changes no image. It follows directly from the definition of the Selmer groups that
    Sel_delta(A/K) ~= Sel_p(E/K)                         (1)
as O_K/p modules. No finiteness hypothesis on the base Sha or on A(K) was used in this identification.

For nonzero theta as above, A has rank zero and E(L)[p]=0 by HEAT-030 (the latter also follows from the fixed-point argument for a p-group and E(K)[p]=0). Thus A(K) is finite of order prime to p. Since p is a unit multiple of delta^(p-1) on A, delta acts invertibly on A(K); this also follows from its finite group and trivial kernel. The isogeny Kummer exact sequence and (1) give
    Sha(A/K)[delta] ~= Sel_p(E/K).                       (2)
If s=dim_Fp Sha(E/Q)[p], quadratic descent at odd p and the (-1) self-twist give dim_Fp Sha(E/K)[p]=2s. Since the Mordell-Weil rank over K is four and E(K)[p]=0, (2) yields
    dim_Fp Sha(A/K)[delta]=4+2s.                        (3)
This is a way of reading the base p-Sha dimension from the actual finite rank-zero group and its endomorphism, without comparing archimedean rank-two leading coefficients.

### 3. Exact elementary abelian structure and the augmentation-block bound

Let S=Sha(A/K)[p^infinity]. It is finite by the known rank-zero theorem and HEAT-030 gives #S=p^(2r). By the maximal CM endomorphism ring identification in HEAT-030, S is a module over O_M tensor Z_p, M=K(zeta_p), with sigma represented by zeta_p. If p is inert in K this ring is a single DVR with residue field F_(p^2); if p is split in K it is a product of two DVRs with residue field F_p. In all cases delta=zeta_p-1 is a uniformizer in each local factor, and p is a unit times delta^(p-1). This follows from the totally ramified local cyclotomic extension of degree p-1 and unramified K at odd p.

In the inert case the length of S over the DVR is r. Equation (3) shows that the number of cyclic summands is 2+s, because each contributes one residue-field dimension to S[delta]. In the split case the two components are exchanged by the semilinear action of complex conjugation: L/Q is dihedral, conjugation sends sigma to its inverse and i to -i, and the norm-kernel construction descends under this action. It follows that the two finite modules have equal length and equal numbers of cyclic summands. In particular each has length r by #S=p^(2r), and each has 2+s summands by (3). Conjugation sends delta to sigma^(-1)-1, which differs by a unit from delta; hence it preserves the augmentation-length filtration. This is a genuine equality of the two component lengths, not an assumption of equality based on total cardinality alone.

Write the invariant lengths in a local component as a_1,...,a_(2+s)>=1. The structure theorem for finite modules over a DVR gives
    sum_i a_i = r,
    max_i a_i <= r-(2+s)+1 = r-s-1 <= p-2.
The last inequality uses s>=0 and r<=p-1, which is precisely the nonzero residual theta hypothesis. Consequently delta^(r-s-1) kills S and in particular p kills S. Thus, as an abstract abelian group,
    Sha(A/K)[p^infinity] ~= (Z/pZ)^(2r).                 (4)
Moreover (2) and (3) identify exactly the number of augmentation Jordan blocks in each CM local component: 2+s. Their individual lengths need not be determined by r and s. For example for r=4,s=0, both partitions (1,3) and (2,2) obey the elementary constraints. This is a module-theoretic ambiguity example, not a claim about actual Sha realization.

By the norm-kernel sequence of HEAT-030, rank stability gives
    0 -> E(K)/N E(L) -> S -> N_p -> 0,
where N_p=ker(cor:Sha(E/L)[p^infinity]->Sha(E/K)[p^infinity]) and E(K)/N E(L) has order p^4. Since S is killed by p, (4) and this sequence imply
    N_p ~= (Z/pZ)^(2r-4).                               (5)
This assertion is about the kernel of corestriction, not the entire Sha(E/L) or its quotient by restriction. In particular no surjectivity of corestriction on Sha and no finiteness of the base primary group are presumed. For r=2, s=0 and N_p=0, recovering the earlier sufficient criterion. If the reduced theta is identically zero the bound r<=p-1 is unavailable, and (4)--(5) are NOT inferred. The argument does not provide the value of the leading theta unit.

### 4. Reproducibility and research boundary

The companion exact finite JS checks the cyclic difference matrix and its restriction to the trace-zero lattice modulo p, and enumerates all integer partitions of r in 2<=r<p with at least two parts at p=5,7,11,13,19. It verifies the block bounds and group dimension arithmetic. The run passes 9985 assertions on 1995 partition models plus cyclic matrix checks. These are finite linear algebra models, not new evaluations of actual theta elements or computation of actual number-field Sha. The only previous direct actual theta certificate in HEAT-031/032 remains the p=5,q=41 fixture with r=2; there the new structure formula yields the already known result. There is no verified new r>2 arithmetic fixture supplied here. No full repository suite, formal verification or independent proof of the inherited CM theorems was run.

- HEAT-035 registered in ORIGINAL-PROOFS.md as candidate specialized deduction, priority pending; classical twist Selmer theory excluded from novelty.
- The original target C_34,p=1/2 for all good primes remains unresolved. Equations (1)--(5) refine the arithmetic consequences if the residual theta is nonzero, but neither a length nor a finite module isomorphism specifies the actual normalized leading scalar. We did not prove that the theta is nonzero for every p, compute new primary groups, or establish absolute BSD. A genuinely new, normalization-sensitive reciprocity identity is still required; further model enumeration should not be treated as proof progress toward that identity.

---

## HEAT-036. Universal identity C_(34,p)=1/2: status and census

**Status:** Not proved. No counterexample. Computational extension of HEAT-033; no novelty or priority claimed.

**Origin:** [theory-heat-c34-universal-identity.md](theory-heat-c34-universal-identity.md); script [heat-c34-census-check.mjs](heat-c34-census-check.mjs).

- Meaning. Jaswal's (unverified) Theorem 1.1 gives M_2(A_q) = -C_(34,p) N_q j_q^2 with C_(34,p) independent of q, and C_(34,p)=0 iff Sha(E34/Q)[p]!=0. The preprint quotes Tan's refined Mazur--Tate prediction C_(n,p)=±#Sha*Tam/32. For E34, Tam=c_2*c_17=4*4=16 (PARI), so C_(34,p)=1/2 for all p is the statement #Sha(E34/Q)=1 read modulo every p.
- Why not provable now. The identity for all good p>=5 implies (via Theorem 1.1(ii)) Sha(E34/Q)[p]=0 for all such p; with the known 2-, 3-, 5-parts this is finiteness of Sha up to the 17-part. That is not known for any curve of rank >=2. The missing ingredient is the reciprocity law between the CM theta coefficient and the derived point pairing (HEAT-033 Sect. 6). We did not find it.
- Census. For every prime 5<=p<=5000 (p!=17), the first 5 (p<=1000) or 4 (p>1000) admissible q, and 23 primes near 1e5: 2852 pairs, max q=9604129. C_model=-M_quat/(N_q j_q^2)=1/2 in every pair with j_q!=0. The three pairs with j_q=0, (61,4637), (103,3709) and (2137,128221), also have M_quat=0. 285687 exact assertions passed. This tests the quaternion formula (Theorem 8.2), q-independence and the value 1/2 together. It does not test the quaternion-to-actual-theta identification.
- Next step: independently verify Theorem 8.2 with a normalised torsion generator, extending HEAT-031. Also test whether Bertolini--Darmon-type derived-height theorems can apply in the CM case K=Q(i). Enlarging the census is not useful.


---

## HEAT-037. Exact bad-17 class-group character criterion

**Status:** Candidate specialized deduction — priority pending. Original sufficient class-number criterion is already in Jaswal. Class-rank bound has not been executed.

**Origin:** [theory-heat-bad17-character-descent.md](theory-heat-bad17-character-descent.md), from fb785b364942430dd81436bde92deff2339cc099.

Continuation of HEAT-036 at fb785b364942430dd81436bde92deff2339cc099. HEAT-036 was a parallel contribution to the branch, reporting 2852 quaternion-model comparisons at 689 primes; we have read its note, not independently rerun its census. The universal C_(34,p)=1/2 identity is still open. This stage does not repeat the census. It independently constructs the exceptional bad-17 torsion field, derives a sharper class-group component criterion, and provides an unexecuted PARI/GP upper-bound certification script. We do NOT yet claim unconditional vanishing at 17.

### 1. Scope and actual source audit

E=E34:y^2=x^3-1156*x, K=Q(i), O=Z[i], l=17, alpha=1-4i, mbar=(alpha), m=(1+4i). Retain the earlier exact rank-two certificate over Q, the integral basis (-16,120),(-2,48), and the CM self-twist. Hence rank over K is four and E(K) modulo torsion is O-free of rank two. The following local descent does not assume finiteness of any Sha.

Sources actually accessed in this turn:
- Manvir Jaswal, Tame theta elements and the Tate–Shafarevich group of congruent number curves of rank two, https://hexagonmath.org/pdf/2612.00903v1#page=60, actual PDF pages with zero-based indices 61,62,63 visually inspected (printed pp.62--64), Lemmas 8.5 and 8.6. Lemma 8.5 already proves the sufficient criterion 17^2 not dividing h(L) for L=K(E[alpha]); Lemma 8.6 claims v_17(h(L))=1 via an analytic class-number and unit-saturation computation. We do not present those as new results, nor assume the claimed computational conclusion is independently verified. The cited Zenodo data record https://zenodo.org/records/24993587 could not be opened here. The explicit local comparison below is a refinement by restricting to the character component and using a point to show localization is onto.
- The classical primary-generator CM character for the curve is the input source-checked in HEAT-031, Guo--Ye--Yin arXiv:2505.13133v1 Section 2; no fresh independent derivation of the CM reciprocity theorem. Conductor-discriminant and global class field theory are standard.
- Castella, Tamagawa number conjecture for CM modular forms and Rankin–Selberg convolutions, https://londmathsoc.onlinelibrary.wiley.com/doi/full/10.1112/plms.70089, 2025 publisher abstract retrieved: the stated elliptic BSD result concerns analytic rank one and split primes p>3, not rank two. Agboola--Castella, On anticyclotomic variants of the p-adic Birch and Swinnerton-Dyer conjecture, indexed p.637 excerpt, explicitly labels its enhanced regulator leading-term statement Conjecture 3.6. The Jaswal introduction (actual retrieved text) also leaves the tame scalar undetermined. No unconditional evaluation of C_(34,p) was found in the sources checked.
- PARI/GP manual https://pari.math.u-bordeaux.fr/dochtml/ref/General_number_fields.html, actual indexed documentation of bnfcertify(bnf,1): this certifies only that the true class group is a quotient of the computed one, which suffices for our rank upper bound. The script does not mistake an unconditionally uncertified bnfinit output for a proof. PARI/GP is not installed in the execution environment, so this script has NOT run.
- Prior art includes the standard isogeny descent and class-group bound in Jaswal. No comprehensive priority audit. Candidate specialized deduction: the exact character-rank identity, explicit independent conductor and field reconstruction, and weaker class-rank sufficient certificate. No claim of originality for class field theory or local duality.

### 2. Independent conductor reconstruction

The Hecke character for E on principal ideals coprime to 68 is psi((a+bi))=u(a+bi)*(34/(a^2+b^2))*(a+bi), where u is the unique Gaussian unit making its argument primary, i.e. real part odd, imaginary part even, and their sum 1 mod4. This is the inherited classical CM character formula used in HEAT-031. The residual character rho of E[alpha] is psi mod mbar, where i=-4 mod17. The CRT decomposes the units modulo (68) into (O/(4))^* and two copies of F17^*. These factors have sizes 8,16,16. The quadratic factor (17/N) equals (N/17) by reciprocity, and N=(a-4b)(a+4b) mod17. Thus on the two 17-components rho takes t->t^9 (mbar) and t->t^8 (m), respectively. The dyadic factor is computed by fixing both 17-components to 1, using the primary unit and (2/N); its image has order four.

The companion JS enumerates all 2048 unit classes mod68 and checks the CRT formula against psi directly, using exact Jacobi symbols. It computes the restriction to each group of local units congruent to 1 modulo (1+i)^j for j=0,...,4. For the characters rho^k, k=0,...,15, the dyadic conductor exponent is 4 when k is odd, 2 when k=2 mod4, and 0 when k=0 mod4. At mbar the conductor exponent is 1 for every nontrivial character, and at m it is 1 for odd k, zero otherwise. The conductor exponent at every other place is zero. In particular rho is onto F17^* via the mbar inertia, so [L:K]=16.

By the conductor-discriminant formula the relative discriminant ideal has exponents (40,15,8) at (1+i),mbar,m. Norms of these primes are 2,17,17 respectively; |disc K|=4. Thus
    |disc L| = 4^16 * 2^40 * 17^(15+8) = 2^72*17^23.
This independently reproduces the field discriminant in the preprint, without evaluating h(L). For the dual module V'=E[1+4i], conjugation exchanges the two 17 inertia profiles; the dyadic inertia still has order four. In particular both V and V' have no inertia invariants at either prime over 17 or at 1+i. No appeal to good reduction of E itself at 17 is made.

### 3. Exact defining polynomial of the actual torsion field

For the short Weierstrass curve put A=-1156 and U(x)=(x^2-A)^2, V(x)=4x(x^2+A). The duplication formula is x(2P)=U/V. Imposing x(4P)=-x(P) and clearing the denominators gives
    F(x)=(U^2-A V^2)^2+4 x U V (U^2+A V^2).
Its exact factorization over K has two irreducible degree-eight factors and leading constant 17. To distinguish them, use y(2P)/y(P)=(3x^2+A)(x-x(2P))/(2(x^3+Ax))-1, and apply it twice modulo each factor. All denominators invert in those fields; the script checks x(4P)=-x(P) and y(4P)/y(P)=+/-i. Since alpha P=0 iff 4P=-i P, choose the factor
    f(x)=x^8-4624(1+i)x^6+(8018016-5345344i)x^4
           +6179217664(-1+i)x^2+105046700288+420186801152i.
For the scaled coordinates t=x(P)/2, w=y(P)/2, the equation is w^2=2t^3-578t. Taking the resultant of f(2t)/256 with w^2-(2t^3-578t), and then the product with the conjugate polynomial, gives the explicit monic integral polynomial
    x^32+40164914816*x^28+389793743143812844544*x^24-337097979109141938133392719872*x^20+97996066910912497106024728762971979776*x^16-836882422329638719459193274758875665047486464*x^12+2493423186961220721170764846670371823739053396721664*x^8+2086593255782495878014789937829877188339145893236959084544*x^4+100730577372769286495595150289748741790124258798147466506715267072
where x now denotes w. Its degree is 32 and SymPy's exact factorization verifies irreducibility over Q. A root is the scaled y-coordinate of a nonzero alpha-division point. It belongs to L, and since [L:Q]=32 by Section 2, it generates L. The companion Python replay was executed successfully in the container with SymPy; it checks factorization, selection of the actual kernel, invertible denominators and degree-32 irreducibility. The output is not a class-group computation.

### 4. Local conditions and the exact character-rank formula

Let V0=E[alpha], a one-dimensional F17-module with Galois action rho, and V0'=E[1+4i], its Tate dual. Use the standard alpha-Kummer sequence. At a local completion k, the index #E(k)/alpha E(k) equals #E(k)[alpha]*|alpha|_k^(-1), for this endomorphism of the same elliptic curve. This follows by choosing a sufficiently small formal subgroup and taking its Haar measure with the invariant differential; on the formal subgroup the map scales volume by |alpha|_k and the kernel contributes its size. At mbar, the index is 17, since no local alpha torsion by inertia and alpha is a uniformizer. Local Euler characteristic and Tate duality (H0 and H2 vanish) give #H^1(K_mbar,V0)=17. The local Kummer condition is therefore the entire H^1. At m, alpha is a unit and the local Kummer condition is zero. This equals the unramified subgroup since inertia invariants vanish. At the dyadic prime both H0 and H2 vanish, so H^1 is zero by the prime-to-residue-characteristic Euler characteristic. At all remaining finite places E has good reduction and 17 is invertible; local Kummer equals the unramified subgroup by good-reduction prime-to-residue-characteristic Kummer theory. At complex places H^1 vanishes. Thus Sel_alpha consists of classes unramified away from mbar.

Let Sel^0 be the kernel of localization at mbar, equivalently classes unramified at every place. Because [L:K]=16 is prime to 17, inflation-restriction gives
    H^1(K,V0) = Hom(G_L,V0)^Gal(L/K).
Restriction takes everywhere unramified classes to everywhere unramified homomorphisms. Conversely an equivariant homomorphism unramified over L descends to an everywhere unramified class: at any inertia I in G_K, the index of I intersect G_L is prime to 17, and restriction in H^1 on that subgroup is injective by inflation-restriction (the action on V0 is trivial there). Global class field theory thus identifies, exactly,
    Sel^0 = Hom_(F17[Gal(L/K)])(Cl(L)/17 Cl(L), V0).
Write d_rho for the dimension of this Hom space, equivalently the multiplicity of the character rho in the mod-17 class group (with the convention of Artin reciprocity and conjugation action on ideals). This is the only component required, rather than the whole 17-primary class group.

In fact the localization map onto H^1(K_mbar,V0) is surjective, not just of dimension at most one. To see it, the rational point P=(-16,120) has reduction (1,1) at 17 on y^2=x^3, a smooth nonidentity point of the additive identity component E0/E1=F17^+. The displayed model is minimal at 17 because its discriminant valuation is 6. The parameter -x/y identifies the nonsingular reduction group with the additive group, and [i](x,y)=(-x,iy) acts on it as multiplication by i. Hence alpha=1-4i acts as zero on this group at mbar. If P were alpha-divisible in the full E(K_mbar), multiplying a putative preimage by 12 would put it in E0 (the geometric component group has order at most four, hence exponent dividing 12). It would imply 12P is in E1, contradiction: the additive parameter of 12P is -12 nonzero modulo17. Therefore P has a nonzero local alpha-Kummer image. Since the local H^1 is one-dimensional, its global Kummer class makes localization onto.

We obtain the exact dimension identity
    dim Sel_alpha(E/K)=d_rho+1.
The known rank over K gives dim E(K)/alpha E(K)=2, with no alpha-torsion by the same inertia action. Thus
    dim Sha(E/K)[alpha]=d_rho-1.
Complex conjugation interchanges the alpha and conjugate-alpha kernels. Since 17 is odd, quadratic descent identifies Sha(E/K)[17] with the sum of the primary groups over Q for E and its (-1)-twist, which is Q-isomorphic to E. In particular
    dim_F17 Sha(E34/Q)[17] = d_rho - 1.                (1)
This is sharper than Lemma 8.5's sufficient class-number condition: d_rho=1 suffices, even if the full class number has valuation >1 or other character components contribute. In particular the weaker condition dim_F17 Cl(L)/17 Cl(L) <=1 suffices, even when the 17-primary class group is cyclic of order 17^a with a>1. The dimension identity also implies d_rho>=1 from the known points. If the class-group rank bound is unconditionally certified, (1) gives Sha(E34/Q)[17]=0 and then Sha(E34/Q)[17^infty]=0 by primary torsion. This exact reduction is an absolute base result conditional only at the final class-rank computation (and on the inherited rank and classical CM inputs); the preprint's class-number claim has not been used to assert the vanishing.

### 5. Executable certificate and status

The independent exact JS conductor replay completed PASS (see accompanying script), including all 2048 unit classes and the local nonzero witness. The Python field construction completed PASS in the container. The additional PARI/GP script contains the independently verified polynomial; it checks the field discriminant, obtains a candidate class group, and if at most one cyclic invariant is divisible by 17, calls bnfcertify(B,1). According to the PARI manual, this latter variant unconditionally certifies that the true class group is a quotient of the candidate. A quotient cannot increase the dimension mod17; hence this suffices for (1) without certifying the entire class number or all fundamental units. If more than one candidate factor is divisible by 17, the script returns INCONCLUSIVE, not a counterexample. PARI is absent here and the GP script was not executed or syntax-tested; its output must be checked before inferring vanishing. The user's Mac may run it with gp -q bsd/heat-bad17-class-rank.gp. The computation can be expensive; no duration estimate or guaranteed completion is asserted.

- HEAT-037 recorded as candidate specialized deduction, priority pending, not a claim of novelty for the original bad-prime descent. The exact character formula isolates a smaller remaining arithmetic computation.
- No proof of the universal scalar C_(34,p)=1/2, no unconditional 17-primary vanishing from this run, no full base Sha finiteness, no absolute BSD, no full repository suite or proof-assistant verification. This stage gives an independent partial certificate for the exceptional prime, not a replacement for the missing all-prime reciprocity theorem.

---

## HEAT-038. Unconditional primary Sha vanishing for all good p<=1000

**Status:** Proof modulo published theorems + exact computation. Standard method, no priority claimed.

**Origin:** [theory-heat-sha-primary-census.md](theory-heat-sha-primary-census.md); code and outputs in [heat-sha-primary-census/](heat-sha-primary-census/).

- Claim. Sha(E34/Q)[p^inf]=0 for every good prime 5<=p<=1000 (165 primes, all except the bad prime 17).
- Method. If the cyclotomic p-adic L-function satisfies L=T^2*unit, then Sha[p^inf]=0. For ordinary p this is L_p; for supersingular p it is L^+ or L^-. The proof uses the CM main conjecture (Rubin; Pollack-Rubin Thm 7.3), no finite submodules (Greenberg; Pollack-Rubin) and injectivity of Sel(Q) into Sel(Q_infty)^Gamma. The criterion was checked by exact mod-p Mazur-Tate sums from twisted level-32 modular symbols, with B = 16*Neron verified numerically.
- Results. 163 of 165 primes certified directly. At p=19 the minus sign works ([t^2]L^-=16 mod 19, as in the earlier branch certificate). At p=61, c2 = 25*61 mod 61^2 and v_61(Reg_gamma)=1, so the Schneider/Perrin-Riou leading term gives #Sha[61^inf] <= 61^0. Previous branch values at p=7,11,19 are reproduced exactly.
- Caveats. The ordinary main conjecture is Rubin LNM 1716 Thm 12.3; the derivation chain is written out in theory-heat-finiteness-reduction.md (HEAT-041 addendum). The p=61 regulator comes from PARI, with its normalization cross-checked at 6 primes.
- For C_(34,p): this proves only the Sha side. C_(34,p) is nonzero if Jaswal Theorem 1.1(ii) holds. The value 1/2 is still conditional on Theorem 8.2 or on Tan's refined conjecture.

---

## HEAT-039. Audit of Jaswal Theorem 1.1

**Status:** Source audit (Sections 2-5 of the preprint). No errors found. Not a new theorem.

**Origin:** [theory-heat-jaswal-thm11-audit.md](theory-heat-jaswal-thm11-audit.md).

- Theorem 1.1 proves q-independence of C_(n,p) and C!=0 iff Sha[p]=0. It does not prove C=1/2; that is Question 5.5 (Tan).
- The direction Sha[p]!=0 => C=0 (and hence every M_2!=0 certificate) uses only the Fitting-ideal inclusion. The split case uses Kataoka 2022 Thm 1.4, whose hypotheses were checked. The inert case uses Kataoka-Sano + Kato.
- The converse direction also needs equality: Kataoka/JLK in the split case, Burungale-Flach Prop 4.1 in the inert case (that one not checked against the source).
- Theorem 8.2 (quaternion formula) is not audited. It is the remaining input for C_(34,p)=1/2 at the 689 primes of HEAT-036.


---

## HEAT-040. Norm-five quaternion base-case verification

**Status:** Source audit and independent exact reproduction of an existing result; not an original theorem. The full quaternion-to-actual-theta identification and uniform scalar remain unresolved.

**Origin:** [theory-heat-tame-quaternion-base-audit.md](theory-heat-tame-quaternion-base-audit.md), from 838d01e3a5607b168b4ece5051014c51a0a6bef4.

Continuation from 838d01e3a5607b168b4ece5051014c51a0a6bef4. HEAT-038 and HEAT-039 are parallel contributions already present in the branch; this note does not overwrite or independently certify their reported results. HEAT-037's class group computation is running on the user's machine. The user supplied a preliminary PARI log with class number 68, factors [34,2], 17-rank 1 and START_UNCONDITIONAL_UPPER_BOUND_CERTIFICATION. No certification result is yet supplied. We do not claim 17-primary vanishing on that basis.

This stage independently verifies the small algebraic base case used to transport the quaternion formula in Jaswal's Appendix A, with explicit symbolic expressions. It is not a new proof of the paper's full Theorem 8.2, not a proof of the scalar C_(34,p)=1/2, and not a new primary Sha-vanishing theorem.

### 1. Source audit and scope

Manvir Jaswal, Tame theta elements and the Tate–Shafarevich group of congruent number curves of rank two, https://hexagonmath.org/pdf/2612.00903v1#page=60, dated 2026-12-09. The actual PDF was accessible through that URL. Visually inspected PDF page indices 59,60,68--76 (printed pp.60,61,69--77), including Lemma 8.1, Theorem 8.2, Lemmas A.1--A.6 and the final assembly of Appendix A. Read the indexed text of Lemma 7.6 and its use in A.3. The declaration at https://hexagonmath.org/2612.00903v1 describes the preprint as primarily AI-generated without human understanding of the contribution. Accordingly separate checked algebra from unverified global analytic and cohomological inputs.

The paper's Lemma A.5 explicitly uses a finite exact computation at norm five to prove a sign formula at every other split auxiliary prime. That computation was not in our earlier audit. Below we reconstruct it by rational functions and exact field operations, not by using the author's data or assuming the stated answer. The lemma itself is prior art, not claimed as original. The normalization-sensitive explicit expression for the five values and the independent replay are new to this repository. No worldwide priority claim or independent specialist review.

### 2. A small exact field and the correct kernel

Work on E1: y^2=x^3-x over K=Q(i), with the standard invariant differential. Set beta=1+2i, alpha=-1+2i, and c=(1+2i)/5. For a point P in E1[1-2i] minus O one has [2]P=[-i]P. From the doubling formula, x([2]P)=-x(P) yields 5x^4-2x^2+1=0. The sign of the y-coordinate relation selects x(P)^2=c; indeed y([2]P)/y(P)=2x^2/(x^2-1)=-i for that choice.

We can construct such a point in the exact quotient
    F=K[Y]/(Y^4-(44+8i)/125),
    y(P)=Y, x(P)=Y^2/(c-1).
Here c(c-1)^2=(44+8i)/125, so the equation and x(P)^2=c follow directly. The companion SymPy program checks irreducibility over K, the curve equation, [5]P=O and [2]P=[-i]P by exact rational-function arithmetic. No numerical complex torsion recognition is needed. The two x-coordinates of the nonidentity points of E1[beta] modulo sign have polynomial h(X)=X^2-(1-2i)/5, by the conjugate doubling relation.

### 3. Exact normalization of the five theta values

Use the notation of Lemma A.3 of the paper: o=(-1,0), and t_5(c0) is the corresponding normalized one-variable theta value. To avoid confusion, c0 in the subscript is a residue class modulo 5, distinct from c=(1+2i)/5 in Section 2. For any generator P of E1[1-2i], Lemma A.3(i) identifies these values, with a possible permutation of residue labels by a nonzero scalar, with the values at O of a normalized rational function X_R for R=[k]P. We explain the algebraic formula used for that function, keeping its normalization exact.

Let f_R be any rational function with divisor 5[-R]-5[O]. Take
    D(T)=h(x(T+o)).
Its divisor is the sum of the translates o+H for H in E1[beta], minus 5[o]: the two x-roots of h give the four nonzero beta-kernel points and the degree-four pole at o is the omitted kernel origin. Consequently
    D(T+R)/D(T) * f_R(T+o)
has divisor sum_{H in E1[beta]} ([o+H-R]-[o+H]), the divisor of the normalized function. As D is even, at T=-R/2 the D ratio is one. Multiplying by the inverse of f_R(o-R/2) therefore makes the value at T=-R/2 exactly one. In particular at T=O the normalized value is
    t(R) = h(x(o+R))/h(-1) * f_R(o)/f_R(o-R/2).           (1)
For R=O put t(O)=1. This independently justifies the rational-function part of Lemma A.3(ii), without choosing an unspecified square root or multiplying the result by a unit. The analytic identification with the normalized theta function uses A.3(i): it is the ratio of translated theta sections with the same divisor and with value one at -R/2. This was visually inspected, not independently derived from the entire global special-value formula of Section 7.

Compute f_R using elementary addition lines. For U,V with finite coordinates, define l_(U,V)(T) to be the secant or tangent line at T divided by x(T)-x(U+V); if U+V=O take x(T)-x(U). Its divisor is [U]+[V]-[U+V]-[O]. With S=-R, the product
    f_R(T)=l_(S,S)(T)^2 * l_(2S,2S)(T) * l_(4S,S)(T)
has divisor 5[S]-5[O], by adding these divisors. This is simply the usual Miller construction. For R of order five, -R/2=[2]R. Both arguments of f_R in (1) are nonzero points with even order, not in the odd torsion supporting the divisors of the lines; all evaluated denominators are invertible. This removes any branch ambiguity from the finite calculation.

The exact replay gives, in the order k=0,1,2,3,4:
    t([k]P) = 1, a, b, b, a,
    a=-i/2+w, b=-i/2-w,
    w=(-1/2+i)x(P), w^2=1/4-i/2.                        (2)
In the Y basis these are a=Y^2(1-3i/4)-i/2 and b=Y^2(-1+3i/4)-i/2. All identities are checked in F, including the Miller values before simplification. The explicit expression is algebraic, not an approximation or an inferred sign from a numerical theta sum.

### 4. All six line sums, with no sign ambiguity

For v=(v1,v2) in P^1(F5) form kappa(v)=sum_{k in F5} t([kv1]P)t([kv2]P). Formula (2) gives
    a+b=-i,
    a^2+b^2=-i,
    ab=-1/2+i/2.
Hence the two axis sums are 1+2(a+b)=1-2i, the slopes 1 and 4 give 1+2(a^2+b^2)=1-2i, and slopes 2 and 3 give 1+4ab=-1+2i. Thus the exact ordered table is
    (1,0): 1-2i
    (0,1): 1-2i
    (1,1): 1-2i
    (1,4): 1-2i
    (1,2): -1+2i
    (1,3): -1+2i.
Replacing P by [u]P for any nonzero u in F5 just permutes k, so the same table holds for all choices of generator. The companion checks all 24 cases rather than only the representative used above.

For the prime of K over 5 where i=3 mod5, the six normal-form quaternions of norm five are (1,±2,0,0), (1,0,±2,0), (1,0,0,±2). The companion independently computes each matrix's kernel line and evaluates its sign (2/5)(-1)^(a2/2). The signs are negative on the first four lines in the table, positive on the last two. With the paper's primary generator alpha=-1+2i, this proves kappa(v)=sign(J(v))*alpha at norm five, with the normalization of (1). This recovers exactly the finite algebraic input to Lemma A.5. No dependence on a choice of radical sign remains in this particular calculation.

### 5. What can and cannot be transferred

The source's proof of A.5 transports this base identity to every other split prime r using the commuting line-trace identity A.2(iii) and the equality of the quaternion sign products for the two orders of composition. The action of the norm-five matrices is transitive on P^1(F_r) by A.4; the constant is fixed by the axis sum (Lemma 7.4). We visually checked these steps and the subsequent use of the sign formula in A.6. In particular the elementary group action argument in A.4 and the sign multiplicativity calculation are plausible under the stated conventions. We have not performed a complete formal proof audit of the analytic line-trace descent or Lemma 7.4.

The final step of A.3 squares a first logarithmic moment. It needs sum_{k != 0} b_k=0, not just a vanishing sum over all k. The proof explicitly obtains the former from Lemma 7.6(i) and the evenness of b_k. To check the formal reduction, for arbitrary b_k with that vanishing, write ell(hk)=ell(h)+ell(k) in F_p. Expanding D=sum_{k!=0} ell(k)b_k gives
    D^2 = -1/2 sum_{h!=0} ell(h)^2 sum_{k!=0} b_k b_(hk).
The two other terms cancel by the zero-sum hypothesis. One may add the k=0 term inside the inner sum, because sum_h ell(h)^2=0 when p>=5 and p divides q-1. Thus the autocorrelation table from A.6 does yield the claimed weighted second moment after the scalar conjugation comparison. This algebra is sound and does not by itself establish the analytic formulas from which b_k comes.

The remaining analytic normalization in Theorem 8.2 includes Section 7's Hermitian-square formula (Theorem 7.2(ii)), the integral algebraicity of its unary theta coefficients, and the change-of-root transformation (Lemma 7.7 and Corollary 7.8). Those inputs have not been independently proved or fully audited in this turn. Therefore we retain the conditional label on the quaternion-to-actual-theta identification, including the large prime 840139 certificate. The finite computations of HEAT-036 are not upgraded to unconditional theorems by this audit. Even a complete proof of Theorem 8.2 would certify those finite primes via HEAT-030, not the uniform C_(34,p)=1/2 identity. No claim is made that the class-number certificate or universal comparison is closed.

### 6. Reproduction and handoff

The standalone Python companion was executed with SymPy in the current calculation environment. PASS: exact field irreducibility, CM kernel and order, normalized Miller values, the simplified identities (2), 24 generator-line cases and six quaternion signs. No numerical evaluation, PARI/GP, or heavy additional job on the user's Mac was required. Run it with python3 bsd/heat-tame-quaternion-base-check.py in a Python environment with SymPy. The full repository suite, complete proof of Section 7, full independent referee audit, and proof-assistant verification have not been performed.

The new task is an independently checked derivation or audit of the actual Hermitian-square normalization in Section 7; not another census. HEAT-040 is a verification of an existing paper's finite base case and a source audit, not a potentially original general theorem. Register it with that explicit status. The previous HEAT-037 bad-prime calculation remains pending its unconditional certification log. General BSD, full base Sha finiteness, and the universal scalar are open.

---

## HEAT-041. Remaining preprint inputs, C_(34,p)=1/2 up to 5000, finiteness reduction

**Status:** Source audit + standard reduction. No priority claimed. Prior art: Banwait, arXiv:2609.08431.

**Origin:** [theory-heat-finiteness-reduction.md](theory-heat-finiteness-reduction.md).

- Theorem 8.2 (Jaswal App. A) was read in full. No error was found. It was confirmed numerically end to end: M_2 from the actual L-values agrees with the quaternion formula at 10 pairs (p,q).
- Burungale-Flach Prop. 4.1 is used correctly. There are 4 gaps in exposition and citations, and no errors.
- With exact j_q and S_q from HEAT-033/036: C_(34,p)=1/2 for every good p<=5000 (and 23 primes near 1e5). This is conditional only on preprint Thms 1.1(i) and 8.2, which we audited but which are not refereed.
- Unconditional Sha(E34/Q)[p^inf]=0 is extended to all good p<=2000 (300 primes).
- Reduction (corrected after review): [Sha[17^inf] finite] + [ord L_p=2 at every good p] + [v_p(c2)=v_p(Reg_gamma) for almost all p] together IMPLY that Sha(E34) is finite. This direction is unconditional. The converse needs Schneider's conjecture (nondegeneracy of the p-adic height at every p), which is not known for any rank-2 curve.
- Rubin -> cyclotomic main conjecture over Q: now written out as a chain of citations (Rubin LNM 1716 Thm 12.3; Perrin-Riou 1984; Rubin 1991 Thm 4.4; Yager 1982), with the normalization check. Not re-proved.
- "lambda_p=2 for almost all p" is heuristically false, because the expected number of p dividing the regulator grows like log log x. Example: p=61.
- The concrete uniform route is to prove that C_(34,p) is the reduction of one rational number (Tan's refined Mazur-Tate conjecture). This is open.


---

## HEAT-042. Propagation of actual tame theta order to higher cyclic layers

**Status:** Candidate specialized deduction — priority pending. Uses established rank-zero CM BSD and inherited HEAT-030/034 arguments. No universal nonvanishing theorem.

**Origin:** [theory-heat-tame-higher-cyclic-layers.md](theory-heat-tame-higher-cyclic-layers.md), from 47fefb79725552498249cf23236eb550c895b216.

Continuation at 47fefb79725552498249cf23236eb550c895b216. HEAT-041 is a parallel contribution to the branch. Its source audit, reported numerical end-to-end matches, and primary census have been read but not independently rerun. The bad-17 PARI certification on the user's Mac remains pending; no new heavy job on that machine is required here. This note extends the exact rank-zero trace-kernel argument of HEAT-030 to arbitrary p-power quotients at a SINGLE admissible conductor. It does not settle the uniform scalar C_(34,p)=1/2 or verify Theorem 8.2 of the recent preprint.

### 1. Hypotheses, sources and scope

Let K=Q(i) and E=E_D:y^2=x^3-D^2*x, D positive even squarefree. Assume rank E(Q)=2, L(E/Q,1)=0, no odd rational torsion, and the classical CM Hecke character and period conventions of HEAT-030/031. These hypotheses are available for the previously rank-certified E34 and E210; the new theorem is conditional on the accuracy of those inherited certificates. The (-1)-self-twist gives rank E(K)=4 and E(K)[p]=0 for every odd p. No finiteness of the base Sha is assumed.

Fix a good prime p>=5 and a prime q split in K, prime to 2D and p, with p not dividing #E(F_q), and p^n dividing (q-1)/2 for some n>=1. Let L_j be the unique degree-p^j subfield over K of the ring class field of conductor q, for 0<=j<=n. Write L_0=K. The split local-unit quotient description shows that L_j/K is totally ramified at both places over q and unramified at every other finite place. The extension is dihedral over Q. All nontrivial characters of these cyclic groups have local conductor exponent one at both q-places. These are the same class-field-theory facts used in HEAT-030.

Source audit 2026-12-09: actual arXiv HTML of Burungale--Flach, The conjecture of Birch and Swinnerton-Dyer for certain elliptic curves with complex multiplication, https://arxiv.org/html/2206.09874v3, Theorem 1.2 and Corollary 6, lines 239--260 inspected. The maximal CM order and nonzero Serre--Tate L-value are essential; the rank-zero result has no restriction excluding inert p. Jaswal, Tame theta elements and the Tate--Shafarevich group of congruent number curves of rank two, https://manvirjaswal.github.io/papers/congruent-rank-two/, indexed introduction and scope (degree-p layers) read. The deposit https://hexagonmath.org/2612.00903v1 declares the contribution primarily AI-generated without human checking and understanding. Neither its Fitting-ideal theorem nor its quaternion formula is invoked as an established result. The ordinary local norms, determinant-period identity, Shapiro and CM Fourier expressions are those already derived in HEAT-027/030/031; we explain the necessary changes for higher layers. No PDF was opened as a document. No exhaustive literature or independent specialist audit. The candidate specialized contribution is the propagation to p-power tame layers and the strengthened conductor-congruence witness density; classical ingredients are not claimed as original.

### 2. First-layer reduction fixes every primitive valuation

Use the actual integral tame theta element Theta_n for G_n=Gal(L_n/K)=C_(p^n), normalized by the same Omega_infty as HEAT-030. Its character value is L^(q)(bar(psi)*chi,1)/Omega_infty. The classical finite ray-class sum of prime-to-p torsion Eisenstein values used in HEAT-030/031 gives integrality in the integers O of a finite unramified p-adic field. The identical conductor modulus can be used at every level: group the very same terms by their images in G_j. Thus the group-ring projection Theta_n -> Theta_j is exact; it does not introduce any Euler factors because the conductor q has not changed. The Euler factors omitted at q are already absent for each nontrivial character. The augmentation of every Theta_j is exactly zero by the base central vanishing.

Choose compatible generators sigma_j and put T=sigma_j-1. Let r be the first nonzero coefficient of the reduction of Theta_1 modulo p in O/p[T]/T^p. Assume this reduction is not identically zero, so 1<=r<=p-1. As in HEAT-030, r>=2 will also follow from the arithmetic below. Expand Theta_n uniquely as a polynomial of degree <p^n in T. The projection modulo p to level one truncates at T^p, so all coefficients below r are p-divisible and the r-th is a unit. The constant term is zero EXACTLY, not just modulo p.

At a character of exact order p^j, 1<=j<=n, evaluation sends T to zeta_(p^j)^a-1 of uniformizer valuation one in the totally ramified cyclotomic extension of Frac(O). Its ramification index is e_j=(p-1)p^(j-1). The r-th term has valuation r; all later terms have strictly greater valuation. Earlier terms with positive degree k have valuation at least e_j+k>r, including the boundary r=p-1,j=1. The constant term is exactly zero. Therefore
    v_p(chi(Theta_n))=r/e_j                              (1)
for EVERY nontrivial character, with its appropriate j. In particular there is no vanishing primitive central Hecke value at any level. Ideal conjugation changes the other CM branch into the first with the inverse character, because the ring class extension is anticyclotomic. Thus for the primitive block of order p^j the product of the full elliptic twisted central values divided by Omega_infty^(2 e_j) has valuation 2r, independent of j. No identity for the leading unit is inferred from this valuation.

### 3. Rank-zero factors and exact primary order

Put B_j=Res_(L_j/K) E and A_j=ker(B_j->B_(j-1)), the kernel of relative trace. Over a separable closure it is the product of kernels of p-term addition, hence connected and geometrically isomorphic to E^(e_j). Its cyclic multiplicity representation is the primitive part of the permutation representation of C_(p^j). The commutant of that action on the geometric endomorphism algebra Mat_(e_j)(K) is K(zeta_(p^j)), since Phi_(p^j) is irreducible over K. The integer CM action and the cyclic action supply Z[i,zeta_(p^j)], the maximal order by coprime discriminants. Endomorphisms are integral, so End_K(A_j) is exactly this maximal CM order. Equation (1) ensures nonvanishing of every primitive central value. Apply the published Burungale--Flach theorem to A_j: it has finite points and Sha, and its exact rank-zero BSD formula holds. Artin factorization then yields rank E(L_j)=4 for every j. If base complex analytic order is independently known, that order is unchanged over every L_j; central vanishing alone was sufficient for (1) and the arithmetic rank.

There is no p-torsion over any L_j: a nonzero F_p representation of the finite p-group Gal(L_j/K) has a fixed vector, whereas E(K)[p]=0. Both A_j and its dual are isomorphic to powers of E over L_j, so their K-rational torsion orders are p-units.

Check the determinant-period normalization at p. The algebra L_j/K is unramified there, the relevant restrictions of scalars are abelian schemes, and the trace is smooth surjective with abelian-scheme kernel after etale splitting as addition on each fiber. Therefore the Neron Lie lattices form an exact sequence locally at p. The Betti lattice sequence for addition is exact integrally. Consequently P_K(A_j) and P_K(B_j)/P_K(B_(j-1)) differ by a rational p-unit, using the determinant-period convention of HEAT-027/030. Weil restriction identifies P_K(B_j) with P_(L_j)(E). The discriminant ratios are supported away from p, and at p the fixed elliptic differential is minimal because reduction is good. Hence the quotient of determinant-periods of E is Omega_infty^(2 e_j) times an algebraic p-unit. The rank-zero L-value/period quotient is rational by Burungale--Flach, and its p-valuation is exactly 2r by (1).

At a finite place away from q,p the extension is unramified, so the geometric component groups of A_j are those of a power of E after unramified splitting. Their orders are p-units: E has potentially good reduction everywhere (integral j), with geometric component groups of order at most four, or trivial at good places. At p there is good reduction of A_j. At q the norm kernel on points over the completions lies in the formal group because reduction of the norm is multiplication by p on E(F_q), an automorphism by admissibility. The formal group is pro-q and the norm-zero subgroup is uniquely p-divisible. Thus the rational component group is prime to p, by the Neron model reduction and Lang's theorem. This checks all p-parts of the Tamagawa factors. The rank-zero formula gives
    #Sha(A_j/K)[p^infinity]=p^(2r)                        (2)
for all j.

In fact the group in (2) is elementary abelian. It is a finite module over O_(K(zeta_(p^j))) tensor Z_p; in the inert case its local DVR length is r, and in the split case the two DVR lengths are equal by complex conjugation (which exchanges the K-embeddings and sends sigma to its inverse), hence again r each. Each DVR has ramification index e_j. A module of length r<=p-1<=e_j is annihilated by p. Therefore
    Sha(A_j/K)[p^infinity] = (Z/pZ)^(2r)                 (3)
as abstract groups. This argument uses only lengths, not a purported canonical direct-sum splitting or the unknown leading scalar.

### 4. Norm-kernel exact sequence at every adjacent step

For every local place of L_(j-1), norms from L_j are surjective on E-points. At split places this is immediate. At unramified good places the finite-field norm is surjective by Lang's theorem and cyclic Tate-cohomology equality of orders; formal norms are surjective by successive trace on the unramified residue-field graded pieces and completeness. This includes places above p. At q, E has good reduction and p does not divide #E(F_q), so multiplication by p is invertible on E of the local field and its image lies in the norm image. At other bad places the extension is unramified and the curve has additive potentially good reduction (unramified base change preserves its geometric type); the component group has order <=4 and the connected reduction and formal group are residue-characteristic primary. Multiplication by p is again an automorphism. Complex places split. This is the HEAT-030 local argument, now applied to L_j/L_(j-1).

The equality of ranks and the absence of p-primary torsion imply the free point lattice has trivial Gal(L_j/L_(j-1))-action and every free class has an invariant representative by averaging cohomology on the prime-to-p torsion. Hence the quotient by the global norm is (Z/p)^4; H^1(Gal(L_j/L_(j-1)),E(L_j))=0 because the torsion cohomology vanishes and Hom(C_p,Z^4)=0. Thus restriction on Sha is injective. The exact trace sequence of abelian varieties over K, Shapiro, and local norm surjectivity give exactly
    0 -> E(L_(j-1))/N E(L_j) -> Sha(A_j/K)
       -> ker(cor:Sha(E/L_j)->Sha(E/L_(j-1))) -> 0.
The proof is the same lifting argument as HEAT-030: a global class in the kernel lifts to H^1(K,A_j); local injectivity from norm surjectivity makes that lift locally trivial. No assertion of corestriction surjectivity is needed for this sequence. Combining (2)--(3) proves
    ker(cor on p-primary Sha) = (Z/pZ)^(2r-4).             (4)
It follows that r>=2. If r=2, first use the injective restriction at j=1 and cor res=[p] to conclude Sha(E/K)[p]=0, hence its full p-primary group vanishes. Then (4) inductively kills the full primary group in every L_j. If the base primary group is instead known finite and r>2, the finite kernel in (4) implies all layer primary groups are finite. On finite primary groups the Cassels--Tate pairings are perfect, and restriction/corestriction are adjoint, so injectivity of restriction implies surjectivity of corestriction. In this case only, the exact orders are
    #Sha(E/L_j)[p^infinity] = #Sha(E/K)[p^infinity] * p^((2r-4)j).
No finiteness for r>2 is asserted without that base assumption.

### 5. Conductor congruence and witness density

One can simultaneously require q=1 mod p^n when selecting the nonzero point-pairing witnesses from HEAT-034. Denote the ratio-radical number field of that note by F_p and the torsion field by F0=K(E[p]); keep the saturation premise. Its group over K is an extension of V^2 semidirect (O_K/p)^* by a central kernel of size p over the torsion field. The commutator subgroup of Gal(F_p/K) maps onto the entire translation subgroup in the affine quotient: commute a lift of scalar 2 with each translation. It also contains the radical kernel by the nondegenerate cross-Weil-pairing commutator of two translation lifts established in HEAT-034. Conversely all commutators vanish in the abelian torsion quotient. Thus the maximal abelian subfield over K is F0.

For n>=1, F_p intersect K(mu_(p^n)) is abelian over K and therefore contained in F0. The order of Gal(F0/K) is prime to p, while the cyclotomic extension from K(mu_p) to K(mu_(p^n)) has p-power degree. The Weil pairing gives K(mu_p) subset F0. Therefore the intersection equals K(mu_p). Chebotarev and the finite-fiber description of the compositum now show that among the admissible split primes with nonzero j_q of HEAT-034, the additional congruence q=1 mod p^n has conditional density p^(-(n-1)). Equivalently the density among rational primes is
    (1/(2 p^(n-1))) * (a_p^*/t_p) * (1-1/p),
where t_p=(p-1)^2 and a_p^*=p-2 for split p, or t_p=p^2-1 and a_p^*=p for inert p. Every fixed n has positive density. This is not an assertion of a single q for infinitely many n. Nor does a nonzero j_q imply actual nonzero Theta_1 without an additional comparison theorem. If the unknown scalar is nonzero and the point-pairing comparison is established, this produces arbitrarily long finite tame p-towers with vanishing primary Sha. Neither hypothesis is proved uniformly here.

### 6. Exact checks and honest limits

The companion JS ran 24 exact multiplication-determinant fixtures in cyclotomic fields of orders p and p^2 (p=5,7,11,13 at level one; p=5,7 at level two). It uses polynomial models T^r+p*c*T with or without a higher term T^(p+1), r=2 or p-1, c=0,1. Bareiss elimination verifies norm valuation r in each case, including the boundary and the lower p-divisible term. The fixtures are models of (1), NOT actual CM theta values. It also computes exact point counts for (p,q)=(5,401),(7,197), obtaining #E34(F_q)=404 and 200 and checking p^2|(q-1)/4. These conductors already occur in HEAT-033's quaternion-model comparison (nonzero model M_2). They would give degree-25 and degree-49 examples if that model's identification with the true coefficient were proved. We do not make that inference here. There is no new direct actual theta evaluation at these conductors. 108678 exact assertions PASS, including intermediate Bareiss divisibility checks. The largest matrix is 42 by 42. The full repository test suite and independent formal proof checking were not run.

- HEAT-042 registered as a candidate specialized deduction, priority pending. The published rank-zero theorem and the prior HEAT-030/034 arguments are explicitly distinguished from the extension proved here.
- The result propagates an actual certificate across a finite tame tower; it does not produce actual quadratic nonvanishing at every test prime. It supplies no new unconditional prime of base Sha vanishing, no full base Sha finiteness, no absolute leading-term comparison and no proof of general BSD. The bad-17 certification has not been reported complete. The open normalization-sensitive uniform identity remains the key target; another prime census or model enumeration alone cannot close it.


---

## HEAT-043. Tame parity and finite-quotient control

**Status:** Candidate specialized deduction, priority pending. See full source and audit below.

# HEAT-043 — parity and finite-quotient control in tame cyclic layers

Continuation of HEAT-042 at c0cbe01bb8dc3aa5dd514bdfd212f1f3e55a5eac. Goal: remove the base-finiteness assumption from corestriction surjectivity and determine the possible residual augmentation orders. This is a deduction from HEAT-042, not a proof of its inherited CM/period inputs.

## 1. Statement

Use all hypotheses and conclusions (1)–(4) of HEAT-042, including a nonzero actual residual theta element of order r, 2 <= r <= p-1. Additionally assume E/Q has root number +1 (as for E34 and E210); no finiteness of the base Sha is assumed. Let S_j = Sha(E/L_j)[p^infinity], D_j its maximal divisible subgroup, F_j=S_j/D_j, d=corank_Zp Sha(E/Q)[p^infinity]. Write s=dim_Fp Sha(E/Q)[p]. All these primary groups are cofinitely generated, by the finite p-Selmer group and Pontryagin duality.

Then:

1. All adjacent corestrictions S_j -> S_(j-1) are surjective, and restriction identifies D_(j-1) with D_j; corank D_j=2d.
2. On finite quotients there is an exact sequence
   0 -> (Z/p)^(2r-4-2d) -> F_j -> F_(j-1) -> 0.
   The induced restriction on F is injective and cor res=[p].
3. r is even, s is even, and s <= r-2. In particular no actual residual order 3 can occur under these hypotheses.
4. v_p |F_j|=v_p |F_0|+(2r-4-2d)j. If d=r-2 then all F_j vanish, even without assuming that S_0 is finite. Thus if r=4, either S_0 is finite with s<=2 or d=2 and S_j is purely divisible of corank four at every level. This last dichotomy does not rule out either case.

The conclusion about r is an arithmetic consistency constraint, not a new unconditional prime of Sha vanishing.

## 2. Surjectivity without base finiteness

By HEAT-042, res:S_(j-1)->S_j is injective, cor res=[p], and the kernel of cor is elementary of dimension k=2r-4. The divisible groups are of the form (Qp/Zp)^a. The injection gives corank(D_(j-1)) <= corank(D_j), since images of divisible groups are divisible. The finite kernel of cor gives the reverse inequality: cor on D_j has finite kernel and image in D_(j-1). This follows by dualizing to a map of finite-rank free Zp-modules. Thus coranks agree. An injective map of divisible p-primary groups of equal finite corank is onto (its dual is a surjection of free Zp-modules of equal rank). Hence res identifies D_(j-1) and D_j, and cor on D_j is [p] after that identification. It is surjective, with kernel D_j[p].

The induced restriction of finite quotients is injective: if res(x) is divisible, it is the image of a divisible element, and injectivity upstairs gives x divisible. The Cassels–Tate pairing on each F_j is perfect alternating. By restriction/corestriction adjointness, injection of the induced restriction implies surjection of the induced corestriction. Together with surjection on D this implies surjection upstairs. More explicitly, lift the desired finite quotient class and correct its image by a divisible element.

For a class in ker(cor:F_j->F_(j-1)), take a lift x in S_j. Since cor(x) belongs to D_(j-1), subtract a divisible element with that same corestriction. The resulting lift lies in ker(cor:S_j->S_(j-1)). The kernel of this lift map is D_j[p]. Consequently the finite-quotient kernel is an elementary group of dimension k-corank(D_j). No use of BSD finiteness or nondegeneracy of a p-adic height was made here.

## 3. Quadratic self-twist and parity

Let c be complex conjugation on the dihedral extension L_j/Q, M_j=L_j^<c> (a fixed field, not asserted totally real), so L_j=M_j(i). Since p is odd, restriction from M_j identifies its primary Sha with the + eigenspace on S_j: the degree-two restriction/corestriction identities give inverse (1/2)cor on invariants. The CM endomorphism [i] on E/L_j is an automorphism and c[i]c^-1=[-i], so it interchanges the + and - eigenspaces isomorphically. Thus S_j is abstractly two copies of Sha(E/M_j)[p^infinity]. The same holds for maximal divisible groups and finite quotients. In particular corank D_0=2d and every F_j has order a fourth power of p: the primary finite quotient of Sha(E/M_j) has square order by its perfect alternating Cassels–Tate pairing. The same pairing implies its p-rank is even, by the usual decomposition of a finite symplectic abelian p-group into paired cyclic factors.

By Dokchitser–Dokchitser's p-parity theorem over Q, rank E(Q)+d is even because the root number is +1. Rank E(Q)=2 implies d even. The exact sequence of section 2 therefore gives
    2r-4-2d = v_p |F_j| - v_p |F_(j-1)| = 0 mod 4.
It follows r is even. This uses parity over Q only, not over M_j. The integer s is even as well: the exact sequence of p-torsion for Sha(E/Q) and its divisible subgroup is surjective onto the p-torsion of the finite quotient (subtract a divisible p-preimage), so s=d+dim F_Q[p], both even.

Finally res:S_0[p]->ker(cor:S_1->S_0) is injective by cor res=[p]. The source has dimension 2s by the quadratic self-twist, so 2s<=2r-4. For d=r-2 the finite-quotient kernel vanishes and cor on F_1 is an isomorphism. Res on F_0 is then also an isomorphism (finite groups of equal order), so their composition [p] is an automorphism of F_0. A finite p-group on which [p] is invertible must vanish. Exactness then gives F_j=0 for all layers. For r=4 the even nonnegative d<=2 gives the stated dichotomy.

## 4. Prior art and limits

Standard inputs: Tim and Vladimir Dokchitser, On the Birch–Swinnerton-Dyer quotients modulo squares, Annals of Mathematics 172 (2010), 567–596, Theorem 1.4/4.19 (https://annals.math.princeton.edu/2010/172-1/p11 ; https://arxiv.org/abs/math/0610290), publisher abstract and arXiv abstract inspected 2026-12-09; theorem also reported in the indexed theorem excerpt. Cassels–Tate pairing modulo the divisible subgroup and restriction/corestriction adjointness are classical; see Tom Fisher, The Cassels–Tate pairing and the Platonic solids, Proposition 2.16 (https://doi.org/10.1016/S0022-314X(02)0038-0), indexed proposition inspected; Morgan and Smith, Field change for the Cassels–Tate pairing and applications to class groups (https://doi.org/10.1007/s40993-024-00545-2), indexed Theorem 1.1 and Corollary 4.9 description. No external PDF opened as a document. The elementary divisible/finite-group argument and quadratic descent are standard techniques.

Jaswal, Tame theta elements and the Tate–Shafarevich group of congruent number curves of rank two (https://manvirjaswal.github.io/papers/congruent-rank-two/), indexed introduction inspected, including Theorems 1.1–1.2 and Corollary 1.4(ii); it already explicitly uses p-parity for root number -1 and obtains p-rank bounds at inert primes via a different critical value. Full text search via direct opening failed, so no claim of novelty for evenness or for the specialized bounds. The specialized application of the HEAT-042 kernel to arbitrary finite tame layers is a candidate deduction, priority pending; no claim of worldwide priority. Neither Jaswal's Fitting theorem nor quaternion formula is used.

## 5. Handoff and verification

Changed files: this note, heat-tame-parity-control-check.mjs (synthetic exact group arithmetic fixtures), ORIGINAL-PROOFS.md (candidate entry). The companion model checks the exact finite-quotient maps, adjointness of the alternating forms, elementary kernels and arithmetic parity for sample p and exponents; it is not a test of the actual CM theta values, nor a formal proof checker. An inline execution of the same model algorithm in the connector JavaScript runtime returned {"status":"PASS","checks":1472,"fixtures":24}. The committed .mjs file itself and the full repository suite were not separately executed. No new unconditional prime of Sha vanishing; the uniform nonvanishing/normalization problem and the bad-17 computation are not closed by this step. Next target: a genuine uniform bound or nonvanishing on the actual theta, rather than a larger prime census. In particular, proving that some admissible q has r<4 for every good p would suffice by HEAT-042 and the even-order constraint, but this is not proved here.



---

## HEAT-044. Projective tame control

**Status:** Candidate specialized deduction, priority pending.

# HEAT-044 — projective control of actual multiconductor tame theta elements

Continuation of HEAT-043 at ac5eacb06bf6895840e1b6ba729cc603f507a324. The task is to seek a uniform nonvanishing mechanism, not to extend the finite prime census. This note gives a projective specialization criterion and a lower bound for the number of degree-p layers certified by a single multiconductor leading term. It does NOT prove that such a quadratic term is nonzero for every good p.

## 1. Hypotheses and actual theta

Retain HEAT-030, HEAT-035, HEAT-042 and HEAT-043: K=Q(i), E=E_D with rank two over Q, central vanishing, no odd rational torsion, and root number +1. Fix a good p>=5 and a nonempty finite set S of distinct admissible rational primes (split in K, prime to 2Dp, p divides (q-1)/2 and p does not divide #E(F_q)). The following proof inherits the CM torsion formula, period normalization and rank-zero trace-kernel criterion of the cited stages.

Let L_q/K be the corresponding degree-p ring-class extension. The compositum L_S has Galois group G=product_(q in S) C_p: the degree-p inertia at each q is nontrivial in exactly its own factor, so the Galois subgroup of the product contains each coordinate factor. At every q in S the inertia is the corresponding coordinate factor; complex conjugation acts on G by inversion. Choose generators and a common embedding of all algebraic coefficients into a p-adic algebraic closure, and choose a finite unramified coefficient ring O containing all actual coefficients. Such a ring exists by the same prime-to-p CM torsion integrality argument as HEAT-031, now with integer modulus f*product q. Use ONE period convention throughout.

The actual element Theta_S is defined by character evaluations of the Hecke L-value divided by that period, with Euler factors at both primes above every q in S omitted. The finite Eisenstein sum of HEAT-031 for this modulus, grouping by the vector of split-coordinate ratio characters, establishes integrality in O[G]. The augmentation is exactly zero by central vanishing. Its reduction F belongs to k[t_1,...,t_m]/(t_i^p), where k=O/p, m=|S|. For F!=0 let d be its first total degree and H_d the corresponding homogeneous polynomial, written with monomial exponents <p. For F=0 set d=infinity.

For a nonzero vector a=(a_i) in F_p^m, let M_a be the degree-p quotient field cut out by sigma_i -> sigma^(a_i); proportional vectors give the same field. Write S(a)={q_i:a_i!=0}. Then M_a/K is totally ramified at both places over each q in S(a), unramified elsewhere, and dihedral over Q. At primes outside S(a) it is unramified. Define Theta_a by the actual primitive-conductor interpolation omitting exactly S(a).

Projection of Theta_S to O[C_p] is U_a Theta_a where U_a is the product of the omitted Euler factors for q in S minus S(a), expressed in the group ring using the Frobenius elements at these unramified primes. This is an equality by all characteristic-zero character evaluations. Each of the two augmentation values at a removed q is a p-adic unit: their product is #E(F_q)/q, a unit by admissibility, and each factor is integral because q is a p-unit. Thus U_a is a unit after reduction in k[C_p], and both projected and primitive-conductor theta elements have the same residual order. No comparison of their leading normalized scalars is made.

## 2. Transfer the one-layer arithmetic criterion to mixed ramification

For each M_a whose primitive theta has nonzero reduction of order r_a (necessarily <=p-1), the argument of HEAT-030 and HEAT-042 at degree p applies with S(a) as the ramified set, as follows. All nontrivial characters are primitive at every q in S(a). The unique least valuation in the cyclotomic evaluation gives r_a/(p-1) for every nontrivial character. The trace-zero abelian variety has maximal CM order Z[i,zeta_p] by exactly the same cyclic representation argument. Nonzero evaluations imply nonzero central L-value; the published rank-zero theorem of Burungale–Flach then applies. The p-adic Lie lattices and period argument are unchanged because the extension is unramified at p. Away from the ramification set all local checks are the unramified ones of HEAT-030. At each ramified q the residue field is unchanged (the cyclic extension of degree p is totally ramified there); the norm on the reduction is multiplication by p, invertible by admissibility. Hence the local norm is onto and the trace-zero component has Tamagawa number prime to p, exactly as in HEAT-042. This argument works independently at every q, not just at a single conductor. The same no-p-torsion fixed-point argument and rank stability give global norm cokernel (Z/p)^4 and injective restriction on Sha. Therefore
    #Sha(A_a/K)[p^infinity]=p^(2r_a),
    ker(cor:Sha(E/M_a)[p^infinity]->Sha(E/K)[p^infinity])=(Z/p)^(2r_a-4).
The same elementary-module argument applies, since the local CM length is r_a<=p-1. Thus HEAT-043 applies verbatim (the involution c and [i] still anticommute). If s=dim_Fp Sha(E/Q)[p], then every finite r_a is even and r_a>=2+s. In particular r_a=2 proves Sha(E/Q)[p^infinity]=Sha(E/M_a)[p^infinity]=0. These are deductions without assuming base Sha finite. They are conditional on correctness of the inherited period and CM arguments, not a new verification of those prior proofs.

## 3. Projective nonvanishing theorem

Under the projection for a, the substitution is t_i -> (1+t)^(a_i)-1, which has linear coefficient a_i. If d<p, the coefficient of t^d in the image is H_d(a); all lower coefficients vanish. Hence H_d(a)!=0 implies r_a=d. Conversely if r_a=d, H_d(a)!=0. The polynomial H_d cannot vanish on every vector of F_p^m: each variable has degree less than p, and induction using the univariate root bound proves injectivity of evaluation of such polynomials on the full grid, over k as well as over F_p. As d>0, a witness is nonzero. (The augmentation already gives d>=1.) Combining with section 2 proves
    if d<p then d is even and d>=2+s.
Equivalently F lies in I^min(p,2+s), where I is the augmentation ideal. This includes F=0 and d>=p; it gives no assertion about degrees >=p detectable by cyclic quotients.

A stronger quantitative statement follows. Choose a projective point e with H_d(e)!=0. Every projective line through e contains p other F_p-points; represent them by x e+b for x in F_p, with b a fixed independent vector. The polynomial H_d(x e+b) has degree d and leading coefficient H_d(e)!=0. It has at most d roots even when k is larger than F_p. There are (p^(m-1)-1)/(p-1) lines through e, and the sets of other points partition projective space. Therefore at least
    1+(p-d)*(p^(m-1)-1)/(p-1)
distinct degree-p fields M_a have r_a=d, whenever d<p. For m=1 the formula is 1. At d=2 this gives a proportion approaching at least (p-2)/p as m increases, and certifies p-primary vanishing both at the base and at every listed field. In the binary case at least p-1 of p+1 fields are certified. If one single-conductor axis has order 2, the multiconductor projection onto it is a unit times the one-conductor theta, so d<=2. The preceding theorem rules out d<2; hence d=2. This propagates an actual certificate across a family of distinct auxiliary conductors at the same p. It does NOT propagate between different test primes.

## 4. A genuinely different diagnostic: mixed quadratic terms

For two primes, H_2(X,Y)=A X^2+B XY+C Y^2. The coefficients A and C come from axis projections, and B from H_2(1,1)-A-C, using consistent period, embeddings, generators and the imprimitive normalization of Theta_S. The vanishing of the two axis coefficients alone does not imply H_2=0: a pure mixed term could certify all p-1 diagonal fields. In arbitrary group-ring models this possibility is real; no arithmetic occurrence is claimed. In fact Jaswal's unverified Proposition 5.2 predicts a square of one linear form under base vanishing, which would rule out a nonzero pure mixed term for the true theta. Hence this is also a falsifiable consistency diagnostic of that stronger conjectural-to-us result, not a contradiction to it.

The bottleneck now admits the following precise relaxation: for each good p, find any finite admissible set S whose ACTUAL multiconductor theta has a nonzero quadratic term. One need not require a single-conductor witness in this sufficient criterion. If the single-conductor characterization of Jaswal is correct, the relaxation is equivalent in existence; we have not proved that converse independently. In particular there is no argument here that increasing m forces d=2, no uniform bound on m, and no new test prime certified. All zero or higher-order theta families are compatible with the elementary projective argument.

## 5. Prior art and handoff

Source check 2026-12-09: Jaswal, Tame theta elements and the Tate–Shafarevich group of congruent number curves of rank two, https://manvirjaswal.github.io/papers/congruent-rank-two/ , indexed introduction and the description of Proposition 5.2 inspected; the indexed §2 equation (2.4), at https://hexagonmath.org/pdf/2612.00903v1#page=12, defines the multiconductor theta and augmentation variables. The paper explicitly uses the two-conductor Euler-factor projection and claims a stronger square-of-linear-form result under base vanishing using Fitting ideals and derived heights. These constructions are prior art and are not claimed original; the hard results from that preprint are not invoked here. Direct full-text opening failed, no PDF was opened as a document. Burungale–Flach, arXiv:2206.09874v3, https://arxiv.org/html/2206.09874v3, actual HTML abstract and introduction (including Theorem 1.2 description) checked; its rank-zero theorem application is inherited. Projective root bounds are elementary and standard. The candidate specialized deduction is the use of inherited rank-zero trace-kernel bounds for ALL projective cyclic directions, including finite orders above two without base finiteness. No exhaustive novelty audit or independent specialist review.

Changed files: this note, heat-tame-projective-control-check.mjs, ORIGINAL-PROOFS.md. The exact JS model function used to generate the committed test file was executed in the connector runtime: {"status":"PASS","checks":8408,"forms":3992,"models":28}. Checks include all nonzero binary quadratics over F_5,F_7,F_11,F_13, sample ternary degree-d products, and truncated group-ring substitutions. These are algebra fixtures, not actual multiconductor CM values. The stored .mjs was not separately run and the full repository suite was not run. No new unconditional prime of Sha vanishing, no proof of finiteness and no proof of absolute BSD. The next useful task is to produce a normalization-controlled actual mixed coefficient or prove an identity forcing it nonzero uniformly, not more model tests. Bad-17 remains pending unless separately certified.

---

## HEAT-045. Mod-p nonvanishing transfer: where rank 2 breaks

**Status:** Analysis. No new theorem. No priority claimed.

**Origin:** [theory-heat-modp-nonvanishing-transfer.md](theory-heat-modp-nonvanishing-transfer.md).

- Lemma: for fixed p, S_q = -2(34/q) C_p N_q j_q^2 mod p. So S_q mod p is either zero for all q, or nonzero for every q with j_q != 0. Varying the auxiliary datum at fixed p (Ono-Skinner, Bruinier, Vatsal/Cornut, Finis/Hida) therefore cannot prove C_p != 0. Characteristic-0 equidistribution (Michel-Venkatesh) does not see mod-p divisibility.
- Break: in ranks 0 and 1, uniformity in p comes from a fixed global nonzero number or point (L(E,1)/Omega, a Heegner point index). In rank 2, C_p is an intrinsically mod-p tame second derivative with no known characteristic-0 lift. The conjectural lift #Sha*Tam/32 is Tan's conjecture, and proving it would need a rank-2 mod-p Gross-Zagier comparison, which does not exist.
- Concrete target: prove (34/q)S_q = N_q j_(q,p)^2 mod p for all admissible (p,q), with S_q a p-independent integer. This requires a p-independent meaning for j_(q,p)^2.


---

## Fixed-q pairing reformulation — candidate specialized deduction

**Status:** Priority pending; classical chain rule and local height theory not claimed original.

# BSD heat — remove p-division from the tame pairing at a fixed conductor

Continuation of d4bbb8f8a10f386346cdba7f3083cf1bdd51e8a7, including the parallel mod-p nonvanishing transfer analysis. Goal: construct the p-independent quantity requested in its Section 4.1. We do so at fixed q, not uniformly over q, and do not claim a proof of Sha finiteness.

## 1. Statement

Let E=E34:y^2=x^3-1156x, K=Q(i), q split and good, q>=5, N=#E(F_q), and choose lambda above q. Let p>=5 be good, p|(q-1)/2, p not dividing N. In particular q!=p. Use the marked nontorsion Gaussian points Xplus,Xminus and their denominator generators d_X from HEAT-033. Write z=-x/y near the identity. Define in the local field

    W_q(X)= z([N]X)/(Psi_N(X)*d_X^(N^2)).

This depends on q, lambda, X, not p. The points [N]X are nonidentity formal points since the reduction has order dividing N. The denominator is nonzero since X is nontorsion. In the E34 setting q does not divide N: all rational 2-torsion reduces faithfully, so 4 divides N, and the Hasse bound implies N<2q for q>=7 (at q=5 a direct count suffices); hence q cannot divide N. (The Hasse inequality q+1+2sqrt(q)<2q holds for q>=7.) At a point with finite nonidentity reduction R, the local ratio z([N]X)/Psi_N(X) is a unit with reduction N/(D Psi_N(R)), where D is the invariant derivation D x=2y, D y=3x^2-1156. At a formal point X, the ratio is z(X)^(N^2) times a unit reducing to a sign. In both cases W_q(X) is a unit. Let W_q=bar W_q(Xplus)/bar W_q(Xminus) in F_q^*. Let log_g be the discrete logarithm for a primitive root g. Then the actual pairing as defined in HEAT-033 (Jaswal Definition 4.1, equation 4.1) satisfies

    4 N^2 j_(q,p) = log_g W_q mod p.                 (1)

This holds simultaneously for every admissible test prime p at a FIXED q. The definition of W_q is arithmetic, not a CRT lift of previously computed residues.

## 2. Proof

Let Y be the unique local p-division of X, by good reduction, p!=q, p not dividing N. It is nontorsion. Use the classical multiplication chain rule for division polynomials, twice:

    Psi_N([p]Y) Psi_p(Y)^(N^2)
      = Psi_(Np)(Y)
      = Psi_p([N]Y) Psi_N(Y)^(p^2).

Here every factor is nonzero. Work in K_lambda^*/(K_lambda^*)^p. In this quotient the p^2-power disappears. Since [N]Y is formal, the standard Laurent expansion for odd p gives Psi_p([N]Y)=p z([N]Y)^(1-p^2) times a principal unit. Principal units are p-th powers at q != p by Hensel. The formal multiplication law yields z([N]X)=p z([N]Y) times a principal unit. Therefore

    Psi_p(Y)^(N^2) = z([N]X)/Psi_N(X)   in K_lambda^*/(K_lambda^*)^p.

Divide by d_X^(N^2). Apply the tame logarithm used in HEAT-033, i.e. strip valuation using a fixed uniformizer and reduce the unit part, then take log_g modulo p. This is a homomorphism annihilating p-th powers; any uniformizer ambiguity for an element whose valuation is divisible by p has zero effect. The right hand side is itself a unit as verified below. The left has valuation divisible by p before applying the logarithm because N is invertible modulo p. In the formal case this is also seen directly from the Laurent expansion. Taking the ratio for Xplus and Xminus proves (1).

Unit and derivative computation: if R!=O is the reduction, it is killed by N. Since N is prime to q, the map [N] is etale, and Psi_N has a simple zero at R. The derivative of the formal coordinate z composed with [N] in the invariant tangent direction at R is N, because invariant differentials satisfy [N]^* omega=N omega and dz at O equals omega at O. Thus the quotient of the two functions extends regularly at R and has nonzero reduction N/D Psi_N(R). The point X specializes to R and d_X is a unit. This works even at 2-torsion (where D x=0 but D y!=0). If X is formal, the leading term of Psi_N is a sign times N z^(1-N^2); [N] scales z by N to leading order. Thus the quotient is a sign times z(X)^(N^2) times a principal unit. Dividing by d_X^(N^2) yields a unit because v(z(X))=v(d_X). The sign has no effect on a logarithm modulo an odd p. This is the formal formula of HEAT-033 raised to N^2, now derived from the same uniform object.

## 3. Consequence for the conjectural coefficient comparison

The integer quaternion sum S_q of HEAT-029 can be formed with full integer logs modulo q-1, independently of p. With (1), the desired C_(34,p)=1/2 identity reduces to a signed congruence. Indeed j^2=(log W)^2/(16N^4) and the sign in the actual comparison must be retained: Theorem 8.2 gives M_2=(34/q) S_q/2, and the stated target M_2=-(1/2)N*j^2. Consequently the correct signed congruence is

    16 N^3 (34/q) S_q + (log_g W_q)^2 = 0 mod p.    (2)

This corrects the missing minus sign in Section 4.1 of the parallel transfer note. Equation (2) is a *target*, not an identity established here. Let R_q be the product of distinct good primes >=5 dividing (q-1)/2 but not N. Then (2) for all admissible p at fixed q is equivalent by CRT to divisibility by R_q of one explicitly defined integer, with any fixed integer representative of log_g W_q. Independence of the lift follows since R_q divides q-1. No p-dependent point division remains. There is still no proof of the divisibility as q varies. Even a proof for one q would address only finitely many test primes.

## 4. Checks and prior art

Actual sources searched today 2026-12-09: Katherine E. Stange, Division polynomials for arbitrary isogenies, Research in Number Theory 12 (2026), article 53, https://link.springer.com/article/10.1007/s40993-026-00741-2 (abstract and introduction retrieved), describes the standard chain rule. Jaswal, Tame theta elements and the Tate–Shafarevich group of congruent number curves of rank two, https://manvirjaswal.github.io/papers/congruent-rank-two/ (indexed description of Definition 4.1 and derived heights retrieved), and https://hexagonmath.org/2612.00903v1 (deposit says primarily AI-generated without human understanding). The proof above uses only the explicit pairing definition, not the preprint's Fitting or quaternion theorem. Mazur–Stein–Tate, Computation of p-adic heights and log convergence, Documenta Math. extra (2006), indexed sections 2.3–2.4 and 2.8, describes related local denominator and sigma expressions. No claim of novelty for the chain rule, local invariant derivation, or height formalism. The specialized fixed-q reformulation is a candidate deduction; independent priority and full literature audit pending. No PDF was opened as a document.

The standalone checker evaluates normalized division polynomials by recursion in dual numbers (value and invariant derivative). It checks the finite-field formula N/D Psi_N(R) at nonidentity rational points R, including 2-torsion, against the independently computed p-division and Psi_p value. It uses exact BigInt arithmetic. Initial draft attempted a Fermat inverse modulo composite N; removed the loop before execution and used extended Euclid. Executed the exact committed function in the connector runtime: {"status":"PASS","checks":13933,"rows":[{"p":5,"q":41,"N":52,"points":25,"twoTorsion":3},{"p":5,"q":61,"N":72,"points":26,"twoTorsion":3},{"p":5,"q":241,"N":212,"points":26,"twoTorsion":3},{"p":5,"q":281,"N":272,"points":26,"twoTorsion":3},{"p":5,"q":401,"N":404,"points":26,"twoTorsion":3},{"p":5,"q":421,"N":452,"points":26,"twoTorsion":3},{"p":5,"q":541,"N":584,"points":26,"twoTorsion":3},{"p":7,"q":29,"N":40,"points":25,"twoTorsion":3},{"p":7,"q":113,"N":100,"points":26,"twoTorsion":3},{"p":7,"q":197,"N":200,"points":26,"twoTorsion":3},{"p":7,"q":281,"N":272,"points":26,"twoTorsion":3},{"p":7,"q":337,"N":356,"points":26,"twoTorsion":3},{"p":7,"q":421,"N":452,"points":26,"twoTorsion":3},{"p":7,"q":449,"N":436,"points":26,"twoTorsion":3},{"p":11,"q":89,"N":80,"points":26,"twoTorsion":3},{"p":11,"q":353,"N":320,"points":26,"twoTorsion":3},{"p":11,"q":397,"N":360,"points":26,"twoTorsion":3},{"p":13,"q":53,"N":68,"points":26,"twoTorsion":3},{"p":13,"q":157,"N":180,"points":26,"twoTorsion":3},{"p":13,"q":313,"N":340,"points":26,"twoTorsion":3},{"p":13,"q":521,"N":500,"points":26,"twoTorsion":3}]}. This tests the finite-field identity before the global denominator normalization; it does not compute actual theta or the quaternion sum. Formal case proved by Laurent expansion, not tested here by q-adic arithmetic. No full repository test suite or formal proof checker was run.

## 5. Handoff

Files: this note, heat-tame-fixed-q-pairing-check.mjs, ORIGINAL-PROOFS.md. The global bottleneck is now a purely finite-field/division-polynomial congruence (2), uniform as q varies, plus the outstanding actual-theta identification if using the quaternion model. The change removes p-division from the pairing and establishes the desired fixed-q object, but does not produce a global rational number independent of q, does not exclude infinitely many exceptional test primes, and does not settle bad 17 or prove finiteness of Sha. Next: seek a proof of (2) using the finite-field rational function N/D Psi_N and the quaternion weight, with sign conventions checked. Avoid claiming a CRT reformulation is the desired divisibility proof.



---

## Rational-point Frobenius kernel formula — candidate specialized deduction

**Status:** Priority pending; generalized isogeny division polynomials are prior art.

# BSD heat — rational-point kernel product and the tame pairing

Continuation of 34588ea0f105cfadf45806ac86084c2c6a03a3e8. Goal: eliminate the degree-N^2 division polynomial from the fixed-q pairing and expose an explicit product over the finite-field rational points. This does not establish uniform nonvanishing or Sha finiteness.

## 1. Exact derivative identity

Let E/F_q be the reduction of E34:y^2=x^3-1156x at a good rational prime q>=5, N=#E(F_q), and z=-x/y at O. All three nonzero 2-torsion points are rational, so 4 divides N. Also q does not divide N: for q>=7 Hasse gives 0<N<2q and N cannot be q since N is even; for q=5 the count is 8. Write D for the derivation dual to dx/(2y); Dx=2y, Dy=3x^2-1156.

Define the monic polynomial
    H_q(X)=product_(u in F_q, u^3-1156u a nonzero square)(X-u)
and F=-y H_q(x). There are (N-4)/2 roots. Its divisor is the sum of all nonidentity rational points minus (N-1)(O), each zero simple: at y!=0, x is a parameter and H_q has a simple root; at y=0, y is a parameter and H_q does not vanish. Its leading Laurent coefficient at O is +1 since x=z^-2+..., y=-z^-3+....

Let alpha=Fr_q-1 and beta=dual(alpha). Then beta alpha=[N] since alpha is separable with kernel E(F_q) and degree N. Both alpha and beta are separable since q does not divide N. The full E[2] is in ker alpha; alpha factors through [2] by the quotient property of this isogeny, and dualizing gives beta divisible by [2] as well. Hence ker beta contains the full E[2]. In particular the sum of its geometric kernel points is O (pair inverse points, and sum the 2-torsion). By the divisor criterion on a genus-one curve there is a rational function G with divisor beta^*(O)-N(O), normalized to leading Laurent coefficient 1 at O. It may be chosen over the algebraic closure, which suffices for the identity; its normalized divisor also descends it to F_q.

The product (G composed with alpha) F^N has divisor [N]^*(O)-N^2(O). Indeed pull back the divisor of G and add N times the divisor of F. Since alpha^* omega = a omega for a=-1 in F_q (Frobenius pulls back regular differentials to zero), the product has leading Laurent coefficient a^(1-N) at O. The classical division polynomial Psi_N in the convention Psi_2=2y has leading Laurent coefficient -N since N is even. Equality of divisors and leading coefficients therefore gives
    Psi_N = -N a^(N-1) (G composed with alpha) F^N.

For any R in E(F_q) minus O, use the local parameter w=z(P-R); its invariant derivative at R is 1. As P tends to R, F(P)=DF(R) w+O(w^2), while z(alpha P)=a w+O(w^2). Thus G(alpha P)= (a w)^(1-N)(1+O(w)). Substitution and cancellation prove the exact formula
    D Psi_N(R) = -N (D F(R))^N.                     (1)

This proof uses only the elementary isogeny divisor and differential identities, and does not rely on complex multiplication, an assumed leading term of BSD or an unverified theta comparison. The sign was retained in the finite-field checks.

## 2. Formula for the marked points

Retain the previous fixed-q stage and HEAT-033, with X=Xplus or Xminus a nontorsion Gaussian point, d_X its denominator generator, lambda a split place above q, and p>=5 a good prime with p dividing (q-1)/2 and not dividing N. Define a finite-field unit V_q(X) by
    V_q(X)= 1/(D F(R) * bar(d_X)^N)    if R=red_lambda X != O,
    V_q(X)= overline((z(X)/d_X)^N)     if R=O.
The second branch uses a local unit, as v_lambda(z(X))=v_lambda(d_X). The first branch is nonzero by the simple-zero proof. Explicitly
    DF(R)=-2 y(R)^2 H'_q(x(R))          if y(R)!=0,
    DF(R)=-(3 x(R)^2-1156) H_q(x(R))    if y(R)=0.
The previous local unit W_q(X)=z([N]X)/(Psi_N(X)d_X^(N^2)) reduces to -V_q(X)^N in BOTH branches: in the affine branch use (1) and the previous N/D Psi_N(R) formula; in the formal branch use the leading coefficients N of z([N]X) and -N of Psi_N. In the ratio for Xplus and Xminus the signs cancel exactly. Set V_q=V_q(Xplus)/V_q(Xminus). The previous identity 4 N^2 j_(q,p)=log_g W_q mod p then yields, since p does not divide N,
    4 N j_(q,p) = log_g V_q mod p.                   (2)

Thus the previously derived *target*, not established by this note, is reduced to
    16 N (34/q) S_q + (log_g V_q)^2 = 0 mod p.       (3)
It follows by substituting (2) in the conjectural normalized comparison M_2=(34/q)S_q/2=-(1/2)N*j^2. The quaternion-to-actual-theta identity and uniform comparison are not assumed as verified. Formula (3) eliminates two powers of N from the earlier fixed-q congruence and replaces the division polynomial of degree about N^2/2 with a product of degree (N-4)/2. No asymptotic runtime advantage is claimed over the existing O(log N) recurrence at a single point; the benefit is the simpler algebraic structure.

Equivalently H_q=gcd(X^q-X, (X^3-1156X)^((q-1)/2)-1) with monic gcd, by the finite-field square criterion. This offers an explicit polynomial object for a future comparison against the quaternion weights. Changing a denominator generator by a Gaussian unit does not alter (2) modulo p, since its order divides four. No statement about nonvanishing of V_q modulo p-th powers is deduced.

## 3. Literature and scope

Actual source consulted 2026-12-09: Katherine E. Stange, Division polynomials for arbitrary isogenies, Research in Number Theory 12 (2026), article 53, https://link.springer.com/article/10.1007/s40993-026-00741-2 , abstract, introduction, Section 7 examples, and indexed arXiv/ePrint introduction concerning generalized divisors and normalizations. This explicitly establishes generalized isogeny division polynomials and chain rules, following Mazur–Tate and Satoh. Andrew Snowden, Lecture 3: Abelian varieties, https://public.websites.umich.edu/~asnowden/teaching/2013/679/L03.html , retrieved explanation of the separability of 1-Fr and its rational-point kernel. No external PDF opened as a document. The general isogeny theory, product factorization up to scalar, and derivative technique are not claimed original; the specialized rational-point formula for this tame pairing and its application to (3) are candidate deductions, priority pending. No exhaustive novelty or independent specialist audit. The prior fixed-q pairing identity is inherited, not a new verification of the full definition in Jaswal.

## 4. Executed tests and handoff

The companion checker was executed in the connector JavaScript runtime using exact BigInt dual-number arithmetic. For all nonidentity rational points at 17 listed good primes it constructs F independently as a product, computes D Psi_N using the normalized division-polynomial recurrence, and verifies the exact signed identity (1), the nonzero derivative and the reduced unit identity. Results: {"status":"PASS","checks":10658,"points":3547,"rows":[{"q":5,"N":8,"roots":2,"points":7,"two":3},{"q":13,"N":20,"roots":8,"points":19,"two":3},{"q":29,"N":40,"roots":18,"points":39,"two":3},{"q":41,"N":52,"roots":24,"points":51,"two":3},{"q":53,"N":68,"roots":32,"points":67,"two":3},{"q":61,"N":72,"roots":34,"points":71,"two":3},{"q":89,"N":80,"roots":38,"points":79,"two":3},{"q":113,"N":100,"roots":48,"points":99,"two":3},{"q":157,"N":180,"roots":88,"points":179,"two":3},{"q":197,"N":200,"roots":98,"points":199,"two":3},{"q":241,"N":212,"roots":104,"points":211,"two":3},{"q":281,"N":272,"roots":134,"points":271,"two":3},{"q":353,"N":320,"roots":158,"points":319,"two":3},{"q":401,"N":404,"roots":200,"points":403,"two":3},{"q":421,"N":452,"roots":224,"points":451,"two":3},{"q":521,"N":500,"roots":248,"points":499,"two":3},{"q":541,"N":584,"roots":290,"points":583,"two":3}]}. This includes 51 two-torsion points; the affine denominator and the q-adic formal branch of (2) are mathematical deductions, not independently tested here at the marked Gaussian points. No actual theta or quaternion evaluation, no whole-repository test suite, no proof-assistant verification. The checker file is generated from the same executed function.

Changed files: this note, heat-tame-frobenius-kernel-check.mjs, ORIGINAL-PROOFS.md. Next concrete question: relate the logarithmic square of this explicit finite-field kernel product evaluated at the two fixed rational Gaussian points to the quaternion-weighted log-square sum in (3). There is no proof of that congruence, no new unconditional primary vanishing, no closure of the bad-17 computation, and no proof of finiteness of Sha. A fixed-q reformulation is not a single nonzero characteristic-zero object uniform in q and p.



---

## Integral conductor pairing compatibility — candidate specialized deduction

**Status:** Priority pending; prime-power quaternion comparison is empirical only.

# BSD heat — integral conductor modulus and prime-power lift of the tame pairing

Continuation of 376d765849da3c00cc8226d23db57031a827aa79. Goal: identify whether the finite-field/quaternion congruence has a stronger integral form, rather than only a mod-p coincidence. The pairing identity below is proved for composite moduli; the quaternion congruence is only experimentally checked. No new proof of Sha finiteness.

## 1. Composite-modulus pairing theorem

Retain E34, a good split q>=5, N=#E(F_q), the marked Gaussian points Xplus,Xminus, denominator generators d_X, choice of split place and primitive root g, and the units V_q(X) from the rational-point kernel note. Let m>1 be any odd divisor of q-1 with gcd(m,N)=1. In particular q is prime to m. For each nontorsion marked point X let Y be its unique local m-division: multiplication by m is an automorphism on the formal group and on the reduction group. Define a generalized logarithmic pairing by

    4 j_(q,m) = log_g ((Psi_m(Yplus)/d_plus)/(Psi_m(Yminus)/d_minus)) mod m.

Here log denotes the tame log of the unit part in the local field, using a fixed uniformizer. 4 is invertible modulo m. This is a definition extending the explicit prime pairing formula; it is NOT an assertion that the preprint's Fitting theorem holds at composite moduli. For m=p it is exactly the inherited explicit definition. Then

    4 N j_(q,m) = log_g V_q mod m,                    (1)

where V_q=V_q(Xplus)/V_q(Xminus). In particular all these composite pairings are compatible under divisibility m'|m: reduce j_(q,m) modulo m', and use (1) and invertibility of 4N.

Proof: work in K_lambda^*/(K_lambda^*)^m. The classical chain rule gives
    Psi_N(X) Psi_m(Y)^(N^2) = Psi_m([N]Y) Psi_N(Y)^(m^2).
All factors are nonzero since X is nontorsion. The last factor is an m-th power. The point [N]Y is formal; Psi_m([N]Y)=m z([N]Y)^(1-m^2) times a principal unit, because m is odd. Also z([N]X)=m z([N]Y) times a principal unit. Principal units are m-th powers (Hensel, m prime to q). Therefore Psi_m(Y)^(N^2)=z([N]X)/Psi_N(X) in that quotient. Divide by d_X^(N^2). The previous kernel derivative proof, independent of the test prime, gives reduction of the right-hand side as -V_q(X)^N. The sign is an m-th power because m is odd. Taking tame logs and cancelling N, which is invertible modulo m, gives (1) on the ratio. This also handles formal marked points by the previous Laurent argument. No new assertion about actual theta elements has entered the proof.

## 2. Maximal odd good conductor modulus

Let M_q be the largest divisor of q-1 whose prime factors are >=5, do not equal 17, and do not divide N. In contrast to the earlier squarefree R_q, this retains full prime powers. Put L_q=log_g V_q (choose any integer lift). Let S_q be the integer weighted quaternion log-square sum of the inherited model, with the same primitive root and chosen split square root of -1. Define

    Delta_q = 16 N (34/q) S_q + L_q^2.

Residue Delta_q modulo M_q is independent of the integer representatives of logs, since M_q divides q-1. Changing primitive root scales Delta_q by a unit square modulo M_q, so its vanishing is independent of the generator. From (1), the congruence Delta_q=0 mod m is equivalent to the purely explicit comparison
    (34/q) S_q = -N j_(q,m)^2 mod m
for every m|M_q, m>1. The conjectural comparison from the prime-level note requires only the squarefree divisor of M_q, NOT M_q itself. The stronger prime-power divisibility is a new empirical target, not a logical consequence of the known mod-p statement. We do not infer it from the theorem of Jaswal. It gives a more restrictive candidate integral identity to investigate and a way to test proposed structural proofs.

## 3. Exact independent finite-field comparison

The checker evaluates the full integer S_q, not just its mod-p residues, using the normal forms and norm-17 weights inherited from HEAT-029/033. It computes the other side by the rational-point kernel product and marked Gaussian coordinates from HEAT-033, without using a conjectural value of S_q. At each selected q it also independently evaluates the composite pairing at m=M_q by actual finite-field m-division and the standard division-polynomial recurrence (including 2-torsion handling), and checks N times its raw log equals log V_q modulo M_q. These are exact BigInt computations; the small normal-form and point-count operations use exact bounded integer arithmetic. The selection is all split prime q from 29 to 2500 having at least one admissible good p>=5 with p^2|q-1, subject to both marked points having affine reduction. Inadmissible and formal cases are separately counted, not claimed checked. The formal branch of (1) is mathematical, not tested here.

Executed output:
{
  "checks": 31387,
  "rows": [
    {
      "p": 7,
      "q": 197,
      "N": 200,
      "e": 2,
      "deltaModPower": 0,
      "SmodPower": 17,
      "LmodPower": 23
    },
    {
      "p": 5,
      "q": 401,
      "N": 404,
      "e": 2,
      "deltaModPower": 0,
      "SmodPower": 19,
      "LmodPower": 21
    },
    {
      "p": 5,
      "q": 601,
      "N": 612,
      "e": 2,
      "deltaModPower": 0,
      "SmodPower": 7,
      "LmodPower": 12
    },
    {
      "p": 13,
      "q": 677,
      "N": 680,
      "e": 2,
      "deltaModPower": 0,
      "SmodPower": 1,
      "LmodPower": 116
    },
    {
      "p": 5,
      "q": 701,
      "N": 692,
      "e": 2,
      "deltaModPower": 0,
      "SmodPower": 13,
      "LmodPower": 6
    },
    {
      "p": 5,
      "q": 1201,
      "N": 1252,
      "e": 2,
      "deltaModPower": 0,
      "SmodPower": 12,
      "LmodPower": 3
    },
    {
      "p": 5,
      "q": 1301,
      "N": 1252,
      "e": 2,
      "deltaModPower": 0,
      "SmodPower": 0,
      "LmodPower": 20
    },
    {
      "p": 7,
      "q": 1373,
      "N": 1300,
      "e": 3,
      "deltaModPower": 0,
      "SmodPower": 10,
      "LmodPower": 179
    },
    {
      "p": 11,
      "q": 1453,
      "N": 1460,
      "e": 2,
      "deltaModPower": 0,
      "SmodPower": 96,
      "LmodPower": 87
    },
    {
      "p": 5,
      "q": 1601,
      "N": 1604,
      "e": 2,
      "deltaModPower": 0,
      "SmodPower": 6,
      "LmodPower": 3
    },
    {
      "p": 5,
      "q": 1801,
      "N": 1872,
      "e": 2,
      "deltaModPower": 0,
      "SmodPower": 22,
      "LmodPower": 16
    },
    {
      "p": 5,
      "q": 1901,
      "N": 1832,
      "e": 2,
      "deltaModPower": 0,
      "SmodPower": 13,
      "LmodPower": 12
    },
    {
      "p": 13,
      "q": 2029,
      "N": 2120,
      "e": 2,
      "deltaModPower": 0,
      "SmodPower": 10,
      "LmodPower": 114
    }
  ],
  "composite": 13,
  "skippedFormal": 0,
  "skippedInadmissible": 1
}

All reported prime-power residues are zero, including modulus 343 at q=1373 and p=7. No assertion forces the prime-power residues to vanish: they are computed and reported, and a nonzero residue beyond p would be a valid counterexample to the strengthened empirical target. The q=1301,p=5 row has log V_q=20 mod25, showing that even a vanishing mod-p pairing can contain nonzero higher-power information. This is not a new unconditional prime of Sha vanishing, nor a counterexample to or proof of the prime-level conjecture. The checker uses the model quaternion weights, not direct actual theta evaluation.

## 4. Prior art and handoff

Source check 2026-12-09: Katherine E. Stange, Division polynomials for arbitrary isogenies, Research in Number Theory 12 (2026), article 53, https://link.springer.com/article/10.1007/s40993-026-00741-2 , actual abstract/introduction and classical chain rule retrieved. Manvir Jaswal, Tame theta elements and the Tate–Shafarevich group of congruent number curves of rank two, https://manvirjaswal.github.io/papers/congruent-rank-two/ , indexed introduction/Theorem 1.1 and statement of prime-level formula retrieved. The retrieved statement uses prime p and does not determine the uniform scalar; no claim of absence of a composite-level result elsewhere in the paper or literature. Generalized local height and chain-rule arguments are classical; only the specialized fixed-conductor compatibility and comparison experiment are recorded as candidate deductions, priority pending. No PDF was opened as a document. No exhaustive novelty audit or independent specialist review.

Files: this note, heat-tame-integral-modulus-check.mjs, ORIGINAL-PROOFS.md. Exact checker function executed in connector runtime; full repository suite not run. Next concrete task: explain why Delta_q has full good odd conductor divisibility, possibly via an integral identity on the norm-q quaternion data and rational-point kernel products, rather than assuming it. The fixed q compatibility alone does not impose any nonzero rational global invariant as q varies. The preprint's actual-theta identification and the comparison across all q are still not proved here. No new unconditional primary Sha certificate, no closure of bad 17 and no proof of Sha finiteness or BSD.


---

## HEAT-046. Rank 2: candidate global objects, p-free identity (T), census q<300000

**Status:** Literature audit + reduction + census. No new theorem. Finiteness of Sha for a rank-2 curve over Q remains open.

**Origin:** [theory-heat-rank2-global-objects.md](theory-heat-rank2-global-objects.md); scripts heat-c34-full-modulus-check.mjs, heat-c34-prime-power-check.mjs.

- Audit: Kolyvagin/W. Zhang/Kim 2609.15328 (finiteness ⟺ derived Heegner points, with the auxiliary prime l depending on p), Castella 2204.09608 (generalised Kato class kappa_p, p-adic), Banwait 2609.08431 and Chang–Xiao 2611.38422 (unit criterion, fails at p | Reg_p), Coates–Liang–Sujatha (corank bound only), Darmon/BDP/diagonal cycles (rank-1 objects). All of them work one prime p at a time. Rank 2 with finite Sha over number fields is known only when L splits into two simple zeros (base change); for an irreducible double zero over Q it is open.
- p-free target: (T_q) (34/q)S_q + N_q j_q^2 ≡ 0 mod n_q (n_q = odd part of q-1, prime to 17 N_q). (T_q) for all q ⟹ Sha(E34)[p]=0 for all p ∉ {2,3,17}, via the audited preprint Thms 1.1 and 8.2. With Sha[2]=0 and the 3-primary certificate, Sha(E34) is finite ⟸ (T) for all q plus finiteness of Sha[17^inf].
- Census: (T_q) holds for **all 12,926** primes q ≡ 1 mod 4 below 300000 (0 failures; largest modulus 74983). C ≡ 1/2 mod p^2 for p ≤ 100, mod p^3 for p ≤ 13, mod p^4 for p=3,5. Strong evidence that C is the reduction of the single rational number 1/2 (Banwait Q3). Not a proof.
- Proving (T) is a tame rank-2 Gross–Zagier formula (integral Mazur–Tate refined conjecture at level q). No known method.


---

## Rational-kernel addition law and composite pairing covariance

**Status:** Candidate specialized deduction/alternative proof; classical height bilinearity not claimed original; priority pending.

# BSD heat — rational-kernel addition law and composite alternating pairing

Continuation of 8df030856273bb2081f47ae9994243dbb5471a66. Goal: identify an integral structural constraint on the kernel side of the quaternion comparison. We prove a finite-field addition law and derive directly from explicit local functions that the composite tame pairing on the marked rank-two lattice is alternating. This does not prove the conjectural quaternion comparison or finiteness of Sha.

## 1. Rational-point kernel addition law

Retain E34, good split prime q>=5, N=#E(F_q), alpha=Fr_q-1 and F=-y H_q(x) as in the rational-kernel note. Then div(F)=alpha^*(O)-N(O), F has leading Laurent coefficient 1 at O and F(-P)=-F(P) since N is even. Put A(R)=DF(R) for nonidentity rational points, where D is the invariant derivative. For any P,Q in E(F_q) minus O with distinct x-coordinates, prove the exact identity

    A(P+Q) A(P-Q) (x(Q)-x(P))^N = A(P)^2 A(Q)^2.      (1)

Proof: on E x E, the divisor of x(Q)-x(P) consists of the diagonal and antidiagonal minus twice each coordinate identity divisor. Pull this formula back by alpha x alpha, and use div(F). The ratio of the two sides of the following rational-function equality has trivial divisor on the smooth proper integral surface, hence is constant:

    F(U+V) F(U-V)/(F(U)^2 F(V)^2)
      = (x(alpha V)-x(alpha U))/(x(V)-x(U))^N.

The constant is 1: take U to O with V generic. The left has leading term -z(U)^(2N-2) by oddness of F; the right has the same leading term since alpha^*omega=-omega and N is even. Now let U approach P and V approach Q with formal translated coordinates u and v. The lowest homogeneous numerator term on the left is A(P+Q) A(P-Q)(u+v)(u-v), and the denominator's is A(P)^2 A(Q)^2 u^2 v^2. The numerator of the right has leading rational homogeneous term v^-2-u^-2, since alpha kills P,Q and has differential -1. Its denominator has nonzero constant (x(Q)-x(P))^N. Equating the homogeneous terms, or taking u=t, v=c t over an algebraic extension with c not 0,+/-1, yields (1). Both P+Q and P-Q are nonidentity. This proves the claimed finite-field law without needing to evaluate singular expressions directly.

Also A(-P)=A(P). For the CM automorphism i, the root set of H_q is stable under x->-x: f(-x)=-f(x) and -1 is a square. Its degree (N-4)/2 is even since 4 divides N. Thus F(iP)=i F(P), and i^*omega=i omega implies A(iP)=A(P).

## 2. Denominator-normalized global addition law

Let Gamma be the Z-lattice generated by 2P1,2P2,2iP1,2iP2 in E(K), K=Q(i), with P1=(-16,120), P2=(-2,48). It is free of rank four by the inherited independence certificate; it is stable under i. At each finite prime let d_X generate the square-root denominator ideal of x(X) for any nonzero X in Gamma, as in HEAT-033. The following identity is exact up to a global Gaussian unit: for nonzero X,Y,X+Y,X-Y,

    C(X,Y) = (x(Y)-x(X))*d_X^2*d_Y^2/(d_(X+Y)*d_(X-Y))
       belongs to Z[i]^*.                            (2)

To prove this, write h_v(X)=v(d_X), the nonnegative order of its formal parameter if X reduces to O, zero otherwise. At good places all points have smooth reduction. At the two places over 17, P1 and P2 reduce to smooth points of y^2=x^3 (neither is (0,0)); the smooth reduction locus of this minimal Weierstrass model is a subgroup, stable under i, so all elements of Gamma have smooth reduction. At the dyadic place the two doubled generators are formal: their x-coordinates are (353/60)^2 and (145/12)^2, by the duplication formula, and i preserves the formal subgroup of this integral model. Hence Gamma lies in the formal subgroup there. These checks are specific to the given marked points and do not assume all E(K) has smooth reduction.

At each place these conditions suffice for
    v(x(Y)-x(X))=h_v(X+Y)+h_v(X-Y)-2h_v(X)-2h_v(Y).
Indeed if both X,Y are formal, write u=z(X),v=z(Y). On the short integral model, x(u)=u^-2 plus an even integral power series, so x(v)-x(u)=(u^2-v^2)/(u^2 v^2) times a unit; the formal addition law and its odd inverse imply z(X+Y)=(u+v) times a unit and z(X-Y)=(u-v) times a unit. The factors are units even at residue characteristic 2, by formal divisibility and constant term 1. If exactly one point is formal, its x dominates and both sums reduce to nonidentity. If both have finite smooth reduction with different x, the valuation is zero. When their finite reductions have the same x and nonzero y (odd residue characteristic), they are equal or opposite, and x is a smooth parameter because 2y is a unit. The valuation of the x difference is then the formal order of the corresponding difference or sum, with the other nonformal. If y=0 at the common smooth reduction, it is a nonidentity 2-torsion reduction; the root of the cubic is simple by smoothness and lifts to an actual 2-torsion T by Hensel. Translate by T: the x-coordinate is an even power series in the translated formal parameter, with nonzero quadratic coefficient a unit (y is a smooth parameter, and f'(x(T)) is a unit). The x difference factors as (u^2-v^2) times a unit, giving the orders of both sums. This covers all smooth odd-residue cases, including 17; the dyadic case was already formal. Hence every finite valuation of C is zero, proving (2).

Now fix q and m as in the preceding composite-modulus note, and the same place lambda and generator g. Let V_q(X) be its explicitly constructed unit for each nonzero X in Gamma, including the formal branch. Define
    Q(X)=N^(-1) log_g V_q(X) in Z/m,   Q(O)=0.

We prove the parallelogram law for nonzero X,Y,X+Y,X-Y, even when their reductions coincide or are formal. Work in the characteristic-zero local field at lambda. Apply the same two-variable divisor argument to [N] and the classical Psi_N instead of alpha and F. Its leading coefficient is -N with the usual Psi_2=2y convention; this gives exactly

    Psi_N(X+Y) Psi_N(X-Y)/(Psi_N(X)^2 Psi_N(Y)^2)
       = (x([N]Y)-x([N]X))/(x(Y)-x(X))^(N^2).

All denominators are nonzero since Gamma is torsion-free and X is not +/-Y. The formal points [N]X,[N]Y are nonzero and not equal up to sign. Their z-parallelogram quotient differs from x([N]Y)-x([N]X) by a principal unit, using the even x and odd formal group factorization above (all unit factors are 1 modulo lambda). Write W(X)=z([N]X)/(Psi_N(X)d_X^(N^2)) as in the prior notes. Divide the preceding formal quotient by the Psi_N quotient and include the denominators. In the local multiplicative group modulo principal units one obtains

    W(X+Y)W(X-Y)/(W(X)^2 W(Y)^2)= C(X,Y)^(N^2).

Every W is a unit, and its reduction equals -V_q(X)^N by the preceding rational-kernel theorem, including formal X. Hence taking logs and dividing by N^2 gives
    Q(X+Y)+Q(X-Y)-2Q(X)-2Q(Y)=log_g C(X,Y)=0.          (3)
The last equality follows from (2): a Gaussian unit has order dividing 4 and its log in the odd-modulus target is zero. This derivation handles the degenerate reduction cases not covered by (1).

The function Q is even (A(-R)=A(R), formal z changes sign) and is i-invariant (A(iR)=A(R), formal z(iX)=i z(X), denominator ideals unchanged). Choice of denominator generators does not change it since the log kills Gaussian units.

Equation (3) extends to X=+/-Y: for nonzero X choose Z independent of X in the free rank-four lattice. Apply the already proved law at (2X,Z), (X+Z,X), (X-Z,X), and (X,Z), then subtract: 2Q(2X)=8Q(X). Since m is odd this gives Q(2X)=4Q(X). Zero arguments follow directly. Polarize:
    B(X,Y)=(Q(X+Y)-Q(X-Y))/4.
The standard algebraic polarization of the parallelogram law with 2 invertible makes B symmetric bilinear and B(X,X)=Q(X). For clarity, for each fixed Y, (3) gives B(X+Z,Y)+B(X-Z,Y)=2B(X,Y); swapping X and Z and using oddness in the first variable gives B(X+Z,Y)-B(X-Z,Y)=2B(Z,Y). Adding and cancelling 2 proves additivity. Symmetry gives additivity in Y.

## 3. Alternating rank-two pairing and basis invariance

By CM invariance B(iX,iY)=B(X,Y), so B(iX,Y)=-B(X,iY). Restrict to the rank-two real lattice generated by A1=2P1, A2=2P2. Then
    b(X,Y)=B(iX,Y)
is alternating and bilinear over Z, with values in Z/m. The generalized explicit tame pairing of the preceding note is precisely
    j_(q,m)=b(A1,A2),
since Xplus=iA1+A2 and Xminus=-iA1+A2 and Q is even. Thus for any integral 2-by-2 matrix T changing the marked generators, the corresponding value is det(T)*j_(q,m) modulo m. This establishes basis covariance at every composite modulus independently of the unverified derived-height identification in Jaswal. In particular changing a Z-basis cannot remove a zero pairing, nor can a change whose determinant is a unit mod m change its vanishing. This concerns the pairing, not the normalized theta coefficient when one changes the global regulator convention.

The alternating form has rank at most two on the real lattice. Its one value j remains completely undetermined by bilinearity or CM invariance alone: any value in Z/m yields a formal alternating form. Therefore the addition identities do NOT imply the target M_q | Delta_q or its nonvanishing. They do provide necessary normalization and compatibility tests for a proposed quaternion-to-pairing proof.

## 4. Prior art, exact checks and limits

Actual web source check 2026-12-09: Katherine E. Stange, Division polynomials for arbitrary isogenies, Research in Number Theory 12 (2026), article 53, https://link.springer.com/article/10.1007/s40993-026-00741-2 , HTML introduction and displayed classical chain/coordinate relations; the article's isogeny theory explicitly follows Mazur–Tate and Satoh. Mazur–Stein–Tate, Computation of p-adic heights and log convergence, Documenta Math. extra (2006), indexed Sections 2.3–2.4 describe local sigma and cross-ratio pairing formulas; Papanikolas, Canonical heights on elliptic curves in characteristic p, indexed Theorem 3.3 gives the sigma parallelogram law. Silverman local height proposition quoted in indexed https://www.numdam.org/item/10.5802/jtnb.820.pdf#page=13 gives the usual nonsingular-reduction local height formula. Jaswal, https://manvirjaswal.github.io/papers/congruent-rank-two/ , indexed introduction states its prime pairing agrees up to sign with a Mazur–Tate/derived-height pairing, and discusses Theorem 4.3. We read indexed text and HTML only, not a PDF as a document. The general height bilinearity, CM adjointness and sigma identities are established mathematics, not new results. The specialized rational-kernel derivative identity (1) and explicit composite-modulus descent to the marked lattice are recorded as candidate derivations/alternative proof of compatibility; no novelty claim for the alternating form itself. No exhaustive priority audit or specialist verification.

The exact checker constructs A(R) by products, not via a division-polynomial recurrence, and checks (1) for every ordered pair with distinct x, and CM/inversion invariance, at ten split good q. Executed function in connector runtime: {"status":"PASS","checks":202742,"pairs":100156,"rows":[{"q":5,"N":8,"pairs":38},{"q":13,"N":20,"pairs":326},{"q":29,"N":40,"pairs":1446},{"q":41,"N":52,"pairs":2502},{"q":53,"N":68,"pairs":4358},{"q":61,"N":72,"pairs":4902},{"q":89,"N":80,"pairs":6086},{"q":113,"N":100,"pairs":9606},{"q":157,"N":180,"pairs":31686},{"q":197,"N":200,"pairs":39206}]}. This tests the finite-field formula, not the global denominator valuation proof or the full composite pairing and not actual theta values. The test file is generated from the same executed function. Full repository test suite not run.

Changed files: this note, heat-tame-kernel-addition-check.mjs, ORIGINAL-PROOFS.md. No new unconditional prime of Sha vanishing, no bad-17 closure, no proof of M_q | Delta_q, no proof of Sha finiteness or BSD. The next step must use the particular quaternion weights (or actual CM theta values) to identify the undetermined scalar; a further abstract parallelogram law cannot force that identity.



Integration note: while this derivation was being prepared, the branch advanced to 495a369f6fe124eab347e43674a150eedaaefbc2 (parallel rank-two global-objects audit and full-modulus census). Its files and register entries are preserved. The parallel census is reported there, not independently rerun in this stage. No claim is made that our addition law proves its target (T).

---

## HEAT-046. Integral form of the identity behind C_(34,p)=1/2

**Status:** Conjecture with strong numerical support. No proof. No priority claimed beyond noting that Jaswal works mod p only.

**Origin:** [theory-heat-c34-integral-identity.md](theory-heat-c34-integral-identity.md); script [heat-c34-integral-identity-check.mjs](heat-c34-integral-identity-check.mjs).

- With j_q defined by dividing by a composite m (Psi_m), the identity (34/q)S_q = -N_q j_q^2 holds mod m = (odd part of (q-1)/2 prime to N_q) for all 4753 primes q<=1e5, with 0 failures. The quaternion element lies in I^2 mod m.
- Prime powers 3^2..3^7, 5^2..5^5, 7^2..7^4, 11^3, 13^3, 17^2, 19^3 and squares of many primes occur. This is not implied by the prime case, unlike the squarefree case (CRT).
- The identity also holds at p=3 and at the bad prime p=17, both outside Jaswal's hypotheses.
- Meaning: the tame scalar behaves like the reduction of a single rational number (1/2), as Tan's conjecture predicts. Proving the identity for all q would give Sha(E34)[p]=0 for all good p>=5. So it is a sharper reformulation, not an easier problem.
- A reachable sub-goal: extend Jaswal Thm 1.1(i) (q-independence) to (Z/p^k)[G].


---

## Rational CM modular moment and cyclotomic twist-span obstruction

**Status:** Specialized representation and obstruction; standard CM modularity, Mellin identity and induction theory excluded from novelty. Priority pending.

# BSD heat — a rational modular form for the actual tame quadratic moment, and a twist-span obstruction

Continuation of fc9b0ad7e42770c8d4df1d56d96e2ccc1a49b74e. The previous parallel global-objects audit formulated the integral comparison (T), with extensive numerical evidence but no proof. This stage builds an explicit rational weight-two cusp form whose normalized central modular symbol is the actual CM quadratic moment. It shows why the ordinary Dirichlet-twisted modular symbols of the fixed E34 newform cannot simply be substituted for that symbol. Neither the uniform nonvanishing nor the quaternion comparison is proved.

## 1. Actual anticyclotomic theta, not a cyclotomic replacement

Use K=Q(i), E=E34:y^2=x^3-1156x, its conductor N_E=18496, and its algebraic Hecke character psi with infinity type (1,0) in the normalization of the actual-theta notes. Its conductor ideal is (68): the explicit primary-generator character of HEAT-031/HEAT-037 has modulus (68) and the standard CM conductor relation N_E=4*Norm(cond psi) gives equality. At an integral ideal prime to 68 generated by the unique primary a+bi (a odd, b even, a+b=1 mod4), psi((a+bi))=(34/(a^2+b^2))*(a+bi). Here the quotient in parentheses is the Jacobi symbol. In particular its values lie in Z[i] and psi(conjugate ideal)=conjugate psi(ideal).

Let q be a good rational split prime, q not dividing 68, and m>1 any odd divisor of (q-1)/2. Choose b_q^2=-1 mod q and primitive root g. Define
    lambda(a+bi)=log_g((a+b_q b)/(a-b_q b)) mod m.
It is well-defined on ideals prime to q because multiplication by a Gaussian unit changes the ratio by 1 or -1, whose log modulo m is zero. It is onto by the Chinese remainder theorem in Z[i]/q. The two local components of the character on split residue units (u,v) are inverse to each other; conjugation negates lambda. Fix the label convention so character evaluation uses +lambda. Using the conjugate CM character instead reverses this labeling; the centered square weight below is unchanged after conjugating the ideal sum.

For each j in Z/m set, with t=exp(2*pi*i*z),
    F_j(z)=sum_(integral ideals a prime to 68q, lambda(a)=j) psi(a) t^Norm(a).
For every character chi of C_m, f_chi=sum_j chi(j) F_j is the imprimitive Hecke theta series of psi times chi(lambda). The classical CM theta-series theorem gives a weight-two cusp form at level N_E*q^2 with trivial nebentypus. Indeed nontrivial chi is ramified with exponent one at BOTH q places, since the local characters are nontrivial and inverse, and unramified outside q; its restriction to rational integers is trivial. Hence f_chi is a newform of exact level N_E*q^2 for chi nontrivial. For the trivial chi, f_1 is the q-depletion
    f_E(z)-a_q(E) f_E(qz)+q f_E(q^2 z)
at that level, by the good-prime Euler factor. The same formula holds on replacing psi by its conjugate, with inverse ring class labels. Fourier inversion gives each F_j in S_2(Gamma_0(N_E*q^2), C); their Fourier coefficients are Gaussian integers, not merely numbers approximated by L-values.

Write the actual theta element with this same choice of labels, Euler-factor omission and fixed real period Omega as
    Theta_(q,m)=sum_j B_j sigma^j,
    B_j = (2*pi/Omega) integral_0^infty F_j(iy) dy.      (1)
This follows by applying the Mellin formula to every character evaluation L^(q)(psi*chi,1)/Omega and using Fourier inversion. At s=1 the integral converges at both cusps by cuspidality; (1) is the central modular symbol for F_j, not an unjustified termwise sum at the central point. Algebraicity and integrality at the good primes p dividing m are the inherited classical CM Eisenstein-value arguments in HEAT-030/031, applied at the full modulus 68q, which is prime to each such p. Equation (1) does not identify the values with the quaternion model; it does not rely on the unreviewed Jaswal Theorems 1.1 or 8.2.

## 2. A single rational cusp form per conductor and quotient

Let h=(m-1)/2 and w(j) be the square of the unique representative of j in [-h,h]. Define
    G_(q,m)=sum_j w(j) F_j.
Because conjugating ideals interchanges j with -j and conjugates psi, the coefficients of F_(-j) are the coefficientwise conjugates of F_j. Since w(-j)=w(j), G_(q,m) has INTEGER rational Fourier coefficients. It is a cusp form at the same level. Its normalized central modular symbol is exactly
    Q_(q,m)=(2*pi/Omega) integral_0^infty G_(q,m)(iy) dy
           =sum_j w(j) B_j.                            (2)

The weights are integers and w(j)=j^2 mod m, so Q is a well-defined representative of the actual second power moment modulo each p|m (or modulo m in a coefficient ring localized appropriately at its prime factors). Changing centered representatives does not change this residue. No rationality of the period-normalized central value is asserted just because the Fourier coefficients are rational. If p>=5 is good and p divides m, projection to C_p at the same conductor sends the full theta to the actual degree-p theta. No additional Euler factors enter. Under the inherited rank-two assumptions and the first-order vanishing result of HEAT-030/044 (augmentation zero, residual order never one), its quadratic augmentation coefficient M_2 satisfies
    Q_(q,m) = 2 M_2 mod a prime over p.                 (3)
Indeed j^2=2 binom(j,2)+j, and the first moment is zero modulo p. When admissibility p not dividing #E(F_q) holds, Q_(q,m) nonzero modulo p gives the actual quadratic certificate of HEAT-030 and hence vanishing of the base p-primary Sha. This is a new representation of that sufficient test, not a new successful prime. It also supplies a precise normalization-controlled target for a modular-symbol implementation at the correct level, independently of the quaternion formula.

## 3. Exact Fourier support: every nontrivial character occurs

Write W(X)=sum_j w(j) X^j in Z[X]/(X^m-1). The centered square has an exact cyclic finite difference:
    (1-X)^2 W(X) + m X^(-h)(1+X) = 2 sum_(j=0)^(m-1) X^j.  (4)
Proof: away from the wrap of the centered interval, the second backward difference of the integer square is 2. At the two indices -h and 1-h it is 2-m. This proves equality coefficient by coefficient; it includes m=3. Thus, for any nonidentity complex m-th root x,
    W(x) = -m x^(-h)(1+x)/(1-x)^2 != 0.                (5)
The inequality uses odd m, which excludes x=-1. At x=1 the sum of squares is positive. Fourier inversion now gives the exact decomposition
    G_(q,m) = (1/m) sum_chi W(chi(1)^(-1)) f_chi.        (6)
Every coefficient in (6) is nonzero, including the trivial character. It is not possible to obtain the moment form merely by selecting one anticyclotomic character or omitting the primitive components via a linear combination identity. The primitive eigenforms in (6) are distinct: automorphic induction of the CM characters is equal only if the underlying characters agree or are conjugate, by restriction of the associated induced Galois representations (equivalently the uniqueness of CM Hecke data). Conjugacy interchanges infinity types (1,0) and (0,1), and distinct chi give distinct characters of K. Consequently the span of their common-away-from-level Hecke eigenspaces is a direct sum. This is a statement over characteristic zero, not a claim that reductions mod p are linearly independent. In fact (4) makes the congruence issue visible. The primitive part of G cannot be an oldform at level N_E alone, by exact conductors and strong multiplicity one.

The same argument excludes G from the complex linear span of ordinary Dirichlet twists of the fixed E34 form (allowing their q-depletions or oldforms in a common level). A Dirichlet twist by eta corresponds to the norm pullback psi*(eta o Norm). Its local finite character at split q is a character of uv, not u/v. Equality with psi*chi(lambda) would force eta|F_q^*=chi and eta|F_q^*=chi^(-1), by separately taking u=1 and v=1. Thus chi^2=1; since its order is odd, this excludes all nontrivial chi. For any broader conductor, an equality would already force the same two local restrictions; conjugating psi is not an alternative because of infinity type. Equivalently nontrivial anticyclotomic eigensystems do not occur in the Dirichlet twist span. Ordinary oldform degeneracy operations and Euler depletion do not change the eigenvalues away from their conductors. Since every nontrivial chi occurs in (6), the span cannot contain G.

This rules out a specific naive route via the usual fixed-curve cyclotomic modular symbols. It does NOT rule out Rankin-Selberg symbols, anticyclotomic symbols, Hecke correspondences on other modular curves, or identities involving only their central values. In particular no obstruction to the BSD conjecture itself is inferred. Nonzero Fourier coefficients of G do NOT imply Q_(q,m) nonzero, much less nonzero modulo p. Equations (2)-(3) identify exactly the needed central-period divisibility, which cannot be replaced by a q-expansion nonvanishing argument or a Sturm-bound check.

## 4. Literature audit and tests

Actual web search 2026-12-09 retrieved Eric Stubley, Classical forms of weight one in ordinary families, J. Théor. Nombres Bordeaux 35 (2023), Section 2.3 and Lemma 2.7 excerpt, https://jtnb.centre-mersenne.org/item/10.5802/jtnb.1242.pdf#page=9 (CM theta construction and its associated Galois representation context); Eyal Goren's theta-series notes Theorem 5, https://www.math.mcgill.ca/goren/GS/Thetas.pdf#page=11; and the Hecke-Weil-Shimura theta theorem in Molin-Page, ANTS XV, Theorem 37, https://people.maths.bris.ac.uk/~jb12407/ANTS-XV/papers/ANTS-XV_molin-page.pdf#page=22. These were indexed excerpts, not a visual PDF audit. Strong multiplicity one and uniqueness of induction in the fixed quadratic CM field are standard inputs; no original claim for those theorems. Retrieved publisher excerpt of Bettin-Drappeau, Limit laws for rational continued fractions and value distribution of quantum modular forms, Section 2.2, https://londmathsoc.onlinelibrary.wiley.com/doi/10.1112/plms.12485, records the usual modular-symbol integral. The current Jaswal abstract/introduction (https://manvirjaswal.github.io/papers/congruent-rank-two/) explicitly leaves the constant undetermined and distinguishes CM ring-class layers from other refined conjectures; the deposit https://hexagonmath.org/2612.00903v1 declares no human understanding of the primarily AI-generated contribution. No difficult theorem from it is newly invoked. No external PDF opened as a document. The theta and modular symbol constructions are standard. The explicit centered-square Fourier decomposition and specialized twist-span obstruction for the E34 target are project deductions, priority not established and not claimed as new general number theory.

The exact checker constructs Gaussian ideal coefficients by enumerating their unique primary generators, verifies the cyclic identity (4) at every coefficient, conjugation, the q-depleted augmentation, and rational square-moment coefficients through norm 1600 for seven quotient configurations. It uses exact bounded integer arithmetic (all arithmetic intermediates in the fixtures are within the safe integer range). Executed function in connector JS runtime:
{
  "status": "PASS",
  "checks": 754771,
  "rows": [
    {
      "q": 13,
      "m": 3,
      "bound": 1600,
      "ideals": 475,
      "nonzeroMoment": 145,
      "firstMomentIndex": 5
    },
    {
      "q": 29,
      "m": 7,
      "bound": 1600,
      "ideals": 516,
      "nonzeroMoment": 181,
      "firstMomentIndex": 5
    },
    {
      "q": 41,
      "m": 5,
      "bound": 1600,
      "ideals": 529,
      "nonzeroMoment": 173,
      "firstMomentIndex": 5
    },
    {
      "q": 61,
      "m": 15,
      "bound": 1600,
      "ideals": 537,
      "nonzeroMoment": 200,
      "firstMomentIndex": 5
    },
    {
      "q": 101,
      "m": 25,
      "bound": 1600,
      "ideals": 543,
      "nonzeroMoment": 201,
      "firstMomentIndex": 5
    },
    {
      "q": 197,
      "m": 49,
      "bound": 1600,
      "ideals": 549,
      "nonzeroMoment": 203,
      "firstMomentIndex": 5
    },
    {
      "q": 1373,
      "m": 343,
      "bound": 1600,
      "ideals": 553,
      "nonzeroMoment": 204,
      "firstMomentIndex": 5
    }
  ]
}
No modular-symbol central integration or actual CM theta coefficient computed in this stage. No new prime of Sha vanishing; full repository test suite not run. The file is generated from the same executed function.

## 5. Handoff and next genuine problem

Changed files: this note, heat-tame-modular-moment-check.mjs, ORIGINAL-PROOFS.md. There is now a rational modular form with integral Fourier coefficients for the actual moment (rather than the quaternion model) at each q,m, but its normalized central symbol (2) is not controlled by the usual cyclotomic symbols of f_E. The remaining substantive target is a period comparison or arithmetic correspondence identifying that central symbol with the square of the rational-point kernel pairing, with normalization checked. Equation (6) shows that the naive fixed-curve Dirichlet-twist substitution cannot supply it. The integral quaternion identity (T), bad-17 certification and finiteness of Sha(E34) remain open here; no proof of BSD. Further coefficient enumeration is not a solution to central-value nonvanishing.



Integration note: the branch advanced concurrently to f33c07f0da4648f0f32d563fcde3d163b3b6dfcf with a parallel integral identity census extending the model checks at primes 3 and 17. Its changes and original-proofs entries are preserved. Those computations were not independently rerun here and do not close the bad-17 Selmer problem or prove the conjecture.


## QK-001. Rank 2 over quadratic fields: full BSD census (2026-12-09)

**Status:** known/standard mechanism; the explicit census and the exact #Sha(E/K) values are new *data*, not a new method. Date: 2026-12-09.

## Statement

Let `(A, B, D)` be any of the 3899 rows of `pairs.txt`: `A`, `B` are Cremona isogeny classes of conductor < 5000, both of analytic rank 1, `D` a fundamental discriminant with `E_B ~ E_A^D` (quadratic twist, up to isogeny; 56 rows have `A = B`, the CM self-twists). Let `E = A1` (optimal curve) and `K = Q(sqrt D)` (2520 imaginary, 1379 real fields; 155 distinct `D`, `|D| <= 952`; 4113 distinct classes occur).

**Theorem.** For every row: `ord_{s=1} L(E/K,s) = rank E(K) = 2`, `Sha(E/K)` is finite, and the full BSD formula holds for `E/K`:

    L''(E/K,1)/2 = #Sha(E/K) * Omega_{E/K} * Reg(E/K) * prod_v c_v / #E(K)_tors^2

with `#Sha(E/K) = 1` in 3892 rows and `#Sha(E/K) = 4` in 7 rows:

| A | B | D | #Sha(E/Q) | #Sha(E^D/Q) | #Sha(E/K) |
|---|---|---|---|---|---|
| 800a | 3136t | -280 | 1 | 1 | 4 |
| 1440j | 4800a | -120 | 1 | 1 | 4 |
| 1600g | 2420e | -440 | 1 | 1 | 4 |
| 2420e | 2880ba | -264 | 1 | 1 | 4 |
| 2420e | 3600bh | -660 | 1 | 1 | 4 |
| 2880ba | 4900k | -840 | 1 | 1 | 4 |
| 4032bc | 4704v | -168 | 1 | 1 | 4 |

## Proof

1. `L(E/K,s) = L(E,s) L(E^D,s)` (Artin formalism). Both factors have a simple zero at `s=1` (Cremona's tables: root number -1 and `L'(1) != 0`, nonvanishing of `L'(1)` equivalently by Gross–Zagier from a non-torsion Heegner point, as used by Miller). So `ord L(E/K,1) = 2`.
2. Gross–Zagier + Kolyvagin: `rank E(Q) = rank E^D(Q) = 1`, `Sha(E/Q)`, `Sha(E^D/Q)` finite. `E(K) (x) Q = E(Q) (x) Q (+) E^D(Q) (x) Q`, so `rank E(K) = 2`.
3. `R = Res_{K/Q} E` is isogenous over Q to `E x E^D` (the map `(P,Q) -> P+Q` has kernel `E[2]`). Shapiro: `Sha(E/K) = Sha(R/Q)`; finiteness of Sha is isogeny invariant (Cassels–Tate/Milne), hence `Sha(E/K)` is finite.
4. BSD for `E/K` is equivalent to BSD for `R/Q` (Milne, *On the arithmetic of abelian varieties*, Invent. Math. 17 (1972), §1), which is equivalent to BSD for `E x E^D` (isogeny invariance of the full BSD formula: Cassels 1965 for elliptic curves, Tate/Milne for abelian varieties), i.e. to BSD for `E/Q` and `E^D/Q` (all terms are multiplicative in products; leading terms `L'(E)L'(E^D)`).
5. R. L. Miller, *Proving the BSD conjecture for specific elliptic curves of analytic rank zero and one*, LMS J. Comput. Math. 14 (2011), arXiv:1010.2431, Thm 1.2: BSD(E,p) holds for all p for every curve of analytic rank <= 1 and conductor < 5000, except 11 pairs in Table 9. All 11 exceptional classes (546f, 570l, 858k, 870i, 1050o, 1230k, 1938j, 1950y, 2370m, 2550be, 3270h) have rank 0, so none occurs here. Hence BSD holds for `E/Q` and `E^D/Q`, hence for `E/K`.
6. The values of `#Sha(E/K)`: computed by `census.py` from the proved formula: `L'(E)L'(E^D)` (Cremona `allbsd`), `Omega * prod c_v / tors^2` over K (PARI `ellbsd`, `ellglobalred`, `elltors` over K), and `Reg(E/K)` from an explicit basis of `E(K)/tors`: Cremona's generators of `E(Q)` and `E_B(Q)`, the second mapped into `E(K)` by an explicit Q-isomorphism `E_B -> E^D` and `E^D -> E` over K, then 2-saturated with `ellisdivisible` over K (odd primes cannot divide `[E(K) : E(Q)+E^D(Q)]`, since the index divides 2^k: `2R = (R+sigma R) + (R - sigma R)`). The ratio is an integer to `<= 1.3e-14` (precision of the 15-digit Cremona L-values) in every row, and is a square, as Cassels–Tate requires.

Cross-check (`lcheck.py`): for the 7 rows with `#Sha(E/K)=4` and 3 random rows, `L''(E/K,1)/2` computed directly by PARI `lfun` over K agrees with `L'(E)L'(E^D)` to 14–15 digits.

## Caveats
- Step 6 identifies an exact integer from a 15-digit numerical value; this is an identification, not an interval certificate. The theorem in steps 1–5 does not depend on it.
- Pairs were found by grouping rank-1 curves by j-invariant (all twists, any |D|) plus a direct twist search `|D| <= 400`; for j = 0, 1728 the j-grouping uses only one twisting parameter per pair, so a few CM pairs with |D|>400 could be missing (completeness of the list is not claimed for j = 0, 1728).
- 2-saturation over K uses PARI 2.19.1 (`ellisdivisible`, roots of the 2-division polynomial over K).

## Novelty (honest)
- The mechanism (factorisation of `L(E/K)` + Weil restriction + rank <= 1 BSD) is textbook; experts would call the theorem a corollary of Miller 2011. Searches on 2026-12-09 ("BSD rank 2 quadratic field Weil restriction", Miller, Banwait–Huang arXiv:2601.16044, Burungale–Flach arXiv:2206.09874, van Bommel arXiv:1805.05862) found no published *list* of rank-2 curves over number fields with full BSD; van Bommel 2018 cites no earlier full BSD verification over a number field other than Q, and his own example is an equivalence plus a numerical check, not a proof. So the explicit census is plausibly the largest stated list, but its mathematical content is low.
- `#Sha(E/K) = 4` with trivial Sha over Q is Kramer's 2-descent phenomenon (Kramer, *Arithmetic of elliptic curves upon quadratic extension*, TAMS 264 (1981)); the 7 examples are data.
- This route gives **nothing** for E34 (rank 2 over Q): over any K, `L(E34/K)` still contains `L(E34,s)` with its double zero, and `Sha(E34/Q)` injects into `Sha(E34/K)` up to 2-torsion. Finiteness of Sha for a curve whose rank 2 comes from a single L-factor remains open.

## Reproduce
Download Cremona's `allbsd/allbsd.00000-09999` and `allgens/allgens.00000-09999` from github.com/JohnCremona/ecdata into `DATA/`, `pip install cypari2`, then
`python3 pairs_by_j.py 5000 > p.txt` (plus `pairs_by_twist.py 5000`, union = `pairs.txt`), `python3 census.py pairs.txt 0 4000 > census.txt` (~40 s).


---

## Global Euler-system norm obstruction — scope audit, no novelty claim

# BSD — cyclotomic norm obstruction for a point-valued rank-two construction

Continuation after 55b4db994f76580a3a09b81484fea254ccb55be3, in response to the owner's request to stop presenting reformulations and finite prime tests as progress on finiteness of Sha(E34/Q). Branch snapshot for integration: f7c314721a1eb4029a9c07383977dfe546149ba4. The argument below rules out a specific proposed integral Euler-system construction from ordinary rational points. It does NOT prove finiteness, eliminate an exceptional prime, or supply an actual new Euler system. The rank-two obstruction is a deduction from established universal norm theory, not a claim of mathematical priority.

## 1. Source audit and change of direction

* Kataoka–Sano, On Euler systems for motives and Heegner points, JAMR 2 (2024), 154–208, https://arxiv.org/abs/2203.08342 ; actual abstract and indexed introduction (basic rank definition, Theorem 1.5) read 2026-12-09. The basic rank is rank_A of the direct sum of H^0(K_v,T^*(1)) over infinite places. For the self-dual Tate module of an elliptic curve over Q it is one, from the plus eigenspace of complex conjugation (the two eigenvalues are +1,-1 since its determinant is -1). Over an imaginary quadratic field it is two. It is not the Mordell–Weil rank. Their Heegner point construction is under Heegner/main-conjecture hypotheses and is not an unconditional rank-two rational-curve Sha bound. In particular E34 has bad prime 2 ramified in Q(i), so the stated all-split Heegner hypothesis in that specialization fails. No assertion about more general Heegner hypotheses is made.
* Castella, Generalised Kato classes on CM elliptic curves of rank 2, https://arxiv.org/abs/2204.09608 ; actual abstract read. For good ordinary p>=5 his nonzero class implies rational Selmer dimension two; it is a p-adic construction. For rank two, finite p-primary Sha follows from that dimension bound. No uniform nonvanishing or integral unit bound follows merely from the theorem. It does not cover inert supersingular primes.
* Mazur–Rubin, Elliptic curves and class field theory, ICM 2002, https://arxiv.org/abs/math/0304235 ; abstract and indexed text of Section 3, Definition 3 and Theorem 4 read. Universal norms in the cyclotomic direction vanish rationally when Mordell–Weil ranks are bounded. This is prior art for the central obstruction here.
* Rohrlich, On L-functions of elliptic curves and cyclotomic towers, Invent. Math. 75 (1984), 409–423; Kato, p-adic Hodge theory and values of zeta functions of modular forms, Astérisque 295 (2004). The statement used is that Mordell–Weil rank over the cyclotomic Z_p-extension of Q stabilizes, including good supersingular p. The indexed account in Darmon–Tian https://www.math.mcgill.ca/darmon/pub/Articles/Research/47.Tian/paper.pdf#page=2 , Theorem 1.2 and explanatory paragraph, gives the character-by-character implication from nonzero twisted central value to zero Mordell–Weil component. Ulmer, https://math.arizona.edu/~ulmer/research/papers/2004.pdf#page=21 , gives the same statement for good primes. We cite these established results rather than reconstruct their proofs.
* Chinta, Analytic ranks of elliptic curves over cyclotomic fields, J. Reine Angew. Math. 544 (2002), 13–24, DOI 10.1515/crll.2002.021, Theorem 2. A secondary indexed source The Iwasawa mu-invariants of Elliptic Curves over Q, Theorem 5.3, states the uniform-in-p conductor exponent cutoff for p prime to the conductor. The primary full theorem was not independently audited here; the optional uniform-depth refinement below uses the statement as cited. The main norm obstruction needs only stabilization for each p, which is independently established above.
* Burns–Kurihara–Sano, On derivatives of Kato's Euler system for elliptic curves, J. Math. Soc. Japan 76 (2024), 855–919, https://doi.org/10.2969/jmsj/90699069 ; publisher abstract read, detailed hypothesis audit inherited from theory-rank-two-kato-transversality.md. The generalized Perrin–Riou comparison is conjectural in higher rank; the cited results cannot be interpreted as a known absolute uniform bound.
No external PDF was opened as a document in this stage. No independent proof of these published theorems, no claim of novelty for the basic rank or universal norm vanishing. No exhaustive literature priority audit.

## 2. Stabilization of the integral point lattice, not just its rational span

Let E=E34:y^2=x^3-1156x. Fix any good p>=5 and let Q_n be the degree p^n layer in the cyclotomic Z_p-extension of Q. Put L_n=E(Q_n) tensor_Z Z_p. These are finitely generated free Z_p-modules. Indeed E(Q)[p]=0 by the known odd-torsion certificate in this project. A nonzero F_p representation of a finite p-group has nonzero invariants, so E(Q_n)[p]!=0 would imply E(Q)[p]!=0. Thus there is no p-primary torsion at any layer.

Choose n0 after which the Mordell–Weil ranks are constant by Kato–Rohrlich. For n>=n0, every sigma in Gal(Q_n/Q_n0) acts trivially on E(Q_n) tensor Q: the invariant subspace contains E(Q_n0) tensor Q of the full dimension. For a point P in E(Q_n), sigma P-P is consequently torsion. Let t be the order of E(Q_n)_tors, a p-unit. Then tP is fixed by Gal(Q_n/Q_n0), hence belongs to E(Q_n0). Inverting t in Z_p proves that the natural inclusion identifies L_n0 and L_n exactly, not just up to finite index. Consequently the trace from layer n to layer n0 acts on this identified lattice as multiplication by p^(n-n0). No assumption about finiteness of Sha is involved.

Optional uniformity: using Chinta's conductor bound as stated in the cited secondary source, all characters of exact order p^n in the Z_p-extension for sufficiently large n have nonzero twisted L-value, uniformly in good p. The algebraic implication of Kato–Rohrlich therefore permits n0 depending only on E, not p (one may choose n0 larger than the conductor exponent cutoff). This is a uniform bound on the depth at which rank stabilizes, NOT on its value or on any Sha component. It does not resolve the owner's requested uniform bound on the support of Sha. The obstruction below remains unconditional using possibly p-dependent n0 and does not rely on the optional source.

## 3. Quantitative obstruction for naive exterior products of points

For a fixed positive integer r (in particular r=2) consider any family c_n in the ordinary Z_p exterior power wedge^r L_n satisfying
    (wedge^r cor_(n+1/n))(c_(n+1))=c_n
for every n. This is a precise proposed construction, not the general definition of an Euler system over group rings. There is no Euler factor in this transition within the fixed p-power conductor tower.

For n>=n0 the induced map to wedge^r L_n0 is multiplication by p^(r(n-n0)). Thus
    c_n0 in p^(r(n-n0)) wedge^r L_n0
for every n. A finite free Z_p-lattice is p-adically separated, so c_n0=0. The same proof at any later layer gives c_n=0 there; norm compatibility gives zero at earlier layers. This is the ordinary exterior-power analogue of the classical universal norm vanishing. It is uniform in the sense that it applies for every good p; it supplies no Sha bound.

One can quantify the denominator cost of trying to avoid the result. Suppose c_n lies in p^(-b_n) wedge^r L_n with b_n>=0 (in the rational exterior space) and is norm compatible with c_n0!=0. Define v as the content valuation of c_n0 relative to the free wedge lattice, possibly negative. Then
    b_n >= r(n-n0)-v.
In particular a fixed nonzero integer denominator cannot repair the construction. The linear rate is exact for an ordinary exterior product of a fixed primitive vector rescaled by the inverse of the norm factor. We have not excluded group-ring exterior bidual constructions, higher motivic classes, derived norm relations or non-Selmer classes. Confusing the ordinary exterior power with a group-ring exterior bidual would be a mathematical error.

## 4. A sharper stopping rule for globally Selmer-valued attempts

Define S_n=Sel(Q_n,T_p E), the integral compact classical Selmer module with the usual Kummer local conditions. The standard inverse-limit Kummer exact sequence is
    0 -> L_n -> S_n -> T_p Sha(E/Q_n) -> 0.
The quotient is the Tate module of the p-primary group (a finitely cogenerated torsion group, hence its Tate module is finite free). Since L_n is free and the quotient torsion-free, S_n is finite free. The local Kummer maps commute with corestriction, so norm maps preserve these Selmer lattices and restrict to the trace maps on points.

Suppose a proposed family c_n in wedge^r S_n is integral and norm compatible in the above ordinary exterior-power sense and c_0!=0. Then c_n0!=0. Let v be its content valuation in wedge^r S_n0, a finite nonnegative integer. If Sha(E/Q_n)[p^infinity] is finite for a layer n>=n0, its Tate module is zero and S_n=L_n by the exact sequence. Corestricting c_n to n0 therefore places c_n0 in
    p^(r(n-n0)) wedge^r L_n0
    subset p^(r(n-n0)) wedge^r S_n0.
It follows that
    n <= n0 + floor(v/r).
In particular, existence of such a nonzero family would force INFINITE p-primary Sha at every deeper layer, not prove finiteness. This implication does not assume finiteness of base Sha, nor does it assert that such a family actually exists. If finite Sha occurs at arbitrarily deep layers, every such integral norm-compatible family has zero base specialization. This is a quantitative obstruction on a narrowly defined class of constructions.

The deduction cannot be applied directly to genuine Kato classes in relaxed global cohomology: they need not lie in the compact classical Selmer groups at all levels, and group-ring exterior bidual norms require their own integral treatment. It also does not obstruct derived specializations obtained by dividing a zeta element by augmentation factors. Rather, it explains why those extra features matter. The exterior norm computation and content inequality are elementary applications of known stabilization; no new general Euler system theorem or originality is claimed.

## 5. Handoff and decision

The parallel QK-001 contribution at f7c314721a1eb4029a9c07383977dfe546149ba4 reports rank-two examples over quadratic fields by factoring the L-function into two rank-one factors. That is a different case, and its own README explicitly says it does not solve E34 over Q. The numerical Sha orders there are not interval-certified according to its README. This stage preserves that contribution but does not independently replay its census.

This stage closes no primary Sha component and does not meet the owner's requested positive progress criterion; it is a scoped obstruction audit. No synthetic tests or additional prime census were run. The previously announced real central integrals were not committed: their real nonvanishing would not imply mod-p nonvanishing even with all normalizations justified. The determinant/derived Euler-system route still requires an actual construction with a nonzero characteristic-zero realization, control of its integral specialization and the resulting Selmer bound without assuming finite Sha. No such object was constructed here. Do not iterate further elementary reformulations as if they were progress. The independently actionable exceptional-prime issue is the outstanding unconditional class-rank certification at 17 (HEAT-037); no new certification log has been obtained in this stage. The overall finiteness of Sha(E34/Q) and full BSD remain unproved.

## FF-001…FF-003. Function fields: quadratic ascent of BSD, height-3 family with rank ≥ 2

**Status:** FF-001 is **known/standard in mechanism** (Artin formalism + Tate–Milne + ASD/K3 Tate); recorded as a formulation, no priority claim. FF-001' (explicit ~15-parameter family of height-3, p_g=2 curves over F_q(t) with BSD) and FF-003 (explicit points, rank ≥ 2 for all p ≥ 5 up to finitely many) are **candidates — priority pending**; likely folklore to experts. FF-002 (non-cyclic Galois ascent) is **standard representation theory**, recorded for use. Not externally verified.

**Origin:** [function-field/README.md](function-field/README.md) (full statements and proofs, §§2–4); scripts function-field/lfun.py, run_ex.py, check_family.py, verify_example.py; log example_p5.log.

- **FF-001.** q odd, K=F_q(s), K'=F_q(t), t²=s. If BSD holds for E₀/K and its twist E₁=E₀^{(s)}/K, then BSD (Sha finite, full formula by Kato–Trihan) holds for E₀/K'. Proof: E₀(K')⊗Q = E₀(K)⊗Q ⊕ E₁(K)⊗Q (σ-eigenspaces), L(E₀/K') = L(E₀/K)·L(E₁/K) (same constant field), ranks add, Tate–Milne.
- **FF-001'.** y² = x³ + a₂(t²)x² + a₄(t²)x + a₆(t²), deg a_i(s) ≤ 3i/2 (i.e. ≤ 3, 6, 9): BSD over F_{q^n}(t) for all n, because E₀ and E₁ have Ulmer height ≤ 2 ([U, Thm 12.3]). Euler numbers: χ(E) = χ(E₀)+χ(E₁)−1 (fibre-by-fibre identity e(bc F) = e(F)+e(tw F)−6), so height 3 when both are K3. Not in Ulmer's list 12.2–12.5 as stated; Berger-type birationality not excluded (not checked).
- **FF-002.** For L/K Galois with group G such that every irreducible ρ has a nonzero vector fixed by some H ≠ 1: BSD over all L^H (H ≠ 1) ⇒ BSD over L. Proof: G-equivariant Tate injection gives r_ρ ≤ o_ρ for each ρ; equality of totals over L^H forces r_ρ = o_ρ whenever ρ^H ≠ 0.
- **FF-003.** p ≥ 5, deg c = 3, deg w ≤ 2, A = s w² − 1 − c², B = c²: E: y² = x³ + A(t²)x + B(t²) has height 3, BSD, and points P=(0,c(t²)), Q=(1, t w(t²)). If gcd(c, sw²−1) = gcd(w, c²−2) = 1 and s¹² ∤ Δ₀, then ⟨P,P⟩ ≥ 3, ⟨Q,Q⟩ > 0 (Shioda), σP=P, σQ=−Q, so rank ≥ 2. Example c = 1 − s + 2s³, w = 2s − 2s²: hypotheses hold for all p ≥ 5 except 17; at q=5 the L-functions factor as (u−1)(u+1)(u²−u+1)P₁₂ and (u−1)(u²+u+1)Q₁₂ (u=5T), so **rank E(F₅(t)) = 2 exactly and Sha(E/F₅(t)) is finite**.
- **Limits.** Reduces everything to K3 pieces; height-3 surfaces with irreducible H²_tr (p_g = 2) remain open. No consequence over Q. The literal target "explicit nonisotrivial rank-2 curve with finite Sha over F_q(t)" was already known (any rank-2 rational/K3 elliptic surface; Ulmer/Berger towers).
- **Searched 2026-12-09:** Ulmer arXiv:1101.1939 §12; Hamacher–Yang–Zhao arXiv:2501.18541; Kahn arXiv:2505.07337; Logan–Weinstein ANT 20:4 (2026). Search is not exhaustive.

---

## HEAT-047. p^k-lift of the tame scalar

**Status:** Theorem A proved (modulo the preprint); Theorem B conditional on (V2'). Revised after review. No priority claimed beyond noting that the preprint works mod p only.

**Origin:** [theory-heat-c34-pk-lift.md](theory-heat-c34-pk-lift.md).

- Statement: assume Sha(E34/Q)[p]=0 (proved for all good p<=2000). For q admissible at level k (p^k | (q-1)/2), M_2^(k)(A_q) = -C_(p^k) N_q j_(q,k)^2 in Z/p^k, with C_(p^k) independent of q and compatible in k. Hence C_(p^infinity) in Z_p^x.
- Changes from the mod-p proof:
  - Kataoka's integral Fitting statement is used directly.
  - Lemma 3.7(i) is replaced by freeness of X/IX = Sel_(p^infinity)(E/K)^dual, which puts the relation entries in I.
  - Lemma 5.1 survives because one of j_q, j_l is a unit.
  - Lemma 5.3 uses l = 1 mod p^k.
- Revised after review (main 26a7535):
  - (V1) is closed: H^1(L_w,E[P^inf]) is divisible and has the same corank as the Kummer image.
  - (V2) is a genuine gap: Bertolini-Darmon Thm 3.18 covers only G=Z/p with F_p coefficients.
  - The q-independence mod p^k (Theorem B) is now stated as CONDITIONAL on the explicit hypothesis (V2').
  - What is proved without (V2): A_(q,k) lies in I^2 integrally, i.e. M_0=M_1=0 mod p^k (Theorem A).
- Data (HEAT-046): C_(p^k)=1/2 for all tested prime powers (up to 3^7, 5^5, 7^4). The value 1/2 is still not proved.

## HEAT-048. Rank-2 "Euler system" candidate: Mazur–Tate system + second-order tame Gross–Zagier (MT2); census on 21 curves

**Status:** no new theorem; conditional reduction plus independent numerics. Details: [euler-rank2/README.md](euler-rank2/README.md).

- Candidate global object: Mazur–Tate elements θ_n (characteristic 0, all n, no choice of p), with identity MT2: I·x_θ ≡ c_E·j·R (prime level m) and I·δ̃_{l1l2} ≡ −c_E·j·R12 (composite level, δ̃ = Kurihara number). Here c_E = c∞·Tam·#Sha/(#tors²·[E(Q):E^0]²). Our tame height: h_m(Q) = −y·d/x mod m (idele-class derivation; identification with the MT 1983 splitting not proved).
- Census (own PARI code): prime levels m ≤ 1500, 21 rank-2 curves (389a1 … 1070a1, E34), about 8400 congruences mod p^e, 0 failures, c_E as predicted. Composite levels p ≤ 11, l < 260, 12 curves: 1546/1546 nontrivial agreements, 0 zero-pattern mismatches, same c_E.
- Conditional: MT2_comp (all n) + Chebotarev Lemma C (sketch, unchecked) + Kim 2203.12159 Main Thm I ⟹ Sha[p]=0 for all but finitely many p (non-CM). Missing: proof of MT2 (tame rank-2 Gross–Zagier).
- Rank part: with one good p, cork Sel_{p^∞} ≥ 2 is known (Skinner–Urban p-converse + parity). cork ≤ 2 ⟸ K2 (a nonzero Kurihara number; Kim Conj. 1.6 at order 2, open = Gross–Zagier for L''). rank ≥ 2 needs points; no known construction. So "ord L=2 ⟹ rank=2" ⟺ K2 + a point construction.
- Prior art: MT2 is Mazur–Tate 1987. Unreviewed 2026 numerics (RaufAlencar GitHub, prime levels; Bohle Zenodo 24616801, Kurihara pairs, preregistered c=2,1,1,1) are consistent with ours. Our new parts: composite-level confirmation with the constant fixed from prime levels, CM curve E34, and the explicit conditional reduction.


---

## Bad-17 analytic product and parity-assisted unit saturation — independent computation / specialized deduction

**Status:** partial arithmetic certificate; previous class-number method is prior art, no claim of worldwide priority.

# BSD — bad prime 17: independent analytic class-number product and parity-assisted unit-index criterion

Continues HEAT-037 and the owner's decision to focus on closing a concrete exceptional primary component rather than present further uniformity reformulations as proofs. Integrated onto branch snapshot deb3fb017c53de352db7be05d79f739a15fa17f3, preserving parallel contributions. The 17-primary component is NOT closed by this stage. We compute one actual analytic invariant independently, and produce exact auxiliary reduction maps for the remaining unit certificate.

## 1. Status and sources

The earlier Mac log reported CANDIDATE_CLASS_NUMBER 68, factors [34,2], CANDIDATE_17_RANK 1 and START_UNCONDITIONAL_UPPER_BOUND_CERTIFICATION. No completion result from bnfcertify(B,1) has been supplied in the available conversation history. The current execution environment has no PARI/GP or Sage. Do not treat the provisional bnfinit result as unconditional. PARI's manual, https://pari.math.u-bordeaux1.fr/dochtml/html/General_number_fields.html, explicitly says bnfcertify(B,1)=1 certifies that the true class group is a quotient of the computed group. Its rank bound would immediately close this case by HEAT-037.

Jaswal, Tame theta elements and the Tate–Shafarevich group of congruent number curves of rank two, https://hexagonmath.org/pdf/2612.00903v1, Lemmas 8.5–8.6: actual PDF opened and pages 63–64 (indices 62–63) visually inspected on 2026-12-09. Lemma 8.6 uses an analytic class-number product, 15 explicit independent units, a certified regulator, Friedman's regulator bound and 17-saturation of units by finite-field residues. It reports h(L)/[O_L^*:mu_L U]=68 and a full-rank residue matrix. The method is prior art, not a discovery here. The data deposit doi:10.5281/zenodo.24993587 could not be retrieved through the available web tool. No independent audit of those unit data or analytic ball arithmetic is claimed. We independently calculate the analytic class-number product below without using that reported value or the candidate class group.

Retain the exact conductor and degree-32 field construction in HEAT-037. The rank-two curve E34 has root number +1, and its 17-isogeny character rho has image F_17^*. L=Q(i)(E[1-4i]) has degree 16 over K=Q(i), discriminant D=2^72*17^23 in absolute value, and signature (0,16). The dyadic conductor exponents of rho^k are 4 for odd k, 2 for k=2 mod 4, and zero otherwise. At the selected prime over 17 all nontrivial powers have conductor exponent one; at the other prime only odd k have exponent one. These inherited conductor checks determine the primitive L-functions used here, including characters whose conductor is smaller than that of rho. We do not use imprimitive L-values for those powers.

The roots of unity in L have order w=4: K is contained in L. Any prime other than 2 or 17 dividing the order of roots of unity would force ramification there. The inclusion of mu_17 would imply L=K(mu_17) by the degree 16 over K, but the latter has full inertia at both primes over 17, whereas L has inertia order two at the other prime. The inclusion of mu_8 would force its unique degree-two extension K(mu_8) of K to be the unique quadratic subfield of L/K; the latter is cut out by rho^8 and ramified at the selected prime over 17. These contradict the computed conductor profiles. Thus no higher roots of unity occur.

## 2. A sharper sufficient bound using parity

HEAT-037 gives the exact descent identity

    dim_F17 Sha(E34/Q)[17] = d_rho - 1,

where d_rho is the multiplicity of rho in Cl(L)/17 Cl(L). In particular d_rho>=1. Let S=Sha(E34/Q)[17^infty]. The usual Kummer exact sequence and finiteness of the 17-Selmer group show that S is a cofinitely generated primary group. Its divisible subgroup D_S is a direct sum of d copies of Q_17/Z_17, and S/D_S is finite. The classical Cassels–Tate pairing on the finite quotient is perfect alternating, so the 17-rank of that quotient is even. The exact sequence on 17-torsion is surjective onto the quotient torsion because D_S is divisible. Therefore dim S[17] is congruent to d modulo two. Dokchitser–Dokchitser, On the Birch–Swinnerton-Dyer quotients modulo squares, Annals of Mathematics 172 (2010), 567–596, Theorems 1.4 and 4.19 (publisher abstract and indexed theorem read, https://annals.math.princeton.edu/2010/172-1/p11), proves parity of the 17-infinity Selmer corank over Q without assuming finite Sha. The rank is 2 and the root number +1, so d is even. Hence d_rho is odd.

Consequently any certified bound d_rho<=2 forces d_rho=1 and full 17-primary vanishing. In particular either of the following suffices:

    dim_F17 Cl(L)/17 Cl(L) <= 2,
    v_17(h(L)) <= 2.

This is weaker than the class-number valuation <=1 condition in Jaswal Lemma 8.5; it does not assume finiteness of S. It is an elementary specialized deduction from established parity and the inherited exact descent, not a new general parity theorem.

## 3. Independent analytic calculation

Let chi_k be the primitive Hecke character associated with rho^k, k=1,...,15. Put C_k=4 Norm(f_k) and c_k=2*pi/sqrt(C_k). By the conductor profiles, C_k equals 18496 for odd k, 272 for k=2 mod 4 and 68 for nonzero k=0 mod 4. Use the standard functional equation for a primitive finite-order Hecke character of an imaginary quadratic field:

    Lambda(s,chi)=c^(-s) Gamma(s) L(s,chi)
    Lambda(s,chi)=epsilon_chi Lambda(1-s,conj(chi)).

Mellin inversion gives theta_chi(t)=epsilon_chi t^(-1) theta_conj(chi)(1/t), where theta_chi(t)=sum_a chi(a) exp(-c N(a)t). In particular if theta_chi(1)!=0, epsilon=theta_chi(1)/conj(theta_chi(1)). Splitting the absolutely convergent Mellin integral at t=1 yields

    L(1,chi)=sum_n a_n exp(-cn)/n
               + epsilon c sum_n conj(a_n) E1(cn),

where a_n=sum_(N(a)=n)chi(a), and E1(x)=integral_x^infty exp(-u)/u du. This avoids numerical root-number recognition. The implemented character is the explicit finite character from HEAT-037 with i=-4 mod17: at odd norm use the primary unit u and (2/N); at the two primes over 17 use t=a-4b and s=a+4b, with powers t^(9k),s^(8k); drop a local factor entirely when its exponent vanishes. The one generator a>0,b>=0 represents each nonzero integral ideal exactly once because K is a PID with four units. At the dyadic place, even norm is allowed exactly for powers with no dyadic conductor. This gives primitive coefficients, not coefficients of the full-modulus series with missing Euler factors. Roots of unity of order 16 are enclosed using explicit square radicals.

Explicit analytic tails: at each norm n there are at most n ideal representatives, so |a_n|<=n. If t0=exp(-c), truncating at L has theta error at most t0^(L+1)*((L+1)/(1-t0)+t0/(1-t0)^2). Each L-series sum has error at most t0^(L+1)/(1-t0) since E1(x)<=exp(-x)/x. The E1 evaluation uses the convergent expansion -EulerGamma-log(x)-sum_(j>=1)(-x)^j/(j*j!) and 450 terms, bounding the alternating tail by the first omitted term for x<81. The cutoffs 1731,209,104 give 79<c L<81, checked using intervals. Every root-number denominator interval is strictly positive. Complex character pairs are combined as absolute squares; the real quadratic character k=8 has positive real interval and imaginary interval containing zero.

The program bsd/heat-bad17-analytic-product.py was executed in the current container with mpmath 1.3.0 at 115 decimal interval digits. It reports the following outer-rounded intervals (the full endpoints are emitted by the program):

    0.259872316913181312865387705958
      < product_(k=1)^15 L(1,chi_k)
      < 0.259872316913181312865387705963.

Artin factorization and the analytic class number formula give

    h(L) R(L) = pi sqrt(D)/(2*pi)^16 * product_(k=1)^15 L(1,chi_k),

using Res_(s=1) zeta_K(s)=pi/4 and w=4. The actual interval obtained was

    [1343613742457.00121777784475987715249602472929311943624838394735276923976357567731893397245305589848403116693094804273875,
     1343613742457.00121777784475989903630548968673995378065799979081840529510974288589928112221181465013264062427210647369449].

This agrees with the scale of the analytic product implicit in Lemma 8.6. For example division by 68 gives approximately 19759025624.367664967321246469 for the reported subgroup regulator, but this division is NOT an independent regulator computation. The analytic tail estimates are explicit. The enclosure relies on correct interval arithmetic for elementary functions and constants in mpmath, whose documentation (https://mpmath.org/doc/1.2.0/contexts.html) notes that the interval implementation is experimental. It is not a formal proof-assistant certificate or a separate Arb replay. Standard functional equation source: Husemoller, Elliptic Curves, (4.7) and the indexed Hecke-L function chapter, and PARI's finite-order Hecke L-function documentation, https://pari.math.u-bordeaux1.fr/dochtml/html/_L_minusfunctions.html. No new analytic number theory claimed.

## 4. Exact auxiliary places for a weaker unit-index certificate

Suppose U is generated by 15 verified independent units in O_L^*, with regulator R_U and index u=[O_L^*:mu_L U]. Then h(L)/u=h(L)R(L)/R_U. A certified regulator interval that pins this ratio to 68 can be combined with a bound v_17(u)<=1; full 17-saturation is not needed by Section 2.

For rational reconstruction, Friedman's bound R(L)/w>=0.0031 exp(0.241*32) (Friedman 1989, Corollary p.620, also cited in Jaswal Lemma 8.6 and Heights and Regulators Theorem 3.4) gives R(L)>27 and a bound u<=R_U/27. For a regulator in the neighborhood of the reported value, u<740000000. If an independent interval for h(L)R(L)/R_U lies strictly between 68-1/740000000 and 68+1/740000000, then its actual rational value is 68 because its denominator divides u. The regulator interval, not merely a floating-point bnf.reg, is required. With h=68u, v_17(u)<=1 implies v_17(h)<=2, and Section 2 then suffices.

To obtain v_17(u)<=1, choose auxiliary degree-one places of L over rational primes ell with 289 dividing ell-1 and evaluate the 15 units by discrete logs modulo 289. Torsion of order four is killed by these logs, so the rows are well-defined linear functionals on the full rank-15 unit lattice. Write the matrix of the 15 generators relative to an actual full unit basis as C, with |det C|=u. The residue matrix A for the given units factors as A=B C mod 289 for a matrix B of evaluations on the full unit basis. If any 15-by-15 minor of A is nonzero modulo 289, then det C is nonzero modulo 289. Thus v_17(u)<=1, even if the matrix has rank only 14 modulo 17. Full rank modulo 17, as in the paper, is a stronger sufficient criterion. If the test fails it is inconclusive, since more auxiliary rows or another method may be necessary.

The executed exact JS companion searches the actual original degree-32 polynomial from HEAT-037. It verifies primality by trial division, squarefreeness modulo ell by polynomial Euclid, all roots by evaluation and the order-289 subgroup via a primitive root. It produced 32 distinct roots at each of 28901, 41617 and 93637, hence 96 actual residue maps. Squarefreeness ensures ell does not divide the index of the monogenic order, so the simple roots correspond to degree-one primes of the maximal order. All arithmetic in this range is within exact JS integer bounds, and the large polynomial coefficients are reduced using BigInt. The output is stored by the script on replay; no fabricated unit evaluations. If units are expressed in the reduced polynomial model used by the Mac, translate through a certified field isomorphism or recompute its roots; do NOT evaluate coefficients of one power basis at roots of the other.

The unit data are not yet available in the current environment. No regulator interval or residue matrix of the actual 15 units has been computed, and no bound v_17(u)<=1 has been certified. The 96 maps alone do not prove any unit-index bound. The analytic calculation and exact residue places are genuine independently executed arithmetic steps, while the parity and matrix criterion are deductions from standard results. The global uniformity problem remains entirely unaffected by them.

## 5. Handoff and next action

Files: bsd/heat-bad17-analytic-product.py, bsd/heat-bad17-unit-places-check.mjs, this note, ORIGINAL-PROOFS.md. If the user's existing GP process returns CERTIFICATION_RESULT 1, use HEAT-037 directly: it avoids this alternative path. Otherwise obtain exact independent units (e.g. from bnfinit with units, which only supplies a candidate subgroup, not unconditional fullness) and the field model; certify their integrality, nonzero regulator interval, and either 17-saturation or the weaker determinant criterion above. The deposited unit files were inaccessible; a local PARI installation was not available. No full repository suite run, no new primary component closed, no claim of worldwide originality, no proof of Sha finiteness or BSD. The concurrent branch's other Euler-system candidate is preserved, not certified by this calculation.

---

## HEAT-049. Anatomy of (T): elementary layers, equivalence with the hard part, C_p=1/2 for all p<26000

**Status:** Lemma proved (finite check + bijection); equivalence analysis; conditional extension. No proof of finiteness.

**Origin:** [theory-heat-T-anatomy.md](theory-heat-T-anatomy.md); heat-T-symmetry-check.mjs, heat-T-zeroth-moment-check.py, heat-T-coverage-p26000.json.

- (T) has four layers: (1) θ_q ∈ I (Σc=0: from Thm 8.2 + L(E,1)=0; checked as an integer identity for every n≡1 mod 4 up to 1200, composite n included); (2) θ_q ∈ I^2 away from 2: **proved**; (3) q-independence of the ratio: Jaswal Thm 1.1(i); (4) the value C_p=1/2.
- Lemma A (proved for all q): c_q(1/x) = c_q(x) = c_q(-x). Conjugation by k and by i are bijections on norm-q normal forms, and the weight w is invariant (exhaustive check of all 78,336 invertible residues mod 17). Corollary: the first moment vanishes mod (q-1)/2.
- Equivalence: the nonvanishing form (T^≠) for all p ⟺ Sha(E34)[p]=0 for all p ∉ {2,3,17}, i.e. the hard part of BSD. No weaker statement that still gives finiteness exists (all-or-nothing in q). (T) itself lies between finiteness and ETNC (Burns: Mazur–Tate refined ⟸ ETNC).
- Proved special case (conditional on audited preprint): (T_q) mod p for **every q** and every prime 5≤p<26000, p≠17; hence Sha(E34)[p]=0 for these p (plus 583 primes up to 74,869). Census: 2C≡1 mod p in all rows, 0 exceptions. Extends the conditional bound p≤5000 of HEAT-041.
- New lead: |θ_χ(τ_q)|^2 ∝ L(E,χ,1) and θ_1(τ_q)=0, so the Mazur–Tate element factors as Θ_q·Θ_q^ι. Then S_q ∝ -(first tame derivative of one CM theta value)^2. Layer 4 becomes a **rank-1-type** tame identity over Q(i) (a tame Coates–Wiles / Rubin formula linking DΘ_q to log V_q), in the spirit of the Rodriguez-Villegas–Zagier square roots of central values. Not yet tested.

---

## ML-001. Missing lemma for rank 2: Kurihara–Tate identity KMT2 (and KMT1 for CM); gap in HEAT-048

**Status:** conjecture with numerical evidence + conditional reduction (proof sketch, Lemma C′ unchecked) + error report on HEAT-048. Details: [missing-lemma/README.md](missing-lemma/README.md). Not externally verified.

- **KMT2 (candidate missing lemma).** E/Q rank 2, basis P1,P2; l1,l2 Kurihara primes for p (l ≡ 1, a_l ≡ 2 mod p, v_p(#E(F_l))=1). B_l(P,Q) = log t_p(m·P̄, Q̄) (Tate pairing, m = #E(F_l)/p). Then δ̃_{l1l2} ≡ u_E·[B1(P1,P1)B2(P2,P2)+B1(P2,P2)B2(P1,P1)−2B1(P1,P2)B2(P1,P2)] (mod p), with ONE u_E = c∞·Tam·#Sha/#tors² for all p. RHS = κ1κ2·det[α_{l_i}(P_j)]².
- **KMT1 (single prime, E(F_l)[p^∞]=(Z/p)²; applies to CM E34).** Σ[a/l]^+log(a)² ≡ −2·c∞·Tam·#Sha/#tors² · (log e_p(mP1,mP2))²/m² (mod p), m = #E(F_l)/p².
- **Numerics (own PARI code kmt2.py/kmt1.py):** KMT2 on 389a1, 433a1, 446d1, p = 3…13: ~400 pairs, 0 failures, 0 one-sided zeros, ratio constant in p and equal to the BSD number. KMT1 on 389a1, 433a1, 446d1, E34, p = 3…13: ~470 primes, 0 failures (normalisation 1/m² fitted on E34 at p=5,7, then confirmed as prediction on the other curves and primes).
- **Conditional reduction:** KMT2 + Kim 2203.12159 (ord δ̃ = cork Sel, length Sel_div = ∂^(2)−∂^(∞)) + Lemma C′ (Chebotarev/Bashmakov, sketch) ⟹ Sha(E)[p^∞]=0 for all but finitely many p (non-CM rank 2 with known points).
- **Error found in HEAT-048 §3:** its Lemma C (Kurihara pair with I, j, R12 ≢ 0 mod p) is impossible, since I·j = #E(F_l1)#E(F_l2) ≡ 0 mod p for Kurihara primes; at Kurihara pairs both sides of MT2_comp vanish mod p, so MT2_comp carries no information on δ̃ there and the HEAT-048 Proposition does not follow. KMT2 is the non-degenerate replacement.
- **Bridges:** Tate–Milne trace-formula mechanism (cork Sel ≤ ord L for all ℓ at once) is the only known "all p at once" mechanism; KMT2's single constant u_E is its numerical substitute over Q. Yun–Zhang: no Sht² over Spec Z; only heuristic. BKS 2103.11535: BSD + generalized Perrin-Riou ⟹ MT, so KMT2 is (plausibly) a known-conjecture consequence; no proof for any curve.
- **Novelty:** formula δ̃ ≡ u·det²(Tate pairing) not found in Kim, Castella–Sano, BKS, Alencar, Bohle (searched 2026-12-09); likely implied by MT/BKS formalism + Bertolini–Darmon derived heights. New: explicit computable form, census, corrected reduction. No priority claimed for the idea.


---

## Kurihara index correction and precise local selection — audit and candidate specialized deductions

**Status:** corrects an invalid conditional implication in HEAT-048; no new unconditional Sha bound. Priority pending.

# BSD — repair of the auxiliary-prime lemma in HEAT-048: the index cannot be a unit

Continuation of 12f3d554fd7050accdb9a2c2af6f80dc17e9ede1. The owner is waiting for the separate bad-17 PARI certification, so no additional heavy class-group job is started. This stage audits the proposed rank-two Mazur–Tate/Kurihara reduction in bsd/euler-rank2/README.md. It proves an exact auxiliary-prime existence lemma, corrects a fatal index cancellation in the earlier conditional reduction, and states the precision actually needed. It does NOT prove the missing regulator identity, a bound on the support of Sha, or finiteness of Sha(E34/Q).

## 1. The contradiction in the old local lemma

Let E/Q have rank two, let A be the finite-index lattice of marked points in HEAT-048 (work modulo rational torsion), and suppose p>=5 is prime to its index and the torsion order. Let q1,q2 be distinct primes of good reduction different from p. Write N_i=#E(F_qi), I for the index of the joint reduction kernel in A, and j=N_1 N_2/I for the index of the image in the product of reduction groups. If reductions of torsion are nontrivial, use actual marked representatives generating the prescribed torsion-free lattice; at p the index computations are unaffected by any prime-to-p torsion. The exact integer equation I*j=N_1*N_2 follows from the first isomorphism theorem.

Kim, The structure of Selmer groups and the Iwasawa main conjecture for elliptic curves, arXiv:2203.12159v6, Section 1.2.2, https://arxiv.org/html/2203.12159v6 , defines the set P_k by q congruent to 1 mod p^k and a_q congruent to q+1 mod p^k. Thus p^k divides N_q at every such prime. The earlier HEAT-048 Lemma C requests both I and j to be nonzero modulo p for two such primes. This is impossible:

    v_p(I)+v_p(j)=v_p(N_1)+v_p(N_2)>=2.

In particular, its conditional argument dividing by I modulo p is invalid. If j is a unit, I is necessarily divisible by p^2. The earlier numerical comparisons are not invalidated by this observation, but their use as a proof of the stated conditional reduction is invalid until a normalized comparison has been established. A congruence I*delta=-c_E*j*R12 mod p with I=0 mod p and j,c_E units only implies R12=0 mod p; it supplies no information about delta. This issue is arithmetic, independent of BSD finiteness and of how good the numerical data are.

## 2. Corrected local selection theorem for a non-CM curve

Let E/Q be non-CM of rank two and choose a Z-basis P1,P2 of a finite-index free subgroup of E(Q). For every sufficiently large prime p, and for every integer k>=2, there exist infinitely many q of good reduction satisfying

    q=1 mod p^k,
    E(F_q)[p^infinity] = Z/pZ,

with the two reductions of P1,P2 inducing any prescribed linear map F_p^2 -> F_p, up to a change of basis of the one-dimensional target. In particular any prescribed kernel line occurs at a positive-density set of primes. Two distinct such primes can have independent kernel lines. For the resulting joint reduction, v_p(I)=2 and v_p(j)=0. The words 'sufficiently large' exclude the finite torsion/index primes and the finite exceptions in the open-image theorem for this fixed curve, not a purported uniform bound independent of E.

Proof. By Serre's open-image theorem the p-adic image is all GL_2(Z_p) for all but finitely many p (for a fixed non-CM curve). In particular L=Q(E[p^k]) has G=GL_2(Z/p^k). The natural mod-p module V=E[p] is absolutely simple. The central element 2*Id acts on V by 2, so H^1(G,V)=0: for a 1-cocycle c, centrality gives (2-1)c(g)=(g-1)c(2*Id). Thus all cocycles are coboundaries. Inflation-restriction now shows that independent Kummer classes of P1,P2 in H^1(Q,V) stay independent on restriction to G_L.

Let M=L(p^(-1)P1,p^(-1)P2). The image of Gal(M/L) by its two Kummer translations is a G-invariant F_p-subspace U of V^2. Since V is simple and End_G(V)=F_p, the module V^2 is semisimple and every proper submodule is annihilated by a nonzero row of F_p coefficients on its two copies. Such a row would give a nonzero combination of the Kummer classes restricting to zero on G_L, contrary to injectivity and the p-independence of the points. Hence U=V^2. Above each element of G every translation pair occurs.

Choose a matrix in GL_2(Z/p^k)

    g = [[1,1],[p,1+p]].

Its determinant is exactly 1 and det(g-1)=-p; the reduction of g-1 has rank one. Thus any lift to GL_2(Z_p) has determinant congruent to 1 mod p^k, and v_p(det(g-1))=1. Choose translations t1,t2 whose classes in V/(g-1)V give the two prescribed values of the linear map. Chebotarev gives a positive-density set of rational primes with Frobenius conjugate to this affine element. Their determinant gives q congruent to 1 mod p^k by the Weil pairing. Their point count has p-valuation exactly one since N_q=det(1-Fr_q), and consequently the p-primary group is Z/p. The local Kummer identification E(F_q)/p E(F_q)=V/(g-1)V follows by testing whether a division point can be chosen Frobenius-fixed; a translation is adjustable by (g-1)V, and the two quotients have the same size. This proves the prescribed local reduction assertion. Conjugacy changes the target coordinates by an isomorphism, so the kernel line is intrinsic. For two independent lines, the joint map of the marked lattice onto the two cyclic p-parts is surjective; the image's p-part has order p^2 and the index j is a p-unit. No assumption on Sha is used.

This closes the auxiliary-prime selection part after correcting the conclusion of Lemma C. It deliberately does not assert that a mixed height regulator on the resulting kernel lattice is a unit. The regulator involves arithmetic beyond this finite affine image.

## 3. E34: the rank-two local alternative and exact density

For E34 over Q use K=Q(i) and R_k=Z[i]/p^k, p>=5 good (p!=17). Retain the prior exact Mordell–Weil basis certificate, or equivalently require p-independence of the two marked points; for any independent pair that premise holds outside finitely many primes.

The linear image over K on E[p^k] is R_k^*. One can see this directly using the inherited classical CM character formula from HEAT-031/037: on primary generators congruent to 1 mod 68 the finite twist factor is 1, and psi((alpha))=alpha. For any prescribed unit u in R_k, the CRT chooses an alpha congruent to 1 mod 68 and u mod p^k, prime to 68p; its principal ideal Artin action on E[p^k] is multiplication by u. This uses the standard ideal Frobenius/CM reciprocity identification (or its inverse, which gives the same full image), not a new local Lubin–Tate assertion. The CRT and the ideal action work both when p splits and when p is inert. Restricting to K avoids the normalizer issue over Q.

The full translation result for p-division points also holds over K(E[p^k]) here. For completeness, on the full R_1^* image the scalar 2 acts as above, so H^1(R_k^*,V)=0. The classes of P1,P2,iP1,iP2 are independent over F_p on E(K)/pE(K): the plus/minus decomposition for complex conjugation and prime-to-p quadratic trace give this directly from the rational independence. The same holds for their Kummer classes after restriction to G_L. In the split case the unit group projects an invariant subspace of V^2 onto its two eigenspaces; in the inert case an invariant F_p-subspace is automatically linear over F_(p^2). A proper submodule therefore gives a nontrivial R_1-linear relation among P1,P2 Kummer classes, a contradiction. Thus every pair of translations in V^2 occurs above each linear element, as in the earlier HEAT-034 and rank-two Kummer notes.

Now choose a linear element of norm 1 mod p^k which is congruent to 1 mod p, and has g-1 divisible by p but not by p^2 in either local coordinate. For example take g=(1+p*i)/(1-p*i) mod p^k. Its norm is 1, and (g-1)/p is congruent to 2i mod p, a unit. Hence any lift has det(g-1) of p-valuation exactly two and E(F_q)[p^infinity]=(Z/p)^2. The argument applies to split rational q obtained by Chebotarev over Q, since Frobenius lies over the identity on K. Prescribe a basis of V for the translations of P1,P2. It follows that for every such test prime p and every k>=2 there are infinitely many good rational q satisfying

    q=1 mod p^k,
    E(F_q)[p^infinity]=(Z/p)^2,
    <P1,P2> -> E(F_q)/p E(F_q) is an isomorphism modulo p.

In fact the exact natural density is

    (p^2-1)/(2 p^(k+3))  if p splits in K,
    (p-1)^2/(2 p^(k+3))  if p is inert in K.

To count: the norm-one group inside 1+p R_k has order p^(k-1), with exactly p^(k-2) lifts of each trace-zero first coefficient a=(g-1)/p mod p. This follows inductively because each norm-lifting step imposes the single surjective trace equation on the two-dimensional residue space; trace is onto since p is odd. The nonzero trace-zero coefficients are t*i, t in F_p^*, all units in both cases. There are (p-1)p^(k-2) eligible linear elements out of |R_k^*|=p^(2k-2)|R_1^*|. The fraction of translation pairs forming an F_p-basis is (1-1/p)(1-1/p^2). Multiply these fractions by 1/2 for split rational q. The intrinsic event is conjugacy-invariant, so the group-element count is the Chebotarev density. This refines earlier local-density notes by requiring both high cyclotomic congruence and an exact minimal p-primary group; it is not a new prime-by-prime numerical census.

Caution: these are NOT admissible tame primes of HEAT-030, which require p not dividing N_q. Nor are they rank-one local Kolyvagin primes. Indeed for any good q with q=1 mod p and p|N_q, Frobenius on E34[p] has characteristic polynomial (X-1)^2. The image over Q lies in a CM Cartan normalizer of order prime to p (p odd); the only such element is the identity. Therefore E34(F_q)[p] has dimension two and p^2|N_q. In particular the cyclic local quotient condition T/(Fr_q-1)T cyclic in Mazur–Rubin's theorem, as stated by Kim Theorem 2.1, cannot hold at these primes. Kim's P_k definition itself does not demand a one-dimensional mod-p eigenspace; distinguish that definition from the cyclic local condition needed for the rank-one construction. Kim Theorem 1.8 also explicitly assumes a surjective residual GL_2 representation, which fails for E34. We do not claim that Kim's index set is empty for CM or that the scalar numbers cannot be defined there. The theorem controlling Sha cannot simply be transferred to them.

## 4. Corrected conditional non-CM reduction and its exact missing input

Use Section 2 with k=3 and two independent lines. Write I=p^2 I0 with I0 a p-unit (here I0 denotes the unit part of the joint index, not the unrelated index notation in HEAT-048). For these q1,q2 the natural Kurihara ideal I_n from Kim Section 1.2.2 is p Z_p since v_p(N_i)=1. Thus the usual number delta_n is defined modulo p. Because q_i-1 is divisible by p^3, one can also form the raw modular-symbol mixed sum delta_hat modulo p^3 using the same two primitive-root logs modulo p^3 and a p-integral symbol normalization. Its reduction is the usual delta_n. This is an extra lift of a raw sum, not a theorem that Kurihara's arithmetic invariant has native precision p^3.

The original conjectural comparison only modulo p is insufficient. A sufficient corrected input is a comparison at precision p^3,

    I * delta_hat = -c_E*j*R_hat (mod p^3),

with c_E a p-unit, R_hat a well-defined mixed regulator at that precision, and v_p(R_hat)=2 (the condition means R_hat/p^2 is nonzero modulo p). The comparison itself would force p^2|R_hat. Dividing by p^2 now legitimately gives

    delta_n = -c_E*j*(R_hat/p^2)/I0 mod p != 0.

Then Kim Theorem 1.8 gives Sha(E/Q)[p^infinity]=0 at a rank-two non-CM curve satisfying its stated hypotheses: ord(delta-system)<=2, while the Selmer corank is >=2 by the known Mordell–Weil rank, hence both equal two. A unit delta_n forces both partial^(2) and partial^(infinity) to be zero, so the finite quotient of the primary Selmer group is zero by Theorem 1.8(3). The Kummer exact sequence, with rank equal to corank, first gives finiteness of Sha[p^infinity], then its vanishing. No Sha-finiteness assumption is needed to deduce it from this witness.

This is conditional on TWO substantive new things: the higher-precision comparison, and the normalized-regulator nonvanishing for some of the admissible pairs. Neither follows from independent reduction lines alone. If native Kurihara precision is raised instead by requiring q_i in P_s, then v_p(N_i)>=s, so if j is a unit v_p(I)>=2s; the ordinary congruence modulo p^s is still too weak. Merely moving to higher P_s cannot repair the invalid division. A proof must normalize before reduction or prove the raw comparison at sufficient extra precision. This is a concrete correction to the candidate, not an unconditional uniform Sha bound.

## 5. Sources, status, and handoff

Actual sources retrieved 2026-12-09:
- Chan-Ho Kim, arXiv:2203.12159v6, HTML https://arxiv.org/html/2203.12159v6 : inspected Section 1.2.2 (P_k,I_n), Theorem 1.8 (1)–(3), and Section 2.2.3 Theorem 2.1 (cyclic Frobenius quotient), not just an abstract. These are the exact constraints used.
- J. Mayle and T. Wang, On the effective version of Serre's open image theorem, https://doi.org/10.1112/blms.13002 , actual publisher abstract and introduction; González-Jiménez and Lozano-Robledo, On the minimal degree of definition of p-primary torsion subgroups of elliptic curves, indexed Theorem 2.4 (p-adic version). Use only fixed-curve eventual surjectivity, not any conditional effective bound.
- D. Lombardo and S. Tronto, Explicit Kummer Theory for Elliptic Curves, https://arxiv.org/abs/1909.05376 , abstract on uniform Kummer bounds. Our elementary full-translation proofs are included above and do not rely on an unverified numerical affine image.
- Guo–Ye–Yin, Central values of L-functions of congruent number elliptic curves, https://arxiv.org/abs/2505.13133 , abstract retrieved; the exact primary-generator CM character and ideal action are inherited classical CM inputs in HEAT-031/037, not independently re-proved in this audit.
No external PDF was opened as a document. The general Galois/Kummer/Chebotarev machinery and elementary index identity are established mathematics. The specialized correction, precision accounting, and exact CM density refinement are project deductions; priority pending, no claim of worldwide originality or independent specialist audit.

No numerical census or model tests were run. The new note and a warning in the original HEAT-048 README prevent the invalid conditional implication from being reused. No new unconditional primary Sha component or bound on its prime support. The bad-17 process was not restarted, and no completion log is available. The next substantive target remains a normalized mixed-regulator reciprocity theorem (for the non-CM alternative), or a genuine CM rank-two tame reciprocity theorem for E34. Do not equate auxiliary prime availability with a Sha bound.



---

## Normalized Kurihara regulator and cyclic Tate pairing — specialized deduction

**Status:** local normalized nonvanishing established; global modular-symbol comparison unproved; priority pending.

# BSD — normalized Kurihara kernel-lattice regulator: exact reduction to Tate pairing

Continuation of cea7065fe0cc81d78b88775c22062a55d188b3d3, integrated on branch snapshot cea7065fe0cc81d78b88775c22062a55d188b3d3. The correction to HEAT-048 left two independent tasks: the normalized mixed-regulator nonvanishing, and a comparison of the raw modular-symbol moment at sufficient precision. This stage proves the first for a non-CM rank-two curve with the auxiliary primes of the corrected selection theorem, and identifies the normalization with the KMT2 Tate regulator in missing-lemma/README.md. It does NOT prove the second, KMT2, a uniform bound on Sha, or any new unconditional primary vanishing. E34 is CM and requires a different Selmer comparison.

## 1. Conventions and verified standard inputs

Let E/Q be given by a global minimal integral Weierstrass equation, A a free rank-two subgroup of rational points with nonsingular reduction at every bad prime. Work with actual point representatives in A (not independently chosen torsion corrections at different primes). Write t=-x/y at O and d(X)>0 for the square root of the reduced denominator of x(X). For every nonzero X in A and integer n>0, the classical denominator identity is

    d(nX) = +/- Psi_n(X) d(X)^(n^2).                 (1)

This is Proposition 5.2 of the paper available at https://wstein.org/papers/Heights/heegner_padic_height.pdf#page=14 , retrieved indexed text, which explicitly requires nonsingular reduction at bad places and class number one. We use it over Q only. In this stage no PDF was opened as a document. This identity is crucial: dropping bad-prime nonsingularity may introduce cancellations. Sign is immaterial for logs of odd order. Define h_q(Y)=d(Y)/t(Y) mod q when Y is nonzero and reduces to O at a good rational prime q. It is a nonzero residue; this is exactly the raw unit hm in HEAT-048's GP script, not a claim about a canonical height without further normalization.

Let p>=5 be an odd good prime, q!=p a good auxiliary prime with q=1 mod p^3 and v_p(#E(F_q))=1. Put N_q=p*m_q, p not dividing m_q, and C=E(F_q)[p], cyclic of order p. The usual Tate pairing t_p:C x E(F_q)/pE(F_q)->F_q^*/(F_q^*)^p is bilinear and perfect. Sources actually retrieved 2026-12-09: Magma Handbook, Pairings on Elliptic Curves, https://docs.magma-maths.org/ArithmeticGeometry/EllipticCurvesOverFiniteFields/pairings.html ; Stanford pairing notes https://crypto.stanford.edu/pbc/notes/elliptic/tate.html (Miller function evaluated on a divisor). For a point R in C and a divisor (S+R)-(S) disjoint from the support of a function f_R of divisor p(R)-p(O), t_p(R,R)=f_R(S+R)/f_R(S) modulo p-th powers. Since v_p(N_q)=1, the natural map C->E(F_q)/p is an isomorphism. In particular for every generator R, t_p(R,R) is nontrivial. Let log_q denote a discrete log with a fixed primitive root of F_q^*, reduced modulo p^3, or modulo p as explicitly indicated.

## 2. A local derivative and self-Tate identity

Over F_q define the monic kernel polynomial function

    F(P)= product over {U,-U} in C minus O of (x(P)-x(U)).

It has divisor sum_(U in C)(U)-p(O), leading Laurent coefficient one at O and is even. For nonzero R in C put D_R=(D F)(R), where D is the invariant derivative dual to the usual Weierstrass differential. The zeros are simple, so D_R!=0, and D_(-R)=-D_R.

Take the separable isogeny alpha:E->E/C with dual beta, so beta alpha=[p]. The kernel of beta has odd order and the sum of its geometric points is O; hence a function G on E/C of divisor beta^*(O)-p(O) exists, normalized to leading Laurent coefficient one at the identity. If the differential scalar of alpha is a!=0, the function (G composed with alpha) F^p has divisor [p]^*(O)-p^2(O) and leading Laurent coefficient a^(1-p). The classical odd p division polynomial has leading coefficient p. Thus

    Psi_p = p*a^(p-1)*(G composed with alpha)*F^p.

Near R use the translated parameter w=t(P-R); then F(P)=D_R*w+..., t(alpha P)=a*w+..., and G(alpha P)=(a*w)^(1-p)*(1+...). Therefore

    D Psi_p(R)=p*D_R^p.                              (2)

The divisor method works for generalized Weierstrass equations and all separable cyclic kernels of odd order; it is a specialization of the usual isogeny division-polynomial theory. Source: Stange, Division polynomials for arbitrary isogenies, Research in Number Theory 12 (2026), article 53, actual publisher abstract and introduction retrieved at https://link.springer.com/article/10.1007/s40993-026-00741-2.

Next f_R(P)=F(P)/F(P-R) has divisor p(R)-p(O), by translation invariance of the sum of kernel points. Its evaluation on the translated degree-zero divisor gives

    f_R(S+R)/f_R(S)= F(S+R)F(S-R)/F(S)^2
                  = D_R D_(-R)/(x(S)-x(R))^p.         (3)

For the second equality compare divisors of rational functions in S: both have divisor p(2(O)-(R)-(-R)), and their leading coefficient at O agrees, since the numerator F(S+R)F(S-R) has leading coefficient D_R D_(-R) times t(S)^2. The sign D_(-R)=-D_R is a p-th power for odd p. Thus

    t_p(R,R)=D_R^2 mod (F_q^*)^p.                    (4)

There is no need to evaluate a Miller function at its zero or pole; one can use any S outside C, which exists at the large q under consideration, or the equivalent rational-function divisor statement.

## 3. Actual normalization of the raw height on the kernel lattice

Let X in A be nonzero with reduction R in C (including O). Then pX is formal at q. Using (1), and the fact that multiplication by p is etale over Z_q, for R!=O the reduction of the ratio Psi_p(X)/t(pX) is D Psi_p(R)/p. Indeed both functions vanish simply on the same unique p-torsion lift of R over the unramified local ring; the quotients extend as units and their linear coefficients in the invariant tangent coordinate are D Psi_p(R) and p. The same calculation can be carried out after unramified extension and descends. Consequently

    h_q(pX)= +/- d(X)^(p^2) D_R^p      in F_q^*.

When R=O, the Laurent expansion of Psi_p and t(pX)=p*t(X)*(1+...) instead gives

    h_q(pX)= +/- h_q(X)^(p^2)         in F_q^*.

All principal units reduce to one. Applying log_q, dividing by p (legitimate since p divides the result), and reducing modulo p proves the exact identity, with the trivial value understood when R=O,

    (2/p)*log_q h_q(pX) = log_q t_p(R,R) mod p.       (5)

Here the log on the left is computed modulo at least p^2 before division. On the right it means the log of the Tate pairing class, in F_p. Equation (5) is a proved relationship for the specific raw denominator/formal-coordinate height; it does not depend on the conjectural modular-symbol comparison or assume finite Sha.

## 4. Nonvanishing of the normalized mixed regulator

Take the two auxiliary primes q1,q2 from the corrected selection theorem, with exact v_p(N_i)=1, q_i=1 mod p^3, and independent local Kummer kernel lines for the two generators P1,P2 of A. Let A' be the exact joint reduction kernel of A in E(F_q1) x E(F_q2). By that selection theorem its index is I=p^2 I_0 with I_0 a p-unit. Since the joint reductions modulo p give an isomorphism F_p^2->F_p^2, A' is contained in pA. Choose a genuine Z-basis Q1,Q2 of A'; then Q_j=p X_j with X_j in A. The matrix U expressing X_j in the P basis has |det U|=I_0 and is invertible modulo p. Moreover the reduction of X_j at each q_i lies in C_i. The arguments also permit a compatible torsion-adjusted basis if its points are genuinely in the simultaneous kernel and the rational torsion is prime to p. Taking two separate quotient kernels modulo torsion without checking common lifts is not a valid replacement for the actual joint kernel.

For each i define the raw bilinear matrix H_i in Z/p^3 using the HEAT-048 convention:

    (H_i)_aa=2 log_qi h_qi(Q_a),
    (H_i)_12=log_qi h_qi(Q_1+Q_2)-log_qi h_qi(Q_1)-log_qi h_qi(Q_2).

Equation (5) shows that every entry is divisible by p, and after division

    H_i/p = ( log_qi t_p(red_i X_a,red_i X_b) )_(a,b) mod p.

For the off-diagonal entry use bilinearity and symmetry on the cyclic C_i, where the pairing is a scalar times the product of two coordinates. This follows directly by expanding the diagonal pairing of R_1+R_2. No global quadraticity assertion beyond the three explicit evaluations is needed. Each matrix H_i/p is a rank-one symmetric form kappa_i*l_i^t*l_i on F_p^2 with kappa_i a unit by (4) and perfectness of Tate pairing. The two linear forms l_i are independent since U is invertible and the selected reduction lines are independent.

Define the mixed regulator

    R_hat=H_1,11 H_2,22 + H_1,22 H_2,11 - 2 H_1,12 H_2,12 mod p^3.

Then

    R_hat/p^2 = kappa_1*kappa_2*det([l_1;l_2])^2 mod p != 0.      (6)

In particular v_p(R_hat)=2, for EVERY pair selected by the corrected local lemma, not merely for some numerical pair. This closes the second auxiliary hypothesis in Section 4 of the preceding index-correction note, for the explicit raw regulator on the actual joint lattice. The hypothetical precision-p^3 modular-symbol identity remains necessary.

## 5. Comparison to ML-001 KMT2 and exact cancellation

Let B_i be the matrix in ML-001 constructed from the P basis, B_i(P,Q)=log_qi t_p(m_i red_i P,red_i Q), where m_i=N_i/p. Write pi_i for projection of E(F_qi) to its p-primary subgroup (the complementary prime-to-p subgroup is killed in the second Tate argument). On C_i multiplication by m_i is invertible, so

    B_i(P,Q)=m_i*log_qi t_p(pi_i P,pi_i Q) mod p.

As X_j reduces into C_i, (5) yields H_i/p = m_i^(-1) U^t B_i U mod p. For the mixed determinant R_KMT of B_1,B_2 defined in ML-001,

    R_hat/p^2 = (I_0^2/(m_1 m_2))*R_KMT mod p.

Indeed the mixed determinant is the coefficient of XY in det(X B_1+Y B_2); simultaneous change of basis scales it by det(U)^2. With j=N_1 N_2/I=m_1 m_2/I_0 we obtain the exact normalized regulator relation

    (j/I_0)*(R_hat/p^2) = R_KMT mod p.                (7)

This is an independently derived explanation of the Tate regulator on the degenerate reduction kernel, rather than a new conjectural assertion of its nonvanishing. It also exposes a sign issue that must NOT be ignored: the lifted MT2_comp in the previous note was written with -c_E, while ML-001 reports +u_E in its normalization. Equation (7) has positive sign with the specific raw unit d/t and Tate divisor convention used here. If the former comparison held literally at precision p^3 in these same conventions, it would imply delta=-c_E R_KMT, not +c_E R_KMT. The symbols, basis index, Manin/period normalizations, orientation, and actual conjectural sign at the degenerate level must be reconciled before using either constant. This note does not assume that the higher-precision identity holds, even up to sign.

If KMT2 itself were established with a fixed nonzero rational constant and with the correct normalization of Kurihara numbers, (6)-(7) and the preceding auxiliary selection theorem would supply nonzero witnesses for every sufficiently large p for a fixed non-CM curve. Theorem 1.8 of Chan-Ho Kim, https://arxiv.org/html/2203.12159v6 (actual HTML and statement inspected today), under its residual-surjectivity, Manin constant and nonvanishing hypotheses, would then give the claimed Sha-primary vanishing as in the previous note. KMT2 remains unproved. E34 is outside the non-CM hypotheses and the cyclic local reduction assumption; the earlier KMT1 candidate and its required CM Selmer-control theorem are separate. No consequence for Sha(E34) at any new prime follows here.

## 6. Reproduction, sources and scope

The checker evaluates (2), (3) and (4) independently via dual-number classical division-polynomial recurrence, monic cyclic kernel product, and Miller line evaluation on a disjoint divisor for short Weierstrass finite-field fixtures. It uses exact BigInt field arithmetic. The exact executed result:
{
  "status": "PASS",
  "checks": 8464,
  "rows": [
    {
      "p": 5,
      "q": 251,
      "a": -4,
      "b": 4,
      "N": 265,
      "points": 4
    },
    {
      "p": 5,
      "q": 251,
      "a": -4,
      "b": 8,
      "N": 260,
      "points": 4
    },
    {
      "p": 5,
      "q": 251,
      "a": -3,
      "b": 4,
      "N": 270,
      "points": 4
    },
    {
      "p": 7,
      "q": 1373,
      "a": -3,
      "b": 3,
      "N": 1351,
      "points": 6
    },
    {
      "p": 7,
      "q": 1373,
      "a": -1,
      "b": 2,
      "N": 1365,
      "points": 6
    },
    {
      "p": 7,
      "q": 1373,
      "a": -1,
      "b": 6,
      "N": 1428,
      "points": 6
    },
    {
      "p": 11,
      "q": 2663,
      "a": -4,
      "b": 1,
      "N": 2717,
      "points": 10
    },
    {
      "p": 11,
      "q": 2663,
      "a": -3,
      "b": 7,
      "N": 2728,
      "points": 10
    },
    {
      "p": 11,
      "q": 2663,
      "a": -1,
      "b": 2,
      "N": 2717,
      "points": 10
    },
    {
      "p": 13,
      "q": 13183,
      "a": -3,
      "b": 1,
      "N": 13169,
      "points": 12
    },
    {
      "p": 13,
      "q": 13183,
      "a": 2,
      "b": 2,
      "N": 13156,
      "points": 12
    },
    {
      "p": 13,
      "q": 13183,
      "a": 2,
      "b": 7,
      "N": 13208,
      "points": 12
    }
  ]
}
It checks 12 finite-field configurations and every nonidentity point of their cyclic p-kernels. This is not a check of the global denominator theorem, the actual rational kernel lattices, the mixed modular-symbol congruence, or Sha. The file is generated from the same executed function. No full repository test suite or formal proof-assistant verification. No external PDF opened as a document. All standard isogeny, Tate pairing and denominator identities have established antecedents; the specialized normalization (5)-(7) and its use for the corrected rank-two local lemma are recorded as project deductions, priority not established. No exhaustive literature novelty audit. No unconditional global theorem claimed.

Handoff: no new heavy bad-17 job, no completion log available. For the non-CM conditional route the local auxiliary-prime existence and regulator unit condition are now established for the specified raw regulator. The remaining substantive input is the actual global comparison between modular symbols and the normalized Tate regulator (or a correctly signed comparison modulo p^3); neither local theory nor more finite tests supply it. For the original CM target E34, the global uniform-in-p problem and the exceptional 17 certificate remain open. No new unconditional primary component of Sha closed.


---

## HEAT-050. Local compensation at full-p-torsion primes: strict assessment

**Status:** Correction + small lemma + numerical check. Not a path to finiteness. For the reviewer.

**Origin:** [theory-heat-full-torsion-compensation.md](theory-heat-full-torsion-compensation.md); heat-full-torsion-theta-order-check.py.

- The claim "local Tamagawa numbers at a full-p-torsion prime compensate the order of the quadratic coefficient" is false as stated: c_v=1 at good q over every extension. The correct local term is the norm index #E(F_q)/p (= p^2 at full torsion).
- Lemma (proved): for E34 and an ordinary q, p | N_q ⟹ E[p] ⊂ E(F_q) (split p with q≡1 mod p, or inert p). So Jaswal's excluded q are exactly the full-torsion primes.
- Numerics: at full-torsion q (p=5: 6 primes; p=13: 6 primes) the quaternion-model θ_q has I-adic order exactly 2 with a unit quadratic coefficient. So the compensation (in the corrected sense) does happen, and Jaswal's N_q-formula must be modified there.
- Verdict: this gives a per-p Kurihara-type criterion (Sha[p]≠0 ⟹ the coefficient vanishes at all such q; all-or-nothing in q), with auxiliary q ≫ p^2. It does not give uniformity in p, hence no finiteness. If the hypothesis "cyclotomic quadratic coefficient ≠ 0" holds, Sha[p^∞]=0 already follows directly.


---

## CM cyclotomic full-torsion criterion — specialized global deduction

**Status:** sufficient Sha-control implication derived from published rank-zero BSD; uniform witness conjecture remains open; priority pending.

# BSD — cyclotomic tame full-torsion criterion for E34 via rank-zero CM BSD

Continuation of e483fbd2c0f122df1bd5acc2c474a4a5d526ee89. Integrated onto branch snapshot bac1104dd18a361edcd9b9274767ee1d8073808b. The goal is to supply the CM Selmer-control implication missing in ML-001 KMT1, not to assume the non-CM Kurihara theorem applies. This note gives a sufficient criterion using **ordinary Dirichlet-twisted Mazur–Tate symbols**, with a proof based on published rank-zero CM BSD and the norm sequence. Neither the conjectural KMT1 comparison nor uniform nonvanishing is proved. The two exact example witnesses concern primes already covered by other methods. No heavy additional job for bad 17.

## 1. Precise statement and inputs

Let E=E34:y^2=x^3-1156x over Q, with K=Q(i), rank E(Q)=2, L(E,1)=0, and no odd rational torsion (the established rank, basis and central-vanishing inputs of HEAT-030/033/034/038). Fix a good p>=5 and a distinct good rational prime q with

    q=1 mod p,
    E(F_q)[p^infinity] = (Z/p)^2,

and suppose the reduction map E(Q)/p -> E(F_q)/p is surjective, for instance because the two marked points span the latter. The exact local selection result in theory-heat-kurihara-index-correction.md supplies infinitely many such q for each good p with p-saturated marked basis, even with q=1 mod p^k for fixed k>=2. No condition p not dividing #E(F_q) is imposed; indeed here that number has valuation exactly 2.

Let L/Q be the cyclic degree-p subfield of Q(mu_q), necessarily totally real, totally ramified at q and unramified at every other finite prime. Write G=Gal(L/Q). Take the usual even-character Mazur–Tate theta element Theta in Z_p[G], with Néron real period normalization, allowing multiplication by a fixed p-unit and inversion of the labeling. At nontrivial chi it satisfies Birch interpolation with the primitive Gauss sum times L(E,chi^{-1},1)/Omega_E (a convention-dependent factor 2 is a p-unit). The integral coefficients and normalization for E34 can equivalently be obtained from the level-32 table and the twist formula in HEAT-038. The augmentation is exactly zero, since the trivial-character Euler-factor relation multiplies L(E,1)=0. These statements concern the ordinary cyclotomic modular symbol, not the anticyclotomic theta element in Jaswal's preprint.

Suppose the reduction of Theta in F_p[G]=F_p[t]/(t^p), t=sigma-1, is nonzero of order r. Then

    r>=2,
    dim_Fp Sha(E/Q)[p] <= r-2.                         (1)

More precisely, if A=ker(Res_(L/Q) E -> E) is the connected trace kernel, then

    #Sha(A/Q)[p^infinity]=p^(r-2),
    Sha(A/Q)[p^infinity] ~= ker(cor:Sha(E/L)[p^infinity]->Sha(E/Q)[p^infinity]).
                                                               (2)

In particular r=2 implies Sha(E/Q)[p^infinity]=Sha(E/L)[p^infinity]=0. No hypothesis that Sha(E/Q) is finite. We prove the sufficient implication only; no converse for r or coefficient comparison is asserted.

## 2. Analytic valuations and application of the rank-zero theorem

For every nontrivial character of G, substitute t=zeta_p^a-1, a unit multiple of a uniformizer of Q_p(zeta_p). All coefficients below r are multiples of p, the coefficient of t^r is a unit, and the constant coefficient is exactly zero by the augmentation statement. Therefore every nontrivial value has valuation r/(p-1): earlier terms of positive degree have valuation strictly greater than r in the uniformizer normalization, even when r=p-1. The unique least term cannot cancel. In particular every twisted central value is nonzero. Gauss sums are p-units, since q!=p and the product of a primitive Gauss sum and its inverse-character Gauss sum is chi(-1)*q, with both algebraic integers. The interpolation identity thus gives

    v_p(product_(chi!=1) L(E,chi,1)/Omega_E^(p-1))=r.       (3)

Here the valuation of the normalized algebraic product is meant, in a fixed embedding of the algebraic coefficients into Qbar_p. No p-adic valuation of a transcendental real number is used.

The trace map B=Res_(L/Q) E -> E is addition on the geometric factors. Its kernel A is connected and over L is E^(p-1). The L-function of A/Q is the product over all nontrivial chi by Artin formalism. Over K the Galois action on the geometric rational endomorphism algebra Mat_(p-1)(K) is conjugation by the augmentation representation of G, since all endomorphisms of E are defined over K and K and L are disjoint. The commutant is K(zeta_p): the cyclotomic polynomial Phi_p is irreducible over K. The integral endomorphisms include Z[i] and the generator of G, hence Z[i,zeta_p], the maximal order (the two field discriminants are coprime). As endomorphisms of an abelian variety are integral over Z, this is precisely End_K(A). Over K the other quadratic twist of E is Q-isomorphic to E, so L(A/K,1)=L(A/Q,1)^2, also nonzero. Equivalently all Serre–Tate factors in the CM L-function are nonzero.

Burungale–Flach, The conjecture of Birch and Swinnerton-Dyer for certain elliptic curves with complex multiplication, Cambridge J. Math. 12 (2024), DOI 10.4310/CJM.2024.V12.N2.A2, Theorem 1.2 and Corollaries 6–7, gives finiteness of A(K) and Sha(A/K) and the full rank-zero BSD formula over Q for A. Actual arXiv HTML https://arxiv.org/html/2206.09874v3 lines 239–271 inspected today, including the maximal-order hypothesis and Corollary 7; bibliographic publication verified through MaRDI. This is a published rank-zero result, not a rank-two conjecture. Since A(Q) is finite, the exact trace sequence and the inclusion E(Q) into E(L) give rank E(L)=2.

For p-primary torsion: E(L)[p]=0, since a nonzero F_p representation of the p-group G would have a nonzero invariant vector in E(Q)[p]. Both A and A^t are isomorphic to E^(p-1) over L, so the torsion orders in the rank-zero BSD denominator are p-units.

## 3. Period and finite-local factors

The rank-zero real period of A differs from Omega_E^(p-1) by an algebraic p-unit. Here is the lattice check rather than a comparison of arbitrary transcendental normalizations. Over Z_p the extension algebra O_L tensor Z_p is finite etale, and B has the abelian-scheme Weil restriction of the good E. The trace is smooth surjective with connected abelian-scheme kernel, by etale splitting as addition on p copies. Thus the exact sequence of Néron Lie lattices at p has no index divisible by p; dually the invariant forms sequence is exact. Choose Q-rational bases of these spaces which are bases of the Néron lattices at p; replacing them by global integral Néron bases changes their determinants only by rational p-units. For B use the trace-dual of an integral field basis of O_L (the trace discriminant is a p-unit); the embedding matrix at the p real embeddings of L has determinant, up to sign, sqrt(disc L) or its inverse for the dual basis, hence is algebraic and a p-unit. Since B(R)=E(R)^p, this gives its real period as Omega_E^p times an algebraic p-unit. At the real places the addition sequence splits on real Lie groups by the section into a single factor, and is exact on the real identity-component period lattices: the kernel of summation of p copies of the period lattice is free with basis the first p-1 coordinate differences. Components of real abelian varieties have 2-power order, which has no effect on a valuation at odd p. Taking determinants in the exact differential sequence and this real lattice sequence gives the asserted ratio for A. This is the ordinary real-period version of the trace determinant argument of HEAT-030/042; the only ramification here is at q != p. Consequently (3) is the valuation of L(A/Q,1)/Omega(A) in the published BSD formula.

At p, A has good reduction as above. At any finite place outside q,p the extension is unramified; after unramified splitting A is a power of E, so its geometric component group has order prime to p. Indeed E has integral j and hence potentially good reduction; the geometric component groups at bad primes have orders at most 4. Their rational subgroups likewise have order prime to p.

At q put M=L_w/Q_q, a totally ramified cyclic extension of degree p, and let E_1 denote the formal subgroup. The trace on reduction is multiplication by p since the residue fields coincide. The formal norm is surjective: every point in E_1(Q_q) is p times another such point because q!=p, and that multiple is its norm when viewed over M. It follows that

    E(Q_q)/N E(M) ~= E(F_q)/p E(F_q) ~= (Z/p)^2.          (4)

Likewise the reduction of A(Q_q)=ker(N:E(M)->E(Q_q)) maps onto E(F_q)[p]: lift a reduced p-torsion point arbitrarily, then correct its norm in E_1(Q_q) using formal norm surjectivity. The kernel of this reduction is a closed subgroup of the pro-q formal group E_1(M), thus pro-q.

To see that A^0(Q_q), the points reducing into the identity component of its Néron model, is contained in this kernel, extend A->B to Néron models. The Néron model of B is the Weil restriction of the good Néron model over O_M; reduction to E over the residue field is a group morphism. On the image of A its composition with multiplication by p is zero, since reduction of the trace is multiplication by p. This equality holds on geometric special fibers, for example lift points over the strict henselian local ring using smoothness and apply the trace identity to those lifts. The resulting image of the connected identity component in the finite etale group E[p] must be the identity. Thus A^0(Q_q) reduces to zero in E(F_q). Lang's theorem identifies A(Q_q)/A^0(Q_q) with the rational component group. Its quotient by the image of the formal kernel is E(F_q)[p], and the image of the pro-q group is a q-group. Therefore

    v_p(c_q(A))=2.                                      (5)

This argument includes the ramified-place Tamagawa correction that would be missed by treating q as a norm-surjective tame prime. For the standard Weil restriction compatibility of Néron models see Torsion and Tamagawa numbers, https://www.numdam.org/item/10.5802/aif.2664.pdf#page=35 , indexed statement referencing BLR 7.6/6; also Conrad's Néron models/BSD seminar notes indexed section 6. No PDF was opened as a document. The other local facts follow from good reduction, smoothness and formal-group reduction.

Rank-zero BSD for A/Q, (3), (5), and the p-unit torsion and other component groups give the first equality in (2). In particular r>=2.

## 4. Global norm and Sha control without assuming finiteness of the base

At every finite place other than q, local norms on E-points are surjective: split places are immediate; at unramified good places finite-field norms are surjective by Lang's theorem and formal norms by the residue-field trace on the successive formal quotients and completeness. This includes p. At the additive potentially good bad primes of E34, other than p by hypothesis, the nonsingular reduction group is additive and the component group has order at most 4; the formal group is residue-characteristic primary. Multiplication by p is an automorphism of E(Q_v) there, and its image is contained in the norm image. At the real place L is totally real and the norm is addition from the split product.

Because rank E(L)=rank E(Q)=2 and E(L) has no p-torsion, the action of G on its free lattice is trivial and the prime-to-p torsion has zero cohomology. The inclusion of the free lattices is an isomorphism after tensoring with Z_p: multiply a point by the prime-to-p order of E(L)_tors to make it invariant. Global norm contains p E(Q), so E(Q)/N E(L)=(Z/p)^2. The localization homomorphism

    E(Q)/N E(L) -> direct sum_v E(Q_v)/N E(L tensor Q_v)

is an isomorphism by (4) and the assumed spanning of the two rational reductions.

Apply the cohomology exact sequence of 0->A->B->E->0 and Shapiro. If x in Sha(E/L) is killed by corestriction, it has a global lift y in H^1(Q,A). The localization of y at every v lies in the image of the connecting map from E(Q_v), since x is locally trivial. The just-proved surjectivity of global-to-local norm quotients supplies a single global E(Q) point whose connecting class cancels these localizations. The corrected lift lies in Sha(A/Q), giving surjectivity onto the norm kernel. The kernel of this restricted lift map is the image of those global connecting classes which are locally zero, hence zero by injectivity of the same global-to-local norm map. This proves an isomorphism even before passing to the p-primary parts, and in particular the second equality in (2).

Restriction on Sha(E/Q) is injective, since H^1(G,E(L))=0: the torsion cohomology vanishes because the torsion has prime-to-p order, and H^1(G,Z^2)=Hom(G,Z^2)=0. The restriction of every element killed by p belongs to the kernel of corestriction because cor res=[p]. Thus its cardinality is bounded by p^(r-2), giving (1). When r=2, all p-torsion of the base Sha vanishes, and hence its full p-primary group vanishes (any nonzero primary torsion element has a nonzero multiple of order p). The corestriction kernel is zero too, so Sha(E/L)[p^infinity]=0. No base-finiteness assumption, p-adic regulator assumption, or reliance on an unreviewed rank-two theorem appears in this deduction.

## 5. Relation to KMT1 and precise limitation

ML-001 defines an ordinary cyclotomic square-log modular-symbol moment delta2, and a squared Weil-pairing regulator. The latter is nonzero when the two projected marked points span E(F_q)[p], by perfectness of the alternating Weil pairing and the exact p-primary group hypothesis. If the **actual** KMT1 congruence with a fixed nonzero rational constant were proved for all sufficiently large p and at the q selected by the earlier Chebotarev lemma, it would force nonzero delta2 (with zero first moment). Together with (1) it would give the missing CM implication independently of Kim and Jaswal. In our convention delta2=2*c2 when c1=0, so no sign or factor 2 ambiguity affects the sufficient nonvanishing criterion. The proof does not identify a cyclotomic and an anticyclotomic modular-symbol moment, does not prove KMT1 or assert that c2 is nonzero at some q for every p, and does not give a new uniform bound on the support of Sha. A fixed finite set of q can still treat only finitely many test primes.

Source check 2026-12-09: Mazur–Tate interpolation retrieved in Bullach's exposition https://dominikbullach.github.io/MazurTate.pdf#page=9 , indexed Remark 2.3(b)–(c) and Birch's formula (no PDF opened); see also https://www.math.uci.edu/~krubin/workshop_background.pdf#page=2 indexed definition. Jaswal's abstract and introduction actually retrieved at https://manvirjaswal.github.io/papers/congruent-rank-two/ explicitly require p not dividing #E(F_q) and use ring-class twists. The present cyclotomic full-torsion argument uses a different local regime and does not rely on any theorem from that preprint. The constituent CM BSD, norm and period machinery is standard; the specialized combination with the full-torsion modular-symbol witness is a project deduction, priority pending, no claim of worldwide originality or exhaustive literature audit.

## 6. Exact replay of two existing witnesses

Using the previously exported exact 768-entry level-32 Manin table and the twist of the symbol by chi_136 (as in HEAT-038), the companion checks continued-fraction determinants, table lookups, primality, exact point counts, p-primary projected points and independence, exact augmentation and the first and second moments of the actual symbol. The table is inherited, not newly generated by PARI; its normalization S1(0)=1 and the twist relation B=16 times the Néron-normalized symbol are from the preceding source-checked notes. The fixed factor 16 can also be understood from the quadratic Gauss sum sqrt(136)=2sqrt(34), the period scaling by sqrt(34), and the rank-zero E1 normalization L(E1,1)/Omega_E1=1/8; any choice of real identity-component versus full real period introduces only a 2-power. We use only the p-unit nature of the factor. The calculation does not rely on the quaternion model or the KMT1 prediction.

Executed exact connector JS replay: 1,599,268 assertions, PASS.

    p=5, q=101: N=100, m=N/p^2=4, g=2,
      mP1=(47,1), mP2=(13,20) independent; sum0=0, moment1=0,
      raw moment2=3, raw binomial coefficient=4 mod5.
    p=7, q=1009: N=980, m=20, g=11,
      mP1=(759,708), mP2=(109,151) independent; sum0=0, moment1=0,
      raw moment2=5, raw binomial coefficient=6 mod7.

Both witnesses satisfy r=2. The residues need not match the scale of the previous PARI logs, whose primitive symbol normalizations are different; nonvanishing is unchanged. The two base primes were already known to vanish by HEAT-038, so this is not a new unconditional prime in the census. It is an alternative sufficient criterion and certifies the corresponding cyclic-layer p-primary vanishing from the stated inherited inputs. The checker validates only the finite witness inputs, not the theorem of Burungale–Flach or the global argument mechanically. No full repository suite or proof assistant verification was run.

Handoff: close the CM control part of ML-001 KMT1 in the full p-primary reduction regime, without claiming the conjectural modular-symbol comparison. A proof of uniform quadratic nonvanishing or of KMT1 is still missing, as is the outstanding bad-17 unconditional certificate. Do not equate infinitely many available auxiliary q for each fixed p with nonzero theta values. Overall finiteness of Sha(E34/Q) and general BSD remain open.



---

## Global visibility annihilator and CM isotypic obstruction — scope audit

**Status:** deductions from established theorems; no worldwide novelty claim; missing uniform visualization construction, no Sha finiteness proof.

# BSD — a global annihilator via bounded geometric visibility, and the CM isotypic obstruction

Continuation of 09743d2ae9bedfb7cac96dd9676c361d3767113f. The owner explicitly requested a genuinely global integer annihilator of Sha(E34/Q), not a new local witness or a reformulation of a fixed-p criterion. This note examines Mazur's visibility construction. It proves a uniform implication from bounded geometric complexity to a global annihilator and an explicit obstruction to using only powers of the original CM elliptic curve. It does NOT prove that the necessary geometric complexity is bounded for the actual classes of Sha, and does NOT prove finiteness of Sha(E34/Q). No claim of new worldwide priority is made for the elementary deductions from established theorems.

## 1. Sources actually checked

On 2026-12-09 retrieved:
- Agashe–Stein, Visibility of Shafarevich–Tate Groups of Abelian Varieties, J. Number Theory 97 (2002), 171–185, DOI 10.1006/jnth.2002.2810, the authors' HTML https://wstein.org/papers/visibility_of_sha/JNT/visibility_of_sha_v6/visibility_of_sha_v6.html and specifically Sections 2.1–2.2 (node7.html, node8.html). Proposition 1.3 constructs a visualization of each class using restriction of scalars of an individually chosen splitting field. Propositions 2.3–2.4 give order-dependent dimension bounds, in particular dimension at most n for an elliptic Sha class of order n via Cassels' period-index result. These are not bounds independent of n.
- Banwait–Caro–Chidambaram, On the Visibility category of the Shafarevich–Tate group, arXiv:2601.21519, https://arxiv.org/abs/2601.21519 : actual abstract retrieved, describing minimal visualizations and explicit order-2 and order-3 constructions. No full proof audit or claim that this paper proves a uniform complexity bound.
- Faltings' finiteness theorems: the indexed excerpt of his Arithmetic Geometry chapter, https://www-fourier.univ-grenoble-alpes.fr/~lefourns/contenu/Zywina/Faltings.pdf#page=15 , Theorem 6, gives finiteness for fixed dimension, fixed polarization degree, and fixed bad-reduction set. The unpolarized version follows by Zarhin's trick and Faltings' finiteness of isogeny classes; see the retrieved publisher explanation in Heavenly elliptic curves over quadratic fields, https://doi.org/10.1007/s40993-026-00757-8 , following its Lemma 2.4. Use this standard theorem, not an assertion that Faltings' Shafarevich finiteness theorem includes torsors of genus one.
- Poincare complete reducibility: Andrew Snowden, Lecture 4: Abelian varieties (algebraic theory), https://public.websites.umich.edu/~asnowden/teaching/2013/679/L04.html , actual section retrieved. In characteristic zero the abelian variety isogeny category is semisimple.
- Integral Tate–Faltings Hom theorem: indexed Theorem 4.1 of https://www.uni-muenster.de/FB10/u/urs.hartl/Publikat/ProdForm.pdf#page=9 and indexed Theorem 20.2 of https://holdenlee.github.io/coursework/math/18.787/main.pdf#page=120 ; use the isomorphism Hom_k(A,B) tensor Z_p = Hom_G(T_p A,T_p B), not only the rational form.
- Mazur's Rational points on curves, Clay proceedings, https://www.claymath.org/wp-content/uploads/2022/03/cmip08c.pdf#page=24 , indexed Remark on genus one preceding Conjecture 2.3 and the Kodaira–Parshin construction: the analogous finiteness for genus-one curves without a rational origin is NOT supplied by the known theorem. The canonical-divisor observation below is independent of Parshin's full construction.
- Current context of the rank-two problem: the retrieved abstract of Chang–Xiao arXiv:2611.38422 (https://arxiv.org/abs/2611.38422) explicitly does not claim finiteness beyond its finite-prime range; Banwait arXiv:2609.08431 (https://arxiv.org/abs/2609.08431) treats ordinary p-specific criteria. No known uniform annihilator for E34 was located in this search. No exhaustive literature review.
No external PDF was opened as a document: the PDF-linked sources above were indexed excerpts only. Standard Faltings, visibility and Poincare theorems are cited rather than reproved. We do not claim priority for this geometric reduction or a new general visibility theorem.

## 2. A global bound for all embeddings in a fixed abelian variety

Let E/Q be an elliptic curve (in particular End_Q(E)=Z), and B/Q an abelian variety. A class x in Sha(E/Q) is visible in an embedding i:E -> B if i_* x=0 in H^1(Q,B). Here embedding means a closed immersion of group varieties, not a homomorphism with arbitrary finite kernel.

For any fixed B there is an integer D_B>0, depending on E and B but NOT on the choice of embedding, such that

    D_B x = 0

for every class visible in B via any embedding E -> B. In fact the assertion holds for the whole H^1(Q,E).

Proof. By Poincare complete reducibility, choose once and for all an isogeny f:B -> E^r x C, where C has no simple factor Q-isogenous to E. If r=0 there are no embeddings to consider. Fix an isogeny in the reverse direction g such that g f=[d] on B, with d>0. Such d exists because an isogeny is invertible in the rational isogeny category. For an embedding i, the composite f i has zero component into C and its E^r coordinates are integer multiplications [a_1],...,[a_r], since End_Q(E)=Z. Let h=gcd(a_1,...,a_r)>0. Then ker(f i)=E[h] scheme-theoretically by Bezout. The closed immersion i and g f=[d] imply E[h] is a subgroup of E[d]; over characteristic zero this implies h divides d. Choose a row of integer Bezout coefficients b_j with sum b_j a_j=h. The corresponding homomorphism E^r x C -> E composed with f and multiplied by d/h yields a map r_i:B -> E with r_i i=[d]. Applying H^1 and functoriality proves the assertion with D_B=d. In particular any class in the kernel of i_* is killed by this SAME d, even if the embeddings have unbounded degree with respect to a polarization. This uniformity in the embeddings matters for an application of finiteness of varieties: fixing an abstract isomorphism class of B alone would not have justified choosing an arbitrary polarization degree of the embedded E.

For a finite family B_j, take D=lcm_j D_(B_j). The subgroup of Sha generated by all their visible classes is killed by D, hence is finite because Sha(E/Q)[D] is a quotient of the finite D-Selmer group. No assumption of the finiteness of Sha(B_j) or Sha(E) was used. This is a sufficient bound on the visible part, not on classes outside it.

## 3. A precise global geometric construction problem

Fix S containing the bad primes of E (for E34 one could try S={2,17}, or permit a larger fixed finite set), and g>0. Assume that for EVERY class x in Sha(E/Q) one can construct a Q-abelian variety B_x of dimension <=g, with good reduction outside S, and a closed immersion i_x:E -> B_x for which i_(x)* x=0.

Then Sha(E/Q) is finite. Indeed Faltings' Shafarevich finiteness for abelian varieties implies only finitely many Q-isomorphism classes of such B_x, and Section 2 yields one nonzero integer annihilator for every x. Equivalently one may apply Zarhin's trick first, replacing B_x by (B_x x B_x^dual)^4 of bounded dimension, admitting a principal polarization and retaining the embedding and the vanishing of the image of x. This reduces to the version of Faltings with fixed polarization degree 1, without assuming a bound on the original polarization degree.

The new task is an actual construction with both dimension and bad primes bounded independently of x. It has not been achieved. Agashe–Stein prove visibility somewhere, but their extension degree depends on the order of x. For an elliptic Sha class of order n the Cassels argument gives a splitting field of degree n. Its Weil restriction has dimension n, and restriction/corestriction shows that any splitting field has degree divisible by n. Thus neither this construction nor its stated dimension bound supplies the required uniformity. There is no reason from the cited theorem that B_x has good reduction outside a fixed S.

Conversely, if Sha is finite, one can take a product of finitely many visualizations of its elements in the following way: choose splitting fields for a finite generating set and take their compositum F. Then the diagonal embedding E -> Res_(F/Q) E_F kills all of Sha, by Shapiro and restriction. This proves that the bounded-complexity condition is equivalent in existence to finiteness, not an unconditional solution. Its value as a research direction would require a geometric construction not already using the orders or splitting fields of the torsors.

A second elementary obstruction to adapting the usual Kodaira–Parshin argument: if a smooth proper geometrically connected curve C of genus g'>=2 over a fixed finite extension F/Q has a morphism to the torsor X of x over F, pushing forward the canonical divisor of C gives an F-rational divisor of degree 2g'-2 on X_F. The order of res_(F/Q) x divides that degree, by Picard torsor functoriality; consequently [F:Q](2g'-2) kills x by restriction/corestriction. Thus a direct bounded-genus covering construction over a fixed F would already supply the desired bound BEFORE applying Faltings. The step cannot be assumed from the ordinary Parshin construction for a curve of genus >=2 with an actual rational point. No assertion about more general geometric correspondences not given by a map of curves follows.

## 4. Explicit obstruction to visualization inside Q-isotypic powers of E34

This strengthens the fixed-family bound in one restricted class: arbitrary dimension is allowed, but all auxiliary abelian varieties are Q-isogenous to E34^r. It shows that no nonzero class of odd order can be made visible by such a construction, regardless of how large r is.

We use the classical CM torsion representation of E34 and the inherited conductor computation in HEAT-031/037. For any odd good p, including p=3, the mod-p image over K=Q(i) is the full unit group (Z[i]/p)^*. In fact choose a Gaussian integer alpha congruent to 1 modulo 68 and congruent to any prescribed unit modulo p, by CRT. Its primary generator has the CM Hecke character value alpha, so its ideal Artin action supplies the given unit, by classical CM reciprocity (or its inverse, which gives the same full image). The character formula and its conductor were checked in the earlier notes; this is not a new independent proof of the CM reciprocity theorem.

The same full split Cartan at the exceptional p=17 follows from the inherited explicit residual character computation of HEAT-037, WITHOUT requiring the class-number certificate. At the two 17-components of (Z[i]/68)^*, set the dyadic component to 1. The two conjugate characters for E[17] then give the map

    (u,v) -> (u^9 v^8, u^8 v^9),  u,v in F_17^*.

The determinant of the exponent matrix is 81-64=17, coprime to 16. Hence the map is an automorphism of (F_17^*)^2. The two CM torsion lines over K and their interchange by conjugation are exactly those in HEAT-037. This verifies the needed residual full-image premise at the bad prime, not any statement about Sha[17] itself.

For every odd p, the F_p-algebra generated by the G_Q action on E34[p] is Mat_2(F_p). In the split case the two diagonal idempotents belong to the algebra generated by the full Cartan, and complex conjugation interchanges the lines, giving both off-diagonal matrix units. In the inert case multiplication by F_(p^2) gives a two-dimensional algebra, and complex conjugation acts on the underlying F_p-space as x -> a*x^p with a !=0. The multiplication maps and those maps composed with conjugation are linearly independent: a relation u*x+v*x^p=0 for all x forces u=v=0 by evaluating x=1 and an element outside F_p. Thus they span the four-dimensional endomorphism algebra. It follows by Nakayama's lemma that the Z_p-algebra generated by the actual G_Q action on T=T_p E34 is all Mat_2(Z_p): it is a submodule of the finite free matrix module, and its image modulo p is the full module. This argument uses residual images only, not a statement about the entire p-adic Cartan normalizer.

Let B/Q be Q-isogenous to E34^r and choose any embedding i:E34 -> B. A rational isogeny identifies V_p B with V_p E34 tensor Q_p^r, where G_Q acts on the first factor and trivially on the multiplicity space. The lattice L=T_p B in this rational vector space is stable under every matrix unit on the first factor, by the full algebra just proved. In a fixed basis e1,e2 of T it consequently has the form

    L = (e1 tensor M) direct sum (e2 tensor M)

for a free full-rank Z_p lattice M in Q_p^r. Indeed use the two diagonal projections to split L and both off-diagonal units to identify the two coordinate sublattices. A G_Q-equivariant rational map from V_p E34 to V_p B has the form v -> v tensor w, since it commutes with the full matrix algebra. For T_p(i), integrality means w is in M. As i is a closed immersion, T_p B / T_p(i)(T) is torsion-free (it is the Tate module of the quotient abelian variety). Hence w is primitive in M. Extend w to a Z_p basis of M and take a linear functional lambda:M -> Z_p with lambda(w)=1. Then id tensor lambda is a G_Q-equivariant integral retraction of T_p(i).

By the integral Tate–Faltings theorem this retraction belongs to Hom_Q(B,E34) tensor Z_p. Write it in a finite integral Hom basis and reduce its coefficients modulo p. This gives an actual Q-homomorphism r:B -> E34 such that r i=[a], with a congruent to 1 modulo p. If x in H^1(Q,E34)[p^infinity] is killed by i_*, it is killed by a, which is a p-unit. Therefore x=0.

The result holds for all odd primes, with the 17 premise depending on the exact character computation already archived in HEAT-037. In particular varying dimension or isogenies within Q-isotypic powers of E34 cannot produce a global odd-primary annihilator by visibility. It does NOT imply odd-primary Sha vanishing: it only implies that hypothetical nonzero odd classes need a visualization with some other rational isogeny factor. This is compatible with ordinary visibility through congruences with other newforms. If the inherited 2-primary vanishing is used, every actual Sha class visible in such a power is zero, but invisible classes remain entirely uncontrolled.

For completeness, attempting to transfer Sha to an abelian variety B with known finite Sha by any nonzero homomorphism E -> B also cannot bypass the rank-two factor: E is simple, the image is isogenous to E and Poincare reducibility makes it a rational isogeny factor of B. Known rank-zero or rank-one BSD cases alone do not provide such a B with known finite Sha without already controlling that factor. The same issue persists after Weil restriction from fixed finite extensions. This is a scope obstruction to these homomorphism-based constructions, not an obstruction to derived motivic maps in general.

## 5. Handoff and stopping rule

The bounded geometric visibility implication above is genuinely independent of p and produces an integer D if the required family is constructed. However it does not produce that family. The explicit isotypic obstruction shows why the most immediate CM-only construction cannot supply it. These are elementary deductions from known finiteness/CM/Hom theorems and may well be standard or known; no claim of priority. The literature search did not establish a uniform dimension and ramification construction for arbitrary Sha classes of a fixed rank-two curve.

No numerical census or model tests were performed; these statements are proof arguments, not numerical observations. No new unconditional primary component of Sha was closed. No new bad-17 job was started and no completion log is available. The next viable geometric task would be to construct controlled visualizations involving auxiliary abelian varieties outside the E34-isotypic class, or find a genuine higher motivic construction that bounds the residual Selmer groups globally. If one cannot establish an actual uniform bound or construction, record the obstruction rather than count it as a proof step toward finiteness. In particular an unconditional global annihilator D_E and finiteness of Sha(E34/Q) remain unproved.



---

## Fixed-ramification modular visibility — scope obstruction

**Status:** specialized deduction from established conductor and visibility theory, priority pending; no unconditional Sha support bound.

# BSD — fixed-ramification modular visibility: finite support even at unbounded level

Continuation of f7b2657207fe3223ae1c5aa027e479c7d3f1fdda, integrated on f7b2657207fe3223ae1c5aa027e479c7d3f1fdda. The previous visibility criterion required uniform bounds on dimension and bad reduction. Here we investigate the specific proposal of using modular Jacobians J_0(M), allowing arbitrarily large dimension and arbitrary powers of a fixed finite set of primes. We prove that even this unbounded family cannot visualize odd-primary classes at almost all test primes for E34. This is a scope obstruction, not a proof of finiteness of Sha or a new general level-raising theorem.

## 1. Statement

Let E=E34:y^2=x^3-1156x, conductor N=18496=2^6*17^2. Fix any finite set S of rational primes containing 2 and 17. There exists a finite set P_S, independent of the integer M, such that for every p outside P_S, every M supported on S, and every closed immersion i:E->J_0(M) over Q, the induced map on H^1(Q,E)[p^infinity] is injective.

The same argument works for embeddings into abelian varieties Q-isogenous to products of the simple factors of these modular Jacobians, provided one uses integral Tate–Faltings and Galois representation separation as explained below. The assertion for actual J_0(M) alone suffices for the geometric proposal. It implies that varying the exponents in M=2^a17^b cannot provide visibility at arbitrary new primes. It does NOT imply that the invisible classes do not exist. We do not assert the bounded-ramification version of the higher-level visibility conjecture.

## 2. A local conductor bound independent of level and coefficient-field degree

Fix p>5 outside S, with p not dividing the product of (l^2-1) for l in S. Let g be a normalized weight-two newform of trivial nebentypus, with exact level supported on S, whose residual representation at some coefficient prime above p is isomorphic over an algebraic closure of F_p to E[p]. The latter is absolutely irreducible by the preceding full CM algebra calculation. Let rho be its p-adic representation, over a finite extension of Q_p with stable integral lattice, and let (r,N_mon) be its Weil–Deligne representation at l in S (l!=p). The usual local-global compatibility identifies its conductor with the local exponent of the newform level. We use N_mon to distinguish monodromy from the conductor N.

If N_mon=0, inertia has finite image H in SL_2 over an algebraic closure of Q_p, because the cyclotomic determinant is unramified at l. Suppose p divides |H|. Classification of finite subgroups of SL_2 in characteristic zero (cyclic, binary dihedral, binary tetrahedral, octahedral, icosahedral) shows that for p>5 its p-Sylow C is unique and cyclic; the exceptional groups have order divisible only by 2,3,5. Hence C is characteristic in H. Wild inertia has l-power order, so C embeds in the tame quotient of H. Frobenius normalizes H and C and acts on that tame quotient by the l-th power (or its inverse for geometric Frobenius). Thus its conjugation on an element of order p in C acts by l-th power. But that element has two distinct eigenvalues zeta,zeta^(-1), and conjugation preserves their unordered pair. This forces l=+1 or -1 mod p, a contradiction. Therefore |H| is prime to p. On every ramification subgroup the averaging idempotent on a stable lattice is integral, so dimensions of invariants agree in characteristic zero and residual characteristic p. The Artin conductor, including the Swan contribution, agrees exactly with the residual conductor.

If N_mon!=0, the finite inertia image of r centralizes a nonzero two-dimensional nilpotent. Its finite-order elements are scalar: a matrix commuting with this nilpotent has the form a*Id+b*N_mon; in characteristic zero it has finite order only if b=0. The inertial determinant is 1, so the scalar character takes values +/-1. On wild inertia the monodromy exponential is trivial because the tame p-adic parameter kills the pro-l group. Thus the Swan conductor agrees before and after reduction, by averaging the order-at-most-two wild image. If the residual representation is unramified, the scalar character must be trivial: a nontrivial value -1 cannot reduce to an operator with both eigenvalues 1 at odd p. In that case the lift has conductor exactly one. If the residual representation has zero inertia invariants, the scalar character must be nontrivial (a representation by unipotents alone has an invariant line even after reduction of an integral lattice: take its invariant rational line and its primitive lattice). Then both characteristic-zero and residual tame conductor contributions are two, and again the conductors coincide.

For E34 the original p-adic representation at l=2,17 has potentially good additive reduction and hence finite inertia and no inertia invariants. Its finite inertia order has prime divisors only 2,3 (the automorphism group of a good elliptic special fiber has order at most 24, with the possible orders dividing 24 or 6). At our p>5 the invariants and all conductor exponents are unchanged after reduction. At other l in S the residual representation is unramified because E has good reduction there. Therefore the exact level of any such g must divide

    N_S = 18496 * product_(l in S minus {2,17}) l,

and its exponents at 2,17 equal 6,2. In particular for S={2,17}, it is exactly 18496. This argument is the elementary local mechanism behind known results of Carayol and Diamond–Taylor on nonoptimal levels; we do not claim a new conductor theorem. It does not impose any bound on [Q(g):Q]. The good p exclusion includes every prime of S as well as divisors of the displayed product; this excludes only finitely many test primes.

## 3. Finite exceptional set and splitting in arbitrary supported levels

There are finitely many characteristic-zero normalized newforms of weight two, trivial character and level dividing N_S, counted with their coefficient embeddings. Let f be the rational eigenform of E34. For every other Galois orbit g in this finite list, strong multiplicity one supplies a rational prime v_g outside S with a_(v_g)(g) different from a_(v_g)(f). Choose one such prime per orbit and form the nonzero integer

    D_S = product_(g!=f) v_g * |Norm_(Q(g)/Q)(a_(v_g)(g)-a_(v_g)(f))|.

An empty product is 1. No effective computation of this integer is asserted here. Add its prime divisors to P_S, together with 2,3,5 and the primes dividing the finite product of l*(l^2-1) for l in S. Now any newform h at ANY level supported on S cannot have residual representation isomorphic to E[p] for p outside P_S, unless h=f (up to its unique coefficient embedding): otherwise Section 2 restricts its level to N_S and the chosen good trace difference is a p-unit at every coefficient prime. This excludes congruence of away-from-S-and-p Hecke eigenvalues by Chebotarev and Brauer–Nesbitt. The latter is used only for semisimplified residual representations, and absolute irreducibility of E[p] makes the entire residual representation of a congruent two-dimensional form irreducible.

Let J=J_0(M). Its rational isogeny decomposition by newforms partitions it into the f-isotypic part (possibly many old copies) and all other forms. In the finite Z_p Hecke algebra generated by T_v for v outside S union {p}, consider the character T_v->a_v(f) mod p. The p-adic algebra is finite over Z_p since it acts on the finite free Tate module. It decomposes as the product of its complete local factors at maximal ideals; the corresponding idempotents are integral. On the characteristic-zero representations the factor belonging to the f residual character contains only f-isotypic copies by the preceding noncongruence assertion. Hence the integral idempotent gives a Galois-equivariant projection of T_p J onto the lattice of the rational f-isotypic subspace. This does not require multiplicity one of the old space or p-unit degeneracy-map degrees. If f does not occur, there is no embedding of E by rational isogeny decomposition. Otherwise any embedding of E lands rationally in that isotypic subspace by simplicity and absence of nonzero Hom to other simple factors.

By the previous note, the Z_p algebra generated by G_Q on T_p E34 is Mat_2(Z_p) for these p. Consequently the projected lattice is T_p E34 tensor M_0 for a free lattice M_0 in the multiplicity space. The embedding corresponds to a primitive vector of M_0, since the quotient Tate lattice of a closed immersion is torsion-free. A linear functional taking that vector to 1 gives an integral Galois retraction on the projected lattice, and composing with the integral Hecke projector gives an integral Galois retraction on T_p J. Integral Tate–Faltings identifies it with Hom_Q(J,E) tensor Z_p; reducing the coefficients of a finite integral Hom basis modulo p gives an actual morphism J->E whose composite with i is multiplication by a p-unit integer. Thus a p-primary class killed by i is zero. This proves Section 1 for J_0(M).

Extension to arbitrary Q-isogenous products of these factors, if desired: the same decomposition of an arbitrary stable Tate lattice follows from the semisimplified residual composition factors. The rational f-isotypic subspace has only E[p] constituents and the complementary newform representations have none, because any two-dimensional constituent matching E[p] would force the residual congruence excluded above. For any stable lattice in the direct sum, the quotient of the sum of its intersections with both rational subspaces is a finite p-primary module. Its two projections identify it with subquotients of both separate lattices modulo a sufficiently high p-power. If nonzero it has a simple composition factor common to both sides, a contradiction. (Use Jordan–Hölder independence of the semisimplified reductions of commensurable stable lattices.) Hence the sum of intersections is the whole lattice. The isotypic retraction argument applies unchanged. No general modularity of arbitrary abelian varieties is presumed.

## 4. Relation to published literature and next step

Actual web searches in this turn:
- Jetchev–Stein, Visibility of the Shafarevich–Tate Group at Higher Level, authors' HTML https://wstein.org/papers/vishigher/html/ opened; its indexed Conjecture 7.1.1 at https://wstein.org/papers/vishigher/jetchev-stein-vishigher.pdf#page=19 posits modular visibility without a fixed ramification set or uniform dimension. Its indexed Proposition 7.2.1 gives order 2,3 cases, and 7.2.2 discusses classes split over abelian fields. These are not a proof of the stronger bounded-ramification proposal.
- Diamond, Congruences between modular forms: Raising the level and dropping Euler factors, PNAS 94 (1997), 11143–11146, actual article page https://pmc.ncbi.nlm.nih.gov/articles/PMC34509/ retrieved; see the description of minimal ramification and residual representations. Carayol/Diamond–Taylor nonoptimal levels are explicitly described in the indexed introduction of Billerey et al., https://intlpress.com/site/pub/files/_fulltext/journals/mrl/2016/0023/0001/MRL-2016-0023-0001-a002.pdf#page=2 , and Bockle's Density of modular points, Theorem 2.7 excerpt https://web.iwr.uni-heidelberg.de/fileadmin/groups/arithgeo/templates/data/Gebhard_Boeckle/DensityAJMCorr.pdf#page=7 for conductor-level equality. No claim of novelty of local conductor restrictions. The proof here provides the particular tame finite-inertia argument, rather than relying on an unchecked exact nonoptimal-level table.
- Banwait–Caro–Chidambaram, arXiv:2601.21519, https://arxiv.org/abs/2601.21519, actual abstract: minimal visualizations for orders 2,3; no uniform bounded-ramification construction stated.
- Agashe–Ribet–Stein, modular degree and congruence primes, abstract https://www.wstein.org/papers/ars-congruence/ retrieved. This could help calculate exceptional primes at base level, but we have NOT used it to give an explicit set: away-from-p trace congruences must be matched to the integral congruence module before using modular degree data. No new computation of the base level forms or congruence ideals.

PDF-linked sources here were indexed excerpts only, not PDF documents opened for analysis. Standard characteristic-zero finite subgroup classification, Weil–Deligne local compatibility, modular isogeny decomposition, and integral Tate–Faltings are used. The specialized fixed-S visibility deduction is recorded with priority pending, not asserted to be new to the literature. No numerical tests or census performed. No unconditional new primary Sha component or overall support bound obtained: this finite support is for VISIBLE classes in the specified modular family, not all Sha. Even at exceptional primes no exponent bound follows from this argument alone.

Consequently the attempted construction with modular Jacobians and fixed S cannot be treated as an established way of visualizing arbitrary classes; any nonzero primary class outside P_S would require either new ramification or a genuinely nonmodular auxiliary construction. The all-classes visibility hypothesis would itself give an almost-all-p support bound, and has not been proved. A fixed-level or bounded-S construction may still be useful if it can be proved by an independent arithmetic argument, but merely enlarging the level exponents is not such an argument. The global annihilator and finiteness remain open; the outstanding bad-17 computation was not restarted. This is an obstruction audit, not a positive milestone toward BSD.



---

## Arithmetic surface at 17 — explicit resolution and finite étale obstruction

**Status:** scope audit and explicit special-case calculation; standard methods, novelty not established. No Sha bound.

# BSD — arithmetic surface at 17: trivial finite étale covering theory and codimension-one Brauer invisibility

Continuation of 55e5daede8edd7131c4383e152aca4be13487b70; integrated on 55e5daede8edd7131c4383e152aca4be13487b70. The objective is a global integer annihilator of Sha(E34/Q), not a new fixed-p certificate. The arithmetic-surface approach is audited here. Two elementary global obstructions are established: an explicit regular proper model of E34 has no nontrivial connected finite étale covers, and its odd-order Brauer classes restrict trivially to the fields of all proper closed integral subschemes. Neither statement bounds the Brauer group or proves the requested annihilator. The proof of the special fiber is explicit; the covering and Brauer arguments use standard theorems.

## 1. Scope of the actual arithmetic-surface comparison

Let E=E34:y^2=x^3-1156x and let X be a regular proper flat integral model over Spec Z, with the origin section. Existence of regular proper models of elliptic curves over Dedekind schemes is standard. Here we may take the model whose resolution at 17 is constructed in Section 2; any remaining singularities at 2 may be resolved without altering that local construction. There is no assumption of finiteness of Sha.

Matthias Flach and Daniel Siebel, Special values of the Zeta function of an arithmetic surface, J. Inst. Math. Jussieu 21 (2022), 2043–2091, DOI 10.1017/S1474748021000104, publisher abstract https://www.cambridge.org/core/journals/journal-of-the-institute-of-mathematics-of-jussieu/article/special-values-of-the-zeta-function-of-an-arithmetic-surface/2788A8FDB1B045B777445671D6EF3785 retrieved. The actual preprint https://arxiv.org/pdf/1909.07465 was opened and PDF page indices 1 and 24 (printed pp.2 and 25) visually inspected on 2026-12-09. Its introduction explicitly uses finiteness of Br(X), equivalently finiteness of Sha of the generic Jacobian, as an assumption for the required finite generation. Its Proposition 5.1 relates the orders under finiteness, with the modified Brauer group at real places. For our model there is a section, so period and index factors are one. We do NOT invoke the conditional order formula to prove its own finiteness hypothesis. Over a totally imaginary field with a section the classical Grothendieck comparison identifies Br(X) and Sha(J); over Q the real-place modification is 2-primary. For the present argument we need only the finiteness equivalence from the introduction. No exact equality of unmodified groups at the real place is asserted.

Qin, On the Brauer groups of fibrations II, https://arxiv.org/abs/2103.06910 (actual abstract read), extends the comparison to higher-dimensional arithmetic schemes up to finite groups. It is not a proof of finiteness in the arithmetic-surface case. Geisser, Tate's conjecture and the Tate–Shafarevich group over global function fields, JIMJ 20 (2021), 1001–1022, DOI 10.1017/S147474801900046X, publisher abstract https://www.cambridge.org/core/journals/journal-of-the-institute-of-mathematics-of-jussieu/article/abs/tates-conjecture-and-the-tateshafarevich-group-over-global-function-fields/62728EDC50679DF5D04BB54D77123B66 retrieved. Its base is a curve over a finite field, not Spec Z. It supplies no characteristic-zero absolute Frobenius or uniform integral determinant for the present problem.

## 2. Resolve the 17-fiber explicitly

Write t=17, so the affine Weierstrass equation over Z_17 is

    y^2=x^3-4t^2 x.

Its projective point at infinity is smooth. The special affine fiber y^2=x^3 has its unique singular point at (0,0). Blow up the closed point with ideal (t,x,y), taking the strict transform. In the t-chart x=tX, y=tY the equation is

    Y^2=t(X^3-4X).

The exceptional curve is Y=t=0, with coordinate X. The other chart x nonzero in the homogeneous blowup coordinates has t=xT, y=xY, giving

    Y^2=x(1-4T^2),   t=xT.

It displays the missing point of the exceptional projective line (T=0, X=infinity), and the strict transform of the original fiber at T=0. Near T=0 the coefficient 1-4T^2 is a unit. The relation expresses x in terms of Y,T; the local ring is regular, and the divisor of t is that of Y^2*T up to a unit. Thus the original fiber has one multiplicity-one strict component (the smooth rational normalization of the cusp), meeting the central multiplicity-two component transversely at a single point. The point at infinity of the original curve stays smooth. In the y-chart the equation is 1=y(X^3-4T^2 X), so the chart contributes no points of the exceptional divisor.

In the t-chart the only unresolved points are (t,Y)=(0,0) with X^3-4X=0, i.e. X=0,2,-2. These are three distinct simple roots over F_17. At each, set z=X^3-4X, an étale local coordinate, so the equation becomes Y^2=t z. Blow up (t,z,Y). The t-chart has z=tZ, Y=tV and equation Z=V^2; the z-chart has t=zT, Y=zV and equation T=V^2, so t=zV^2; the Y-chart has t=YT, z=YZ and equation TZ=1. These charts are regular (in the z-chart at the intersection the two generators z,V are regular parameters); the exceptional divisor is the nonsingular plane conic Y^2=t z in the homogeneous direction coordinates. It is a projective line over the algebraic closure, of multiplicity one, and meets the old multiplicity-two central component at precisely one transverse point, as t=zV^2 shows. These three blowups are disjoint, and the three new curves meet neither each other nor the strict transform of the original cusp.

Hence the reduced geometric fiber is five P^1 components with a star-shaped tree as dual graph: one central component, and four disjoint arms, each meeting it once. In the full fiber the multiplicities are 2 at the center and 1 on every arm. This is the familiar split I_0^* configuration, here obtained by the local equations rather than assumed from a table. The calculation concerns the selected regular proper model; it does not calculate a class group or the 17-primary component of Sha.

## 3. No connected finite étale cover of degree greater than one

First a reduced nodal curve over an algebraically closed field with all components projective lines and tree dual graph has trivial finite étale covering theory. Indeed each component has only trivial finite étale covers, by Riemann–Hurwitz for separable étale maps of smooth curves, also in positive characteristic. A finite étale cover of the union restricts to n disjoint copies of each component. At a node the fiber gives a bijection of these n sheets on the incident components. Choose labels at one component and propagate them along the edges of the tree. There is no cycle imposing a nontrivial permutation of the labels. For each label, the union of the corresponding closed lifted components is disjoint from all other labeled unions; since there are finitely many, each union is both open and closed. The finite étale map on each resulting piece has degree one, so is an isomorphism. Nilpotent thickenings do not change finite étale categories.

Take R the strict henselization of Z_(17), with algebraically closed residue field. By Stacks Project Lemma 58.9.1, https://stacks.math.columbia.edu/tag/0A48 (actual text retrieved), restriction of finite étale covers of a proper scheme over a henselian local ring to its closed fiber is an equivalence. Section 2 therefore shows that every finite étale cover of X_R is trivial. In particular every finite étale cover Y->X restricts to a geometrically trivial cover of the generic elliptic curve E: after a chosen embedding of an algebraic closure of Q into an algebraically closed extension of Frac(R), its pullback is trivial, hence its geometric components have degree one already over Qbar. This uses invariance under algebraically closed field extension for proper schemes (Stacks Project Section 58.9, https://stacks.math.columbia.edu/tag/0BQC).

By the exact geometric/arithmetic fundamental group sequence over a field (Stacks Project Lemma 58.14.3, https://stacks.math.columbia.edu/tag/0BTX, actual text retrieved), a geometrically trivial finite étale cover of E is pulled back from a finite étale Q-algebra. Pulling Y back along the origin section over Spec Z gives a finite étale Z-scheme whose generic fiber is precisely that same algebra. Minkowski's discriminant bound implies that the only connected finite étale cover of Spec Z is Spec Z. Thus the generic cover of E is a disjoint union of identity copies. Since X is normal, a finite étale cover with trivial generic cover is trivial (normalization in the generic algebra, or the surjection of the generic-point fundamental group in Stacks Project Section 58.11, https://stacks.math.columbia.edu/tag/0BQJ). This proves

    pi_1^et(X)=1.

No assertion is made that the geometric generic fiber itself is simply connected; it is an elliptic curve and is not. Nor do we invoke a smooth proper homotopy exact sequence for X->Spec Z: the special fiber is nonreduced. The henselian theorem and the section bypass that difficulty. This is a global statement for every finite degree, not only prime-to-17 covers. Any nonzero element of Br(X) cannot be killed by a finite étale surjective cover of X, because such a cover is a union of copies of X. The statement says nothing against general étale-local splittings of Azumaya algebras or ramified covers.

## 4. All codimension-one evaluations miss odd-order Brauer classes

Let D be a closed integral curve on X with generic field k(D), and normalize D. Excellence implies the normalization is finite. If D is horizontal, its normalization is finite over Spec Z (proper and quasi-finite since an integral one-dimensional scheme dominant over Spec Z has zero-dimensional closed fibers), hence Spec O_F for a number field F. Its Brauer group injects into Br(F), with all finite local invariants zero. Albert–Brauer–Hasse–Noether then implies Br(O_F) is killed by 2, the possible contributions being at real places. See Kedlaya, class field theory notes, Theorem 7.6.12, https://kskedlaya.org/cft/sec_brauer.html, actual text retrieved; the vanishing over henselian integer rings with finite residue field is the standard unramified Brauer computation. Therefore every odd-order class on X restricts to zero on the normalization of D and hence at k(D).

If D is vertical, its normalization is a smooth proper integral curve over a finite field, allowing a finite constant-field extension. Its Brauer group is zero by the classical Brauer theorem for curves over finite fields (equivalently unramified global function-field Brauer classes have all local invariants zero). Thus every Brauer class restricts to zero at k(D). Closed points themselves have finite residue fields and trivial Brauer groups.

Consequently, for the odd torsion subgroup, the entire collection of restriction maps at proper closed integral subschemes is identically zero. This statement is standard and applies more generally to regular proper arithmetic surfaces; it is not special to the CM curve. A vanishing computation on every special fiber or at every horizontal point cannot establish Br(X)=0 by this method. In particular the codimension-one **residue** description of unramified Brauer classes does not say that the restriction to those subvarieties detects a class: unramified residues vanish by definition, and the above evaluations vanish for independent reasons.

## 5. Why this is not yet a global annihilator

For a dominant generically finite morphism Y->X of integral schemes in characteristic-zero function fields, of generic degree d, restriction/corestriction in the Brauer groups of the function fields gives cor res=[d]. If a Brauer class on regular X is killed after pullback, injectivity into Br(Q(X)) implies it is killed by d. Therefore a construction of splitting alterations with uniformly bounded degree would provide a global annihilator (the lcm of all permitted degrees). But this is precisely the bound that cannot be presumed; in particular allowing finite étale covers of any degree cannot supply one for this X by Section 3.

There is no proof here that Br(X) is finite. Trivial pi_1 does not in general imply trivial or finite H^2_et(G_m); the fundamental group governs finite locally constant torsors in degree one, not arbitrary Brauer classes. The Flach–Siebel special-value theorem starts with the missing finiteness assumption and cannot be invoked in reverse. No bounded-degree ramified splitting alteration, integral motivic annihilator, or new primary Sha bound was constructed. No tests or census were run. The separate bad-17 class-number certification was not rerun and remains pending its actual log.

Next research question: find a genuinely integral comparison or a uniform bound on the complexity of ramified splitting correspondences without assuming the orders of the Brauer classes. No claim that such a construction exists. The calculations in Sections 2–4 are scope/obstruction results using established algebraic geometry; no priority or new positive milestone toward Sha finiteness is claimed. Do not count this as a proof of BSD.



---

## Exact period-index and rationally connected splitting dimension — classical deductions

**Status:** specialized consequence of Cassels and Riemann–Roch, no novelty claim or Sha finiteness proof.

# BSD — exact period-index and dimension cost of geometrically rationally connected Brauer splittings

Continuation of de94f6ce8d08ef67c222d960c8aa39eccbbb303f, integrated on de94f6ce8d08ef67c222d960c8aa39eccbbb303f. The objective is a uniform annihilator for Sha(E34/Q), not a new local prime test. The previous arithmetic-surface stage considered finite étale and generically finite covers. This stage gives an exact period-index calculation for the normalized Brauer class of any Sha torsor, and a sharp dimension bound for rationally connected splitting varieties at prime order. It distinguishes bounded dimension alone (always attainable) from bounded dimension with nonzero controlled Euler characteristic. It does NOT construct the latter uniformly, bound Sha, or establish new primary vanishing. These are deductions from classical theorems, not a worldwide originality claim.

## 1. Normalized Brauer class and exact index

Let E/Q be any elliptic curve with origin O; in particular take E34:y^2=x^3-1156x. Let xi in Sha(E/Q) have exact order n>1 and let C_xi denote its smooth projective genus-one torsor. Put F=Q(E). The standard identification

    Br(E)_O := ker(O^*:Br(E)->Br(Q)) ~= H^1(Q,E)

is functorial under extensions of the ground field. Indeed Tsen's theorem gives Br(E_Qbar)=0, the degree map on Pic(E_Qbar) splits by O, H^1(Q,Z)=0, and the section splits the pullback of base cohomology. The Hochschild–Serre low-degree sequence thus gives the identification (the section also forces the differential into H^3(Q,G_m) to vanish). Identify E with its dual via the principal polarization; an inverse convention changes only the sign of xi. Let beta_xi be the unique normalized Brauer class corresponding to xi. It has order n. The injection Br(E)->Br(F) for a regular integral curve shows that alpha=beta_xi|_F also has period n.

Cassels' period-index theorem for locally soluble genus-one torsors gives a Q-rational divisor of degree n on C_xi. Recall why: the Picard torsor of degree n has a rational divisor class, since n xi=0; the obstruction to representing it by an actual line bundle lies in Br(Q), and vanishes at every place because C_xi has a local point everywhere. Brauer–Hasse–Noether makes this obstruction zero. On the smooth proper curve the actual degree-n line bundle admits an effective rational divisor by genus-one Riemann–Roch. Every closed point degree is divisible by n, since its residue field kills xi and restriction/corestriction multiplies by its degree. Hence this effective divisor consists of a single closed point of degree n. Its residue number field L splits xi and has [L:Q]=n. No cyclic or Galois condition on L is claimed.

By the functorial identification and the normalization at O, beta_xi becomes ZERO (not just constant) on E_L. Because E is geometrically integral, F_L=L(E) is a field extension of F of degree n. It splits alpha. In the other direction the order of alpha divides the degree of every finite splitting field by restriction/corestriction. The standard central-simple-algebra period-index facts imply

    per_F(alpha)=ind_F(alpha)=n.                        (1)

Here ind denotes the degree of the central division algebra representing alpha, equivalently the gcd of degrees of finite splitting fields. Equation (1) holds for every xi in Sha, not merely for the odd part or rank-two curves; no arithmetic-surface comparison at real places is needed to prove it on the generic curve. For those classes of Br(X) giving normalized Sha classes in the earlier arithmetic-surface comparison, this is directly the corresponding function-field index. This is the characteristic-zero number-field counterpart of the familiar period-index observation for elliptic surfaces over finite fields (Lieblich, Remark 2.1.1.4); we do not claim priority for this deduction.

## 2. Index bounds for arbitrary smooth projective splitting varieties

Let Y be any smooth projective geometrically integral F-variety, of dimension d, such that alpha becomes zero in Br(F(Y)). This condition is weaker than a bounded-degree generically finite splitting alteration: Y may have positive dimension over F and arbitrary projective degree. By regularity Br(Y) injects into Br(F(Y)), so the pullback of alpha to Br(Y) is zero. For every closed point y in Y the restriction to its residue field is zero, so

    n | [k(y):F],   hence n | ind(Y),

where ind(Y) is the gcd of degrees of closed points. Let

    T_d = product_(primes ell<=d+1) ell^floor(d/(ell-1)).

Set T_0=1. The Todd class of degree d, multiplied by T_d, is a polynomial with integral coefficients in the Chern classes of the tangent bundle. Hirzebruch–Riemann–Roch, valid over the characteristic-zero field F, gives

    T_d chi(Y,O_Y) = deg(T_d td_d(T_Y)).

The right side is the degree of an integral zero-cycle class in CH_0(Y), so ind(Y) divides it. Thus

    n | T_d chi(Y,O_Y).                                 (2)

The same proof with ch(V) td(T_Y) gives an integral bound for other coherent Euler characteristics after clearing the relevant universal denominators, but no such additional bound is needed here. Formula (2) is the standard index/Euler-characteristic argument of Riemann–Roch (compare Haution's published degree estimates); it is not a new index theorem.

If Y is geometrically rationally connected, characteristic-zero vanishing gives H^i(Ybar,O)=0 for i>0 and H^0(Ybar,O)=Fbar. By coherent base change chi(Y,O)=1. Consequently

    n | T_d, and (ell-1) v_ell(n) <= d for every prime ell. (3)

In particular, for a class xi of prime order p, the smallest possible dimension of a smooth projective geometrically rationally connected splitting F-variety is EXACTLY p-1. The lower bound is (3). For the upper bound use the Severi–Brauer variety of the central division algebra of degree p supplied by (1): it has dimension p-1, becomes projective space after algebraic closure, and splits alpha over its function field. This exact minimum is valid conditional only on the existence of the individual xi; it does not assert existence of any nonzero xi for E34. For composite n we only claim the lower bound max_(ell|n) (ell-1)v_ell(n) and the upper bound n-1 from the degree-n division algebra. No equality is asserted for composite n.

## 3. What a fixed-dimensional construction would actually have to achieve

A hypothetical uniform construction of rationally connected splitting Y_xi of dimension at most d_0 would imply T_(d_0) Sha(E/Q)=0, by (3), and hence finiteness since the fixed-order Sha subgroup is finite. More generally, suppose for every xi a smooth projective splitting variety exists of dimension <=d_0 with nonzero coherent Euler characteristic of absolute value <=H. Then (2) gives the common annihilator

    D=T_(d_0) lcm(1,...,H).

This uses no restriction on the degree of a chosen multisection and is independent of p. However there is NO such construction here, and a bound on dimension alone is not enough. Indeed the constant-base-changed genus-one torsor

    Y=C_xi x_Q F

is smooth projective geometrically integral of dimension one. It splits alpha: its function field identifies with Q(C_xi)(E), and xi becomes zero over Q(C_xi) because the torsor acquires its generic rational point. Again normalization at O forces beta_xi to be zero over that field. But chi(Y,O)=0. Thus a family of fixed-dimensional splitting varieties, even all genus-one torsors of a fixed elliptic curve after base change, already exists without any finiteness theorem. It evades (2) exactly because its Euler characteristic vanishes.

In particular, if a splitting curve over F has genus g!=1 then (2) yields n | 2(1-g), whereas the genus-one construction has no nonzero bound. Any proposed rationally connected splitting surface (d<=2) would annihilate the relevant classes by T_2=12; any uniform threefold construction gives T_3=24. These are hypothetical consequences, not results for E34. The standard Severi–Brauer construction attains the minimal dimension p-1 for prime p, so using those varieties directly provides no uniform dimension bound for unknown large-period classes.

## 4. Source audit and stopping rule

Actual web search in this turn:
- Tom Fisher, Visibility of Tate-Shafarevich Groups, indexed Theorem 2.7 and proof excerpt at https://www.dpmms.cam.ac.uk/~taf1000/papers/visibility.pdf#page=4 : Cassels/Lichtenbaum period=index for locally soluble elliptic torsors over number fields. The proof is recalled above and does not rely on an unreviewed rank-two conjecture.
- Max Lieblich, Twisted sheaves and the period-index problem, Compos. Math. 144 (2008), 1–31, DOI 10.1112/S0010437X07003144, indexed Remark 2.1.1.4 in the publisher PDF excerpt: the analogous period-index equality for elliptic surfaces over finite fields. Also Lieblich, Period and index in the Brauer group of an arithmetic surface, J. Reine Angew. Math. 659 (2011), 1–41, DOI 10.1515/crelle.2011.059, actual abstract retrieved. Its period-index bounds do NOT bound the periods themselves.
- Huybrechts–Mattei, Splitting unramified Brauer classes by abelian torsors and the period-index problem, Math. Ann. 392 (2025), 2913–2932, DOI 10.1007/s00208-025-03161-2, actual open-access publisher text/abstract and Theorem 1.2 retrieved. Their base is algebraically closed and their uniform bound is an exponent in ind | per^e, not a uniform integer bound on per. Their fixed-abelian-scheme torsors are not rationally connected. Neither feature allows direct application to Sha(E34/Q).
- Olivier Haution, indexed introduction at https://ems.press/content/serial-article-files/26214#page=2 explicitly states dim X >= (p-1)(v_p(ind X)-v_p(chi(X,O_X))) for smooth projective varieties; Markus Rost, Degree formula, indexed Lemma 7.1 at https://www.math.uni-bielefeld.de/~rost/data/degree.pdf#page=10 states the Todd denominator used above. These are standard results. The deduction (2)-(3) has been written out instead of invoking a theorem over a Henselian field with algebraically closed residue field that does not apply to F.
- Indexed Proposition 6.3.12 of Bielliptic surfaces over arbitrary ground fields, https://d-nb.info/1375603507/34#page=114, provides the normalized Br(E) identification, with the same spectral-sequence proof as above. Standard Tsen and Hochschild–Serre facts are used.
PDF-linked sources were indexed text excerpts, not PDF documents opened for analysis. No exhaustive novelty audit, no claim of worldwide originality. No numerical computations or tests performed; the result is purely theoretical. The bad-17 certification has not been restarted or verified.

Research decision: bounded-dimensional torsor splitting is already available and cannot be counted as progress toward a uniform annihilator. A nonzero bounded coherent Euler characteristic is the precise extra condition needed in this construction, and producing it for arbitrary classes would already control their orders. This route currently supplies no unconditional bound on the actual Sha of E34. The next attempt must construct new arithmetic data controlling periods, rather than merely reformulate the condition as the existence of a splitting variety. Overall Sha finiteness and BSD remain unproved.

