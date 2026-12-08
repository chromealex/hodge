# BSD — nonsquare regulator, Rubin's elliptic-unit class, and all directional Katz orders

Continuation of theory-rank-two-canonical-quotient.md at c7990147. We use the exact height and symbol certificates already obtained for E_34 at 5 and E_210 at 13 to verify an independent CM elliptic-unit theorem's hypotheses, without using the complex analytic rank in this application. The new result is an exact valuation of the elliptic-unit vector and its logarithm, and a quadratic initial-form criterion for every rational p-adic direction in the CM Katz plane. It does not evaluate the complex second derivative or eliminate the p-adic BSD unit.

## 1. Actual source and distinction from the auxiliary-field theorem

Read M. Calonge Fabregat, arXiv:2611.09192v1, https://arxiv.org/html/2611.09192v1, sections 2.3, 3.1–3.4, 4.1, Theorems 3.5, 4.2, 4.3 and Corollary 4.4, and Questions 9.3. In particular Theorem 4.2, unlike Theorem 5.9, assumes finite primary Sha over K=Q(i), nonzero cyclotomic determinant and nonzero Delta=det H-j^2, not equality of complex and algebraic ranks. Its normalization uses H the actual h^+ pairing and j=<[i]P1,P2>^-. Section 2.3 states j in p Z_p in the nonanomalous case, and nonvanishing of j by Bertrand's theorem. We use these stated results of the preprint and the latter cited theorem; no full independent audit of Rubin's or Bertrand's proofs. In particular this is an application of an exact p-adic identity, not a new complex reciprocity formula.

The earlier certificate established finite (indeed trivial) p-primary Sha over Q and rank two for the chosen curve-prime pairs. Over K the same finiteness follows: because p is odd, restriction/corestriction and the two character idempotents of the quadratic extension identify the plus and minus parts with the primary Sha of E and E^(-1), respectively. This can be seen by the usual quadratic twisting descent of H^1 and its local conditions; the finite group of order two has no higher cohomology on p-primary coefficients. The twist E^(-1) is Q-isomorphic to E since the model is y^2=x^3-D^2*x (in fact the short coefficients of this twist are identical). Thus both parts vanish. Similarly E(K) tensor Z_p decomposes into the rational plus lattice and its image under [i] on the minus lattice. The latter follows since [i] is an integral automorphism defined over K and conjugation sends it to [-i]. The projections t,t^* of the source each give a Z_p-basis on the corresponding CM summand from any Z_p-basis of the rational lattice: the change from P,[i]P to t(P),t^*(P) has determinant a p-adic unit (p odd and i a unit). The previous saturation certificates therefore suffice for local lattice calculations, regardless of the index of the known points at other primes.

## 2. A nonsquare determinant criterion

Let H be the symmetric cyclotomic height matrix in the source normalization, J=[[0,j],[-j,0]], r=i under the chosen embedding K into Q_p. Assume H is integral after division by p, p^-2 det H is a nonsquare unit, and j in p Z_p. These conditions imply
    det(H+r^-1 J) = det H-j^2 = Delta,
    v_p(Delta)=2.
Indeed j/p is integral and its square modulo p cannot equal the nonsquare residue of det H/p^2. In fact the nonvanishing implication alone would hold for arbitrary j in Q_p from the nonsquare determinant. This test avoids computing the actual anticyclotomic entry j.

From the executed exact certificates at c7990147:
    E_34 at p=5: H0=[[2,4],[4,4]] mod5,
    E_210 at p=13: H0=[[5,2],[2,2]] mod13,
where H=-2p H0 in the normalization of section 2.3. Therefore
    E_34: H/p=[[1,2],[2,2]], det H/p^2=3 mod5;
    E_210: H/p=[[3,9],[9,9]], det H/p^2=11 mod13.
The nonzero squares mod5 are 1,4, and mod13 are 1,3,4,9,10,12. Both determinants are nonsquare units. Both primes are good ordinary nonanomalous. Theorem 4.2 is consequently applicable to each of these examples without invoking their independently established complex ranks. The canonical quotient q_p is a unit from c7990147. IMPORTANT correction to that note: p-saturation of P1,P2 proves the valuation of the regulator of a global Z-basis, but does NOT in itself identify its residue modulo p. If the integral index is I prime to p, the determinant in the known basis is I^2 times the determinant in a global basis. The reported numerical quotient residues 1 and 3 in c7990147 are in the known-basis convention; the global-basis quotient is I^2 times those residues. Its unit valuation, the primary Sha conclusions, and its squareclass are unchanged. No global index calculation is supplied here. No assumption H1 of the auxiliary-field construction is used.

## 3. Primitive Rubin vector and exact logarithm valuation

Theorem 4.2(ii) of the cited preprint expresses Rubin's class x^* in a global Mordell-Weil basis after t^* projection as a known scalar times
    q_p * adj(H+r^-1 J) * ell,
where ell is the column of the two elliptic logarithms. The scalar is iota(f0 omega_E)/(2p)*(1-alpha/p); by the conductor formula f0 omega_E is a p-adic unit at the good primes considered here, and alpha is a unit. Thus its valuation is -2. Transporting this formula to the known p-saturated basis introduces the factor I^(-2), where I is its index in the free integral lattice: for a basis-change matrix B, adj(B^t A B) B^t ell = det(B)^2 B^(-1) adj(A) ell. The factor is a unit and does not change any valuation below. The same factor occurs in the logarithm and kappa_1 comparisons. In particular no exact residue of the actual class is asserted.

