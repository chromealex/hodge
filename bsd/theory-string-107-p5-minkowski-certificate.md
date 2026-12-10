# BSD-STRING-107 — unconditional independent 5-Selmer certificate by Minkowski relations

Base 467f643cd87389a0c05663661cb839aa40e06f91. E:y²=x³−1156x, K=Q(i). The goal is a genuine unconditional certificate independent of STRING-99–101, not another equivalent criterion. We prove Sha(E/Q)[5^∞]=0 by a finite, exactly replayable upper-bound presentation of a class-group character component. This is a new independent certificate in this research line for an already investigated prime p=5; it is NOT a previously uncovered prime and NOT a claim of a new theorem in the literature. No GRH, analytic class-number approximation, BSD, parity conjecture, assumption of known Mordell–Weil rank, or elliptic-unit/Kolyvagin-system normalization is used.

## 1. Exact division field and character

Set D=1156, P=(2−i) in Z[i], i=2 modulo P, and let t satisfy
    t^4 = −289(1+2i).
The polynomial is Eisenstein at P, since 1+2i=i(2−i), so L=K(t) has degree four over K. The four roots are i^j t; hence L/K is cyclic, with generator sigma(t)=it. Its defining rational polynomial is
    F(T)=T^8+578T^4+417605.
Indeed (t^4+289)^2=−578^2, so i=−(t^4+289)/578 and Q(t)=L.

To identify L independently of any CM conductor table, put z=34/((1+i)t), x=z², y=(1−i)xz. Then x²=D/(1+2i), so x²−D=−2i x², and y²=x(x²−D). The duplication formulas give [2](x,y)=(−x,iy)=[i](x,y): the doubled x-coordinate is (x²+D)²/(4x(x²−D))=−x; with this x-coordinate the doubled y-coordinate is 2x³/y=iy. Thus the nonidentity point lies in the kernel of [2−i], of order five, and generates it. Conversely z=y/((1−i)x), so L is exactly K(E[P]). The action sigma sends z to −iz, x to −x and y to iy. Its action on E[P] is multiplication by i, i.e. 2 in F5. Denote the resulting faithful character by theta, with theta(sigma)=2. This also fixes the direction of the character in the ideal relations below.

## 2. A discriminant upper bound proved by integral elements, without a maximal-order computation

The relative discriminant of the power basis (1,t,t²,t³) over Z[i] has absolute ideal norm
    N(disc power basis)=2^16*17^12*5^3
by the discriminant of X^4−A, A=−289(1+2i). Multiplying by |Disc(K)|^4=2^8 gives the absolute power-order discriminant.

The integral elements v=t²/17 and tv give the integral lattice (1,t,v,tv): v²=−1−2i, so v is integral and tv is integral. Its determinant relative to the power basis is 17^(−2); the relative index ideal of the maximal order over the power order is divisible by (17)^2.

At lambda=(1+i), normalize the valuation of K by val(lambda)=1 and extend to L. Put s=t−1. Since t is a unit with t⁴≡1 in residue characteristic 2, s has positive valuation. The equation for s is
    s⁴+4s³+6s²+4s+290+578i=0.
The coefficient valuations (constant through leading) are 3,4,2,4,0. If val(s)<3/4 the fourth-power term is uniquely minimal; if val(s)>3/4 the constant term is uniquely minimal. Both contradict the equation. Thus val(s)=3/4 at every prime above lambda. Consequently s²/lambda and s³/lambda² are integral at lambda and, since lambda is a unit at every other finite prime, globally integral. The lattice (1,s,s²/lambda,s³/lambda²) has determinant lambda^(−3) relative to the power basis. The index ideal is therefore also divisible by lambda³. The two index divisors are coprime. Taking their norms and squares yields
    |Disc(L)| ≤ 2^18*17^4*5^3 = 2736816128000.
No equality claim about the maximal order is required.

L has degree eight and four complex pairs. Minkowski's theorem gives an integral ideal in every class with norm at most
    (4/pi)^4 * (8!/8^8) * sqrt(|Disc(L)|) < 10449.
The strict inequality is certified using pi>314159/100000 by squaring and comparing exact integers (independent verifier). We conservatively include norms ≤10449. Thus prime ideals of norm ≤10449 generate the entire class group, without assuming GRH.

## 3. Project the finite generating set

Work in A=e_theta(Cl(L)/5Cl(L)), where e_theta=(1/4) sum_{j=0}^3 theta(sigma)^(-j) sigma^j in F5[Gal(L/K)]. An ideal class fixed by a nonidentity subgroup of Gal(L/K) has zero theta-projection, since theta is faithful. In particular primes whose decomposition group is nontrivial contribute nothing.

