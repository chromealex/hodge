# BSD — componentwise Weber index and optimal faithful-character residue certificate

Base a880c81f5f901f18afcec47fbc386a173c144931. The previous stage bounded the total minus class number. This stage isolates its faithful rho-component by applying Rubin's established Gras theorem after proving compatibility of the explicit Weber subgroup with standard elliptic units. Good split primes p≡1 mod4, p !=17 only. No uniform bound on the faithful component is proved. All three test primes were already covered; no new primary vanishing claim.

## 1. Inputs and source audit

Retain K=Q(i), E=E34, pi|p, L=K(E[pi]), G=<g> of order d=p-1=2n, sigma=g^n, M=L^<sigma>, f=(68*pi), F=K_f. Retain the conductor, CM Weber reciprocity, explicit unit u=W/sigma(W), W=N_(F/L)(x(1/f0)^2), and full relative index formula of theory-heat-weber-general-split.md. The retained descent gives d_rho>=1 and dim Sha(E/Q)[p]<=d_rho-1; the latter dimension is even by the inherited parity argument. All character projectors use the action of actual Galois automorphisms on ideal classes and units, not an arbitrary inverse convention.

Published inputs: Rubin, The main conjectures of Iwasawa theory for imaginary quadratic fields, Invent. Math. 103 (1991), Theorem 3.3, DOI 10.1007/BF01239508; and More main conjectures for imaginary quadratic fields, CRM Proc. Lecture Notes 4 (1994), Theorem 1. The applicability and normalization of the theorem are explicitly described in Oukhaba–Viguié, On the Gras Conjecture for Imaginary Quadratic Fields, Canad. Math. Bull. 56 (2013), 148–160, DOI 10.4153/CMB-2011-173-1. PDF pages 148,149,150,155 (indices 0,1,2,7) visually inspected on 2026-12-09: introduction states the Rubin result for p not dividing w_k[L:k]; Section 2 defines Stark units and elliptic-unit group; Remark 4.3 identifies its localized group with Rubin's. Do not apply their Theorem 1.1 for primes dividing w_k as if it were the original Rubin theorem. The original Rubin paper was not independently read in full. Standard second limit formula at zero is corroborated by the indexed thesis Groups of special units, https://escholarship.org/uc/item/44k2936g, and the shifted-lattice formula in Siegel's analytic number theory notes (indexed). The exact sign below follows from the shifted Epstein derivative; a secondary thesis with inconsistent signs is not used as authority. Classical Kummer and Chebotarev are established. No comprehensive originality audit or independent expert review.

## 2. Identify the actual subgroup, not just its total index

For any group of units write its p-adic lattice additively, with torsion of prime-to-p order discarded. Let E_ell(L) be the standard elliptic units of Oukhaba–Viguié Definition 2.1, and Lambda=O_L^* tensor Z_p. Let epsilon_f be the Stark unit in F, and w_F=#mu_F. It is an actual unit since f has at least two distinct prime divisors. We have p not dividing w_F: otherwise mu_p would lie in F and K(mu_p)/K would ramify at the conjugate prime above p, contrary to the conductor f. This argument is specific to good split primes. The bad-17 full ray field may contain mu_17, so this step is NOT asserted at 17.

Let B_C=log|g_z(i)| for z=a/f0, with C the ideal class represented by (a). Because the base is a PID, and the four units inject modulo f, the partial zeta function is exactly (Nf)^(-s) times sum_(b in Z[i]) |b+a/f0|^(-2s). Indeed every ideal in C has a unique generator congruent to a modulo f. For z outside the lattice the shifted Epstein sum vanishes at zero and its derivative is -2 log|g_z(i)|, with the ordinary (unweighted) complex modulus. This is the second Kronecker limit formula at zero (equivalently by Poisson summation the derivative is 1/pi times the Abel-summed nonzero dual-lattice Fourier sum at s=1, and the latter is -2*pi*log|g_z(i)|). The factor (Nf)^(-s) contributes no derivative since the sum vanishes at zero. Thus the partial-zeta derivatives are -2 B_C. In Oukhaba–Viguié (2.1) the logarithm is the square of the ordinary modulus; by Fourier inversion their Stark normalization gives log|epsilon_f^C|=w_F B_C for ordinary modulus. All conjugates are compared under the same arithmetic Artin labeling. Reversing all Artin labels consistently leaves the argument unchanged.

