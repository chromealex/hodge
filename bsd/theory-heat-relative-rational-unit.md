# BSD heat — relative rationality, CM norm descent and the first unit congruence

Continuation of HEAT-021 at 7f8f907a0572474368248c3036b90209551df194. This stage establishes rationality of the relative complex BSD quotient, a norm constraint over Q(i), and a congruence modulo p of its normalized unit. It retains all previous arithmetic and interpolation hypotheses. It does not determine the entire unit or the absolute base coefficient.

## 1. Scope and actual source audit

Keep K=Q(i), E_D:y^2=x^3-D^2*x, (D,p)=(34,5),(210,13), Gamma=Gal(K_infty/K)=Z_p^2. Inherit from HEAT-018--021 the rank and complex order four over K and every finite L inside K_infty, E(L)=E(K), finite primary Sha, base primary Sha zero, the exact primary order exponent S(a,b) of HEAT-020, the integral central Katz measure and anisotropic quadratic reduction, and the explicit interpolation/period conventions of HEAT-021. We use the actual Katz measure, not an arbitrary characteristic generator. The earlier independent one-variable certificates, in theory-rank-two-canonical-quotient.md and theory-rank-two-cyclotomic-coleman-limit.md, give the ordinary Neron-normalized series F_ord(T)=T^2 U(T), U in Z_p[[T]]^*, for both curves. Their canonical normalization and rank certificates are inherited, not recomputed.

Actual literature checked on 2026-12-09:
- Catherine Goldstein and Norbert Schappacher, Series d'Eisenstein et fonctions L de courbes elliptiques a multiplication complexe, J. Reine Angew. Math. 327 (1981), 184--218, https://irma.math.unistra.fr/~schappa/NSch/Publications_files/1981_CGNSchCrelle.pdf. PDF pages 7--9 (printed pp.191--193) visually inspected, especially Theorem 2.1 and Corollary 2.3. Theorem 2.1 gives algebraicity of the E_1^* values at torsion points and their action by the Artin symbol through the CM character. The classical decomposition of partial Hecke L-values into Eisenstein values and their Galois behavior is established (the paper also treats Deligne rationality questions). Our simple full-character-product argument below specializes this known machinery; it is not a new special-value algebraicity theorem.
- Kenichi Bannai and Shinichi Kobayashi, Algebraic theta functions and p-adic interpolation of Eisenstein-Kronecker numbers, Duke Math. J. 153 (2010), 229--295, arXiv:math/0610163v4, https://arxiv.org/pdf/math/0610163. Theorem 3.11 and Corollary 3.12, PDF pages 43--45 (printed pp.44--46) visually inspected again. They give the same full ramified interpolation multiplier and ordinary cyclotomic comparison used in HEAT-021. We account for the unit residues of those factors, not only their valuations.
- Guido Kings and Johannes Sprang, Eisenstein--Kronecker classes, integrality of critical values of Hecke L-functions and p-adic interpolation, Ann. Math. 202 (2025), 1--109, https://doi.org/10.4007/annals.2025.202.1.1, publisher abstract checked; much more general integrality/algebraicity theory is already known. Searches on Galois equivariance of CM critical values, Eisenstein--Kronecker torsion and cyclotomic norms found substantial established overlap. The current proof is a specialized product calculation, not a proof of these external theorems. No exhaustive priority or independent specialist audit. The candidate contribution is the rational norm descent of the specific relative quotient, the comparison of unit residues across equal-degree subextensions, and its application to these two previously certified towers. Priority pending.

## 2. Rationality via a complete product of ray-class Fourier coefficients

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

## 3. The residue of the full primitive-character product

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

## 4. Keep the interpolation units, not only their valuations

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

## 5. Calibrate using the cyclotomic subgroup of the same size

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

## 6. Exact checks and handoff

The companion JavaScript script enumerates the nontrivial finite characters for p=5,13, types (a,b)=(1,0),(1,1),(2,1),(2,2), and three invertible coordinate transformations. It uses the two actual residual quadratic forms in arithmetic weight coordinates from HEAT-018 (3(x-y)^2-(x+y)^2 and 11(x-y)^2-4(x+y)^2) and an arbitrary nonzero scalar lambda=1+sqrt(d0) in F_(p^2), d0 the corresponding nonsquare. It checks all nonzero directions, computes the product of residual values over the whole character subgroup, compares it with lambda^(d-1), verifies cancellation of all character translation phases by summing their exponents, and verifies that the two conductor sums and two nontrivial unramified counts are multiples of p-1. All 24 configurations, 95,136 character occurrences, executed PASS. These are exact checks of the combinatorial residue and phase identities, not computations of actual L-values or of the unknown coefficient lambda. The proof of rationality uses the established CM special-value theorem and is not proved by the finite tests. Full repository suite, independent formal proof checking and actual higher-field leading terms were not run.

- HEAT-022 added to ORIGINAL-PROOFS.md as candidate application, priority pending. The theorem of Goldstein--Schappacher, ordinary interpolation, and the other standard results are excluded from novelty.
- Next: if useful, investigate higher congruences of U_L through cyclotomic norms and higher coefficients of the actual Katz measure, or the remaining prime valuations of the rational quotient. Neither rationality nor a mod-p unit congruence determines an entire rational number. The absolute base quotient and the general rank-sensitive complex comparison remain open. No proof of the general BSD conjecture or full finiteness of Sha.