At a formal point with parameter t in p Z_p, the logarithm equals t mod p^2 for odd p>=5, by integrating the invariant differential (coefficient of t^k is integral divided by k, and k-v_p(k)>=2 for k>=2). The exact formal parameter computations of c7990147 give the unit parts of t(MP1),t(MP2) as 14,9 at p=5 with M=8, and 43,49 at p=13 with M=20; all have valuation 1. Divide by the prime-to-p multiplier M to obtain
    ell/p=(3,3) mod5 for E_34,
    ell/p=(8,7) mod13 for E_210.
Write A=(H+r^-1 J)/p and L=ell/p. A is an integral invertible two-by-two matrix by Section 2. Since adj(p A)=p adj(A), the vector adj(H+r^-1 J) ell=p^2 adj(A)L is p^2 times a primitive integral vector. The scalar of valuation -2 and q_p unit therefore show that x^* is primitive in the local t^* lattice. This uses the exact normalization of the theorem up to the explicitly tracked prime-to-p index factor, not just its line statement.

For its logarithm, the antisymmetric part of adj(A) contributes zero to L^t adj(A)L. Put q_lambda=(lambda2,-lambda1) in the rational basis. Then
    ell^t adj(H+r^-1 J) ell = h^+(q_lambda).
By the displayed residues the normalized value p^-3*h^+(q_lambda) is 1 mod5 and 1 mod13 respectively. To check explicitly, evaluate the form H/p on (3,-3) modulo 5 and on (7,-8) modulo 13. Both give 1. Hence Theorem 4.2(iii) yields
    v_p(log_{E,bar p}(x^*))=1
for both curve-prime pairs. In particular this class is transverse to the fine logarithm kernel in the projected Mordell-Weil space. Theorem 4.3 similarly gives v_p(kappa_1)=1 for the conjugate branch's first coefficient in its stated normalization, since (1-alpha/p)^2 has valuation -2, h^+(q_lambda) valuation 3, and all other displayed scalar factors, including the basis-index correction, are units at these primes. This is a deduction from the actual earlier arithmetic residues and the exact theorem. We have not computed x^* coordinates or the actual j.

The small companion JS verifies the input residue deductions, including invertibility and logarithm nonvanishing for EVERY possible residue of j/p. It does not compute j or any new height. It deliberately does not pretend an exhaustive finite-field test establishes the global source theorems.

## 4. All rational directional restrictions of the CM Katz measure

Theorem 3.5 of the same preprint, with finite primary Sha over K and nonzero det H, gives the quadratic initial form, in logarithmic coordinates s,s* of the two CM characters, proportional by a nonzero constant to
    (s+s*)^2 det H - (s-s*)^2 j^2.
The source writes a,b with (s,s*)=((p-1)a,-(p-1)b); the invertible coordinate change does not affect the following claim. The proportionality constant is nonzero by q_p!=0 and the stated exact normalization. The source invokes Bertrand for j!=0 for these rank-two CM points (section 2.3). Using that input, the quadratic form is anisotropic over Q_p: if a nonzero pair made it vanish, either s+s*=0, which forces s-s*=0 as j!=0, or det H would be the square (j*(s-s*)/(s+s*))^2. Both are impossible.

Thus for these two actual pairs every nonzero Q_p-linear direction through the origin in logarithmic coordinates has exact order two upon restriction of the analytic germ. This also holds for any analytic arc with a nonzero rational p-adic tangent, because its leading term is obtained by evaluating the quadratic form at that tangent. It is not a statement about global zeros on a full character disc or about exact characteristic ideals along all integral Z_p-extensions. Over the unramified quadratic extension of Q_p the two distinct tangent directions split (sqrt(det H)=p times the square root of a nonsquare unit, and j!=0); over Q_p neither tangent line is rational. No analytic-rank premise about the complex L-function enters this argument.

This gives a rigorous nonvanishing statement for the CM plane over K=Q(i), distinct from the rank-three auxiliary-field plane over F. It does not transfer to the archimedean coefficient. In particular even knowing the primitive elliptic-unit vector and its logarithm valuation leaves q_p's exact p-adic unit undetermined. Corollary 4.4 says exactly which stronger identity with the real quotient and its rationality would be needed. Section 9.3 still asks for that formula. No argument here identifies it with the already certified p-adic class.

## 5. Handoff

- Read the actual November preprint, especially 2.3, 3.5, 4.2–4.4 and 9.3; established applicability of the CM elliptic-unit identities to two certified curve-prime pairs, without assuming their complex ranks in this deduction.
- Proved nonsquare determinant criterion, exact Delta valuation, primitive Rubin class and exact logarithm valuation, plus absence of rational tangent zeros of the quadratic Katz form under the source's j nonvanishing result.
- Executed residue replay in JS using previous exact certificates. No new computation of j, actual elliptic units, BDP coefficients or complex L-values. No full repository suite, formal proof audit or independent external CAS.
- Remaining: an exact cross-realization identity for the elliptic-unit class or another genuinely new complex nonvanishing argument. Corrected the interpretation of the prior quotient residues: they use the known basis and must be adjusted by the prime-to-p index squared for global-basis values. No determination of the full Sha, q_p=A_E, rational determinant descent or general BSD proof. No priority claim.