At primes above 2 the valuation 3/4 just proved forces relative ramification degree four; above 17 the valuation of t is 1/2 in the normalization of each K-prime, so there is nontrivial inertia. At P the polynomial is Eisenstein. At the conjugate Pbar (i=3 mod5) its reduction is X^4−2, separable with no root in F5; the local decomposition group is nontrivial. Thus all primes over 2,5,17 have zero projection.

Away from these rational primes the power-order discriminant is a unit, so factoring X^4+289(1+2i) over each residue field of K describes prime decomposition with no index ambiguity. For rational q split in K, check both square roots of −1 mod q; if the quartic splits, select one root r and one projected generator. For q inert in K, the norm of the K-prime is q², hence consider q²≤10449 and test splitting over F_{q²}=F_q[i]. The nontrivial-decomposition primes need not be recorded. Exactly 314 split-rational-prime columns and 3 inert-rational-prime columns are obtained, total 317. Both independent programs regenerate the complete list, not a heuristic factor base.

For the root r the chosen prime ideal is (q, i−i_0,t−r) in the split case (with the corresponding residue map in the inert case). The root of sigma^j of that ideal is i_0^(−j)r because sigma(t)=it. Its theta-projected class is theta(sigma)^j=2^j times the chosen generator. Thus the four weights in the prescribed root order are 1,2,4,3. There is a surjection F5^317 -> A.

## 4. Certified principal relations and rank

For Gaussian integers a,b,c,d, let
    alpha = a+b t+c v+d t v,   v=t²/17.
All such alpha are algebraic integers. Set C=−1−2i. Taking the two relative quadratic norms gives
    A0=a²+C c²−34 C b d,
    B0=2ac−17(b²+C d²),
    N_{L/Q}(alpha)=N_{K/Q}(A0²−C B0²).
The search accepts only nonzero alpha whose absolute norm is completely factored over the rational primes ≤10449; it conservatively rejects any inert rational q with q²>10449 that occurs. Each accepted relation is exact: the rational factorization identifies every possible prime divisor; at a fully split K-prime valuations are evaluated with Hensel lifts of i and t modulo q^(e+1), where e=v_q(N alpha) bounds the valuation. At inert rational q with full relative splitting, the accepted cases require 2 times the number of vanishing residue evaluations to equal e, so each detected prime has valuation one and there are no missing valuations. All other primes in the factorization have zero theta projection. Summing valuations with the weights 1,2,4,3 gives the row of e_theta((alpha)); it vanishes in A since (alpha) is principal. Every accepted row is therefore a provable relation, not a probabilistic relation even though the search uses pseudo-random small coefficients.

The committed JSON contains 316 explicit independent rows, with all coefficients of alpha, exact norm, prime factorization and sparse projected row; no search is needed to verify the certificate. The primary JS program generated them with a deterministic search (30448 trials, 3210 accepted, stopped at rank 316) and replayed all 316. It also checks the list of primes, complete factorization and exact valuations. A separate local Python implementation with a different RNG and sparse elimination independently found rank 316 with the same 317 columns (40589 trials, 4357 accepted); its separate witness was not imported. The second committed JS verifier checks the actual saved witness independently of the first program's norm formula and root lifting:
- reconstructs all 317 columns using a sieve and direct roots of the rational degree-eight polynomial, or exhaustive residue-pair roots at inert q;
- recomputes 316 norms using the determinant of multiplication by 17 alpha in K[t]/(t^4+289(1+2i)), then divides the absolute norm by 17^8;
- independently evaluates 4420 split-prime valuations by lifting roots of F(T)=T^8+578T^4+417605 and recovering i=−(t^4+289)/578;
- checks each factorization, inert valuation condition and projected row, and computes rank by dense Gaussian elimination over F5, with a different pivot order;
- verifies the rational Minkowski inequality exactly.

Both committed replays were executed successfully in the connector JavaScript environment. They agree on rank 316, nullity 1. This gives
    dim_F5 A ≤ 317−316=1.
The argument needs neither a lower bound for the class number nor a complete presentation of the class group: additional relations can only decrease this dimension. The arithmetic certificate is an upper bound, not a claim that the full class group has been computed.

## 5. Direct unconditional Selmer implication

We supply this step directly rather than rely on the parity statement in De–Majumdar–Mondal or on the theta residue bridge.

Let T=E[P], T*=E[Pbar]. The ordinary residual E[5] Selmer group over K splits into the two CM components because the two coprime isogeny kernels give an integral decomposition modulo 5 and the Kummer conditions respect the CM endomorphisms. Write S for the component with coefficients T. Define S0⊂S by zero localization at both primes above 5.

