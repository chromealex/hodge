# PROOF-AR01 — variable-exponent descent: obstruction to fixed rational maps

## Research reset and scope

Start the alternative research series after F68. The objective is a descent on primitive additive triples with variable perfect-power exponents, not another upper-bound conjecture or signature enumeration. This note proves a precise obstruction to one natural proposed descent architecture: a fixed rational map on the ratio of two terms, whose power preservation is justified only by finite local power conditions. The result is not an impossibility theorem for descent on actual Beal solutions. It does not show that no rational map could preserve the hypothetical global solution set; such a claim would be vacuous if Beal holds. No Beal signature is excluded. We do not assert novelty relative to all the literature.

## 1. Exponent-free state and the necessary descent condition

For positive integer n>1 define G(n)=gcd of its positive prime valuations; put G(1)=infinity. Then n is a perfect power of some exponent at least 3 exactly when G(n)>=3. For coprime positive X,Y,Z with X+Y=Z, the Beal condition is min(G(X),G(Y),G(Z))>=3.

The state of a primitive signed additive triple, up to simultaneous sign and reordering, can be encoded by t=X/Z in Q minus {0,1}. Conversely write t=u/v with coprime integers u,v, v>0. The three absolute terms are |u|,|v-u|,v; after reordering the two smaller sum to the largest. They are pairwise coprime. Define H(t)=max(|u|,|v-u|,v), the maximum term. A map f would give a descent if it sent every relevant hypothetical counterexample to another counterexample with H(f(t))<H(t). The minimal-height argument is then immediate by well-ordering. Exponents are not required to remain fixed.

For this stage examine fixed nonconstant rational maps f in Q(t), independent of the input exponents or prime support. The following theorem concerns a strictly larger class of inputs than actual solutions.

## 2. Finite-local robustness obstruction: statement

Fix any three distinct odd primes p,q,r>=5 and any finite set T of rational primes. For every fixed nonconstant f in Q(t), one of the following holds:

(A) f permutes the three punctures {0,1,infinity} by a degree-one map. It merely permutes the absolute triple, hence H(f(t))=H(t).

(B) There are arbitrarily large pairwise coprime positive integer bases a,b>1, with X=a^p, Y=b^q, Z=X+Y, for which Z is an exact rth power in Z_l at every l in T, and at one or two further chosen odd primes, but the primitive triple attached to f(X/Z) has a term of depth G equal to 1 or 2. The input Z can be required not to be a global rth power. In fact there are also positive pairwise coprime integer a,b,c realizing the input equation a^p+b^q=c^r to arbitrary prescribed finite precision at all these tested primes.

The extra primes detecting output failure can be chosen outside any prescribed finite set. The theorem does not impose global perfect-power equality on the input third term; that is the crucial missing hypothesis. It disproves a preservation argument relying only on membership in this finite-local enlargement, not preservation on the unknown actual counterexample set.

## 3. Geometric dichotomy by Riemann-Hurwitz

Over the algebraic closure, let d=deg f, and let B={0,1,infinity}. At a point P above B let e_P be the ramification index. The union f^(-1)(B) has total multiplicity 3d. If n denotes its number of distinct points, its contribution to total ramification is 3d-n. Riemann-Hurwitz for P^1 gives 3d-n<=2d-2, hence n>=d+2.

Suppose every P in f^(-1)(B) outside B has e_P>=3. Let b be the number of points of B in f^(-1)(B); b<=3. Then

 3d >= 3*(n-b)+b = 3n-2b >= 3*(d+2)-6 = 3d.

All inequalities are equalities. Consequently:
 - all three boundary points map into B and are unramified;
 - every other preimage of B has ramification index exactly 3;
 - there is no ramification outside the three fibres;
 - n=d+2.

The ramification identity is precisely that for a self-cover of the orbifold with weights 3 at 0,1,infinity and 1 elsewhere. For d>1 this is the familiar (3,3,3) Lattes setting. See J. Milnor, On Lattes Maps, Corollary 4.8 and the orbifold characterization in Theorem 4.1, and F. Pakovich, On Generalized Lattes Maps. We do not need the classification to prove the arithmetic obstruction. The geometric count was derived above.

