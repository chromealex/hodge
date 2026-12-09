# BSD-STRING-08 — a certified auxiliary twist and nonzero higher Heegner height

Base 46efe01fabb0915d18ce0233707879126a047f6d. The previous stage identifies three copies of the elliptic height motive in the mixed-Hodge complement of the attractor W. This stage supplies a new rigorous numerical certificate and a published-theorem consequence for the remaining weight-three modular constituent. It does NOT supply an independent common rational zeta element, prove the rank-two elliptic leading term, or bound Sha. In particular do not conflate an actual higher Heegner cycle on a Kuga-Sato variety with a cycle already transported to E^3.

## 1. Auxiliary field and functional equations

E=E34, K=Q(i), W=Ind_K^Q psi^3 as in STRING-05 and 06. Its weight-four primitive newform f has trivial nebentypus and level N0=18496=2^6*17^2 (inherited conductor calculation). STRING-06 certifies w(f)=-1 and 9.89<L'(f,2)<10.21; that earlier certificate is used as input, not rerun here. Take F=Q(sqrt(-15)), discriminant D=-15, fundamental because -15 is squarefree and 1 mod4. Its character chi=chi_-3 chi_5 has chi(2)=chi(17)=1 (verified by the script), so the Heegner splitting condition holds at every prime of N0. D is coprime to N0. The twist f tensor chi has level N0*D^2=4161600: at 3 and 5 the original representation is unramified and the quadratic twist is tame of conductor one, giving local exponent two; at 2 and 17 the twist is unramified and preserves the conductor. Infinity weight is unchanged; nebentypus remains trivial. The twisting/conductor rule here follows from the elementary local Artin conductor calculation and the classical correspondence with the newform twist. The original bad Euler factors are 1 and the new ones at 3,5 are 1 since a ramified scalar twist of an unramified two-dimensional representation has no inertia invariants. All other good factors have trace chi(l)*(a_l^3-3*l*a_l), determinant l^3. There are no omitted Euler factors in the stated degree-two L-function.

Put c=2*pi/sqrt(4161600)=pi/1020 and theta(t)=sum b_n exp(-c*n*t) for the twisted coefficients. The classical Hecke functional equation is theta(t)=epsilon*t^(-4)*theta(1/t), epsilon in {+1,-1}. We certify epsilon=+1 directly from theta(1) != 0, rather than infer a sign numerically from a central value.

## 2. Exact interval evaluation

The executable uses the STRING-06 outward interval method with common integer denominator 10^60, Machin's identity with 90 alternating terms for each arctangent, and 80 alternating exponential terms with next-term bound. It checks q=exp(-c)<399/400 and 0<c<1. The quadratic character table is checked against the product of the mod3 and mod5 characters. For all good primes through 16000, the coefficients come from actual exact elliptic point counts at split primes, with inert trace zero from CM theory. Quadratic-residue tables accelerate the Legendre sum; the largest integer x^3 in these loops is <16000^3<2^53, so the JS modular arithmetic uses exactly representable integers. The subsequent recurrence and all interval arithmetic use BigInt. There are 1858 good rational primes in the sieve. The count excludes 2,3,5,17. As before |b_n|<=tau(n)n^(3/2)<=2n^2 holds for every n by the two complex roots of each good Euler polynomial and multiplicativity (bad prime powers contribute zero).

At cutoff M=16000 let t=M+1 and r=399/400. For the theta tail use
    2 sum_(n>=t) n^2 r^n
    =2 r^t (400 t^2+319200 t+127520400).
This follows from sum r^j=400, sum j*r^j=159600, sum j^2*r^j=127520400. The exact rounded enclosure of theta(1) is
    [-2739219219321433875338792636380231407110588634566969298252365362, -2739219217585840610221843083988659522573587045339300862555246173] / 10^60,
which is strictly negative. Thus the functional equation sign cannot be -1. This negative theta value does not imply a negative central L-value.

For epsilon=+1 split the Mellin integral at t=1:
    c^(-2) L(2)=2 integral_1^infinity theta(t)t dt.
Termwise integration (justified by the coefficient bound and exponential decay) gives
    L(2)=2 sum_(n>=1) (b_n/n^2) exp(-cn)*(1+cn).
Since c<1 the tail is at most 4 sum_(n>=M+1) (1+n) r^n
    =4 r^t (400(1+t)+159600).
Add and subtract the outward-rounded tail. Exact endpoints:
    [1020355420960931059909848491260439472983372125671528449686908, 1020355421172476150948799869077396472609496444115246285841127] / 10^60.
