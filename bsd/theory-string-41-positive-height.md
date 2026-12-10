# BSD-STRING-41 — positive homogeneous height approximants at arbitrary depth

Base fbb82a71d91a50b19678a6e735fff6147eedf4b7. This strengthens STRING-40: no real subsequence, density estimate, or real elliptic-logarithm bound is required. We construct positive rational homogeneous expressions from the weighted coordinates of multiples which simultaneously approximate the archimedean canonical height and the ordinary cyclotomic p-adic height. An arbitrary fixed order of p-adic contact is possible. This is not a comparison of the normalized L-function quotients.

## 1. Audit of the earlier density argument

The circle argument in STRING-40 is valid as stated for P,Q independent modulo torsion: E(R)^0 is isomorphic as a group to R/Z. A nontrivial integer character killing ([2]P,[2]Q) would give [2r]P+[2s]Q=O for (r,s) nonzero. Thus the absence of an integer relation is exactly the required Kronecker criterion for the cyclic subgroup of the product circle. Replacing the pair by a nonzero even multiple preserves this condition. The new construction bypasses density altogether.

## 2. Positive polynomial and all-integer real convergence

Write A=-1156 and [m]R=(a/d²,b/d³) in reduced weighted coordinates, d>0, for any nontorsion rational R. Put

    Z(a,d)=a^4+(2A/3)a²d^4+A²d^8.

With X=a² and Y=|A|d^4, this is X²-(2/3)XY+Y². Since 2XY<=X²+Y², it satisfies

    (2/3) max(|a|,d²)^4 <= Z <= (1+A²) max(|a|,d²)^4.

In particular it is strictly positive. In the full x-height convention h_inf(R)=lim 4^(-j)h_x([2^j]R) inherited from the earlier global-basis proof, |h_x(S)-h_inf(S)|<16/3. Hence for EVERY positive m,

    |log Z/(4m²)-h_inf(R)| <= (16/3+log(1+A²)/4)/m².

Here log(1+A²)/4 dominates |log(2/3)|/4. The error is uniformly bounded without restricting the real location of [m]R, including near O or any finite torsion point. This is a genuine improvement over the qualitative subsequence in STRING-40.

## 3. Eighth-order p-adic contact

Fix a good ordinary prime p>=5 (p split in Q(i), p!=17). Use inherited CM fact E2=0, and let t=-x/y, formal logarithm parameter z_E, D=d/dz_E. The differential equation for canonical sigma is D² log sigma=-x, with leading term t. The exact equation x²-t^(-2)x+A=0 gives

    x=t^(-2)-A t²+O(t^6),
    omega/dt= -t*x'(t)/(2x(t))=1+2A t^4+O(t^8).

By CM symmetry sigma/t has only powers t^(4j), and the coefficients are integral over Z_p (STRING-26). Set sigma/t=1+K t^4+O(t^8). Then D log sigma=t^(-1)+(4K-2A)t³+O(t^7), and D² log sigma=-t^(-2)+(12K-4A)t²+O(t^6). Matching -x gives K=5A/12. Thus sigma/t=1+(5A/12)t^4 modulo t^8 in Z_p[[t]] for every such prime. The coefficient uses no division by p, even at p=5. Source: Harvey, Efficient computation of p-adic heights, DOI 10.1112/S1461157000000528, equation (1) and Theorem 2, retrieved indexed text; Mazur–Stein–Tate, Computation of p-adic heights and log convergence, DOI 10.4171/dms/4/17, equation (1.1) and section 2.8, indexed text retrieved. No PDF document was opened for analysis.

Let q=d^4/a²=1/x², so q=t^4+O(t^8) integrally. If 12N_p divides m, N_p=#E(F_p) is prime to p (earlier Hasse and full 2-torsion), [m]R is formal at p and nonsingular at all bad places. Both a,b are p-units. Since b²=a³(1+A q), the unnormalized Schneider height (sign/factor convention of STRING-37/40) satisfies

    m² h_Sch(R)=log_p(a)+log_p(1+A q)-2 log_p(sigma/t).

The possible signs of coordinates are killed by the Iwasawa logarithm. Consequently compare exp(4 times the last two terms) at the level of formal units, without using any analytic exponential outside its domain:

    (1+A q)^4 (sigma/t)^(-8) = 1+(2A/3)q+O(t^8).

On the other hand Z/a^4=1+(2A/3)q+A²q². Their ratio belongs to 1+t^8 Z_p[[t]]. For actual formal t, its logarithm has valuation at least 8v_p(t). It follows that

    v_p(log_p Z/(4m²)-h_Sch(R)) >= 8v_p(t)-2v_p(m)
                                      >= 6v_p(m)+8.