For each of the three target fibres let b_i denote its number of boundary preimages. Since their multiplicities are one and all remaining multiplicities are three, d=b_i mod 3 and sum b_i=3. Thus there are only two possibilities:
 - d=1 mod 3: b_i=1 in every fibre;
 - d=0 mod 3: all three boundary points lie in a single fibre.
No degree 2 mod 3 is possible under the assumption.

If d=1 and this assumption holds, f permutes B. These six maps are t,1-t,1/t,1/(1-t),t/(t-1),(t-1)/t; their action on |u|,|v-u|,v is a permutation after reduction, so their height is exactly unchanged.

If the assumption fails, there is an interior (nonboundary) preimage of B of index 1 or 2. These geometric cases exhaust all rational maps. The count does not assume any global solution exists.

## 4. Realize the ramification as exact prime valuations, for a FIXED signature

We need two elementary facts.

First, a nonconstant integer polynomial has infinitely many prime divisors of its nonzero values (Schur). For completeness, if all such primes belonged to finite S, take a with F(a)!=0 and choose a nonzero integer step F(a)*M, where M is a multiple of all primes in S. Then F(a+F(a)*M*n)/F(a) is an integer congruent to 1 modulo every prime in S. It is an unbounded nonconstant polynomial in n, so some value has absolute value >1, forcing a prime divisor outside S. Contradiction.

Second, fix an algebraic interior preimage alpha of a point of B. It is finite and alpha!=0,1. To arrange the prescribed signature, take the number field generated by alpha, a pth root of alpha, and a qth root of 1-alpha. Choose a primitive element and an integer polynomial proportional to its minimal polynomial. By Schur, infinitely many primes divide its values; discard the finitely many dividing its leading coefficient, discriminant, the denominators of the expressions for the chosen generators, the norms of alpha and 1-alpha, the exponents p,q,r, and the finitely many bad-reduction primes for the rational map and its local factors. Also discard 2 and any prescribed finite set. At any remaining such prime l the primitive-element polynomial has a simple root modulo l, which lifts by Hensel to Q_l. Evaluating the expressions for the generators gives an embedding of the number field into Q_l and in particular a lift alpha_l and unit roots of alpha_l and 1-alpha_l. The factors discarded ensure these values are units. This is the degree-one-prime argument; no effective prime bound is asserted.

Choose t_l=alpha_l+l (or any sufficiently controlled offset with v_l(t_l-alpha_l)=1). Both t_l and 1-t_l are units and are exact pth and qth powers in Z_l, respectively, by Hensel at the embedded unit roots, since l does not divide p or q. Set X_l=t_l,Y_l=1-t_l,Z_l=1. These satisfy the local input equation exactly, with the fixed p,q,r. For the output use the local target coordinate f, 1-f, or 1/f as appropriate. Away from the finitely many discarded primes this coordinate is (t-alpha_l)^e times an l-adic unit near alpha_l, where e=e_alpha. This follows by factoring out the multiplicity over the number field and excluding primes where the remaining factor is not a unit at alpha. Thus the output coordinate has valuation exactly e at t_l. In the primitive integer triple associated to a rational input, a positive valuation of one of these three local coordinates is exactly the valuation of the corresponding output term, because the other two terms are units. All these conditions persist in a sufficiently small l-adic neighborhood of the chosen local input.

For a boundary preimage choose any odd prime outside the finite bad set and not dividing pqr. At t near 0 take X_l=l^p,Y_l=1-l^p,Z_l=1. At t near 1 take Y_l=l^q,X_l=1-l^q,Z_l=1. At infinity take X_l=1,Z_l=l^r,Y_l=l^r-1. These are exact local power triples: the other unit terms are near 1 or -1, and Hensel supplies the necessary roots since all three exponents are odd and l does not divide them. The input boundary coordinate has valuation exactly p,q,r respectively. If the boundary point is unramified above a target of B, the corresponding output coordinate has exactly that same valuation at every sufficiently close input, again away from finitely many bad primes. The primes at different preimages can be chosen distinct.

## 5. Arithmetic failure in every nonpermutation case

Case I: there exists an interior preimage of index e=1 or 2. Section 4 forces the corresponding output term to have valuation e at a selected prime. Its G divides e and is therefore at most 2.