Set S=N_(F/L) epsilon_f. It belongs to E_ell(L): in Definition 2.1 take eta=w_F times the identity, which annihilates mu_F, so epsilon_f(eta) agrees with epsilon_f up to torsion. For a fixed embedding g^e of L, put b_e=sum_(C above g^e) B_C. The preceding half-period formula for Weber values, and the class of 1+f0*(1+i)/2 mapping to sigma, give the weighted complex logs

    log|g^e(W)|^2 = 8*(b_(e+n)-b_e)+constant,
    log|g^e(S)|^2 = 2*w_F*b_e.
    
The constant in the first equation is independent of e and cancels in u. It follows at every complex place that

    w_F log|g^e(u)|^2 = -8 log|g^e(S/sigma(S))|^2.

Both sides arise from actual integral units; the quotient with all absolute values one is a root of unity by Kronecker's theorem. Consequently in the unit lattice

    w_F [u] = -8 (1-sigma)[S].

This is a multiplicative relation up to torsion, not merely an equality of absolute regulator determinants. Since w_F is a p-unit, it proves that the Z_p-span U^-_p of the n conjugates of u lies in E_ell(L)^- tensor Z_p.

## 3. Componentwise identity from the established Gras theorem

For every character chi:G->Z_p^*, let e_chi=d^(-1) sum_(j=0)^(d-1) chi(g)^(-j) g^j. As d=p-1, all characters split over Z_p; the full unit lattice has rank one over Z_p in each nontrivial component, by Dirichlet's logarithmic representation (regular minus trivial). Let A=Cl(L)[p^infinity]. The Rubin result (p not dividing 4d, base Hilbert class field K itself) gives

    #A_chi = [e_chi Lambda : e_chi E_ell(L)_p]

for each nontrivial chi. Section 2 gives containment U^-_p ⊂ E_ell(L)^-_p. The previous stage proved [Lambda^-:U^-]_p=(h(L)/h(M))_p=#A^- using norm/extension on ideal classes. Multiplying Rubin's equalities over all odd characters gives the same index for E_ell(L)^-_p. Containment plus equality of total indices proves the lattices are equal, so for each odd chi

    #A_chi = [Lambda_chi:U_chi] = p^a_chi,
    U_chi = Z_p e_chi[u],   a_chi = v_p(index of this rank-one vector).

No claim that A_chi is cyclic: equality of orders does not give a module isomorphism. It only bounds dim_Fp A_chi/p A_chi by a_chi. In particular with chi the Teichmuller lift of rho, a_rho<=2 suffices for Sha(E/Q)[p^infinity]=0 by the inherited descent and parity. This isolates the faithful component even when other odd characters have arbitrarily large class-group contributions.

## 4. Single coefficient residue test and exact examples

At an auxiliary degree-one place as in the previous stage, take discrete logs mod p^m after projecting into the cyclic order-p^m subgroup (require p^m | ell-1). The residue logarithm lambda is Z_p-linear on Lambda modulo p^m. Write r_j=lambda(g^j u), r_(j+n)=-r_j. Then

    lambda(e_chi u)= (1/n) sum_(j=0)^(n-1) chi(g)^(-j) r_j mod p^m

for odd chi. The factor 1/n is a p-unit. Since e_chi[u] is p^a_chi times a primitive generator of Lambda_chi, its log is divisible by p^min(a_chi,m). A nonzero sum of valuation <=2 gives the required upper bound, regardless of other Fourier modes or a singular total matrix. For the arithmetic Artin convention, when the generator is labeled by rho(g)=the chosen primitive residue, the faithful sum is evaluated at the inverse Teichmuller root. To eliminate reliance on the inherited script's Artin orientation, the saved replay explicitly checks both inverse and direct exponents and takes their maximum valuation. That is a safe upper bound regardless of the choice; a zero value mod p^3 is inconclusive, not a proof of high class rank.