The latter follows by formal logarithm isometry and N_p a unit. The normalized MST quadratic height H0=-h_Sch/(2p) therefore has error valuation at least 6v_p(m)+7 when approximated by -log_p Z/(8p m²). These estimates are absolute, not relative. For every fixed good ordinary p, m_k=12 k! eventually is a multiple of 12N_p and has v_p(m_k) tending to infinity. Thus this explicit single sequence gives all the real and ordinary p-adic limits, simultaneously for P,Q,P+Q or any finite set of nontorsion rational points. Polarization yields the corresponding regulator approximations. The augmentation regulator additionally divides by log_p(1+p)^2 as before.

## 4. Arbitrary-order positive approximants (theoretical)

The formal sigma/t is a single rational formal series in t^4 independent of p in this CM case: the rational differential equation with E2=0 determines the odd normalized solution uniquely, and each p-adic solution is integral. The change q=t^4+O(t^8) has an integral inverse as a series in q (leading coefficient one). Write S(q)=sigma/t in that variable. Thus S(q) has rational coefficients integral at every good ordinary prime in scope. For any integer r>=1 take the degree-(r-1) Taylor polynomial G of the formal unit

    (1+A q)^(2r) S(q)^(-4r).

Its constant term is 1. There exists a positive INTEGER C such that G(q)+C q^r>0 on the whole real half-line q>=0: G is positive in a neighborhood of zero, and -G(q)/q^r is bounded above off that neighborhood and tends to zero at infinity. Homogenize to

    Z_r(a,d)=a^(2r) [G(d^4/a²)+C(d^4/a²)^r].

This extends to a positive homogeneous polynomial in a²,d^4, also at a=0, and comparison on the compact set max(|a|,d²)=1 gives fixed positive lower and upper constants times max(|a|,d²)^(2r) (equivalently normalize a,d² before evaluating the polynomial). Therefore log Z_r/(2r m²) has real error O_r(m^-2) for every m. At a good ordinary p the ratio of Z_r/a^(2r) to the formal unit above is 1+O(q^r) with integral coefficients. Hence

    v_p(log_p Z_r/(2r m²)-h_Sch(R))
       >= (4r-2)v_p(m)+4r-v_p(2r).

This remains valid if p divides r, with the displayed precision loss. The r=2 construction is the explicit polynomial of section 2, with C=A². No numerical test of arbitrary r is claimed; this section is a proof by positive completion of a Taylor polynomial. This family of common rational approximants can have arbitrarily high fixed order of p-adic contact while maintaining uniform archimedean convergence. It does NOT give a rational algebraic scalar for either regulator, or make the different completions comparable.

## 5. Executed checks and limits

The exact JS replay uses the known division-polynomial noncancellation of STRING-27, starting with the three rational points multiplied by 12, checks reduced weighted coordinates and bad-prime nonsingularity, and computes a,b,d modulo p^(8(k+1)) for m=12N_p p^k at p=5,13,61 and k=0..3. The sign of d or b does not matter to the polynomial or logarithms. It checks the formal depth, the identity between -log Z/8 and log(-a/b)+log(1+5A t^4/12) at the stated precision, integrality before dividing by p*m², agreement with inherited height residues modulo p³, and agreement with ALL digits from the previous depth. The log truncation after 2L terms at precision p^L is valid by j-v_p(j)>=L for j>2L and w=u^(p-1)-1 in pZ_p. All computations use BigInt; the output stores decimal strings for high precision. 36 point/depth comparisons PASS. The certified normalized height precisions are 7,13,19,25 digits, respectively, under the inherited canonical sigma formula. We do not compute the enormous global rational coordinates of the largest multiples; we compute their reductions by the proven recurrence. No actual numerical real regulator recomputation or arbitrary-r replay was done. No repository-wide suite or expert review. Reproduce node bsd/string-positive-height-check.mjs.

The real canonical height, sigma differential equation, and division-polynomial method are established theory. The positive homogeneous approximation and arbitrary-order completion are specialized deductions; priority unverified, no exhaustive literature audit. No new Sha closure, no construction of a common zeta element, no proof of equality of real and p-adic normalized BSD quotients. The common rational approximants solve a height representation problem, not the independent relation to modular symbols. Next: seek a genuine global arithmetic identity between the modular-symbol quantities and these positive homogeneous approximants, or change direction if the only progress is more approximation formulas.