Case II: all interior preimages have index three, d>1 and d=1 mod 3. Every target fibre contains a single unramified boundary point and at least one triple interior preimage (since d>=4). Pick any one target fibre. Apply the interior construction at a prime l to obtain valuation 3 of its output term, and the boundary construction at a distinct prime l' to obtain valuation p, q, or r of the SAME output term. Since the fixed exponents are distinct primes >=5, gcd(3,p)=gcd(3,q)=gcd(3,r)=1. Hence G=1 for that output term, once the two local conditions are combined.

Case III: all interior preimages have index three, d=0 mod 3. The same target fibre contains all three unramified boundary points. Use two different boundary points and distinct primes to force two distinct exponents among p,q,r as valuations of the SAME output term. Their gcd is 1. Again G=1.

This step illustrates why preserving the property 'every nonzero valuation is at least 3' (the powerful-integer condition) is insufficient. Individual valuations 3 and 7 are both >=3 but cannot come from the same perfect power of exponent >=3.

## 6. Global CRT assembly and explicit nonpower

At the one or two detecting odd primes the preceding constructions give exact local input triples of pth,qth,rth powers, with at most one base divisible by the prime. Take sufficiently high precision so that the required output valuation persists. At each additional prime in T (chosen distinct from the detecting primes), choose an exact primitive local input triple if desired: take a_l=l^h, b_l=1 and obtain c_l^r=1+l^(ph) by Hensel for ph>2*v_l(r). Thus we can satisfy the local power conditions at any finite list of primes, not just the detecting places.

To guarantee a global non-solution choose a further odd prime s outside all the chosen primes and not dividing pqr. At s impose b=1 mod s^2 and a^p=-1+s mod s^2, which has a unit root near -1 by Hensel because p is odd and s does not divide p. This forces v_s(a^p+b^q)=1, so that the third term is NOT an rth power in the integers. This condition is not imposed at any tested prime where the local rth power condition is required.

Choose positive integer a approximating all the local a-roots, then b approximating all local b-roots with b=1 modulo every prime dividing a outside the selected moduli. All these additional congruences are compatible by CRT; at the selected primes no two roots were both nonunits. Therefore gcd(a,b)=1. Choose a,b>1 and arbitrarily large by increasing within their arithmetic progressions. Set X=a^p,Y=b^q,Z=X+Y, so the global additive equation is exact and the triple primitive. At the tested primes Z remains a local rth power, because the rth-power subgroup of Q_l^* is open; explicitly choose sufficiently close approximation to the exact nonzero local Z_l so that Z/Z_l is an rth power near 1. Approximation preserves the detecting output valuations. The finitely many input ratios mapped into {0,1,infinity} can be avoided by varying b with a fixed.

Choose c by CRT approximating the local rth roots at the tested primes and c=1 modulo other primes dividing ab, to make the three bases pairwise coprime. This provides the stated arbitrarily accurate congruence, not an actual Beal solution. The extra prime s proves the exact integer equality is impossible for this input. This completes the theorem.

The executable fixtures use the simpler special nonpower certificate a=b=1 mod 4, so Z=2 mod 4, rather than the extra prime s construction. They require the tested local conditions only at 13 and/or 17, not at 2. The general construction above can include 2 among the tested primes and use the fresh odd prime instead.

## 7. A second independent obstruction: fixed-map height growth

Even if one somehow proved preservation on actual solutions using global information, a fixed map of degree d>1 cannot decrease height for arbitrarily large rational inputs. Here is the elementary bound. Write f=[F:G] with coprime integral homogeneous binary forms of degree d without a common projective zero. On the compact real set max(|x|,|z|)=1, max(|F|,|G|) has a positive minimum c. Thus at coprime integers x,z it is at least c*max(|x|,|z|)^d.

The homogeneous resultant identities give a nonzero integer B with B*x^j and B*z^j in the ideal (F,G) for a sufficiently large j (clear denominators after homogeneous Bezout identities). Thus gcd(F(x,z),G(x,z)) divides B since gcd(x,z)=1. After primitive reduction, log max(|numerator|,|denominator|) of f(t) is at least d times the corresponding log height of t minus a constant depending only on f. The height H of our triple differs from max(|numerator|,|denominator|) by at most factor 2. Therefore

 H(f(t)) >= c_f*H(t)^d

