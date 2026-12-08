# PROOF-09 — local refinement at 13 and exact rational j decoding

## Scope

Continue PROOF-07 and PROOF-08 for the exponent multiset {3,4,13}. The four remaining (target curve, twist) pairs are (864a1,2), (864b1,-6), (864c1,2), (864c1,-6). Their survival is a necessary-condition calculation, not existence of rational points satisfying all conditions. No curve or twist is fully eliminated in this stage. All results about hypothetical solutions depend on the previously cited Freitas–Naskrecki–Stoll Lemma 8.2 and its symplectic refinement, plus the finite calculations.

Use U>0, V,W signed nonzero integers with pairwise coprimality and U^4+V^3=W^13. The Frey curve is E: y^2=x^3+3Vx-2U^2. The discriminant is -1728 W^13 and c4=-144 V. By quadratic twisting the isomorphism E^(d)[13] ~= F[13] can be written E[13] ~= F^(d)[13].

## 1. The prime 13 must be handled separately

For q>=5, E has good reduction if q does not divide W. If q divides W, V is a unit, c4 is a unit, and the displayed model is minimal with multiplicative reduction. The target F^(d) has good reduction at 13, since F has conductor 864 and d is prime to 13.

At p=13 use the standard local description of E[p] over Q_p:
- Good ordinary: the connected-etale sequence has a one-dimensional unramified quotient; arithmetic Frobenius acts on it as the nonzero root a_p modulo p of X^2-a_p X+p. Its inertia characters on the semisimplification are the cyclotomic character and 1, distinct for p=13. Thus the unramified quotient is intrinsic to the Galois module.
- Multiplicative: the Tate curve description gives the corresponding quotient with Frobenius +1 for split or -1 for nonsplit reduction.
- Good supersingular: the mod-p inertia representation is irreducible over F_p (fundamental character of niveau 2); it is incompatible with either of the preceding types. For p=13 a good reduction trace divisible by 13 must equal zero by Hasse.

Consequently isomorphic Galois modules must have the same ordinary quotient scalar (if ordinary/multiplicative), or both must be supersingular. In particular at p=13 the necessary comparison may be implemented by the ordinary point-count trace, the nodal splitting sign, or zero in the good supersingular case. This is NOT a claim that the full mod-13 representation is unramified at 13. The condition is necessary only: it does not compare the extension class in the ordinary case or the symplectic type.

References for standard local structure:
- Ribet and Stein, Lectures on Serre's Conjectures, sec. 2.4, https://wstein.org/papers/serre/ribet-stein.pdf (Tate curve, semistable representations).
- Lectures on Modular Forms and Galois Representations, proposition on local behavior of rho_E,l, https://studylib.net/doc/7941673/lectures-on-modular-forms-and-galois-representations (ordinary connected-etale sequence and supersingular inertia).
- Calegari, Almost rational torsion points on elliptic curves, https://www.math.uchicago.edu/~fcale/papers/Almost.pdf (ordinary and multiplicative inertia; supersingular irreducibility).
- Target equations: https://www.lmfdb.org/EllipticCurve/Q/864a1/ and the corresponding Cremona-label pages for 864b1 and 864c1.

Enumerate u,v in F_13, set s=u^4+v^3, and require at most one of u,v,s to vanish. Fermat's little theorem gives W mod13 = s. Point-counting on E and the twisted target (independent verifier counts actual points rather than multiplying a target trace by a character) yields exactly the following classes:

| F,d | quotient scalar or supersingular | u mod13 | v mod13 | W mod13 | j/1728 mod13 | j mod13 |
|---|---|---|---|---|---|---|
| 864a1,2 | supersingular | 4,6,7,9 | 4,10,12 | 8 | 8 | 5 |
| 864b1,-6 | 3 | 4,6,7,9 | 7,8,11 | 1 | 5 | 8 |
| 864c1,2 | -1 | 1,5,8,12 | 2,5,6 | 9 | 11 | 2 |
| 864c1,-6 | -1 | 1,5,8,12 | 2,5,6 | 9 | 11 | 2 |

All classes are cartesian products in the u,v columns; 12 per twist, 48 twist-associated classes (36 distinct triples). Every surviving triple is all-unit, so gcd(U V W,13)=1 for any hypothetical solution. This adds three forbidden zero-coordinate branches to the Stage 08 list for distinct primes. No additive reduction case was omitted because the Frey model at 13 is good or multiplicative as argued above.

