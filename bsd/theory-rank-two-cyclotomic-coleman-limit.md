# BSD — ordinary cyclotomic relative norms, Coleman limit, and a leading-unit obstruction

Continuation of ad36546c and the relative Heegner-index work at 1b2983c7. The actual branch head at the start of this turn was dae4e0c918fb35959cf8b29b34a4ea281d62ff73; retain the parallel independent PARI/GP cross-check in paper/bsd-rank2-e34-e210-crosscheck.md and its script. That report records q_5=1+O(5^10) for E34 and q_13=16+O(13^6) for E210 and numerical real values consistent with 1 and 16. We did not independently rerun PARI in this turn. These are finite checks, not exact equality theorems.

This note concerns the ORDINARY CYCLOTOMIC tower of Q, distinct from the anticyclotomic tower over F. It gives an exact relation between the normalized complex leading-term ratios and the ordinary p-adic series. It then proves that even the complete sequence of such norms fails to determine the augmentation unit, within integral power series satisfying the same order and functional-equation symmetry. This is a limitation of a particular proof strategy, not an obstruction to BSD or a counterexample involving elliptic L-functions.

## 1. Hypotheses, notation, and source scope

For E34 at p=5 (and E210 at p=13), previous exact arithmetic certificates established:
* E/Q has algebraic and complex rank two, globally minimal short model, good ordinary reduction, and the canonical Neron-normalized trivial-Teichmueller p-adic series F(T)=T^2 U(T) with U in Z_p[[T]]^*.
* E(Q_n)=E(Q) for every degree p^n finite ordinary cyclotomic layer Q_n (4febbe72); every nontrivial finite-order cyclotomic complex twist has nonzero central value, by interpolation and the unit power series. Thus analytic rank is two throughout the tower.
* In the known integral symbol construction at c7990147 the raw plus symbols B are sixteen times the Fourier-integral symbol normalized by the full real Neron period Omega. No global Mordell-Weil index enters the RELATIVE regulator ratio, since the actual group of points is unchanged.

Use gamma=1+p and T=gamma-1. Let alpha be the p-adic unit root of X^2-a_p X+p. For a finite-order character chi of exact order p^n on Gamma (extended trivially on the Teichmueller group), its primitive Dirichlet conductor is f_n=p^(n+1). The ordinary interpolation and Birch-Stevens identity with the same period normalization read
   F(chi(gamma)-1)=alpha^(-(n+1))*B_chi/16,
   B_chi/16=tau(chi)*L(E,chi^(-1),1)/Omega,
where B_chi is the finite sum of raw plus symbols weighted by chi. Inversion of the character throughout is an equivalent convention and has no effect on a product over all primitive characters. The lower-level symbol term in the ordinary regularization disappears on a primitive character of conductor f_n. For the actual formula see the Math 258 notes, Modular symbols (continued), February 7 2019, Theorem 2.4 (PDF page index 4 visually inspected this turn), https://bpb-us-e1.wpmucdn.com/sites/harvard.edu/dist/a/189/files/2023/01/MODULAR-SYMBOLS-CONTINUED.pdf . The norm operator below is the multiplicative-formal-group specialization of the usual Coleman norm, see Bley–Hofer, Construction of elliptic p-units, Proposition 3.8, p.15, https://www.math.lmu.de/~bley/ImagSolRank2.pdf (PDF index 14 visually inspected). We prove the norm properties needed below directly; no novel general theorem on Coleman series is claimed.

## 2. Exact adjacent relative quotient

Let m=p^n, d_n=phi(p^n), and let L_n^* denote the first nonzero Taylor coefficient of the Hasse–Weil function over Q_n at 1. Define the real quotient in the usual field-relative height convention by
   Q_n=L_n^* sqrt(disc(Q_n))/(Omega^(p^n) Reg_rel(Q_n)).
Here Reg_rel is the regulator using the height pairing scaled by the degree p^n relative to the rational base. Since the free Mordell–Weil group is unchanged and of rank two, Reg_rel(Q_n)=p^(2n) Reg_Q. The real period is Omega at each embedding: at the ramified prime p the original model has good reduction, and at other places the extension is unramified, so the chosen global minimal differential remains minimal. Alternatively this displayed formula explicitly defines our quotient, without a BSD assertion.

The quotient of the leading coefficients L_n^*/L_(n-1)^* is the product of L(E,chi,1) over exact-order-p^n characters, by Artin factorization. The conductor-discriminant formula gives disc(Q_n)/disc(Q_(n-1))=f_n^d_n. The complex Gauss sum pair identity tau(chi)tau(chi^-1)=chi(-1) f_n=f_n applies to all these characters, and none is self-inverse because p is odd. Hence the product of the Gauss sums is f_n^(d_n/2) with positive sign. Together with the regulator ratio p^2 and the period ratio Omega^d_n, this proves
   Q_n/Q_(n-1) = p^(-2) prod_{ord chi=p^n}(B_chi/16).
