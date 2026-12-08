# BSD — exact ordinary cyclotomic coefficient certificates at D=210 and D=34

Continuation of theory-rank-two-cyclotomic-moments.md at a7bacdc0. We compute actual ordinary p-adic second coefficients, without Sage or PARI, in an integral normalization of the twisted modular symbol. The nonzero residue proves a p-adic nonvanishing statement; it does not prove complex rank equality.

## Exact small-level symbol construction

Use the weight-two form f of E_1:y^2=x^3-x, conductor 32, a_3=0 by direct point count. Its identification with level 32 is also recorded in LMFDB 32.a3 (https://www.lmfdb.org/EllipticCurve/Q/32/a/3). The Manin presentation of the weight-two modular-symbol module uses P^1(Z/32Z), 48 cosets, represented by primitive bottom rows (c,d) modulo unit scaling. A symbol is oriented from gamma(0) to gamma(infinity). It satisfies the order-two and order-three Manin relations for right multiplication by S and R, and the plus relation under x -> -x. For T_3 use the standard four matrices acting on path endpoints (three upper triangular matrices with diagonal 1,3 and one with diagonal 3,1). A path from infinity to a rational endpoint is decomposed by continued fractions into unimodular edges, each indexed by its bottom row. Impose eigenvalue zero for T_3 on each generator.

The resulting integer matrix has 48 columns and rational nullity one, computed by exact SymPy nullspace. The genuine nonzero plus symbol of f belongs to that nullspace by the Manin and Hecke relations, hence the computed vector is proportional to it. Normalize the integral vector by its value on the path from infinity to 0, which is 1. This avoids any large-level modular-symbol system or floating-point recognition. The standard Manin symbol presentation and Hecke actions are described in https://doc.sagemath.org/html/en/thematic_tutorials/explicit_methods_in_number_theory/modular_symbols.html . The calculation identifies the vector up to a common nonzero scale by the nullity-one property, not merely by matching finitely many approximate L-values.

## Quadratic twists and integral measure

For positive squarefree D, let Delta be the fundamental discriminant (D for D=1 mod 4, otherwise 4D), and let chi be the Kronecker character modulo Delta. Define the integer-valued symbol
    B_D(r)=sum_(u mod Delta) chi(u) B_1(r+u/Delta).
The Fourier expansion and quadratic Gauss sum show this is a common nonzero scalar times the plus modular symbol of E_D, since f twisted by chi is the form of E_D. In detail the translated exponential terms sum to tau(chi) chi(n); chi is primitive and even, so the real plus projection is compatible, including at the bad prime 2. Thus no coprimality assumption between Delta and 32 is needed for this identity: it is the full Fourier twist, and E_D is the actual quadratic twist of E_1. Rationality of both normalized modular symbols identifies their nonzero scalar ratio in Q, since evaluation on some rational path is nonzero. We use this integral normalization, not an asserted Neron-period normalization or unit comparison. Changing by a nonzero scalar in Q_p preserves the order of vanishing, but need not preserve the valuation of the coefficient.

For p good ordinary and alpha the unit root of x^2-a_p*x+p, use the standard ordinary measure formula at a unit residue a modulo p^k:
    mu(a+p^k Z_p)=alpha^(-k) B_D(a/p^k)-alpha^(-k-1) B_D(a/p^(k-1)).
Reference: https://doc.sagemath.org/html/en/reference/arithmetic_curves/sage/schemes/elliptic_curves/padic_lseries.html (measure formula). This is an integral measure because B_D is integer-valued and alpha is a unit. Compatibility follows from the Hecke relation and alpha+p/alpha=a_p. Its trivial Teichmueller component is obtained by pushing forward along a -> <a> and summing over the Teichmueller fibers. The quotient of Gamma has order M=p^n, so take k=n+1, compute j from a^(p-1)=(1+p)^((p-1)j) modulo p^(n+1), and add mu to bin j. All computations modulo M are exact: alpha is the unique root modulo M lifting a_p modulo p; its inverse is computed in Z/M. The earlier finite-moment proof then gives c_2 mod M by summing binom(j,2) times the bins.

## Executed results

D=210,p=13: a_p=-6, alpha mod 13 =7, alpha mod 169=137.
    Level 1 bins mod 13: [0,9,0,6,3,1,4,1,1,4,1,3,6].
    Moments (c0,c1,c2) mod 13 = (0,0,8).
    Moments mod 169 = (0,0,60).
D=34,p=5: a_p=-2, alpha mod 5=3, alpha mod 25=13.
    Level 1 bins mod 5: [3,3,1,2,1].
    Moments mod 5 = (0,0,3).
    Moments mod 25 = (0,0,8).
For both curves the two levels were actually computed with exact rational/integer arithmetic using Python/SymPy in the working environment. No PARI/Sage installation was available. The committed replay additionally checks equality of folded level-two bins with level-one bins, directly implied by measure compatibility and supported by the displayed executed vectors. The exact central twisted symbol B_D(0) is zero in both computations; hence c0=0 by the ordinary interpolation formula. Both D are 2 mod 8, with root number +1. The ordinary p-adic functional equation F(T)=epsilon*(1+T)^k*F((1+T)^(-1)-1), with epsilon equal to the complex root number, gives 2c1=k*c0=0, hence exact c1=0, not just finite-precision vanishing. See the functional equation in H. Darmon, Regulators, L-functions and rational points, section 4, formula (27), https://umi.dm.unibo.it/wp-content/uploads/2015/08/atti_XIX_Congresso_Bologna.pdf (statement retrieved). Both p-adic orders are therefore exactly two. This deduction uses the standard functional equation, not BSD or an assumed p-adic main conjecture. The algebraic rank of E_210 was separately certified in ab18c634.

## Limitations and next work

The integral symbols are normalized at the base level and then twisted by an unscaled character sum. The exact residues are in that convention only; a numerical claim about the canonical Neron-normalized leading coefficient would need a period-ratio calculation. No external PARI/Sage cross-check or repository-wide suite was run. No computation of the complex second derivative, p-primary Sha, cyclotomic Kato vector or rank-two zero-transfer is claimed. In particular these actual p-adic nonvanishing certificates do not prove the missing implication from complex vanishing. The next useful theoretical step is to determine if an unconditional relation between the complex derivative and these modular-symbol moments can be established, or establish a precise limitation of the proposed relation. Avoid treating more finite examples as a proof of BSD.