Replayed the previous actual finite-field construction (not just synthetic data), then projected both coefficients. For p=5,13,29 respectively the inverse coefficients are 10 mod125, 1807 mod2197, and 8526 mod24389, of valuation one; the direct coefficients 29,2104,7045 are units. In all three cases the safe upper bound is one and the inherited rational-point lower bound d_rho>=1 forces exact #A_rho=p. In particular the p=13 faithful bound improves the earlier total upper bound of two. This does not assert an exact order for the total relative class group.

- p=5: direct=29; inverse=10; valuations=0,1; exact faithful length=1.
- p=13: direct=2104; inverse=1807; valuations=0,1; exact faithful length=1.
- p=29: direct=7045; inverse=8526; valuations=0,1; exact faithful length=1.

Replay: node bsd/heat-weber-general-split-check.mjs | node bsd/heat-weber-faithful-check.mjs. The second program checks the n-term evaluation against the 2n-term idempotent and against the earlier Fourier entries. It expects genuinely verified residue input; merely editing its input JSON is not a certificate. Both the actual field replay and projection executed twice in the connector JavaScript runtime. No Node CLI run in that runtime, no full suite or proof assistant.

## 5. Chebotarev optimality: what auxiliary-prime search can and cannot prove

For fixed p and m, the optimal possible valuation (truncated at m) of the correctly oriented single coefficient over all suitable auxiliary primes is exactly min(a_rho,m), not just an upper bound.

Proof. Choose an integral group-ring lift of e_rho modulo p^m and apply it multiplicatively to u, obtaining an actual unit beta of L. Its class in L^*/L^{*p^m} has order p^(m-min(a_rho,m)), because its unit-lattice class lies in the single rank-one component modulo p^m (a p^k-th root of a unit in L is a unit). Let B contain L, the full E1[f]-division field over K, and mu_(p^m). This is an abelian extension of K by CM and the cyclotomic construction, hence abelian over L. L does not contain mu_p. If an element of L is a p-th power in B but not in L, X^p-a is irreducible by the binomial irreducibility criterion, so an adjoining-root degree-p subextension of B/L would be Galois and would contain mu_p. This is impossible since [L(mu_p):L]>1 divides p-1. Iterating this argument (adjust a candidate root by a suitable p^k-th root of unity in B) proves injectivity of L^*/L^{*p^m}->B^*/B^{*p^m}. Thus the Kummer extension B(beta^(1/p^m))/B has degree exactly p^(m-min(a_rho,m)). Choose a generator of its cyclic Galois group. In a finite normal closure over K, extend this automorphism, fixing B. Chebotarev supplies infinitely many unramified degree-one primes of K with a choice of prime above them having that Frobenius element. Degree-two primes of K have density zero among prime ideals ordered by norm, so degree-one primes can indeed be chosen; discard the finite bad support. At such a prime B splits completely, the primitive f-torsion is rational over the prime residue field F_ell and ell≡1 mod p^m. The power residue symbol of beta has exact order equal to the Kummer Frobenius order, because reduction of beta^(1/p^m) and arithmetic Frobenius give beta^((ell-1)/p^m). Hence its discrete log has valuation min(a_rho,m) (with zero interpreted as m). This is precisely the idempotent coefficient up to the p-unit normalization. The previous divisibility argument proves no smaller valuation can occur.

Thus the auxiliary-prime method can in principle determine the faithful *length* at each fixed p by raising m, without computing the full unit lattice. It cannot itself bound that length uniformly in p. Even if the length exceeds two, d_rho may remain one; neither a high valuation nor a failed residue search is evidence of nonzero Sha. A uniform theorem would require new information about the rank or p-power divisibility of this explicit character projection, not merely another auxiliary-prime census. Inert primes remain outside this argument. No proof of global Sha finiteness or absolute BSD; no new primary component closed. All standard elliptic-unit, Gras and Kummer inputs are prior art; the specific subgroup comparison and certificate are recorded as specialized deductions with novelty unverified.
