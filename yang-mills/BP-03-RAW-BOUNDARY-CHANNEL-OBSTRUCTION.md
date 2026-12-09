# BP-03 — adjacent raw boundary channels approach unit correlation; physical shell reduction

Baseline 0a966a6f47e5a7677047ad746c9c6fd479f55b35, 2026-12-09. Follow BP-03-GOOD-OVERLAP-ANGLE-COMPARISON.md. Test the proposed maximal-correlation product through a good internal overlap. We prove an actual volume-uniform weak-coupling obstruction for both RAW adjacent channel factors, including after the good-overlap conditioning. Then isolate the central shell-to-shell physical channel exactly. This is a negative result and a route correction, not an interacting physical gap estimate.

## 1. Uniform weak-coupling plaquette estimate without perturbation theory

On the ordinary periodic N^4 SU(2) lattice, write L=4N^4, P=6N^4, S=sum_p(1-Re U_p), and Z(beta)=integral exp(-beta S) dHaar. All quaternion norms are Euclidean. For beta>=1 put t=beta^(-1/2). A normalized Haar unit quaternion lies within chord distance t of I with probability at least t^3/16: in angular coordinates, integrate (2/pi) sin^2(theta) from 0 to t and use sin(theta)>=2 theta/pi there. The lower coefficient 8/(3 pi^3) exceeds 1/16.

If all links lie in these balls, each plaquette satisfies |U_p-I|<=4t by telescoping the four unit-quaternion factors, including inverses. Thus S<=8 P/beta using 1-Re q=|q-I|^2/2. Product Haar yields
    -log Z(beta) <= 8P+L(log 16+(3/2)log beta).
The function F(beta)=-log Z(beta) is concave, with F(0)=0, F'=E_beta S and F''=-Var_beta S. Consequently beta E_beta S<=F(beta). Translation and hypercubic symmetry give for every individual elementary plaquette
    E_mu(1-Re U_p) <= d(beta):=(8+(2/3)log 16+log beta)/beta.     (1)
The estimate is deliberately crude but uniform in N and tends to zero as beta diverges. No low-temperature expansion, independence of interacting links or continuum trajectory is needed.

For ANY gauge-invariant event G of probability at least 1-p, p<1, put nu=mu(.|G). Nonnegativity of the defect yields, for each fixed face,
    E_nu(1-Re U_p) <= d(beta)/(1-p).                           (2)
This uses the original unconditional symmetry only in (1); G need not preserve translations. In particular it applies to the actual internal good-overlap events of the preceding note. Even if a sharper plaquette estimate is available, (1) suffices for the obstruction.

## 2. Two open paths witness near-unit raw correlation

Take the periodic slab geometry of BP-03-OVERLAPPING-BLOCK-ANGLE-FILTER.md, N even >=8, 1<=s<=floor(N/4), with no parent exterior. The exclusive sets X and Y consist of all links with bases respectively at j=x_1 in [s,N/2) and [N/2+s,N). The overlap W consists of the two remaining strips [0,s), [N/2,N/2+s). No plaquette contains both an X and a Y link; every face's bases are in at most two successive slices.

At j=N/2-1 pick any positive 12-face, with its four edge variables
    a=U_1(x), b=U_2(x+e_1), c=U_1(x+e_2), d=U_2(x).
Here a,c,d belong to X, and b belongs to W. Define two open parallel transports from x+e_1 to x+e_1+e_2:
    H_X=a^(-1) d c,    H_W=b.
They transform by the same left and right endpoint gauge rotations. Each has exactly Haar marginal under mu and under any invariant nu: rotate the starting vertex independently, leaving the distinct ending vertex fixed; marginal invariance under all left translations characterizes Haar. In particular their four real quaternion components are centered with variance 1/4.

The identity
    H_X dot H_W = Re(H_X^(-1) H_W)=Re(a b c^(-1) d^(-1))
follows by cyclicity of the real quaternion trace. For some coordinate i, the correlation of the unit-variance functions 2(H_X)_i and 2(H_W)_i is at least E_nu Re U_p, since the four correlations sum to four times that expectation. These functions are admissible for RAW maximal correlation r_nu(X,W). Combining with (2) gives
    r_nu(X,W) >= max(0,1-d(beta)/(1-p)).                       (3)
At the periodic seam j=N-1 exactly the same geometry has a,c,d in Y and b in W, yielding the identical bound for r_nu(W,Y). Hence
    1 >= r_nu(X,W) r_nu(W,Y)
      >= [max(0,1-d(beta)/(1-p))]^2.                           (4)
For p bounded away from 1, the product tends to ONE as beta tends to infinity, uniformly in N and in the overlap width s. This holds for good internal overlap events from the preceding note whenever their geometric hypotheses apply. It also holds with G the full space.

The two-factor raw data-processing upper bound on r_nu(X,Y) therefore cannot give a uniform strict contraction at weak coupling. It may still yield a small beta-dependent decrement and (4) does NOT preclude a long product with many interfaces. It is not a lower bound on r_nu(X,Y) itself. The witnesses are gauge-variant open paths; their physical projections vanish, so (3) does not imply any physical maximal correlation lower bound. This distinction is essential. There is no contradiction with a positive physical mass gap. The near-flat mechanism is also present in Abelian theories.

## 3. Exact reduction to the two physical boundary shells

