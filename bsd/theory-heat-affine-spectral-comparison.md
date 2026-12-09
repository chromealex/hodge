# BSD heat — dual-lattice spectral comparison with affine reductions

Continuation of 47b01572. Test the proposed comparison with the additive residue fields. This stage establishes a quantitative spectral counting theorem, and an exact obstruction to uniform positive spectral domination arising from the rational 2-torsion. The comparison does NOT produce an independent bound on the central Euler product or prove rank equality. We do not claim priority for this combination of standard tools.

## 1. Setup and checked literature

Let P_1,...,P_r, r>=1, be fixed independent points modulo torsion on E/Q. Use all good primes <=X, denoted S_X, of cardinality M_X. Define
    A_X=prod_(p in S_X) E(F_p), H_X=im(red_X:Z^r->A_X),
    K_X=ker(red_X) subset Z^r.
K_X is a full-rank integral lattice with index |H_X|. Use the same lazy product walk P_X as in the preceding note: each coordinate independently takes increments -1,0,1 with weights 1/4,1/2,1/4, and the same vector is reduced at every prime. Its eigenvalues lie in [0,1].

For the lattice-geometric input use Banaszczyk's Euclidean transference theorem
    mu(L^*) lambda_1(L) <= r/2
where mu is the covering radius and lambda_1 the shortest nonzero Euclidean length. Original paper: W. Banaszczyk, New bounds in some transference theorems in the geometry of numbers, Math. Ann. 296 (1993), 625–635, https://doi.org/10.1007/BF01445125. The publisher page and theorem statement in https://www.lattices.io/guides/transference-theorems were retrieved this turn. See also Aggarwal–Stephens-Davidowitz, https://arxiv.org/abs/1907.09020 (abstract retrieved), for a later improvement of the constant. We use only the classical r/2 bound. No PDF was opened or analyzed. Other ingredients: the height bound and prime-number theorem used at 66c771e9 and 47b01572, elementary finite abelian duality, and volume of Euclidean balls. We do not use GRH or BSD.

## 2. Kernel separation and uniform spectral phases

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

## 3. Affine reference with exactly the same number of prime factors

Define B_X=prod_(p in S_X) (F_p,+). Assign the ordered primes cyclically to r disjoint blocks S_{X,i}. Map the i-th integer coordinate to its residue in every prime of its block, and zero in other blocks. By the Chinese remainder theorem the resulting map Z^r -> B_X is surjective, with kernel
    K_X^aff=diag(M_1,...,M_r) Z^r, M_i=prod_(p in S_{X,i}) p.
The corresponding lazy coordinate walk Q_X has the same phase symbol p(theta), on (K_X^aff)^*/Z^r. Each block contains at least floor(M_X/r) primes, so M_i>=2^floor(M_X/r). Since M_X~X/log X, the dual covering radius of this reference is at most sqrt(r)/(2 min_i M_i)=o(X^(-1/2)). The state count is exactly prod_(p in S_X) p. No arbitrary choice of dimension or probability normalization is made to force equality.

Couple the two phase distributions by rounding the same Haar-uniform U to each lattice. Their normalized phase distributions differ in Wasserstein distance by O(X^(-1/2)). The same is true of the eigenvalue distributions because p(theta) is a fixed Lipschitz function. This comparison is valid even when the sizes of the two state spaces differ drastically, since it is a comparison of probability measures, not a dimension-preserving map.

## 4. Quantitative spectral count near the stationary eigenvalue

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

## 5. Exact stationary multiplicity obstruction for the CM family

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

## 6. Exact finite check and handoff

The new script heat-affine-spectral-check.mjs independently enumerates the local finite groups at six primes for each curve, checks the doubling quotient has size four, finds the order a of the first simultaneous generator, the minimal c with cQ in <P>, and b mod a with bP+cQ=0. The columns (a,0),(b,c) then form the kernel basis: any relation has second coordinate divisible by c and, after subtracting that column, first coordinate divisible by a. It enumerates the image and all dual phases with common denominator ac, checks their cardinalities, and checks the stationary multiplicity bound. For rank two, the shortest squared length is computed by enumerating the second coordinate j*c with |j*c|<=a (a,0 is already a vector), and choosing the closest first coordinate to zero modulo a. All arithmetic here is exact in the integer range used; no floating-point eigenvalue asymptotic is tested.

Executed PASS:
    E34, primes 3,5,7,11,13,19:
       |A|=1228800, |H|=1200, K columns (60,0),(20,20),
       lambda_1(K)^2=800, dual phases=1200,
       stationary multiplicity=1024, lower bound=1024,
       affine dimension=285285, affine kernel diagonal=(273,1045).
    E210, primes 11,13,17,19,23,29:
       |A|=92160000, |H|=3600, K columns (60,0),(0,60),
       lambda_1(K)^2=3600, dual phases=3600,
       stationary multiplicity=25600, lower bound=1024,
       affine dimension=30808063, affine kernel diagonal=(4301,7163).
The affine stationary multiplicity is one in both cases. This verifies 4800 distinct dual phase points in total and two exact kernel computations; it is not a large-X experiment establishing the asymptotic or a new proof of rank two. The independent points are earlier inputs. No full repository suite, external CAS, formal proof checker or full priority audit.

Research decision: the naive affine positive-operator comparison is now tested and shown insufficient in the stated forms. A potentially different next experiment is to incorporate the signed Frobenius action (the trace on H^1 rather than only the finite group cardinality) into a spectral or cohomological construction with the marked rational points. It must yield an independently proved inequality sensitive to arithmetic rank; merely rewriting the Euler product or taking differences of known spectra does not suffice. No new bound on Pi_E, no RH, no complex rank-two converse, no proof of BSD.
