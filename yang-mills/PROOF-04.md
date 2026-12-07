# Stage 04 — character expansion and the exact kinetic physical gap

Conventions: pure SU(2), same spatial 3-torus and temporal-gauge operator as Stage 01. This is a fixed-spacing result; the exact gap below is for the kinetic operator, not the full Wilson operator. Classical Peter–Weyl and Schur orthogonality are dependencies. No novelty or machine-checked proof is claimed.

## 1. One-link character expansion

Write x=beta/2>0, and let n=2j be the nonnegative integer labeling the irreducible SU(2) representation of dimension d_n=n+1. For a conjugacy class with angle theta in [0,pi], chi_n(theta)=sin((n+1)theta)/sin(theta), with continuous endpoint values. Class Haar measure is (2/pi) sin^2(theta) dtheta. Using the cosine integral for the modified Bessel function (NIST DLMF 10.32.3) and its recurrence (10.29.1), character orthogonality gives

    integral e^(beta cos theta) chi_n(theta) dHaar
      = I_n(beta)-I_(n+2)(beta)
      = (2(n+1)/beta) I_(n+1)(beta).

Thus Z=2 I_1(beta)/beta and the normalized central density has expansion
    k(U)=exp(beta s(U))/Z = sum_{n>=0} d_n r_n chi_n(U),
    r_n=I_(n+1)(beta)/I_1(beta).
The series converges uniformly absolutely: from the positive Bessel power series (DLMF 10.25.2),
    r_n <= x^n/(n+1)!.
Indeed each numerator series term divided by its same-index denominator term is x^n (k+1)!/(k+n+1)! <= x^n/(n+1)!. Since |chi_n|<=d_n, the tail after N is bounded by sum_{n>N} (n+1)x^n/n!. Its first term is at n=N+1 and successive ratios x(n+2)/(n+1)^2 decrease, giving a geometric bound whenever the first ratio is <1. Absolute convergence and orthogonality identify the resulting continuous function with k.

By Schur orthogonality convolution with k has eigenvalue r_n on each matrix coefficient of representation n. All r_n>0. For integer nu>=1, the integral representation DLMF 10.32.2 and integration by parts show I_(nu+1)(beta)/I_nu(beta) equals the expectation of t for the strictly positive density proportional to exp(beta t)(1-t^2)^(nu-1/2) on (-1,1). In detail the ratio of prefactors is beta/(2nu+1), and integration of the derivative of exp(beta t)(1-t^2)^(nu+1/2) converts the integral to the mean of t. This mean is positive by symmetry and strictly less than 1. Hence 1=r_0>r_1>r_2>...>0.

## 2. Physical kinetic spectrum and exact girth factor

Let L be the product of normalized one-link convolutions, acting on L^2(SU(2)^E). It commutes with the vertex gauge action and the projection Pi onto invariant states. Peter–Weyl decomposes L into orthogonal representation-label sectors indexed by n_e; the eigenvalue in each sector is product_e r_(n_e). The gauge action preserves each sector, hence the physical projection does as well.

Consider the support subgraph of edges with n_e>0, retaining parallel edges and ignoring orientations for graph degrees. There are no self-loops since each spatial extent >=2. If a vertex has exactly one supported edge, the gauge action at that vertex acts in a single nontrivial irreducible representation or its dual. Its Haar projection vanishes because the trivial representation is absent. Thus any nonzero physical sector other than the all-trivial sector has support of minimum incident degree >=2. Every finite nonempty multigraph of minimum degree >=2 contains a cycle (a pair of parallel edges counts as a cycle of length 2). Let g be the graph girth. Every nontrivial physical sector contains at least g supported edges. Since each r_n<=r_1 for n>=1, its eigenvalue is <=r_1^g.

Equality is attained: the fundamental character of the oriented holonomy around any shortest simple cycle is a nonzero gauge-invariant function. Each of its g distinct edges appears once as a fundamental matrix coefficient or its dual, and all other edges are trivial. It is an eigenfunction of L with eigenvalue r_1^g and is orthogonal to constants by integration over any cycle edge. Thus, on physical states, the largest eigenvalue of L is 1 (constants), and the largest excited eigenvalue is exactly r_1^g. The kinetic dimensionless mass gap is

    a Delta_kin = -g log r_1 = g log(I_1(beta)/I_2(beta)).