for some c_f>0 independent of t, away from degenerate images. This is the standard height functoriality for morphisms of P^1, derived here from elementary bounds.

In particular any finite collection of fixed rational maps of degrees >=2 fails to decrease height beyond a fixed threshold. A degree-one map permuting B preserves height exactly; degree-one maps not permuting B are covered by the local robustness obstruction. None of this rules out a degree-one map selected using global arithmetic data, a map depending on the exponents/prime support, a multivalued inverse branch of a rational map, a map on a higher-dimensional state, or an arithmetic descent using actual perfect-power extraction. Those are genuinely different research directions.

## 8. Explicit model of the exceptional geometric family

The degree-four rational function

 f(t)=(t-1)*(t+1)^3/(2t-1)^3

has f(t)-1=t*(t-2)^3/(2t-1)^3. Its three fibres over B have one boundary point of index 1 and one interior point of index 3 each. Its boundary action is 0->1,1->0,infinity->infinity. It is a standard type of (3,3,3) Lattes example; the fibre multiplicities can be checked directly, independently of any classification.

In the numerator fibre use the triple preimage t=-1 at prime 13 and the simple boundary point t=1 at prime 17. With signature (p,q,r)=(5,7,11), set local t=12=-1+13 at 13 and t=1-17^7 at 17, Z_l=1 at both places. The input local powers exist by the unit power-map/Hensel criterion (exponents coprime to l*(l-1)). The numerator of the primitive output has valuations 3 at 13 and 7 at 17, so its G=1. No common exponent survives despite the triple ramification. This is not a Beal counterexample; the input has only two global perfect powers and its third term is forced to have v2=1 in the fixtures.

## 9. Executed tests and limits

verifyAR01.mjs executed in the JS tool runtime:
 - 12 explicit exact primitive additive non-solutions with fixed signature (5,7,11), three precision choices and four maps t^2,t^3,t/(t+1),f(t) above;
 - 15 exact output valuation checks, including the two-prime 3 and 7 depth destruction in all three Lattes fixtures;
 - 1101 exact polynomial identities for the degree-four example;
 - 6606 checks of invariance of the primitive absolute triple under the six boundary permutations;
 - 133 fibre-count configurations consistent with the congruence d=b_i mod 3, d<=100.

All passed. The general theorem uses Riemann-Hurwitz, Schur's elementary prime argument, Hensel and CRT; the finite tests are illustrative exact regressions, not its proof. The actual tests use mod4 to exclude a global rth power and do not test the arbitrary additional-prime construction or height theorem. No standalone Node/CAS run. No claim that this exact no-go observation is new in the literature; Riemann-Hurwitz and Lattes theory are classical. No full proof or new signature. Mac BNF untouched.

Reproduce: node beal-search/verifyAR01.mjs

## 10. AR02 — a different state space, not another rational-map search

The fixed univariate rational-map descent with local preservation is now a precisely bounded approach. Do not spend the next stages enumerating more such maps. Instead examine descent with actual root extraction as part of the state: (X,Y,Z,G(X),G(Y),G(Z), prime supports), or inverse rational correspondences whose inverse branch exists because of GLOBAL power extraction. A promising concrete question is whether an inverse branch of an explicit rational map can be proved rational from the complete perfect-power state, while strictly lowering height. The forward-map height theorem cannot obstruct that inverse mechanism. This is a research target, not a constructed descent. Any proposed branch must prove rationality, primitivity, depth >=3 for each output term, and strict height decrease without assuming the conjecture.

References: J. Milnor, On Lattes Maps, https://people.math.harvard.edu/~demarco/Math295/Milnor_Lattes.pdf (orbifold characterization and Cor. 4.8); F. Pakovich, On Generalized Lattes Maps, https://www.math.bgu.ac.il/~pakovich/Publications/lat.pdf (standard orbifold terminology). Only source search excerpts used to identify the classical connection; the needed ramification count and arithmetic statements are derived in this note. Standard Riemann-Hurwitz, homogeneous resultant identities, Hensel lemma, CRT. No priority claim or peer review.