Hence 1.0203554209 < L(f tensor chi,2) < 1.0203554212. The script certifies the strict inequalities using integer cross multiplication. No floating-point special functions or inference of exact nonvanishing from rounded digits. This is a new certificate for the auxiliary twist, not a proof of rationality of the leading term.

## 3. Higher Heegner height consequence, with correct geometric scope

The published input is S. Zhang, Heights of Heegner cycles and derivatives of L-series, Invent. Math. 130 (1997), 99–152, DOI 10.1007/s002220050179. We actually retrieved the indexed sections 4.1 and 5.1 and Corollaries 0.3.2–0.3.3; the HTML transcription https://paperzz.com/doc/7403880/heights-of-heegner-cycles-and-derivatives-of-l-series was opened, especially the definition of the height-null quotient and the corollaries. The indexed author PDF https://web.math.princeton.edu/~shouwu/publications/Heegner97.pdf#page=51 and https://archive.ymsc.tsinghua.edu.cn/pacm_download/355/9117-Heegner97.pdf#page=49 corroborate the setting of arbitrary positive level and splitting of all level primes. The direct full PDF request failed, so no PDF page inspection or full independent proof audit is claimed. The HTML has imperfect formula OCR; we use only the nonvanishing statement and that the proportionality factor is nonzero, not an unchecked exact numerical constant.

For f of weight 2k=4 and the trivial class character of F, Zhang's Corollary 0.3.2 relates the central derivative of the Rankin/base-change L-function to the height of the f-component of the Heegner cycle, with nonzero explicit factor involving Petersson norm, discriminant, unit count and class number. Corollary 0.3.3 gives nonzero image in the height-null quotient if the derivative is nonzero. We use this theorem on the modular Kuga-Sato variety, with its Hecke eigenspace and the theorem's height normalization. It does not require the conjectured positive definiteness of all higher-cycle heights (that is a separate conditional corollary). The Heegner condition, odd discriminant, weight and newform conditions are as above.

Artin factorization for the quadratic base change gives
    L(f/F,s)=L(f,s)L(f tensor chi,s).
Thus L'(f/F,2)=L'(f,2)L(f tensor chi,2) is positive and nonzero, and ord_(s=2) L(f/F,s)=1. With the earlier interval, the product lies strictly between 10.09 and 10.42 (loose rational bounds). This proves existence of a Hecke-projected higher Heegner cycle class of nonzero height in Zhang's space modulo its height-null subspace. It does not compute the cycle's equations, normalize an integral generator, or show injectivity of its l-adic Abel-Jacobi map. Do not apply a Kolyvagin bound for the higher motive using just the nonzero real height without checking its independent Abel-Jacobi hypothesis.

The six explicit cycles in STRING-07 belong to E^3, whereas the new higher cycle belongs to a Kuga-Sato variety over F. An equality of compatible Galois realizations between the f-isotypic motive and the CM plane W is not by itself a Chow correspondence. An explicit correspondence (or a suitable proved motivic comparison theorem) respecting fields, twists and height normalization is needed to transport it. The existence of a common seven-dimensional height lattice on E^3 has NOT been proved here.

## 4. Why this is not yet a zeta element for BSD

Even if the higher Heegner cycle were transported to W with the correct normalization, its height accounts for the separate simple-zero factor. The other six-dimensional motive has exactly three copies of h^1(E) tensor L, and the previous determinant identity transports the original regulator rather than evaluating it independently. Multiplicativity of conjectural motivic zeta elements cannot be used to manufacture a proved elliptic zeta element from the product of unknown factors. We now have a rigorous nonzero arithmetic height input on the modular side for W. The real leading-term equality for the rank-two elliptic constituent, its rational period normalization, and the integral determinant lattice comparison remain missing. No finiteness of Sha(E/Q), no additional primary vanishing, no general BSD proof.

## 5. Reproduction and handoff

Replay node bsd/string-heegner-auxiliary-twist-check.mjs. Exact interval certificate executed in connector JavaScript runtime. No full repository suite, no independent expert review, no explicit higher-cycle intersection or Abel-Jacobi computation. The classical higher Gross–Zagier formula is prior art, not claimed novel; this specific auxiliary twist certificate and use in the project's construction have not undergone comprehensive novelty review.

Next: investigate actual algebraic correspondences between the weight-four modular motive and the CM plane on E^3, or an independently proved special-value comparison for the elliptic determinant. Neither the new nonvanishing nor the conjectural product of zeta elements is a proof of the latter.