For a cubic periodic spatial lattice with each extent >=2, g=min(4,Nx,Ny,Nz). Extent 2 gives two parallel positively oriented links between neighbors; extent 3 gives a winding triangle. For extents >=4 there is no triangle: three unit steps cannot give zero net displacement modulo those extents (a zero sum of three unit axis steps is impossible). A spatial plaquette gives a cycle of length 4. The result is exact at any positive beta, but it does not apply unchanged after adding spatial plaquette interactions.

## 3. Transfer to the full operator: only a volume-dependent comparison

Let P count spatial plaquettes, w(U)=exp[(beta/2) sum_p s(U_p)]. Up to the positive scalar Z^M the full transfer is T=w L w, restricted to physical states. Multiplication by w preserves gauge invariance and is bounded invertible. Let A=w L^(1/2) on that subspace. T=A A* and L^(1/2) w^2 L^(1/2)=A* A share nonzero eigenvalues with multiplicity (map eigenvectors by A* or A). Since exp(-beta P)<=w^2<=exp(beta P), the min-max principle gives
    exp(-beta P) lambda_k(L) <= lambda_k(T) <= exp(beta P) lambda_k(L).
In particular
    lambda_1(T)/lambda_0(T) <= exp(2 beta P) r_1^g.
This proves a lower bound g log(1/r_1)-2 beta P only when positive. It degenerates with spatial volume and gives no weak-coupling infinite-volume mass gap. Stage 03 remains the stronger uniform full-transfer estimate at small beta. The kinetic eigenfunction need not be an eigenfunction of T, and the interacting ground state is not assumed constant.

## 4. Exact rational certificates

For rational beta, set x=beta/2. Define
    S_n=sum_{k>=0} x^(2k+n)/(k!(k+n+1)!),
so I_(n+1)=x S_n and r_n=S_n/S_0. All terms are nonnegative. For partial sum through k=K, the first omitted term is t_(K+1) and the later term ratio is bounded by rho=x^2/[(K+2)(K+n+3)]. If rho<1, the series lies between partial sum and partial sum+t_(K+1)/(1-rho). Divide appropriate lower/upper endpoints for r_n; use the known upper bound 1 when advantageous. For n=0 return exactly 1. Character coefficient is d_n r_n. All operations in characters.mjs are BigInt rational arithmetic. The independent character-series sup norm tail uses the factorial estimate in section 1. The kinetic certificate raises the ratio endpoints to the integer power g; 1-upper is a rational lower bound on a Delta_kin. A checker replays the arithmetic.

For the volume-dependent full estimate, let y=2 beta P and choose integer m=floor(2y)+1. Then 0<=y/m<1 and exp(y)<=(1-y/m)^(-m), by -log(1-z)>=z. This rational upper bound multiplied by the kinetic ratio upper bound certifies the full gap only if the product is <1. Arithmetic budget m<=1024 is an implementation choice, not a mathematical limit. Failed certification does not mean a gap is absent.

These are certificates of numerical inequalities under the paper derivation, not proofs of Peter–Weyl, min-max, or the continuum problem. No representation truncation of the interacting transfer operator is claimed.

## 5. Next stage

Use the character expansion with exact vertex Haar projection and plaquette insertion matrices to investigate genuinely local interacting estimates. Central parity (odd n edges must have even incidence at each vertex) is necessary but not sufficient for invariant intertwiners; use full fusion constraints, not just parity. A controlled truncation must account for the omitted representation terms, operator error, and volume scaling. The main obstacle remains uniform control of the full interacting gap along beta(a)->infinity.

References:
- NIST DLMF 10.25.2, 10.29.1, 10.32.2–3: https://dlmf.nist.gov/10.25 ; https://dlmf.nist.gov/10.29 ; https://dlmf.nist.gov/10.32
- Stage 01, PROOF.md, for transfer normalization and physical projection.
- Clay problem: https://www.claymath.org/millennium/yang-mills-the-maths-gap/
