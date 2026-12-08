# BSD — a rigorous ordinary 13-adic height certificate for the 51-digit specialization

Follow-up to theory-constructive-genus-three-cross-twist-decorrelation.md at 34b044b7. We change from complex mean estimates to the arithmetic of cyclotomic p-adic heights. We prove that the specific large rank-two specialization of theory-constructive-genus-three-exact-rank-two.md has a nondegenerate cyclotomic 13-adic height pairing, with unit regulator in the normalization of Mazur–Stein–Tate. This is a finite exact arithmetic certificate, not a proof of complex analytic rank two, finiteness of the 13-primary Sha, or BSD. No priority claim is made.

## 1. Literature and the logical boundary

B. S. Banwait, Second derivatives of p-adic L-functions and the Shafarevich–Tate group of rank-two CM elliptic curves, arXiv:2609.08431 (8 September 2026), https://arxiv.org/abs/2609.08431, Proposition 4.2 (actual arXiv HTML checked): at split good ordinary primes outside its specified exclusions, the normalized quadratic p-adic coefficient is a unit if and only if the regulator is a unit AND the p-primary Sha vanishes. Computing the regulator alone does not establish that coefficient condition.

M. Calonge Fabregat, Elliptic units, derived Heegner classes and the p-adic Birch and Swinnerton-Dyer quotient of CM elliptic curves of rank two, arXiv:2611.09192 (6 November 2026), https://arxiv.org/abs/2611.09192, introduction and Conjecture 3.8 (actual arXiv HTML checked), studies the equality of the normalized cyclotomic p-adic leading coefficient with the complex leading coefficient divided by the real period and regulator. This comparison remains conjectural in rank two; its conditional identities are not an unconditional rank-two complex converse. We do not apply either recent preprint as a theorem proving complex rank equality.

The standard rank-zero/rank-one converse does not apply to a rank-two curve by changing p or by passing to a quadratic field. For an auxiliary quadratic character chi, the base-change complex L-function is L(E,s)L(E^chi,s). Our E already has at least a double central zero, so the first derivative of that product vanishes. The ordinary first-derivative Gross–Zagier formula, when its auxiliary hypotheses hold, therefore cannot produce a nonzero central derivative for E through this product. This is not a statement against higher derived classes or higher formulas.

The source for the actual certificate is B. Mazur, W. Stein, J. Tate, Computation of p-adic heights and log convergence, Documenta Mathematica, Extra Volume Coates (2006), 577–614. We checked formula (1.1), Theorem 1.3, and the polarization on printed preprint pages 2–3, visually inspected PDF indices 1 and 2 at https://bpb-us-e1.wpmucdn.com/sites.harvard.edu/dist/a/189/files/2023/01/Computation-of-p-Adic-Heights-and-Log-Convergence.pdf . In particular their ordinary p-adic sigma series is odd, integral, and has linear coefficient one. We use only this elementary first-precision consequence, so no numerical sigma evaluation, modular form E2 evaluation, or conjectural p-adic BSD formula is used.

## 2. Exact reduction of the height modulo p

Let E/Q have a globally minimal Weierstrass equation, p>=5 a prime of good ordinary reduction, and let Q=M P lie in the formal group at p and the identity component at all bad places. Write the affine coordinates
    x(Q)=A/d^2, y(Q)=B/d^3,
where d>0, gcd(A,d)=gcd(B,d)=1. Then p|d and A,B are p-adic units. The parameter t=-x(Q)/y(Q)=-A*d/B belongs to p Z_p.

In the normalization of Mazur–Stein–Tate,
    h_p(P) = (1/(p*M^2))*log_p(sigma(t)/d).
Theorem 1.3 gives sigma(t)=t+O(t^3) with integral coefficients. Therefore sigma(t)/t is in 1+p^2 Z_p, and (1/p)log_p(sigma(t)/t) is zero modulo p. If p does not divide M, this proves the exact congruence
    h_p(P) = ((u^(p-1)-1)/p) * ((p-1)*M^2)^(-1) mod p,
where u=-A/B in Z_p^*. The Fermat quotient is computed modulo p using u modulo p^2; replacing a representative of u by a congruent one mod p^2 does not change it. This follows by the logarithm series on 1+pZ_p and log_p(u)=log_p(u^(p-1))/(p-1). The height used here is the negative half of the self-pairing in that paper; the bilinear pairing is
    <P,Q>_p=h_p(P)+h_p(Q)-h_p(P+Q).
Thus the diagonal entries are -2h_p(P). For p odd a change of sign or the common factor 2 between frequently used conventions does not affect nondegeneracy or the unit condition.

This method needs an exact reduced denominator at all primes, not merely a formal-coordinate calculation modulo p^2: arbitrary projective coordinates can include an extra common scaling factor, whose logarithm changes the height computation. Our implementation performs exact integer group operations and canonical reduction at every step.

## 3. Specialization and verification of hypotheses

Take
    a=8447, m=1773870, n=169691, Q0=3m^2+n^2,
    D=251398945898609190730856497212413935039366774001970.
The factors of D, all certified primes in the earlier exact-rank note, are
    2,3,5,7,8447,169691,1604179,1943561,5151919,5491301,9468639366181.