For arbitrary deterministic exclusive sets X,Y and overlap W, let Z denote remaining links, and require no plaquette meets both X and Y. Define S_X as the W links belonging to any plaquette meeting X, and similarly S_Y. We use symbols for both link sets and their observed variables. The Wilson density factors as
    f_X(X,S_X,Z) f_Y(Y,S_Y,Z) f_W(W,Z)
relative to product Haar in the corresponding variables. Allocate all plaquettes involving X to the first factor, those involving Y to the second, and the rest to the third. Multiplication by any internal event 1_G(W) changes only the third factor. For almost every (W,Z) under nu=mu(.|G), the conditional law of X and Y is a product; the conditional X law depends on W only through S_X, and the Y law only through S_Y. Consequently for integrable u(X,Z),v(Y,Z),
    E_nu[u v | W,Z]=u_bar(S_X,Z) v_bar(S_Y,Z),
    u_bar=E_nu[u|S_X,Z], v_bar=E_nu[v|S_Y,Z].                 (5)
This holds for the original measure as well, and for arbitrary positive-probability internal G, without a rarity requirement. For slab width s>=2 the facing shells are disjoint: each crossing plaquette has bases only in two adjacent slices, so S_X and S_Y lie in opposite boundary slices within each strip. They may share vertices, which is not an independence statement.

Define the relative physical correlation r_phys(D,E;Z) using globally gauge-invariant functions of (D,Z) and (E,Z) with zero conditional expectation given Z and unit global L2 norms, taking the supremum of absolute pairings. When a centered space is zero set the correlation to zero. Because all link-set observations are equivariant and the measure is invariant, conditional expectations preserve physical invariance (this statement uses global relative spaces, not a possibly symmetry-breaking fixed exterior). For invariant relative-centered u,v the shell images in (5) remain invariant and relative-centered. Taking expectations gives the genuine physical-channel inequality
    r_phys(X,Y;Z)
        <= r_phys(X,S_X;Z) r_phys(S_X,S_Y;Z)
                              r_phys(S_Y,Y;Z)
        <= r_phys(S_X,S_Y;Z).                                (6)
For the first inequality, ||u_bar||<=r_phys(X,S_X;Z)||u|| by duality within the centered invariant shell subspace, and similarly for v; apply the shell correlation bound to (5). The raw version follows identically. The same proof gives the exact equality of each adjacent correlation r_phys(X,W;Z)=r_phys(X,S_X;Z), and the analogous Y equality: the conditional image of u on W,Z already lies on S_X,Z, and the shell subspace is contained in the W subspace. This equality holds also for the raw correlation. No raw/physical norm identification is made.

This isolates the central channel spanning the full overlap thickness. One need not contract the almost deterministic raw adjacent open-path channels. For invariant functions the shell observables may equivalently be regarded as functions on the compact gauge-orbit quotient of the observed links including Z (compact gauge group acting continuously, invariant conditional expectations). In particular open-path components do not by themselves define physical shell functions. No claim is made that the quotient variables are independent, that a fixed local loop list spans them uniformly, or that G retains the Markov property for arbitrary finer subdivisions of W.

## 4. Decision and next acceptance test

The previous two-factor raw approach is quantitatively obstructed. The exact physical shell reduction (6) tells us where to look for an interacting mechanism: propagation of gauge-invariant boundary information across a finite-thickness region, not the strength of the almost deterministic adjacent raw constraints. A local marker count cannot bound this central norm, as shown by the independent-marker model in the previous note. Nor does (6) by itself improve the original physical correlation. A useful next test is a genuine bound on the central physical channel for the original Wilson overlap with the appropriate scale dependence; if a character or transfer representation is used, it must control the full physical operator norm, not just individual open-line insertions or selected characters. A fixed-scale bound must be accompanied by summable multiscale control. No BP-03 collective completion, BP-04 through BP-07, historical continuum gate or mass gap is claimed.

## 5. Prior art and checks

Gauge averaging for open paths is standard (Elitzur's theorem; see Mean Field Approaches to Lattice Gauge Theories: A Review, Entropy 27 (2025), 250, https://doi.org/10.3390/e27030250, section 4.3, indexed excerpt inspected). The HGR maximal correlation and its conditional expectation formulation are classical; see Anantharam, Gohari, Kamath, Nair, On Maximal Correlation, Hypercontractivity, and the Data Processing Inequality studied by Erkip and Cover, https://arxiv.org/abs/1304.6133, abstract inspected. Local Gibbs factorization and the elementary pressure concavity estimate are standard tools. The candidate negative increment is their explicit volume-uniform application to the exact raw two-factor overlap route, including the good-overlap conditioning, and the separation of the physical central shell problem. No claim of novelty of data processing, gauge averaging, or the Gibbs Markov property. Independent correctness and priority review open.

Diagnostics: 5636 cyclic slice geometry checks for N=8,12,16,24,32,64,128 and all allowed s; 1024 deterministic unit-quaternion four-edge identity checks, maximum absolute error 4.44e-16; checked Haar ball coefficient 8/(3 pi^3)>1/16. These are geometry and algebra checks, not samples from the Wilson ensemble or numerical verification of its physical spectrum. No executable files changed or full repository suite run. Archive the precise negative result in ORIGINAL-PROOFS.md without incrementing the proof-progress counter.