At any good prime away from 5 the local Kummer condition is unramified (the good-reduction prime-to-residue-characteristic Kummer comparison). At primes above 2 and 17 both T and its Cartier dual T* have nontrivial inertia, by the explicit ramification in section 3 and conjugation. Thus H^0(K_v,T)=H^0(K_v,T*)=0, and local Tate duality and the local Euler characteristic formula for v not dividing 5 imply H¹(K_v,T)=0. It follows that S0 is everywhere unramified. Restriction to L injects H¹(K,T) into Hom(G_L,T)^Gal(L/K) by inflation–restriction since [L:K]=4 is prime to 5. A restricted class from S0 is unramified everywhere over L, hence factors through Cl(L) by global class-field theory. Thus
    dim S0 ≤ dim Hom_{F5[Gal(L/K)]}(Cl(L)/5Cl(L),F5(theta)) = dim A ≤1.

At either 5-place E has good reduction and #E(F5)=8 (direct point count), prime to five. K_v=Q5. The local E(K_v)/5 has dimension one: reduction group has order prime to 5, and the formal group over Q5 has p-adic completion isomorphic by its formal log to 5 Z5. At Pbar the isogeny [2−i] has unit differential, hence acts invertibly on the formal group; it also acts invertibly on the reduction group (its complementary composition is multiplication by 5). It is surjective on E(K_Pbar), so the T-isogeny Kummer group there is zero. Equivalently the T-projection of the full 5-Kummer image is zero, by functoriality of the coprime isogeny decomposition. At P the projected image has dimension at most one. Therefore
    dim S ≤ dim S0+1 ≤2.

Restriction from Q to K is injective on the 5-Selmer group by degree-two inflation–restriction, with image in conjugation invariants of the Selmer group over K (local Kummer conditions are functorial). Complex conjugation exchanges the two CM components, so the invariant dimension equals dim S. Consequently
    dim Sel_5(E/Q) ≤2.
No parity assumption and no class-group lower bound has been used.

Independently the rational rank is at least two by a full-2-torsion descent. The standard Kummer map to two squareclasses is given by (x,x−34), using the product of the other root differences at a vanishing coordinate. For P0=(-2,48), Q0=(-16,120), T0=(0,0), T34=(34,0), respectively these classes are
    (-2,-1), (-1,-2), (-1,-34), (34,2).
They are independent: the 17-adic valuation of the first coordinate isolates T34, then that of the second isolates T0; the first coordinates −2 and −1 of the remaining two are independent in Q^×/Q^{×2}. The full rational 2-torsion has dimension two, so dim E(Q)/2E(Q)≥4 implies rank≥2. Also E has no rational 5-torsion since good reduction at 3 has four points and reduction is injective on prime-to-3 torsion. Now the exact Kummer sequence
    0 -> E(Q)/5E(Q) -> Sel_5(E/Q) -> Sha(E/Q)[5] -> 0
forces rank=2, dim Sel_5=2 and Sha(E/Q)[5]=0. Any nonzero element of 5-primary torsion would have a nonzero multiple of order five, hence
    Sha(E/Q)[5^∞] = 0.
This is unconditional, conditional only in the ordinary sense that the explicit finite certificate is verified and the standard foundational theorems (Minkowski, class field theory, Tate duality, Kummer theory) are applied as spelled out. It does not depend on STRING-99–101, on the inequality for class-group ranks from a paper, on BSD or GRH.

For reference, the published class-group/Selmer inequality for CM curves appears in De–Majumdar–Mondal, Relative p-class groups and p-Selmer groups, arXiv:2412.13022, Theorem 2.4 (search retrieved the abstract and theorem text in this stage; not independently visually audited here). The direct proof above avoids their parity step entirely. Standard class-field and local cohomological facts are prior art. No claim of novel mathematics is made.

## 6. Handoff and acceptance gate

Files:
- string-classgroup-p5-certificate.mjs: exact search and certificate verifier; default verifies saved data, --search regenerates;
- string-classgroup-p5-certificate.json: explicit 317 generators and 316 principal ideal witnesses;
- string-classgroup-p5-independent.mjs: independent determinant-norm / rational-polynomial Hensel replay and dense rank calculation.

Replay from repository root:
    node bsd/string-classgroup-p5-certificate.mjs
    node bsd/string-classgroup-p5-independent.mjs

PASS on both; independent replay output: discriminantUpper 2736816128000, bound 10449, generators 317, determinantNorms 316, valuationChecks 4420, rank 316, nullity 1. The certificate is finite and exact. No full repository suite run. External mathematical review is welcome but no unresolved arithmetic input analogous to the earlier normalization bridge is invoked.

Acceptance accounting: zero newly covered primes relative to previously investigated prime p=5; one independent unconditional direct certificate obtained for p=5 in this line, bypassing the specific conditional route of STRING-99–101. No new residue, no class-group calculation at p=13,29,61 or another prime; no uniform bound or BSD proof. The discriminant method scales poorly as p increases and should not be sold as a uniform proof. Next: seek a similarly certified arithmetic bound at a previously uncovered prime using an efficient relative field/character descent, or finish the normalized CM/theta theorem audit for other residues. Novelty of implementation unverified.