The product is the rational norm of the cyclotomic polynomial value obtained from the finite rational symbol sum. It is positive since complex conjugates of B_chi pair, and none vanishes.

Now set K_n=Q_p(zeta_{p^n}), and evaluate F at T=zeta-1. The interpolation identity gives B_chi/16=alpha^(n+1) F(zeta-1) after embedding the algebraic value into Qbar_p. Multiplying over all primitive roots (all conjugates) and using N_{K_n/Q_p}(zeta-1)=p (d_n even) yields the EXACT identity in Q_p:
   r_n := Q_n/Q_(n-1)
        = alpha^((n+1)d_n) * N_{K_n/Q_p}(U(zeta_{p^n}-1)).
The left side is already rational by the complex-symbol calculation. We do not give Q_0 itself a p-adic realization. Since U has integral coefficients and unit constant, its value at zeta-1 is a unit. The cyclotomic local norm group is p^Z*(1+p^n Z_p) (see the local class field theory blueprint https://kbuzzard.github.io/ClassFieldTheory/blueprint/sect0003.html, theorem on the norm group, actual HTML consulted). Thus its unit norms are 1 mod p^n. Euler's theorem also gives alpha^d_n=1 mod p^n. Therefore r_n belongs to 1+p^n Z_p. The cumulative rational ratios u_n=Q_n/Q_0=prod_{k=1}^n r_k converge to a p-adic unit u_infty in 1+p Z_p, with u_infty/u_n=1 mod p^(n+1). This is a relation for the relative quantities only, not a rank-two p-adic BSD identity.

## 3. Compute the limit using the Coleman norm

Put X=1+T, and let N denote the Coleman norm on R=Z_p[[T]]^*, characterized by
   (N h)(X^p-1)=prod_{omega^p=1} h(omega X-1).
One construction is the algebra norm on the rank-p finite free extension Z_p[[S]] -> Z_p[[T]], S=(1+T)^p-1 (Weierstrass division in T by the monic degree-p relation). Identify the source power-series variable S with T after taking the norm. In the mod-p extension, S=T^p, so the norm is the p-th power and the trace is zero. It follows that N h = h mod p (over F_p), and for h=1+p^j b, j>=1, N h=1 mod p^(j+1) by the determinant expansion and divisibility of the trace by p. These also follow from the cited Proposition 3.8. By multiplicativity, N^(n+1) h / N^n h =1 mod p^(n+1), inductively. Thus N^n h converges p-adically in R to a unit h^Col with N h^Col=h^Col; continuity follows from the same congruences. No extra analytic assumption on h is needed.

Iteration at T=0 gives
   (N^n U)(0)=prod_{zeta^{p^n}=1} U(zeta-1)
             = U(0) prod_{k=1}^n N_{K_k/Q_p}(U(zeta_{p^k}-1)).
This follows directly by iterating the displayed defining product, including the trivial root. Consequently, with A_n=sum_{k=1}^n (k+1)d_k,
   u_n=alpha^A_n * (N^n U)(0)/U(0).
Here A_n=(n+1)p^n-1-(p^n-1)/(p-1); each A_n is divisible by p-1 and A_n tends p-adically to -(p-2)/(p-1). Writing <alpha> for the principal-unit part of alpha, ordinary p-adic exponentiation on 1+p Z_p gives the exact limit formula
   u_infty=<alpha>^(-(p-2)/(p-1)) * U^Col(0)/U(0).
In particular for p=5 the exponent is -3/4. This computes the relative limit in terms of a specific Coleman norm-fixed series; it does not identify U^Col(0) with an archimedean determinant. The missing scalar is now explicit, rather than silently discarded.

## 4. A unit ambiguity preserving every relative norm

For any a in Z_p^*, define a symmetric integral unit
   g_a(T)=X^((1-a)/2)*(X^a-1)/(X-1), X=1+T.
Because p is odd the exponents belong to Z_p, and the binomial series defining X^b has integral coefficients for every b in Z_p. The quotient is integral with constant a. Thus g_a is a unit and g_a(0)=a. The substitution X->X^-1 fixes g_a by direct cancellation; hence multiplication by g_a preserves any fixed functional-equation identity F(T)=w(X) F(X^-1-1) where w is unchanged. For primitive p^k-th roots, g_a(zeta-1)=zeta^((1-a)/2)*(zeta^a-1)/(zeta-1), using reduction of the p-adic exponents modulo p^k. Raising to the a-th power permutes the primitive roots. The product of all primitive roots is 1. Therefore
   N_{K_k/Q_p} g_a(zeta-1) = 1 for every k>=1.
Equivalently N g_a=g_a: for the numerator and denominator use prod_{omega^p=1}(omega X-1)=X^p-1, and multiplication by a permutes omega. The monomial factor is likewise fixed. These identities can first be verified for positive odd integers a prime to p, and extended by continuity of binomial powers to all Z_p^*. The exact primitive norm argument already works directly for arbitrary a.

It follows that replacing U by U*g_a preserves r_n for ALL n, the characteristic ideal (T^2), the order of the zero, and the functional equation just described, while changing the leading coefficient from U(0) to a U(0). Thus even the complete relative norm sequence does not determine the leading coefficient, even with those formal constraints imposed. This is stronger than the ambiguity of an arbitrary characteristic ideal generator: it preserves every individual primitive norm, not just valuations and squareclasses.

There is also a finite-interpolation refinement. If a=1 mod p^N, then for every nontrivial root of order dividing p^N, g_a(zeta-1)=1 exactly. Multiplication by g_a therefore preserves all values F(zeta-1) up to level N, including the zero at the trivial character. It preserves the entire pushforward into Z_p[Gamma/Gamma^(p^N)], since that ring embeds into its semisimple Q_p-algebra and evaluation at all characters is injective there. Nevertheless its leading coefficient is multiplied by a, which can differ from 1. Taking a=1+2p^N, a positive odd integer, gives an explicit example. This does not contradict determination of the full modular form by ALL individual twisted values: the modification generally changes those values above level N. Nor do we assert that F*g_a is itself an elliptic L-function. These are formal unit modifications demonstrating exactly the information lost by retaining only norms and finitely many interpolation layers. They are NOT counterexamples to the BSD comparison.

Under the Coleman formula both U(0) and U^Col(0) acquire the same factor a, so the ratio and the relative limit remain unchanged. In particular a theorem identifying just u_infty cannot establish q_p=q_infty without new input fixing the common scalar. The ordinary main conjecture, the exact tower rank and primary Sha statements, and this whole relative norm calculation do not determine that scalar.

## 5. Exact computation and replay

The previous interrupted turn executed rank-two-cyclotomic-relative-norm-check.mjs for E34 at p=5, but its blob was not yet attached to the branch head. The existing verified blob 00885994a14e3b65724588170a507efd3b240d81 is included in this commit. It uses the previously certified 48-coordinate level-32 Manin vector, the primitive quadratic twist sum with disc 136, and exact integer Bareiss determinants of multiplication by the raw symbol polynomial in Z[X]/Phi_{5^n}. In the exact rational result it divides the raw norm by 16^d_n*25, as proved in Section 2. It checked the unit and congruence at n=1,2,3. There were 621 cached symbol evaluations, with matrix dimensions 4,20,100. Results:
   r_1=121
   r_2=22465352338736884201
   r_3=4798167717350610667711611307427068284905937460395356622211336871489726927213088857067851577545997588559107111192202759407684661251745123920001
All three denominators were one. The cumulative ratios at these levels are respectively 21 mod25, 71 mod125, 196 mod625. Each is a certified residue of u_infty because the next level gives the stated precision bound. In particular u_infty=196 mod625. These are EXACT relative results, not absolute q_infty values. The large finite determinants were already executed in the previous turn and are not claimed to have been rerun now.

The new rank-two-coleman-norm-obstruction-check.mjs executes exact Bareiss norm calculations for the formal symmetric units g_a with a=3,7,11,251 and n=1,2,3. It verifies all twelve norms equal one, inversion symmetry, and for a=251=1+2*125 the primitive values are identically one in the cyclotomic quotient rings through level three. This verifies the algebraic example, not numerical L-function values or a general theorem via finite testing.

## 6. Handoff and limits

- Preserved the parallel PARI/GP report and recovered the already executed relative norm script from the previous interrupted stage.
- Derived exact adjacent and cumulative ordinary cyclotomic real/p-adic norm identities, the Coleman limit formula, and the all-level symmetric-unit ambiguity with arbitrary leading constant; verified twelve exact formal cyclotomic unit norms.
- Sources: actual Birch-Stevens and Coleman norm PDF pages inspected; local norm group checked in HTML. No full literature priority audit, independent rerun of the prior PARI/GP calculation, full repository suite, or proof-assistant verification.
- The result is a precise obstruction to the relative-product approach. It does NOT prove that actual L-functions admit arbitrary modifications, prove rationality of the base real coefficient, or prove exact q_p=q_infty. No general rank-two converse or BSD proof. No novelty or priority claim.
- Research decision: stop trying to recover the base coefficient solely from relative leading-term norms. The next genuinely distinct task is a common normalized arithmetic zeta element or a real reciprocity law that fixes the augmentation scalar, rather than more relative-tower calculations.