The independent verifier also checks the equation modulo 169 with all lifts u+13i,v+13j (0<=i,j<13). For each triple, W^13 mod169 is independent of the lift of W by the binomial theorem; there are exactly 13 successful u,v lifts (624 twist-associated lift pairs total). This checks equation compatibility, not the full p-adic representation. Since the derivative in v is 3v^2, a unit at 13, the original equation itself can be lifted by Hensel with U,W fixed at suitable representatives. No contradiction at 13 has been shown for any survivor.

## 2. Exact rational j reconstruction

The Frey invariants give j=1728 V^3/W^13. Let r=j/1728=n/d be in lowest terms with d>0, n nonzero and n!=d. Pairwise coprimality gives gcd(V^3,W^13)=1, so |n|=|V|^3, d=|W|^13, and |d-n|=U^4.

Conversely, suppose these three positive integers are respectively an exact cube, thirteenth power, and fourth power. Write B=|n|^(1/3)>0, C=d^(1/13)>0, U=|d-n|^(1/4)>0, using exact integer roots. Put epsilon=sign(d-n), W=epsilon C, V=epsilon sign(n) B. Then V^3=epsilon n and W^13=epsilon d, so U^4+V^3=W^13. The pairwise gcds are one because n,d are coprime and gcd(n,d-n)=gcd(d,d-n)=1. This establishes equivalence, including signs, between nondegenerate rationals passing the three tests and primitive signed solutions. A positive U fixes its sign. The three possible sign/orientation cases give the three inequivalent positive exponent arrangements of {3,4,13}; the fourth sign case V>0,W<0 is impossible. No search limit is used in this equivalence.

The same proof works with any positive odd exponent in place of 13; the implementation exposes that parameter for synthetic positive control tests (not Beal counterexamples). This is only an exact arithmetic criterion for a given rational j, not an effective global bound or rational-point enumeration.

The three target curves themselves have j=-216,-13824,1536 respectively (unchanged by twisting). Their reduced ratios are -1/8,-8/1,8/9: the first and third denominators are not thirteenth powers; in the second, d-n=9 is not a fourth power. Therefore these three known j-values cannot come from a primitive nontrivial solution, even if a rational point on a modular twist maps to one of them. Other rational points remain unclassified.

## 3. Rational-point sieve

For each of the 44 primes 5<=q<=199, enumerate every pair (u,v) in F_q^2 satisfying the thirteenth-power residue condition on s=u^4+v^3 and at most one zero coordinate among u,v,s. Count u directly, rather than distinct squares u^2. Apply the necessary trace comparison from PROOF-07 when q!=13 and the local criterion above at 13. Project compatible pairs to r mod q=v^3/s if s!=0, and the projective pole if s=0. Each surviving target/twist pair has its own allowed projective ratio set. The pole is correct because primitive solutions with s=0 have v nonzero and hence no cancellation in the reduced ratio.

A proposed rational j can be tested by reducing j/1728 to n/d and computing r mod q (or a pole when q divides d). A single incompatible prime excludes that target/twist combination for this j. The same candidate pair must pass all primes. Passing is not sufficient for a rational point or a Galois module isomorphism. The exact reconstruction test of Section 2 is independently sufficient for a primitive signed integer solution, whether or not a supplied modular parametrization is correct; verify the equality directly if it ever passes with exponent 13.

The generator and separate verifier enumerated 518448 eligible (u,v) profiles across 44 primes, verified 176 target traces and 176 allowed ratio sets. No ratio set is empty for any survivor at a tested prime. The verifier used independent finite-field point counts (frequency tables), direct twisted models, independent modular powers and division, and separate good-ordinary/supersingular/multiplicative logic at 13. There are also 124884 reduced-fraction tests with an independent exact power table oracle and 27 positive controls (including synthetic cases for odd exponent 1). The three actual target j values fail exact reconstruction. No new counterexample is claimed.

## 4. Global boundary

The remaining work is to determine the relevant rational points of X_F(13) for the three target curves, respecting the twist and local constraints, or prove that none of their j-values passes the exact arithmetic criterion. Fisher's *On families of 13-congruent elliptic curves* provides explicit equations and Magma formula files: https://www.dpmms.cam.ac.uk/~taf1000/papers/congr13.html . These equations give a concrete route to the next stage; having equations and known rational points is not completeness. The Freitas–Naskrecki–Stoll paper, section 9, also describes a route through X_1(13) twists over degree-14 fields, with difficult descent computations. No equation import or rational-point classification has been executed in this stage. No GRH or abc assumption is used, no formal Lean proof or peer review. No research priority claim.
