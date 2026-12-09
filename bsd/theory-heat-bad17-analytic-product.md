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