The earlier Monsky calculation gives exact algebraic rank two and Sha[2^infinity]=0. Its two independent points are
    P1=(D*Q0/(4*m*n), D^2/(8*m^2*n^2)),
    P2=(-D*Q0/((m+n)*(3m-n)), 2*D^2/((m+n)^2*(3m-n)^2)).
The script checks their exact point identities and the factorization of D. The equation E:y^2=x^3-D^2*x is minimal at all odd primes since the bad discriminant valuations are 6 and the others have valuation 0. At 2 its discriminant valuation is 12; a nonminimal integral equation would admit a model with discriminant valuation zero, hence good reduction. This is impossible by the congruent-number conductor formula 16D^2 for even squarefree D (already referenced in theory-constructive-genus-three-analytic-rank.md). Thus the equation is globally minimal.

Use p=13. Direct finite-field count gives #E(F_13)=20, trace -6, so good ordinary reduction, and 13 does not divide 20. For each of P1,P2,P1+P2 we compute the multiple M=20 using exact Jacobian-coordinate group law with the convention x=A/d^2,y=B/d^3 and d>0. The output triples satisfy the curve equation and the two gcd conditions. Each d is divisible by 13, so each multiple reduces to the identity at 13. At every bad prime l, the special affine cubic is y^2=x^3 and its only singular point is (0,0), including l=2 and 3. The script checks, for every multiple and every bad prime, that either l|d (reduction at the nonsingular infinity) or the affine reduction is not (0,0). Thus the sigma height formula applies with M=20 for all three points; no assumption about the behavior at bad primes is left unchecked.

## 4. The actual modular certificate

The reduced integer numerators A,B modulo 169, and the associated u=-A/B, are
    point          A mod 169  B mod 169  u mod 169  u^12 mod 169   h_13 mod 13
    20 P1          79         118        38         40             1
    20 P2          16         105        127        92             11
    20 (P1+P2)     159        77         55         144            8
The corresponding positive denominators d have respectively 2575,2574,2569 decimal digits. The full integer triples are computed, not stored as fixed-size floating-point approximations. The normalized bilinear matrix on the two known points is therefore
    [[11,4],[4,4]] mod 13.
Its determinant is 2 mod 13, hence nonzero in Q_13. Since the two points span the rationalized Mordell–Weil group, the entire height pairing is nondegenerate.

We may also conclude the normalized full regulator is a 13-adic unit and that these two points span the free lattice up to index prime to 13. Indeed the height is integral in this normalization on the whole rational group: for any rational point use a multiplier prime to 13 which sends it into the formal group and the identity components at bad primes. For this curve such a multiplier is 12*20, since all bad reductions are additive (integral j), and each additive component group over the residue field has order among 1,2,3,4. The multiplier 12 kills all these groups and 20 kills the good reduction group at 13. The ordinary sigma congruence above then proves integrality (torsion points have zero height). On any integral basis of the free rank-two group the pairing therefore has entries in Z_13. A finite-index sublattice generated by P1,P2 has determinant equal to the full regulator times the square of its index, so a unit determinant forces both the full regulator and the index to be 13-adic units. This argument does not require knowledge of the integral basis, and does not give a bound for the index at primes other than 13.

## 5. What follows and what does not

We have now certified a new property of an actual large curve, not a mean Euler model:
    rank E(Q)=2,
    Sha(E/Q)[2^infinity]=0,
    cyclotomic 13-adic regulator is a unit (MST normalization).
Its complex analytic rank is still not established, and its 13-primary Sha remains unproved. In particular regulator nondegeneracy is not sufficient for the unit condition of the recent Banwait criterion: the additional 13-primary Sha condition is needed in that direction. We have not computed the second Taylor coefficient of the 13-adic L-function. Nor have we proved the complex/p-adic comparison of Calonge Fabregat. The higher Gross–Zagier, derived-class and Iwasawa-theoretic route is consequently still missing essential arithmetic and comparison inputs.

This is a finite certificate for ONE specialization, not a proof of uniform nondegeneracy for the full prime progression. One natural next step is to investigate exact p-adic L-function coefficient computation or algebraic control of the 13-Selmer group for this same curve; neither is achieved by the present height calculation. For the infinite-family complex-rank problem, a theorem transferring a p-adic leading term to the complex derivative would still be needed even if the p-adic side were solved.

## 6. Handoff

- Added exact rational-coordinate reduction of the standard sigma-height formula modulo p, and a reproducible 13-adic unit regulator certificate for the previously constructed large specialization.
- Executed independent finite-field count, exact Jacobian group arithmetic, gcd and curve equation checks, all bad-place nonsingularity checks, and modular Fermat-quotient calculations. The unit determinant is exact.
- Rechecked actual arXiv HTML of the September and November 2026 rank-two p-adic preprints and visually checked the two relevant pages of the Mazur–Stein–Tate height paper. No conjectural statement is used as an established complex converse.
- No repository-wide test suite, independently installed CAS height implementation, or proof assistant was run. No new complex central nonvanishing, no odd-primary Sha vanishing, no full leading-term BSD or general BSD proof. No priority claim.
