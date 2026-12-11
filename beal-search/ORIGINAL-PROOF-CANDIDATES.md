# Original proof candidates — Beal research

**Initialized:** 2026-12-09. **Source snapshot:** 2b5f84395956fb92704d676a86b1c1a9eb3937cb. **Confirmed unpublished/novel theorems: none established by the current audit.**

This is the separate, accumulating research dossier requested by the project owner. It contains actual proof text, not just titles. "Original proof candidate" means a specific argument developed in this repository whose exact prior-art status remains unresolved. It never means that no mathematician has previously proved it. No result here establishes the Beal conjecture. Passing finite regression tests is not a novelty check or an independent mathematical review.

## Mandatory maintenance policy (effective AR04)

After every research stage:
1. Identify each exact new statement, with hypotheses, conclusion, proof, scope, source stage, commit and reproducibility information.
2. Search relevant literature by mathematical content and equivalent formulations, not just by the proposed name. Record searches, date and sources. Classify each result as KNOWN, DERIVED/STANDARD, PRIORITY UNRESOLVED, or independently reviewed with precise prior-art findings. Never label a theorem "unpublished" solely because a search failed to find it.
3. Append the complete proof of potentially original statements to this file (not only a link). Keep imported lemmas explicitly attributed; record corrections and withdrawals. Proof candidates relying on an unresolved external input or unverified computation must be marked accordingly.
4. Do not copy standard background, routine reformulations, conjectures, purely numerical experiments or known proofs into the candidate section as if they were novel. Maintain cross-references for transparency. Do not delete earlier proof files.
5. The stage handoff must state which entries were added, reclassified, corrected or not added, and why. If a candidate is found in the literature later, mark the entry known and move it out of the active candidate list, preserving attribution/history.
6. Continue the retrospective audit of older stages separately. Do not claim a complete historical audit until all relevant proof files and references have actually been examined.

## Initial literature screen, 2026-12-09

This is a focused public search, not an exhaustive mathematical bibliography. Search phrases included generalized Fermat + rational parametrization/pairwise coprime/weighted projective; generalized Fermat + Lattes/rational map/local-global; Campana/Darmon + orbifold + perfect powers; function-field S-unit equation + three punctures + Riemann-Hurwitz; determinantal valuation + matching + tropical determinant; Pasten + interpolation determinant + abc; generalized Fermat + norm + Selmer.

Known or related sources identified:
- Hugo Chapdelaine, *Non-abelian descent and the generalized Fermat equation*, Clay Mathematics Proceedings 8 (2009), Exercise 1 explicitly poses rationality of the affine surface for pairwise coprime p,q,r. https://www.mat.ulaval.ca/fileadmin/mat/documents/Chapdelaine/Publications/Goettingen.pdf . Henri Darmon, exposition of generalized Fermat/M-curves, also describes rationality and weighted scaling: https://www.math.mcgill.ca/darmon/pub/Articles/Expository/04.Aisenstadt-prize/paper.pdf . Thus the rationality statement and weighted action in AR02 are KNOWN; the explicit Bezout parametrization and relative-algebraic-closure consequence are elementary derivations, not novelty candidates.
- John Milnor, *On Lattes Maps*, Corollary 4.8, https://people.math.harvard.edu/~demarco/Math295/Milnor_Lattes.pdf . The (3,3,3) classification and ramification geometry used in AR01 are classical.
- Umberto Zannier, *Some remarks on the S-unit equation in function fields*, Acta Arithmetica 64 (1993), 87–98; related discussion of the six homographies on the punctured line: https://mathoverflow.net/questions/355512/the-s-unit-equation-for-functions-on-curves . The S-unit core of AR03 is known.
- Vladimir Mitankin, Masahiro Nakahara, Sam Streeter, *Semi-integral Brauer–Manin obstruction and quadric orbifold pairs*, Trans. AMS 377 (2024), 4435–4480, https://doi.org/10.1090/tran/9170 . Campana/Darmon points give an existing framework for local multiplicity conditions and local-global obstructions; see also https://arxiv.org/abs/2209.15582 . AR01 must be compared more deeply with this literature.
- Ashleigh Ratcliffe, Bogdan Grechuk, *Generalized Fermat equation: A survey of solved cases*, Expositiones Mathematicae 43 (2025), 125688, https://doi.org/10.1016/j.exmath.2025.125688 . Starting point for the retrospective signature audit, not a proof of novelty.
- Hector Pasten, *A bound related to the abc conjecture*, arXiv:2612.02284 (2026-12-01), https://arxiv.org/abs/2612.02284 ; https://arcxiv.org/abs/2612.02284 . F62–F66 adapt that construction. Full priority comparison and analytic replay remain pending.
- The tropical determinant as a min-cost assignment is standard; e.g. https://web.ma.utexas.edu/users/gdavtor/notes/tropical_notes.pdf . Do not claim the general inequality v(det) >= min(sum of entry valuations) as new.
- Hector Pasten, *Shimura curves and the abc conjecture*, J. Number Theory 254 (2024), 214–335, https://doi.org/10.1016/j.jnt.2023.07.002 . The published inputs used in F61 are not our own theorems.

The source snippets and bibliographic results above were located in this turn; no claim to have read every full paper, proved every external result, or established mathematical priority is made.

## Exclusions and retrospective queue

- AR02: rationality and weighted action known; CRT minimal lift and generic inverse obstruction elementary. AR03 sections 1–3: generalized CRT compatibility, divisibility and reduction formulas are useful notation/derived arithmetic, not presented as new theorems. Existing proofs stay in their source files.
- AR01: fixed-map height growth is classical height functoriality and not included as a novelty candidate.
- F58: standard pure-field/Selmer descent facts and exact discriminant formula require prior-art comparison; local escape statement is related to the F60 candidate. Keep pending, not certified.
- F60 sections 1–4, F67, F68: elementary/standard-input lower estimates and conditional upper-bound targets; their particular constants may merit separate comparison but do not constitute a solution. F61 is a consequence of external results, not a new abc theorem.
- All pre-F58 stages (including the specialized F52–F57 class-group certificates): **retrospective audit not completed**. Do not infer priority or independent verification from old reports. They remain in their original files and are queued for source-by-source review, including known-case comparison against the generalized Fermat survey. Some earlier computation records have not been independently replayed.
- The present dossier is deliberately provisional. It covers selected candidates from F59–F66 and AR01/AR03 after a preliminary screen, not all prior stages. Any candidate whose full hypotheses or proof fail on review must be corrected or withdrawn.

## Active candidates: full proof text follows

Each section is a repository proof draft, not a certified original theorem. The pinned references allow independent audit. Cross-references to earlier numbered sections refer to the original source numbering; omitted standard material and original regression details are accessible in that pinned source.

## Candidate AR01 — Fixed rational-map descent: failure under arbitrary finite-local power conditions

**Status:** PRIORITY UNRESOLVED — focused search found related orbifold and Lattes theory, but did not identify this exact combined finite-local obstruction. Not a claim of novelty.

**Prior-art boundary:** The geometric ramification count, height functoriality, Schur, Hensel and CRT are classical. Candidate contribution is the combination with the global gcd of output valuations for a fixed signature and arbitrary finite local constraints.

**Pinned source:** [PROOF-AR01.md](https://github.com/chromealex/hodge/blob/2b5f84395956fb92704d676a86b1c1a9eb3937cb/beal-search/PROOF-AR01.md) (blob b32c6d5f747ea96e494af4b27874c683d08dbd7a). The following proof sections are transcribed from that source, with subsection heading levels adjusted. The original source includes its test logs and limitations.

### 1. Exponent-free state and the necessary descent condition

For positive integer n>1 define G(n)=gcd of its positive prime valuations; put G(1)=infinity. Then n is a perfect power of some exponent at least 3 exactly when G(n)>=3. For coprime positive X,Y,Z with X+Y=Z, the Beal condition is min(G(X),G(Y),G(Z))>=3.

The state of a primitive signed additive triple, up to simultaneous sign and reordering, can be encoded by t=X/Z in Q minus {0,1}. Conversely write t=u/v with coprime integers u,v, v>0. The three absolute terms are |u|,|v-u|,v; after reordering the two smaller sum to the largest. They are pairwise coprime. Define H(t)=max(|u|,|v-u|,v), the maximum term. A map f would give a descent if it sent every relevant hypothetical counterexample to another counterexample with H(f(t))<H(t). The minimal-height argument is then immediate by well-ordering. Exponents are not required to remain fixed.

For this stage examine fixed nonconstant rational maps f in Q(t), independent of the input exponents or prime support. The following theorem concerns a strictly larger class of inputs than actual solutions.

### 2. Finite-local robustness obstruction: statement

Fix any three distinct odd primes p,q,r>=5 and any finite set T of rational primes. For every fixed nonconstant f in Q(t), one of the following holds:

(A) f permutes the three punctures {0,1,infinity} by a degree-one map. It merely permutes the absolute triple, hence H(f(t))=H(t).

(B) There are arbitrarily large pairwise coprime positive integer bases a,b>1, with X=a^p, Y=b^q, Z=X+Y, for which Z is an exact rth power in Z_l at every l in T, and at one or two further chosen odd primes, but the primitive triple attached to f(X/Z) has a term of depth G equal to 1 or 2. The input Z can be required not to be a global rth power. In fact there are also positive pairwise coprime integer a,b,c realizing the input equation a^p+b^q=c^r to arbitrary prescribed finite precision at all these tested primes.

The extra primes detecting output failure can be chosen outside any prescribed finite set. The theorem does not impose global perfect-power equality on the input third term; that is the crucial missing hypothesis. It disproves a preservation argument relying only on membership in this finite-local enlargement, not preservation on the unknown actual counterexample set.

### 3. Geometric dichotomy by Riemann-Hurwitz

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

### 4. Realize the ramification as exact prime valuations, for a FIXED signature

We need two elementary facts.

First, a nonconstant integer polynomial has infinitely many prime divisors of its nonzero values (Schur). For completeness, if all such primes belonged to finite S, take a with F(a)!=0 and choose a nonzero integer step F(a)*M, where M is a multiple of all primes in S. Then F(a+F(a)*M*n)/F(a) is an integer congruent to 1 modulo every prime in S. It is an unbounded nonconstant polynomial in n, so some value has absolute value >1, forcing a prime divisor outside S. Contradiction.

Second, fix an algebraic interior preimage alpha of a point of B. It is finite and alpha!=0,1. To arrange the prescribed signature, take the number field generated by alpha, a pth root of alpha, and a qth root of 1-alpha. Choose a primitive element and an integer polynomial proportional to its minimal polynomial. By Schur, infinitely many primes divide its values; discard the finitely many dividing its leading coefficient, discriminant, the denominators of the expressions for the chosen generators, the norms of alpha and 1-alpha, the exponents p,q,r, and the finitely many bad-reduction primes for the rational map and its local factors. Also discard 2 and any prescribed finite set. At any remaining such prime l the primitive-element polynomial has a simple root modulo l, which lifts by Hensel to Q_l. Evaluating the expressions for the generators gives an embedding of the number field into Q_l and in particular a lift alpha_l and unit roots of alpha_l and 1-alpha_l. The factors discarded ensure these values are units. This is the degree-one-prime argument; no effective prime bound is asserted.

Choose t_l=alpha_l+l (or any sufficiently controlled offset with v_l(t_l-alpha_l)=1). Both t_l and 1-t_l are units and are exact pth and qth powers in Z_l, respectively, by Hensel at the embedded unit roots, since l does not divide p or q. Set X_l=t_l,Y_l=1-t_l,Z_l=1. These satisfy the local input equation exactly, with the fixed p,q,r. For the output use the local target coordinate f, 1-f, or 1/f as appropriate. Away from the finitely many discarded primes this coordinate is (t-alpha_l)^e times an l-adic unit near alpha_l, where e=e_alpha. This follows by factoring out the multiplicity over the number field and excluding primes where the remaining factor is not a unit at alpha. Thus the output coordinate has valuation exactly e at t_l. In the primitive integer triple associated to a rational input, a positive valuation of one of these three local coordinates is exactly the valuation of the corresponding output term, because the other two terms are units. All these conditions persist in a sufficiently small l-adic neighborhood of the chosen local input.

For a boundary preimage choose any odd prime outside the finite bad set and not dividing pqr. At t near 0 take X_l=l^p,Y_l=1-l^p,Z_l=1. At t near 1 take Y_l=l^q,X_l=1-l^q,Z_l=1. At infinity take X_l=1,Z_l=l^r,Y_l=l^r-1. These are exact local power triples: the other unit terms are near 1 or -1, and Hensel supplies the necessary roots since all three exponents are odd and l does not divide them. The input boundary coordinate has valuation exactly p,q,r respectively. If the boundary point is unramified above a target of B, the corresponding output coordinate has exactly that same valuation at every sufficiently close input, again away from finitely many bad primes. The primes at different preimages can be chosen distinct.

### 5. Arithmetic failure in every nonpermutation case

Case I: there exists an interior preimage of index e=1 or 2. Section 4 forces the corresponding output term to have valuation e at a selected prime. Its G divides e and is therefore at most 2.

Case II: all interior preimages have index three, d>1 and d=1 mod 3. Every target fibre contains a single unramified boundary point and at least one triple interior preimage (since d>=4). Pick any one target fibre. Apply the interior construction at a prime l to obtain valuation 3 of its output term, and the boundary construction at a distinct prime l' to obtain valuation p, q, or r of the SAME output term. Since the fixed exponents are distinct primes >=5, gcd(3,p)=gcd(3,q)=gcd(3,r)=1. Hence G=1 for that output term, once the two local conditions are combined.

Case III: all interior preimages have index three, d=0 mod 3. The same target fibre contains all three unramified boundary points. Use two different boundary points and distinct primes to force two distinct exponents among p,q,r as valuations of the SAME output term. Their gcd is 1. Again G=1.

This step illustrates why preserving the property 'every nonzero valuation is at least 3' (the powerful-integer condition) is insufficient. Individual valuations 3 and 7 are both >=3 but cannot come from the same perfect power of exponent >=3.

### 6. Global CRT assembly and explicit nonpower

At the one or two detecting odd primes the preceding constructions give exact local input triples of pth,qth,rth powers, with at most one base divisible by the prime. Take sufficiently high precision so that the required output valuation persists. At each additional prime in T (chosen distinct from the detecting primes), choose an exact primitive local input triple if desired: take a_l=l^h, b_l=1 and obtain c_l^r=1+l^(ph) by Hensel for ph>2*v_l(r). Thus we can satisfy the local power conditions at any finite list of primes, not just the detecting places.

To guarantee a global non-solution choose a further odd prime s outside all the chosen primes and not dividing pqr. At s impose b=1 mod s^2 and a^p=-1+s mod s^2, which has a unit root near -1 by Hensel because p is odd and s does not divide p. This forces v_s(a^p+b^q)=1, so that the third term is NOT an rth power in the integers. This condition is not imposed at any tested prime where the local rth power condition is required.

Choose positive integer a approximating all the local a-roots, then b approximating all local b-roots with b=1 modulo every prime dividing a outside the selected moduli. All these additional congruences are compatible by CRT; at the selected primes no two roots were both nonunits. Therefore gcd(a,b)=1. Choose a,b>1 and arbitrarily large by increasing within their arithmetic progressions. Set X=a^p,Y=b^q,Z=X+Y, so the global additive equation is exact and the triple primitive. At the tested primes Z remains a local rth power, because the rth-power subgroup of Q_l^* is open; explicitly choose sufficiently close approximation to the exact nonzero local Z_l so that Z/Z_l is an rth power near 1. Approximation preserves the detecting output valuations. The finitely many input ratios mapped into {0,1,infinity} can be avoided by varying b with a fixed.

Choose c by CRT approximating the local rth roots at the tested primes and c=1 modulo other primes dividing ab, to make the three bases pairwise coprime. This provides the stated arbitrarily accurate congruence, not an actual Beal solution. The extra prime s proves the exact integer equality is impossible for this input. This completes the theorem.

The executable fixtures use the simpler special nonpower certificate a=b=1 mod 4, so Z=2 mod 4, rather than the extra prime s construction. They require the tested local conditions only at 13 and/or 17, not at 2. The general construction above can include 2 among the tested primes and use the fresh odd prime instead.

### 8. Explicit model of the exceptional geometric family

The degree-four rational function

 f(t)=(t-1)*(t+1)^3/(2t-1)^3

has f(t)-1=t*(t-2)^3/(2t-1)^3. Its three fibres over B have one boundary point of index 1 and one interior point of index 3 each. Its boundary action is 0->1,1->0,infinity->infinity. It is a standard type of (3,3,3) Lattes example; the fibre multiplicities can be checked directly, independently of any classification.

In the numerator fibre use the triple preimage t=-1 at prime 13 and the simple boundary point t=1 at prime 17. With signature (p,q,r)=(5,7,11), set local t=12=-1+13 at 13 and t=1-17^7 at 17, Z_l=1 at both places. The input local powers exist by the unit power-map/Hensel criterion (exponents coprime to l*(l-1)). The numerator of the primitive output has valuations 3 at 13 and 7 at 17, so its G=1. No common exponent survives despite the triple ramification. This is not a Beal counterexample; the input has only two global perfect powers and its third term is forced to have v2=1 in the fixtures.

---

## Candidate AR03 — Factor-splitting monomial rigidity

**Status:** PRIORITY UNRESOLVED — closely related to classical character kernels and function-field S-unit equations.

**Prior-art boundary:** The six unit solutions on the thrice-punctured projective line are not new. Candidate contribution is the explicit descent-architecture formulation for arbitrary split factors; scientific significance may be limited.

**Pinned source:** [PROOF-AR03.md](https://github.com/chromealex/hodge/blob/2b5f84395956fb92704d676a86b1c1a9eb3937cb/beal-search/PROOF-AR03.md) (blob 16ee56ef361fd88f10982753254b0969b1511720). The following proof sections are transcribed from that source, with subsection heading levels adjusted. The original source includes its test logs and limitations.

### 4. A broader candidate descent architecture: split every factor

AR01 studied fixed rational maps in the ratio t=X/Z. AR02 allowed rational expressions in all three roots. Now consider a transformation using an arbitrary fixed finite factorization pattern, where each factor is treated as its own variable. The purpose is to test whether prime-factor redistribution alone, by monomial operations, can give a new universal additive identity.

Over C, use nonzero variables x_1,...,x_m, y_1,...,y_n, z_1,...,z_k, with all block lengths positive. Fix positive integer weights alpha_i,beta_j,gamma_h, and define the three characters

 X=product_i x_i^alpha_i,
 Y=product_j y_j^beta_j,
 Z=product_h z_h^gamma_h.

Consider the full nonzero-coordinate variety V defined by X+Y=Z. This contains the formal factorized power situation: the alpha_i may be p times prescribed base multiplicities, beta_j may be q times multiplicities, and gamma_h may be r times multiplicities. There is no coprimality restriction on the weights or exponent signature. Work with an algebraic identity on this variety, not merely an identity checked on finitely many integer triples or on a possibly exceptional unknown solution set.

Let A,B,C be nonzero Laurent monomials in all the factor variables, with nonzero constant coefficients, satisfying

 A+B=C

identically on V. Laurent exponents may be arbitrary integers, so division by original factors is allowed. Assume the output ratio U=A/C is nonconstant on V, and put W=B/C, so U+W=1. The conclusion is that U must be one of the six fractional-linear permutations of t,1-t,1/t,1/(1-t),t/(t-1),(t-1)/t. After specializing to rational inputs where the formula is defined, passing to primitive absolute additive terms merely permutes the original triple. In particular its height does not strictly decrease.

The nonconstant assumption is necessary: if U is a constant then W is constant, and the output primitive ratio is independent of the input. Such a map could give a primitive counterexample only if its constant ratio were itself one; the theorem does not dispose of that arithmetic question.

### 5. Proof: use the full kernel of the three input characters

Any multiplication of the factor variables by fixed complex nonzero scalars leaving each of X,Y,Z unchanged preserves V. Under such a multiplication, the Laurent monomials U and W are multiplied by scalars chi_U and chi_W independent of the point in V. Both identities hold, so

 (chi_U-chi_W)*U=1-chi_W.

Because U is nonconstant, chi_U=chi_W=1. Hence both output ratios are characters trivial on the entire kernel of the three input characters (the constants do not affect the characters).

We prove the resulting integer-exponent statement explicitly. Consider the X block and write the exponent vector of U there as e_i. Multiplying x_i by any alpha_i-th root of unity leaves X unchanged. Kernel-triviality implies alpha_i|e_i. For any distinct i,j, multiply x_i by lambda^alpha_j and x_j by lambda^(-alpha_i), with lambda in C*. This also leaves X unchanged. Thus alpha_j*e_i-alpha_i*e_j=0, implying the integers e_i/alpha_i are all equal. The one-variable case needs only the root-of-unity argument. Therefore the restriction of the monomial character to the X block is an integer power of X. The other blocks have the same property. Repeating for W gives

 U=c_1*X^a*Y^b*Z^c,
 W=c_2*X^d*Y^e*Z^f,

for integers a,b,c,d,e,f and nonzero constants c_1,c_2.

It is important here to use the disconnected kernel, including roots of unity, rather than only continuous positive-real rescalings. The latter would force proportionality but might not force integer multiples.

Next simultaneously multiply all three input characters by lambda in C*. This is possible on the factor torus: choose a suitable alpha_1-th root of lambda for the first X factor, and similarly for Y,Z. The transformation preserves V, since X+Y=Z is homogeneous in these terms. The two output ratios are multiplied by lambda^(a+b+c) and lambda^(d+e+f). The same nonconstant identity argument implies both characters are trivial for every lambda. Hence

 a+b+c=d+e+f=0.

Writing t=X/Z and 1-t=Y/Z, we obtain U=c_1*t^a*(1-t)^b and W=c_2*t^d*(1-t)^e. The equation U+W=1 holds for every complex t other than 0,1: take Z=1, X=t, Y=1-t, and choose roots in the separate factor blocks. Thus it is an identity of rational functions in t. No assumption about the integer solutions of Beal has entered the argument.

### 6. Proof: only six nonconstant unit identities

The rational functions U and 1-U=W have zeros and poles only at B={0,1,infinity}. Therefore the union U^(-1)(B) is contained in B. Since a nonconstant rational map on P^1 is surjective, each of the three fibres is nonempty and they are disjoint. The union has exactly three points.

If d is the degree, the sum of ramification contributions from these three fibres is 3d-3. Riemann-Hurwitz bounds this by 2d-2. Hence d<=1. Since U is nonconstant, d=1 and U permutes the three punctures. Its six possibilities are exactly the six expressions listed in section 4. This proof includes all integer exponents and all nonzero constants, not just small polynomial exponents.

For rational inputs t=X/Z with X,Y,Z positive primitive, the three absolute terms obtained from each of these ratios are precisely the original X,Y,Z up to permutation. For a signed rational representative u/v with coprime integers u,v, the primitive absolute terms are |u|,|v-u|,|v|. Direct substitution of the six functions permutes these numbers. Thus a nonconstant universal monomial identity preserving the additive relation cannot lower the primitive height.

The theorem is stated for an identity on the whole complex variety. It also applies to a Laurent-polynomial identity valid on its entire positive-real locus: that locus is Zariski dense. Here is a justification if needed. Within each variable block an integer unimodular monomial basis change sends the primitive exponent vector (weights divided by their gcd) to a coordinate character. The equation becomes a^P+b^Q=c^R times free torus coordinates, where P,Q,R are the positive gcds of the three blocks. This hypersurface is irreducible over C: a^P+b^Q is squarefree in C[a,b] because its common gcd with its partial derivative P*a^(P-1) is one; choose any irreducible factor with valuation one. The polynomial c^R-(a^P+b^Q) is Eisenstein at that factor over the fraction field, hence irreducible (the case R=1 is immediate). Localization and product with free torus factors preserve irreducibility. The nonzero-coordinate positive-real points include a smooth real-open chart, because the derivative with respect to the last variable is nonzero. The complex implicit function theorem supplies a corresponding complex-open chart; a polynomial vanishing on the real-open chart vanishes on the complex-open chart by the one-variable identity theorem successively in its independent coordinates, and then on the irreducible variety. This is an optional extension; the algebraic-identity hypothesis already suffices for the theorem.

### 7. What this tells us about a state-dependent arithmetic descent

The theorem permits any fixed number of factors, all integer valuation weights, all exponent signatures, Laurent powers, and constants, provided the formula preserves the additive identity on the formal factorized variety. Thus selecting a monomial rule using the signature, the number of factors, or their multiplicities does not help if each selected rule is intended to be such a universal algebraic identity. The proof does not cover a rule exploiting numerical properties of the actual primes or requiring extra relations among their values. In particular it does not rule out a state-dependent operation valid only on genuine primitive Beal solutions, a transformation involving sums of factors, nonlinear arithmetic functions of primes, or a new variable introduced by factorizing a mixed expression.

AR03's arithmetic defect formula covers repeated exponents but does not force any nonzero defect coordinate. Its monomial-rigidity result restricts an architecture, not the set of actual Beal solutions. There is no descent yet. Avoid treating the two statements as a proof of the conjecture. The next positive construction would need a nonmonomial identity introducing mixed factors, followed by a global divisibility argument controlling their common power depths. Do not spend another stage enumerating more monomial identities that the theorem already classifies.

---

## Candidate F59 — Joint norm descent and mixed ideal-class obstruction

**Status:** PRIORITY UNRESOLVED; mathematical audit pending.

**Prior-art boundary:** The norm transitivity, norm-extension and Selmer identities are standard. Only their joint specialization and explicit exceptional/mixed condition are a candidate; literature search in this turn was preliminary.

**Pinned source:** [PROOF-F59.md](https://github.com/chromealex/hodge/blob/2b5f84395956fb92704d676a86b1c1a9eb3937cb/beal-search/PROOF-F59.md) (blob 7fefc9fc6ba31e753fa3400846c3d5e91f27743f). The following proof sections are transcribed from that source, with subsection heading levels adjusted. The original source includes its test logs and limitations.

### 1. Joint finite etale algebra and its norms

Set E_u=Q[u]/(u^r-b), E_v=Q[v]/(v^q-c), and E=E_u tensor_Q E_v. The variables here denote classes of the corresponding indeterminates. As b,c are nonzero and the characteristic is zero, both defining polynomials are separable. The algebras are finite products of number fields, of ranks r,q,qr respectively. Use this formulation even if an input base is a perfect power, so no irreducibility assumption is silently made. If both polynomials are irreducible then E is a field: the compositum of their chosen root fields has degree divisible by both r and q and at most rq, so has degree exactly rq. The algebra of rank rq identifies with this field.

Write N_u=N_(E/E_u), N_v=N_(E/E_v), and use the norm to Q on each algebra. For gamma=u+v, the characteristic-polynomial identities, with q,r odd, give

 N_u(gamma)=u^q+c,
 N_v(gamma)=b+v^r,
 N_(E/Q)(gamma)=b^q+c^r=sigma*a^m.

Indeed the norm of t+w in Q[w]/(w^n-d) for odd n is t^n+d. The same holds over any of the finite etale coefficient algebras. It follows either from multiplication determinants or by multiplying over all roots. Since the absolute norm is nonzero, gamma and both partial norms are invertible in their respective rational algebras.

These partial norms are precisely the two orientations of the norm equation for this target, including the reducible/cyclotomic cases. For instance when c=D0*z0^q is the q-power-free decomposition and D0>1, Q(v)=Q(D0^(1/q)) for a chosen root, and v^r is a scalar times a qth root of the q-power-free part of c^r. Since gcd(q,r)=1, v and v^r generate the same field. The other orientation is analogous.

### 2. Unique joint prime away from q,r

Let O_E be the product of the rings of integers of the field factors; ideals, valuations, norms and class groups for a product are understood componentwise. Every prime ideal dividing gamma lies over a rational prime dividing a, because its norm is sigma*a^m.

Suppose ell|a with ell not in {q,r}. By primitivity b,c are ell-units. The local polynomial orders at ell are etale over Z_ell (their discriminants are ell-units) and hence are already the products of the maximal unramified orders. Their tensor product is etale as well. A residue-field point for gamma=0 satisfies

 u^r=b, u^q=-c, v=-u.

Choose integers R,S with rR+qS=1. The unique possible u in any extension of F_ell is

 u=b^R*(-c)^S.

This is a nonzero element of F_ell. Conversely the compatibility b^q=(-c)^r follows from the original equation modulo ell (r odd), and ensures the displayed u satisfies both equations: its rth power is b^(rR)*(-c)^(rS)=b^(rR+qS)=b, and similarly its qth power is -c. Hence exactly one prime of O_E over ell divides gamma, with residue degree one. Its valuation equals the absolute norm valuation m*v_ell(a).

Thus away from q,r there is an exact mth-power ideal, not merely a necessary mod-m condition. The conclusion covers ell=2, where signs may coincide but the Bezout identity remains valid. It also covers products of fields.

### 3. Exact exceptional valuations over q and r

Suppose q|a and put h=v_q(a). Both b,c are q-units. The same Bezout calculation in residue fields specifies a unique rational residue u_bar of a root u^r=b participating in gamma=0. As r!=q, Hensel lifts u_bar to a unique u0 in Z_q satisfying u0^r=b. All other components of E_u at q are unramified and none of their tensor factors can contain a prime dividing gamma, since the reduction of u would have to be u_bar.

In the distinguished component E_u=Q_q, the remaining polynomial is v^q-c. Put T=u0^q+c. We have

 (u0^q)^r+c^r=b^q+c^r=sigma*a^m.

As T is divisible by q and u0,c are units, the quotient of the sum of rth powers by T is congruent to r*(u0^q)^(r-1) mod q, a unit because r!=q. Thus v_q(T)=m*h>=3. In particular c is congruent to (-u0)^q modulo q^2. By F58's q-adic unit criterion, c has a unique qth root delta in Q_q and the remaining local algebra splits as Q_q x Q_q(zeta_q). In the linear component gamma=u0+delta; the q-adic LTE identity gives

 v_q(u0+delta)=v_q(u0^q+delta^q)-1=m*h-1.

In the cyclotomic component gamma=(u0+delta)+delta*(zeta_q-1). The first summand has normalized valuation (q-1)(mh-1), the second exactly 1. Thus the valuation is 1. Both residue degrees are one. Denote the two distinguished primes of O_E by P_(q,0),P_(q,1). The contribution is precisely the exceptional factor P_(q,1)/P_(q,0) times an mth-power ideal.

If r|a, interchange (q,c,v) and (r,b,u). This gives two distinguished primes P_(r,0),P_(r,1) with valuations mh'-1 and 1, h'=v_r(a). If a characteristic does not divide a there is no exceptional contribution above it. Hence, writing

 I=product_(ell in {q,r}, ell|a) P_(ell,1)/P_(ell,0),

the joint exact ideal identity is

 (gamma)=I * J^m

with J integral. When neither q nor r divides a, I is the unit ideal. For an actual solution the exact necessary class-group condition is [I] in m Cl(E), or [I]=0 in Cl(E)/m Cl(E). This follows by taking ideal classes and does not assume class number one or absence of torsion.

At q|a, the two exceptional primes lie above the same distinguished linear prime of E_u and both have relative residue degree one. Their ideal norms to E_u cancel. To E_v they map with relative residue degree one to the two distinct exceptional primes of the q-degree descent; this follows because the chosen E_u component is Q_q and the two tensor factors are exactly those of E_v at q. The analogous statement holds at r. Thus N_u(I) is precisely the exceptional ideal I_u for the r-degree orientation, while N_v(I) is I_v for the q-degree orientation. These identities are also valid when the algebras are reducible.

### 4. Separate class obstructions and the mixed component

Let C_m(A)=Cl(A)/m Cl(A) for a finite etale Q-algebra A. Norm and extension of ideals induce maps on these quotients. Denote extension maps E_u->E and E_v->E by i_u,i_v. The standard tower identities yield

 N_u i_u=q,  N_v i_v=r,
 N_u i_v=0,  N_v i_u=0

on these class quotients. The cross identities come from the tensor product: N_u(i_v J) is the extension to E_u of the rational norm ideal N_(E_v/Q)J, which is principal. These identities can be checked locally from ideal norms or from the base-change identity for norm line bundles; they are valid componentwise for finite products.

Assume gcd(m,qr)=1. Choose A0=q^(-1) mod m and B0=r^(-1) mod m. The two projections give a split surjection

 C_m(E) -> C_m(E_u) direct_sum C_m(E_v).

Its section is (x,y) -> A0*i_u(x)+B0*i_v(y). Thus there is a direct summand H_m consisting of classes with both partial ideal norms zero. The exceptional class has the exact decomposition

 [I] = A0*i_u([I_u])+B0*i_v([I_v])+Delta,

 Delta=[I]-A0*i_u(N_u[I])-B0*i_v(N_v[I]) in H_m.

The joint class obstruction vanishes if and only if both separate class obstructions vanish and Delta=0. This identifies precisely where genuinely additional class-group information could lie. We do not assert that Delta is nonzero for any hypothetical solution, nor that it always is nonzero; the latter cannot hold in the nonexceptional placement I=1. No field-by-field computation of Delta was performed here. When gcd(m,qr)!=1 the exact ideal identity remains valid but the splitting argument does not apply.

### 5. A limitation theorem: equal Selmer norms always have a simultaneous lift

Use the multiplicative Selmer group S_m(A) defined in F58, componentwise for finite etale algebras. Extension preserves it: if valuations are divisible by m, multiplying by ramification indices preserves divisibility. Norm preserves it because valuations of a norm are sums weighted by residue degrees. The same norm-extension and tensor-product identities hold now in multiplicative notation for power classes; in particular the cross partial norm of an extended class is its rational norm, extended as a scalar.

Again assume gcd(m,qr)=1 and let A0,B0 be as above. Define the fiber product of the two groups over S_m(Q), using their rational norm maps. Every pair (x,y) in this fiber product has common rational norm class n. In S_m(E) form

 z=i_u(x)^A0 * i_v(y)^B0 * n^(-A0*B0),

where the last rational class is embedded diagonally. Its norm to E_u is

 N_u(z)=x^(q*A0) * n^(B0-q*A0*B0)=x,

and its norm to E_v is y by the same calculation with r*B0. Exponents are interpreted modulo m. This is a homomorphic section of the joint norm map. Conversely any z has partial norms with equal rational norm by transitivity. Consequently

 S_m(E) -> S_m(E_u) times_(S_m(Q)) S_m(E_v)

is split surjective. No assumption on any class group or unit rank is used. If m is odd, S_m(Q) is trivial: a rational number with all prime valuations divisible by m is a rational mth power, since its sign is also an mth power. For even m the group consists of the two sign classes.

The statement also extends to the affine valuation cosets of F58 whenever the joint exceptional ideal class obstruction vanishes. Indeed choose beta with (beta)=I*J0^m for a fractional ideal J0, which exists exactly when [I] is in m Cl(E). Divide a proposed pair of compatible classes by N_u(beta),N_v(beta). Their valuations now vanish mod m by section 3 and the ratios have equal rational norm by transitivity. The section just constructed lifts them. Multiplying back by beta gives an element of the joint affine class coset. Thus equality of rational norms alone cannot give a further contradiction once the joint ideal class condition is satisfied.

This is NOT a lift of actual primitive integer solutions. It constructs a power class in the common algebra, not an element of the required form gamma=u+v with the prescribed b,c and perfect-power constraints. It need not give the correct exact norm as an integer, only the specified norm classes modulo mth powers. Nor does it prove compatibility across the three different target algebras. In particular it would be incorrect to claim that all simultaneous arithmetic restrictions have now been shown tautological.

### 6. Apply cyclically to all three legs

For distinct odd prime exponents p,q,r write the signed primitive equation a^p+b^q+c^r=0. Apply sections 1–5 with target a and inputs b,c, then cyclically with target b and target c. In all three cases the target exponent is coprime to the two input exponents.

There is an exact common ambient finite etale algebra

 F=Q[U,V,W]/(U^(qr)-a, V^(pr)-b, W^(pq)-c),

of rank (pqr)^2 over Q. The three target algebras embed into it: for the target a use u=V^p,v=W^p; for b use U^q,W^q; for c use U^r,V^r. Independence of the corresponding restricted monomial basis proves these are embeddings even when the algebras are products. The three distinguished elements are respectively

 V^p+W^p, U^q+W^q, U^r+V^r.

Each has absolute norm in its own target algebra equal to the negative of that target term. Its principal ideal is supported only at primes over the corresponding original base, and the same remains true after extension to F. By primitivity these supports are pairwise disjoint. This provides a single ambient setting for investigating the three exact ideal/power-class constraints. Disjoint support is not a contradiction: it records a necessary property inherited from primitivity.

In F the defining relations also give U^(pqr)+V^(pqr)+W^(pqr)=0. This is simply the original equation written in radicals, not an application of FLT over Q: U,V,W need not be rational. In particular neither the common embedding nor this identity is a proof of Beal.

---

## Candidate F60 — Simultaneous local approximation of three joint descents

**Status:** PRIORITY UNRESOLVED; likely an application of standard local constancy and weak approximation.

**Prior-art boundary:** Do not claim novelty for Hensel or CRT. Candidate is the precise simultaneous element-level formulation.

**Pinned source:** [PROOF-F60.md](https://github.com/chromealex/hodge/blob/2b5f84395956fb92704d676a86b1c1a9eb3937cb/beal-search/PROOF-F60.md) (blob 41a5f8dd7ff69678b79e33f32f141246f73d95b8). The following proof sections are transcribed from that source, with subsection heading levels adjusted. The original source includes its test logs and limitations.

### 5. All three local descents can be simultaneously approximated

We now strengthen the finite-local limitation of F58 in the direction proposed in F59. For distinct odd prime exponents p,q,r, fix any finite set T of rational primes, and fix for each ell in T a local triple a_ell,b_ell,c_ell in Z_ell, all nonzero, at most one divisible by ell, and satisfying

 a_ell^p+b_ell^q=c_ell^r.

Such local triples always exist, even for arbitrary positive exponents >=3: take b_ell=1, a_ell=ell^h with h so large that ph>2*v_ell(r), and solve c_ell^r=1+ell^(ph) near c_ell=1 by Hensel. Nonzero, primitive local solutions result. The real equation also has positive solutions.

For the distinct odd primes, construct the F59 common local finite etale algebra with signed parameters a_ell,b_ell,-c_ell. All three distinguished elements are invertible since their absolute norms in their own target algebras are the nonzero local perfect-power terms. Their images in the common algebra are also invertible.

There is a neighborhood of this local triple in Z_ell^3 in which:
 (i) the common etale algebras (and all three target subalgebras) are isomorphic;
 (ii) under these isomorphisms, the three distinguished elements have identical finite valuations and identical multiplicative power classes modulo their respective target exponents.

Proof: if (a,b,c) is sufficiently close coordinatewise, each ratio a/a_ell, b/b_ell, c/c_ell lies arbitrarily close to 1 in Q_ell^*. The power map of any fixed positive degree maps a neighborhood of 1 onto a neighborhood of 1, by Hensel (or the local logarithm on a sufficiently small neighborhood). Choose roots near 1 of degrees qr,pr,pq of these ratios, respectively. Scaling U,V,W by these roots defines an exact isomorphism of the finite etale algebras and restricts to the three target subalgebras. The corresponding distinguished elements then approach the original invertible elements, componentwise in finite products of local fields. Their ratios approach 1. A sufficiently small neighborhood of 1 consists of units and of pth, qth or rth powers in the corresponding finite extension field, again by Hensel. With finitely many components and three elements a common sufficiently small neighborhood exists. This proves (i)-(ii), including ramified characteristic placements. It does not assert that any prescribed global Selmer class exists.

Finally approximate the local triples at all ell in T with positive integer bases a,b,c>1 using CRT at sufficiently high precision. Choose a first. When choosing b, impose also b=1 mod every prime dividing a outside T. When choosing c, impose c=1 mod every prime dividing ab outside T. At primes in T the local pairwise primitivity is already preserved by approximation. Thus the global bases are pairwise coprime. After a,b are fixed there are infinitely many allowed c in a positive arithmetic progression, so avoid the at most one value satisfying the exact integer equation. We have constructed a primitive global non-solution satisfying simultaneous local congruences, valuation patterns and power classes of all three distinguished elements at every prescribed finite list of primes.

This is an element-level local approximation theorem. It does not say that the global ideal equations of F59 hold at untested primes; indeed those conditions and the actual rational norm equality cannot be replaced by the finite local data. Nor does it rule out an adaptive or global finite certificate using additional information, the global class groups, or a fixed field family. F58's result fixes D for one norm equation; here the field parameters may vary but all three local elements are simultaneously respected. In particular, increasing a predetermined list of auxiliary primes while checking only local realizability is not a strategy for a uniform contradiction.

---

## Candidate F62 — Arbitrary-row interpolation tradeoff

**Status:** PRIORITY UNRESOLVED; requires independent verification against the source hypotheses.

**Prior-art boundary:** Adaptation of Pasten arXiv:2612.02284, not an independent proof of his theorem. The bound is on a particular estimating expression, not an actual determinant or a global height.

**Pinned source:** [PROOF-F62.md](https://github.com/chromealex/hodge/blob/2b5f84395956fb92704d676a86b1c1a9eb3937cb/beal-search/PROOF-F62.md) (blob 01672dda79df07f2e750b06289b21bd906ff6ce2). The following proof sections are transcribed from that source, with subsection heading levels adjusted. The original source includes its test logs and limitations.

### 1. The projective-height floor

For a finite set S of integer pairs (x,y), with y a multi-index, consider the nonzero rational coordinates

 psi(x,y)=z^x product_i w_i^(y_i),

with nonzero rational z,w_i. Suppose S contains a pair s=(x,y), s'=(x+1,y). Let B_s denote a primitive integer vector proportional to psi. Its projective logarithmic height is h=log max_s |B_s|. Write z=u/v in lowest terms, v>0. Since B_s'/B_s=u/v, coprimality implies B_s=k*v and B_s'=k*u for a nonzero integer k. Thus

 h >= log max(|u|,v).

This is exact and independent of all choices of w_i, rounding corrections and global normalization of the vector. In Pasten's setup S=V union (V+e'), with V nonempty, and z=-X/Y where X,Y are coprime positive integers, X<=Y, X+Y=Z. Hence

 h >= log Y >= H-log 2, H=log Z.

In a Beal candidate X and Y are perfect powers, but this lower bound is unchanged. For example, prime-power divisibility of individual valuations does not permit cancellation of the reduced denominator Y in the ratio of these two coordinates. This statement concerns the height of the whole projective coordinate vector; it does not lower-bound every individual entry or every nonzero minor of a determinant.

### 2. Extend the row selection in the interpolation lemma

Use the notation of Pasten Sections 2–3, renaming the auxiliary prime ell (to distinguish it from a Beal exponent). Let m>=2, D=(m+1)*ell and K=D+ell. Assume the lattice set S and rational-unit data satisfy all hypotheses of Lemmas 2.1 and 3.1 in the cited preprint. In particular ell is prime, Q>=2 is a modulus, z!=1, z=1 mod Q^ell, |v_i|<=m*ell/2, and the positive correction integers rho_*,rho_i are Q-units bounded by exp(t) with rho_i*w_i=rho_* mod Q. Write G=log Q-t, and only consider G>0. Let N0 count the polynomial rows of weight ell*r+|nu|<D.

Instead of selecting all correction rows indexed by |beta|<D/2, choose any nonempty subset T of multi-indices beta>=0 with |beta|<D. Set n=|T| and

 g=(1/n) sum_(beta in T) (D-|beta|).

The same nonvanishing argument applies to these rows: a linear dependence has a polynomial part P of weighted degree <D and an exponential times a polynomial part in y of total degree <D. Comparing adjacent x columns eliminates the latter and the injectivity lemma forces P(x+1,y)-z*P(x,y)=0 identically. Since z!=1, the leading weighted-degree part forces P=0. The polynomial in y then vanishes by the same injectivity lemma. The binomial polynomials indexed by the chosen distinct beta are linearly independent. Thus the enlarged choice of correction indices remains valid, and a nonzero minor using all N0+n rows exists.

The binomial expansion used in Lemma 3.1 has the same divisibility for each chosen row, namely Q^(D-|beta|) after eliminating the polynomial rows; all coefficients used in the subtraction are Q-integral rationals. A nonzero integer minor is consequently divisible by Q^(n*g). The size estimate of each correction row depends on beta via h+(K-|beta|)*t; the polynomial rows have entries of size exp(O(D)). Hadamard's inequality, with log(N0+n)=O(D), therefore gives

 n*g*log Q <= n*h + sum_(beta in T)(K-|beta|)*t + C*D*(N0+n)

for an absolute positive constant C. The dimension estimate follows, e.g., from N0<=(m+1)*binom(D+m-1,m), n<=binom(D+m-1,m) and m<=D/2. All constants here are upper-bound constants, not lower bounds on actual minor size. Rearranging yields

 G <= (h+ell*t+C*D*(1+N0/n))/g.                     (A)

This derivation uses the preprint's injectivity lemma and row-expansion construction as stated. It generalizes the particular degree cutoff, not the underlying interpolation lattice. It is not a new verification of the full preprint proof.

For a simple cutoff T={beta:|beta|<B} with 1<=B<=D, the exact number and average gap are

 n=binom(B+m-1,m),
 g=D-m*(B-1)/(m+1).

Indeed the count at degree k is binom(k+m-1,m-1), and summing k times this count gives m*binom(B+m-1,m+1). For B=D the average gap is (D+m)/(m+1), on the order of ell, whereas the much smaller cutoff B approximately D/2 used in the source gives a gap comparable to D. Increasing n reduces the dimension ratio but also reduces the average divisibility gain.

### 3. Uniform combinatorial bound for ANY chosen subset

The following part is independent of the analytic preprint. Let U={beta>=0:|beta|<D}, Nfull=|U|=binom(D+m-1,m), and R0=Nfull/n>=1. For a uniformly random beta in U define J=D-|beta|, a positive integer. For integer k between 1 and D,

 Pr_U(J>=k)=binom(D-k+m,m)/binom(D-1+m,m)
 = product_(i=1)^m ((D-k+i)/(D-1+i))
 <= exp(-m*(k-1)/(D+m-1)).

The last step uses 1-x<=exp(-x) on each factor. For a uniform beta in any chosen subset T, we thus have

 Pr_T(J-1>=j) <= min(1,R0*exp(-lambda*j)),
 lambda=m/(D+m-1), j>=0.

Summing the nonincreasing upper bound at integer j>=1 and bounding this sum by the integral over [0,infinity) gives

 g=E_T(J) <= 1+(1+log R0)/lambda.

As D=(m+1)*ell, ell>=2, m>=2, it follows that

 g/ell <= 1/ell+(1+1/m+(m-1)/(m*ell))*(1+log R0)
       <= 3*(1+log R0).                              (B)

This estimate holds for every subset T, whether selected by degree, a sparse multi-index pattern, or after inspecting the original power valuations. In particular it is not restricted to the finite numerical examples in the audit. It is also possible to maximize g for fixed n by selecting the n largest gaps; this follows immediately by replacing an included smaller gap by an excluded larger one.

### 4. A precise barrier for the unchanged upper-estimate architecture

Set W=log rad(XYZ). In Pasten Section 5 the auxiliary prime ell lies below d=floor(H/(2W)). Work in the regime H>=2 log 2, W>=e, ell<=H/(2W). Section 1 implies h/ell>=W. By (B),

 h/g >= W/(3*(1+log R0)).

Since the polynomial rows with r=0 include every degree <D, N0>=Nfull. Also g<=D. Define the cost proxy

 F=h/g + D*(1+N0/n)/g.

Then F>=R0. If R0<=W use the preceding height estimate; if R0>W use F>=R0. In both cases

 F >= W/(3*(1+log W)).                             (C)

For a fixed positive C in (A), replacing the coefficient of its row-count term by C rescales the lower bound by at most min(1,C), and the ell*t term is nonnegative. Thus the particular nonnegative upper-estimate expression in (A) cannot be made o(W/log W) uniformly merely by changing T, m, or the choice of ell within the stated range.

This does NOT say that G itself is bounded below by (C), or that a sharper upper estimate on the actual determinant is impossible. The expression being bounded from below is a deliberately pessimistic upper bound. Its O(D*(N0+n)) allowance may be wasteful; an improved bound on the minors, a different row architecture, new global divisibility, or a different modulus/prime regime is not ruled out. No assertion is made for estimates relying on additional information not present in (A). Likewise no proof of the preprint's analytic theorem follows from this obstruction.

For comparison, if one only assumes Q^ell|Z then ell*log Q<=H, so h/ell>=log Q/2 for H>=2 log 2. The same proof gives a barrier of order log Q/(1+log log Q) in that regime with log Q>=e; this observation does not forbid choosing much smaller moduli or changing the architecture. The choice ell<=H/(2W) is needed for the stronger W-dependent statement (C).

In the original construction, the correction gain is no larger than (log A)/4, where A is the maximum absolute valuation in X/Y, and A<=H/log 2. Near a desired polynomial-height estimate H=O(W), the gain is at most O(log W), whereas the proxy (C) grows faster than log W. Thus this strategy of changing the row cutoff alone cannot establish that polynomial-height estimate via the same Hadamard comparison. This identifies a specific missing improvement in adapting the preprint to Beal, not a proof of failure of all analytic approaches.

---

## Candidate F63 — Support and assignment divisor in the interpolation construction

**Status:** PRIORITY UNRESOLVED — known core technique.

**Prior-art boundary:** Minimum valuation over determinant permutations is a standard tropical determinant/assignment bound. Only the specific adaptation to Pasten's correction rows, its combination with Q-divisibility and the coefficient ceiling are candidates, not the general matching argument.

**Pinned source:** [PROOF-F63.md](https://github.com/chromealex/hodge/blob/2b5f84395956fb92704d676a86b1c1a9eb3937cb/beal-search/PROOF-F63.md) (blob 5264a7223a6228a40e860b6e8036df4d94a4587f). The following proof sections are transcribed from that source, with subsection heading levels adjusted. The original source includes its test logs and limitations.

### 1. Matrix structure

Retain the F62 notation: an auxiliary prime ell, m>=2, D=(m+1)*ell, K=D+ell, finite column set S, polynomial rows A, and n nonempty chosen correction rows indexed by beta with |beta|<D. Let b_s be the primitive integral projective coordinates of the rational monomials z^x w^y, and let C_beta(s) denote the integer correction entry.

The only feature needed for the new lemma is

 C_beta(s)=b_s M_beta(s), M_beta(s) in Z,
 M_beta(s)=0 if y(s) is not componentwise >= beta.

In the cited matrix this follows from the integer binomial coefficients and the correction factors, with rho_*^(K-|y|) a nonnegative power. Choose a set J of N0+n columns for a square minor Delta, where N0 is the number of polynomial rows. Assume Delta!=0. The source argument, as extended to arbitrary correction row selections in F62, gives

 Q^g0 | Delta, g0=sum_beta (D-|beta|).

The b_s are Q-units. In what follows take primes L not dividing Q.

### 2. A support divisor for any square minor

Write d_L(s)=v_L(b_s)>=0. Let h_L(J) be the sum of the n smallest values d_L(s) for s in J, counting columns separately. Then

 v_L(Delta)>=h_L(J).

Proof: expand the determinant by its n correction rows (Laplace expansion). Every term corresponds to an n-element column subset I of J; its correction minor has a factor product_(s in I) b_s because each of its columns contains this factor. The complementary polynomial minor is integral. Hence each summand is divisible by L^h_L(J), so their sum is divisible by it. No noncancellation assumption is required. Equivalently use the Leibniz expansion and the distinct columns assigned to correction rows.

Let h_L(S) be the sum of the n smallest such valuations among ALL columns. It is no larger than h_L(J), so it gives a common divisor of all maximal minors, without having to know which nonzero minor is selected. Although gcd_s b_s=1 implies that a zero valuation occurs for each L, it does not imply that n zeros occur. A positive h_L(S) can therefore survive primitive normalization.

### 3. Refine the divisor by correction-row support

Define a bipartite graph with correction rows beta on the left and columns s in J on the right, and an edge when y(s)>=beta componentwise. Every nonzero term in the determinant assigns distinct columns to all correction rows along edges. Since Delta!=0, at least one such injection exists. Let

 H_L(J)=min_(injective matching pi) sum_beta d_L(pi(beta)).

Then v_L(Delta)>=H_L(J)>=h_L(J)>=h_L(S).

Proof: the product associated with each nonzero Leibniz term contains b_s for every column assigned to a correction row. All its other factors are integers. The valuation is therefore at least the minimum above. Sums preserve divisibility. The same proof with J replaced by S gives a common matching-based divisor of every maximal minor.

One may further refine the weight on an edge to v_L(C_beta(s)) when the entry is nonzero, or use the valuations and supports of ALL rows and a full square assignment. This is a valid bound on determinant valuation (the nonarchimedean triangle inequality); it need not be exact because cancellation can raise valuation. The present verifier implements the simpler b_s weights and correction-row support, not a full valuation assignment or an optimization over all nonzero minors. The matching can be computed as a min-cost bipartite assignment; the small fixtures use exact subset dynamic programming.

### 4. Combine with the original modulus and height estimate

For any finite set P of primes not dividing Q put

 E_J=sum_(L in P) H_L(J)*log L.

The new divisibility is simultaneous: Q^g0 * product_(L in P) L^H_L(J) divides Delta, because the factors are pairwise coprime. In a primitive Beal candidate X=a^p,Y=b^q,Z=c^r, X+Y=Z, the source chooses Q supported on Z; thus every prime dividing ab is admissible. In particular P can consist of all primes dividing ab, regardless of whether all b_s are supported there.

Using the same Hadamard upper estimate as F62, we obtain the strengthened necessary inequality

 g0*(log Q-t) <= n*h + n*ell*t + C*D*(N0+n) - E_J,

where h=log max_(s in S)|b_s|, t is the bound on correction-factor heights and C is a positive absolute upper-bound constant. No new rows are needed for the extra divisor. The statement remains valid with E_J replaced by the corresponding common divisor expression computed on S.

If z=-X/Y and w_i are rational monomials in X,Y with integer exponents, the valuation at every L|a of each primitive coordinate b_s is a multiple of p, and at every L|b it is a multiple of q. Indeed the raw monomial valuations have those divisibilities; primitive normalization subtracts the minimum at each prime, preserving them. Thus H_L is a multiple of p or q respectively in this specialization. In the actual rounding construction of Pasten Section 5 the units w_i are prime-by-prime rounded monomials; they are not necessarily monomials in X,Y. The exponent-block divisibility cannot be assumed for them.

This additional E_J is a real improvement over the unchanged estimate studied in F62. It does NOT contradict the F62 lower bound on that earlier nonnegative cost proxy, which did not subtract E_J. Nor does its positivity imply sufficient cancellation of n*h to reach a polynomial height bound. Indeed each valuation term used here is nonnegative, and if a particular matching pi is fixed, summing over primes gives E_J<=sum_beta log|b_pi(beta)|<=n*h. There is no lower estimate of the required uniform size from this argument. In particular the row choices, height and support must be controlled simultaneously in the actual analytic construction.

### 5. A ceiling on a narrower proposed gain from binomial factors

Consider a prime L|Q with v_L(f_i-1)=v_L(Q)=e for at least one correction unit f_i of the source. Fix a row beta and write k=D-|beta|. In the formal binomial expansion of this row, the coefficient for r=0, nu=beta+k*e_i (where e_i is a coordinate unit vector) is a Q-unit prefactor times

 binom(beta_i+k,beta_i)*(f_i-1)^k.

This term has weight D and its exact valuation is e*k+v_L(binom(beta_i+k,beta_i)). Since beta_i+k<=D, the last valuation is at most floor(log_L D). To see this, use Legendre's formula for factorial valuations: at each power L^j the difference of the three floor functions is 0 or 1, and it vanishes for L^j>D. For beta=0 the extra valuation is exactly zero in this term.

Thus, in the generic situation where at least one f_i attains the minimal precision at L, seeking a common stronger divisibility of ALL formal high-weight coefficients solely from binomial factors cannot yield more than floor(log_L D) additional powers of L for this row. If every f_i is more highly congruent to 1, this argument does not apply. This is a coefficient-level limitation only: evaluation, cancellation, column restrictions, different eliminations, or the actual determinant can create larger valuations. It does not impose an upper bound on the determinant valuation, and does not rule out new extra precision in the correction units.

---

## Candidate F64 — Adjacent-pair obstruction to support cancellation

**Status:** PRIORITY UNRESOLVED; mathematical audit pending.

**Prior-art boundary:** The precise residual-height obstruction for these rows is the candidate. It does not cover every minor, nor actual determinant cancellation.

**Pinned source:** [PROOF-F64.md](https://github.com/chromealex/hodge/blob/2b5f84395956fb92704d676a86b1c1a9eb3937cb/beal-search/PROOF-F64.md) (blob ebc986c985d8ad9660e876339b0889633efc023c). The following proof sections are transcribed from that source, with subsection heading levels adjusted. The original source includes its test logs and limitations.

### 1. Definitions

Use F62 notation: m>=2, auxiliary prime ell, D=(m+1)*ell and K=D+ell. The integers v_i satisfy v_i=i mod m. The source lattice V comprises integer x and nonnegative integer multi-indices y with |y|<=K and 0<=m*ell*x+v dot y<K; S consists of V and its translate by one in the x direction. Let T be any nonempty subset of multi-indices beta of degree |beta|<D; n=|T|. Assume all other source hypotheses when invoking its row independence and Q-divisibility.

Let z=-X/Y with coprime positive integers X<=Y, and let w_i be arbitrary nonzero rational units of the source modulus Q. Let b_s be the primitive integral projective coordinates proportional to z^x*w^y, h=log max_S |b_s|. The argument below does not require the w_i to be exact monomials in X,Y; it therefore applies to the actual rounded rational prime monomials in the source.

For a column set U contained in S define an allowable matching to be an injection pi:T->U such that y(pi(beta))>=beta componentwise. Define

 H_L(U)=min_pi sum_beta v_L(b_pi(beta)),
 E_U=sum_(L in P) H_L(U)*log L,
 M_U=max_pi product_beta |b_pi(beta)|,

where P is any finite set of rational primes not dividing Q. The minima and maxima are defined when at least one such matching exists. H_L and E_U are the F63 support bounds; M_U gives a potentially tighter size proxy than exp(n*h). The different primes may choose different matchings.

### 2. A disjoint adjacent pair for every correction row

For each beta in T put y=beta and

 x_beta=ceil(-v dot beta/(m*ell)).

Then 0<=m*ell*x_beta+v dot beta<m*ell<K, and |beta|<D<K. Thus s_beta=(x_beta,beta) belongs to V, and t_beta=(x_beta+1,beta) belongs to S. Both columns are allowed for correction row beta. Distinct beta have distinct y coordinates, so all 2n columns are distinct.

The coordinate ratio is b_t/b_s=z. Since gcd(X,Y)=1 and both coordinates are nonzero integers, for some nonzero integer k_beta we have

 b_s=k_beta*Y, b_t=-k_beta*X.

The primitive-coordinate normalization of the whole vector does not affect this identity. In particular |k_beta|=gcd(|b_s|,|b_t|). Write B0=product_beta |k_beta|.

For ANY column set U containing all these pairs, including U=S, fix a prime L. In each pair choose the column of smaller L-adic valuation. This is an allowable injection because pairs are disjoint. The minimum pair valuation is v_L(k_beta), since the two coprime integers X,Y cannot both have positive L-valuation. Therefore

 H_L(U)<=v_L(B0),
 exp(E_U) divides B0.

The latter means the positive integer product of L^H_L divides B0, not a floating-point divisibility claim. Independently choose s_beta in every pair. This is an allowable matching with coordinate product B0*Y^n. Consequently

 M_U>=B0*Y^n>=exp(E_U)*Y^n.

Taking logarithms proves

 log M_U-E_U>=n*log Y,
 n*h-E_U>=n*log Y.

This holds for every finite prime set P and for any subset of correction rows T satisfying the indicated degree range. Even including every prime factor of the coordinates cannot circumvent this bound. The common support matching divisor from U=S cannot remove the original reduced-denominator contribution to the archimedean estimate.

### 3. A full-rank minor containing all the pairs

For this section assume |beta|<D-ell for every beta in T. This includes the original cutoff |beta|<D/2, since m>=2. Among the polynomial rows of the source matrix are then all 2n rows A_(0,beta), A_(1,beta).

Order the beta by nondecreasing total degree (arbitrary order within a degree), and let P be the n by n matrix with entries binom(beta_column,beta_row), the product of coordinate binomial coefficients. It is upper triangular with diagonal one: a nonzero entry requires componentwise dominance and hence nondecreasing total degree; at equal degree it requires equality. In particular det(P)=1.

Restrict those 2n polynomial rows to the 2n adjacent columns of section 2, ordering the first members before the second members of the pairs. Put L=diag(x_beta+ceil(K/2)). The resulting matrix is

 [ P     P       ]
 [ P L   P(L+I)  ].

Subtract each first column from its corresponding second column. The matrix becomes block triangular with diagonal blocks P,P and determinant 1. Therefore this specific polynomial submatrix is unimodular, so the 2n columns are linearly independent in the full matrix, even modulo every prime.

Under the original source hypotheses, row independence (Pasten Lemmas 2.1 and 3.1, extended as in F62) gives full rank N0+n, where N0 is the number of polynomial rows. Extend the independent 2n columns to a basis of N0+n columns over Q. This yields a nonzero full-row minor J containing the pairs. Section 2 applies to U=J and proves the same residual height inequality for that choice.

Important limit: this proves EXISTENCE of a full-rank minor with this property, not that every nonzero minor contains such pairs. Choosing a different minor to exploit more support cancellation is not ruled out. For arbitrary T with degrees reaching D-ell or above, section 2 for U=S remains unconditional; the specific minor-extension argument here is not asserted in that case.

### 4. F62 barrier survives the common support improvement

Let g0=sum_(beta in T)(D-|beta|), g=g0/n. For a nonzero full-row minor J, the determinant expansion gives an upper bound using M_J instead of exp(n*h): each summand uses an allowable assignment of correction columns, and the remaining factors have the same polynomial and correction-factor bounds as in F62. The number of terms is at most (N0+n)!, whose logarithm is O(D*(N0+n)) in the source dimension regime. Thus

 log|Delta|<=log M_J + sum_beta(K-|beta|)*t + C*D*(N0+n),

with a fixed positive absolute upper-bound constant C. This is an upper-estimate expression, not an assertion that the largest product is attained in a nonzero full determinant summand.

The original modulus divisor and F63 support divisor give

 g0*(log Q-t) <= log M_J - E_J + n*ell*t + C*D*(N0+n).

For the common full-column version replace M_J by M_S and E_J by E_S; it is valid for any nonzero J. For either U=S or the paired choice U=J of section 3, the residual (log M_U-E_U)/n is at least log Y. The same holds if M_U is replaced by exp(n*h).

Now set H=log Z, W=log rad(XYZ), X+Y=Z, H>=2 log 2, W>=e, and ell<=H/(2W) as in F62. Then log Y/ell >= W. F62 proved for every T that g/ell<=3(1+log R0), R0=binom(D+m-1,m)/n, and N0>=binom(D+m-1,m). Therefore the new cost proxy

 F_support=(log M_U-E_U)/(n*g) + D*(1+N0/n)/g

satisfies F_support>=W/[3*(1+log W)] by exactly the two-case argument of F62 (R0<=W or R0>W). The second nonnegative term is at least R0 because g<=D. Multiplying the row-count term by a fixed positive upper-bound constant changes this lower bound by at most a fixed factor min(1,C).

Thus F63's common support refinement alone, even replacing the crude maximum-coordinate bound by the exact maximum product among allowable correction matchings, does not remove the earlier proxy obstruction. This calculation uses the source prime regime and unchanged correction-factor/row-count allowance. It is NOT a lower bound on G=log Q-t, nor on the absolute value of any actual determinant after extracting divisors. It does not show that the full theorem of the preprint is independently verified.

### 5. Extension to actual correction entries, and precise limits

Let C_beta(s)=b_s*M_beta(s) denote the correction entries, with the integer factor M_beta(s) from the source. When y=beta, the factor is the same at s_beta,t_beta, and is nonzero (equal to rho_*^(K-|beta|)). Thus C_beta(t_beta)/C_beta(s_beta)=z. The same pair proof applies to the integer row entries: if H'_L(U) minimizes sums of their valuations over injective matchings using nonzero correction entries, E'_U=sum H'_L log L, and M'_U maximizes the corresponding absolute products, then

 log M'_U-E'_U>=n*log Y.

This is a residual lower bound BEFORE the modulus contribution and the correction-height term are rearranged. Do NOT infer the entire G proxy inequality of section 4 with these primed quantities without accounting for the g0*t subtraction. The result also does not constrain a full assignment that jointly weights the polynomial rows: their factors can vary upon switching a pair. It does not constrain cancellation among summands, additional p-adic divisibility from actual row relations, or a more favorable non-paired minor. All these are distinct potential improvements. The proof uses no Beal-specific exponent restrictions, so it cannot produce a Beal-specific contradiction by itself.

---

## Candidate F65 — Local Smith saturation with power-congruence fixtures

**Status:** PRIORITY UNRESOLVED; specialization only.

**Prior-art boundary:** The elementary DVR Smith criterion and binomial expansion are known linear algebra. Candidate is the explicit fixed lattice and primitive local saturation family; the corrected row scaling is essential.

**Pinned source:** [PROOF-F65.md](https://github.com/chromealex/hodge/blob/2b5f84395956fb92704d676a86b1c1a9eb3937cb/beal-search/PROOF-F65.md) (blob 5152225eaafc9c4887b0a34789ff94c829151bf3). The following proof sections are transcribed from that source, with subsection heading levels adjusted. The original source includes its test logs and limitations.

### 1. Local row reduction (general parameters)

Let L be a rational prime, Q=L^k with k>=1, ell>=2, m>=2, D=(m+1)*ell. Work over the DVR Z_L. For a finite column set S of integer x and nonnegative integer multi-indices y, take polynomial rows

 A_(s,nu)(x,y)=binom(x,s)*prod_i binom(y_i,nu_i), ell*s+|nu|<D.

Use generalized integer binomial coefficients for negative x. Replacing x by x plus an integer constant changes these polynomial rows by a triangular integral basis change with diagonal one.

Let z,w_1,...,w_m be L-adic units with z=1 mod Q^ell and w_i=1 mod Q. Consider correction rows for beta in T, |beta|<D,

 C_beta(x,y)=z^x*prod_i w_i^y_i * prod_i binom(y_i,beta_i).

This is the correction-unit specialization rho_*=rho_i=1 of the previous matrix; any common scalar which is an L-adic unit has no effect on the local Smith form. In particular for primitive rational projective coordinates b_s proportional to z^x*w^y, the normalization scalar is an L-adic unit because all raw coordinates are L-adic units. This specialization does not impose a rounded-unit construction or any particular global height bounds.

For each beta, first multiply its correction row by prod_i w_i^(-beta_i), an invertible operation over Z_L. This step matters: without it a factor prod_i w_i^beta_i is missing from the expansion. By the binomial theorem and the identity binom(y,beta)*binom(y-beta,j)=binom(y,beta+j)*binom(beta+j,beta), the rescaled row is

 sum_(s>=0,alpha>=0) (z-1)^s * prod_i (w_i-1)^alpha_i * prod_i binom(beta_i+alpha_i,beta_i) * A_(s,beta+alpha).

The series converges L-adically even for negative x because z-1 has positive L-valuation; the y expansion is finite, and entries with y_i<beta_i are zero. Define g_beta=D-|beta|. Every term with ell*s+|alpha|<g_beta is an integral coefficient times an existing polynomial row. Subtract the finite sum of these terms by elementary row operations. The residual row R_beta is divisible entrywise by Q^g_beta, since every remaining term has L-valuation at least k*(ell*s+|alpha|).

Write t=(z-1)/Q^ell mod L and u_i=(w_i-1)/Q mod L. The quotient row R_beta/Q^g_beta modulo L is exactly

 B_beta = sum_(ell*s+|alpha|=g_beta) t^s * prod_i u_i^alpha_i * prod_i binom(beta_i+alpha_i,beta_i) * A_(s,beta+alpha) mod L.

Terms of larger weight vanish after division and reduction. This derives the leading row formula independently of finite numerical tests. In the case of negative x the binomial series argument is sufficient; the independent direct-expansion tests below use nonnegative x. The unshifted and shifted polynomial bases agree by the triangular basis change, and multiplying the correction block by the common unit z^shift does not change local Smith invariants.

### 2. Exact Smith saturation criterion

Let N0 be the number of polynomial rows and n=|T|. Assume the matrix consisting of polynomial rows and quotient residual rows has full row rank N0+n over F_L. After the invertible row operations of section 1 the original matrix factors as

 M'= diag(1 repeated N0 times, Q^g_beta for beta in T) * M_tilde,

where M_tilde has a square maximal minor which is a unit of Z_L. Thus by permuting columns, applying the inverse of that unit minor as a column operation, and clearing the remaining columns, M_tilde is right-equivalent over Z_L to [I | 0]. It follows that M' is right-equivalent to [diag(1,...,1,Q^g_beta) | 0]. After sorting the exponents this gives the exact nonzero Smith elementary divisors over Z_L:

 L^0 repeated N0 times, and L^(k*g_beta) for beta in T.

Equivalently the greatest common divisor of maximal minors has exact L-valuation k*sum_beta g_beta. At least one maximal minor attains that valuation. Particular other minors may have larger valuation.

If the normalized rank is less than N0+n, all maximal minors have at least one further factor L beyond this row-factor product; finer Smith invariants require further calculation. This criterion does not bound the archimedean size or determinant height. It is local and does not determine invariant factors at other primes.

### 3. Finite-field rank certificate for a fixed interpolation specialization

Take m=2, ell=2, D=6, K=8, L=7. Use lattice S=V union (V+e_x), where

 V={(x,y1,y2): y_i>=0, y1+y2<=8, 0<=4x+v1*y1+v2*y2<8}.

Here v is one of (0,1),(2,1),(0,-1),(-2,1). These give 135 columns. The polynomial row set ell*s+i+j<6 gives 34 rows and T={(b,c): b+c<3} gives six correction rows. Thus g_beta runs through 6,5,5,4,4,4.

verifyF65.mjs enumerates every (t,u1,u2) in F_7^3 for each of the four v choices, builds the leading rows of section 1 by exact generalized binomial coefficients, and uses modular Gaussian elimination. The polynomial rows have rank 34 for all four lattices. In all 1152 cases with t nonzero and (u1,u2) nonzero the combined leading matrix has rank 40. The entire grid has 1372 cases and exactly 1152 full-rank cases. These are exhaustive computations in this finite residue space, not extrapolation to other primes, larger m, other ell, or other lattices.

Therefore for these fixed interpolation parameters and those unit residues, section 2 proves the exact local Smith valuations

 0 repeated 34 times, 4k,4k,4k,5k,5k,6k,

and the exact maximal-minor gcd valuation 28k for every k>=1 and for all higher digits of the input units. The rank certificate is the same finite computation for all such k; no enumeration over k is needed. The exact Smith form follows from the rank lemma, not from a standalone integer Smith-normal-form implementation.

### 4. Compatibility with all three local perfect-power conditions

Fix distinct odd primes p,q,r, with p not dividing 42 and q!=7. Let k be any positive multiple of r, put Q=7^k, b=1+Q, d=7b-1, and c=d*7^(2k/r). These are positive integers greater than 1. We have gcd(b,c)=1 because gcd(b,d)=1 and 7 does not divide b. Put Y=b^q, Z=c^r. Then Y=1 mod 7, v_7(Z)=2k, and Z/7^(2k)=d^r=-1 mod 7 (r odd). The unit Z-Y is -1 mod 7.

The pth-power map on F_7^* is bijective because gcd(p,6)=1, and its derivative is a unit at every nonzero root since p!=7. Hensel's lemma supplies a unit a_7 in Z_7 with

 a_7^p+b^q=c^r

exactly. In this local solution let z=-a_7^p/Y=1-Z/Y and w1=w2=Y. Then z=1 mod Q^2 and w_i=1 mod Q; moreover

 (z-1)/Q^2=1 mod 7,
 (w_i-1)/Q=q mod 7 !=0.

These w_i are rational monomials supported on the base b (in fact they are the same monomial). No claim is made that the actual source rounding algorithm selects them, nor that the local solution a_7 is rational.

For each arbitrary precision N>=2k+1, choose a positive integer a congruent to a_7 modulo 7^N and congruent to 1 modulo b*d, using CRT since 7 is coprime to b*d. Increasing a in this arithmetic progression, arrange a>1 and X=a^p with X+Y!=Z. Then a,b,c are pairwise coprime, X+Y=Z mod 7^N, and the same z,w leading residues occur. This yields positive primitive global integer non-solutions with arbitrary prescribed local precision. Because the leading residues and ranks are constant as N increases, the local maximal-minor gcd valuation in this specialization remains 28k, even under arbitrarily precise local approximation to the exact three-power relation.

The four chosen exponent/precision examples in the rank verifier are (p,q,r,k)=(5,11,3,3),(11,5,7,7),(13,17,5,5),(17,19,3,6). For each of the four lattices it constructs a root by exact digit lifting and CRT, verifies pairwise coprimality and the relation modulo 7^(2k+3), excludes equality, verifies the leading residues and rank 40, and records the Smith valuations inferred by section 2. This includes r=7. The local family proof has no upper bound on p,q,r or k within its hypotheses, unlike the four illustrative examples.

### 5. What is and is not ruled out

For the specific lattice and correction-unit specialization of sections 3–4, primitive local perfect-power equality (even exact over Z_7) does not force any additional common 7-divisibility of maximal minors beyond 7^(28k). This is a genuine limitation of a proposed local forcing mechanism, not a proof of absence of stronger Smith invariants in the actual analytic construction.

The result does not cover:
- other primes L, other interpolation dimensions, or the choice of Q and ell in the global height optimization;
- constraints on w_i imposed by Pasten's prime-by-prime rounding procedure;
- actual global equality in positive integers, or constraints tying together the local data at different primes;
- primes not dividing Q, a special minor with larger valuation, or archimedean cancellation.

It would be incorrect to infer a universal failure of Smith methods, or any contradiction to Beal, from the finite-field certificate. The exact local family is deliberately constructed to test a specific implication. Its integer approximations are not Beal counterexamples.

---

## Candidate F66 — Cyclic saturation with an integer minor certificate

**Status:** PRIORITY UNRESOLVED; specialization only.

**Prior-art boundary:** Four exact determinant certificates give rank for every odd characteristic in the specified construction. They do not prove any universal statement about the actual rounded interpolation units.

**Pinned source:** [PROOF-F66.md](https://github.com/chromealex/hodge/blob/2b5f84395956fb92704d676a86b1c1a9eb3937cb/beal-search/PROOF-F66.md) (blob de0ef7f651d6a9ed1fe11bb946aa2995e16e4a3e). The following proof sections are transcribed from that source, with subsection heading levels adjusted. The original source includes its test logs and limitations.

### 1. Exact cyclic coupling and local normal forms

Let X,Y,Z be positive pairwise coprime integers, X+Y=Z. Define

 z_X=Y/Z, z_Y=X/Z, z_Z=-X/Y.

These are nonzero rationals satisfying

 z_X+z_Y=1,
 z_Z=-z_Y/z_X,
 1-z_Z=1/z_X.

These identities encode the fact that the three rational parameters come from the SAME additive triple, not three unrelated local congruences. In particular z_X-1=-X/Z, z_Y-1=-Y/Z, z_Z-1=-Z/Y.

For the X and Y cyclic problems set the two correction units equal to Z; for the Z cyclic problem set both correction units equal to Y. This is a legitimate specialization of the rational-unit correction matrix in F65 with rho_i=rho_*=1 whenever the indicated unit is 1 modulo Q. No assertion is made that the source rounding algorithm selects these units.

Fix a designated odd prime L at one target, Q=L^k, k>=1. If its target term is -Q^2 modulo L^(2k+1), and the corresponding denominator V (Z for targets X,Y and Y for target Z) is 1+Q modulo L^(k+1), then the corresponding parameters satisfy

 z=1 mod Q^2,  w1=w2=V=1 mod Q,
 t=(z-1)/Q^2=1 mod L,
 u1=u2=(V-1)/Q=1 mod L.

The signs in the target congruence describe residues, not negativity of the actual positive global terms.

### 2. Integer certificates for every odd characteristic

Retain m=2, ell=2, D=6, K=8, T={(b,c): b+c<3}. For each v=(0,1),(2,1),(0,-1),(-2,1), take the 135-column lattice S from F65: V consists of integer x, nonnegative y1,y2 with y1+y2<=8 and 0<=4x+v1*y1+v2*y2<8; S=V union (V+e_x). There are 34 polynomial rows A_(s,i,j)=binom(x,s)*binom(y1,i)*binom(y2,j) for 2s+i+j<6, and six correction leading rows.

For the common residue triple t=u1=u2=1, the leading matrix is the reduction modulo L of a SINGLE integer matrix for each v. In particular the six leading rows are the exact integer sums

 B_(b,c) = sum_(2s+i+j=6-b-c) binom(b+i,b)*binom(c+j,c)*A_(s,b+i,c+j).

The verifier verifyF66-general.mjs constructs this integer matrix and selects 40 columns by exact elimination modulo 7. It then computes the determinant of the selected square submatrix using integer Bareiss elimination, checking exact divisions. The four determinants, in the order of v above, are

 -16, -16, +16, -16.

The column selections (zero-based indices in the explicitly generated ordered column list) and determinants are stored in results/fermatF66-general.json. The product of their absolute values is 65536=2^16. No odd prime divides any of these determinants. Hence for EVERY odd prime L the combined leading matrix has row rank 40, by reduction of the corresponding explicit integer minor. The polynomial rows are in particular independent. This is a finite integer certificate for an infinite characteristic statement; it does not rely on testing more primes.

Apply F65's local row reduction and Smith criterion, with the corrected row rescaling by w1^(-b)*w2^(-c). For every odd L and k>=1 satisfying the local conditions in section 1, the Smith valuations in the corresponding specialized cyclic matrix are exactly

 0 (34 times), 4k,4k,4k,5k,5k,6k.

Thus the L-adic valuation of the gcd of the maximal minors is exactly 28k. This is the baseline product of the six guaranteed correction-row factors. It concerns a common divisor of maximal minors: particular minors may have extra divisibility. The universal certificate is only for the four listed lattices and the leading triple (1,1,1), not for all dimensions, residues, or possible matrices.

### 3. Simultaneous construction for all odd exponent triples

Fix any odd integers p,q,r>=3 (primality and distinctness are not needed in this construction). Choose distinct odd primes L_X,L_Y,L_Z such that

 gcd(p*q*r, L_i*(L_i-1))=1

at each place. There exist infinitely many possible choices by Dirichlet's theorem on primes in an arithmetic progression: take primes congruent to 2 modulo the odd integer p*q*r, omitting 2. Alternatively any three primes satisfying the displayed condition suffice. For each target choose k_i>=1 a multiple of its corresponding exponent (p,q,r respectively), and Q_i=L_i^k_i.

Construct the following EXACT additive local triples at the three places:
 - at L_X: X_0=-Q_X^2, Z_0=1+Q_X, Y_0=Z_0-X_0;
 - at L_Y: Y_0=-Q_Y^2, Z_0=1+Q_Y, X_0=Z_0-Y_0;
 - at L_Z: Z_0=-Q_Z^2, Y_0=1+Q_Z, X_0=Z_0-Y_0.

At each place exactly one term has positive valuation, 2k_i, and the others are units. Each local X_0,Y_0,Z_0 is an exact pth,qth,rth power respectively in Z_L. Indeed the target valuation is a multiple of its exponent, and the power map on Z_L^* is bijective when the exponent is coprime to L*(L-1): it is bijective on F_L^*, then lifts uniquely by Hensel at every unit root. This also handles negative residue values. These are local triples; their negative integer entries do not give globally positive Beal solutions.

Choose any finite precisions N_i>=2k_i+1, and use CRT to choose positive integers a,b>1 approximating the corresponding local roots of X_0,Y_0 to sufficiently high precision, for example modulo L_i^N_i. We may impose a=b=1 mod 4 simultaneously since the L_i are odd. To ensure gcd(a,b)=1, first choose a with its prescribed congruences, then require b=1 mod every prime dividing a outside {2,L_X,L_Y,L_Z}. These extra moduli are coprime to the original moduli, and at the selected primes the two roots are not both nonunits. At 2 both are odd. Thus a,b can be taken pairwise coprime.

Set X=a^p, Y=b^q, Z=X+Y as exact positive integers. The global additive triple is primitive. It has two globally exact powers; at all three selected primes its terms agree with the corresponding local triples modulo L_i^N_i. At L_Z the valuation of Z is exactly 2k_Z, divisible by r, and the unit part is an rth power by the unit-map argument. At L_X,L_Y the term Z is a unit and is again an exact rth power locally. Consequently the third power condition holds exactly over all three Z_L, not merely to finite precision. If desired choose a positive integer c approximating those local roots by CRT, imposing c=1 modulo every prime dividing ab outside the selected primes (and c odd). This produces globally pairwise coprime a,b,c and a^p+b^q congruent to c^r at all prescribed precisions, but not necessarily equal as integers.

In fact the additional mod 4 choice PROVES that Z is not an rth power in positive integers: Z=2 mod 4, so v_2(Z)=1, whereas every even rth power with r>=3 has valuation divisible by r. Thus this construction consists of genuine global non-solutions with the exact additive relation, two exact powers, and arbitrarily accurate simultaneous local power conditions. The auxiliary failure at 2 is deliberately imposed only to exclude equality; this example does not show that the full global arithmetic of Beal, including the prime 2, is satisfied. One can omit that extra congruence if no explicit nonpower guarantee is needed.

At the three designated places, the actual GLOBAL ratios z_X,z_Y,z_Z obey the exact rational identities in section 1. Their corresponding correction units have leading residues (1,1,1) by the local congruences. All three local Smith forms therefore attain their respective baseline valuations 28k_X,28k_Y,28k_Z simultaneously.

This proves that the global cyclic identities of the rational ratios, even together with the local perfect-power equality at the three designated primes and exact global power conditions on two terms, do not by themselves force additional common divisibility at one of these places in the stated interpolation specialization. The precision parameters and the exponent triples are unbounded. It does NOT prove that such saturation occurs for an actual hypothetical global Beal solution, and does not rule out extra divisibility at other places, special choices of minors, or a mechanism using the third GLOBAL power condition.

### 4. What the cyclic system still lacks

The three moduli may be pairwise coprime and attached to different prime divisors of X,Y,Z, so a separate local Smith calculation in each problem does not enforce the missing global constraint. In particular, a proof cannot replace the integer equality Z=c^r by its local realizability at only the three selected primes. The exact global equality of the rational ratios survives this replacement; that fact is the reason the cyclic linkage alone does not suffice in this example.

A genuine uniform argument would need an estimate sensitive to the complete valuation vector of the third term, including all primes not used as auxiliary moduli, or an archimedean/global restriction on the correction units not satisfied by the construction. The result gives no upper estimate for the actual determinant quotient or Frey discriminant. It does not show that all cyclic interpolation arguments fail, nor that any new Beal case is proved.

## Candidate AR04 — Adaptive determinant descent: normal form, height and dyadic classification

**Status:** PRIORITY UNRESOLVED. Elementary derivation; the specific combined adaptive criterion was not identified in a focused literature screen. No confirmed novelty, no proof of Beal.

**Source:** [PROOF-AR04.md](https://github.com/chromealex/hodge/blob/3ff132f9ea9876773f6f9538659c1f7295985cbe/beal-search/PROOF-AR04.md). Verifier: [verifyAR04.mjs](https://github.com/chromealex/hodge/blob/7e59cab1b3f0ceb7ad9ce14d021da4e85a6b924b/beal-search/verifyAR04.mjs). Full candidate proof follows; routine cyclic quadratic arithmetic excluded from novelty claim.

### Adaptive determinant family: exact normal form and descent criterion

Let 0<x<y be coprime integers, z=x+y. For n>=2 define F_n by forming the positive triple
 (y-x, (n-1)x+y, (n-2)x+2y)
and dividing by its common gcd. This is additive, since the first two terms sum to the third. The common gcd is g=gcd(y-x,n): indeed (n-1)x+y=nx+(y-x), and gcd(x,y-x)=1. Put d=(y-x)/g and m=n/g. Then
 F_n(x,y,z)=(d,mx+d,mx+2d), gcd(d,m)=gcd(d,x)=1.
Thus it is a primitive positive triple, already ordered. Conversely, every divisor g of y-x and positive m with gcd(m,d)=1 and gm>=2 produces exactly this normalized triple with n=gm. Applying the same F_n to the output, the new normalizing gcd is gcd(mx,gm)=m, since gcd(x,g)=1. Its parameters are interchanged; the output is (x,g d+x,g d+2x)=(x,y,z). Hence F_n is an involution, not a universal descending map.

The change in maximum term is EXACT:
 H(F_n)-H=(m-2)x+(2-g)d.
For a fixed input all strictly decreasing parameters can be enumerated without a search over an unbounded n: enumerate divisors g of y-x, put d=(y-x)/g, then enumerate precisely
 1<=m<=floor((z-2d-1)/x), gcd(m,d)=1, gm>=2.
If the upper bound is less than 1 the list is empty. The formula follows from the integer inequality mx+2d<z. In particular m=1,g>=2 always decreases the height. The parameter depends on the input; this is outside the fixed-map hypothesis of AR01. It uses no numerical approximation.

Define G(t) as the gcd of positive prime valuations of t>1, and G(1)=infinity. For positive terms the Beal power condition is G>=3 (with the unit convention). A member of this family is a valid descent from a hypothetical primitive Beal counterexample IF AND ONLY IF the strict height condition above and G(d),G(mx+d),G(mx+2d)>=3 hold. This is a finite exact characterization for each input, not a guarantee of existence and not a uniform finite search across all inputs. For d>1 the first condition is equivalent to d being a nonunit perfect power of exponent >=3. No new perfect-power triple is asserted.

### Exact dyadic pruning theorem

Assume only that the unique even term among x,y,z is divisible by 8; this holds for every hypothetical primitive Beal counterexample. Then v2(y-x) is 0 when x,y have different parities and is 1 when both are odd: in the latter case y=-x mod 8 and y-x=-2x mod 8. Consequently v2(d)<=1. If d is even, it cannot be a perfect power of exponent >=3, and the even output term fails divisibility by 8.

If d is odd but x is even, x is divisible by 8, so mx+2d has v2=1 for every m. Hence no output of the family can be Beal in that case, regardless of n. When x,d are odd and m is odd, the unique even output is mx+d. When x,d are odd and m is even, the unique even output is mx+2d. We obtain the exact equivalence:
 all output terms are odd except for a multiple of 8
 iff d and x are odd and either (m odd and mx+d=0 mod 8) or (m even and mx+2d=0 mod 8).
For even m this requires v2(m)=1. These conditions are sufficient only for the divisibility-by-8 test, not for the global perfect-power conditions.

For m=1,g>=2, the equivalence specializes as follows. If x is even, fail. If x is odd and y is even, g,d are odd and gd=y-x=-x mod 8; x+d=0 mod 8 iff g=1 mod 8. If x,y are both odd, d must be odd and v2(g)=1, so g(x+d)=gx+y-x. Divisibility of x+d by 8 is equivalent to gx=x-y mod 16. Thus the exact test is g even and gx=x-y mod 16 (which itself implies v2(g)=1). Merely requiring g=2 mod 8 is necessary but NOT sufficient. The regression initially rejected that weaker equivalence; it is corrected here.

As a special case, n=3 never gives a Beal output when the input even term is divisible by 4. In that case g divides 3 and is odd. If both x,y are odd, y-x has v2=1; if x is even, the output sum (x+2y)/g has v2=1; if y is even, the second term (2x+y)/g has v2=1. Thus the simple fixed 3-dual has a dyadic obstruction even where it decreases height.

### Positive adaptive construction on a larger class

Let x=125=5^3 and d=27=3^3. Choose positive even b satisfying b=5 mod 27, b=6 mod 121, b=1 mod 5. The moduli 2,27,121,5 are coprime, so CRT provides infinitely many b, arbitrarily large. Put y=b^3, z=x+y, and for large b put g=(y-x)/27>=2, n=g,m=1. The input is primitive, because b is coprime to 5; g is coprime to 5 because gd=y-x. The normalization is exactly g. The input has two exact cubes, and its even term is divisible by 8. Also z=125+6^3=341 mod 121, so v_11(z)=1, proving explicitly that the third input term is NOT any perfect power. The output is always
 (27,152,179).
Its first term is a cube, and its unique even term has v2=3; the height is strictly smaller than z for large b. The output is NOT a Beal counterexample: 152=8*19 has depth 1 and 179 is prime. This demonstrates a genuinely adaptive height-lowering family surviving the basic dyadic test and using two globally exact input powers, without assuming the global third-power equality. It is not evidence that the final two power conditions can be enforced. The missing global condition remains decisive.

### Prior-art and reproducibility

Focused searches on 2026-12-09: generalized Fermat adaptive descent primitive abc triples linear fractional involution determinant perfect powers arithmetic progression; Beal descent difference involution primitive triples; abc triples involution determinant descent mediant arithmetic progression perfect powers; primitive abc triple transformation 2a+b a+2b difference Eisenstein integers descent generalized Fermat. Related Bennett–Chen–Dahmen–Yazdani DOI 10.1142/S179304211530001X; perfect powers in arithmetic progression https://math.unideb.hu/sites/default/files/inline-files/ramseyref.pdf; classical Eisenstein arithmetic https://mathworld.wolfram.com/EisensteinInteger.html. Exact classification not identified in this limited screen; not an exhaustive audit. JS PASS 346415 maps, 87295 dyadic checks, 53918 descending parameter enumerations, 2201 fixed dual checks; no independent Node/CAS. No new signatures solved.


## Provenance manifest

- AR01: sections 1, 2, 3, 4, 5, 6, 8; source blob b32c6d5f747ea96e494af4b27874c683d08dbd7a
- AR03: sections 4, 5, 6, 7; source blob 16ee56ef361fd88f10982753254b0969b1511720
- F59: sections 1, 2, 3, 4, 5, 6; source blob 7fefc9fc6ba31e753fa3400846c3d5e91f27743f
- F60: sections 5; source blob 41a5f8dd7ff69678b79e33f32f141246f73d95b8
- F62: sections 1, 2, 3, 4; source blob 01672dda79df07f2e750b06289b21bd906ff6ce2
- F63: sections 1, 2, 3, 4, 5; source blob 5264a7223a6228a40e860b6e8036df4d94a4587f
- F64: sections 1, 2, 3, 4, 5; source blob ebc986c985d8ad9660e876339b0889633efc023c
- F65: sections 1, 2, 3, 4, 5; source blob 5152225eaafc9c4887b0a34789ff94c829151bf3
- F66: sections 1, 2, 3, 4; source blob de0ef7f651d6a9ed1fe11bb946aa2995e16e4a3e
- AR04: adaptive normal form, height, dyadic pruning, positive CRT family; source commit 3ff132f9ea9876773f6f9538659c1f7295985cbe


## Candidate AR05 — Exact relaxed descent minimum via cubic/quartic compression

**Status:** PRIORITY UNRESOLVED; not a new Beal proof. Full proof and known ingredients below. The Catalan consequence is background only; the candidate is the combined compression theorem.

# PROOF-AR05 — Compressed adaptive descent: exact relaxed minimum

Throughout let 0<x<y, gcd(x,y)=1, N=y-x, H=x+y, and assume the unique even term of (x,y,H) is divisible by 8. Use the AR04 family (d,mx+d,mx+2d), where d|N, g=N/d, gcd(m,d)=1, gm>=2. A RELAXED admissible pair means d>1 is a perfect power of exponent >=3, output even term divisible by 8, and mx+2d<H. It does NOT mean all three output terms are powers.

## 1. Unit and proper divisor
For d=1 the two remaining terms are consecutive integers >1. Mihailescu's theorem gives only 8 and 9 as consecutive nontrivial perfect powers, and 9 has depth 2, so no genuine Beal output arises. This is a standard consequence, not a novelty candidate. Also every strict descent has g>=2: if g=1 then m>=2, and the AR04 height difference (m-2)x+(2-g)d is positive. Thus d<N. By AR04, relaxed admissibility implies x,d odd. In particular a difference N with no odd prime of valuation >=3 cannot support genuine descent in this orientation.

## 2. Compression theorem
If any relaxed admissible pair (d,m) exists, there is another (D,M) with D|d, D<=d, M<=m, D congruent to d mod 8, M congruent to m mod 8, and D of one of these forms:
- p^4 for an odd prime p;
- (p1*...*pj)^3 for odd primes, with repetition permitted and 1<=j<=3.
Moreover 1<=M<=63. Consequently the minimum output height over relaxed admissible pairs, if nonempty, is attained in this compressed set. The equivalence concerns EXISTENCE AND MINIMUM HEIGHT in the relaxed problem only; it is not an equivalence for genuine power-preserving descent.

Proof. Write d=a^e with e>=3. If e even (thus e>=4), choose any odd prime p|a and D=p^4. This divides d and both are 1 mod 8. If e odd, write a as a multiset of odd prime factors and work in the Klein four group of units modulo 8, in which every element squares to 1. The product of the multiset has residue a=d mod 8. Select a shortest NONEMPTY subsequence with the same product. If its length is at least 4, either it contains an identity, two equal elements, or three distinct nonidentity elements. Each gives a proper nonempty product-one subsequence which can be deleted while leaving a nonempty sequence with the same product, a contradiction. Hence its length j<=3. Cube its prime product: D divides d (since e>=3) and D=d mod 8. The argument allows prime multiplicities.

Now replace m by the least positive M in its residue class modulo 8 coprime to D; the original m is eligible, so M<=m. AR04's dyadic criterion requires residue m in {1,3,5,7,2,6}. Consider the first eight positive numbers in this class. For each odd prime p dividing D, at most ceil(8/p) of them are divisible by p, because 8 is invertible modulo p. There are at most three distinct such primes; their total coverage is at most ceil(8/3)+ceil(8/5)+ceil(8/7)=7. At least one number is coprime to D. Thus M<=7+56=63. Because D|d<N, g'=N/D>=2; gcd(x,D)=1 and gcd(M,D)=1, so the normalized family is valid. The dyadic condition is unchanged by the two residue-preserving replacements. Its height Mx+2D<=mx+2d<H. This proves compression. The converse is immediate because the compressed set is a subset of the relaxed admissible set. The minimum claim follows by applying compression to a minimizing pair (all heights are positive integers). QED.

Given factorization of N, enumerate odd primes with v_p(N)>=3, take products of one to three primes with multiplicities not exceeding floor(v_p(N)/3), cube them, and add p^4 when v_p(N)>=4. Discard D>=N. For each D inspect M=1..63, or the least coprime positive representative of each of the two allowed residues. The count of candidates is O(k^3) in the number k of eligible primes, excluding the cost of factoring N and integer arithmetic. This is a finite exact test for the relaxed minimum, not a bounded search over all possible input heights. For each fixed residue of D it also suffices to retain the smallest eligible D if M remains coprime, but no such further pruning is asserted here.

## 3. Limits and known ingredients
A genuine Beal descent has the relaxed properties by AR04 and section 1. Therefore failure of the compressed test excludes every genuine descent in this orientation. Passing does not establish genuine descent: replacing d,m need not preserve either mx+d or mx+2d as perfect powers. In particular the theorem does NOT bound m by 63 in the genuine problem. No claim that every hypothetical counterexample passes the relaxed test, no new Beal signatures solved, no proof of Beal. The obstruction is precisely preservation of the last two global valuation vectors. The small-group subsequence argument is classical zero-sum theory (D(C2 x C2)=3); the unit exclusion is a standard consequence of Catalan. The combined compression/minimum criterion is a candidate for originality only, priority unresolved.

Prior-art screen 2026-12-09: queries 'zero sum sequences Klein four group Davenport constant 3 minimal product subsequence', 'perfect power divisor modulo 8 cube fourth power divisor generalized Fermat descent Beal', 'Mihailescu Catalan theorem consecutive perfect powers 8 9'. Related: Tauno Metsankyla, Catalan's conjecture: another old Diophantine problem solved, Bull AMS 41 (2004), DOI 10.1090/S0273-0979-03-00993-5; Sequences not containing long zero-sum subsequences, DOI 10.1016/j.ejc.2005.06.001; classical Davenport constant formula for rank two, Electronic J Combin 29(3) (2022), P3.12. This limited search did not identify the particular AR04 compression/minimum criterion; not an exhaustive audit.

## 4. Reproduction
node beal-search/verifyAR05.mjs
Bounded exact integer regressions only, no external CAS. See HANDOFF-AR05 for measured counts.


## Candidate AR06 — Exact single-prime shared-exponent adaptive descent parameter elimination

**Status:** PRIORITY UNRESOLVED. The combined criterion and its residue coupling are candidates; classical tools and standalone support lemma are not asserted original. Full proof and limitations follow.

# PROOF-AR06 — Prime-support budget and exact common-exponent branch of adaptive descent

Let the AR04 output be (d,mx+d,mx+2d) with d>1 odd, gcd(x,d)=gcd(m,d)=1, d|N=y-x, g=N/d, gm>=2. A genuine output has d a perfect power of exponent >=3 and mx+d=B^q, mx+2d=C^r with q,r>=3 and B,C>1. Then B,C coprime. Put k=gcd(q,r), U=B^(q/k), V=C^(r/k). Hence d=V^k-U^k, gcd(U,V)=1 and V>U>=2. For positive integers omega counts distinct prime factors and Omega counts with multiplicity; both are 0 at 1.

## 1. Prime-support budget (classical factorization consequence)
For every odd positive difference d=V^k-U^k, coprime V>U>=1, k>=1, we have
 omega(d)>=omega(V-U)+Omega(k).
Proof. Take a chain of divisors 1=k0,k1,...,kt=k, where ki/ki-1=li is prime and t=Omega(k). Let A=V^ki-1, T=U^ki-1, E=A-T, Q=(A^li-T^li)/(A-T). All E,Q are odd and A,T coprime. If an odd prime P divides both E and Q, then Q=li*T^(li-1) mod P, so P=li; by odd-prime LTE its valuation in Q is exactly 1. Thus the product of prime powers of Q supported on E is at most li (also when li=2, when there are no shared primes). But Q=sum_{j=0}^{li-1} A^(li-1-j)T^j > li because A>T>=1. Therefore Q has at least one prime not dividing E. Each chain step introduces a new distinct prime, proving the inequality. QED.
In particular, gcd(q,r) has at most omega(d) prime factors with multiplicity. This is a necessary condition on actual outputs, not on AR05's relaxed compression. The argument is elementary and closely related to classical primitive divisor theory; no originality asserted for this lemma alone.

## 2. Single-prime support: complete classification of shared exponents
Assume d=P^a for an odd prime P, a>=3, and k>1. Section 1 implies k is prime and V-U=1. Write k=l. The quotient V/U mod P has exact multiplicative order l: its lth power is 1, but it is not 1 because V-U=1. Thus l|P-1 (and P!=l). If l=2, q,r even and >=4, so U,V themselves are nontrivial perfect powers. Mihailescu forces U=8,V=9, giving d=17, contrary to a>=3. Hence l is odd and >=3. If both q/l and r/l exceed 1, the same theorem forces U=8,V=9, q=3l,r=2l, and d=9^l-8^l. This last necessary case is not asserted impossible. If l divides a, Fermat's Last Theorem excludes d=P^a=V^l-U^l. Consequently l does not divide a. These are restrictions on genuinely shared exponents; no restriction on the coprime-exponent case is claimed.

## 3. Exact adaptive coupling and residue obstruction
For arbitrary k>1, the identity
 mx=2U^k-V^k
 implies that 2 is a kth power in (Z/xZ)^* when x>1: U,V are units modulo x because gcd(x,d)=1. (If x=1 the condition is vacuous.) AR04 requires x odd. For each odd prime S with S^h exactly dividing x, set phi=S^(h-1)(S-1). The cyclic structure of units mod S^h gives the equivalent local criterion
 2^(phi/gcd(k,phi))=1 mod S^h.
These local criteria together are equivalent to existence of a unit kth root of 2 modulo x by CRT, but NOT to existence of output roots or of descent. Additionally, if S^b|k for b>=1, raising a root to k(S-1) and applying LTE to its (S-1)st power shows
 v_S(2^(S-1)-1)>=min(h,b+1).
Indeed the root raised to S-1 is 1 mod S by Fermat, and its kth power is 1 mod S^(b+1); it equals 2^(S-1) mod S^h. For an original perfect-power x, every h>=3, hence a shared exponent containing a prime S|x forces S to be a base-2 Wieferich prime. No assertion that such primes never occur.

If mx is itself a kth power for k>=3, then mx,V^k,U^k form the primitive nonconstant arithmetic progression mx+V^k=2U^k, excluded by Darmon-Merel (including the classical small-exponent cases). In particular for m=1, a shared divisor k>=3 of the input power exponent of x and both output exponents cannot occur. This is an application of an established theorem, not an original proof.

## 4. Exact parameter elimination for the genuine single-prime, shared-exponent branch
Given a primitive input x<y with even term divisible by 8, and fixed odd prime power d=P^a|y-x, a>=3, the AR04 family contains a genuine strict descent with this d and with a shared exponent >1 IF AND ONLY IF the following finite algebraic criterion succeeds:
 (i) x odd, d<y-x;
 (ii) choose an odd prime l|P-1 with l not dividing a;
 (iii) find an integer U>=2 satisfying (U+1)^l-U^l=d;
 (iv) E=2U^l-(U+1)^l>0, x|E, and (U+1)^l<x+y.
The prime-power difference function in (iii) is strictly increasing on positive integers by the binomial expansion, so U, if present, is unique for each l. Its range is bounded since d>=l*U^(l-1); it can be found by exact integer bisection without enumerating m. The modular conditions of section 3 may be used before finding U.

Necessity follows from sections 1-3 and AR04. For sufficiency set m=E/x, g=(y-x)/d. Then gcd(E,d)=gcd(U^l,d)=1 (because gcd(U,U+1)=1), so gcd(m,d)=1; g>=2, gm>=2. The normalized map is valid, and mx+d=U^l, mx+2d=(U+1)^l. These and d=P^a are powers of exponent >=3, with primitive positive additive output and strictly smaller height. Thus the criterion is EXACT for existence in this branch, not merely a local necessary filter. It does not show success for any hypothetical counterexample, nor exclude the shared-exponent branch altogether. It does not classify multi-prime d or coprime q,r, and does not assume AR05's relaxed compression preserves global powers. The new research candidate is the combined adaptive parameter-elimination criterion and residue coupling, NOT the classical LTE/Catalan/FLT/Darmon-Merel statements or the standalone support inequality.

## 5. Prior-art screen and limitations
2026-12-09 queries: difference of powers prime power coprime integers x^n-y^n prime power lifting exponent consecutive bases; Zsigmondy theorem difference powers primitive prime divisor coprime a b prime power; lifting the exponent lemma odd prime difference powers valuation; Darmon Merel x^n+y^n=2z^n arithmetic progression perfect powers theorem; Mihailescu Catalan consecutive perfect powers 8 9 survey.
Related sources: Pongsriiam, JIS 24 (2021), article 21.10.1, Lemma 2 https://cs.uwaterloo.ca/journals/JIS/VOL24/Pongsriiam/pong23.pdf ; Seraj, Rigorous Elementary, chapter 13 (LTE and Zsigmondy) https://www.math.aau.at/OeMO/Downloads/datei/1207/download ; Schoof, Catalan's Conjecture, https://doi.org/10.1007/978-1-84800-185-5 ; Darmon–Merel, https://doi.org/10.1515/crll.1997.490.81 . The individual tools are classical. The specific combined AR04 branch-elimination criterion was not identified in this limited search; PRIORITY UNRESOLVED. No full-literature audit, no independent peer review, no new Beal signatures solved and no proof of Beal.

Reproduce: node beal-search/verifyAR06.mjs. Tests are bounded regressions of integer identities and local criteria, not a proof of global existence.


## Candidate AR07 — Coupled CRT and bounded-height global reconstruction for coprime exponents

**Status:** PRIORITY UNRESOLVED; combined adaptive criterion only, not a claim of originality for classical CRT or unit group arithmetic. Full proof and limitations follow.

# PROOF-AR07 — Coupled CRT root torsor and exact bounded-window reconstruction

Let x<y be positive coprime integers, N=y-x, H=x+y, and fix odd x>1 and odd d>1 with d|N, d<N. Then gcd(x,d)=1, g=N/d>=2. For fixed q,r>=3, a genuine AR04 descent with these output exponents requires d itself to have perfect-power depth >=3 and B^q=mx+d, C^r=mx+2d, with integer m>0, gcd(m,d)=1 and C^r<H. No claim is made that every input admits such a descent. Input powers are not needed for the following conditional theorem.

## 1. Coprime-exponent simultaneous root parametrization
Assume gcd(q,r)=1. Choose u with u=0 mod q and u=1 mod r, for example 0<=u<qr. Work in the abelian unit group G=(Z/xZ)^*. Define T=2^u*d in G. The congruences b^q=d and c^r=2d in G are equivalent to a single root equation w^(qr)=T, with a bijection
 b=w^r*2^(-u/q), c=w^q*2^((1-u)/r).
Here negative powers denote modular inverses. Direct raising proves the forward construction. Conversely let b'=b*2^(u/q), c'=c*2^((u-1)/r), so b'^q=c'^r=T. Pick integers alpha,beta with r*alpha+q*beta=1. Then w=b'^alpha*c'^beta has w^r=b' and w^q=c', using the equality b'^q=c'^r. Thus w^(qr)=T and w is unique: the quotient of two such w would have both qth and rth powers 1, hence be 1. This proof works in any abelian group with a designated unit 2.

For each prime power P^h exactly dividing odd x, write phi=P^(h-1)(P-1), e=gcd(qr,phi). Cyclicity of its unit group yields local solubility iff T^(phi/e)=1 mod P^h; when soluble the root count is e. CRT gives total pair count product(e), or zero if any criterion fails. In particular if gcd(qr,phi(x))=1 the unique w=T^v mod x with qr*v=1 mod phi(x) exists, and both root residues follow without root enumeration. This is a standard group-theoretic parametrization specialized to the adaptive family; no novelty claimed for CRT or the cyclic group root criterion individually.

## 2. Global reconstruction theorem
Define floorRoot(n,e) as the exact largest nonnegative integer a with a^e<=n. Every strict descent must lie in the two inclusive integer intervals
 I_B=[floorRoot(d,q)+1, floorRoot(H-d-1,q)],
 I_C=[floorRoot(2d,r)+1, floorRoot(H-1,r)].
An interval is empty if its lower endpoint exceeds its upper endpoint. These endpoints follow from m>0 and C^r=B^q+d<H, and use no real approximation.

For each w from section 1 recover its b,c residues. Lift them to B in I_B and C in I_C. Keep exactly those pairs with C^r-B^q=d and gcd((B^q-d)/x,d)=1. Since the congruence gives integral m=(B^q-d)/x and the interval gives m>0, all retained pairs define valid strict primitive AR04 descents, and every such descent occurs exactly once by section 1. The checks include full integer equalities, not merely congruences.

One can avoid a Cartesian product of lifts: choose either side and for each of its root residues modulo x lift to its interval, then compute the other root by exact floorRoot and demand equality, and check its residue or full local pair. If both intervals have endpoint difference <x, each w has at most one lift on each side; the exact candidate count is at most product(e). More generally if just one interval has difference <x, using that side gives at most product(e) candidate integers, with possible duplicates across w removable. This is an upper bound on the number of global candidate checks, NOT a complexity bound on factoring x or obtaining modular roots.

In particular let L=max(q,r). If H<=x^L then the root of the corresponding term is strictly less than x, so its interval has width <x. Therefore in this region there is an exact decision procedure for fixed d,q,r with at most product(e) root checks, independent of the range of m. If also gcd(qr,phi(x))=1, at most ONE integer candidate remains: compute its unique residue, lift to the larger-exponent interval if possible, recover the other root, and check the equality and gcd. This is an unconditional theorem for this specified branch, not a theorem that any global output exists. In the unbalanced region where both windows can contain many lifts, no uniform bound of this type is asserted.

## 3. Exact reduction of exponent labels
Every nonunit perfect power with exponent >=3 admits a representation of exponent 4 or an odd prime: an exponent with odd prime divisor can be reduced to that prime; otherwise it is a power of 2 at least 4. Thus a search for genuine outputs can restrict the exponents to these labels without loss. If the original exponents q,r are coprime, their reduced labels remain coprime. Since B,C>=2 and their powers are <H, each label is <=floor(log_2(H-1)), computable by integer bit length. This observation is standard; it does not give a uniform bound independent of H.

## 4. Scope and prior art
The combined root-residue parametrization plus exact AR04 height-window reconstruction is a candidate for originality, PRIORITY UNRESOLVED. It is not a global invariant proving descent; it is a conditional exact decision method for fixed d,q,r and a restricted-height candidate bound. In particular AR05's compressed d set is not valid for this genuine test, and the bound of one candidate does not imply it succeeds. No new Beal signatures solved. Factoring x and root extraction may be expensive. Tests below include arbitrary odd d and smaller exponents as synthetic positive controls; they are not counterexamples to Beal.

Focused searches on 2026-12-09: generalized Fermat equations congruence local solubility coprime exponents prime power residue cyclic group simultaneous power congruences; Davenport generalized Fermat equation primitive solutions local obstructions power residues congruences Beal. Relevant literature: Ratcliffe and Grechuk, Generalized Fermat equation: A survey of solved cases, Expositiones Mathematicae 43 (2025), DOI 10.1016/j.exmath.2025.125688; Arango-Pineros, Keyes and Kobin, On p-adic solubility of Ax^ell+By^m+Cz^n=0, arXiv:2608.18525. These cover generalized Fermat and local solubility, not a confirmed priority comparison of our specific reconstruction scheme. The limited search did not establish novelty, and no exhaustive prior-art audit or independent review was performed.

Reproduce node beal-search/verifyAR07.mjs. Bounded exact BigInt regressions check the local bijection and global reconstruction against direct finite enumeration; they do not prove global descent.


## Candidate AR08 — Prime-power gap rigidity across unlike shared exponents

**Status:** PRIORITY UNRESOLVED. Full proof below. Classical support lemma, Bernoulli and convexity are background; the specific unlike-exponent rigidity and adaptive coupling are the candidates.

# PROOF-AR08 — Prime-power gap rigidity across unlike shared exponents

## 1. Gap inequalities (elementary global lemma)

Let k,l>=2 be distinct coprime integers, T>=2 an integer, and W=T^(kl). Define the adjacent power gaps at W
 L_k = W-(T^l-1)^k, R_k=(T^l+1)^k-W,
 L_l = W-(T^k-1)^l, R_l=(T^k+1)^l-W.
Then L_k<R_l and R_k<R_l if k<l; L_k>R_l and R_k>R_l if k>l. In particular L_k!=R_l.

Proof. Put a=T^(-l), b=T^(-k), both in (0,1). The normalized gaps are L_k/W=1-(1-a)^k and R_l/W=(1+b)^l-1. If k<l then a<b, k<l, so Bernoulli gives L_k/W<=ka<lb<=R_l/W; also (1+a)^k<(1+b)^l proves R_k<R_l.

If k>l, Bernoulli applied to (1-a)^(-1)>=1+a gives L_k/W>=ka/(1+ka). Since lb<1, the binomial coefficient bound binom(l,j)<=l^j gives R_l/W<=lb/(1-lb). The first bound is strictly greater than the second whenever ka-lb>2klab, equivalently k*T^k-l*T^l>2kl. This holds because T^k>=2*T^l, T^l>=2^l>=2l for l>=2, and (2k-l)>k. Thus L_k>R_l. Strict convexity gives R_k>L_k, proving the remaining comparison. All inequalities are exact; no asymptotic approximation. QED.
For k=l, at any integer kth power W with base >=2, the forward gap is strictly larger than the backward gap by strict convexity. This case does not require W=T^(k^2).

## 2. Odd prime-power gap forces consecutive roots

Recall the AR06 support lemma: for coprime positive integers V>U and odd d=V^k-U^k, omega(d)>=omega(V-U)+Omega(k). For completeness: refine k into successive prime factors ell; at each step E=A-B and Q=(A^ell-B^ell)/(A-B) are odd, gcd(A,B)=1, and a prime dividing E and Q must equal ell. By odd-prime LTE its valuation in Q is 1. If ell=2, there is no shared prime since E and Q are odd. But Q>ell since A>B>=1, so at least one new prime divides Q. Induction gives the stated bound. Thus if d is an odd prime power and k>1, k is prime and V-U=1. This is classical factorization/LTE, not claimed novel.

## 3. Global unlike-exponent rigidity theorem

Suppose X=A^p, X+d=B^q, X+2d=C^r, with A,B,C>=2, p,q,r>=2, d an odd prime power and gcd(X,d)=1. Then at least one of gcd(p,q), gcd(q,r) equals 1.

Proof by contradiction. Put k=gcd(p,q)>1 and l=gcd(q,r)>1. The adjacent terms are coprime since gcd(X,d)=1. Section 2 applied to each adjacent gap shows both k and l are primes, and both pairs of corresponding roots are consecutive. Let W=X+d. If k=l, the two gaps equal d but strict convexity makes this impossible. Otherwise k,l are distinct primes, and W is both a kth and an lth power. By unique factorization W=T^(kl) with T>=2. The first gap is L_k and the second is R_l from section 1. Their equality is impossible in either ordering of k,l. QED.

The theorem requires no assumption that the common difference itself has depth >=3, and permits squares as endpoints. It is not the unrestricted assertion that primitive arithmetic progressions of three unlike perfect powers do not exist. It also does not rule out configurations where one or both adjacent exponent gcds are 1. Equivalently, if all three nonunit terms are powers, the gcd statement applies to their maximal power depths as exponents.

## 4. Coupling original and transformed triples

For an AR04 descent with m=1, x=A^p>1, d=P^a (P odd prime, a>=3), and mx+d=B^q, mx+2d=C^r, section 3 applies directly to x,x+d,x+2d. Therefore gcd(p,q)>1 forces gcd(q,r)=1 and conversely gcd(q,r)>1 forces gcd(p,q)=1. The theorem applies also if mx>1 is itself a perfect power, using its exponent in place of p; no assertion that a general m makes mx a perfect power.

A second coupling uses an actual original term y. Suppose N=y-x=P^b, d=P^a with 1<=a<b, and x=A^p, y=Y^s, x+d=B^q, all bases >=2, exponents >=2, gcd(x,N)=1. If k=gcd(p,s)>1 and l=gcd(p,q)>1, section 2 again forces k,l to be primes, now both forward gaps based at x. If k=l, both gaps would equal the unique forward gap, contradicting N>d. If k!=l, write x=T^(kl). Then N=R_k, d=R_l; section 1 implies k>l. Thus simultaneous shared exponents force a strict ordering. In particular if p has only one distinct prime factor, the two gcds cannot both exceed 1. This corollary uses the original global y power and the strict proper-divisor relation, not just residues. Neither corollary involves the original z power except through AR04 height/primitivity context; the planned use of all three original powers simultaneously remains unsolved.

## 5. Prior art and scope

Focused web screen on 2026-12-09: 'three perfect powers arithmetic progression prime power common difference adjacent exponents coprime consecutive roots difference of powers'; 'Darmon Merel arithmetic progression perfect powers different exponents three terms prime power common difference'. Related: N. Bruin, K. Gyory, L. Hajdu, Sz. Tengely, Arithmetic progressions consisting of unlike powers, https://www.academia.edu/15373633/Arithmetic_progressions_consisting_of_unlike_powers ; L. Hajdu, Powerful arithmetic progressions, https://www.sciencedirect.com/science/article/pii/S0019357709000123 ; M. A. Bennett, N. Bruin, K. Gyory, L. Hajdu, Powers from products of consecutive terms in arithmetic progression, DOI 10.1112/S0024611505015625. These sources discuss broader perfect-power progressions; the screen did not establish whether the specific adjacent-gcd rigidity or forward-gap ordering has previously appeared. PRIORITY UNRESOLVED. Standard factorization, Bernoulli and convexity not individually claimed original. The theorem and adaptive coupling are candidates only. No full-literature audit, independent peer review, or new solved Beal signatures. No proof of universal descent or Beal. Tests use exact BigInt inequalities and finite synthetic fixtures, not a proof of novelty or global existence.

Reproduce: node beal-search/verifyAR08.mjs.


## Candidate AR09 — Dyadic midpoint exponent fusion and global factor coupling

**Status:** PRIORITY UNRESOLVED. Candidate is the combined midpoint factor coupling and resulting restrictions; elementary fusion and LTE are standard. Full proof and limitations follow.

# PROOF-AR09 — Dyadic midpoint exponent fusion and global factor coupling

## 1. Exact fusion of two global power conditions

For positive even W, let W=2^t J with J odd, t>=1. Fix exponents q,r>=2. Both W and 2W are respectively qth and rth powers iff q|t, r|(t+1), and J is an lcm(q,r)th power. In particular gcd(q,r)=1 is necessary, so the odd part is a qrth power. Conversely W=2^t K^(qr), K odd, q|t, r|(t+1), suffices, including K=1. This follows by comparing all prime valuations. This elementary identity is not claimed original.

In AR04 with m=1,g=2, x<y, d=(y-x)/2 odd, x,y odd and gcd(x,d)=1, we have y=x+2d, W=x+d, z=x+y=2W. The output is (d,W,y). For a hypothetical genuine descent all five terms x,y,z,d,W are perfect powers of depth>=3. In particular W,z even, so t>=3. The output is strictly smaller because y<z. Section 1 fuses the original z and transformed W power requirements exactly, without invoking any finite-local surrogate.

## 2. Shared input exponent and prime-power difference

Assume x=A^p>1, y=B^s, p,s>=3, d=P^a for odd prime P and a>=3, and k=gcd(p,s)>1. Write x=U^k, y=V^k with coprime odd integers V>U>=3. Since V^k-U^k=2P^a has 2-adic valuation 1, k cannot be even (odd squares are 1 mod 8). For odd k use a chain of prime-factor steps as in AR06, but track only ODD primes: at each step quotient Q=(L^ell-M^ell)/(L-M) is odd, because ell is odd and L,M odd. Any shared odd prime is ell, and LTE gives v_ell(Q)=1 if ell divides L-M. As Q>ell, at least one new odd prime is introduced. Hence omega_odd(V^k-U^k)>=omega_odd(V-U)+Omega(k). The left side is 1, so k is an odd prime, V-U has no odd prime divisor. Odd-exponent LTE at 2 (or the odd quotient) gives v2(V-U)=1; thus V-U=2. Put S=(U+V)/2=U+1, an even integer >=4. We obtain the exact global representation
 x=(S-1)^k, y=(S+1)^k,
 d=D_k(S)=((S+1)^k-(S-1)^k)/2,
 W=S*Q_k(S), Q_k(S)=((S+1)^k+(S-1)^k)/(2S).
Both D_k and Q_k are integer polynomials in S^2; D_k has constant 1 and Q_k has constant k. Q_k is odd, >k, and gcd(D_k,S*Q_k)=1 (because gcd(S-1,S+1)=1 for even S, and W+d=y, W-d=x). Since P divides V^k-U^k but not V-U, V/U mod P has exact order k, so k|P-1.

## 3. Coupling all three original powers with the transformed power

Suppose also W is a qth power and z=2W is an rth power, q,r>=3. Put L=qr. Section 1 gives gcd(q,r)=1 and t=v2(W)=v2(S) with q|t,r|(t+1). The prime k cannot divide r by Fermat's Last Theorem applied to x+y=z. It cannot divide q by AR08: if k divided q, both adjacent exponent gcds for x,W,y would exceed 1, contrary to prime-power gap rigidity. Thus gcd(k,L)=1.

Since Q_k(S)=k mod S^2, gcd(S,Q_k(S))=gcd(S,k). If k divides S, odd-prime LTE applied to V^k+U^k with V+U=2S gives v_k(Q_k)=1. If k does not divide S, Q_k is coprime to S and k need not divide Q_k (in fact Q_k(S)=S^(k-1) mod k by the binomial theorem, so k does not divide Q_k). Comparing odd valuations of W=S Q_k, which must be multiples of L, yields the following exhaustive exact alternatives:
 A. k does not divide S: S=2^t F^L, Q_k(S)=G^L, F,G positive odd, gcd(F,G)=1, k coprime to F G.
 B. k divides S: S=2^t k^b F^L, Q_k(S)=k G^L, F,G positive odd, gcd(F,G)=1, k coprime to F G, b>=1, L divides b+1.
Conversely either alternative with q|t,r|(t+1) gives W a qth power and z an rth power. This converse is only for those two power conditions; it does not force D_k(S) to be a prime power of depth>=3. The factor-coupled identities involve the original x,y,z and the transformed W simultaneously and are not just congruences.

In both alternatives G>=3 because Q_k>k and G odd. Also Q_k(S)<(S+1)^(k-1): the sum (S+1)^k+(S-1)^k is strictly less than [(S+1)+(S-1)](S+1)^(k-1). Consequently
 (S+1)^(k-1)>3^L in A,
 (S+1)^(k-1)>k*3^L in B.
In B, b>=L-1 and S>=2^t*k^(L-1). In A, if L is even then G^L=1 mod 8, and t>=3 implies Q_k(S)=k mod 8, so k=1 mod 8. Also D_k(S)=1 mod S^2; in particular P^a=1 mod 8. These are exact global restrictions and necessary inequalities, not contradictions for all S.

## 4. Scope and research assessment

The result targets m=1,g=2,d an odd prime power, and a shared original exponent k>1. It is not a reduction of arbitrary Beal counterexamples into this branch and does not prove that a suitable d exists. For g=2 the dyadic fusion applies without the shared-exponent or prime-power assumptions, but the polynomial factor split requires them. This is exponent amplification (odd-part exponent L=qr), not a strict descending map on exponent labels. No new unconditional Beal signature solved, no universal descent, no Beal proof.

Prior-art screen 2026-12-09: queries 'perfect powers twice perfect power consecutive valuations x and 2x simultaneous powers generalized Fermat arithmetic progression unlike powers prime power gap', 'difference powers odd bases v2 difference prime power LTE sum consecutive odd powers average generalized Fermat'. Related L. Hajdu, Powerful arithmetic progressions, DOI 10.1016/S0019-3577(09)00012-3; Bennett and Siksek, Differences between perfect powers: The Lebesgue-Nagell equation, DOI 10.1090/tran/8734; Bennett, Bruin, Gyory and Hajdu, Powers from products of consecutive terms in arithmetic progression, DOI 10.1112/S0024611505015625. These concern adjacent Diophantine problems; the search is preliminary and does not establish priority. Classical prime valuation fusion and LTE are not claimed original. The combined AR04 midpoint factor coupling and resulting global constraints are recorded as PRIORITY UNRESOLVED. Independent review absent.

Reproduce node beal-search/verifyAR09.mjs. Exact BigInt regressions include synthetic controls, not actual Beal counterexamples.


## Candidate AR10 — Coupled exact valuations and odd-L pure-support obstruction

**Status:** PRIORITY UNRESOLVED. Candidate is the combination in sections 3–4 under AR09 assumptions, not the known exclusions in section 1 or classical order/LTE ingredients. Full proof and limitations follow.

# PROOF-AR10 — Coupled exact valuations in the midpoint polynomial branch

Assume the AR09 branch: m=1,g=2, x=(S-1)^k,y=(S+1)^k, S even >=4, k odd prime, d=D_k(S)=P^a with P odd prime and a>=3, W=S Q_k(S)=B^q, z=2W=C^r, q,r>=3, L=qr. Here D=((S+1)^k-(S-1)^k)/2 and Q=((S+1)^k+(S-1)^k)/(2S). AR09 proves gcd(q,r)=gcd(k,L)=1, and W=2^t K^L with t=v2(S), q|t,r|(t+1). If k|S, write S=2^t k^b F^L, Q=k G^L, b>=1, L|(b+1), F,G odd coprime to k. Otherwise Q=G^L. All statements below are conditional on this branch, not on arbitrary Beal triples.

## 1. Known global exclusions (not original)

For k=3, D=3S^2+1. Nagell's theorem excludes 3S^2+1=P^a for positive integers S,P and a>=3 (Terai–Takakuwa, On a Diophantine Equation Concerning Eisenstein Numbers, Tokyo J Math 24 (2001), Lemma 2(3), p.431, DOI 10.3836/tjm/1255958185). Thus k>=5. In fact for k>=5, Darmon–Merel's main theorem parts 2 and 3, with modularity of all elliptic curves over Q now established, excludes r divisible by 2 or 3: z would be a square or cube in the primitive equation (S-1)^k+(S+1)^k=z. Also k does not divide a: if it did, (S+1)^k+(-(S-1))^k=2(P^(a/k))^k is a nontrivial primitive solution of the equation excluded by part 1 of that theorem. These applications do not require a bound on S and are not submitted as original. Reference: Darmon–Merel, Winding quotients and some variants of Fermat's Last Theorem, J reine angew Math 490 (1997), 81–100, DOI 10.1515/crll.1997.490.81; authors' copy https://perso.imj-prg.fr/loic-merel/wp-content/uploads/merel-pub/winding.pdf, main theorem p.2. The cube result was conditional on modularity at publication; that premise is now a theorem.

## 2. Prime support of both polynomials (standard cyclotomic argument)

Set V=S+1,U=S-1; gcd(U,V)=1. D and Q are odd, and gcd(D,Q)=1 by AR09. Every prime P0 dividing D is odd, does not divide U V, and V/U mod P0 has exact order k: it cannot be 1 since V-U=2. Thus P0=1 mod 2k. For any odd prime R|Q with R!=k, R cannot divide S, because Q=k mod S^2. The relation (V/U)^k=-1 mod R implies order 2k, since order 2 would give R|2S. Hence R=1 mod 2k. Consequently G=1 mod 2k in either AR09 factor branch. These order statements are standard; they are used below to obtain simultaneous stronger congruences.

## 3. Exact coupled valuation theorem (k divides S)

Suppose k>=5 and b=v_k(S)>=1. Binomial expansion gives
 D=1+binom(k,2)S^2+binom(k,4)S^4+...+k S^(k-1),
 Q=k+binom(k,3)S^2+binom(k,5)S^4+...+S^(k-1).
Every nonconstant coefficient of D is divisible by k exactly once (k prime, index between 1 and k-1). Its lowest nonconstant term has valuation 2b+1, strictly below all others. For Q-k, the coefficient binom(k,3) has valuation 1; every later nonleading coefficient also has valuation 1, and the leading monomial has valuation (k-1)b>2b+1. Therefore
 v_k(D-1)=2b+1, v_k(Q/k-1)=2b.
By section 2, P=1 mod k and G=1 mod k. By section 1 k does not divide a, and AR09 gives k coprime to L. Applying odd-prime LTE to D=P^a and Q/k=G^L proves the simultaneous EXACT identities
 v_k(P-1)=2b+1, v_k(G-1)=2b.
In particular P>=1+2k^(2b+1), G>=1+2k^(2b), since both are odd. As b>=L-1, these are explicit exponential lower bounds in the fused exponent. No conclusion that the bounds are contradictory for arbitrary S.

## 4. Dyadic valuation and odd-L pure-support obstruction

For any odd prime k>=5 and t=v2(S)>=1,
 v2(Q-k)=2t+v2(k-1)-1.
Proof: binom(k,3)=k(k-1)(k-2)/6 has valuation v2(k-1)-1. For the term of index 2j+1, j>=2, the identity
 binom(k,2j+1)=k(k-1) binom(k-2,2j-1)/[(2j)(2j+1)]
 gives valuation at least v2(k-1)-v2(2j). Hence its S^(2j) multiple has valuation >=2jt+v2(k-1)-v2(2j), strictly above the j=1 valuation: 2(j-1)t>v2(2j)-1=v2(j) for j>=2. Thus there is a unique minimum and no cancellation. Dividing by odd k preserves this valuation.

In the branch k|S with odd L, odd-exponent LTE yields v2(G-1)=2t+v2(k-1)-1. Combining with section 3 gives
 G >= 1+2^(2t+v2(k-1)-1) k^(2b) >= 1+(2^t k^b)^2.
This uses global equality Q=kG^L, not just a finite local power test.
Write M=2^t k^b, so S=M F^L. Since S>=2k, Q<(S+1)^(k-1)< k S^(k-1). For the second inequality, expand (1+1/S)^(k-1), bound binom(k-1,j)<= (k-1)^j, and sum the geometric series: the ratio is <=1/[1-(k-1)/S]<2<k. Therefore
 M^(2L) < G^L = Q/k < S^(k-1) = M^(k-1) F^(L(k-1)).
Consequently M^(2L-(k-1)) < F^(L(k-1)) (negative exponents interpreted as rational numbers).
If F=1, necessarily k-1>2L. In particular NO AR09 solution in the odd-L branch with S supported only on {2,k}, k|S, and k<=2L+1. More generally the inequality constrains how large the additional odd-prime part F must be. This is a genuine exclusion of an infinite restricted subfamily, not a proof of nonexistence for unrestricted F or even L. For even L, LTE instead gives v2(G-1)+v2(G+1)+v2(L)-1=2t+v2(k-1)-1; the odd-L product bound must NOT be transferred to that case.

## 5. Literature, status, scope

Known ingredients: Nagell, Darmon–Merel, prime orders of cyclotomic divisors, binomial coefficients and LTE. Focused web searches 2026-12-09 covered Nagell's 3x^2+1=y^n, Cohn's x^2+3=y^n, Darmon–Merel's generalized Fermat variants, and prime divisors of cyclotomic polynomials. Verified Darmon–Merel main theorem in authors' PDF, and Nagell statement in Terai–Takakuwa's indexed Lemma 2(3) (PDF screenshot access returned a redirect, so the latter statement is based on the indexed text and corroborating Luca/other references). The coupled exact valuations and odd-L support inequality are recorded as PRIORITY UNRESOLVED; no claim that these elementary consequences are absent from all literature. The search did not establish priority, and no independent review. No new unconditional Beal signature solved. No proof of universal descent; the restrictions on an AR09 descent cannot exclude arbitrary hypothetical Beal counterexamples. Mac BNF untouched.

Reproduce node beal-search/verifyAR10.mjs. Tests use exact BigInt synthetic polynomial identities, not genuine Beal solutions. 


## Candidate AR11 — Quantitative finite-local saturation in arbitrary real ratio windows

**Status:** PRIORITY UNRESOLVED. Candidate is the quantitative extension of AR01 to arbitrary signatures and prescribed primitive local neighborhoods with a real balance window; Schur, Hensel, CRT, Möbius inversion and Darmon–Granville are classical. Not a Beal proof. Full proof follows.

# PROOF-AR11 — Quantitative finite-local saturation in arbitrary real ratio windows

## 1. Research reset and statement

Unlike AR04–AR10, this result concerns arbitrary fixed integer exponents p,q,r>=3, without restrictions on shared exponent factors or prime support. It is a limitation theorem for a proposed proof strategy, not an exclusion of a Beal signature.

Fix a finite set S of primes. At each l in S one may prescribe any primitive local solution a_l^p+b_l^q=c_l^r in Z_l, with c_l nonzero and at least one of a_l,b_l a unit, together with any finite requested precision on all three roots. Fix an open real interval (alpha,beta) contained in (0,1). Then there are c>0 and H0, depending on these fixed data, such that for every H>=H0 there are at least c H^(1/p+1/q) distinct primitive positive additive triples X=A^p,Y=B^q,Z=X+Y<=H, A,B>1, with alpha<X/Z<beta, whose first two roots approximate the prescribed local roots and whose Z has exact rth roots in Z_l approximating c_l for each l in S, but whose Z is NOT a nontrivial perfect power in Z. All these triples can be required to have valuation exactly 1 at one fixed prime outside S.

The local data need not be supplied: for every signature and prime l, take a_l=l^h,b_l=1 for sufficiently large h; Hensel at 1 gives c_l^r=1+l^(ph) once ph>2v_l(r). Thus the theorem applies to every finite S even when no prescribed local solutions are given. It does not impose global exact equality on the third term.

## 2. Open local neighborhoods and an external defect prime

At a prescribed local solution, the map c->c^r has nonzero derivative in Q_l at c_l since c_l!=0. Explicitly, if Z=A^p+B^q approximates c_l^r to sufficiently high precision, the Hensel inequality v_l(Z-c_l^r)>2v_l(r*c_l^(r-1)) ensures an exact root c'_l near c_l. By increasing the precision, v_l(c'_l-c_l) can be made at least any requested integer. Choose h_l large enough that A=a_l and B=b_l modulo l^h_l guarantee the desired root precision and at least one unit. This defines fixed residue classes for A,B.

To add a certificate that the third term is not a global power for arbitrary p (including even p), choose a prime s outside S and not dividing p that divides some value of T^p+1. Such a prime exists by Schur's elementary theorem. For completeness, if the set E of prime divisors of values of T^p+1 were finite, take T a positive multiple of all primes in E; then T^p+1>1 is coprime to every member of E, a contradiction. This argument also allows excluding any additional finite set. For the resulting s, take u with u^p+1=0 mod s. Then u is a unit and the derivative p*u^(p-1) is a unit modulo s. Among the s lifts u+j*s mod s^2, exactly one makes (u+j*s)^p+1=0 mod s^2. Choose a different lift v. Require A=v mod s^2 and B=1 mod s^2. Then v_s(A^p+B^q)=1 identically. Thus Z is not an integer power of any exponent >=2. Both roots are units at s.

CRT combines all the conditions into a single residue pair (a0,b0) modulo M=s^2*product_{l in S} l^h_l, with gcd(a0,b0,M)=1. In this residue pair, all the prescribed local conditions and the global nonpower certificate hold automatically. The defect prime s is fixed throughout the subsequent count; it may depend on the input finite set. This extends the AR01 assembly to arbitrary exponents and arbitrary primitive local neighborhoods; elementary Schur, Hensel and CRT themselves are not novelty claims.

## 3. Exact density of primitive pairs in anisotropic boxes

Let 0<a1<a2 and 0<b1<b2 be fixed real numbers. Count positive coprime A,B in the residue pair above with
 a1 H^(1/p) <= A <= a2 H^(1/p),
 b1 H^(1/q) <= B <= b2 H^(1/q).
Write U=H^(1/p), V=H^(1/q), D=floor(min(a2 U,b2 V)). For large H, D grows as a positive power of H.

Möbius inversion gives the exact count
 N(H)=sum_{1<=d<=D, gcd(d,M)=1} mu(d) n_A(d)n_B(d),
where n_A(d) counts A in its box with A=a0 mod M and d|A, and similarly n_B. Divisors sharing a prime with M cannot divide both bases by the primitivity of the residue pair. By CRT, n_A(d)=(a2-a1)U/(Md)+O(1) and n_B(d)=(b2-b1)V/(Md)+O(1), with absolute rounding error at most two. Hence
 N(H) = ((a2-a1)(b2-b1)/M^2) U V * sum_{gcd(d,M)=1, d<=D} mu(d)/d^2
       + O_M((U+V)log(D+1)+D).
The omitted series tail is O(1/D); absolute convergence gives its limiting value
 rho_M=product_{l prime, l not dividing M}(1-l^(-2))
      = (1/zeta(2))*product_{l|M}(1-l^(-2))^(-1)>0.
Since U,V grow as fixed positive powers of H and D is comparable to min(U,V), all error terms are o(UV). Therefore
 N(H) ~ ((a2-a1)(b2-b1)/M^2) rho_M H^(1/p+1/q).
This asymptotic is for fixed M and fixed exponents; no uniformity over growing moduli or changing signatures is asserted.

## 4. Impose the real window without losing the asymptotic exponent

Choose theta strictly between alpha and beta. Pick a point (u0,v0) with u0^p=theta/2, v0^q=(1-theta)/2, both positive. The sum of the two powers is 1/2, and their ratio is theta. By continuity, choose a closed rectangle [a1,a2] x [b1,b2] of positive area around this point, contained in the open region
 u>0, v>0, u^p+v^q<1, alpha<u^p/(u^p+v^q)<beta.
Apply section 3 to this rectangle. For every counted pair A,B, set u=A/U, v=B/V. Then X+Y=H(u^p+v^q)<H and the exact real ratio lies in the prescribed window. Coprimality of A,B implies pairwise coprimality of X,Y,Z. The map (A,B)->(X,Y,Z) is injective for positive bases. All local roots and the external valuation-one certificate follow from section 2. The positive asymptotic constant proves the stated lower bound. Conversely the total number of all pairs A^p+B^q<=H is O(H^(1/p+1/q)), so this false-positive family is of full order of magnitude relative to the ambient two-power count for a fixed signature.

In particular, for fixed hyperbolic signatures (1/p+1/q+1/r<1), Darmon–Granville proves that the actual primitive solution set is finite. Thus within any finite-local test that accepts a primitive local neighborhood of the type specified above, the proportion of actual rth-power triples among accepted primitive two-power pairs in such expanding ratio windows tends to zero. This last assertion uses the known finiteness theorem; the explicit external defect and lower bound do not. It does not settle whether the finite solution set is empty. A test involving an unbounded or input-dependent set of primes, global factorization, effective height bounds, or a genuine global arithmetic theorem is not covered.

## 5. Prior art and status

Related: H. Darmon and A. Granville, On the Equations z^m=F(x,y) and Ax^p+By^q=Cz^r, Bull. London Math. Soc. 27 (1995), 513–543, DOI 10.1112/blms/27.6.513; A. Ratcliffe and B. Grechuk, Generalized Fermat equation: A survey of solved cases, Expositiones Mathematicae 43 (2025), 125688, DOI 10.1016/j.exmath.2025.125688; S. Arango-Pineros, C. Keyes, A. Kobin, On p-adic solubility of Ax^ell+By^m+Cz^n=0, arXiv:2608.18525 (2026), concerning local-solubility densities over varying coefficients, a different counting problem. The coprime-pair Euler product and its proof by Möbius inversion are classical. Preliminary searches 2026-12-09 for generalized Fermat local solubility density and coprime pairs in residue boxes did not establish priority for the specific quantitative AR01 extension; it is recorded as a candidate, PRIORITY UNRESOLVED, with no novelty assertion. No exhaustive literature audit or independent review.

This is not a new unconditional Beal signature exclusion and not a universal invariant yielding contradiction. It quantifies why a proof using only a fixed finite set of local neighborhoods and a real balance constraint cannot infer the missing global power equality. The next direction should use global information sensitive to the complete valuation vector, or a genuine global theorem on heights, rather than adding more fixed congruences. Mac BNF untouched.

Reproduce: node beal-search/verifyAR11.mjs. Tests are exact finite checks of the count formula and constructed nonpower certificates, not proofs of asymptotic convergence or new Beal solutions.


## Candidate AR12 — Quantitative radical saturation under near equality and fixed local data

**Status:** PRIORITY UNRESOLVED. Candidate is the near-equality saturation theorem in sections 2–5, not the elementary exact radical identity or classical counting ingredients. Full proof and limitations follow.

# PROOF-AR12 — Radical defect and quantitative near-equality saturation

## 1. Exact radical identity (elementary background)

Let X=A^p,Y=B^q,Z=C^r=X+Y be a hypothetical primitive Beal triple, with positive bases, H=Z, theta=X/H, sigma=1/p+1/q+1/r, and R=rad(XYZ). Put E=ABC/rad(ABC). Then exactly
 R=H^sigma * theta^(1/p)*(1-theta)^(1/q)/E.
Equivalently log(H/R)=(1-sigma)log H -(1/p)log theta -(1/q)log(1-theta)+log E.
The maximum of theta^(1/p)*(1-theta)^(1/q) on (0,1) occurs at theta=q/(p+q), by differentiation. Consequently R <= H^sigma * (q/(p+q))^(1/p)*(p/(p+q))^(1/q). This is an upper bound on the radical, not an upper bound on height. The identity and maximum are elementary and not submitted as original. An abc-type lower bound on R or upper bound on H would require an additional theorem. Even standard abc finiteness does not establish emptiness.

The following result tests whether a stronger radical exponent can follow from all three global power conditions together with approximate addition and prescribed finite local conditions. It is an obstruction theorem, not an exclusion of a Beal signature.

## 2. Quantitative near-equality saturation: statement

Fix p,q,r>=3, write e=(p,q,r), alpha_i=1/e_i, sigma=sum alpha_i, fix 0<theta<1 and 0<eta<min(alpha_i)/2. Fix any finite set T of rational primes, at each of which a primitive local solution with three nonzero roots in Z_l and any finite precision may be prescribed. Here primitive means no prime divides two roots; this follows from at least one root being a unit in the local equation. If no data are supplied, a local solution exists at every l by taking a=l^h,b=1 and applying Hensel at 1 to c^r=1+l^(ph) for sufficiently large h.

Then for every sufficiently large real H there is a family of at least c H^(sigma-3eta) distinct positive integer triples of pairwise coprime bases (A,B,C), all >1, with exact powers X=A^p,Y=B^q,Z=C^r, and:
- X/H=theta+O(H^-eta), Y/H=1-theta+O(H^-eta), Z/H=1+O(H^-eta);
- 0<|X+Y-Z|=O(H^(1-eta)), and the difference is divisible by all prescribed finite local precision moduli;
- R=rad(XYZ)=(K+O(H^-eta))*H^sigma, where K>0 is fixed;
- all repeated prime factors of the bases are confined to the fixed set T, with fixed valuations.
The constants may depend on all fixed data. In particular with squarefree local roots (valuations <=1), all three bases can be squarefree and K=theta^(1/p)*(1-theta)^(1/q). The conclusion is also possible when T is empty. No assertion about exact equality X+Y=Z, growing sets T, or unbounded prescribed precision is made. Indeed exact equality is deliberately excluded.

## 3. Fixed local factors and CRT

Write the prescribed roots as a_{i,l}, and v_{i,l}=v_l(a_{i,l}), finite because roots are nonzero. Put f_i=product_{l in T} l^(v_{i,l}). The f_i are pairwise coprime by local primitivity. Write A_i=f_i U_i. For each l in T, a_{i,l}/f_i is an l-adic unit (division is in Q_l); require U_i in the corresponding unit residue class modulo l^h_l with h_l at least the requested precision and at least 1. Increase h_l if needed to ensure the desired precision of the equation. Then A_i approximate the specified roots and their l-valuations equal v_{i,l}. Choose a fresh prime s outside T and require A_i=1 mod s, equivalently U_i=f_i^(-1) mod s. Consequently X+Y-Z=1 mod s, excluding exact equality. By CRT these conditions define unit residue classes U_i=u_i mod M, M=s*product_{l in T} l^h_l. In particular each U_i is coprime to every f_j. It remains to select pairwise coprime squarefree U_i in suitable short intervals.

## 4. Squarefree, pairwise coprime triples in anisotropic intervals

Let U_i range over intervals I_i=[c_i H^alpha_i,c_i H^alpha_i+L_i] where c_i>0 fixed and L_i=H^(alpha_i-eta). Restrict to the unit residue classes mod fixed M from section 3. We show the number of triples with all U_i squarefree and pairwise coprime is asymptotic to
 (L_1 L_2 L_3)/M^3 * product_{l prime, l not dividing M} lambda_l,
 lambda_l=(1-1/l)^3*(1+3/l).
The local factor is the probability that none of three independent residues modulo l^2 is divisible by l, or exactly one is divisible by l but not by l^2. The two disjoint possibilities give (1-1/l)^3+3(1/l-1/l^2)(1-1/l)^2. In particular lambda_l=1-O(l^-2)>0, and the infinite product converges to a positive number.

For a fixed cutoff J, impose these conditions at all primes <=J not dividing M. CRT and interval residue counts L_i/modulus+O(1) give the asymptotic with the finite product as H->infinity. We show the proportion of remaining bad triples has limsup O_M(1/J) relative to L_1 L_2 L_3, uniformly as J increases after taking H large.

For a square divisor l^2 of U_i with l>J, l=O(H^(alpha_i/2)), the count in I_i is at most L_i/l^2+2, ignoring the progression. After multiplying by counts of the other two intervals and normalizing, the union bound is
 O( sum_{n>J} n^-2 + H^(alpha_i/2)/L_i )
 = O(1/J + H^(eta-alpha_i/2)).
This tends to O(1/J) because eta<alpha_i/2.

For a common prime l>J of U_i,U_j, l<=O(H^min(alpha_i,alpha_j)). The pair count is at most (L_i/l+2)(L_j/l+2). Summing over all integers in this range rather than just primes, and normalizing by L_i L_j, gives
 O(1/J + log H*(1/L_i+1/L_j) + H^min(alpha_i,alpha_j)/(L_i L_j)).
The last exponent is 2eta-max(alpha_i,alpha_j)<0. Again the limsup is O(1/J). Sum over the three individual square-divisor conditions and the three pairs. Because M is fixed, the same tail bound is valid relative to the progression count L_1 L_2 L_3/M^3 with a constant depending on M. The finite product tends to the positive infinite product. Squeezing the full count between the truncated count and that count minus the union bound, and then sending J to infinity, proves the claimed asymptotic. This proof uses only elementary CRT and estimates on integer sums, not a prime distribution theorem. It does not claim uniformity in M.

## 5. Real near-equality and exact radical saturation

Choose c_1=theta^(1/p)/f_1, c_2=(1-theta)^(1/q)/f_2, c_3=1/f_3 in section 4. Every counted triple satisfies A_i/H^alpha_i=f_i c_i+O(H^-eta). By binomial expansion (fixed exponents) X/H=theta+O(H^-eta), Y/H=1-theta+O(H^-eta), Z/H=1+O(H^-eta). Summing gives the claimed error, nonzero by the fresh prime. Pairwise coprimality follows from that of the f_i, the squarefree U_i and their being units mod M. Moreover E=product_i f_i/rad(f_i) is constant, since the U_i are squarefree and coprime to all f_j. Thus
 R=ABC/E=(theta^(1/p)*(1-theta)^(1/q)/E+O(H^-eta))*H^sigma.
The asymptotic of section 4 supplies a positive multiple of H^(sigma-3eta) triples, all distinct because the bases are positive and fixed exponents define injective power maps. This completes the theorem.

In particular no bound R=O(H^(sigma-epsilon)) with epsilon>0 fixed holds on this larger class, even with arbitrarily chosen finite local precision, exact global powers for ALL three terms, and a polynomially small relative additive defect. Unlike AR11, the third term is now a global exact power; what has been relaxed is the exact additive equality. It is crucial not to confuse this theorem with the corresponding assertion for true solutions. It does not contradict abc, whose hypothesis is EXACT addition. It shows that any successful stronger radical exponent must use a genuinely stronger consequence of exact addition, not just fixed local conditions, approximate balance, and the power conditions. The gap to exact equality is still potentially large in absolute value. No claim is made for error O(1) or for error <1.

## 6. Literature and scope

Screened 2026-12-09: generalized Fermat near solutions squarefree bases radical almost solutions; pairwise coprime squarefree tuples in short intervals; Beal abc quality bound. Related literature: Ratcliffe and Grechuk, Generalized Fermat equation: A survey of solved cases, Expositiones Mathematicae 43 (2025), 125688, DOI 10.1016/j.exmath.2025.125688; Laszlo Toth, On the Asymptotic Density of k-tuples of Positive Integers with Pairwise Non-Coprime Components, JIS 27 (2024), Article 24.8.5, https://cs.uwaterloo.ca/journals/JIS/VOL27/Toth/toth27.html ; classical squarefree count https://mathworld.wolfram.com/Squarefree.html. The fixed-modulus squarefree and coprimality ingredients are classical. The specific quantitative near-equality saturation combining all three global powers, arbitrary prescribed finite local neighborhoods, and the sharp radical exponent is recorded as a candidate, PRIORITY UNRESOLVED. This preliminary search does not establish novelty. No independent review.

No new unconditional Beal signature solved, no universal contradiction, no proof of Beal. Mac BNF untouched. The exact radical identity is not proposed as new; the near-equality limitation is the research contribution. Reproduce node beal-search/verifyAR12.mjs. Tests are finite exact regressions, not proofs of asymptotic behavior.


## Candidate AR13 — Exact rational saturation rigidity of a primitive unit equation

**Status:** PRIORITY UNRESOLVED. Candidate is the exact numerical six-solution theorem and its adaptive descent obstruction, not standard Smith arithmetic or general S-unit theory. Full proof and limitations follow.

# PROOF-AR13 — Exact rational saturation rigidity of a primitive unit equation

## 1. Statement

Let X,Y,Z>1 be pairwise coprime positive integers with X+Y=Z. Put u=X/Z, v=Y/Z. Let Gamma+ be the saturation of the subgroup generated by u,v in the positive rationals: w belongs to Gamma+ iff w=u^a v^b for rational a,b (with the positive real interpretation) and w is rational. Equivalently w^n belongs to <u,v> for some positive integer n. Set Gamma=±Gamma+.

The only positive ordered solutions a+b=1 in Gamma+ are (u,v),(v,u). The only ordered solutions in Gamma are the six pairs
 (u,v),(v,u),(1/u,-v/u),(-v/u,1/u),(1/v,-u/v),(-u/v,1/v).
They are distinct because u,v are positive and distinct (X=Y would contradict coprimality with X>1).

This is a numerical rigidity result for each actual primitive additive triple, not a functional identity on a variable ratio as in AR03. No exponent assumptions or bounded-height hypothesis is used.

## 2. Proof by valuation rays and exact archimedean addition

Let A,B be positive members of Gamma+ with A+B=1. Write A=u^a v^b, B=u^c v^d for rational coefficients. Their representations are unique since u,v are multiplicatively independent: a prime dividing X sees only the exponent a, and a prime dividing Y sees only b. For each prime l, write the vector of valuations of A,B as a column. If l divides X, the vector is v_l(X) times R1=(a,c); if l divides Y it is v_l(Y) times R2=(b,d); if l divides Z it is v_l(Z) times R3=(-a-b,-c-d). These three directions sum to zero. Each support is nonempty since X,Y,Z>1.

For any rational solution A+B=1, the nonarchimedean valuation rule implies the vector (v_l(A),v_l(B)) is either zero or on exactly one of the three positive rays generated by e1=(1,0), e2=(0,1), e3=(-1,-1). Indeed unequal valuations have minimum zero, and equal valuations cannot be strictly positive. Thus each R_i is zero or lies on these positive rays.

Any nontrivial collection of at most three such vectors summing to zero must have exactly one on each ray, and all three coefficients equal: the total coefficient on e1 and on e2 must equal the total on e3. The all-zero case gives A=B=1, impossible. Hence for some rational lambda>0 and permutation pi, R_i=lambda e_{pi(i)}. Consequently A,B are the lambda powers of two ratios of the original terms, with a common denominator determined by the block mapped to e3. Since A,B<1 and lambda>0, that denominator must be Z (the largest original term). Therefore {A,B}={u^lambda,v^lambda}. The function u^lambda+v^lambda is strictly decreasing for positive real lambda, and equals 1 at lambda=1. Exact addition forces lambda=1. This proves the positive assertion.

For any nonzero signed solution a+b=1, if both are positive use the result. Otherwise precisely one, say a, is negative and b>1. The positive pair (1/b,-a/b) lies in Gamma+ and sums to 1. Undoing this normalization and allowing the swapped order gives exactly the six displayed pairs, all of which are in Gamma and satisfy the equation. QED.

Corollary: no rational descent built solely from products, quotients, rational powers that remain rational, and sign changes of the two ratios of an actual primitive nonunit additive triple can create a different primitive additive triple, even if the operations and exponent choices depend on the input. Intermediate irrational monomials that eventually yield rational monomials are covered as well. This does not cover addition/subtraction as intermediate operations, adjoining an independent multiplicative generator, or separate extraction from X,Y,Z outside the ratio group.

## 3. Exact index of the saturated valuation lattice (standard Smith arithmetic)

Let gX,gY,gZ be the greatest common divisors of the positive prime valuations of X,Y,Z, respectively (their maximal power depths). In the lattice Z^S for S=prime support of XYZ, the columns of the original valuation matrix are v(u),v(v). Its rank is two. The gcd of its entries is D1=gcd(gX,gY,gZ). Its two-by-two minors are zero inside one support and up to sign products of one valuation from each of two different supports. Their gcd is D2=gcd(gX*gY,gX*gZ,gY*gZ). The Smith normal form therefore has invariant factors D1,D2/D1, and the index of the original rank-two lattice in its saturation is D2. Equivalently rational exponent pairs (a,b) yield rational u^a v^b iff
 gX*a, gY*b, gZ*(a+b) are all integers.
The quotient Gamma+/<u,v> is finite of order D2. In particular for pairwise coprime maximal depths the original ratio group is already saturated. This formula is an elementary application of Smith normal form, not a priority claim.

If a hypothetical Beal solution has pairwise coprime exponent labels, that alone does NOT imply its maximal depths are pairwise coprime; the formula uses actual depths. The rigidity theorem holds regardless of index, even when it is arbitrarily large.

## 4. Relation to S-unit results and research scope

For a fixed finite set S, the general rational S-unit equation is effectively finite (Mahler, Baker-type bounds). The much smaller Gamma here is a special rank-two subgroup of that group. Beukers and Schlickewei, The equation x+y=1 in finitely generated groups, Acta Arithmetica 78 (1996), 189–199, gives a general bound 2^(8r+8) for a rank-r subgroup of the product multiplicative group and its Q-closure; their general result is not the exact six-solution assertion for this special rational subgroup. A copy is available at https://webspace.science.uu.nl/~beuke106/s-units.pdf . For effective S-unit results see K. Gyory, S-unit equations in number fields: effective results, generalizations, abc-conjecture, RIMS Kokyuroku 1710 (2010), 71–84, https://www.kurims.kyoto-u.ac.jp/~kyodo/kokyuroku/contents/pdf/1710-09.pdf .

Focused searches 2026-12-09: 'unit equation subgroup generated by u and 1-u rational solutions multiplicative subgroup rank two abc disjoint support saturated six solutions'; 'S-unit equation six solutions group generated by x y x+y=1 multiplicative subgroup rational valuation tropical'. The related general unit-equation bounds were located, but no exact priority comparison was established. The three-ray classification and exact six-solution theorem are recorded as PRIORITY UNRESOLVED; they may be known or elementary consequences of known observations. No claim of originality for the valuation rule, Smith normal form or general S-unit theory.

This result does NOT show that the full S-unit group generated by every prime in XYZ has only six solutions. It does NOT exclude other primitive triples sharing prime support or transformations leaving Gamma. It does not prove Beal or solve new signatures; it rules out a specific class of monomial-radical descent on actual solutions, strengthening the scope of AR03. The important next task is to exploit an independent multiplicative direction with an exact addition mechanism, not to seek more maps confined to Gamma. Mac BNF untouched.

Reproduce node beal-search/verifyAR13.mjs. Exact BigInt tests cover valuation ray classification, rational saturation index and actual signed unit solutions within finite exponent windows. The mathematical proof, not the finite regressions, establishes the unbounded theorem.


## Candidate AR14 — Exact rigidity under one fresh disjoint multiplicative direction

**Status:** PRIORITY UNRESOLVED. Candidate is the combination of AR13's ray reduction and the integer/half-integer exclusions for primitive cubefull triples. Classical FLT and LTE are not claimed original. Full proof and limitations follow.

# PROOF-AR14 — Rigidity under a fresh disjoint multiplicative direction

## 1. Statement

Let X,Y,Z>1 be pairwise coprime positive integers, X+Y=Z, such that every nonzero prime valuation of XYZ is at least 3. This includes every hypothetical primitive nonunit Beal counterexample but does not require each term to be a perfect power. Let w>1 be an integer with gcd(w,XYZ)=1. Put u=X/Z, v=Y/Z, and let G be the rational saturation of the positive group <u,v,w>. Thus its elements are rational positive numbers expressible as u^a v^b w^c with rational exponents.

Then the only positive ordered solutions A+B=1 in G are (u,v),(v,u), and allowing signs produces only the six pairs of AR13. In particular no new primitive additive triple, of smaller or larger height, can be obtained by this enlargement. The result is not a statement about extensions in which the new generator shares prime support with XYZ, or about adjoining several independent generators.

## 2. Reduction to one scaled term

Write A=u^a v^b w^c and B=u^d v^e w^f, all exponents rational. Because the four prime supports are nonempty and disjoint, the valuations on the first three supports are respectively positive multiples of R1=(a,d), R2=(b,e), R3=(-a-b,-d-e), while on the fourth support they are multiples of R4=(c,f).

The valuation rule for A+B=1 restricts each direction to zero or one of the positive rays (1,0),(0,1),(-1,-1). The first three directions sum to zero. As proved in AR13, they are either all zero, or a permutation of the three rays with the same positive rational coefficient lambda.

In the all-zero case A,B have only prime divisors of w in their numerator or denominator, and their valuation directions are proportional to a single ray. In the first two rays one of A,B equals 1, impossible. In the third ray A=B, so A=B=1/2. This would require 2|w, impossible: exactly one of X,Y,Z is even and w is coprime to XYZ. The fourth zero direction also gives A=B=1, impossible.

In the nonzero case write A=N1/N3, B=N2/N3 with primitive positive integers N1,N2,N3 satisfying N1+N2=N3. The valuation rays allocate each original support to exactly one of N1,N2,N3. Therefore, disregarding order, their three values are X^lambda,Y^lambda,Z^lambda, with at most one multiplied by a positive integer F=w^mu for rational mu>=0. Indeed the fourth direction is zero or a single ray, and integrality of all individual valuations follows from rationality and primitive reduction. We have gcd(F,XYZ)=1. All X^lambda,Y^lambda,Z^lambda are integers separately, by their disjoint supports. Conversely any such triple satisfying addition lies in the enlarged group after normalization.

Write g for the gcd of all nonzero prime valuations of XYZ. Then lambda*g is an integer. Fermat's Last Theorem forces g<=2, since otherwise X,Y,Z are all gth powers and satisfy addition. Thus lambda is either a positive integer or a nonintegral positive half-integer, with the latter possible only when all three original terms are squares.

## 3. Integer lambda: exclusion of single-term scaling

Let lambda=n>=1. If Z^n receives the factor F, it is the largest term, so F Z^n=X^n+Y^n. For n>1 the right side is strictly less than Z^n by binomial expansion; for n=1 this forces F=1.

If a leg is multiplied, denote it by X (swap X,Y if necessary). The other two terms Y^n,Z^n satisfy Y^n<Z^n, so addition requires F X^n=Z^n-Y^n or F X^n=Z^n+Y^n. Take any prime P|X and h=v_P(X)>=3. For the minus sign, odd-prime LTE yields v_P(Z^n-Y^n)=h+v_P(n). For P=2, Y,Z are odd, Z-Y=X divisible by 8, hence v2(Z+Y)=1; the odd or even version of LTE gives the same formula. If n>=2 then h+v_P(n)<nh, because v_P(n)<=n-1 and h>=3. This contradicts v_P(F X^n)=nh. For n=1 the minus sign gives F=1.

For the plus sign and odd P, Z=Y mod P and Y is a unit, so Z^n+Y^n is nonzero modulo P. For P=2 the valuation of the sum is exactly 1: for even n use the odd-square congruence modulo 4, for odd n use Z=Y mod 4 and preservation of that congruence. Either contradicts the required valuation nh>=3. The only possible integer case is n=1,F=1, recovering the original triple.

## 4. Half-integer lambda: exclusion using a Pythagorean triple

Now let lambda=n/2 with n odd and positive. Write X=U^2,Y=V^2,Z=T^2. Then U,V,T are pairwise coprime positive integers, U^2+V^2=T^2. Every positive prime valuation of U,V,T is >=2, because the corresponding original valuation is even and >=3.

If T^n receives the factor F, then F T^n=U^n+V^n. For n>=3, U/T,V/T are strictly between 0 and 1, and their squared sum is 1, so their nth-power sum is strictly less than 1. Hence F<1, impossible. For n=1, 1<(U+V)/T<2, so F cannot be a positive integer.

If a leg receives F, denote it by U. We must have F U^n=T^n-V^n or F U^n=T^n+V^n. For n=1, multiplying by the complementary T±V gives F*(T±V)=U. Since gcd(F,U)=1, F=1. But neither T-V nor T+V equals U in a positive nondegenerate Pythagorean triple: T<U+V and T>U. Thus n=1 fails.

For odd n>=3, take any P|U and h=v_P(U)>=2. Since (T-V)(T+V)=U^2, both factors have valuations at most 2h, and T,V are units at P. For odd P, whenever the relevant signed nth-power expression is divisible by P, its base expression is divisible by P: T^2=V^2 mod P, so T=±V mod P and n is odd. Applying LTE gives valuation at most 2h+v_P(n); if the signed expression is not divisible by P its valuation is zero. For P=2, T,V are odd and n odd, so v2(T^n±V^n)=v2(T±V)<=2h. In either case the valuation is strictly less than nh, because v_P(n)<=n-2 for n odd >=3 and h>=2. But v_P(F U^n)=nh. Contradiction.

All nonintegral cases fail. Together with sections 2–3 this proves the positive theorem. A signed solution with one negative entry normalizes to a positive solution by dividing by the positive entry greater than 1, exactly as in AR13. Hence the signed list is unchanged. QED.

## 5. Hypotheses matter: an explicit non-Beal control

Take the primitive triple 9+16=25 and the new generator w=7, coprime to 9*16*25. With lambda=3/2, the new terms are 7*9^(3/2)=189, 16^(3/2)=64, 25^(3/2)=125, and 64+125=189. These are pairwise coprime, and their ratios belong to the rational saturation of <9/25,16/25,7>. For example 64/189=(16/9)^(3/2)/7 and 125/189=(25/9)^(3/2)/7. This shows that the fresh-direction rigidity does not hold for arbitrary primitive additive triples. In particular the step excluding the half-integer case uses the lower bound h>=2, which fails at the root 3. The new triple is not a Beal counterexample.

## 6. Literature and scope

Screened 2026-12-09: rational S-unit equations in finitely generated groups and their saturation, disjoint prime supports, Fermat's Last Theorem, lifting-the-exponent identities. Related general bounds: F. Beukers and H.P. Schlickewei, The equation x+y=1 in finitely generated groups, Acta Arithmetica 78 (1996), 189–199, DOI 10.4064/aa-78-2-189-199; E. Bombieri and W. Gubler, Heights in Diophantine Geometry, Cambridge (2006), section 5.2. Fermat's Last Theorem: A. Wiles, Modular elliptic curves and Fermat's Last Theorem, Ann. Math. 141 (1995), 443–551, with Taylor–Wiles. Standard LTE formulas: https://circles.math.ucla.edu/circles/lib/data/Handout-4781-4926.pdf and https://s3.amazonaws.com/aops-cdn.artofproblemsolving.com/resources/articles/lifting-the-exponent.pdf. These ingredients are known. The particular exact fresh-direction rigidity combining AR13 ray geometry with integer and half-integer exclusions is recorded as a candidate, PRIORITY UNRESOLVED. Searches located related general theory but did not establish scientific priority. No exhaustive audit or independent review.

This is another structural obstruction, not a proof of Beal, not a new unconditional solved signature, and not a constructive bridge to a contradiction. It suggests that the next independent direction must interact with at least one original prime-support block, or that more than one new direction or intermediate sums are needed. It does not imply any such method succeeds. Mac BNF untouched.

Reproduce node beal-search/verifyAR14.mjs. Tests verify local valuation estimates on ordinary primitive additive and Pythagorean triples under the relevant local hypotheses, and the explicit non-Beal counterexample to the unrestricted version. No actual Beal counterexample is used or claimed.


## Candidate AR15 — Terminal support/depth normal form and explicit overlapping generator

**Status:** PRIORITY UNRESOLVED. Standard factorization and LTE are not claimed original; candidate is the combined terminal normal form and explicit ratio-group construction. Full proof and limitations follow.

# PROOF-AR15 — Constructive shared-exponent descent and terminal support constraints

## 1. Exact power preservation under odd common-exponent extraction

Let U,V be coprime positive integers. Let n>1 be odd, and choose either T=U^n+V^n and D=U+V, or T=U^n-V^n and D=U-V with U>V. In both cases T=D Q for a positive integer Q, gcd(D,Q)=gcd(D,n). Indeed reduction of the geometric sum quotient modulo D gives n times a unit modulo D (with an irrelevant sign in the sum case). For every prime l dividing D, LTE gives v_l(T)=v_l(D)+v_l(n); for l=2 this follows because the quotient is odd when both bases are odd and n is odd. The formula includes arbitrary composite odd n.

Assume T=A^p with p>=3. Then D is a pth power (allowing 1) if and only if p divides v_l(n) for every l dividing D. Proof: v_l(D)=p*v_l(A)-v_l(n) for all l|D. Thus the exact criterion is both necessary and sufficient for preservation of the specified exponent p, not for preservation of some other exponent. Two useful sufficient conditions are gcd(D,n)=1 (in particular gcd(A,n)=1), or n itself an exact pth power. In the first case coprimality of D,Q also proves the conclusion by unique factorization. All these are elementary factorization/LTE consequences; the individual lemmas are not claimed original.

## 2. A genuine conditional descent, in all orientations

Suppose a primitive positive Beal counterexample has two terms U^n,V^n and the third T=A^p, where n is odd >1, U=B^q,V=C^r with q,r>=3. Depending on which term is largest, T is either the sum or positive difference of U^n,V^n (interchange U,V if necessary). If the criterion in section 1 holds, replace the original three terms by D,U,V, where D is the corresponding sum or positive difference of U,V.

They are primitive because gcd(U,V)=1 and D=U±V. They satisfy exact addition after reordering. Every term is an integer power of exponent >=3: D is a pth power, U=B^q,V=C^r. If D=1 it still qualifies as a power; indeed Catalan excludes any resulting primitive triple with one term 1 and the other two nonunit powers of exponents >=3. In the sum orientation D<U^n+V^n because both U,V>1. In the difference orientation the new largest term U is strictly smaller than U^n. Thus the maximum powered term strictly decreases in either case. This is a genuine constructive descent on the specified conditional class, not an assertion that all hypothetical counterexamples admit it.

There is also a separate square extraction: for T=U^2-V^2 odd and gcd(U,V)=1, U,V have opposite parity and gcd(U-V,U+V)=1. If T=A^p then U-V is a pth power. If U,V themselves are powers of exponent >=3, the same height descent works. This particular argument does not cover sum of squares or an even T; it is standard.

## 3. Explicit overlapping multiplicative direction

Use the saturated ratio group of AR13. Choose the third term T as above and define the positive rational number w=D^n/T. Since D divides T, all primes in w's support divide T. Moreover w!=1: (U+V)^n>U^n+V^n in the sum case, and (U-V)^n<U^n-V^n in the difference case for U>V>0. Hence w has nonempty support overlapping the original support. It is independent of the two original ratio generators over Q: a rational monomial in those ratios with valuations supported only on T must have zero exponents, as is seen by the two other nonempty disjoint prime blocks.

The new ratios U/V=(U^n/V^n)^(1/n) and D/V=(w*T/V^n)^(1/n) lie in the rational saturation of the group obtained by adjoining w. All ratios of the new triple are generated by these two. This constructs a specific overlapping direction rather than merely positing a free independent multiplier. It bypasses AR14's disjoint-support hypothesis. It works for all ordinary primitive additive triples of the specified form, but perfect-power preservation needs section 1 and residual exponents >=3. The generator is rational, not necessarily integral; replacing by its reciprocal leaves the saturated group unchanged.

## 4. Terminal normal form for a minimal counterexample

If any Beal counterexample exists, take one with least maximum powered term H (positive integers are well ordered). Let g_i be the maximal power depth of its three nonunit terms T_i. No term can be 1 by Catalan (if both other terms were 1, the sum is 2, not a power of exponent >=3). Fix any pair i,j, any exponent p>=3 dividing the remaining depth g_k, and an odd integer n>1 dividing gcd(g_i,g_j) such that g_i/n>=3 and g_j/n>=3. Define D as the positive sum or difference of the extracted integer roots T_i^(1/n), T_j^(1/n), according to the original additive orientation. Section 2 implies that some prime l|gcd(D,n) must satisfy p not dividing v_l(n). Otherwise a smaller counterexample would exist.

Consequences:
- For any eligible odd prime n=l, necessarily l|T_k, equivalently l divides its base. This follows from l|D and D|T_k. In fact l|D iff l|T_k for prime n=l by Fermat's little theorem, so for a prime extraction the exact p-preserving condition is l not dividing T_k.
- Every eligible odd prime common to two depth labels is forced into the prime support of the remaining term. The products of such distinct primes divide the corresponding bases. This is a restriction on a minimal counterexample, not an unconditional exclusion of the signature of a larger counterexample.
- If an odd prime l has l^p|gcd(g_i,g_j) and both depths divided by l^p are >=3, the pair is impossible in a minimal counterexample: use n=l^p, whose only nonzero prime valuation is p, so the exact criterion holds irrespective of the arithmetic of the roots.
- More generally an eligible odd n that is an exact pth power is impossible in a minimal counterexample.
- If the pair includes the hypotenuse and both depths are even with residual depths >=3, the remaining term cannot be odd, by the square extraction in section 2.

These are simultaneous constraints on maximal depths and prime support derived using exact addition. Every hypothetical counterexample can be repeatedly reduced whenever one of the sufficient conditions holds, until a terminal one is reached, since H strictly decreases. This does not imply the terminal set is empty. In particular for pairwise coprime depth labels no common extraction is possible; and even a repeated normalized prime exponent need not have residual depth >=3 after extraction. Those cases are not resolved. No new unconditional Beal signature is solved.

## 5. Prior art and status

Focused searches on 2026-12-09 for generalized Fermat common exponent factorization descent and Beal minimum counterexample common exponent LTE located broad generalized Fermat background (M. Waldschmidt, Perfect Powers, https://webusers.imj-prg.fr/~michel.waldschmidt/articles/pdf/PerfectPowers.pdf ; Ratcliffe and Grechuk, Generalized Fermat equation: A survey of solved cases, Expositiones Mathematicae 43 (2025), 125688, DOI 10.1016/j.exmath.2025.125688). The elementary common-power factorization and LTE criterion are standard methods, not a claim of a novel descent in themselves. The combined terminal support/depth normal form with explicit overlapping ratio-group generator is recorded as a candidate, PRIORITY UNRESOLVED; no exhaustive prior-art audit, no independent review, no verified novelty. No universal descent or Beal proof. Mac BNF untouched.

Reproduce node beal-search/verifyAR15.mjs. Exact bounded tests use ordinary primitive sum/difference triples and verify valuation identities, rational generator identities and height reduction without claiming any actual Beal counterexample. Since no primitive Beal counterexample is known, the full simultaneous premises of the genuine descent have no positive numerical fixture. The proof, not the tests, establishes the conditional implication.


## Candidate AR16 — Unequal coordinate extraction rigidity and exact order lattice

**Status:** PRIORITY UNRESOLVED. Candidate is the combined rigidity and order-lattice criterion, not the classical LTE or general multiple-solution theory. Full proof and limitations follow.

# PROOF-AR16 — Unequal coordinate extraction: rigidity and exact order constraints

## 1. Statement

Let x,y,z>1 be pairwise coprime positive integers, x+y=z, and assume the unique even term is divisible by 4. Suppose positive integers a,b,c satisfy x^a+y^b=z^c. Then either a=b=c=1 or:
 (i) a,b,c are pairwise distinct;
 (ii) c>=2 and max(a,b)>c;
 (iii) ord_x(y) divides b-c, ord_y(x) divides a-c, and x^(a-b)=(-1)^(b+1) modulo z (negative exponents are modular inverses). In particular ord_z(x^2) divides a-b.
Here ord_N(t) is the multiplicative order of the unit t modulo N. No assertion is made that the nontrivial case exists or is excluded. All claims use exact addition and are independent of whether the three lower terms have a common power depth.

## 2. Proof of the exponent inequalities and repeated-factor obstruction

If c=1, x^a+y^b=x+y forces a=b=1 since x,y>1. For c>=2, if a,b<=c then x^a+y^b<=x^c+y^c<(x+y)^c=z^c, a contradiction. This proves (ii).

Suppose a=c>=2. Then b>c by (ii), and y^b=z^c-x^c. For every odd prime l|y, the coprime bases z,x are units modulo l and odd-prime LTE gives
 b*v_l(y)=v_l(y)+v_l(c).
For l=2 dividing y, z,x are odd and z+x=2x+y has valuation 1 since 4|y. Both odd and even exponent LTE give exactly the same identity. Therefore y^(b-1) divides c. Since b>c and y>=2, y^(b-1)>=2^(b-1)>=b>c, a contradiction. The case b=c is symmetric.

Suppose a=b=n, hence n>c>=2. If n is even, any odd prime l|z would give x^n+y^n=2y^n mod l, a nonzero residue. If z has no odd prime divisor then z is even, x,y odd, and x^n+y^n=2 mod 4, contradicting 4|z. In fact the latter contradiction applies whenever z is even. Thus n must be odd. Applying the sum version of LTE at each prime of z gives
 c*v_l(z)=v_l(z)+v_l(n).
At 2 the identity follows from odd n and the odd quotient of the sum of odd powers. Therefore z^(c-1) divides n.

On the other hand put M=max(x,y)>=3. Since z=x+y<=2M<M^2, M^n<z^c<M^(2c), so n<2c. Since z>=5, z^(c-1)>=2c for every c>=2 (the first case is immediate and induction multiplies the left side by at least 5). Thus n>=2c, contradiction. All possible equalities between two exponents have been excluded. QED.

The divisibility condition at 2 is substantive: 2+3=5 and 2^4+3^2=5^2 have b=c=2, with the original even term not divisible by 4. This is a counterexample to dropping that condition, not a Beal solution.

## 3. Exact order constraints and their quantitative consequence

Reducing the higher equality modulo x and using z=y mod x gives y^b=y^c mod x. The coprimality permits division and proves ord_x(y)|(b-c). Modulo y the symmetric argument proves ord_y(x)|(a-c). Modulo z, y=-x, so x^a+(-1)^b*x^b=0, equivalent to x^(a-b)=(-1)^(b+1). Squaring gives ord_z(x^2)|(a-b). The signed congruence is stronger than its squared version and should be retained when testing.

Set d_x=ord_x(y), d_y=ord_y(x), d_z=ord_z(x^2). Because all three exponent differences are nonzero in the nontrivial case, |b-c|>=d_x, |a-c|>=d_y, |a-b|>=d_z. Moreover (a-c)-(b-c)=a-b, so the two differences must occupy a rank-two integer lattice
 (s,t)=(a-c,b-c), d_y|s, d_x|t, d_z|(s-t).
This lattice has index d_x*d_y*d_z/gcd(d_x,d_y,d_z) in Z^2. To see this, write s=d_y*u,t=d_x*v. The image of (u,v)->d_y*u-d_x*v modulo d_z is the subgroup generated by d_y,d_x, of order d_z/gcd(d_x,d_y,d_z). The map from (u,v) to (s,t) has determinant d_x*d_y. Multiplying indices proves the formula. Nonzero conditions and the signed congruence restrict this lattice further. This is necessary, not sufficient for equality.

A useful explicit exclusion uses the exact integer upper bound for a,b: x^a<z^c and y^b<z^c. Define A_c=max{j>=0:x^j<z^c}, B_c analogously. If d_y>max(c-1,A_c-c), or d_x>max(c-1,B_c-c), no nontrivial solution exists for that c. Also if d_z>max(A_c-1,B_c-1), no nontrivial solution exists. These follow from a,b>=1 and the strict inequalities. This is a fixed-lower-triple necessary test and not a uniform bound on c.

## 4. Application to Beal descent

Suppose a proposed descent replaces the three terms of a hypothetical Beal counterexample by coordinatewise exact integer roots that are still powers of exponents at least three. Restrict to the same additive orientation. The smaller triple x,y,z is primitive and its even term is divisible by 8, so the theorem applies to the extraction factors a,b,c (a factor 1 means no extraction). Thus the nonidentity extraction factors must be pairwise distinct and the largest-term factor c>=2. In particular at least two coordinates must change. The maximal depths of the original terms must be divisible by the corresponding factors with remaining depths >=3. If all maximal depths are prime or 4, no nonidentity coordinatewise extraction can preserve the required depth: a proper divisor of a prime is 1, and proper divisors of 4 are <=2. This last simple observation is independent of the rigidity theorem.

These restrictions apply in particular when the three maximal depths are pairwise coprime; in that case AR15 has no shared factor to extract, and any same-orientation coordinatewise extraction that succeeds must obey the unequal-factor and order conditions. This does not construct a successful descent, and does not rule out different additive orientation, rational rather than integer extraction, changed prime supports, or other operations. The central open problem remains a universal construction or contradiction. No solved Beal signature and no proof of Beal.

## 5. Prior art and status

Actual preliminary search 2026-12-09: 'generalized Fermat equation same bases different exponents x+y=z x^a+y^b=z^c multiple solutions Jeśmanowicz conjecture'; 'equation a^x+b^y=c^z multiple solutions fixed bases equal exponents primitive a+b=c'. Relevant literature: R. Styer, At most one solution to a^x+b^y=c^z for some ranges of a,b,c, Glasnik Matematicki 59 (2024), 277–298, https://web.math.pmf.unizg.hr/~glasnik/vol_59/no2_02.html ; R. Scott and R. Styer, Number of solutions to a^x+b^y=c^z with gcd(a,b)>1, Publicationes Mathematicae Debrecen 109 (2026), 141–177, DOI 10.5486/PMD.2026.10453, https://publi.math.unideb.hu/paper/4433 ; M. Le and R. Styer, On a conjecture concerning the number of solutions to a^x+b^y=c^z, published online 2022, https://www.cambridge.org/core/journals/bulletin-of-the-australian-mathematical-society/article/on-a-conjecture-concerning-the-number-of-solutions-to-axbycz/620AF60D6BD0EB0DDFEF42AE83E4DB72 . General multiple-solution bounds are not an existence theorem for a second solution. The prior-art screen is limited to abstracts and indexed results, not a comprehensive paper-by-paper proof comparison. LTE and lattice index arithmetic are classical. The specific combined unequal-extraction rigidity and order-lattice criterion is recorded as PRIORITY UNRESOLVED; it may already be known. No independent review.

Mac BNF untouched. Reproduce node beal-search/verifyAR16.mjs. Finite tests verify proof ingredients on ordinary primitive triples and exact order-lattice counts, not the existence or absence of Beal counterexamples.


## Candidate AR17 — Exact single-block split and orientation-changing descent

**Status:** PRIORITY UNRESOLVED. Candidate is the exact normal form and strict-height criterion in this specified saturated subgroup. Full proof and limitations follow.

# PROOF-AR17 — Exact single-block splitting and orientation-changing descent

## 1. Scope and normal form

Let X,Y,Z>1 be pairwise coprime positive integers, X+Y=Z, H=Z. For n>1 write g(n)=gcd of its positive prime valuations (maximal power depth). Select one term T, split it as T=P Q with P,Q>1 and gcd(P,Q)=1, and denote the other two terms by R,S. Assume gcd(g(R),g(S))=1. Consider the positive rational saturation of <X/Z,Y/Z,P>. Unlike AR14, the added generator overlaps exactly a proper unitary part of an original prime block.

Every positive primitive additive triple of nonunit integers whose ratios belong to this saturation has, up to permutation, the form (Q^n,R^n,S^n) with one of its three terms multiplied by F, where n is a positive integer and F=P^mu is a positive integer for some rational mu>=0. This is a necessary normal form and its converse holds whenever the three displayed terms satisfy addition after permutation.

Proof: write two ratios a,b with a+b=1 as rational monomials in X/Z,Y/Z,P. Normalize the valuation directions on the three original blocks by the positive valuations of those blocks, initially ignoring the added generator. The three directions sum to zero. On Q the direction for T is unchanged because P,Q are coprime; on R,S it is also unchanged. By the valuation rule for a+b=1, each is zero or on one of the positive rays (1,0),(0,1),(-1,-1). If all three are zero, both ratios are supported only on P and their valuation directions are proportional to a single ray. A positive solution then must be a=b=1/2, whose primitive triple contains units, excluded. Otherwise the AR13 ray argument gives one direction on each ray with the same positive rational coefficient lambda. Hence the Q,R,S blocks belong to distinct new terms and contribute Q^lambda,R^lambda,S^lambda. Rationality and integrality of the primitive terms imply these are positive integers separately, by their disjoint supports. In particular the denominator of lambda divides both g(R) and g(S), so lambda=n is a positive integer. On P, the valuation direction is the original T direction plus the contribution from its new generator. It is the same normalized direction for every prime of P and is zero or on one ray. Consequently P contributes to at most one new term, as an integer F=P^mu with mu>=0 rational. This proves necessity.

Conversely, ratios of (Q^n,R^n,S^n) are obtained from ratios of (T^n,R^n,S^n) by powers of P, since Q=T/P. Multiplying one term by F=P^mu also preserves membership in the rational saturation. The resulting terms are pairwise coprime by disjoint supports. Any permutation satisfying addition therefore gives a primitive additive triple in the group. QED.

## 2. Strict-height descent forces a split of the largest term

At least one of R,S is >=H/2, since if T=Z then max(X,Y)>=Z/2, and otherwise Z is untouched. Its value M is an integer >=3, and H<=2M<M^2. Therefore n>=2 is impossible for a strict descent: one new term is >=M^n>H. Thus n=1 is necessary. Moreover T must equal Z: otherwise Z itself is an untouched term and is not decreased. No strict nonunit descent is possible by splitting a leg under the specified depth-coprimality assumption.

From now on split Z=P Q with Q>2. This always holds for a proper unitary split of a hypothetical Beal term, as Q is a nonunit power of the original exponent >=3. If F attaches to Q (or F=1), a new triple would be (X,Y,FQ). The only possible additive relation is FQ=X+Y=PQ, or FQ=|X-Y|. The first is not a descent. The second implies Q divides both X+Y and X-Y, hence Q divides 2X; coprimality forces Q<=2, contradiction. Thus for descent the P block must move to one of the original legs. The case F=1 is excluded as well.

## 3. Exact criterion for a split of Z

Choose the receiving leg X (the other choice is symmetric). For a strict nonunit descent in the specified saturation, the new terms must be (F X,Y,Q) with F>1 an integral rational power of P. Since F X+Y>=X+Y=Z>Q, the new largest term cannot be Q. There are exactly two possible orientations:

(A) F X+Q=Y, equivalent to (F+1)X=(P-1)Q.
(B) Y+Q=F X, equivalent to (F+1)X=(P+1)Q.

In A, the new height is Y<Z automatically. In B, it is Y+Q<Z if and only if Q<X. These statements follow from Y=PQ-X. In either case, the fixed candidate is
 F=((P+epsilon)Q)/X-1, epsilon=-1 or +1.
It must be an integer >1 and an integral rational power of P, and for epsilon=+1 the extra strict inequality Q<X must hold. By section 1 the resulting primitive additive triple lies in the enlarged group. This proves necessity and sufficiency for this receiving leg and chosen unitary split. Swapping the two legs covers all strict nonunit descents in this group. In particular X|P+epsilon and Q|F+1 by coprimality. There is no parameter search for F once P,Q and the orientation are fixed.

## 4. Genuine Beal power preservation and terminal constraint

Assume the original triple has all three depths >=3. Then Y and Q retain powers of exponent >=3: Q is a product of complete prime-power factors of Z. For F>1 the new term F X has maximal depth gcd(g(F),g(X)) by coprimality. Thus a genuine Beal descent is equivalent to the criterion in section 3 together with gcd(g(F),g(X))>=3. If P=K^g(P) with K an integer not a nontrivial perfect power, F is an integral rational power of P exactly when F=K^j for a positive integer j; then g(F)=j. The exponent check is simply gcd(j,g(X))>=3. These conditions are exact and use the actual global powers, not just finite-local information.

For a hypothetical minimal-height counterexample with gcd(g(X),g(Y))=1, every unitary split of Z and both choices of receiving leg must fail at least one of these explicit conditions. This does not assert that a split exists, let alone that any passes; in particular a prime-power Z has no proper unitary split. The result gives no proof of emptiness of the terminal class.

A useful ordinary (non-Beal) positive control is 2+13=15, P=5,Q=3, F=5, receiving X=2. Formula A gives 10+3=13, a primitive strict descent in the enlarged group. Another control is 3+25=28, P=7,Q=4, F=7, giving 21+4=25. These are exact constructions in the ratio group but neither preserves the Beal power condition. No actual Beal counterexample or positive fixture satisfying all its premises is known.

## 5. Prior art and scope

Preliminary web search on 2026-12-09: rational S-unit equation, saturated finitely generated group, disjoint supports, generalized Fermat factor splitting/descent. Related F. Beukers and H.P. Schlickewei, The equation x+y=1 in finitely generated groups, Acta Arithmetica 78 (1996), 189–199, https://matwbn.icm.edu.pl/ksiazki/aa/aa78/aa7826.pdf ; general bounds on S-unit solutions do not themselves give this specific normal form. No exhaustive comparison or verified novelty. The combined normal form and exact strict-height criterion for a unitary split under coprime untouched depths are recorded as PRIORITY UNRESOLVED; basic valuation rules and elementary arithmetic are classical. This theorem only covers one added generator that splits an original block into coprime parts and the indicated depth hypothesis. It does not cover arbitrary overlapping support, arbitrary sums, or multiple added generators. No solved unconditional Beal signature, no universal descent, no proof of Beal.

Reproduce node beal-search/verifyAR17.mjs. Exact bounded integer regressions verify the criterion on ordinary additive triples and positive non-Beal controls, not on actual Beal counterexamples. Mac BNF untouched.


## Candidate AR18 — Simultaneous geometric quotients in single-block descent

**Status:** PRIORITY UNRESOLVED. Candidate is the exact joint reduction and restrictions in the AR17 setting; cited Nagell–Ljunggren and Catalan theorems are established results. Full proof and limitations follow.

# PROOF-AR18 — Simultaneous geometric quotients and Nagell–Ljunggren restrictions

## 1. Exact quotient form

Use AR17's strict split descent: original primitive nonunit Beal terms X+Y=Z=P Q, coprime P,Q>1, new terms F X,Y,Q, F>1 an integral rational power of P, and (F+1)X=(P+eps)Q, eps in {-1,+1}. For eps=+1 require Q<X. All original and new terms have maximal power depths >=3. Let K be the primitive integer root of P, P=K^h,F=K^j, h,j>=3, and c=g(Z), so c divides h and g(Q). Power preservation requires gcd(j,g(X))>=3. Set D=gcd(K^h+eps,K^j+1). Coprimality of X,Q gives exactly
 X=(K^h+eps)/D, Q=(K^j+1)/D, Y=(K^(h+j)-eps)/D.
The last equality follows from Y=P Q-X. Conversely these formulas yield primitive original and transformed additive triples provided X,Q,Y>1, the appropriate height condition and all power conditions hold. Indeed gcd(X,Q)=1 by construction, both are coprime to K, and gcd(Y,X Q K)=1 by Y=P Q-X. This parametrizes the specified descent branch, not arbitrary Beal triples.

Put d=gcd(h,j), m=h/d, n=j/d, W=K^d. Then gcd(m,n)=1. Exactly:
 D=W+1 if n is odd and eps=(-1)^(m+1);
 D=gcd(2,K+1) otherwise.
Proof: modulo D the unit W satisfies W^m=-eps and W^n=-1. By Bezout W is congruent to either 1 or -1. If D>2, the second relation forces W=-1, n odd, and eps=(-1)^(m+1). Conversely under these parity conditions W+1 divides both binomials and D divides W+1. In the incompatible case D divides 2, and both binomials are even exactly when K is odd.

## 2. Small gcd and identical exponents

D=1 is impossible by Mihailescu's theorem: P and X=P+eps would be consecutive perfect powers both of depth>=3; 8 and 9 do not both have that depth.
If h=j, eps=+1 gives X=Q=1; eps=-1 gives D<=2. D=1 is excluded above, and D=2 makes X and Q consecutive, again impossible. Thus h!=j in a genuine descent.
D=2 with h!=j is NOT generally excluded. Its necessary conditions are three simultaneous half-binomial power equations from section 1.

## 3. Large gcd branch and classical signed Nagell–Ljunggren theorem

Suppose D=W+1. Define R_t(W)=|((-W)^t-1)/(-W-1)|=(W^t-(-1)^t)/(W+1). Then
 X=R_m(W), Q=R_n(W), Y=R_(m+n)(W),
with n odd and m,n coprime. Since X,Q>1, m>=2,n>=3. For eps=+1 both indices are odd and Q<X iff n<m: R_t is strictly increasing for t>=2, since W^(t+1)-W^t>2 for W>=2,t>=2. At W=2 the first two values coincide (both 1); no strict monotonicity at index 1 is needed. For eps=-1, m is even.

We use Proposition 1 and Theorem 2 of M. Bennett and A. Levin, The Nagell–Ljunggren equation via Runge's method, Monatsh. Math. 177 (2015), 15–31, DOI 10.1007/s00605-015-0748-1; arXiv:1312.4037, pp.1–2. Proposition 1: a solution (x^t-1)/(x-1)=y^e with |x|,|y|>1,t>2,e>=2 outside the four listed exceptions has e odd, least prime divisor of t>=5, |x|>=10000, and some prime divisor of x congruent to 1 mod e. Theorem 2 gives Omega(t)<=3 counting multiplicities. For x=-W the only listed exception is W=19,t=3,y=7,e=3. Respect the sign: R_t is the signed quotient for odd t, but its negative for even t. For even t and odd e take y negative. For even t and even e this conversion is invalid and no exclusion is inferred by that route.

Apply the theorem first to Q=R_n(W) with odd n>=3 and e=g(Q)>=3. Its exceptional possibility W=19,n=3,Q=343 would force K=19,d=1 since 19 is prime. Since c=g(Z)>=3 divides g(Q)=3, c=3, hence 3 divides h=d*m=m, contradicting gcd(m,n)=1. Thus Q is nonexceptional: W>=10000, g(Q) is odd, every prime dividing n is >=5, Omega(n)<=3. Also c is odd since it divides g(Q).

Exclude m=2: X=W-1, and c divides h=2d, with c odd, so c divides d. Therefore W=K^d and X=W-1 have depth>=3; Mihailescu forbids this. Hence m>=3.

All three quotients now have indices>2 and W>=10000, so none can be an exceptional signed Nagell–Ljunggren solution. Exactly one of m and m+n is even. For each odd index t the corresponding maximal depth is odd, all prime divisors of t are >=5, Omega(t)<=3, and W has a prime divisor congruent to 1 modulo that depth. For the even index t, if the corresponding maximal depth has any odd prime divisor e, write R_t=J^e and use the negative root -J in the signed equation. Proposition 1 forces every prime divisor of t>=5, a contradiction. Hence the even-index quotient has maximal depth a power of 2, necessarily at least 4. We do NOT assert the bound Omega(t)<=3 for that even-index quotient: its sign prevents application at an even exponent.

Consequently:
- eps=-1: m even, g(X) a power of 2 >=4, g(Y) and g(Q) odd. Since gcd(g(X),j)>=3, 4 divides j; as n odd, 4 divides d. Moreover X=R_m(W)=-1 mod W, and X is a square. Thus every odd prime dividing K is 1 mod 4, and K cannot be even (otherwise 4 divides W, contradicting X=-1 mod 4).
- eps=+1: m,n odd with n<m, g(X) and g(Q) odd, g(Y) a power of 2 >=4. Since Y=-1 mod W is a square, every odd prime dividing K is 1 mod 4; if K even, v2(W)<=1 and hence d=1,v2(K)=1. In this last case K=14 mod16: m+n>=8, so W^(m+n)=0 mod16 and Y=1 mod16 (odd fourth power), whence W+1=-1 mod16 from the quotient equation.

In particular the large-gcd branch is impossible when both original leg maximal depths are odd. This restricts the proposed descent, not Beal counterexamples with odd depths themselves. Remaining large-gcd cases including even-index absolute geometric quotients are not settled. Nor is the D=2 branch.

## 4. Status and literature

Actual web screen 2026-12-09: Nagell–Ljunggren negative bases and even indices; geometric sums that are perfect powers; generalized Fermat binomial equations. Verified the first two pages of https://arxiv.org/pdf/1312.4037 against paper images, including sign and exception hypotheses of Proposition 1 and Theorem 2. Related: Y. Bugeaud and P. Mihailescu, On the Nagell–Ljunggren equation, Math. Scand. 101 (2007), 177–183; R. Schoof, Catalan's Conjecture, DOI 10.1007/978-1-84800-185-5. Established theorems are credited, not claimed original. The combined three-quotient parametrization and its consequences in the AR17 setting are recorded as PRIORITY UNRESOLVED; no exhaustive prior-art audit or independent review. No new unconditional Beal signature and no universal descent. Mac BNF untouched.

Reproduce node beal-search/verifyAR18.mjs. Exact BigInt tests cover gcd/quotient identities, height equivalence on ordinary examples, and congruence prerequisites. They do not prove the cited literature theorems or exhibit an actual Beal counterexample.


## Candidate AR19 — Complete obstruction to the AR17 unitary single-block descent

**Status:** PRIORITY UNRESOLVED. Candidate is the closure of this specific descent construction; Størmer, Ljunggren, Mihailescu and the signed Nagell–Ljunggren results are classical and not claimed original. Full proof and limitations follow.

# PROOF-AR19 — Complete obstruction to the AR17 single-block descent

## 1. Classical input and half-binomial lemma

Use the following established results, not claimed original:
- Størmer: x^2+1=2y^e has no positive solution x>1,y>=1 for odd e>=3.
- Ljunggren: x^2+1=2y^4 has exactly (1,1),(239,13).
Both statements were checked in N. Terai, On exponential Diophantine equations containing the Euler quotient, Bull. Aust. Math. Soc. 91 (2015), 11–18, Lemma 2.6, p.14, DOI 10.1017/S0004972714000719 (PDF page image inspected). Also R. Steiner and N. Tzanakis, Simplifying the Solution of Ljunggren's Equation X^2+1=2Y^4, J. Number Theory 37 (1991), 123–132, DOI 10.1016/S0022-314X(05)80029-0.

Consequently, if x>1 and (x^2+1)/2 is a perfect power of exponent >=3, then x=239 and the quotient is 13^4. Proof: an exponent with an odd prime divisor reduces to the Størmer equation, while an exponent with no odd prime divisor is divisible by 4 and reduces to Ljunggren. In particular for K>1 and any even s>=4, (K^s+1)/2 cannot be an integer perfect power of exponent >=3: x=K^(s/2)>1 is itself a proper power and cannot equal the prime 239. Primality of 239 follows by trial division by 2,3,5,7,11,13. This is a direct corollary of classical theorems.

## 2. Complete D=2 exclusion

Use the exact AR18 quotient system, with K>1, h,j>=3, eps in {-1,+1},
 D=gcd(K^h+eps,K^j+1),
 X=(K^h+eps)/D, Q=(K^j+1)/D, Y=(K^(h+j)-eps)/D,
 where X,Q,Y all have maximal power depths >=3. Suppose D=2. Then K is odd.
- If j is even, j>=4 and Q=(K^j+1)/2 contradicts section 1.
- If j is odd and h is even, d=gcd(h,j) is odd, m=h/d even and n=j/d odd. The exact gcd formula from AR18 forces eps=+1: eps=-1 would give D=K^d+1>2. But then X=(K^h+1)/2 contradicts section 1.
- If j and h are odd, d,m,n are odd; the same gcd formula forces eps=-1 (otherwise D=K^d+1>2). Now Y=(K^(h+j)+1)/2 contradicts section 1 since h+j>=6 is even.
These cases exhaust D=2, with no search over K or exponents. The proof does not require the other height or preservation constraints beyond h,j>=3 and the three depth conditions.

## 3. Even-index absolute repunit lemma

For W>=10000 and every even t>=4, the positive integer
 R_t(W)=(W^t-1)/(W+1)
is not a fourth power.

Proof: write t=2s, s>=2.
If s odd (thus s>=3), factor
 R_(2s)(W)=(W^s-1) R_s(W), R_s(W)=(W^s+1)/(W+1).
The latter factor is odd, whether W is odd or even, because it is an alternating polynomial of odd length with constant term 1. Any prime common to the factors divides both W^s-1 and W^s+1, hence divides 2; the factors are coprime. A fourth power product would make R_s(W) a fourth power. But R_s(W)=((-W)^s-1)/(-W-1) is the signed Nagell–Ljunggren quotient at odd index s. Bennett–Levin, Proposition 1 (arXiv:1312.4037, p.1), excludes even exponents outside its four listed exceptions, all of which have absolute base below 10000. Thus this case fails.

If s even, factor
 R_(2s)(W)=A B, A=(W^s-1)/(W+1), B=W^s+1.
Here A is integral and gcd(A,B)|2. If W is even then B is odd and coprime to A, so B is a fourth power if the product is. But W^s is a square and W^s+1 lies strictly between that square and the next, contradicting even a square B.
If W is odd then v2(B)=1 (W^s=1 mod8), and the odd integer B/2 is coprime to A and 2. Hence B/2 must itself be a fourth power. Ljunggren forces W^(s/2)=239 or 1, impossible for W>=10000. This exhausts the cases. QED.
Note that the argument handles the absolute value at an even index by elementary factorization. It does NOT apply the signed Nagell–Ljunggren theorem to a negative quotient with an even exponent.

## 4. Closure of the large gcd branch and AR17

For completeness reproduce the required AR18 deductions. If D=W+1, W=K^d, d=gcd(h,j), m=h/d,n=j/d, then n odd, gcd(m,n)=1, eps=(-1)^(m+1), and X,Q,Y equal R_m(W),R_n(W),R_(m+n)(W), respectively, where R_i(W)=(W^i-(-1)^i)/(W+1). Since X,Q>1, m>=2,n>=3. Let c=g(PQ)>=3, where P=K^h and gcd(P,Q)=1. Then c|h and c|g(Q).
Apply Bennett–Levin Proposition 1 to Q with its maximal depth exponent, which is >=3. The only possible negative-base exception is W=19,n=3,Q=343. Because W=19 is prime, d=1 and K=19; c|3 and c>=3 imply c=3, so 3|h=m, contrary to gcd(m,n)=1. Therefore W>=10000 and g(Q) is odd. In particular c is odd. If m=2, c|2d implies c|d, so W=K^d and X=W-1 would be consecutive perfect powers both of depth>=3, impossible by Mihailescu's theorem. Hence m>=3.

Exactly one of m,m+n is even; call it t, so t>=4. Its positive quotient R_t is an exact power of exponent e>=3. If e has an odd prime divisor l, then the signed quotient -R_t is an lth power with negative root. Proposition 1 excludes this because t has prime divisor 2 and W>=10000 excludes all exceptions. Thus e has no odd prime divisor, so 4|e and R_t is a fourth power, contradicting section 3.

D=1 was excluded in AR18 by Mihailescu, and AR18's gcd classification leaves only D=2 or D=W+1 beyond D=1. Sections 2–4 exclude both remaining alternatives. Therefore the proposed AR17 split-and-transfer strict descent preserving all Beal power conditions does not exist when the two untouched terms have coprime maximal depths. In particular, if all three original maximal depths are pairwise coprime, no strict nonunit Beal descent is possible by adjoining a single proper unitary divisor of one term and taking the rational saturation of the enlarged ratio group. This conclusion uses the exact normal form and height result of AR17; there is no assertion about extensions by arbitrary overlapping generators, multiple directions, or changes not represented by this group. It is an obstruction to a transformation, NOT a proof of Beal or an exclusion of hypothetical counterexamples themselves.

## 5. Prior art and checks

Bennett and Levin, The Nagell–Ljunggren equation via Runge's method, Monatsh. Math. 177 (2015), 15–31, DOI 10.1007/s00605-015-0748-1, https://arxiv.org/pdf/1312.4037, Proposition 1 p.1 (PDF image checked 2026-12-09). The classical results are attributed above. Mihailescu: R. Schoof, Catalan's Conjecture, DOI 10.1007/978-1-84800-185-5. Searches for half-binomial perfect powers, x^2+1=2y^n, and the negative-base Nagell–Ljunggren equation found these known theorems. The specific closure of the AR17 unitary split descent via the coupled quotient system is recorded in the separate dossier as PRIORITY UNRESOLVED; this is a combination of known results, not a claim of a new general Diophantine theorem or a comprehensive priority audit.

Reproduce node beal-search/verifyAR19.mjs. Exact BigInt tests cover the D=2 parity classification, even-index factorizations and coprimality, the small exceptions, and the explicit square gap. They do not prove the cited theorems. No positive numerical fixture of a Beal counterexample, no independent Node/CAS/peer review, no new unconditional Beal signature solved. Mac BNF untouched.


## Candidate AR20 — Product-preserving double redistribution as a relaxed descent certificate

**Status:** PRIORITY UNRESOLVED. Candidate is the exact conditional certificate and hidden pair of smaller power triples, not the quadratic formula, gcd arithmetic or established generalized Fermat exclusions. Full proof and limitations follow.

# PROOF-AR20 — Product-preserving double redistribution as a relaxed descent certificate

## 1. Statement

Let X,Y,Z>1 be pairwise coprime positive integers with X+Y=Z, and suppose X and Z are exact powers of exponents p,r>=3, respectively. If the quadratic discriminant Delta=Y^2-4XZ is a nonnegative integer square, then there are two primitive additive triples of strictly smaller height whose terms are exact powers of exponents >=3. No power condition on Y or on the intermediate redistributed terms is needed for this implication. In particular it applies to a hypothetical Beal counterexample. This is a conditional descent certificate, not a proof that every counterexample has such a square discriminant.

## 2. Exact double redistribution and factor recovery

The discriminant condition is equivalent to positive integers U,V with U+V=Y, UV=XZ. Necessity follows by Delta=(U-V)^2. Sufficiency follows from U,V=(Y±sqrt(Delta))/2: the square root has the parity of Y by the identity Delta=Y^2 mod 4, and is strictly less than Y because XZ>0. Also gcd(U,V)=1 since any common prime divides Y and XZ, which are coprime. In fact U,V>1 since U=1 would imply Y=1+XZ>Z. These statements require no power condition.

Define A=gcd(X,V), B=gcd(X,U), C=gcd(Z,U), D=gcd(Z,V). Because X,Z and U,V are separately coprime, unique factorization gives pairwise coprime A,B,C,D, allowing units, with
 X=A B, Z=C D, U=B C, V=A D.
The equality Z-X=Y=U+V gives (C-A)D=(C+A)B, so C>A. Since gcd(B,D)=gcd(A,C)=1, reduction to lowest terms gives exactly
 B=(C-A)/g, D=(C+A)/g, g=gcd(C-A,C+A) in {1,2}.
If Y is even, then X,Z are odd, all A,B,C,D are odd, g=2, and (C-A)/2,(C+A)/2 have opposite parities. Contradiction. Thus Y is odd and exactly one of A,B,C,D is even. By interchanging U and V if necessary, put this even factor in A or C (that interchange simultaneously swaps A,B and C,D). Now A,C have opposite parity, so g=1. We get a canonical choice of orientation, determined by requiring the unique even prime block in A or C, with
 B=C-A, D=C+A,
 A+B=C, A+C=D,
 Y=A^2+C^2.
In particular all prime divisors of Y are 1 mod4: Y is odd, and if an odd prime dividing it divided A or C then it would divide both, impossible. Otherwise -1 is a square in its residue field, forcing prime congruent to 1 mod4. This parity and prime-support constraint is unconditional for ordinary primitive triples admitting the redistribution.

Conversely, take coprime A,C with C>A>=1 and opposite parity. Put B=C-A,D=C+A. All four factors are pairwise coprime, since the only possible common prime of B,D divides 2 and they are odd. Define X=AB,Z=CD,Y=A^2+C^2,U=BC,V=AD. These are positive primitive additive triples X+Y=Z and U+V=Y, UV=XZ. Hence the above classification is exact, with no search over factorizations beyond extracting the gcds once U,V are known.

## 3. Hidden power-preserving descent

Because AB=X is a pth power and gcd(A,B)=1, both A and B are pth powers, including a possible unit. Likewise C,D are rth powers. The two recovered identities
 A+B=C, A+C=D
therefore yield two primitive additive triples of respective exponent labels (p,p,r) and (p,r,r). All their terms exceed 1: if A or B is 1, the identity A+B=C gives consecutive nontrivial powers with exponents >=3, excluded by Mihailescu, unless both are 1, which makes C=2, also impossible. C>A and D>C already ensure C,D>1. Both heights C,D are strictly smaller than Z=CD since C,D>1. Thus the original square-discriminant condition alone guarantees a genuine descent even when Y,U,V are not perfect powers. This strengthens the AR17-style strategy in one specific way: perfect-power preservation of the intermediate redistributed terms is unnecessary. The exact products and primitive factor recovery supply it indirectly. It does not show existence of a square discriminant.

If a hypothetical Beal counterexample is minimal by height, Delta cannot be a nonnegative square for either choice of unchanged leg Y. This is a necessary restriction on a minimal counterexample, not an unconditional exclusion of its signature. Quantitatively, any such redistribution needs Y/X>2+2sqrt(2): Delta>=0 gives Y^2>=4X(X+Y); equality is impossible at positive rational Y/X. In particular only the larger of the two original legs can be the unchanged one.

For example, the ordinary non-Beal triple 6+29=35 has Delta=1, and 14+15=29 with 14*15=6*35. Orient U=15,V=14; the recovered factors A=2,B=3,C=5,D=7 give the two smaller identities 2+3=5 and 2+5=7. This is a positive control for the construction, not a counterexample to Beal.

## 4. Connection to established repeated-exponent exclusions

The first recovered identity is a^p+b^p=c^r, and the second is a^p+c^r=d^r, with primitive positive bases all >1. Thus any proven exclusion of either labeled equation automatically excludes the square-discriminant branch for that pair p,r, even without assuming that Y is a power. For instance, Darmon–Merel and Poonen exclude nontrivial primitive integer solutions of s^k+t^k=w^2 for k>=4 and s^k+t^k=w^3 for k>=3. Poonen's latter statement is unconditional using the subsequently established modularity theorem. The first recovered identity is therefore impossible if 3|r, or if 2|r and p>=4. When r is odd, the second identity can be written d^r+(-c)^r=a^p, so it is excluded if 3|p, or if 2|p and r>=5. No signed conversion of a difference of even powers to a positive sum is claimed. These are applications of known results, not new unconditional exclusions of original Beal signatures.

For the literature: B. Poonen, Some diophantine equations of the form x^n+y^n=z^m, Acta Arithmetica 86 (1998), 193–205, DOI 10.4064/aa-86-3-193-205; H. Darmon and L. Merel, Winding quotients and some variants of Fermat's Last Theorem, J. reine angew. Math. 490 (1997), 81–100, DOI 10.1515/crll.1997.490.81. The survey A. Ratcliffe and B. Grechuk, Generalized Fermat equation: A survey of solved cases, Expositiones Mathematicae 43 (2025), 125688, DOI 10.1016/j.exmath.2025.125688, catalogues solved families. Preliminary web searches on 2026-12-09 for product-preserving factor exchange, primitive additive triples, and repeated-exponent equations located these related results, but did not establish scientific priority for the specific double-redistribution descent criterion. This is elementary gcd algebra with a conditional arithmetic application; record as PRIORITY UNRESOLVED, no novelty assertion. Classical results are not claimed original.

## 5. Scope

This result is for product-preserving redistribution of two original terms with one original leg held fixed and becoming the sum of the redistributed terms. If an unordered pair has the same product and the same absolute difference as the original pair (X,Z), the pair is identical, as the pair is determined by the positive difference and product. If the original largest term Z is fixed, a new pair with sum Z and unchanged product is also identical; making a different term largest cannot decrease height below Z. Thus for this exact product-preserving, fixed-one-term strategy the only possible strict ordinary redistribution is the square-discriminant case above. It does not cover modifying products or all three terms. No universal existence, no unconditional new solved Beal signature, no proof of Beal. Mac BNF untouched.

Reproduce node beal-search/verifyAR20.mjs. Exact finite BigInt regression of the discriminant equivalence, gcd recovery, parity and prime support, and positive ordinary examples; no actual Beal counterexample is known or asserted.


## Candidate AR21 — Signed weighted redistribution and independent one-sided descent certificates

**Status:** PRIORITY UNRESOLVED. Elementary arithmetic and Catalan's theorem are known; candidate is the combined signed weighted extension and one-sided conditions. Full proof and limitations follow.

# PROOF-AR21 — Signed weighted redistribution and one-sided power certificates

## 1. Exact signed reconstruction

Let X,Y,Z>1 be pairwise coprime positive integers with X+Y=Z, X an exact pth power and Z an exact rth power, p,r>=3 (Y need not be a power). Fix positive integer weights s,t and sign eps=+1 or -1. Seek positive integers U,V with UV=XZ and Y=sU+eps*tV. Put Delta=Y^2-4*eps*s*t*XZ. This is equivalent to Delta being a nonnegative integer square H^2 and the following divisibility/positivity tests. For eps=+1 try both signs in sU=(Y±H)/2, tV=(Y∓H)/2, requiring both numerators positive and the quotients by s,t integral. For eps=-1 the unique possible choice is sU=(Y+H)/2, tV=(H-Y)/2, requiring positive integers U,V. The parity of H agrees with Y by reduction modulo 4. Multiplication proves UV=XZ; no approximation is involved. A square alone is not sufficient with general weights.

Necessarily gcd(U,V)=1 since a common prime would divide Y and XZ. Define A=gcd(X,V), B=gcd(X,U), C=gcd(Z,U), D=gcd(Z,V). These four factors are pairwise coprime, allowing units, and X=AB, Z=CD, U=BC,V=AD. Hence
 (C-eps*t*A)D=(s*C+A)B.
The left factor C-eps*t*A is positive. Write g=gcd(C-eps*t*A,s*C+A). Reduction gives exactly
 g B=C-eps*t*A, g D=s*C+A.
In addition gcd(g,A C)=1: a prime dividing g and A would divide C by the first relation, and one dividing g and C would divide A by the second. Combining the relations gives g | (1+eps*s*t), with divisibility of zero interpreted in the usual sense. The case eps=-1,st=1 is degenerate; the bound on g by |1+eps*st| is not available there. Also gcd(t,C)=gcd(s,A)=1, by the first and second relations respectively and coprimality of A,B,C,D,g with the relevant terms.

Conversely choose coprime A,C>=1, positive s,t, sign eps, C-eps*t*A>0, and define g,B,D by the above reduced quotients. If A,B,C,D are pairwise coprime, X=AB>1, Z=CD>X, Y=CD-AB>1, then U=BC,V=AD satisfy the signed weighted relation and product exactly. The pairwise coprimality check is essential: it is not automatic for arbitrary A,C,s,t.

## 2. Two independent sufficient power-preserving certificates

Because X and Z are exact powers and the recovered factors are coprime, A,B are exact pth powers and C,D exact rth powers. Units are allowed in factorization. The exact identities become
 eps=+1: t A+g B=C;
 eps=-1: t A+C=g B;
 both signs: A+s C=g D.

Certificate I: if t and g are exact pth powers (possibly 1), the first identity is a primitive additive triple of powers with labels (p,p,r) for plus, (p,r,p) for minus. It is primitive because gcd(tA,C)=1, established in section 1. It is a strict height descent when C<Z for plus (equivalently D>1), or gB<Z for minus. No assumption on s being a power or on g being an rth power is needed. The height in the minus case is gB, not C.

Certificate II: if s and g are exact rth powers (possibly 1), the second identity is a primitive additive triple with labels (p,r,r). Primitivity follows from gcd(A,sC)=1. Its height gD is strictly below Z=CD iff g<C. No condition on t being a power or on g being a pth power is needed.

In either certificate the new terms are positive; if a term were 1 the two others would be consecutive perfect powers of exponents >=3, impossible by Mihailescu's theorem (two units would sum to 2, also impossible). Thus a certificate with the displayed premises implies a genuinely smaller primitive nonunit Beal counterexample. In the plus branch g<=C-tA<C automatically, so Certificate II needs no additional height test. For both certificates simultaneously it suffices to take t a pth power, s an rth power, and g an lcm(p,r)th power, with the appropriate height tests. One-sided conditions are weaker and are the main point. For eps=+1,s=t=1 the AR20 construction is recovered after its parity orientation; the factor g may be 2 before that orientation.

## 3. Necessary restrictions and what changes in the signed branch

If the original triple is a hypothetical minimum-height Beal counterexample, neither Certificate I nor II can succeed, for any weights and either sign. This is a restriction on such a minimal triple, not a proof of its nonexistence.

For plus, a necessary condition is Y^2>=4st XZ; equivalently Y/X>=2st+2 sqrt(st(st+1)). Increasing positive weights therefore makes this particular balance obstruction worse, not better. For minus, Delta=Y^2+4st XZ is always positive, so this real obstruction disappears, although the exact square, divisibility, coprimality, power and height tests remain. If st>1 and |1+eps st| has no nonunit pth-power divisor, Certificate I requires g=1; the analogous statement holds for r and Certificate II. This follows from g dividing 1+eps st. No universal existence of weights with g=1 is asserted.

A concrete non-Beal positive control is A=2,C=3,s=1,t=1,eps=+1: B=1,D=5 yields X=2,Y=13,Z=15, U=3,V=10. A fully nonunit signed control can be found with A=2,C=3,s=1,t=2,eps=-1: g=gcd(7,5)=1,B=7,D=5, X=14,Z=15,Y=1, so it is excluded by Y>1. Instead use the explicit signed control A=3,C=5,s=1,t=2,eps=-1: g=gcd(11,8)=1,B=11,D=8, X=33,Z=40,Y=7, U=55,V=24. Then 55-2*24=7, 55*24=33*40, and the recovered identities 6+5=11 and 3+5=8 both have smaller heights than 40. All four factors are pairwise coprime. This shows a signed redistribution with Y<X, impossible in the positive-weight branch; it is not a Beal example and the weights need not satisfy the power conditions in an ordinary control.

## 4. Scope and priority

Preliminary literature search 2026-12-09: generalized Fermat descent weighted factorization and gcd factorization, Beal conjecture; related A. Ratcliffe and B. Grechuk, Generalized Fermat equation: A survey of solved cases, Expositiones Mathematicae 43 (2025), 125688, DOI 10.1016/j.exmath.2025.125688. The arithmetic used here is elementary factorization and gcd algebra; Mihailescu's theorem is known. The specific signed weighted extension of AR20 with two independent power/height certificates is recorded as PRIORITY UNRESOLVED. This preliminary search does not establish novelty or constitute a comprehensive audit. No independent review, no new unconditional solved signature and no proof of Beal. In particular removal of the real balance obstruction is not proof of an exact square or a successful certificate.

Reproduce node beal-search/verifyAR21.mjs. Exact finite BigInt tests check reconstruction and gcd identities, signed quadratic equivalence, height criteria and ordinary controls. No actual Beal counterexample is asserted. Mac BNF untouched.


## Candidate AR22 — Exact weight elimination and divisor-gap coverage audit

**Status:** PRIORITY UNRESOLVED. Candidate is the combined reduction of AR21 and its coverage obstruction; CRT and gap factorization are classical. Full proof and limitations follow.

# PROOF-AR22 — Exact weight elimination and divisor-gap certificates

## 1. Scope and all ordinary weights
Use AR21 with X+Y=Z, pairwise coprime integers X,Y,Z>1, X a pth power and Z an rth power, p,r>=3. Fix a unitary split X=AB, Z=CD, so the four factors are pairwise coprime, allowing units. Set A=a^p,B=b^p,C=c^r,D=d^r, and U=BC,V=AD.

The relation Y=sU+eps*tV with positive integer s,t and eps=+1 or -1 is equivalent to a positive integer g satisfying
 gB = C mod A, gD = A mod C,
 gD>A, gB!=C,
 s=(gD-A)/C, t=|C-gB|/A, eps=sign(C-gB).
Indeed AR21 gives gB=C-eps*tA, gD=A+sC, and conversely these imply sBC+eps*tAD=CD-AB. The gcd of the two left-hand reduced factors is exactly g since gcd(B,D)=1. The congruences define a unique residue g0 modulo AC by CRT (a modulus 1 is vacuous). Every sufficiently large g=g0+kAC therefore gives positive weights with eps=-1, for EVERY unitary split of EVERY primitive input, without any power conditions. The square discriminant follows automatically. But large g violates the strict descent bounds gB<Z for minus I and g<C for II. Power preservation is not automatic.

## 2. Exact elimination
For a fixed split, minus-branch Certificate I (t,g pth powers) is equivalent to all the following:
 M^p-N^p=C, M>N>=1,
 b|M, a|N, M^p<Z,
 gD=A mod C, with g=(M/b)^p.
Forward: M=b*root_p(g), N=a*root_p(t). Conversely set g=(M/b)^p,t=(N/a)^p. The difference gives the first congruence, and the second ensures s integral. Also gB>C implies gD>CD/B=Z/B>A, so s>0. The output height is M^p. The extra congruence is essential to reconstruct AR21 weights; without it the representation still gives an additive power triple but not necessarily a weighted certificate.

Certificate II of either sign (s,g rth powers) is equivalent to
 M^r-N^r=A, M>N>=1,
 d|M, c|N, M^r<Z,
 gB=C mod A, with g=(M/d)^r.
Set s=(N/c)^r; the difference gives gD=A+sC, and M^r<Z is exactly g<C. The remaining congruence gives integral t=|C-gB|/A. It is positive: if gB=C, then gcd(B,C)=1 forces B=1 and g=C, contrary to strict height. Choose eps=sign(C-gB); require gB>C if restricting to minus specifically. Primitivity and perfect-power preservation follow from AR21. Thus these are necessary and sufficient tests for the specified certificates, not unconditional existence results.

For positive Certificate I instead use M^p+N^p=C, b|M,a|N, with g=(M/b)^p, gD=A mod C, gD>A and C<Z. All candidates are bounded by C^(1/p); the difference inversion below does not apply to the sum.

## 3. Divisor-gap inversion and necessary bounds
For fixed e>=2 and L>0 every representation M^e-N^e=L with M>N>=1 has gap k=M-N dividing L. For each divisor k, (N+k)^e-N^e is strictly increasing on nonnegative integers by its binomial expansion. Hence at most one positive N per gap; exact integer bisection either recovers it or excludes it. Also
 L >= M^e-(M-1)^e >= M^(e-1),
since (1-1/M)^e<=1-1/M. Therefore M<=floorRoot(L,e-1), a finite bisection range independent of the weights. Discard k with k^e>=L because N>=1.
At most tau(C) difference representations need testing for minus I and tau(A) for II of either sign. This is a candidate-count bound given divisors, not a polynomial-time complexity bound for factorization.
Necessary bounds are C>=max(a,b)^(p-1) for minus I, A>=max(c,d)^(r-1) for II. If C^p<Z^(p-1), the minus I height test is automatic for any candidate; if A^r<Z^(r-1), likewise for II. These bounds ensure height only, not existence.

## 4. Structural coverage obstruction
Every strict AR21 power certificate requires C,D>1. For plus I, C=tA+gB>=2 and C<Z implies D>1. For minus I, C=gB-tA is a difference of two distinct positive pth powers, so C>1 (minimum gap 2^p-1>1); also gB>C and gB<Z force D>1. For II, g<C and g>=1 imply C>1; D=1 would give g=A+sC>C, impossible.
Hence no strict AR21 power certificate can handle prime-power Z, irrespective of how s,t are chosen. This is a failure of coverage, not an assertion that such a hypothetical Beal counterexample exists. No theorem here forces a minimal counterexample out of that case.

## 5. Status, literature and verification
CRT, elementary difference factorization and monotone inversion are standard. The combined exact weight elimination and coverage audit are recorded as PRIORITY UNRESOLVED; no claim that these elementary arguments are previously unknown. An actual limited web search on 2026-12-09 for fixed differences of equal powers and generalized Fermat solved cases located Ratcliffe and Grechuk, Generalized Fermat equation: A survey of solved cases, Expositiones Mathematicae 43 (2025), 125688, DOI 10.1016/j.exmath.2025.125688, https://www.sciencedirect.com/science/article/pii/S072308692500043X. Related background only, not a source for the particular reduction or evidence of novelty. No comprehensive audit or independent review.
Ordinary signed weight existence is settled, but the power conditions are still equivalent to restricted smaller perfect-power identities. No new unconditional Beal signature solved, no universal descent, no proof of Beal. Mac BNF untouched.
Reproduce node beal-search/verifyAR22.mjs. Tests use exact BigInt. The initial regression found no positives with the small simultaneous exponent-2/3 fixture grid; separate lower-exponent positive controls were added to cover both inversion branches. They are NOT Beal counterexamples: minus I uses (A,B,C,D)=(1,4,3,7), p=2, with g=t=1,s=2; II uses (9,7,16,25), r=2, with g=s=t=1. The other side need not be a higher power in these synthetic controls.


## Candidate AR23 — Orientation-dependent shared-exponent normal form for a prime-power term

**Status:** PRIORITY UNRESOLVED. Candidate is the combined necessary normal form; the classical factorization, LTE, Catalan and Fermat results are not claimed original. Full proof and limitations follow.

# PROOF-AR23 — Prime-power term and shared-exponent normal form

## 1. Statement and scope

Consider a hypothetical primitive Beal triple with all three bases nonunit and exponents >=3. Suppose one powered term is P^r, where P is prime and r>=3, and write the other two powered terms as A^p,B^q, p,q>=3. Let k=gcd(p,q). The following are unconditional necessary conditions, with no minimal-height assumption.

- If P=2, then k=1 in either additive orientation.
- If P is odd and P^r=A^p+B^q, then k is a power of two (allowing 1). If k>1, P=1 mod 8 whenever r is odd; and if r is even then k<=2.
- If P is odd and P^r=|A^p-B^q|, then either k=1 or k is an odd prime dividing P-1 and not dividing r. In the latter case the common kth-power roots of the two terms are consecutive integers. If both residual exponents p/k,q/k exceed 1, the roots must be 8 and 9. In that case k!=3 and the only remaining shape is 9^k-8^k=P^r with k>=5 an odd prime.
These are restrictions on the original equation itself, not just on a descent transformation. They do not prove that the remaining cases are empty.

## 2. Preliminary odd-prime support lemma

Let U>V>=1 be coprime integers and ell an odd prime. Both positive expressions U^ell-V^ell and U^ell+V^ell factor as (U-V)Q_minus and (U+V)Q_plus respectively. The quotients are integers, each >ell for U>V>=1 and ell>=3. For the difference this follows from the sum of ell positive monomials, each >=1 and at least one >1. For the sum use
 (U^ell+V^ell)/(U+V) >= U^ell/(U+V) > U^(ell-1)/2.
For U>=3 this is >ell for all odd ell>=3. For U=2,V=1 the quotient is (2^ell+1)/3, which equals ell only at ell=3 and exceeds ell for ell>=5. In that exceptional case U+V=3,Q_plus=3, giving 2^3+1^3=9. We will apply the sum lemma only to U,V>1, so that exception is excluded. No equality or bound is asserted for U=V=1.

Modulo U±V the corresponding quotient is ell times a unit; thus any common prime of U±V and its quotient is ell. If ell divides U±V, odd-prime LTE gives valuation exactly 1 in the quotient. Therefore for U,V>1, if the whole expression is a power of a single prime P, the first factor U±V must equal 1: otherwise both factors would be positive powers of P, P=ell, and the quotient would equal ell, contradiction. In the sum case U+V>1, so no odd common exponent is possible. In the difference case U-V=1 is necessary.

For the difference conclusion the same proof applies when V=1, but our Beal premises already imply both roots exceed 1. These are standard factorization/LTE arguments.

## 3. P=2, both orientations

Primitivity means both other powered terms are odd. If P^r is their sum, an odd prime ell dividing k is impossible by section 2. If 2 divides k, the two terms are odd squares, whose sum is 2 mod 8, inconsistent with r>=3. Thus k=1.

If P^r is their difference and an odd prime ell divides k, extract the ellth roots U>V>1. Both are odd, so U-V is even and cannot equal 1, contrary to section 2. If 2 divides k, extract square roots U>V>1. Since p,q are even and >=3, both U,V are nontrivial integer powers (residual exponents at least two). Then
 (U-V)(U+V)=2^r.
Both factors are even, gcd(U-V,U+V)=2 since U,V are coprime, and U+V>U-V. Consequently U-V=2 and U+V=2^(r-1), so
 U=2^(r-2)+1, V=2^(r-2)-1.
For r=3 the root V=1 is impossible. For r>=4, U and 2^(r-2) are consecutive nontrivial perfect powers. Mihailescu's theorem forces U=9 and 2^(r-2)=8, whence V=7, not a perfect power. Contradiction. Thus k=1.

## 4. Odd P, sum orientation

Any odd prime ell dividing k gives a forbidden sum as in section 2. Hence k is a power of two. If k>1, both powered terms are squares, and exactly one is even because P^r is odd. The even term is divisible by 8 because its Beal exponent is >=3; the other is an odd square, hence 1 mod8. Thus P^r=1 mod8, which implies P=1 mod8 when r is odd because every unit modulo 8 has square 1. If r is even and 4 divides k, this would yield a primitive positive solution to u^4+v^4=w^2, excluded by Fermat's classical right-triangle theorem. Thus k<=2 when r is even. This does not exclude k=2 or k a larger power of two with r odd.

## 5. Odd P, difference orientation

If 2 divides k, the extracted square roots U>V>1 are coprime and of opposite parity, and both are nontrivial perfect powers as in section 3. The factors U-V and U+V are positive coprime odd integers, with product P^r. Necessarily U-V=1. Mihailescu forces U=9,V=8, but the difference of their squares is 17, not a power with exponent >=3. Thus k is odd.

If k>1, take any prime ell|k. The extracted ellth-power roots U,V are consecutive by section 2. If k is composite then k/ell>=3 and U,V would themselves be both exact (k/ell)th powers. They cannot be consecutive by Fermat's Last Theorem applied to V^(k/ell)+1=U^(k/ell). Equivalently Mihailescu excludes consecutive nontrivial powers with a common odd exponent >=3. Therefore k=ell is prime. Because U-V=1, neither root is divisible by P and U/V modulo P has exact order k: its kth power is 1, but it is not 1. Thus k|P-1 (and P odd implies 2k|P-1). Also k cannot divide r by Fermat's Last Theorem applied to V^k+(P^(r/k))^k=U^k.

If p/k and q/k both exceed 1, U,V are consecutive nontrivial perfect powers and therefore 9,8. The case k=3 yields 9^3-8^3=217=7*31, not a prime power. This leaves 9^k-8^k=P^r with prime k>=5, r>=3, k not dividing r, and 2k|P-1. No general exclusion of that remaining exponential equation is asserted. If one residual exponent equals 1, the consecutive-root restriction alone does not force the pair 8,9.

## 6. Literature and scope audit

Classical inputs: Mihailescu's theorem (P. Mihailescu, On consecutive integer powers, lecture overview https://www.math.kth.se/4ecm/program/mihailescu.pdf; T. Metsankyla, Catalan's conjecture: another old Diophantine problem solved, Bull AMS 41 (2004), 43–57, DOI 10.1090/S0273-0979-03-00993-5); Fermat's Last Theorem and the classical fourth-power case; elementary odd-prime LTE and factorization, as in AR06 and AR15. Actual preliminary web search on 2026-12-09 for Beal prime-power sum, common exponent factorization and Catalan's theorem returned related standard results. The combined orientation-dependent prime-power normal form is recorded as PRIORITY UNRESOLVED; its elementary constituent arguments are classical, and no scientific priority is asserted. No exhaustive literature audit or independent review. This is not a new unconditional exclusion of an exponent signature without the prime-power term restriction. No universal descent or Beal proof. In particular P=2 with coprime p,q remains unresolved, and arbitrary odd-prime-power terms with coprime other exponents remain unresolved. Mac BNF untouched.

Reproduce node beal-search/verifyAR23.mjs. Exact BigInt tests check quotient valuations and elementary shape implications on bounded synthetic data, not the deep cited theorems or actual Beal counterexamples.


## Candidate AR24 — Exact dyadic exponent-gap restrictions in the prime-power sum branch

**Status:** PRIORITY UNRESOLVED. Standard group arithmetic and LTE are not claimed original; the combined constraints are recorded pending comparison. Full proof and limitations follow.

# PROOF-AR24 — Coprime exponent unit coordinates and exact dyadic gap bounds

## 1. Scope
Let A,B>1 be coprime positive integers, p,q>=3 coprime, and A^p+B^q=P^r with prime P and r>=3. The results are necessary conditions for this actual hypothetical Beal branch, not for approximate equality. No conclusion that all such triples are excluded.

## 2. Exact modular parametrization (standard group theory)
Put M=P^r. Both A,B are units modulo M. Since gcd(p,q)=1 at least one exponent is odd; swap the two terms if necessary so q is odd. The congruence A^p+B^q=0 mod M is equivalent to A^p=(-B)^q mod M. In any abelian group of units, pairs (a,b) satisfying a^p=b^q are in bijection with t by a=t^q,b=t^p. Choose integers i,j with qi+pj=1; the inverse is t=a^i b^j. Raising to q and p and using a^p=b^q verifies both coordinates. Thus all modular pairs are exactly (A,B)=(t^q,-t^p) mod M, with t a unit; there are phi(M) such pairs. The statement also works modulo P^k for every k>=1, including P=2. This is classical Bezout arithmetic, not a claim of originality. It shows why the full unit congruence alone gives no local impossibility for coprime exponents. Positive integer representatives with A^p+B^q=M are a much smaller subset; the modular parametrization does not force any of them to exist.

## 3. Exact dyadic gap formula
Now P=2, so A,B odd. More generally let odd A,B>1, positive distinct p,q, q odd, and write R=v2(A^p+B^q). Put m=|p-q|. The difference
 A^p+B^q - (A^q+B^q) = A^p-A^q
has valuation v2(A^m-1), since its other factor is odd and a possible sign is irrelevant. Odd-exponent LTE gives v2(A^q+B^q)=v2(A+B). Therefore
 min(R,v2(A+B))=min(R,v2(A^m-1)).
In particular if A^p+B^q=2^r with p,q>=3, A+B<2^r, and v2(A+B)<r. Hence the equality is exact, with no truncation:
 v2(A+B)=v2(A^|p-q|-1).
If both exponents are odd, m is even and LTE gives
 v2(A+B)=v2(A-1)+v2(A+1)+v2(p-q)-1.
Swapping A,B yields the identical formula with B. In particular v2(A-1)+v2(A+1)=v2(B-1)+v2(B+1), and v2(A+B)>=v2(p-q)+2, because one of the two consecutive even integers A-1,A+1 is divisible by 4 and the other by 2. Since A^p<2^r and B^q<2^r, writing e=min(p,q) gives A+B<2*2^(r/e). Combine:
 2^(v2(p-q)+2) <= A+B < 2^(1+r/e).
Taking logs gives the strict integer constraint r>e*(v2(p-q)+1). The sharper bound r>e*(v2(A+B)-1) also follows. These are restrictions directly on the original labels and bases. They do not contradict arbitrary r.

## 4. Mixed parity dyadic branch
If p is even and q odd, m is odd, so section 3 gives v2(A+B)=v2(A-1). A second exact identity comes from
 (A^p+B^q)-(B^q+1)=A^p-1.
Since B+1<2^r, odd-exponent LTE gives
 v2(B+1)=v2(A^p-1)=v2(A-1)+v2(A+1)+v2(p)-1.
Thus v2(B+1)>=v2(p)+2 and B>=2^(v2(p)+2)-1. Therefore
 2^r>B^q >= (2^(v2(p)+2)-1)^q > 2^(q*(v2(p)+1)),
which gives r>q*(v2(p)+1). This works for arbitrary even p>=4, not only p=4. Swapping the two terms handles an even q. The elementary inequalities need not be sharp and give no upper bound on r.

## 5. Odd-prime analogue and a limit on the gap method
For odd P, set a=A,b=-B with q odd as above. If P divides A+B, LTE applied to A^q-(-B)^q gives v_P(A+B)+v_P(q). As A^p+B^q is divisible by P^r, subtracting gives
 min(r, v_P(A+B)+v_P(q)) = min(r,v_P(A^|p-q|-1)).
If v_P(A+B)+v_P(q)<r the truncation can be removed. In particular this holds whenever P does not divide q and P divides A+B, since A+B<P^r for the actual power equation. If P does not divide A+B, one must not apply this LTE identity; distinct residue-field roots can have equal qth powers. This prevents a uniform use of the dyadic argument for odd P. Nothing here proves that P divides A+B. The minus orientation with P^r as a leg may not satisfy A+B<P^r, so the exact untruncated bounds above are for P^r as the sum only.

## 6. Status and literature
Actual web search 2026-12-09: generalized Fermat distinct prime exponents and prime-power sum; unit-group equations; LTE and dyadic valuations. Standard LTE formulas appear, e.g., in P. Pongsriiam, JIS 24 (2021), article 21.10.1, Lemma 2, https://cs.uwaterloo.ca/journals/JIS/VOL24/Pongsriiam/pong23.pdf ; related generalized Fermat research: S. Dahmen, Generalized Fermat equations with three distinct prime exponents (MPIM talk 2025), https://www.mpim-bonn.mpg.de/node/13952 . The elementary LTE deductions and group parametrization are standard; the combined explicit exponent-gap constraints in this branch are recorded as PRIORITY UNRESOLVED, not asserted original. The search did not establish priority; no independent review. This is a necessary-condition result, not a universal contradiction, a new unconditional solved signature, or a proof of Beal.

Reproduce node beal-search/verifyAR24.mjs. Exact BigInt regression tests the full modular bijection, truncated valuation identities, and non-Beal controls with exponent 1. No positive numerical fixture of a primitive Beal counterexample is known or asserted. Mac BNF untouched.


## AR25 priority audit — known-results-only stage

See [PROOF-AR25.md](PROOF-AR25.md). No new original-proof candidate is claimed. The dyadic square-branch exclusions follow from Bennett–Skinner Theorem 8.4 and Cohn–Le's classification. The support-dependent height bound is an application of von Kanel Corollary 7.2; the uniform comparison is conditional on abc. These established results and elementary deductions are not to be presented as original. The distinct-odd-prime branch remains open.


## Candidate AR26 — Two-sided primitive-prime budget for the least conic multiplier

**Status:** PRIORITY UNRESOLVED. Candidate is the quantitative two-sided count in section 3; least-solution theory, BHV, Li's classifications, and elementary ideal arithmetic are known. Full proof and limitations follow.

# PROOF-AR26 — Quadratic ideal order and simultaneous Lehmer primitive-support budget

## 1. Scope and exact reduction

Consider a hypothetical primitive Beal sum A^p+B^q=2^r, with p,q odd, p,q,r>=3 and A,B>1 coprime odd. Write A=a u^2, B=b v^2 with a,b squarefree positive odd. Work with a,b>1; square bases would put a powered term in the square branch discussed in AR25. Define x=a^((p-1)/2)u^p, y=b^((q-1)/2)v^q. Then
 a x^2+b y^2=2^r, gcd(ax,by)=1,
 x,y odd, a+b=0 mod8, ab=7 mod8.
The last congruences follow from odd squares being 1 modulo 8. Conversely, recovering a Beal solution from this conic requires both a x^2 and b y^2 to have the prescribed power depths; a conic solution alone is not sufficient.

## 2. Exact class-order representation (known least-solution theory)

Let K=Q(sqrt(-ab)), with ring of integers O=Z[(1+sqrt(-ab))/2] since its squarefree discriminant is -ab=1 mod8. The prime 2 splits as mathfrak p*bar(mathfrak p). Set mathfrak a=product of the ramified prime ideals above primes dividing a, so norm(mathfrak a)=a and mathfrak a^2=(a). Let n=r-2 and alpha=(a x+y sqrt(-ab))/2 in O. Its norm is a*2^n. Its odd-prime ideal factors are exactly mathfrak a, by the norm and ramification. Since alpha+bar(alpha)=ax is odd, at most one prime over 2 divides alpha: divisibility by both would imply alpha belongs to (2) and its trace is even. By conjugating if needed,
 (alpha)=mathfrak a*mathfrak p^n.

The class [mathfrak a] has exact order 2, not 1. If principal, a generator of norm a has the form (z+w sqrt(-ab))/2 with integer z,w. Then z^2+ab w^2=4a, so a|z by squarefreeness, giving a(z/a)^2+b w^2=4. Both nonzero terms would sum to at least 6; if one vanishes the other cannot be 4 because a,b are odd squarefree >1. Contradiction.

Write m=ord([mathfrak p]) in Cl(O). The ideal relation yields [mathfrak p]^n=[mathfrak a] of exact order 2, hence m is even and n=m/2 mod m, since a cyclic group of even order has a unique order-two element. In particular with n0=m/2 we have
 r-2=n0*k with positive odd k,
 v2(m)=v2(r-2)+1, and m divides the class number.
The class relation also shows mathfrak a*mathfrak p^n0 is principal. A generator alpha0 of norm a*2^n0 has the form (a x0+y0 sqrt(-ab))/2, because a divides its trace by the norm identity. Its coefficients x0,y0 are odd (otherwise it is divisible by 2, using the norm), nonzero (otherwise its ideal is fixed by conjugation), and coprime (a common odd prime contradicts the power-of-two equation). Up to conjugation and a common sign there is a unique such generator, since ab>=15 and the units of O are +/-1. Thus x0,y0 can be taken positive with orientation selected accordingly; they satisfy a x0^2+b y0^2=2^(n0+2). For any odd k>=1, alpha0^k/a^((k-1)/2) generates mathfrak a*mathfrak p^(k*n0); this integral ideal proves integrality of the element. Conversely any solution with the chosen prime orientation differs from that generator by a unit. Consequently, with independent signs and the appropriate conjugation, the positive coordinates x,y are the absolute values of the coefficients in
 (x sqrt(a)+y sqrt(-b))/2 = ((x0 sqrt(a)+y0 sqrt(-b))/2)^k.
Here the equation with positive signs is understood up to signs on the coordinates, not literally for every k. This recovers the classical least-solution theorem (Li, arXiv:1304.3530, Lemmas 2.13–2.15). The ideal-order interpretation and elementary norm argument are given for reproducibility, not asserted as original.

## 3. Simultaneous primitive-support budget

Put alpha'=(x0 sqrt(a)+y0 sqrt(-b))/2 and beta'=conjugate(alpha'). These are algebraic integers: they satisfy a monic quadratic with coefficients in the algebraic integers, since their sum is x0 sqrt(a) and product is 2^n0. Both (alpha',beta') and (alpha',-beta') are Lehmer pairs: the squared sums are a*x0^2 and -b*y0^2 respectively, odd and coprime to their products +/-2^n0. Neither ratio is a root of unity because alpha'/beta'=alpha0/bar(alpha0) has nonzero valuation at mathfrak p, and negation does not change this property. The excluded discriminant factor (alpha'^2-beta'^2)^2 is -ab*x0^2*y0^2 for both pairs.

For odd k the Lehmer numbers satisfy exactly
 |L_k(alpha',beta')|=y/y0,
 |L_k(alpha',-beta')|=x/x0.
By the primitive divisor theorem of Bilu, Hanrot and Voutier (BHV), each Lehmer number of index j>30, or prime j>13, has a primitive prime divisor, meaning a prime not dividing the discriminant factor or any earlier sequence term. For odd positive j|k, L_j divides L_k: the quotient is the symmetric geometric sum in alpha'^j,beta'^j of even total degree (k/j-1), hence a rational algebraic integer, by expressing it in the squared sum and product. The same proof applies to the second pair.

Define J(k)={j|k : j>30 or j is prime >13}. For each j in J(k), a primitive divisor of L_j(alpha',beta') is a prime dividing y but not ab*x0*y0. Primes from different j are distinct by the definition of primitive divisor. Since y=b^((q-1)/2)v^q, each such prime divides v but not b and therefore has positive EVEN valuation in B=b v^2. The analogous argument on (alpha',-beta') forces distinct primes of positive even valuation in A. The primes obtained on the two sides are disjoint because gcd(A,B)=1.

Let E(T) count primes l with v_l(T)>0 even. We have the simultaneous necessary condition
 E(A)>=|J(k)| and E(B)>=|J(k)|.
In particular if k>30 then BOTH bases contain a prime of positive even valuation, outside their respective squarefree kernels. If either base has no such prime, k<=29 (k odd), and k cannot have any prime divisor >13. These bounds involve the least-norm multiplier, NOT p,q or r directly. The quantitative two-sided budget is the research candidate; BHV, the least-solution theory and divisibility of Lehmer sequences are classical. It does not bound k when E(A),E(B) are unrestricted.

## 4. Stronger known-result application for a uniform odd power of a squarefree base

If B=b^s for odd s>=1, the conic becomes a*x^2+b^M=2^(n+2), M=s*q odd >=3, with coprime odd a,b>1. Jianghua Li's Lemma 3.1 (arXiv:1304.3530v1, printed p.7) lists every solution with odd M, distinguishing multiplier k of the least solution. Among the listed k>1 cases, only four have M>=3:
 (a,b,x,M,n,k)=(5,3,19,5,9,9), (3,5,1,3,5,5),
 (11,5,19,3,10,5), (13,3,1,5,6,3).
All have a*x^2 of maximal power depth 1 (the prime a has valuation 1). The other k>1 cases in that lemma have M=1. Hence none is a Beal solution and k=1 is necessary in this subfamily. Swapping A,B gives the same conclusion for a uniform odd power of a squarefree A. In particular it holds if either base is squarefree. This is a direct application of a published line of results, not claimed original. The classification is used as stated in the accessible preprint, with the published article metadata checked; no independent proof of the classification or full comparison with the final typeset article is claimed.

When k=1 the original solution is already the least primitive conic solution, and no exponent extraction of this kind decreases it. The conic reduction has not forced a contradiction even in the squarefree-base case. It provides exact global class-order and prime-support restrictions rather than a universal descent. The dyadic-leg orientation needs separate treatment (real quadratic fields); nothing here resolves that orientation.

## 5. Prior art and status

J. Li, On the number of solutions of the generalized Ramanujan-Nagell equation D1 X^2+D2^M=2^(N+2), Quaestiones Mathematicae 41 (2018), 149–163, DOI 10.2989/16073606.2016.1259186; accessible preprint https://arxiv.org/pdf/1304.3530, printed pp.4,7 inspected as PDF images 2026-12-09. Y. Bilu, G. Hanrot, P.M. Voutier, Existence of primitive divisors of Lucas and Lehmer numbers, J. Reine Angew. Math. 539 (2001), 75–122. For the precise BHV theorem and primitive-divisor definition (including prime indices >13), see V. Patel, A Lucas-Lehmer approach to generalised Lebesgue-Ramanujan-Nagell equations, DOI 10.1007/s11139-021-00408-9, section 2/Theorem 2, PDF page inspected: https://pure.manchester.ac.uk/ws/portalfiles/portal/199221203/Patel2021_Article_ALucasLehmerApproachToGenerali.pdf. Li already uses one Lehmer sequence to exclude primitive divisors under a single fixed-power condition; do not claim that approach new. The simultaneous count across all eligible divisors and both coordinates in section 3 is recorded as PRIORITY UNRESOLVED; no exact priority comparison was established by the preliminary searches, and it may be a routine consequence known elsewhere. No exhaustive audit, no independent review, no new unconditional solved unrestricted Beal signature, no proof of Beal.

Reproduce node beal-search/verifyAR26.mjs. Finite exact BigInt checks compare least conic exponents to norm searches, verify both Lehmer recurrences and distinct primitive support on selected ordinary conic sequences, and check Li's four exceptions. These are regressions, not proofs of BHV or Li's theorem, and not Beal counterexamples. Mac BNF untouched.


## Candidate AR27 — Discriminant-wide unique partition and least-norm reconstruction

**Status:** PRIORITY UNRESOLVED. Candidate is the combined explicit reconstruction and divisibility in the dyadic least-conic setting. Genus theory, ramified ideals and least-solution theory are classical. Full proof and limitations follow.

# PROOF-AR27 — Discriminant-wide partition rigidity and minimal norm reconstruction

## 1. Statement

Fix a positive odd squarefree D=7 mod 8. Let K=Q(sqrt(-D)), O its integers, and (2)=p*pbar. Let m be the order of [p] in the ideal class group and h its class number. Consider all factorizations D=ab with a,b>1 and all positive odd x,y with a*x^2+b*y^2=2^r, r>=3. The factorization and coordinate pair are considered up to simultaneous interchange.

If m is odd no such solution exists. If m is even exactly one unordered factorization {a,b} admits solutions, and its least exponent is r0=m/2+2. Its least pair of powered terms a*x0^2,b*y0^2 is unique up to interchange. All exponents for this partition are r=2+(m/2)*k, k positive odd. This is a classification of primitive conics for fixed D, not a classification of Beal solutions. Odd x,y automatically imply gcd(ax,by)=1: any odd common prime divides 2^r.

## 2. Necessity and injectivity of ramified partitions

For a|D let I_a be the product of ramified prime ideals above primes dividing a. Then I_a^2=(a), I_D=(sqrt(-D)). For a proper nonunit divisor a with b=D/a>1, I_a is not principal: a generator would have norm a and form (z+w sqrt(-D))/2, z,w integers of equal parity. Its norm equation gives a|z by squarefreeness, hence a(z/a)^2+b*w^2=4. Both a,b are odd >=3 and neither divides 4; no solution, whether either coordinate vanishes or not.

The classes of I_a therefore form a subgroup of size 2^(t-1), where t=omega(D). Indeed multiplication corresponds to symmetric difference of prime subsets, and the only principal subsets are empty and full. In particular different unordered partitions have different classes. This elementary calculation is the ramified-class part of classical genus theory; no priority claim.

Given a primitive odd conic, alpha=(a*x+y sqrt(-D))/2 has norm a*2^(r-2). Its ideal equals I_a times exactly one prime above 2 to exponent r-2 (trace ax odd prevents simultaneous divisibility by both). Conjugate if necessary. Thus [p]^(r-2)=[I_a] is nontrivial order two. Necessarily m is even, r-2=m/2 mod m, and [I_a]=[p]^(m/2). Injectivity proves uniqueness of the unordered partition. This argument uses exact equality, not just genus congruences.

## 3. Constructive sufficiency without enumerating partitions

Suppose m is even. Take a generator gamma of p^m. Its positive norm is 2^m. Write gamma=(z+w sqrt(-D))/2 with z,w integers of equal parity. Both must be odd: if even, gamma=Z+W sqrt(-D) has identical reductions Z+W modulo both primes above 2, so if divisible by p then also by pbar, contradiction. In particular neither is zero. Its norm gives
 z^2+D*w^2=2^(m+2).
Put L=2^(m/2+1). Then L>|z| and
 (L-z)(L+z)=D*w^2.
The two positive odd factors are coprime because their gcd divides 2L, a power of 2. Taking their squarefree parts gives uniquely
 L-z=a*x0^2, L+z=b*y0^2, ab=D.
Their sum is 2^(m/2+2). Neither a nor b can be 1: a unit partition would make (x0+y0 sqrt(-D))/2 (or its swapped version) a generator of a pure prime power p^(m/2) up to conjugation by the same norm and trace argument, contradicting minimal order m. Thus the partition is nontrivial. The class relation from section 2 identifies it as the unique partition associated to [p]^(m/2).

The generator gamma is unique up to sign, since K has only units +/-1 for D>=7. Switching prime orientation conjugates gamma, which does not change z up to sign. Therefore the unordered pair L-z,L+z is unique. Conversely any least conic solution, after fixing the orientation, has alpha as in section 2 with n0=m/2. Then alpha^2/a generates p^m and equals (z+w sqrt(-D))/2 with z=(a*x0^2-b*y0^2)/2, w=x0*y0 up to signs. Hence it recovers the same pair. All odd multipliers k give solutions by taking alpha0^k/a^((k-1)/2) as in AR26; the trace coefficients are integral, odd, nonzero, and have the required coprimality from its ideal. No other exponent is allowed. This completes the classification.

For fixed D, the k=1 Beal question therefore becomes the exact test of the maximal depths of L±z, without guessing a,b or p,q. If both depths>=3 this would be a primitive Beal counterexample; if not, the least conic case for that D is excluded. No statement that this test always fails is made. For k>1 the primitive divisor budget of AR26 still applies; it cannot be ignored.

## 4. Strengthened class-number divisibility and a finite-discriminant exclusion

Let t=omega(D). The subgroup T generated by ramified classes has order 2^(t-1) by section 2. If a nontrivial partition has a solution, the intersection T ∩ <[p]> has exactly two elements: every member of T has order dividing 2, and the unique order-two element of <[p]> belongs to T. Hence their product subgroup has size m*2^(t-2), which divides h by Lagrange:
 2^(t-1)*n0 | h, n0=m/2.
Equivalently 2^(t-1)*(r-2) | k*h for any solution with multiplier k. For k=1, 2^(t-1)*(r-2)|h, stronger than merely m|h when t>2.

In a Beal solution with dyadic sum and both bases nonunit odd, AR23 and AR25 give two distinct odd prime labels after relabeling. At least one base is >=5 and at least one exponent is >=5, so the sum is at least min(3^5+5^3,3^3+5^5)=368, giving r>=9. Thus a least conic Beal solution necessarily has h>=7*2^(t-1). A more input-specific restriction uses A>=a,B>=b and the two different odd labels: 2^r >= min(a^3+b^5,a^5+b^3). Combined with r0=2+m/2 <= 2+h/2^(t-1), any fixed D violating
 min(a^3+b^5,a^5+b^3) <= 2^(2+floor(h/2^(t-1)))
is excluded in the least conic branch. These are effective restrictions on fixed discriminants, not a uniform bound when D grows. We do not claim new unrestricted Beal signature exclusions.

## 5. Status and literature

The least-solution theory used in AR26 is classical (J. Li, On the number of solutions of the generalized Ramanujan-Nagell equation D1 X^2+D2^M=2^(N+2), Quaestiones Mathematicae 41 (2018), 149–163, DOI 10.2989/16073606.2016.1259186, arXiv:1304.3530). The ramified-class rank is classical Gauss genus theory; related exposition N. Elber, Genus Theory (2025), https://dfoiler.github.io/posts/2025/11/genus-theory/ . Actual preliminary web searches 2026-12-09 concerned fixed-product partitions of D1 x^2+D2 y^2, least solution theory and ramified class generation. They did not establish scientific priority for the explicit simultaneous partition reconstruction and strengthened least-branch class-number divisibility. The combined AR27 reduction is therefore recorded as PRIORITY UNRESOLVED, not asserted original; it may already be known as a routine consequence of least-solution theory. No exhaustive audit or independent review.

Scope: dyadic sum, nonsquare odd bases, fixed squarefree discriminant. The dyadic-leg case is not covered; neither are unbounded D or general multipliers k. The exact test for each D does not imply it fails for all D, and no universal contradiction or Beal proof is claimed. No new unconditional unrestricted Beal signature solved. Mac BNF untouched.

Reproduce node beal-search/verifyAR27.mjs. Exact BigInt regression computes small class numbers by enumerating reduced primitive positive definite forms of discriminant -D, determines the least principal pure-2 norm exponent among divisors of h, reconstructs the partition and verifies against independent bounded conic enumeration. This tests small ordinary conics, not actual Beal counterexamples or a proof of the unbounded theorem.


## Candidate AR28 — Redei genus filter and strengthened least-branch class-number divisibility

**Status:** PRIORITY UNRESOLVED. Candidate is the combined application, not the classical genus theorem, Redei rank formula or elementary structure theorem. Full proof and limitations follow.

# PROOF-AR28 — Redei genus filter and strengthened class-number divisibility

## 1. Scope and definitions

Retain AR26–27: D>0 squarefree, D=7 mod 8, D=ab with a,b>1, positive odd x,y, a*x^2+b*y^2=2^r, r>=3. Let G=Cl(Q(sqrt(-D))), h=|G|, P the class of a prime above 2, m=ord(P). By AR27 such a nonunit partition exists iff m is even; its unordered pair a,b is unique, and r-2=n0*k with n0=m/2 and positive odd k. The Beal subcase additionally requires both powered terms to have maximal power depth >=3.

Write D=l_1*...*l_t. Encode Legendre symbols +1,-1 by bits 0,1. For i!=j put M_ij=bit((l_j/l_i)), M_ii=sum_{j!=i} M_ij in F2. Let c_i=bit((2/l_i)), v_i=1 iff l_i|a, and e=t-1-rank(M). The vectors v and v+1 describe the same unordered partition. This unsigned numerator convention is verified below; no assumption that M is symmetric is used.

## 2. Linear genus condition and exact local candidate counts

Reducing the conic at l_i gives (b/l_i)=(2/l_i)^r for l_i|a and (a/l_i)=(2/l_i)^r for l_i|b. The remaining coordinate must be a unit by the equation. Thus exactly the local quadratic character conditions are
 Mv=(r mod 2)c.
The i-th component sums M_ij over the opposite part. The row sums of M are zero. By quadratic reciprocity the column sum at l_i is zero: for l_i=3 mod4 the number of OTHER primes 3 mod4 is even, since D=3 mod4, and for l_i=1 mod4 all reciprocity signs are positive. Also sum(c_i)=0 since (2/D)=1. Consequently the image and c lie in the same even-parity hyperplane.

For even r the number of nontrivial unordered partitions satisfying the genus equations is exactly 2^e-1. For odd r it is zero if c is outside the image; if c is in the image it is 2^e when c!=0, and 2^e-1 when c=0. Indeed every soluble affine system has 2^(e+1) vectors, identified in complement pairs, and the trivial partition is removed if present. These counts are NOT counts of actual conics in general.

## 3. Full-rank exact conic criterion

Use Gauss's genus theorem: G/2G identifies with the even-parity character vectors; the class of an ideal prime to D has characters (norm(I)/l_i). The ramified classes I_a generate G[2], with only the relation from the full prime set (AR27 and genus theory). The natural map G[2] -> G/2G is represented by M on v modulo the all-one vector. To check this convention directly, the binary quadratic form (a,a,(a+b)/4) of discriminant -D represents I_a (its inverse is itself). Here a+b=0 mod8 since ab=7 mod8. Its values modulo primes dividing a are b*y^2/4, and modulo primes dividing b they are a*(x+y/2)^2. A represented positive integer coprime to D can be chosen by CRT; the resulting genus characters are exactly the opposite-part symbols in section 2. This also handles a=1 or b=1 as the trivial class. Thus e equals the 4-rank of G, because each cyclic 2-primary factor of order >=4 contributes one dimension to G[2] intersect 2G. The image of P is c.

If e=0, the Sylow 2-subgroup of G is elementary abelian and the natural map G[2] -> G/2G is an isomorphism. If c=0 then P has odd order and there is no nonunit conic partition by AR27. If c!=0 then m has v2(m)=1, and its unique order-two power P^(m/2) has genus vector c, because m/2 is odd. Hence the unique local nontrivial partition Mv=c is exactly the actual AR27 partition, and all its conics have odd r. This is a complete decision of ordinary conic existence and the partition when rank(M)=t-1, WITHOUT calculating the class number or order; not a decision of the two simultaneous perfect-power conditions.

For arbitrary e, c!=0 implies even m and hence a unique actual partition; c=0 with e>0 is inconclusive. If c is outside the image, any actual conic must have even r. Even r necessarily requires e>=1. None of these conclusions depends on a finite discriminant scan.

An elementary infinite excluded family is D=17*l with l prime, l=7 mod136. Both (2/17) and (2/l) are 1, while (l/17)=(7/17)=-1 and reciprocity gives (17/l)=-1. Then e=0,c=0; Dirichlet supplies infinitely many l. This example already follows directly from section 2 and is not claimed new.

## 4. Strengthened class-number divisibility

Suppose m=2^s*u is even, u odd, s>=1, and put delta=1 when c=0, otherwise 0. Then
 2^(t-1+e+max(0,s+delta-2))*u divides h.

Proof: the Sylow 2-subgroup has t-1 cyclic factors and exactly e of them have order >=4, hence v2(h)>=t-1+e. Its largest cyclic factor has order >=2^s because P has 2-primary order 2^s. If c=0, P belongs to 2G and this cyclic factor must have order >=2^(s+1). The extra exponent above 2 in a cyclic factor therefore increases the baseline by at least max(0,s+delta-2). If e=0 then s+delta<=1 for even m and the same formula holds. Finally u|h by Lagrange and u is odd. QED.

In the least branch k=1, put n=r-2=2^v*u with u odd. Then s=v+1 and the necessary condition becomes
 2^(t-1+e+max(0,v+delta-1))*u | h.
For general odd k the same v=v2(r-2), but u is the odd part of (r-2)/k; it must not be replaced by the odd part of r-2. The new divisor is at least as large in divisibility order as the AR27 divisor 2^(t-1)*n0: if s>=2 then e>=1, and if delta=1 then e>=1. For c=0 and m even the new bound implies at least 2^t*n0|h, twice the AR27 divisor. For full rank it equals AR27. This is an exact class-number filter for all D, but not a uniform bound when D grows.

Concrete constructed test of the principal-genus even-order branch: 23+41=64, D=943, both characters at 2 positive. Since r=6 and r-2=4, AR27 forces n0=4 (the only divisor of 4 with odd quotient), so m=8. This conic is not a Beal solution.

## 5. Provenance and limitations

Classical background: Gauss's principal genus theorem (D. Cox, Primes of the Form x^2+ny^2, section 6, Theorem 6.1); P. Stevenhagen, Redei reciprocity, governing fields and negative Pell, Math. Proc. Cambridge Philos. Soc. 172 (2022), 627–654 (arXiv:1806.06250), section 3, 4-rank via G[2] -> G/2G; S. Sasaki, Distribution of Galois groups of maximal unramified 2-extensions over imaginary quadratic fields, DOI 10.1017/nmj.2018.16, Proposition 2. Actual preliminary web searches 2026-12-09 concerned Redei rank, genus characters and generalized Fermat distinct exponents. Sources establish the classical group facts, not a priority claim for our application. The combined exact full-rank decision, counts, and stronger divisibility filter are recorded as PRIORITY UNRESOLVED; they may be routine consequences already known. No exhaustive literature audit or independent review.

The central goal, showing the least conic terms cannot BOTH have power depth >=3 for every D, remains unresolved. No new unconditional unrestricted Beal signature, no universal upper bound on r, no coverage of dyadic-leg case, no proof of Beal. Mac BNF untouched.

Reproduce node beal-search/verifyAR28.mjs. Exact BigInt tests reuse AR27's D<=511 fields with a single constructed D=943 control, not an enlarged discriminant sweep. The first regression reached its coverage assertion but lacked a principal-genus even-order example; the constructed control supplies it. Synthetic finite abelian groups test the divisibility independently. No actual Beal counterexamples are asserted.


## Candidate AR29 — Exact conductor-order identity and local lifting profiles

**Status:** PRIORITY UNRESOLVED. Candidate is the combination of the exact product-discriminant order identity and power-depth interpretation; classical ring-class theory and local lifting are not claimed original. Full proof and limitations follow.

# PROOF-AR29 — Exact conductor-order identity and local lifting profiles

## 1. Exact order at the product discriminant

Let X,Y>1 be coprime odd positive integers with X+Y=2^r, r>=3. Write XY=D w^2 with D squarefree, w>0. Since XY=-X^2 mod 8 and w is odd, D=7 mod 8; in particular D>=7. Put K=Q(sqrt(-D)), B=O_K, and O_f=Z+fB for positive odd f. Fix a prime p of B above 2; let m_f be the order of its contracted class in Pic(O_f). Either prime above 2 gives the same order (the two classes are inverses). The fundamental field class order is m=m_1.

The exact identity is
 m_w=2(r-2).
This holds for every ordinary primitive odd dyadic sum with nonunit legs, without perfect-power or least-conic assumptions.

Proof. Put L=2^(r-1), z=(X-Y)/2, and gamma=(z+w sqrt(-D))/2. Both z,w are odd. Its norm is (z^2+XY)/4=L^2/4=2^(2r-4). Its trace z is odd; hence only one of the two prime ideals above 2 divides gamma. Conjugate if needed to make (gamma)=p^N with N=2(r-2). In the basis 1,omega=(1+sqrt(-D))/2 of B, gamma=(z-w)/2+w omega. Thus gamma belongs to O_w and is a unit at every odd conductor prime, since its norm is a power of 2. By extension/contraction for ideals prime to the conductor, the contracted p^N is principal, so m_w|N.

If m_w<N, then m_w<=N/2=r-2. A principal contracted p^m_w extends to the ideal p^m_w in B with an integral generator eta=(z'+w' sqrt(-D))/2 in O_w. Its norm is 2^m_w. Here w' is divisible by w and cannot be zero: a rational generator would have conjugation-invariant ideal, impossible for a positive power of just one split prime. Hence
 XY=D w^2 <= D(w')^2 <= 2^(m_w+2) <= 2^r.
But XY>X+Y=2^r since X,Y>=3 (equivalently (X-1)(Y-1)>1). Contradiction. Thus m_w=N. QED.

The discriminant of O_w is exactly -XY, not the fundamental discriminant -D. In particular its class number is divisible by 2(r-2). This is an exact order identity, not an upper bound uniform in X,Y. It replaces the odd multiplier in AR26 by choosing an order depending on the entire product. The price is that this order also depends on the unknown solution.

## 2. Complete conductor-lifting formula

Choose a generator gamma0=(z0+w0 sqrt(-D))/2 of p^m in B. It is unique up to sign, since B has units +/-1. Its norm is 2^m and trace odd as above; w0!=0. At an odd prime l let e_l be the multiplicative order of the residue of gamma0 in the quotient
 (B/lB)^* / (Z/lZ)^*.
Let h_l=v_l(w_e), where gamma0^e=(z_e+w_e sqrt(-D))/2 and e=e_l. Then h_l>=1 and finite. For any odd f=product l^s_l, the exact formula is
 m_f = m * lcm_{l^s_l || f} (e_l * l^max(0,s_l-h_l)).
The empty lcm is 1.

Proof of the order formula: for f odd, an ideal prime to f contracts to a principal invertible O_f-ideal iff its maximal-order generator can be chosen scalar and invertible modulo fB. This is the standard ring-class exact sequence, with the global unit group +/-1 already scalar. Thus m_f is m times the order of gamma0 in (B/fB)^*/(Z/fZ)^*. In the basis 1,omega a residue is scalar iff its omega coefficient is zero; that coefficient is w_j for gamma0^j. The norm is a unit at f, so scalar residues are automatically invertible. CRT reduces the quotient order to the lcm of local orders.

To compute the order modulo l^s, any admissible j is a multiple of e_l, say j=e_l n. In B tensor Z_l set R=gamma0^e_l / conjugate(gamma0^e_l). Both elements are local units. Since l^h_l divides w_e_l, R=1 modulo l^h_l B_l and in particular R=1 modulo lB_l. For odd l and any n>0,
 R^n-1=(R-1)*l^v_l(n)*U
with U a unit in B_l. Indeed for exponent prime to l the geometric sum is n modulo l; for exponent l, the geometric sum of (1+l T) is l modulo l^2 by binomial expansion, so division by l gives a unit. Iterate the l-step and then the prime-to-l step. This works for split, inert and ramified local algebras alike, including l=3 because the initial R is already 1 modulo lB_l. No use is made of an unramified-field-only version of LTE.

Now gamma0^j-conjugate(gamma0^j)=w_j sqrt(-D). Dividing by the conjugate unit and applying the preceding identity gives w_j/w_e_l=l^v_l(n)*U' with U' a unit in B_l (cancel the nonzero sqrt(-D) in the total quotient algebra). The ratio on the left is rational, and a rational local unit in B_l has ordinary l-adic valuation zero. Hence
 v_l(w_j)=h_l+v_l(n).
Therefore the least multiple of e_l making w_j divisible by l^s is e_l*l^max(0,s-h_l). This proves the claimed formula.

The residue quotient modulo l has order l-chi(l), chi(l)=(-D/l), with chi=0 at ramified primes: respectively split product of two fields, inert quadratic finite field, or dual numbers at a ramified odd prime. Thus e_l divides l-chi(l). This classical finite-ring fact and the exact sequence are not originality claims.

## 3. Least dyadic-conic branch: exact plateau and power tests

The preceding formula immediately gives m_f=m iff f divides |w0|. In particular for each odd l dividing w0 the initial plateau is exactly
 m_(l^s) = m*l^max(0,s-v_l(w0)), s>=1.
For the least nonunit partition of AR27, r=m/2+2, and its product is D*w0^2. The maximal odd conductor at which the order has not grown is precisely |w0|. This is a global interpretation of the coefficients, not a way of obtaining them without arithmetic.

Suppose now the reconstructed terms X=L+z0, Y=L-z0 are required to be pth and qth powers with odd p,q>=3. For each odd prime l|D*w0 assign l to the unique leg it divides (the sign of z0 relative to L modulo l identifies this leg). Write d_l=1 if l|D, otherwise 0, and a_l=v_l(w0) (zero permitted). Then the exact power condition on each leg is that its designated exponent divide d_l+2*a_l for every prime assigned to that leg. This follows from coprimality and the full prime factorization XY=D*w0^2. Equivalently, if l is ramified and assigned exponent e, its plateau length a_l satisfies 2*a_l+1=0 mod e, hence a_l>= (e-1)/2. At an unramified prime dividing the product, e|a_l and a_l>=e. In particular D|w0, so m_D=m is necessary for the least Beal branch, and D^3|XY. The order tests for each prime combined with the leg assignment are sufficient for the two specified power conditions, but they are essentially an exact re-encoding of the full valuation vector. They do NOT show that simultaneous high powers are impossible.

For a general solution gamma is a power of gamma0, up to sign/conjugation, with exponent N/m. Section 1 shows that at its conductor w the full local lcm in section 2 is exactly N/m. Thus one cannot drop the nonminimal multipliers without further argument. None of the identities bounds m or r independently of the unknown field and conductor.

## 4. Provenance, scope and tests

Classical background for extension/contraction and the ring-class exact sequence: D. Cox, Primes of the Form x^2+ny^2, Propositions 7.20–7.22; G. Y. Noh, Algebraic Number Theory II lecture notes, Spring 2025, Theorem 13.29, https://www.math.columbia.edu/~gyujinoh/Spring2025/ANT2.pdf ; https://openmaths.org/courses/NT-CFT/hilbert-and-ring-class-fields-and-quadratic-prime-forms.html , ring class exact sequence. Searches performed 2026-12-09 for ring-class order of a prime, conductor lifting and quadratic orders. The exact sequence and local lifting are classical tools. A focused search did not establish scientific priority for the combined exact product-discriminant order identity and its power-depth plateau interpretation; recorded as PRIORITY UNRESOLVED, not asserted original. The proof of section 1 is elementary and may already be known in another formulation. No exhaustive comparison or independent peer review.

The central goal of AR29 (exclude simultaneous perfect powers in all least conics) was NOT achieved. This is an exact global invariant for all ordinary odd dyadic sums and a local order-lifting formula, not a new unconditional Beal signature exclusion or proof of Beal. It does not cover the dyadic-leg case. No discriminant sweep extended beyond AR28; tests instead use constructed ordinary dyadic sums and exact local ring arithmetic. Mac BNF untouched.

Reproduce node beal-search/verifyAR29.mjs. Exact BigInt tests compare the conductor order with independent norm tests for divisors of the known exponent, verify local quotient periods and lifting, and reconstruct full prime valuations. No actual Beal counterexample is asserted; tests are not a proof of the class group facts.


## Candidate AR30 — Unbounded selected conductor plateaus in least conics with one global power

**Status:** PRIORITY UNRESOLVED. Candidate is the combined construction in sections 1–3; the Lucas valuation in section 4 and classical inputs are not claimed original. Full proof and limitations follow.

# PROOF-AR30 — Unbounded prescribed conductor plateaus in least conics with one exact power

## 1. Statement

Fix odd integers p,q>=3 (coprimality is allowed but not required), a real balance interval 0<alpha<beta<1, and disjoint finite sets S_X,S_Y of odd primes not dividing p*q. Prescribe positive ODD integers s_l for l in S_X and t_l for l in S_Y. We may enlarge S_X by a fresh prime l0>=17 not dividing p*q and prescribe s_l0=1 if it does not already contain a prime >=17. Then there are infinitely many primitive positive triples X+Y=2^r, X,Y>1, with all the following properties:
- X=A^p exactly, A odd, X=1 mod8 and Y=7 mod8; alpha<X/2^r<beta.
- v_l(X)=p*s_l at l in S_X, v_l(Y)=q*t_l at l in S_Y.
- At every designated prime in S_X or S_Y, Y is an exact qth power in the local integers Z_l. Also Y is a qth power in Z_2.
- Y is not a global perfect power of any exponent >=2, by a fresh fixed prime of valuation exactly 1.
- With XY=D*w^2 (D squarefree), both squarefree parts of X,Y exceed 1, the least conic multiplier of AR26 is k=1, and m=ord([p_2])=2(r-2) in the maximal quadratic order.
- Every designated prime is ramified in Q(sqrt(-D)). For l in S_X its initial plateau length in the conductor tower l^j is exactly (p*s_l-1)/2; for l in S_Y it is exactly (q*t_l-1)/2, by AR29.

Hence arbitrary prescribed large simultaneous RAMIFIED plateaus on finitely many primes can occur even for least conics, one global power, any fixed balance window, and the indicated local qth-power requirements on the other leg. This does not claim that all ramified primes of D have large plateaus. In fact the fresh defect prime has plateau length zero. It does not show that the full global Beal premises permit such plateaus.

## 2. Choose a prime least-conic exponent and local conditions

Let n run through primes in the progression n=-2 mod lcm(p,q). Its residue is coprime to this odd modulus, so Dirichlet's theorem supplies arbitrarily large n. Set r=n+2; then p|r, q|r, n odd. Put H=2^r and T=2^(r/p), an integer with T^p=H. Choose a fixed fresh odd prime d outside S_X,S_Y not dividing pq.

At each l in S_X prescribe A=l^s_l mod l^(s_l+1). This forces the stated v_l(X) and makes Y=H-X congruent to H modulo l. Since H=(2^(r/q))^q is a unit qth power and l does not divide q, Hensel gives an exact qth root of Y in Z_l.

At each l in S_Y prescribe A=T+j*l^(q*t_l) mod l^(q*t_l+1), choosing j modulo l so that -p*T^(p-1)*j=1 mod l. This is possible since l does not divide p and T is a unit. The binomial expansion gives
 Y=H-A^p=l^(q*t_l) mod l^(q*t_l+1).
Thus the valuation is q*t_l and the unit part is 1 mod l. Hensel at 1 gives a qth root of this unit part, and hence an exact qth root of Y in Z_l.

At d impose A=T+j*d mod d^2 with -p*T^(p-1)*j=1 mod d. This forces Y=d mod d^2, so v_d(Y)=1. It is an explicit global nonpower certificate, not a local test that Y passes.

Finally require A=1 mod8. Then X=1 mod8, Y=7 mod8. Since q is odd and Y odd, Hensel at 1 modulo 2 gives a qth root in Z_2. All conditions on A are compatible by CRT; their combined modulus M is fixed independently of r. The residues may depend on r.

For sufficiently large r the interval (alpha^(1/p)*H^(1/p), beta^(1/p)*H^(1/p)) has length greater than M. It contains an integer A in the prescribed residue class. Set X=A^p,Y=H-X. Both are positive odd >1, their ratio meets the balance window, and gcd(X,Y)=gcd(X,2^r)=1. Varying the prime n gives infinitely many distinct triples. This construction uses elementary CRT, Hensel, binomial expansion and Dirichlet's theorem.

## 3. Why these examples are genuinely least conics

Write X=a*x^2,Y=b*y^2 with squarefree a,b. At l0>=17 the valuation of X is p*s_l0 odd, so l0|a. Also Y=7 mod8 is not a square, so b>1. Hence a,b>1, D=ab and D>=17. The AR26 class relation gives m even and r-2=(m/2)*k with k positive odd. Since r-2=n is prime, either m=2n,k=1 or m=2,k=n. The latter is impossible: a generator (z+w sqrt(-D))/2 of a single prime ideal over 2 to exponent 2 would have odd nonzero z,w and norm 4, requiring z^2+D*w^2=16, contradicted by D>=17. Therefore m=2n,k=1. This proof does not require enumeration of discriminants or factoring the constructed Y.

By AR29 the coefficient w of the least generator is exactly the square-part root of XY, up to sign. The least-order plateau at each prime l lasts through conductor powers l^j with j<=v_l(w) and grows at the next power. For the designated primes the exact valuations are the stated odd integers, giving exactly the lengths in section 1. As the chosen s_l,t_l can be arbitrarily large odd integers, this disproves any uniform bound on these selected ramified plateau lengths based solely on p,q, least-conic minimality, and the selected local power conditions. The fixed prime d with v_d(Y)=1 is ramified too, and its plateau length is zero. Consequently this theorem does NOT disprove a global condition that every ramified prime must have a sufficiently long plateau, nor a bound depending on D or the complete valuation vector.

## 4. A separate exact ramified lifting refinement (known Lucas valuation)

For completeness, write gamma0=(z0+w0 sqrt(-D))/2 for a generator of p_2^m. Let w_j denote the coefficient of sqrt(-D)/2 in gamma0^j. For every odd ramified prime l|D, l>=5, the exact identity
 v_l(w_j)=v_l(w0)+v_l(j)
holds for every j>=1. This is a standard Lucas sequence valuation (Sanna, Lemma 3.1 and Theorem 1.5), not claimed original. It also follows directly: the coefficient of gamma0^l divided by w0 is 2^(1-l) times the sum of binom(l,2i+1)*z0^(l-2i-1)*(-D*w0^2)^i. The first term has valuation 1 since z0 is a unit at l, and all later terms have valuation at least 2, including the last because (l-1)/2>=2. For exponents prime to l the first term is a unit and the rest vanish mod l. Iterating and noting the trace remains a unit proves the formula. At l=3 the same argument applies when v_3(w0)>=1, but otherwise the last term can cancel the first. In that case the general AR29 local formula gives v_3(w_j)=0 when 3 does not divide j, and v_3(w_j)=v_3(w_3)+v_3(j)-1 when 3 divides j. The exceptional valuation must not be silently set to 1.

Thus in a genuine Beal conic with multiplier k, for any ramified prime l>=5 assigned to a leg of odd exponent e>=3, e divides 1+2*v_l(w0)+2*v_l(k). In particular if w0 is a unit at l then v_l(k)>=(e-1)/2. This only constrains nonminimal multipliers; it does not exclude k=1 with long initial plateaus. The first theorem above explains why a bound on those plateaus cannot be obtained without stronger global data.

## 5. Provenance and scope

Classical background: Dirichlet's theorem on primes in arithmetic progressions, e.g. MIT 18.785 (2016), Lecture 18, Theorem 18.1, https://math.mit.edu/classes/18.785/2016fa/LectureNotes18.pdf ; Carlo Sanna, The p-adic valuation of Lucas sequences, Fibonacci Quarterly 54 (2016), 118–124, Lemma 3.1 and Theorem 1.5, https://www.mathstat.dal.ca/FQ/Papers1/54-2/Sanna02242016.pdf ; see also https://doi.org/10.3934/math.2020433 . Actual web searches 2026-12-09 concerned ramified Lucas valuations, quadratic order conductor lifting and Dirichlet's theorem. The classical valuation formula, CRT, Hensel, and class-order arguments from previous stages are not claimed original. The combined least-conic prescribed-plateau construction with one global power is a candidate, PRIORITY UNRESOLVED. Searches did not establish scientific priority and were not exhaustive. No independent review.

This is a limitation theorem: it rules out a particular proposed universal plateau bound on a relaxed class, NOT the possibility of a stronger result on actual Beal solutions. No solved unrestricted signature, no universal contradiction, no proof of Beal. No discriminant sweep; Mac BNF untouched.

Reproduce node beal-search/verifyAR30.mjs. Exact BigInt tests construct triples in a rational balance window using fixed CRT moduli, verify valuations and local root prerequisites, and check the least-order argument's numerical premises. They also test the standard ramified lifting formula, including a 3-adic exceptional case. No actual Beal counterexample is asserted.


## Candidate AR31 — Effective dyadic polynomial bound in the single-prime-support branch

**Status:** PRIORITY UNRESOLVED. Classical factorization and general effective superelliptic finiteness are not claimed original. Candidate is the explicit modular reconstruction and bound in section 3; full proof and limitations follow.

# PROOF-AR31 — Effective dyadic prime-support branch via modular polynomial reconstruction

## 1. Scope and exact prime-power reduction

Let A,B>1 be coprime odd integers, p,q distinct odd primes, r>=3, and A^p+B^q=2^r. Assume p divides r and B is a power of a single odd prime (including a prime itself). Set U=2^(r/p), so U>A. By factoring U^p-A^p=B^q, we have
 B^q=(U-A)Q, Q=sum_{i=0}^{p-1} U^(p-1-i) A^i.
Both factors are positive and Q>p. Their gcd is gcd(U-A,p): reduce Q modulo U-A, using gcd(U,A)=1. If U-A>1 then both factors are powers of the same prime, necessarily p; odd-prime LTE gives v_p(Q)=1, implying Q=p, contradiction. Thus U-A=1. In particular U>=4, A=U-1 and
 B^q=F_p(U)=U^p-(U-1)^p.
This is classical factorization (also AR23). The subsequent bound applies to the polynomial equation for every positive integer B, without needing B prime-power once this reduction has occurred.

## 2. Unconditional exclusion when p<q

Since p is odd, F_p(U)=1 mod U. The map b->b^q on the unit group modulo the power of 2 U is bijective, because q is odd and the group has order a power of 2. Thus B=1 mod U. But 1<B<U^(p/q)<U, contradiction. This excludes the entire indicated branch with p<q. In particular if both odd bases are prime powers and pq|r, choose p as the smaller label and obtain a contradiction. This assertion concerns the actual hypothetical Beal sum, not a proposed descent. It is not a general exclusion of all solutions with p|r: the single-prime support assumption on B is essential.

## 3. Elementary effective upper bound for p>q

Put d=floor(p/q), k=d+1. Then d<p/q<k, k<=p, and k-p/q>=1/q. Define the rational polynomial
 T_d(t)=sum_{i=0}^d (-1)^i binom(p/q,i) t^i.
It is the truncated formal qth root of (1-t)^p, so T_d(t)^q=(1-t)^p mod t^k over Q. All coefficient denominators are odd: recursively compare coefficients of the formal identity with constant coefficient 1; each new coefficient is obtained by dividing an expression with odd denominator by the odd integer q. Let C be the least common multiple of the denominators of T_d, P(t)=C*T_d(t) in Z[t], and S=C+sum_i |P_i|, a positive integer. In particular C is odd.

Because U is a power of 2 and k<=p, the equation gives B^q=F_p(U)= (1-U)^p mod U^k. The polynomial identity gives the same congruence for T_d(U), interpreted by inverting its odd denominator C modulo U^k. Its residue is odd. The qth-power map is injective on the units modulo U^k. Consequently
 C*B=P(U) mod U^k.
Since B<U^(p/q) and |P(U)|<=sum |P_i|*U^d for U>=1,
 |C*B-P(U)| < S*U^(p/q) <= S*U^(k-1/q).
If U>S^q, this absolute value is strictly less than U^k, so the congruence forces the exact integer equality C*B=P(U).

In that case U is an integer root of
 G(t)=C^q*F_p(t)-P(t)^q.
This polynomial is nonzero: deg F_p=p-1 with leading coefficient p, deg P=d and dq<=p-1. If dq<p-1 the degrees differ. If dq=p-1, equality would require the rational leading coefficient of T_d to have qth power equal to the prime p, impossible by prime valuations. This does not depend on signs of the leading coefficients.

Write G(t)=sum_{i=0}^j g_i*t^i with g_j nonzero. Put R=1+sum_{i<j}|g_i|. Every real root U>1 satisfies U<=R: for U>R, the leading term of absolute value >=U^j exceeds the sum of absolute values of lower terms, at most (R-1)*U^(j-1). Therefore all solutions obey the explicit, integer-only bound
 U <= max(S^q,R) = W(p,q).
Consequently r<=p*floor(log_2 W(p,q)). No linear forms in logarithms, abc assumption, unbounded height search or prime factorization of B is needed after the prime-power reduction. The bound is effective for fixed p,q, not uniform over unbounded labels. For each fixed pair one may check the finitely many powers U=2^s<=W using exact integer qth roots of F_p(U). This proves effective finiteness of the restricted branch; general effective superelliptic finiteness is classical, and the particular elementary modular bound is the candidate here.

## 4. Exact bounded resolution for selected labels

The companion verifier applies the proved bound to all ordered pairs p>q from {3,5,7,11,13,17,19,23,29,31}. It checks every U=2^s in the resulting interval, with s>=2 since A>1. No integer qth power F_p(U) occurs for these pairs. Together with section 2 this excludes the stated prime-power branch for distinct odd prime labels in this finite label set. This is a finite list of fixed label branches with the extra hypothesis p|r and B prime-power, NOT a new general Beal signature classification. The proof of the bound is valid for arbitrary distinct odd primes, beyond the tested labels. No claim is made that these finite branch exclusions are absent from earlier literature.

## 5. Provenance and limitations

Classical background: Schinzel and Tijdeman's effective superelliptic finiteness, and Bennett, Patel, Siksek, Superelliptic equations arising from sums of consecutive powers, Acta Arithmetica 172 (2016), 377–393, DOI 10.4064/aa8305-12-2015 (introductory discussion of effective results); Bilu and others on Runge-type methods; Ratcliffe and Grechuk, Generalized Fermat equation: A survey of solved cases, Expositiones Mathematicae 43 (2025), 125688, DOI 10.1016/j.exmath.2025.125688. Actual preliminary searches 2026-12-09 concerned differences of consecutive powers, dyadic generalized Fermat sums and superelliptic effective bounds. Classical factorization, truncated formal roots and integer root bounds are not claimed original. The combined explicit dyadic polynomial congruence bound for this branch is recorded as PRIORITY UNRESOLVED. Searches did not establish scientific priority; no exhaustive prior-art audit or independent review.

This is a new direction relative to the plateau study: exact addition and single-prime support impose a global consecutive-base identity, then congruence plus size force polynomial equality. It is a restricted result, not a resolution of the joint global power conditions for arbitrary D and conductor, not a universal bound in p,q, not a proof of Beal, and not an exclusion of any unrestricted Beal signature. The dyadic-leg case is not treated. Mac BNF untouched.

Reproduce node beal-search/verifyAR31.mjs. Exact BigInt tests construct and verify truncated root coefficients, polynomial identities and finite bounds; check the bounded branch exhaustively for the stated labels. Synthetic residue checks are not actual Beal counterexamples. No independent Node/CAS run.


## Candidate AR32 — Variable-gap modular reconstruction and rational-root numerator bound

**Status:** PRIORITY UNRESOLVED. Classical factorization and formal arithmetic are known; candidate is the combined variable-gap bound and its application in the unramified dyadic branch. Full proof follows.

# PROOF-AR32 — Removing single-prime support in the unramified dyadic branch

## 1. Exact factor split
Let A,B>1 be coprime odd integers, p,q distinct odd primes, r>=3, A^p+B^q=2^r, and p|r. Set U=2^(r/p), d=U-A>0 and Q=(U^p-A^p)/d. Then gcd(d,Q)=gcd(d,p) and if p|d then v_p(Q)=1 by LTE. Also Q>p since A>1 and U>A. Thus p|d iff p|B (if p divides Q, reduction modulo p using Fermat gives p|d, since Q=(U^p-A^p)/(U-A) and Q mod p=(U-A)^(p-1)). Unique factorization gives exactly:
- if p does not divide B, d=V^q, Q=W^q, B=VW with gcd(V,W)=1;
- if p divides B, d=p^(q-1)*V^q, Q=p*W^q, B=p*V*W, with p not dividing W, gcd(V,W)=1.
V>=1 and W>1 in both. The p-adic valuation of V need not vanish in the second case. Every prime l|W is 1 mod 2p: l is odd, l!=p, and U/A has exact order p modulo l since l divides Q but not d. These factorizations and order claims are classical.

## 2. Unconditional exclusion with p<q and p not dividing B
In the first case B^q=U^p-(U-V^q)^p = V^(pq) mod U, so B=V^p mod U by injectivity of the odd qth power on units modulo a power of 2. Since B<U^(p/q) and V^q<U, also V^p<U^(p/q). For p<q both positive representatives are <U; thus B=V^p. But A=U-V^q>0 and U^p>A^p+(V^q)^p, contradiction. Consequently for any primitive Beal dyadic sum with p<q and p|r, necessarily p|B, regardless of the support size of B. In particular its B has at least two distinct prime divisors (p and any prime of W). This extends AR31's single-prime support exclusion; it does not exclude the ramified case. No reduction if p does not divide r is proved.

## 3. Fixed-label effective bound with arbitrary gap in the unramified case p>q
Put d0=floor(p/q), k=d0+1 and let T(t)=sum_{i=0}^{d0} (-1)^i binom(p/q,i)t^i. By formal power series comparison in the identity (1-t)^(p/q)^q=(1-t)^p, the denominators are odd: the recursion for each new coefficient divides only by q after operations on earlier coefficients. Choose the positive common denominator C (odd), P(t)=C*T(t) with integer coefficients P_i. Define S=C+sum |P_i|. As in AR31, P(t)^q-C^q(1-t)^p is divisible by t^k, and k<=p.

Now let d=V^q (the actual gap), which is odd and coprime to U. The polynomial
 J(U,V)=sum_{i=0}^{d0} P_i U^i V^(p-qi)
 is integral, because p-qi>=1. Working modulo U^k, V is invertible, and the formal congruence at U/V^q gives J(U,V)^q = C^q B^q mod U^k. Both sides come from odd bases and the qth-power map is injective on the unit group, so
 C B = J(U,V) mod U^k.
Since V^q<U, each monomial U^i V^(p-qi)<U^(p/q), and B<U^(p/q). Consequently |C B-J(U,V)|<S U^(p/q). If U>S^q this is <U^k, using k-p/q>=1/q. Therefore C B=J(U,V) exactly as integers.

Let F(t)=t^p-(t-1)^p and G(t)=C^q F(t)-P(t)^q. It is not the zero polynomial: deg F=p-1, and deg P^q=q*d0<=p-1; equality of degrees would require the rational leading coefficient of T to have qth power equal to the prime p, impossible. Write G(t)=t^j H(t), where H is integral and H(0)!=0. From C B=J(U,V) and B^q=V^(pq)*F(U/V^q), we obtain G(U/V^q)=0 and hence H(U/V^q)=0. The rational root is in lowest terms, since U is a power of two and V odd. The rational root theorem implies U divides H(0), so U<=2^v2(H(0)). Combining both cases yields the explicit uniform-in-gap bound
 U <= W(p,q) = max(S^q, 2^v2(H(0))).
This depends ONLY on p,q, not on V or the factorization of B. Hence r<=p*floor(log2 W). Given these fixed labels, checking finitely many powers U=2^s and odd V>=1 with V^q<U-1 suffices to decide the entire unramified branch. The method is a fixed-label bound, not a practical polynomial-time algorithm for arbitrarily large labels, and gives no bound in the ramified branch.

## 4. Ramified constraints and limitation
If p|B, d=p^(q-1)*V^q and Q=p*W^q. W>1 and its prime divisors are 1 mod 2p. In particular U>d>=p^(q-1), so 2^r>p^(p*(q-1)), and B>=p*(2p+1). These are elementary necessary conditions only. The truncated root construction in section 3 used the exact qth power d=V^q; it cannot be transferred to this branch by simply ignoring the factor p^(q-1). This stage also does not remove p|r.

## 5. Prior art and status
Actual searches 2026-12-09 concerned generalized Fermat cyclotomic factorization and perfect-power quotients. Related sources: Bennett, Mihailescu and Siksek, The Generalized Fermat Equation (2016), https://personal.math.ubc.ca/~bennett/BeMuSi-Springer-2016.pdf ; Bugeaud and Mihailescu, On the Nagell-Ljunggren equation, Math. Scand. 101 (2007), 177-183; Chen and Mihailescu, New Conditions on the Nagell-Ljunggren Equation, Chinese Ann. Math. B 47 (2026), 389-412, DOI 10.1007/s11401-026-0018-7. The latter abstract treats the integer-base quotient (x^p-1)/(x-1); it cannot be invoked directly for arbitrary homogeneous quotient Q here. No claim is made to have examined its full proof. Classical factorization, LTE, formal roots and rational root theorem are known. The combined modular reconstruction with a variable qth-power gap and rational-root numerator bound (section 3), and its application with section 2, are candidates PRIORITY UNRESOLVED. Searches are preliminary, no exhaustive audit or independent review.

This is not a new unconditional unrestricted Beal signature exclusion or universal contradiction; the case p|B, p not dividing r, and nondyadic branches remain open. No extension of the discriminant sweep. Mac BNF untouched.

Reproduce node beal-search/verifyAR32.mjs. Exact BigInt regression compares factor identities, modular reconstruction for varying gaps, and all candidates within the proven bound for distinct odd prime labels <=13. No actual Beal counterexample asserted.

## Candidate AR33 — Relative class-group and dyadic norm-one obstruction

**Status:** PRIORITY UNRESOLVED / OVERLAPPING STRONGER CLAIM EXISTS. The 2025/2026 strong Fermat-Catalan preprint claims a stronger theorem for p>3; not used or independently verified. Do not claim new scientific priority for AR33 or its small-p exclusions. Candidate is the particular self-contained dyadic norm-one/norm argument, pending detailed literature comparison. Full proof and limitations follow.

# PROOF-AR33 — Relative class-group and dyadic norm-one obstruction

## 1. Statement

Let A,B>1 be coprime odd positive integers, p,q distinct odd primes, r>=3, and
 A^p+B^q=2^r, p|r.
Let K=Q(zeta_p), K+ its maximal real subfield, O=Z[zeta_p], h^-=h(K)/h(K+), f=ord_p(2). Define
 T_p=2^(f/2)+1 if f is even, and T_p=2^f-1 if f is odd.
Then necessarily q divides h^-*T_p.

In particular, for each fixed p only finitely many q are possible in this branch, without any restriction on the prime support of A,B. This is a necessary condition, not an assertion that the exceptional q actually admit solutions. It covers both p|B and p not dividing B, and strengthens the scope of AR31–32. It requires p|r; the general three-distinct-label case with neither odd label dividing r is not resolved.

## 2. Integral ideal extraction

Set U=2^(r/p), d=U-A>0; U>=4 since A>=3. Let zeta=zeta_p, Q=(U^p-A^p)/(U-A), and e=1 if p|d, otherwise 0. By the classical factorization and odd-prime LTE (AR32), Q=p^e W^q for a positive integer W, and when e=1, v_p(Q)=1. Define
 alpha=(U-A*zeta)/(1-zeta)^e.
This is integral and prime to the unique prime over p: if e=0 this follows by reduction modulo 1-zeta; if e=1, U-A is divisible by p, which has valuation p-1 at the prime above p, whereas A*(1-zeta) has valuation 1. The numerator therefore has valuation exactly 1. Its norm satisfies N(alpha)=Q/p^e=W^q, using N(1-zeta)=p.

The ideals of its distinct conjugates are pairwise coprime. Indeed any common prime away from p would divide U-A*zeta^i and U-A*zeta^j, hence A*(zeta^i-zeta^j); the difference of distinct pth roots of unity is a unit away from p, so it would divide A and then U, contradicting gcd(A,U)=1. The prime over p has already been removed. Since the product of all conjugates is W^q, comparison of ideal valuations gives
 (alpha)=I^q
for an integral ideal I with norm W. Both I and its conjugate are prime to 2 since Q is odd.

## 3. Extraction in the minus class group, with no bound on fundamental units

Suppose q does not divide h^-. We work only with the minus class, not the whole class number. The class of I/bar(I) is killed by q, and its norm to K+ is trivial. On the q-primary parts of the class groups, the norm from K to K+ is surjective because its composite with extension is multiplication by 2, invertible on a finite odd-primary group. Its kernel therefore has order equal to the q-part of h^-. Hence I/bar(I) is principal under the stated assumption. Choose a fractional generator beta with (beta)=I/bar(I), and let R=alpha/bar(alpha). Then beta^q=epsilon R for an ordinary integral unit epsilon.

For any unit epsilon in a CM field, epsilon/bar(epsilon) is a root of unity: it is an algebraic integer unit, all of whose complex absolute values are 1, so Kronecker's theorem applies. The roots of unity of K are exactly mu_(2p). Also R*bar(R)=1.

Let a=(q+1)/2 and define
 b=(beta/bar(beta))^a / R.
This choice uses 2a-q=1. Its ideal is I/bar(I), rather than the square of that quotient. Moreover b*bar(b)=1 and
 b^q = xi R, xi=(epsilon/bar(epsilon))^a in mu_(2p).
In particular |sigma(b)|=1 for every complex embedding sigma. The construction avoids estimating a generator by fundamental units or using any conjecture on their sizes. The underlying relative-class extraction is classical in cyclotomic approaches to Catalan/Fermat-Catalan; the explicit dyadic congruence/norm application below is the focus of this note.

## 4. Norm-one group at 2

All of alpha, bar(alpha), b are units locally at primes over 2. Work modulo U in the localization of O away from the odd-prime denominators, whose reduction is O/UO. Reducing the defining quotient for R gives
 R=theta mod U,
 theta=zeta^2 if e=0 and theta=-zeta if e=1.
For the latter use (1-zeta^(-1))/(1-zeta)=-zeta^(-1). These roots of unity have norm one under conjugation. In fact R is NOT exactly theta: cancelling the denominator factor in either case would give U-A*zeta=zeta^2*(U-A*zeta^(-1)), hence U*(1-zeta^2)=0, impossible.

Let H_U={x in (O/UO)^*: x*bar(x)=1}. Since U is a power of 2, the kernel of reduction modulo 2 in the full unit group is a 2-group, by the filtration 1+2^j O. Its subgroup in H_U is also a 2-group.

The algebra O/2O is a product of g=(p-1)/f copies of F_(2^f), by the standard cyclotomic splitting theorem. If f is even, -1=2^(f/2) mod p, so complex conjugation preserves each component and acts as the Frobenius power f/2. Its norm-one subgroup has order 2^(f/2)+1 in each component. If f is odd, -1 is not in the decomposition group generated by 2; conjugation interchanges pairs of components, and the norm-one group of a pair has order 2^f-1 (one unit freely chosen, the other determined by inverse conjugation). Thus the order of H_2 is respectively T_p^g or T_p^(g/2). It follows that if q does not divide T_p, H_U has no element of order q. The qth-power map on this finite abelian group is injective. This is stronger than requiring injectivity on the full residue unit group, which in the even-f case would unnecessarily include the factor 2^(f/2)-1.

## 5. Global norm contradiction

Assume both q does not divide h^- and q does not divide T_p. Since gcd(q,2p)=1, choose eta in mu_(2p) with eta^q=xi*theta. Both b and eta have conjugate norm one and are local units. From b^q=xi R and R=theta mod U, injectivity in section 4 implies b=eta mod U. They are NOT equal as field elements, since equality would imply R=theta, already excluded.

Set delta=b-eta!=0. At primes outside 2 it belongs to the fractional ideal bar(I)^(-1), since both terms do. At primes above 2 the congruence means delta lies in U O locally. As bar(I) is prime to 2, these two facts give
 delta in U*bar(I)^(-1).
Equivalently the fractional ideal (delta)*bar(I)/(U) is an integral nonzero ideal. Taking absolute norms (valid for fractional ideals) yields
 U^(p-1) <= |N(delta)|*W.
But |sigma(b)|=|sigma(eta)|=1 for every complex embedding, so |sigma(delta)|<=2 and |N(delta)|<=2^(p-1). This product bound needs no unit balancing. Also W^q=Q/p^e < p*U^(p-1), since every term of Q is <=U^(p-1) and A<U makes all except the first strictly smaller. Combining and raising to q yields
 U^((p-1)*(q-1)) < 2^(q*(p-1))*p.
As U>=4, this forces 2^((q-2)*(p-1))<p, impossible since q>=3 and 2^(p-1)>p for p>=3. This contradiction proves the theorem.

The proof also applies to coprime positive U>A>1 with U a power of 2 and U^p-A^p=B^q, regardless of the parity of r considered as a label. It does not claim nonexistence of general Fermat-Catalan solutions U^p-A^p=B^q for arbitrary U: the entire odd-order torsion test was tailored to powers of 2.

## 6. Consequences and fully excluded small-p families

For p=3,5,7 the class numbers of K are 1. Here is an elementary verification by Minkowski's bound. In degree n=p-1, the absolute discriminant is p^(p-2), and the bound is (4/pi)^(n/2)*n!/n^n*sqrt(p^(p-2)). Using pi>3, sqrt(3)<2, sqrt(125)<12, sqrt(7^5)<130, the respective bounds are <2, <2, <5. For p=7 the only rational primes that could give ideal norm <=4 are 2,3; their residue degrees are 3,6, giving norms 8,729, impossible. Thus every ideal class is principal in all three fields. In these cases f=2,4,3 respectively, and T_p=3,5,7 respectively. Since q is distinct from p, q cannot divide h^-*T_p. Therefore there are NO primitive dyadic-sum solutions in the stated branch when p=3,5,7 and p|r, for ANY distinct odd prime q. This includes the ramified branch left open by AR32. No claim is made that these special exclusions are new to mathematics.

For every fixed odd prime p, only the finitely many distinct odd prime divisors of h^-*T_p remain possible for q. The theorem does not prove that these divisors are absent for every p; it also does not address unbounded p, or solutions with p not dividing r. This is a genuine exponent restriction on the original equation rather than a bound on a proposed descent.

## 7. Priority audit and verification

Classical background: cyclotomic ideal factorization and class groups, complex conjugation, Kronecker's unit lemma, splitting of 2 and Minkowski's theorem. For related relative-class extraction see Preda Mihailescu, A Cyclotomic Investigation of the Fermat-Catalan Equation (2007), arXiv:math/0702766, and the survey Bennett–Mihailescu–Siksek, The Generalized Fermat Equation (2016). The norm-one local group calculation and the norm contradiction above are proved explicitly; the classical inputs are not claimed original.

Important overlapping literature located by actual web searches on 2026-12-09: Bartolome–Mihailescu, arXiv:2108.08572 (2021), claims broad strong Fermat-Catalan exclusions; Mihailescu, The strong Fermat-Catalan Equation, arXiv:2509.18275, abstract submitted September 2025, text version dated March 2026, claims exclusion of the homogeneous cyclotomic quotient for all distinct odd primes with p>3. This latter claim, if validated in its stated scope, subsumes our p>3 branch and much more. We did not independently verify its full proof or establish its publication/refereeing status. Neither preprint claim is used as a premise here. Related recent work on relative class numbers in x^p+y^p=z^5 also explicitly distinguishes those announced results from its independent conclusions. Do NOT assert new scientific priority for AR33 or advertise the special cases as previously unsolved. The particular short dyadic norm-one obstruction is recorded in the separate dossier with status PRIORITY UNRESOLVED / OVERLAPPING STRONGER CLAIM EXISTS; an exhaustive prior-art audit remains necessary.

References for standard splitting: https://openmaths.org/courses/NT-ANT/cyclotomic-fields.html ; standard Minkowski bound: https://leanprover-community.github.io/mathlib4_docs/Mathlib/NumberTheory/NumberField/ClassNumber.html . No independent review, no new unrestricted Beal signature proved, no proof of Beal. Mac BNF untouched.

Reproduce node beal-search/verifyAR33.mjs. Exact BigInt tests cover integral cyclotomic arithmetic, conjugation, both normalizations of alpha, norm-one residue groups modulo 2 and 4, explicit local exceptional torsion, and the integer norm inequality. They are regressions of the algebra, not a proof of the class group theorems, and do not test hypothetical actual Beal solutions.


## Candidate AR34 — Good-prime norm bounds for general integer bases

**Status:** PRIORITY UNRESOLVED / OVERLAPPING STRONGER CLAIM EXISTS. Extension of AR33; Mihailescu arXiv:2509.18275 claims a stronger theorem, not used or independently verified. The elementary non-CM barrier is not separately claimed original. Full proof and limitations follow.

# PROOF-AR34 — Good-prime norm obstruction and the non-CM Kummer barrier

## 1. Statement

Let U>A>1 be coprime positive integers, p,q distinct odd primes, and U^p-A^p=B^q with B>1. This includes A^p+B^q=C^r when p|r and U=C^(r/p), without assuming U is a power of two. Put K=Q(zeta_p), n=p-1, h^-=h(K)/h(K+). For a prime l!=p set f_l=ord_p(l), and T_l=l^(f_l/2)+1 for even f_l, l^f_l-1 for odd f_l. Call a prime l good if l!=q and either l=p or q does not divide T_l. For an integer V define V_g as the product of its full prime powers at good primes, including V_g=1 if none. Assume q does not divide h^-.

Then each of M=U_g and M=A_g satisfies
 M^(n*q) < 2^(n*q) * p * U^n.
There is also a joint bound
 (U_g*A_g)^(n*q) < 4^(n*q) * p^2 * U^(2*n).
In particular, when U>=4 and every prime of U is good there is no solution. For any fixed p and fixed finite allowed support S of U, only finitely many distinct odd q can remain: primes dividing h^- or belonging to S or dividing some T_l for l in S other than p. No bound on varying S or h^- as p grows is asserted. For U a power of p, the local obstruction vanishes for every distinct odd q, so only q|h^- could remain. The U>=4 restriction is explicit.

## 2. Global extraction, independent of the prime support

The integral ideal factorization from AR33 applies verbatim to coprime U,A (no parity needed). Put zeta=zeta_p, d=U-A, Q=(U^p-A^p)/d and e=1 if p|d, otherwise 0. Reduction modulo d gives gcd(d,Q)=gcd(d,p), and LTE gives v_p(Q)=1 if e=1. If e=0, Q is a qth power, and if e=1, Q=p times a qth power. Thus Q=p^e W^q, W positive integral. With alpha=(U-A*zeta)/(1-zeta)^e, the unique prime above p has been removed. The ideals of the conjugates of alpha are pairwise coprime, since a common prime away from p would divide both A and U. Hence (alpha)=I^q with N(I)=W. The ideals I and bar(I) are prime to U*A: this also follows from gcd(Q,U*A)=1 by reducing its polynomial modulo U or A.

For clarity recall the relative extraction. The class of I/bar(I) is killed by q and lies in the kernel of the class norm to K+. That norm is surjective on q-primary components (its composite with extension is multiplication by 2). The kernel therefore has order equal to the q-part of h^-. Under q not dividing h^- choose beta with (beta)=I/bar(I), and let R=alpha/bar(alpha). Write beta^q=epsilon R for an integral unit epsilon. Since K is CM, epsilon/bar(epsilon) is a root of unity by Kronecker. Set b=(beta/bar(beta))^((q+1)/2)/R. Then (b)=I/bar(I), b*bar(b)=1, and b^q=xi R for xi in mu_(2p). In a CM field every embedding commutes with complex conjugation, so |sigma(b)|=1 for every embedding. This last assertion is essential.

## 3. Local norm-one groups at good primes

For l!=p the cyclotomic splitting law gives O/lO=product of n/f_l copies of F_(l^f_l). If f_l is even, conjugation acts on each component as Frobenius f_l/2, and the norm-one group per component has size l^(f_l/2)+1. If f_l is odd, conjugation swaps components in pairs, and the group per pair has size l^f_l-1. Thus the group size is a power of T_l. For l=p, reduce first modulo the unique prime above p: conjugation acts trivially on F_p, whose norm-one subgroup has order 2. The kernel in the units of O/pO is a p-group, by its nilpotent maximal ideal filtration. For every l, the kernel of reduction modulo l^a to modulo l in the full unit group is an l-group, by the filtration 1+l^j O. Intersecting with the norm-one subgroup does not change this prime-power property. Consequently for every good l the qth-power map is injective on the norm-one group modulo l^a for every a>=1. CRT gives injectivity for every modulus supported on good primes, including the trivial modulus 1.

## 4. Two congruences, including the ramified prime p

Put rho=(1-zeta^(-1))/(1-zeta)=-zeta^(-1), a root of unity. The exact ratio is R=rho^e*(U-A*zeta)/(U-A*zeta^(-1)). At primes dividing U the denominator U-A*zeta^(-1) is a unit; similarly at primes dividing A. If p divides U*A, e=0, because gcd(U,A)=1. Thus the following congruences are valid including at the ramified prime p:
 R = theta_U mod U, theta_U=rho^e*zeta^2,
 R = theta_A mod A, theta_A=rho^e.
They are in the localization at the indicated primes, not assertions that fractional elements are integral globally. Both theta values are roots of unity of norm one, and neither equals R exactly: cancellation would force U*(1-zeta^2)=0 or A*(zeta-zeta^(-1))=0 respectively.

Since gcd(q,2p)=1 choose eta_U, eta_A in mu_(2p) with eta_U^q=xi*theta_U and eta_A^q=xi*theta_A. Both have norm one under conjugation. Reducing b^q=xi R and using the previous section gives b=eta_U mod U_g, b=eta_A mod A_g. The differences delta_U=b-eta_U and delta_A=b-eta_A are nonzero. For either modulus M, its difference belongs to M*bar(I)^(-1): at the primes of M this follows from the congruence and coprimality with I; elsewhere both b and eta lie in bar(I)^(-1). Therefore M^n<=|N(delta)| W<=2^n W, because every conjugate of b and eta has absolute value one. Multiplying the two inequalities, or taking norms of the product of the differences, gives (U_g*A_g)^n<=4^n W^2. The estimate W^q=Q/p^e<p U^n follows by summing p terms each at most U^n, with strict inequality since A<U. Raising to q proves both bounds in section 1. If U_g=U>=4, then 2^((q-2)*n)<p, impossible as in AR33. The restriction on q for fixed support follows directly from the definition of good primes and the class number assumption. QED.

These bounds also imply A_g<2*p^(1/(n*q))*U^(1/q), even if U has bad primes. This is a genuine necessary condition on the original equation under the class-number assumption. It need not be contradictory: the good parts may be small. For U=2^s this recovers AR33. If U=p^s with U>=4 and h^-=1 (e.g. p=3,5,7 as proved in AR33), all distinct odd q are excluded. This extension is limited to the repeated exponent equation U^p-A^p=B^q.

## 5. Why adjoining a radical does not remove p|r by the same proof

Suppose p does not divide r in A^p+B^q=2^r. Put t=2^(1/p)>0 and L=Q(zeta_p,t). The polynomial X^p-2 is Eisenstein at 2; Q(t) has degree p. The degree of L over K is p: alternatively, if t belonged to K its degree p would divide p-1, and X^p-2 splits over L with a Kummer group of prime order p. Let tau fix zeta_p and send t to zeta_p*t; let c be complex conjugation fixing the real t. Then c*tau*c=tau^(-1), so c is not central. In particular L is Galois but not CM (complex conjugation in a Galois CM field is central). More concretely for u=t^r and U>A>0 replaced here by the real u>A, define R0=(u-A*zeta_p)/(u-A*zeta_p^(-1)). It satisfies R0*c(R0)=1, but is NOT of absolute value 1 under all embeddings. Choose tau^j with j*r=1 mod p (possible since p does not divide r). Under that embedding the numerator has magnitude |u-A|, and the denominator has magnitude |u-A*zeta_p^(-2)|, strictly larger since u,A>0 and zeta_p^2!=1. Thus |tau^j(R0)|<1. Likewise the relation b*c(b)=1 alone would not ensure |sigma(b)|=1 for all embeddings in L. The Kronecker unit argument for epsilon/c(epsilon) is also not justified there. The relative norm from L to K of R0 is 1, since both numerator and denominator have norm u^p-A^p; simply taking this norm loses the nonconstant ratio. These are explicit obstacles, not a proof that every Kummer-based method fails. A new global height or unit-control argument would be necessary for this extension. No assertion that the p not dividing r branch is solved.

## 6. Literature and scope

Actual searches 2026-12-09 verified the cyclotomic splitting law (Encyclopedia of Mathematics, https://encyclopediaofmath.org/wiki/Cyclotomic_field and https://openmaths.org/courses/NT-ANT/cyclotomic-fields.html), the central-conjugation characterization of Galois CM fields (Wiese, https://math.uni.lu/wiese/talks/CM.pdf, indexed slide 4), and the abstract of Mihailescu, The strong Fermat-Catalan Equation, arXiv:2509.18275, https://arxiv.org/abs/2509.18275. The latter claims a stronger exclusion for p>3; its full proof and refereeing status have not been independently established here and it is NOT used as a premise. The classical class group and residue-field facts are not asserted original. The good-prime bounds are recorded as PRIORITY UNRESOLVED / OVERLAPPING STRONGER CLAIM EXISTS, an extension of AR33, not a claim of previously unknown mathematics. The Kummer barrier is elementary and not an independent originality claim. No exhaustive literature audit or independent review.

This does not solve the stated goal of removing p|r. No unrestricted Beal signature proved, no proof of Beal. Mac BNF untouched. Reproduce node beal-search/verifyAR34.mjs; finite exact tests exercise local group counts and torsion, ratio congruences including p, and integer norm inequalities; they do not prove the class-group theorem or represent actual Beal counterexamples.


## Candidate AR35 — Non-CM root obstruction and augmentation-module budget

**Status:** PRIORITY UNRESOLVED. Candidate is the combination of the conjugate-ratio norm estimate and affine augmentation-module application, not classical Kummer, class-group or representation theory. Full proof and limitations follow.

# PROOF-AR35 — Non-CM Kummer root obstruction and augmentation-module budget

## 1. Setting and theorem

Let A,B>1 be coprime odd integers, p,q distinct odd primes, r>=3, p not dividing r, and suppose A^p+B^q=2^r. Put t=2^(1/p)>0, u=t^r>A>=3, K=Q(zeta_p), L=K(t), N=p(p-1), f=ord_p(2). Define T=2^(f/2)+1 for even f and 2^f-1 for odd f. If q does not divide T, then the element
 R=(u-A*zeta_p)/(u-A*zeta_p^(-1))
is NOT a qth power in L. This assertion holds even if p divides B. It is an obstruction to extraction, not nonexistence of the original equation.

Furthermore, if p does not divide B, the q-Selmer group
 S_q(L)={x in L^* : v_P(x)=0 mod q at every finite prime ideal P}/L^{*q}
contains an irreducible F_q[G]-submodule of dimension p-1, G=Gal(L/Q). It is generated by the classes of all u-A*zeta_p^j, j=0,...,p-1. Thus either q-torsion in the ideal class group or global unit classes (or both) must carry this entire module. If q does not divide h(L), it is carried entirely by units modulo qth powers. Neither alternative has been ruled out in general.

## 2. Local structure and conjugation

The extension K/Q has degree p-1 and is unramified at 2, with residue degree f. At every prime above 2 the polynomial X^p-2 is Eisenstein over the corresponding completion of K; hence L/K has degree p and is totally ramified there with unchanged residue field. Thus L has degree N and the residue algebra after reduction by the radical of (2) is a product of (p-1)/f copies of F_(2^f). The residue action of complex conjugation c is exactly that on K: if f even, conjugation acts on each component as Frobenius f/2, and if f odd it interchanges paired components. The norm-one subgroup {x:x*c(x)=1} in that residue algebra has order a power of T, by the calculation in AR33. The kernel of reduction from (O_L/(u))^* to this residue algebra is a 2-group: (u) is supported on all primes above 2, and the kernels of reduction modulo successive prime-ideal powers are additive groups of characteristic 2. Thus the qth power is injective on the norm-one group modulo (u) when q does not divide T. This calculation does not use a CM hypothesis; it concerns only the fixed involution c and the local group. See AR33 for the finite-field count.

Assume R=b^q for b in L. Since R*c(R)=1, (b*c(b))^q=1, and b*c(b) is positive real in the chosen embedding, hence b*c(b)=1 exactly. Both numerator and denominator of R are units at all primes above 2, since u vanishes in their residue fields and A is odd. Hence b is a local unit there. Reducing R modulo (u) gives R=zeta_p^2. Choose eta in mu_p with eta^q=zeta_p^2 (q != p). Then eta*c(eta)=1 and injectivity forces b=eta modulo (u). Also R != zeta_p^2 because equality would imply u*(1-zeta_p^2)=0. Thus b-eta is nonzero. No inference that |sigma(b)|=1 for all embeddings is made.

## 3. Global norm estimate without CM

Write alpha=u-A*zeta_p, beta=u-A*zeta_p^(-1). Both are integral. Their absolute norms are
 N_L(alpha)=N_L(beta)=(u^p-A^p)^(p-1)=B^(q*(p-1)).
Indeed for each fixed embedding of K the p conjugates of t give all p roots of unity times u (p not dividing r), whose product difference is u^p-A^p; multiply over p-1 embeddings of K.

Let J be the integral denominator ideal of b: its valuation at P is max(0,-v_P(b)). From b^q=alpha/beta we get q*v_P(J)<=v_P(beta), so Norm(J)<=B^(p-1). It is prime to 2. Since b-eta belongs to J^(-1) and satisfies the congruence at 2, (b-eta)*J/(u) is an integral nonzero fractional-ideal product, hence its norm is >=1. Consequently
 u^N <= |Norm(b-eta)|*Norm(J).
For each embedding sigma, use |sigma(b)|=|sigma(alpha)/sigma(beta)|^(1/q), not a norm-one absolute-value assertion. Then
 |sigma(b-eta)| <= 2*max(1,|sigma(alpha)/sigma(beta)|^(1/q)).
Multiplying over all embeddings, and using the sharper bound Norm(J)<=|Norm(beta)|^(1/q), cancels the denominators:
 |Norm(b-eta)|*Norm(J)
 <= 2^N * product_sigma max(|sigma(alpha)|,|sigma(beta)|)^(1/q)
 < 2^N * (2u)^(N/q),
because |sigma(u)|=u and A<u. Thus u^(q-1)<2^(q+1). For q>=5 this forces u<2^(3/2)<3, contradicting A>=3. For q=3 it forces u<4, hence A=3. Then 3^p+B^3=2^r modulo 9 implies 2^r=+/-1 modulo 9, so 3 divides r. Let V=2^(r/3)>B. Factor
 3^p=(V-B)(V^2+VB+B^2).
If V-B>1, both factors are powers of 3; by LTE the second has valuation 1 and must equal 3, impossible for V>B>1. If V-B=1, the second factor is 3B^2+3B+1, coprime to 3, also impossible. This excludes the remaining case. Hence R cannot be a qth power under q not dividing T. The argument does not require class-number assumptions or ideal coprimality at p for this first assertion.

Multiplying R by a pth root of unity cannot evade this obstruction because every pth root of unity is itself a qth power in L. More generally the roots of unity in L are mu_(2p): the maximal abelian subextension of L/Q is K, since G=C_p semidirect F_p^* has commutator C_p, and cyclotomic subextensions are abelian. This observation is not necessary for the norm inequality.

## 4. A dimension-p-1 necessary obstruction, not just one unit

Assume in addition p does not divide B. Set alpha_j=u-A*zeta_p^j for j in F_p. Their product is B^q. They are pairwise coprime as ideals: a common prime would divide A*(zeta_p^i-zeta_p^j), so would divide A or lie above p. In the first case it also divides u, contradicting A odd; in the second case the product B^q would be divisible by that prime, contradicting p not dividing B. Therefore each (alpha_j) is a qth power of an integral ideal and every alpha_j defines a class in S_q(L).

The Galois group acts by affine permutations of these classes: a generator tau fixes zeta and sends t to zeta*t, giving tau(alpha_j)=zeta^r*alpha_(j-r). Automorphisms fixing t send zeta to zeta^a for a in F_p^*, hence alpha_j to alpha_(aj). Factors zeta^r disappear modulo qth powers. These permutations generate the full affine group on F_p.

Let V=F_q^p with its standard basis indexed by F_p and let V0 be the augmentation subspace, where coordinate sum is zero. The map V -> S_q(L), basis vector j -> [alpha_j], is G-equivariant; the all-one vector maps to zero since product alpha_j=B^q. Since q != p, V splits as the constants plus V0. The restriction to V0 is nonzero: the vector e_1-e_(-1) maps to [R], nonzero by section 3.

The augmentation module is irreducible even when q divides p-1. To see this extend scalars to an algebraic closure of F_q. The translation by one has p distinct eigenvalues (q != p), and V0 is the direct sum of the p-1 nontrivial character lines. Every translation-invariant subspace is a sum of some of these lines (use the spectral projectors, since eigenvalues distinct). Multiplication by F_p^* permutes the nontrivial lines transitively. Hence a nonzero G-invariant subspace contains all of them. This proves absolute irreducibility and therefore injectivity of V0 into S_q(L). Its dimension is p-1, as claimed. In particular the p classes have exactly the one linear relation generated by their sum, not merely a single nontrivial ratio.

The standard exact sequence
 0 -> O_L^*/O_L^{*q} -> S_q(L) -> Cl(L)[q] -> 0
follows by mapping x with (x)=I^q to [I]; the kernel is the unit classes because I principal, and each q-torsion class has such a generator. It is G-equivariant. The irreducible submodule either intersects the kernel in zero or is wholly contained in it. Thus either Cl(L)[q] contains an irreducible submodule of dimension p-1 (and q^(p-1) divides h(L)), or the unit quotient contains such a module in the specific classes of the alpha_j. This dichotomy does not assume q is coprime to |G|. If q does not divide h(L), only the second alternative remains. The ordinary Dirichlet unit rank N/2-1 is generally large enough to accommodate this module, so this is not yet a contradiction. When p divides B, the ideal disjointness argument fails at p; the first root obstruction still holds, but the stated ordinary Selmer-module conclusion has not been proved in that case.

## 5. Scope and provenance

This stage replaces the missing CM absolute-value bound by an exact conjugate-ratio norm estimate, conditional only on the proposed qth root. It does NOT prove that the ratio is a qth power, and actually proves the opposite under the stated local condition. The non-CM global unit or class obstruction is now explicit, not eliminated. No unrestricted Beal signature solved, no proof of Beal.

Classical background: cyclotomic splitting and Eisenstein local ramification, https://kokunoyumeto.github.io/open-math-courses-public/courses/NT-LOC/NT-LOC-12.html and https://openmaths.org/courses/NT-ADL/prerequisites/NT-LOC-07.html ; standard ideal/units exact sequence for q-Selmer classes (proved above); related Kummer techniques P. Mihailescu, A Cyclotomic Investigation of the Catalan-Fermat Conjecture, arXiv:math/0702766. Actual preliminary searches 2026-12-09 concerned Kummer local fields and unit obstructions in Fermat-Catalan. The stronger repeated-exponent preprint cited in AR33–34 is not used. No full-literature priority audit or independent review. The combined non-CM norm bound and augmentation-module application are recorded as PRIORITY UNRESOLVED; classical ingredients are not claimed original. Mac BNF untouched.

Reproduce node beal-search/verifyAR35.mjs. Exact BigInt tests check Kummer ring arithmetic, norm identities, exact local congruence numerators, the affine action up to roots of unity, and the augmentation orbit-span criterion on finite synthetic modules. They are tests of the proof ingredients, not proofs of the class group facts or actual Beal counterexamples.


## Candidate AR36 — Relative norm removal of residue torsion; ramified valuation module

**Status:** PRIORITY UNRESOLVED. Candidate is the relative norm improvement and combined Selmer/valuation application. Wieferich, unit representation and other classical inputs not claimed original. Full proof and limitations follow.

# PROOF-AR36 — Removing the residue torsion exception; Wieferich and unit-module analysis

## 1. Setting and unconditional root obstruction within the dyadic branch

Suppose A,B>1 are coprime odd integers, p,q distinct odd primes, r>=3, p does not divide r, and A^p+B^q=2^r. Retain AR35 notation K=Q(zeta_p), L=K(t), t=2^(1/p), u=t^r>A>=3, N=[L:Q]=p(p-1), alpha_j=u-A*zeta_p^j and R=alpha_1/alpha_(-1). We prove R is not a qth power in L, with NO condition on the earlier T_p. The proof does not exclude the original equation.

Assume b^q=R in L. Since the relative norms of numerator and denominator to K both equal B^q, N_(L/K)(b)^q=1. K has roots of unity of order dividing 2p, so N_(L/K)(b)=1. At every prime of K over 2 the extension L/K is totally ramified of degree p by Eisenstein, with unchanged residue field. Both b and R are units at all primes over 2. Reducing the norm identity in the common residue field gives b_res^p=1, because the whole relative Galois group acts trivially there. The residue of R is zeta_p^2. Choose eta in mu_p with eta^q=zeta_p^2. In each residue field b_res/eta_res has both pth and qth powers 1, hence is 1. This bypasses the possible q-torsion in the full residue norm-one group from AR35.

Modulo (u), R=zeta_p^2 exactly, since alpha_1-zeta_p^2*alpha_(-1)=u*(1-zeta_p^2) and the denominator is a unit at 2. The ratio b/eta is therefore in the kernel of reduction modulo the radical of (2) and its qth power equals 1 modulo (u). This kernel in the finite unit group is a 2-group, so b=eta modulo (u). The elements are not equal in L, since R!=zeta_p^2. The denominator ideal J and the embedding estimates of AR35 section 3 apply unchanged:
 u^N <= |N_L(b-eta)| N(J) < 2^N (2u)^(N/q).
Hence u^(q-1)<2^(q+1). For q>=5 this contradicts u>A>=3. For q=3 it gives u<4, hence A=3. Modulo 9, 3^p+B^3=2^r with 3 not dividing B forces 3|r. With V=2^(r/3)>B, 3^p=(V-B)(V^2+VB+B^2). If V-B>1, both factors are powers of 3; LTE gives valuation 1 of the second, forcing it to be 3, impossible. If V-B=1, the second is 3B^2+3B+1, also impossible. This completes the extension.

For every pair of distinct indices i,j, alpha_i/alpha_j is likewise not a qth power: the affine Galois group of AR35 acts transitively on ordered pairs of distinct indices, and its root-of-unity factors cancel in ratios. In particular the augmentation module V0 of AR35 injects into L^*/L^{*q} unconditionally in the stated dyadic branch. The proof uses the relative norm, not the false CM absolute-value claim.

## 2. Ramified case implies a base-two Wieferich prime

If p|B, then 2^r=A^p mod p^2 because q>=3, and p does not divide A. Raising to p-1 and applying Euler's theorem modulo p^2 gives (2^(p-1))^r=1 mod p^2. Write 2^(p-1)=1+pF mod p^2. Binomial expansion yields rF=0 mod p. Since p does not divide r, F=0. Thus
 p|B and p not dividing r imply 2^(p-1)=1 mod p^2.
This is the classical base-two Wieferich congruence, not claimed novel. In particular every non-Wieferich p belongs to the ordinary Selmer branch of section 3.

For a Wieferich prime p, 2 has a pth root t0 in Q_p: the polynomial ((2+p*y)^p-2)/p^2 has integral coefficients (its constant term integral by the congruence), and its reduction modulo p is a linear polynomial with nonzero coefficient 2^(p-1). Hensel supplies a root y in Z_p, giving t0=2+p*y. Thus X^p-2 splits into distinct linear factors over K_lambda=Q_p(zeta_p), where lambda is the unique prime over p in K. The prime lambda splits completely in L/K. At each of the p resulting primes P_i of L, identify t with t0*zeta_p^i. The local ramification index over Q_p is p-1. Set j_i=i*r mod p. Since A^p=2^r mod p, A=t0^r mod p. The special alpha_(j_i)=zeta_p^(i*r)*(t0^r-A) has valuation at least p-1; each other alpha_j has valuation exactly 1 by the nonzero difference of distinct pth roots of unity (valuation 1) and the stronger divisibility of t0^r-A. The sum of the p valuations equals (p-1)*q*v_p(B). Consequently the special valuation is congruent to -(p-1) mod q, and all the other valuations are 1 mod q.

The vector of valuations modulo q of alpha_j at these p primes thus has all entries 1 except one entry 1-p, with the special positions permuted by j_i. In the space of coefficient vectors of sum zero, this valuation map is minus p times a permutation matrix. Because q != p it is injective. This is a separate, exact description of the ramified alternative; these classes belong to an S-Selmer group allowing valuations at primes over p, not the ordinary Selmer group. It does NOT contradict existence of the solution at a Wieferich prime. No assertion that only finitely many Wieferich primes exist.

## 3. Ordinary Selmer branch and a pure-field class restriction

If p does not divide B, the coprime-ideal argument and affine G-action of AR35 section 4 show that V0 (dimension p-1) embeds in the ordinary q-Selmer group without the condition q not dividing T_p. The equivariant sequence of AR35 gives the same dichotomy: this specific irreducible module injects into Cl(L)[q], or is contained in the unit quotient.

Let F=Q(t), a degree-p pure subfield, and alpha_0=u-A in F. Its ideal in F is a qth power of an integral ideal I0. Indeed every prime dividing alpha_0 lies above a prime dividing B (from its rational norm B^q); such primes avoid 2,p. The splitting field L is unramified outside 2,p by the discriminant of X^p-2, so the extension of each such prime from F to L has ramification index 1. Since the valuations of alpha_0 in L are multiples of q, the same is true in F. The ideal root in L is exactly I0 O_L.

If V0 maps injectively to Cl(L)[q], then the class of alpha_0 in the Selmer group has nonzero image: its preimage in V0 is e_0-(1/p)*ones, which is nonzero. Therefore [I0] is nonzero in Cl(F)[q], since a principal I0 would extend to a principal ideal in L. Hence this alternative requires BOTH q|h(F) and q^(p-1)|h(L). This argument does not assume q is coprime to p-1.

In particular q not dividing h(F) forces alpha_0=epsilon*beta^q in F for a unit epsilon and a nonzero integral beta. It does NOT force epsilon to be a qth power. This identifies the unit obstruction in a smaller degree-p field.

## 4. Why representation dimension alone cannot eliminate units

Let E=O_L^*/mu(L), a free abelian group of rank p(p-1)/2-1. Write C_p=Gal(L/K) for the translations. On E tensor R the logarithmic embedding identifies the representation with the sum-zero hyperplane in the permutation representation on all archimedean places of L (Dirichlet's theorem). There are p(p-1)/2 such complex places, and C_p acts freely on them: a place stabilizer in G is conjugate to the order-two group generated by complex conjugation, which meets C_p trivially. There are (p-1)/2 translation orbits. The invariant dimension on the hyperplane is (p-3)/2, and the nontrivial translation part has dimension (p-1)^2/2.

These dimensions persist modulo q because q != p: over the localization Z_(q) the idempotent (1/p)*sum of translations gives a direct summand of the free unit lattice, whose rank remains the same after reduction. The qth-power quotient of roots of unity is zero since mu(L)=mu_(2p) (AR35). When q does not divide p-1, Maschke gives a semisimple F_q[G]-representation. Its nontrivial translation part is a direct sum of copies of V0: over an algebraic closure, translation character spaces are permuted transitively and their stabilizer in the multiplier group is trivial, so any nonzero vector in one such space generates one copy of the augmentation module. The multiplicity is exactly (p-1)/2. The dimension computation itself holds even if q divides p-1; no blanket semisimplicity assumption for the whole G-module in that case is needed. In fact the same explicit translation-eigenspace construction shows that nontrivial translation part over an algebraic closure splits into that many copies also in the modular case; we do not need a descent statement here.

Thus the unit rank and even the augmentation multiplicity do not contradict the Selmer module. The pure field F has signature (1,(p-1)/2) and unit rank (p-1)/2. In particular for p=3 even one such unit direction is available. To eliminate this alternative requires an additional arithmetic restriction on the particular unit classes, not counting their dimension. At primes above 2 the ratios alpha_i/alpha_j are always local qth powers: their residues are pth roots of unity and the principal unit group has bijective odd-power map. So absence of q-torsion at 2 is not a global unit certificate.

## 5. Provenance and limitations

Classical background: Dirichlet logarithmic embedding and equivariant unit representation; Kummer ramification and norms; Hensel; Wieferich congruence. A preliminary web search on 2026-12-09 found the standard definition of Wieferich primes (https://mathworld.wolfram.com/WieferichPrime.html) and related classical Fermat-Wieferich criteria (https://www.researchgate.net/publication/50599764_Analysis_of_the_classical_cyclotomic_approach_to_Fermat%27s_last_Theorem). These sources do not establish priority for the new combined applications. The relative norm improvement and exact split-prime valuation module are recorded as PRIORITY UNRESOLVED; no claim that they are absent from literature. Proof is self-contained modulo classical algebraic number theory and AR35. No unrestricted Beal signature solved, no proof of Beal, and no independent review. This stage does not eliminate the unit alternative, or p not dividing r in general.

The user-supplied PARI/GP transcript Pasted text(5).txt was also checked separately: 23,392 lines; 11,301 matches of Input/output error from tee, beginning at line 879, final lines still request 306 relations (lines 23340–23392). No BNF_DONE, CLASS_NUMBER or bnfcertify marker found. This is not a certified class number, and the current process or disk status cannot be inferred from this pasted snapshot. No changes were made to the user's running BNF or external disk.

Reproduce node beal-search/verifyAR36.mjs. Exact synthetic checks cover the relative residue torsion argument even when q divides T_p, Wieferich congruences, valuation map, and permutation dimensions. They are not actual Beal fixtures or computations of class numbers.


## Candidate AR37 — Nonzero global unit classes and exact local q² certificates

**Status:** PRIORITY UNRESOLVED. Candidate is the combination with AR36 and specific residue exclusions; classical field facts and local arithmetic are not original claims. Full proof and limitations follow.

# PROOF-AR37 — Local unit-class obstruction modulo q² in the pure subfield

## 1. General local criterion

Retain AR36: A^p+B^q=2^r, distinct odd primes p,q, coprime odd A,B>1, p not dividing r, and p not dividing B. Write F=Q(t), t=2^(1/p), alpha=t^r-A. If q does not divide h(F), then (alpha)=I^q in F implies alpha=epsilon*beta^q with integral beta and a unit epsilon. Fix generators epsilon_i of the free unit group. Signs are qth powers, so the possible classes of epsilon are indexed by exponents e_i in {0,...,q-1}. The zero vector is impossible: if alpha were a qth power in F, every conjugate in L would be a qth power, contradicting AR36's ratio obstruction. This is the actual unit obstruction, not just a dimension count.

For any number field F and odd q, work in O_F/q²O_F. A qth power in this ring depends only on the base modulo qO_F, since (x+qy)^q=x^q mod q² by binomial expansion. Hence the necessary congruence alpha=prod epsilon_i^e_i * beta^q mod q² can be tested using only q^[F:Q] bases, including nonunits. If t is a unit modulo q² (as here since t^p=2), its multiplicative order is finite. Thus every residue class of r modulo that order and of A modulo q² can be tested. The order is divisible by p when p=3 in the fixtures below; in general use lcm(order,p) to preserve p not dividing r. The resulting exclusions hold for unbounded A,B,r. They are necessary only, and surviving residues are not actual solutions.

There is an equivalent linear criterion when q is unramified in F and alpha is a local unit at q. Let d be the lcm of residue degrees of primes above q, E=q^d-1, and for a unit x modulo q² define Lambda(x)=(x^E-1)/q mod q. The quotient is well-defined because x^E=1 mod q. It is an additive homomorphism on multiplicative units. The kernel consists exactly of qth powers of units modulo q²: reduction modulo q has group of order prime to q, while the kernel of reduction modulo q is 1+qO, of exponent q; on that kernel the map Lambda is multiplication by E mod q, invertible. More explicitly, lift the unique qth root of the reduced x, divide x by its qth power, and then use the injectivity on 1+qO. Consequently the equality implies Lambda(alpha)=sum e_i Lambda(epsilon_i). This is an exact test of the LOCAL congruence, not a global q-power criterion. For nonunits use the finite-ring power test instead. For q not dividing B the norm of alpha is B^q, so alpha is a unit at q. The discriminant of X^p-2 has support in {2,p}, so distinct odd q is unramified here.

## 2. Concrete cubic field, no class-number assumption

Take p=3, t=2^(1/3), q>=5 prime, 3 not dividing r. AR36's elementary Wieferich criterion excludes 3|B, since 2² is not 1 mod9. The known field facts are O_F=Z[t], h(F)=1, and O_F^*={±(t-1)^j:j in Z}. See LMFDB field 3.1.108.1 and the explicit fundamental-unit proof in OpenMaths Dirichlet unit theorem. Therefore every hypothetical solution has
 t^r-A=(t-1)^e * beta^q, beta in Z[t], 1<=e<=q-1.
The zero exponent is excluded by AR36, not by an assumption that all units are powers. For r divisible by 3 this argument is not used; AR33 covers that branch with p=3.

For q in {5,7,11,13}, put R_q=(Z/q²Z)[T]/(T³-2), epsilon=T-1. Let P_q={b^q:b=c0+c1*T+c2*T², 0<=c_i<q}. By section 1 this is precisely the set of all qth powers modulo q², including nonunits. Form S_q=union_{e=1}^{q-1} epsilon^e P_q. Also form the rational qth-power residue set D_q={b^q mod q²:0<=b<q}. Every actual solution satisfies BOTH
 2^r-A³ in D_q,
 T^r-A in S_q.
We check all residues r=1,...,ord(T) excluding multiples of 3, and A=0,...,q²-1. This is an exact finite proof of the exclusions below. All ring products reduce T³=2 and coefficients modulo q². No search in an unbounded interval of integers A or r. The verified period of T in R_q is respectively 60,63,330,468. The verifier obtains it by sequential multiplication and confirms first return to 1. Since T³=2, the same period works for 2^r. Each period is a multiple of 3.

Results (counts of residue PAIRS (r,A), not of actual integer solutions):
 q=5: scalar admits 200; nonzero unit exponents admit 40; 16 further pairs admit only e=0; 40 scalar-admitted pairs with q|B, none survive; forbidden r mod15 are 2,7,11,14.
 q=7: scalar admits 294; nonzero unit exponents admit 30; 6 further pairs admit only e=0; scalar test already excludes q|B; forbidden r mod21 are 2,8,10,13,16,17.
 q=11: scalar admits 2420; nonzero unit exponents admit 340; 80 further pairs admit only e=0; 220 scalar-admitted pairs with q|B, none survive; forbidden r mod33 is 25.
 q=13: scalar admits 4056; nonzero unit exponents admit 504; 96 further pairs admit only e=0; scalar test already excludes q|B; forbidden r mod39 are 5,10.

In particular for q=5 and q=11, the unit obstruction proves q does not divide B even in the nonunit-at-q subcase not handled by Lambda. The tested forbidden r classes are valid without assuming q not dividing B. For q=7 and q=13 the corresponding B divisibility restriction is already elementary from cubes mod q. No unrestricted signature solved. The scalar counts are before imposing e!=0 and may contain both possible e=0 and nonzero e; zeroOnly counts are exclusive. To check periodic compression, the verifier compares the boolean forbidden predicate for every representative of the full period with its residue modulo the smaller stated period.

For unit pairs an independent implementation of Lambda with E=q^6-1 (all residue degrees divide 6) matches the full residue-ring test, including the precise admissible exponent mask, not just a yes/no count. It also checks the homomorphism property on units. Thus local saturation is explicitly checked; it is not assumed that global units occupy the whole local unit quotient. This provides a concrete arithmetic filter on epsilon in AR36, not a contradiction for every epsilon and every possible r.

## 3. Provenance and limitations

Known field data verified on 2026-12-09: https://www.lmfdb.org/NumberField/3.1.108.1 (degree 3, discriminant -108, integral basis, class number 1, unit t-1); https://openmaths.org/courses/NT-ANT/dirichlets-unit-theorem.html (proof of fundamental unit). Generalized Fermat background: Ratcliffe and Grechuk, Expositiones Mathematicae 43 (2025), 125688, DOI 10.1016/j.exmath.2025.125688 (abstract). Elementary ring reduction and Fermat quotient are classical. The combined application of the nonzero unit-class restriction from AR36 and exhaustive local q² certificate is recorded as PRIORITY UNRESOLVED; preliminary literature searches do not establish that the specific residue exclusions are new. No independent review, no exhaustive prior-art audit, no claim of previously unsolved signatures.

This is a local obstruction enhanced by the global nonpower result of AR36. It does NOT prove that every residue is forbidden or that the remaining global unit equation is impossible. It also does not bound q or r uniformly, nor cover general p without field/unit data. No proof of Beal. No further work on the user's BNF process or disk.

Reproduce node beal-search/verifyAR37.mjs. Exact BigInt enumeration in JS as stored, plus independent Fermat quotient comparison. No separate Node/CAS run. No hypothetical solutions are represented by these synthetic residues.


## Candidate AR38 — Finite fixed-unit local sieve saturation

**Status:** PRIORITY UNRESOLVED. Candidate is the precise relaxed-class saturation construction; known S-integral finiteness, CRT and local group facts are not original claims. Full proof and limitations follow.

# PROOF-AR38 — Finite local unit-sieve saturation and fixed S-integral curves

## 1. Scope and limitation theorem

Fix distinct odd primes p,q and a finite collection of positive integer moduli. Put t=2^(1/p), F=Q(t), epsilon=t-1. The element epsilon is an integral unit, because (t-1)*(1+t+...+t^(p-1))=t^p-1=1. For p=3 it is the fundamental unit, and its class modulo qth powers is nonzero (AR37). No nonzero-class assertion for epsilon for arbitrary p is needed or made.

There exist infinitely many exact positive primitive additive triples
 A^p+Y=2^r, A>1, Y>1, A,Y odd, gcd(A,Y)=1,
 with r=1 mod 2pq, 1/3<A^p/2^r<2/3, and p,q not dividing Y, such that for every chosen modulus m there exist residues b modulo m and beta modulo m*O_F satisfying
 Y=b^q mod m,
 t^r-A=epsilon*beta^q mod m*O_F.
Indeed a single integer b and a single beta in Z[t] can satisfy these congruences simultaneously. Nevertheless Y is not an integer perfect power of any exponent >=2. This theorem concerns a RELAXED class with only one exact powered term; it is not a counterexample to Beal or an obstruction to all possible local-global techniques. The full exact equation B^q=Y and the global unit equation remain unfulfilled. It rules out a finite collection of the particular local unit and scalar power tests as a universal exclusion of this class, even with e=1 nonzero for p=3.

## 2. Constructive proof

Write a common multiple of the requested moduli as 2^s*M, where s>=1, M odd, and enlarge M to be divisible by p*q. Set r=1+2*p*q*phi(M)*k with k a positive integer. Then r is 1 mod 2pq and t^r=t*2^((r-1)/p)=t modulo M*Z[t] by Euler's theorem. Also 2^r=2 mod M. Choose A=1 mod M and A odd. Consequently Y=2^r-A^p=1 mod M, and t^r-A=t-1=epsilon mod M*Z[t]. Thus take b=beta=1 at every prescribed odd modulus, including p and q. In particular p,q do not divide Y. No assertion about a lift of a global solution is used.

At 2^s, Y is odd and has a qth root modulo 2^s because the unit group is a finite 2-group and q is odd. Also Z[t]/(2^s) has residue algebra F_2[T]/(T^p), with unique maximal ideal generated by T and nilpotent kernel of reduction modulo (2,T). Its unit group has order 2^(sp-1) (there are 2^(sp) elements and exactly half have odd constant coefficient). Hence the qth-power map is bijective there. The residue of epsilon^(-1)*(t^r-A) is a unit (mod (2,T) it is 1), and it has a qth root beta modulo 2^s. All these statements are within Z[t], so reduction in O_F is valid even if the order is nonmaximal at an odd prime. CRT in the integer coefficient basis produces common b and beta for all chosen moduli.

Now choose a fresh odd prime d not dividing 2M, with d=2 mod p. Dirichlet's theorem supplies such primes because p is odd and gcd(2,p)=1. Then gcd(p,d-1)=1 and the pth-power map on F_d^* is bijective. For each r there is a nonzero residue a modulo d with a^p=2^r mod d. Choose j modulo d so that
 (2^r-a^p)/d - p*a^(p-1)*j = 1 mod d.
The coefficient of j is invertible since d does not divide p*a. Set A=a+d*j mod d². By the binomial theorem this forces Y=d mod d², so v_d(Y)=1. The residue is compatible by CRT with A=1 mod 2M. The combined modulus N=2*M*d² is fixed as k varies.

Since r=1 mod p, let Z=2^((r-1)/p), so 2^r=2*Z^p. Choose the unique A in [Z,Z+N) satisfying the combined CRT residue. For sufficiently large k the fixed N is negligible compared with Z; consequently A^p/2^r lies strictly between 1/3 and 2/3 (it tends to 1/2). In particular A,Y>1. Their gcd is 1 because A odd and A^p+Y is a power of 2. The defect prime d guarantees Y is not a perfect power, while all original chosen finite congruences remain true. Vary k to obtain infinitely many distinct triples. QED.

The construction uses a fixed unit e=1, not a different exponent at each modulus. It works for arbitrary prescribed finite precision. It does NOT prove that a single nontrivial integer triple passes every prime and every precision simultaneously; the defect prime deliberately lies outside the chosen set. It also does not impose arbitrary extra global conditions on A or Y. It explains the specific obstruction to the AR38 goal of making the finite local sieve empty. The trivial point (A,B,r)=(1,1,1) is the source of the odd-prime residue class.

## 3. Alternative: exact global S-integral curve reduction

For actual primitive dyadic sums A^p+B^q=2^r, write r=p*q*k+s with 0<=s<p*q and k>=0. Set
 x=A/2^(q*k), y=B/2^(p*k).
Then x,y are positive S-integers in Z[1/2], and
 x^p+y^q=2^s,
 v_2(x)=-q*k, v_2(y)=-p*k.
Conversely any positive S-integral point on one of these curves with these exact valuation conditions for the same nonnegative integer k, with r>=3 and reconstructed A,B>1, gives the original equation. The reconstructed A,B are odd positive integers, hence coprime by the equation. For k=0 the conditions mean x,y odd integers; for k>0 both denominators are nontrivial. Positivity, nonunit conditions and valuations must be checked; arbitrary rational points are not automatically Beal counterexamples.

For fixed p,q each smooth projective curve y^q=2^s-x^p has genus (p-1)(q-1)/2. Over C the degree-q cover of the x-line is fully ramified over p distinct finite roots and infinity, because gcd(p,q)=1. Riemann-Hurwitz gives 2g-2=-2q+(p+1)(q-1). The genus is at least 4 for distinct odd primes. Faltings gives finiteness of rational points for each fixed pair and hence finiteness of the original primitive dyadic solutions. In addition the polynomial 2^s-x^p has nonzero discriminant and degree p>=3, so the effective S-integral height theorem of Bérczes, Evertse and Győry (2013, abstract/metadata checked; explicit bound not evaluated) applies directly to the displayed equation. This supplies effective finiteness for fixed p,q, a standard consequence of known superelliptic theory, not a newly proved general theorem. It does not provide a uniform bound when p,q vary or a practical small bound.

For (p,q)=(3,5), AR33 excludes 3|r and 5|r, the latter by swapping A,B and the labels; AR37 excludes r=2,7,11,14 mod15. Therefore only the four twists
 x^3+y^5=2^s, s in {1,4,8,13}
remain. Each has genus 4. They require v2(x)=-5k,v2(y)=-3k. The k=0 cases have no eligible point: s=1 violates r>=3; for s=4,8,13 the finite checks with odd A,B>1 are made in the verifier and use exact integer arithmetic. In particular for s=8 even 3^3+3^5>2^8; s=13 allows only B=3 or 5 and neither gives an exact cube. So the remaining task is to determine the S-integral points with k>=1 on these four specific curves, or to exclude them by a global geometric argument. We have NOT determined those point sets in this stage. The rational point (1,1) on s=1 has k=0 and is inadmissible; its local approximations do not prove existence of a nontrivial point.

## 4. Literature, status, and tests

Actual web searches 2026-12-09 found Darmon and Granville, On the equations z^m=F(x,y) and Ax^p+By^q=Cz^r, Bull. London Math. Soc. 27 (1995), 513–543, DOI 10.1112/blms/27.6.513, abstract; Ratcliffe and Grechuk, Generalized Fermat equation: A survey of solved cases, Expositiones Mathematicae 43 (2025), 125688, DOI 10.1016/j.exmath.2025.125688, abstract; A. Bérczes, J.-H. Evertse and K. Győry, Effective results for hyper- and superelliptic equations over number fields, Publ. Math. Debrecen 82 (2013), 727–756, DOI 10.5486/PMD.2013.5748, arXiv:1301.7168, abstract and repository metadata https://real.mtak.hu/195575/. Also A. Bérczes et al., Explicit bounds for the solutions of superelliptic equations over number fields, arXiv:2310.09704, abstract. No full proof of these external theorems was independently checked here; they are used only for the stated standard finiteness conclusion and prospective strategy. No explicit numerical height bound claimed.

CRT, local unit groups, Dirichlet and S-integral reduction are classical. The combined saturation construction with a fixed global unit class, exact addition, arbitrary finite local precision and a prescribed fresh nonpower defect (sections 1–2) is recorded PRIORITY UNRESOLVED. No exhaustive priority comparison or independent review; this may be a routine consequence already known. The fixed four-curve reduction is a research bookkeeping result based on prior AR33/37 and classical scaling, not claimed novel. This stage does not prove Beal, resolve an unrestricted signature, or exclude the four remaining twists. No further work on the user's BNF process/disk.

Reproduce node beal-search/verifyAR38.mjs. Exact BigInt construction exercises p=3,5,7 with distinct q and multiple finite precisions, verifies every local congruence and the fresh valuation-one defect. Separate checks verify the scaling identities, four twist labels and k=0 exclusions. Tests use synthetic relaxed triples, not actual Beal counterexamples; no external CAS or separate Node run.


## Candidate AR39 — Linked-denominator dyadic logarithmic independence

**Status:** PRIORITY UNRESOLVED. Candidate is the specialized valuation formula and global logarithm-minor/rank obstruction (sections 4–5). CM simplicity, standard finite-field methods, and literature exclusion of 7|r are not claimed original. The proof and explicit torsion certificates follow.

# PROOF-AR39 — Simple CM Jacobians, exact torsion certificates, and dyadic logarithmic independence

## 1. Scope and literature exclusion at exponent 7

Retain AR38: any hypothetical primitive A^3+B^5=2^r, A,B>1 odd, r>=3, lies on C_s: x^3+y^5=2^s for s in {1,4,8,13}, with r=15k+s, k>=1, x=A/2^(5k), y=B/2^(3k). The exact linked denominator conditions are essential.

There is an additional known-result exclusion: 7 does not divide r, by Theorem 1 of Sander R. Dahmen and Samir Siksek, On the generalized Fermat equation x^5+y^3=z^7, working paper dated July 2024, https://few.vu.nl/~sdn249/GFE357.pdf . If 7|r, take (X,Y,Z)=(B,A,2^(r/7)). The theorem's even-Z alternative requires 2*3*5|Z, impossible; its other alternative requires Z odd. Theorem statement verified on the first PDF page. This is a deduction from a working-paper theorem, not an independent proof or a claim that the full (3,5,7) signature has already been peer-reviewed. The stronger 2026 preprints of Peter Chocian (arXiv:2609.26996) and Manvir Jaswal (DOI 10.5281/zenodo.22983849) were located; their complete proofs were not audited and are not needed. Keep this literature-dependent exclusion distinct from the unconditional computations below.

## 2. Canonical projective model and absolute simplicity

Write c=2^s. With homogeneous coordinates [a:b:c2:d] (c2 is a coordinate, not the constant c), the smooth projective curve is the intersection
 a*c2=b^2,
 d^3+b*c2^2=c*a^3.
On a!=0 this is [1:y:y^2:x]. At a=0, b=d=0 and the only point is O=[0:0:1:0]. It is smooth, since the partial derivatives of the first and second equations with respect to a,b respectively are both nonzero there, and independent. The affine equation is smooth in characteristic zero and in characteristics l not dividing 30 (the two partial derivatives vanish simultaneously only at x=y=0, impossible since c is a unit). The complete intersection over such fields has no other components at infinity, and the affine curve is geometrically integral: the degree-five Kummer cover x-line is irreducible since c-x^3 has simple roots. This gives good reduction at all l not dividing 30, and a smooth point at infinity even in the integral model at 2. The projective model is smooth over Z_l at the stated good primes by the relative Jacobian criterion. Near O at 2, the explicit chart in section 4 supplies smoothness over Z_2.

At infinity x,y have poles of orders 5,3. A basis of regular differentials is
 omega=dx/y^4, x*omega, y*omega, y^2*omega.
Indeed the orders at infinity are 6,1,3,0 and the expressions are regular at every finite point (at y=0 use 3*x^2 dx=-5*y^4 dy). There are four independent forms, equal to the genus. The automorphism g:(x,y)->(zeta_3*x,zeta_5*y) acts on these forms through powers of zeta_15 with exponents respectively 8,13,11,14, taking zeta_3=zeta_15^5 and zeta_5=zeta_15^3. These four exponents and their negatives are exactly the eight units modulo 15. The induced endomorphism of the Jacobian has minimal polynomial Phi_15 (the action on the full complex first cohomology has these eight eigenvalues). Hence Q(zeta_15) embeds into End^0(J_C), of degree 8=2*dim(J_C), providing CM.

For this Galois CM field, the CM type is represented (up to complex conjugation convention) by {8,11,13,14}. Its stabilizer in (Z/15Z)^* is trivial, checked exactly by multiplying by the eight units. Therefore the CM type is primitive, so the Jacobian is absolutely simple by the classical CM-type criterion (Bouw et al., Bad reduction of genus three curves with complex multiplication, arXiv:1407.3589v2, Theorem 3.2 and Proposition 3.3; printed page 8 verified). That criterion is general even though the paper studies genus 3. Every nonconstant morphism to a positive-genus curve of smaller genus would induce a nonzero surjective homomorphism of Jacobians, contradicting simplicity. In particular there is no elliptic or genus-two quotient. This does not forbid covers or nonabelian descent, and does not compute the rank. The CM computation is a classical application, not an originality claim.

## 3. Exact rational torsion calculation

At each l in {7,11,13,17,19}, compute #C_s(F_(l^j)) for j=1..4. When at least one of 3,5 is coprime to l^j-1, the corresponding power map permutes the field, so the count is l^j+1 (including O). Otherwise construct a finite field by a monic polynomial of degree j verified to have no monic divisor of degree <=floor(j/2), so irreducible; enumerate histograms H3,H5 of cubes and fifth powers. Then #C_s=1+sum_a H3(a)H5(2^s-a). This is an exact finite computation, not a search for rational points. All small finite field operations are exact integers, with sizes below JavaScript's safe integer limit; all Newton coefficient arithmetic uses BigInt.

Let S_j=l^j+1-#C_s(F_(l^j)). For L(T)=sum_{i=0}^8 c_i T^i, Newton identities give c_0=1 and j*c_j=-sum_{i=1}^j S_i*c_(j-i) for j<=4. The functional equation gives c_(8-i)=l^(4-i)*c_i for i<4. The Weil theorem then gives #J_s(F_l)=L(1). The accompanying verifier also checks Weil bounds on the point counts. Here are the resulting orders (columns l=7,11,13,17,19):
 s=1: 2493,16880,28848,83760,120699
 s=4: 2493,11555,28848,83760,120699
 s=8: 2388,18875,28263,83760,142704
 s=13:2493,18875,28848,83760,120699
 Their gcd for each s is 1.

For complete torsion rigor use the prime-to-l injection of rational torsion into good reduction at l. For a possible torsion prime outside the five test primes, divisibility of all five orders is impossible. For each of the five primes, the verifier checks that at least one of the OTHER four orders is not divisible by it. Thus J_s(Q)_tors=0 for all four s, without assuming that reduction on l-primary torsion is injective. This is an exact unconditional torsion certificate with standard Weil/reduction theorems. In particular, if rank J_s(Q)=0, C_s(Q)={O}: the Abel-Jacobi map P->[P-O] is injective for a smooth positive-genus curve (otherwise a degree-one function would give genus zero). For s=1 the point (1,1) implies rank>=1, since its class is nonzero and torsion is absent. No rank computation has been made for any of the four curves; rank zero must not be inferred from torsion zero.

## 4. Every candidate belongs to one explicit smooth dyadic disk

Use chart c2=1 of the projective model and set t=d=x/y^2, z=b=1/y; then a=z^2 and the equation becomes
 t^3+z=c*z^6.
The infinity section is t=z=0, smooth over Z_2 since derivative with respect to z at O is 1. For a candidate with linked denominators, t=A*2^k/B^2 and z=2^(3k)/B, so v2(t)=k>=1 and v2(z)=3k. In particular every candidate is in the single smooth residue disk at O, even though the whole special fiber at 2 need not be smooth. The equation has a unique analytic solution on this disk, with z=-t^3 h(t), h=1-c*t^15*h^6, h(0)=1. This follows by formal recursion, with integral coefficients, and convergence for t in 2 Z_2; uniqueness in z in 2 Z_2 also follows by the contraction z -> -t^3+c*z^6. In particular h belongs to Z_2[[t^15]]. On the punctured disk,
 x=t^(-5)*h^(-2), y=-t^(-3)*h^(-1).
Let D=t*d/dt. Then the four regular differentials, ordered by leading powers of t, are
 y^2*omega = (-5-2*D(h)/h) dt,
 x*omega = t*(-5-2*D(h)/h) dt,
 y*omega = t^3*(5*h+2*D(h)) dt,
 omega = t^6*(-5*h^2-2*h*D(h)) dt.
The four coefficients in parentheses have integral power series in t^15, with respective constant terms -5,-5,5,-5. The formulas follow by differentiating x and multiplying by z^4 (and then by y^2,x,y).

To identify their local primitives with abelian logarithms, take the Neron model of J_s over Z_2. The Abel-Jacobi map with base O extends from the generic fiber to the smooth chart near O by the Neron mapping property; the section O maps to the identity (separatedness). Therefore its restriction to the formal disk takes values in the formal group of J_s. The formal logarithm paired with an invariant differential pulls back to the unique formal primitive with zero constant term: its differential is the invariant form and the Abel-Jacobi pullback is the corresponding curve differential. These series converge at every point of the open disk in question. For example, after multiplying an invariant differential by a power of 2 to make it integral on the Neron model, the formal logarithm coefficients have at worst the denominators of termwise integration of integral invariant differential series (restrict to homogeneous degrees); convergence on the open formal unit polydisk follows. Its value agrees with the abelian logarithm on the formal group. This argument uses a smooth chart and the Neron mapping property, NOT a good-reduction assumption for J_s at 2. It also avoids comparing integrals along paths through singular residue tubes. All four formal primitives here converge by the explicit coefficient bound below.

Write I_d(t), d in {1,2,4,7}, for these abelian logarithm coordinates integrated from O. Each has a power series of the form
 I_d(t)=a_0*t^d/d + sum_{j>=1} a_j*t^(d+15j)/(d+15j),
 where a_0 is one of +/-5 and a_j are 2-adic integers. For v2(t)=k>=1, the leading term strictly dominates every later term, because 15j*k>v2(d+15j)-v2(d); indeed d+15j<2^(15j) for j>=1 and d<=7. Hence the exact valuations are
 v2(I_1)=k,
 v2(I_2)=2k-1,
 v2(I_4)=4k-2,
 v2(I_7)=7k.
The signs and unit parts of t do not enter these valuations. No numerical approximation to a rank or logarithm of a known generator is needed for this identity.

## 5. Conditional rank obstruction and valuation-independence theorem

Take m<=4 rational points P_1,...,P_m in the dyadic disk, with distinct positive integers k_i=v2(t(P_i)). Reorder so k_1<...<k_m. Choose any m distinct degrees from {1,2,4,7} and order them increasingly as d_1<...<d_m. Form the square minor of the abelian-logarithm matrix with entries I_(d_j)(t(P_i)). Each entry has exact valuation d_j*k_i-v2(d_j). In the determinant expansion, the permutation pairing the largest degree with the smallest k (and so on in reverse order) is the UNIQUE minimum-valuation permutation by the strict rearrangement inequality: any inversion relative to the reverse pairing can be swapped to lower the sum by the positive product of the differences. The row constants -v2(d_j) do not affect the minimum. The sum cannot cancel in a nonarchimedean field when it has a unique smallest valuation. Hence the determinant is nonzero, and the m log vectors are linearly independent over Q_2.

Consequences for the original equation in any one twist:
- If m distinct denominator levels k are realized for m<=4, then rank J_s(Q)>=m, since the abelian logarithm is a group homomorphism and independent log vectors imply independent classes.
- If rank R_s<4, there are at most R_s distinct admissible positive k for that twist. This is an upper bound on the number of denominator levels, not the number of points at a level or a bound on the numerical size of k.
- Given ANY nonzero annihilating differential with known Q_2 coefficients lambda_d, an admissible positive k must give a tie for the minimum of the at most four affine functions v2(lambda_d)+d*k-v2(d) (ignore lambda_d=0). Otherwise its abelian integral is nonzero. The lower envelope of lines of distinct slopes has at most three switch points; a tie at the minimum can occur only at a switch. Thus such an annihilator gives at most three explicit candidate positive integers k, computable from coefficient valuations. For each k a finite exact integer search suffices. If only one term is present, there is no tie and no candidate. This is a proposed effective finishing method IF a certified rank bound <4 and an annihilating differential with certified valuations are obtained. Neither has been obtained in AR39. Do not equate torsion calculations, the existence of a formal primitive, or an analytic L-value with certified Mordell-Weil rank.

The valuation-independence argument is a global consequence for rational points in this disk, using the abelian logarithm; not a local modular sieve. It does not exclude arbitrary rank >=4 or prove there are no rational points. It does not by itself determine any of the four S-integral point sets.

## 6. Prior art, audit, and scope

Actual searches on 2026-12-09 concerned signature (3,5,7), CM simplicity and p-adic integration at bad reduction. Theorem 1 of Dahmen-Siksek and the general CM criterion of Bouw et al. were read as PDF screenshots, not their entire proofs. For background on abelian integration and the distinction from Berkovich-Coleman integration at bad reduction see Katz and Kaya, p-adic Integration on Bad Reduction Hyperelliptic Curves, IMRN 2022(8), 6038–6115, DOI 10.1093/imrn/rnaa272 (HTML abstract checked; their hyperelliptic algorithm is NOT applied here). The Neron mapping property, formal logarithm, zeta-function formula, Newton identities, CM criterion and nonarchimedean determinant argument are standard. The explicit torsion tables and the specialized linked-denominator logarithm valuations and independence certificate are recorded as PRIORITY UNRESOLVED; no exhaustive prior-art audit, no scientific novelty assertion, no peer review.

The main target, full rational/S-integral point determination for the four curves, remains unresolved. No unrestricted Beal signature solved, no proof of Beal. No work on the user's BNF process. Reproduce node beal-search/verifyAR39.mjs. Exact connector JS checks verify finite field counts and irreducibility, Newton identities and torsion prime exclusions, differential CM type, formal power series and synthetic logarithm valuation/minor dominance. They are not actual Beal points or Mordell-Weil computations. No independent Node/CAS run.


## Candidate AR40 — Explicit four-twist rank upper certificates

**Status:** PRIORITY UNRESOLVED. Classical Schaefer descent not claimed original; specific arithmetic certificates and application to the four dyadic genus-4 twists recorded for independent verification.

# PROOF-AR40 — Certified 3-isogeny rank bounds for four genus-4 twists

## Result

For s=1,4,8,13, the Jacobian J_s of C_s: x^3+y^5=2^s has Mordell-Weil rank over Q at most 2. The certificate below is unconditional (not analytic rank, not BSD or GRH). It uses classical Schaefer descent plus explicit exact arithmetic. It is an upper bound, not an exact rank computation. The four S-integral point sets remain undetermined. Combined with AR39, each twist admits at most two distinct positive linked denominator levels k, so across the four twists at most eight possible exponents r; their numerical values remain unknown.

## 1. Descent framework

Use the isomorphic model z^3=y^5-2^s, z=-x, and set K=Q(zeta), zeta^2+zeta+1=0, E=K(t), t^5=2. The polynomials f_s(Y)=Y^5-2^s are irreducible over K: at a prime over 2 the valuation of 2^s is s, coprime to 5; a root has valuation s/5 and extension degree at least 5. All four root fields identify with E via theta_s=t^s (Bezout since gcd(s,5)=1). Let phi=1-zeta act on J_s over K. The curve has one rational infinity O, and deg f_s=5 is prime to 3. Schaefer, Computing a Selmer group of a Jacobian using functions on the curve, Math. Ann. 310 (1998), 447–471, corrected arXiv:1507.08325, Proposition 3.3, Proposition 3.4, Corollaries 3.6–3.7 and Proposition 3.8, gives the following standard facts (PDF pp.13,15,16 visually checked):
- J(K)/phi J(K) injects by descent into the kernel of the norm on E^*/E^{*3}. The class of a degree-d effective divisor minus d*O maps to the product of its y-coordinates minus theta_s, over the d conjugates, when no branch point occurs.
- Its image lies in the group E(S,3) of cube classes whose valuations outside S are multiples of 3, for S the primes above 2,3,5 and archimedean places: the projective model of AR39 gives good reduction outside 2,3,5; 3 is included.
- Over any completion of K the local map is injective, and the local quotient dimension at the prime above 3 is genus + dim J(K_3)[phi]. The geometric phi-torsion is generated by the five branch divisors P_i-O with the sole relation their sum, so its dimension at a field with n irreducible factors of f_s is n-1 (degree 5 invertible modulo 3).
- rank J(K)=2*(dim J(K)/phi J(K)-dim J(K)[phi]), and rank J(Q)=rank J(K)/2. The latter also follows by the semilinear action of conjugation on the K-vector space J(K) tensor Q (Poonen-Schaefer, Explicit descent for Jacobians of cyclic covers of the projective line, J. Reine Angew. Math. 488 (1997), 141–188, Lemma 13.4, PDF p.31 inspected).
In particular no fake-Selmer kernel correction is needed for this degree-5 model. Even if one merely uses the upper bound without subtracting torsion, it is valid. In fact J(K)[phi]=0 by irreducibility. It suffices to compute an upper bound on the intersection of the global norm kernel with the local descent image at 3. No assumption that this intersection equals the complete Selmer group is needed.

## 2. Exact S-class group certificate

F=Q(t) has signature (1,2) and O_F=Z[t]. Indeed disc(T^5-2)=5^5*2^4=50000; at 2 the polynomial is Eisenstein, and at 5 the translated polynomial (T+2)^5-2 is Eisenstein (constant 30 has valuation 1). Locally an Eisenstein generator of a totally ramified extension generates the ring of integers, excluding index factors at 2,5; no others divide the polynomial discriminant. K has discriminant -3, coprime to 50000, so the compositum has integral basis t^i*zeta^j, 0<=i<5, 0<=j<2 (coprime-discriminant integral basis theorem), signature (0,5), absolute discriminant 50000^2*3^5=607500000000. Minkowski's bound is <1000: use pi>157/50 and sqrt(discriminant)<780000, and the exact rational inequality checked by the verifier. All ideal classes are generated by primes with absolute norm <=1000, hence in the S-class group we only need those outside 2,3,5.

The verifier enumerates ALL 165 such primes, without a number-field black-box computation:
- l=1 mod3: the two zeta roots in F_l give two copies of the factorization of T^5-2. For l!=1 mod5 there is one rational root and the other roots are its multiples by nontrivial fifth roots of unity, of degree ord_5(l)=2 or 4. For l=1 mod5 the polynomial either splits or is irreducible, by Kummer over F_l. Enumerate linear roots and, where l^2<=1000 and l=4 mod5, monic irreducible quadratic factors by division. Degree-four/five primes exceed the norm bound.
- l=2 mod3: zeta is irreducible over F_l; residue degrees are multiples of 2, and l^4>1000 for all considered l>=7. For l^2<=1000 enumerate every root of T^5-2 in F_l[zeta]; these describe all norm-l^2 primes. No others can qualify.
The basis elements and residue maps thus determine distinct prime ideals by Dedekind's theorem at these unramified primes.

The stored witnessText in verifyAR40.mjs encodes 165 explicit nonzero integral elements a(t)+b(t)zeta (10 coefficient digits each, coefficient = digit-2). Their absolute norms are computed by determinant of multiplication by a^2-a*b+b^2 in F, using exact Bareiss elimination. Trial division up to 1000 completely factors each norm. Outside S a listed prime divides the element iff its residue vanishes. If the sum of degrees of all vanishing primes equals the rational norm valuation, each has exponent 1 and there are no other factors. If the valuation is larger, the witness is accepted only with one listed vanishing prime of degree d, e divisible by d, and l^(e-d)<=1000. This last guard prevents an omitted larger-norm prime from contributing to the valuation; any omitted prime would require l^f>1000 and thus l^(e-d)>1000. Therefore the unique prime has valuation e/d. All norms are fully accounted for. The resulting 165 principal relation rows span F_3^165, exact rank 165. Thus Cl(O_E[S^-1])/3=0, and, by finiteness, its 3-torsion is zero. This does NOT claim the full class group is trivial.

At 2 and 5 there is one prime of E each: K inert at both, F totally ramified at both, the local degrees are 5 over K. At 3, K is ramified quadratic and T^5-2 has one simple root and one irreducible quartic over F_3, giving two primes of E above 3. Thus there are four finite S-primes. The S-unit rank is 0+5-1+4=8, and roots of unity contribute exactly one dimension modulo cubes (the cyclic finite root group contains mu_3). The standard ideal exact sequence and zero S-class 3-torsion yield dim E(S,3)=9. The analogous K space has dimension 4 (three finite primes, unit rank zero, mu_3).

## 3. Exact cube classes at 3

Write lambda=1-zeta; lambda^2=-3*zeta, so modulus N=3^10 is lambda^20 up to a unit. The 3-adic root a0 of t^5=2 satisfies a0=23 mod 59049, checked by substitution and Hensel. Over K_3 the other four roots lie in the unramified quartic extension, represented modulo N by t^4+a0*t^3+a0^2*t^2+a0^3*t+a0^4. Its reduction is irreducible, checked by all monic factors of degree 1,2. Thus E tensor K_3 is a product of an unramified degree-one and degree-four field over K_3. We also use the unramified quadratic extension given by Z^2+1, irreducible mod 3, for local divisors of degree 2.

For each of these local fields with residue degree f over K_3 and residue field k=F_(3^f), the cube quotient has dimension 2f+2. Here is a complete explicit coordinate proof, used by the verifier. Divide an element by lambda^v to obtain a unit u and record v mod 3. Raise u to E0=3^f-1, which kills its residue and is invertible on a cube quotient. The principal unit quotient U1/U1^3 is determined by the two successive coefficients at lambda and lambda^2, each in k, and the trace to F_3 of the coefficient at lambda^3, after removing the first two layers by fixed generators 1+lambda*T^i, 1+lambda^2*T^i (0<=i<f). Indeed
 (1+lambda*a)^3 = 1+lambda^3*(a^3-a) mod lambda^4
using lambda^2=-3*zeta and zeta=1 mod lambda. The image of a^3-a in k is exactly trace-zero: kernel F_3, and trace vanishes. Cubing maps U2 onto U4 by the convergent local logarithm on U2 (v_lambda>=2, above the threshold 1). Therefore U1^3 is exactly the subgroup of U3 with trace-zero third layer. The listed generators and one element with nonzero trace in U3 form a basis modulo cubes, so the extraction coordinates are additive on products. The verifier checks multiplication and cube classes on explicit fixtures too. For our f=1,2,4, trace of 1 is nonzero. Lambda division is exact on coefficients in the integral basis: (a+b*zeta)/lambda=((2a-b)+(a+b)*zeta)/3, coefficientwise. The precision guard requires at most 14 divisions when stripping valuations, retaining at least 6 lambda-adic digits; subsequent unit extraction requires only 4. All computations modulo N, including inverses of principal units via a finite geometric series and trace evaluation, are exact, and no truncated zero is treated as an actual nonzero element. This produces vectors of dimensions 4 and 10 for the two E components.

## 4. Global basis and norm kernel

The verifier stores nine explicit integral S-units a(t)+b(t)zeta with absolute norms 48,300,81,1,108,2025,243,36,576. The norm calculation certifies their support. A vector consisting of the valuation modulo 3 at the unique primes over 2 and 5, followed by the two local cube vectors at 3, is a homomorphism from E(S,3) to F_3^16. The valuations over 2,5 are half the corresponding rational norm valuations (residue degree 2). The nine vectors have rank 9, so the nine units represent a basis of E(S,3), by the independently proved dimension 9. There is no assumption of saturation of a guessed fundamental-unit system. Compute the relative norm to K by a 5x5 multiplication determinant over Z[zeta], checking its absolute norm against the integer determinant. For each of these norms record the valuations at 2,5 modulo 3 (unchanged because relative residue degree 1), and the K_3 cube-class vector. This six-coordinate map has rank 4 on the nine generators. Its kernel is a necessary norm-trivial space of dimension 5, and is actually the norm kernel since the K space has dimension 4. No need to impose any more local conditions at 2 or 5 to obtain the stated upper bound.

## 5. Full local descent image at 3 and the intersection

The factorization of f_s over K_3 has two irreducible factors (degree 1 and 4). Its phi-torsion dimension is 1, so Schaefer Corollary 3.6 gives local quotient dimension exactly 4+1=5. To generate it, the verifier uses the following points/divisors. A pair (a,b) means y=a+b*zeta in K_3. A quadruple (a,b,d,e) means y=a+b*zeta+(d+e*zeta)*i, i^2=-1, in the unramified quadratic extension. In each case the exact cube-class test proves y^5-2^s is nonzero and a cube in the appropriate field. Hence a point exists in that local field. For a quadruple take the trace of the degree-two divisor minus 2*O; its descent image is (a+b*zeta-theta_s)^2+(d+e*zeta)^2. For pairs it is y-theta_s. These formulas are Schaefer Proposition 3.3, with O contributing the trivial class. The finite arithmetic also verifies that all evaluations are nonzero and within the precision guard.

s=1: (1,0), (8,78), (11,3), (21,15,46,30), (41,48,80,3).
s=4: (1,3), (8,0), (13,0), (53,39,13,54), (58,42,55,24).
s=8: (2,0), (4,75), (7,0), (74,6,5,0), (60,33,61,78).
s=13: (1,0), (2,57), (26,24), (34,9,41,18), (74,51,4,75).

For each s the resulting five vectors in F_3^14 are independent. Since the local image has dimension exactly 5 and all vectors are images of genuine local divisors, their span IS the full local image, not merely a lower approximation to it.

For the intersection, form a block matrix of 9 rows (norm coordinates, local E coordinates) of the global basis, and 5 rows (zero norm coordinates, local image coordinates). The first 9 have rank 9 because they include all global witness coordinates; the latter 5 have rank 5. For each s combined rank is 12, so intersection dimension is 9+5-12=2. Equivalently exactly 9 of the 3^9 global coefficient vectors have zero norm coordinates and local E coordinates in the 5-dimensional local image; the verifier independently enumerates them. This proves dim J_s(K)/phi J_s(K)<=2, hence rank J_s(Q)<=2 by section 1. QED.

## 6. Consequences, reproducibility, and limitations

AR39's dyadic logarithmic independence now implies at most two distinct admissible positive k per twist, not a bound on the numerical size of k or an actual list of k. Since all four Jacobians have rank < genus, they each have a nontrivial annihilating subspace of abelian differentials. We have NOT computed a basis of J_s(Q), exact rank, any annihilator coefficients, nor all S-integral points. Rank zero cannot be inferred. For s=1, (1,1) and the trivial rational torsion from AR39 give 1<=rank<=2. No unrestricted Beal signature solved, no proof of Beal.

Reproduce: node beal-search/verifyAR40.mjs. Exact witness replay only, no random search, no PARI/GP, no CAS or GRH assumption in the stored verifier. The initial certificates were independently constructed with Python exact arithmetic, using SymPy only for discovery of finite-field factors; the stored verifier enumerates the factors directly and uses BigInt for integer and local arithmetic. The principal norm valuation certificate includes the explicit guard against missing a prime of norm >1000. Its arithmetic and the theorem applications still merit independent review. This run does not rely on or modify the user's BNF process.

Prior art: the descent algorithm, the local quotient sizes, and the rank comparison are classical Schaefer/Poonen-Schaefer; also Magma handbook Cyclic Covers of P1 https://docs.magma-maths.org/v2.30-1/ArithmeticGeometry/HyperellipticCurves/cyclic-covers.html describes RankBound via descent. Searches 2026-12-09 did not locate ready-made certified ranks for these exact four twists; this is not an exhaustive priority audit. Record the explicit four rank certificates and small common-field local computation as PRIORITY UNRESOLVED, not a novel general descent theorem. No independent peer review.


## Candidate AR41 — Same-depth dyadic log independence and explicit rational divisor certificates

**Status:** PRIORITY UNRESOLVED. Classical alternants, formal logarithms and Chabauty are not claimed original. The specialized determinant formula and six-point bound, using AR40, are recorded for independent verification.

# PROOF-AR41 — Same-depth logarithmic independence and a quadratic divisor on C_8

## 1. Scope and results

Use the four curves C_s: x^3+y^5=2^s, s=1,4,8,13, remaining in AR38. The linked-denominator candidates have t=x/y^2 with v_2(t)=k>=1 and z=1/y, z+t^3=2^s z^6. We retain the rank upper bound 2 of AR40 (its descent certificate is not independently peer-reviewed here).

We prove that ANY three distinct points in the smooth disk at O with t in 2 Z_2, t!=0, have independent abelian logarithms, even if they have the same depth. Hence each C_s has at most two such rational points, not just two levels. Moreover, C_1 and C_8 each have a specified rational divisor class whose logarithm is independent of the logs of any two distinct nonzero points in the disk. Consequently they have at most one candidate each; C_4 and C_13 at most two each. Thus the original branch has at most SIX primitive positive integer triples, using the prior reductions and rank certificates. This is not a determination of the triples or a proof that any exist. The known classes also prove rank >=1 for C_1 and C_8. For these two curves any candidate would force rank exactly 2. No second independent global class, exact rank, annihilator, or numerical bound on r has been obtained.

## 2. Uniform alternant division for arbitrary distinct parameters

Recall from AR39 the regular differential primitives I_d(t), d in {1,2,4,7}, normalized at O, with
 I_d(t)=a_(d,0)*t^d/d + sum_{j>=1} a_(d,j)*t^(d+15j)/(d+15j),
where leading coefficients for d=1,2,4,7 are -5,-5,5,-5. The coefficients a_(d,j) are integral. For t in 2 Z_2 these primitives are exactly coordinates of the abelian logarithm by AR39. Fix K>=1 and write t=2^K u, u in Z_2. Normalize each primitive by its nonzero leading scale:
 F_d(u)=d*I_d(2^K u)/(a_(d,0)*2^(Kd))
       =u^d+sum_{j>=1} c_(d,j) u^(d+15j).
All correction coefficients are in 2 Z_2 and tend to zero, since
 v_2(c_(d,j))>=15Kj+v_2(d)-v_2(d+15j)>0.
This uses d+15j<2^(15j) for j>=1. Thus F_d(u)/u is a restricted integral power series (also defined at u=0).

For distinct nonzero t_1,t_2,t_3 in 2 Z_2 take K=min_i v_2(t_i), u_i=t_i/2^K. At least one u_i is odd. Consider the 3-by-3 matrix of F_d(u_i)/u_i for d=1,2,7. Its leading rows are powers 0,1,6. The determinant is divisible as an integral restricted series by the Vandermonde V(u)=product_{i<j}(u_j-u_i). To justify division even when the u_i are very close, expand the determinant by multilinearity in its three rows: each monomial alternant is divisible in Z[u_1,u_2,u_3] by V, as a polynomial (alternation, and monic linear factors). The quotient has integral coefficients. The sum of quotients converges on Z_2^3, because correction coefficients tend to zero; only finitely many row-index combinations have coefficients of valuation below any fixed precision. Consequently the quotient modulo 2 is exactly the leading alternant quotient
 det(u_i^0,u_i^1,u_i^6)/V(u)=h_4(u_1,u_2,u_3),
the complete homogeneous polynomial of degree 4, sum of all monomials of total degree 4. For example this identity follows from the second divided difference of X^6, using the generating series product (1-u_i Z)^(-1). At a primitive vector modulo 2 with m odd entries (1<=m<=3), the value of h_4 modulo 2 is binomial(4+m-1,m-1), respectively 1,5,15, all odd. Therefore the quotient is a 2-adic unit. Since V and each u_i are nonzero, the determinant of the actual logarithm coordinates I_1,I_2,I_7 is nonzero. This proves independence regardless of parameter depths. The map t->point is injective on the disk by AR39's contraction for z.

More precisely, if v_i=v_2(t_i), the 3-by-3 determinant has exact valuation
 v_2(det)=sum_i v_i + sum_(i<j) v_2(t_j-t_i)+4K-1.
This follows from the row scale product (valuation 10K-1), the three u factors and the three differences (total subtract 6K), and the unit quotient. This formula includes arbitrary same-depth and arbitrarily close t_i.

Similarly for two distinct nonzero parameters t_1,t_2 put K=min v_i and H=t_1*t_2*(t_2-t_1). The normalized 2-by-2 leading row degrees after factoring u_i are 0,1 for d=1,2. The alternant quotient modulo 2 is 1, proving
 v_2(det_(1,2))=v_2(H)-1.
For the rows (1,7) or (2,7) polynomial divisibility by u_2-u_1 and integrality of the normalized quotient give bounds
 v_2(det_(1,7))>=v_2(H)+5K,
 v_2(det_(2,7))>=v_2(H)+6K-1
(with v_2(0)=infinity). These bounds require no assumption on equality of depths or on the odd parts of t_i. They follow by subtracting 3K from the sum of row exponents, and subtracting v_2(d) for the corresponding denominators.

## 3. Global divisor logs via good reduction after tame scaling

To integrate at the known points outside the original smooth disk, use the isomorphism over a finite extension containing a=2^(1/15):
 X=x/a^(5s), Y=y/a^(3s), X^3+Y^5=1.
This normalized curve has good reduction at 2: the projective complete intersection of AR39 is smooth when the constant is a unit and 3,5 are invertible. This follows on the affine chart by the partial derivatives and at the unique infinity by the two independent projective derivatives. Its infinity parameter T=X/Y^2 is a^s t. If v_2(T)=s/15+v_2(t)>0 and v_2(1/Y)>0, the point is in its smooth infinity disk. The formal primitive there, pulled back by the isomorphism and rescaled for the original differential, is the same displayed series I_d(t). This follows by the chain rule, functoriality of the abelian logarithm, and the unique formal primitive with zero constant. Convergence also follows directly: write h=1-2^s*t^15*h^6, h=sum_{j>=0} b_j*(2^s*t^15)^j with integral b_j, b_0=1. The implicit formal series and all four differential coefficients are integral in 2^s*t^15. Therefore a_(d,j) is divisible by 2^(sj), and the primitive converges whenever s+15*v_2(t)>0. No assertion of good reduction of the original J_s at 2 is used.

For C_1 use the rational point P=(1,1), class P-O. Here t=z=1, v_2(T)=1/15>0 and v_2(1/Y)=1/5>0 after scaling. The actual h=-1 agrees with the unique analytic solution h=1-2*h^6 in the unit ball congruent to 1 modulo its maximal ideal: the right side is a strict contraction there. Evaluate I_d(1). The exact valuations for d=1,2,4,7 are respectively
 (-2,-2,-2,0).
See section 4 and the finite certificate. This proves P-O is nontorsion directly.

For C_8 choose y=-2+2i, x=2y with i^2=-1, and its conjugate. These are points because
 y^5+8*y^3-256=(y^2+4*y+8)*(y^3-4*y^2+16*y-32).
The two points form a degree-2 rational effective divisor D, so D-2O is rational in J_8. At both points v_2(y)=3/2, v_2(x)=5/2, t=2/y=(-1 +/- i)/2, v_2(t)=-1/2. Under normalization v_2(T)=8/15-1/2=1/30>0 and v_2(1/Y)=8/5-3/2=1/10>0. They lie in the good-reduction infinity disk over the finite extension. The formal h solution indeed represents these points: h=-z/t^3 is a unit and the equation forces its residue 1 since v_2(2^s*t^15)>0, and the same contraction gives uniqueness. The log of D-2O is the sum of the two log vectors, i.e. trace of I_d(t) to Q_2 by additivity and Galois compatibility. The exact valuations for d=1,2,4,7 are
 (-2,-3,-4,-3).
This proves D-2O is nontorsion. No assumption that D generates the Mordell-Weil group is made.

## 4. Finite valuation certificates and tails

Write Z for the formal variable 2^s*t^15. The coefficients b_j of h=1-Z h^6 are given by b_0=1, b_j=(-1)^j*binom(6j,j)/(5j+1) by Lagrange inversion, or by coefficient recursion. The verifier checks the formula against the recursion to order 64, and computes the inverse series 1/h and D(h)=15Z dh/dZ. The differential factors are exactly
 -5-2D(h)/h for d=1,2;
 5h+2D(h) for d=4;
 -5h^2-2hD(h) for d=7.
Write their integer coefficients as c_(d,j), so a_(d,j)=2^(sj)c_(d,j). All term valuations in I_d(1) and the quadratic trace are computed with exact integers.

For C_1 the unique minimum term occurs at j=1,2,0,0 for d=1,2,4,7, respectively, and has valuations as in section 3. The tail j>=65 has valuation >=j-v_2(d+15j)>0. For C_8, let n=d+15j. The trace of t^n equals a_n/2^n where a_0=2,a_1=-2,a_n=-2a_(n-1)-2a_(n-2), since -1 +/- i have sum -2 and product 2. The unique minimum term occurs at j=1,2,4,0 respectively and has valuations as in section 3. Each conjugate has valuation -n/2, so the trace has valuation >=ceil(-n/2), and the jth term has valuation at least 8j+ceil(-(d+15j)/2)-v_2(d+15j)=ceil((j-d)/2)-v_2(d+15j). For j>=65, d+15j < 2^floor(j/4) (verify j=65..68, then induct by adding 4), so this bound is strictly positive and tends to infinity. Thus no omitted tail can alter the computed unique minimum. Zero terms are ignored, never assigned a finite valuation. These are certified valuations, not decimal or floating-point approximations of logarithms.

## 5. Improved point bound

Let G denote P-O on C_1 or D-2O on C_8. Consider the three log columns of G and two distinct nonzero disk points. Expand their determinant on rows 1,2,7 by the G column. By section 2 the term using I_7(G) has exact valuation v_2(I_7(G))+v_2(H)-1, whereas the other terms are bounded below by
 v_2(I_2(G))+v_2(H)+5K,
 v_2(I_1(G))+v_2(H)+6K-1.
For both valuation vectors in section 3, K>=1 gives strict dominance of the first term. Thus the three logs are independent, contradicting AR40's rank <=2 if both points are rational. Each C_1,C_8 can have at most one nonzero rational point of the specified disk. For C_4,C_13, section 2 alone proves at most two. A single candidate on C_1 or C_8 is independent of G: use the minor on rows 1,7, since v_2(I_1(G))+7k > v_2(I_7(G))+k for k>=1. Hence rank must be exactly 2 if a candidate exists, and a certified rank <=1 would exclude it entirely.

All positive primitive triples in the target signature correspond injectively to these points with exact linked denominators, by AR38. Thus the bounds add to 1+2+1+2=6 possible triples, not merely six levels. The s=1,8 rank lower bounds follow from the nonzero logs, not from assumptions about generators. No candidate triple was found. This argument assumes the earlier AR38 and AR40 certificates; it does not independently re-establish their rank bounds. No numerical values of r, complete rational point sets, or general Beal proof are claimed.

## 6. Reproduction and prior art

The abelian logarithm, Chabauty rank annihilator and formal integration are classical; see J. Balakrishnan, Chabauty and Beyond: Explicit p-adic Methods for Rational Points, Proceedings ICM 2026, DOI 10.1137/25m1805011 (HTML section 2 inspected); Katz and Kaya, p-adic Integration on Bad Reduction Hyperelliptic Curves, IMRN 2022(8), DOI 10.1093/imrn/rnaa272 (HTML abstract/section inspected). These sources do not prove the specialized alternant calculation here; their algorithms are not claimed to have been executed. Preliminary web searches on 2026-12-09 concerned abelian logs and bad reduction. No comprehensive novelty audit. The specialized equal-depth determinant valuation, exact C_1/C_8 log certificates and resulting six-point bound are recorded PRIORITY UNRESOLVED. Classical ingredients are not claimed original.

A bounded discovery search for quadratic integral points with y^2=a*y+b and x=c+d*y (|a|,|b|<=150, |d|<=50) found the C_8 divisor; a small search of lines x=a+b*y independently found the same factorization. These searches are not exhaustive over all rational divisors and are not used in the point bound. No second global class was found. Reproduce node beal-search/verifyAR41.mjs. Exact BigInt replay checks the algebraic point identity, formal recursion, the unique minimum terms and explicit tails, then determinant valuations on same-depth, mixed-depth and very close synthetic parameters. Synthetic parameters are not asserted to be global rational points. Independent Python arithmetic was used for initial valuation computations; no independent Node/CAS run of the stored verifier. No changes to user's Mac BNF process.


## AR40 independent cross-certificate

**Status: PRIORITY UNRESOLVED.** Alternate full-class and ordinary-unit proof independently reproduces rank<=2; classical Schaefer framework credited. Details in PROOF-AR40-INDEPENDENT.md; not a new general theorem or a new unrestricted signature exclusion.


## Candidate AR42 — Simultaneous pure-field descents and three closed dyadic twists

**Status:** PRIORITY UNRESOLVED. Candidate is the combination of both nonzero global unit quotients with the normalized exact finite certificates; classical number-field inputs are credited. No claim of scientific novelty or unrestricted Beal proof. Full proof and limitations follow.

# PROOF-AR42 — Simultaneous pure-field descent closes three of four dyadic (3,5) twists

## 1. Statement

In the primitive dyadic branch A^3+B^5=2^r, A,B odd integers >1, r>=3, the reductions AR33, AR36, AR37 and AR38 leave four residues s=1,4,8,13 modulo 15. We prove that s=4,8,13 are impossible. Thus every such solution must have r=15k+1 with k>=1. Combined with AR40 and the C_1 argument of AR41, at most ONE primitive positive triple can remain, rather than six. The latter is a consequence of the previous rank and logarithm certificates, not a new independent rank computation. The actual remaining triple is neither known nor excluded.

The key is to use the same global unit classes simultaneously in the pure cubic and pure quintic fields, and to work on normalized curves. Only moduli 9,25,29 are needed. This is a finite necessary-condition certificate built on earlier GLOBAL class-group and nonpower obstructions. It is not a finite residue sieve in A,B,r alone. The result does not determine all rational points on the three excluded curves (e.g. AR41's degree-two divisor is not a positive linked-denominator rational point). No unrestricted Beal signature or Beal conjecture is claimed solved.

## 2. Global simultaneous descent

Write t=2^(1/3), v=2^(1/5), F3=Q(t), F5=Q(v). Both 3 and 5 are non-Wieferich primes to base 2 (2^2=4 not 1 mod9; 2^4=16 not 1 mod25). AR33 for p=3 and p=5 (interchanging the legs) excludes 3|r and 5|r, and AR36's Wieferich criterion now excludes 3|B and 5|A.

AR37 gives O_F3=Z[t], h(F3)=1 and fundamental unit epsilon=t-1; the free unit rank is one. The ideal of t^r-A is a fifth power by the pure-field argument of AR36. Consequently t^r-A=epsilon^e beta^5 with beta in O_F3, e=0,1,2,3,4 (signs are fifth powers). The exponent 0 is impossible: an exact fifth power in F3 would make the conjugate ratios fifth powers in the splitting field, contradicting AR36.

For the other leg, AR40-INDEPENDENT gives Cl(M)[3]=0 for M=F5(zeta_3), with degree 2 over F5 and O_F5=Z[v]. Extension of a 3-torsion ideal class from F5 to M is injective, since norm composed with extension is multiplication by 2. Hence Cl(F5)[3]=0. This uses the exact full class-group mod3 certificate, not an assumed class number one. As 5 does not divide A and 5 does not divide r, AR36 gives (v^r-B)=I^3 in F5 and I principal. Its unit rank is two by signature (1,2). There are no nontrivial cube roots of unity in F5 since its degree is odd. The two explicit units
 U=1+v+v^2+v^3+v^4=(v-1)^(-1),
 V=1+v+v^3
have rational norm 1 (the verifier evaluates the exact multiplication determinants). Their classes are independent modulo cubes: enumerate all 3^5 elements modulo 3O_F5, cube them modulo 9O_F5; none of U^a V^b for 0<=a,b<3 not both zero is in that set, as the verifier checks. This proves independence globally, since a unit which is a cube in F5 is a cube of an integral unit. By Dirichlet they form a full basis of the unit quotient, without a fundamental-unit saturation assumption. Thus
 v^r-B=U^a V^b gamma^3,
 where 0<=a,b<3, (a,b)!=(0,0), gamma in O_F5. The zero class is excluded by AR36 applied with p=5 and q=3. In particular it would make every conjugate ratio a cube in the splitting field. Signs are cubes.

For clarity, the AR36 pure-field ideal assertion can also be seen from splitting-field factors: distinct t^r-A*zeta_p^j are pairwise coprime outside p and 2, and the product is the exact qth power of the opposite base. At p and 2 no factor divides the norm since the corresponding base is coprime to p and odd. The splitting field is unramified outside 2,p, so the normalized valuations of the real factor in the pure field are multiples of q as well. This checks why the ideal root exists in each field.

## 3. Normalize once; no search over r

Write r=15k+s with k>=0 and 0<=s<15, x=A/2^(5k), y=B/2^(3k). Then x^3+y^5=2^s. Since t^(15k)=2^(5k) and v^(15k)=2^(3k), dividing the two equations of section 2 by these exact fifth/cube powers gives
 t^s-x = epsilon^e b^5,
 v^s-y = U^a V^bexp g^3.
Here b=beta/2^k, g=gamma/2^k are S-integers in the respective pure fields with denominators supported only at 2; bexp denotes the integer exponent called b in section 2, to avoid confusing it with the algebraic element b. Below the unit label is always (e,a,bexp). It is one fixed global label, 1<=e<=4 and (a,bexp) in F_3^2 minus zero. There are exactly 32 labels.

Every odd modulus m allows reduction of these S-integers and x,y since 2 is invertible there. Therefore local tests depend only on s and the global label, not on k. They are necessary even if the algebraic fifth/cube roots reduce to nonunits. We do not require x,y to be nonzero residues at any odd prime.

## 4. Exact finite certificates at 9 and 25

At m=9 enforce the scalar equation x^3+y^5=2^s and the quintic field cube condition in (Z/9)[v]/(v^5-2). At m=25 enforce the scalar equation and the cubic field fifth-power condition in (Z/25)[t]/(t^3-2). All power residues are exhaustively enumerated: for q=3 or 5, (w+qz)^q=w^q mod q^2 in a commutative ring, by the binomial theorem. Thus only q^d representatives are needed in degree d, namely 243 and 125; this includes all nonunit cases. Multiply by each allowed unit twist, then enumerate all x,y mod m satisfying the scalar equation. The resulting label sets are:

- s=1: mod9 forces (a,bexp)=(2,0); mod25 forces e=1.
- s=4: mod9 permits no nonzero (a,bexp); impossible.
- s=8: mod9 permits no nonzero (a,bexp); impossible.
- s=13: mod9 forces (a,bexp)=(0,1); mod25 forces e=4.

This is a finite proof of the exclusions for s=4,8. The 25-test also checks all four twists without assuming that 5 does not divide B. The table is generated, not assumed, in the verifier.

## 5. Exact joint test at 29

The following factorizations hold over F_29:
 T^3-2=(T+3)(T^2-3T+9),
 T^5-2=(T+8)(T^2+10T+6)(T^2+11T+6).
The verifier checks both identities, and each quadratic has no root modulo 29, by all 29 possible roots. All factors are distinct. By CRT, to check a power in the full quotient it suffices to check it separately in these fields. In each factor enumerate every element, raise to the required fifth or third power, multiply by the corresponding fixed unit twist, and store the exact set. This includes zero, so it remains necessary at primes dividing A or B. For each of the 29^2 pairs x,y in F_29, enforce the scalar equation and BOTH unit-twist tests, using the same label (e,a,bexp).

For s=13 the forced label (4,0,1) from 9 and 25 is NOT admitted by any pair modulo 29. Therefore s=13 is impossible. For s=1 the label (1,2,0) survives. The verifier computes the full sets (including labels eliminated at prior moduli), and intersects them; the counts of labels after 9,25,29 are respectively:
 s=1: 4,1,1
 s=4: 0,0,0
 s=8: 0,0,0
 s=13: 4,1,0.
No unbounded integer range is scanned to make these deductions.

The one remaining label is consistent with the known trivial rational point (x,y)=(1,1) on C_1: t-1=epsilon, v-1=U^(-1)=U^2*(v-1)^3. It satisfies both global unit equations with (e,a,bexp)=(1,2,0). Thus simply adding more necessary local moduli to this normalized common-label sieve cannot remove that label, although it may restrict other data. The trivial point has k=0 and is inadmissible in the original problem; survival of the label proves no nontrivial point exists or does not exist. See AR38 for the related finite-sieve obstruction. The remaining C_1 positive linked-denominator branch needs a genuinely global separation from (1,1).

## 6. Consequences and limits

The reductions AR33+AR37 leave only four twists, and this certificate removes three. It follows that every primitive odd A^3+B^5=2^r with A,B>1 and r>=3 must have r=1 mod15, r>=16, and the particular common label (1,2,0). If using AR39's external literature exclusion of 7|r, retain it as a separate deduction; this stage does not rely on it. AR41 shows the C_1 log of P=(1,1) is independent of the logs of any two distinct nonzero points in the dyadic infinity disk; AR40's rank<=2 implies at most one such rational point. Therefore at most one primitive positive integer triple remains in the specified dyadic signature. No numerical bound on r has been obtained.

This stage does not compute a 5-isogeny Selmer group of the Jacobian, reduce a Mordell-Weil rank, or determine all rational points. It uses two exact pure-field power ideal descents and nonzero unit classes. The 5-isogeny descent remains an alternative to complete C_1, as does a certified rank-one bound, which with AR41 would exclude its final disk candidate. The relevant Magma intrinsics RankBound/RankBounds for cyclic covers were checked in the current handbook https://docs.magma-maths.org/ArithmeticGeometry/HyperellipticCurves/cyclic-covers.html ; no Magma computation was run. Actual literature searches 2026-12-09 also checked the 2025 GFE survey (DOI 10.1016/j.exmath.2025.125688) and related descent literature; no scientific priority established for this specific simultaneous certificate. Classical unit theory and finite-field arithmetic are not original claims. Record as PRIORITY UNRESOLVED; no peer review.

Initial Python finite-ring/finite-field computation with exponent periods confirmed the exclusions; the independent JS verifier replays the simpler normalized certificate with exhaustive power sets instead of finite-field exponent tests, verifies unit norms and independence, and checks all scalar pairs. Run node beal-search/verifyAR42.mjs. Exact integers (BigInt norm determinants; all modular operands otherwise below the safe integer range). The stored verifier was executed in the connector JS runtime, not in a separate Node process. The earlier AR36/40/41 theoretical results are used, not independently re-proved in this certificate. Mac BNF untouched.


## AR42 supplement — Independent 5-isogeny certificate and ramified local trace witnesses

**Status: PRIORITY UNRESOLVED.** Classical Schaefer descent and local unit theory credited. Specialized certificate in PROOF-AR42-FIVE-DESCENT.md; rank upper bound remains 2, no new unrestricted signature exclusion. No scientific priority claim.


## Candidate AR43 — Exact rank two and uniform dyadic disk exclusion on x^3+y^5=2

**Status: PRIORITY UNRESOLVED / INDEPENDENT REVIEW REQUIRED.** The specialized cubic divisor and determinant argument complete the dyadic (3,5) sum branch using earlier AR33–AR42 certificates, not the general Beal conjecture. Full proof, explicit residues, rigorous tail bounds and dependency scope follow.

# PROOF-AR43 — Cubic divisor, exact rank two, and exclusion of the final dyadic (3,5) branch

## 1. Statement and dependency boundary

Let C: x^3+y^5=2 be the genus-four curve, J its Jacobian, and O its unique point at infinity. We prove that rank J(Q)=2 and that the smooth infinity disk with nonzero rational parameter t=x/y^2 in 2 Z_2 contains no rational points. Here the upper bound rank <=2 is taken from AR40 and its independent certificate, also reproduced via the distinct 5-isogeny certificate AR42-FIVE-DESCENT. The lower bound and disk exclusion are proved below. We do not assume BSD, GRH, a rank conjecture, a known full Mordell-Weil basis, or saturation of the subgroup generated here.

Combined with the global reductions AR33, AR36–38, and the simultaneous pure-field exclusion AR42, this excludes ALL positive coprime integers A,B>1 satisfying A^3+B^5=2^r for any integer r>=3. Indeed only r=15k+1, k>=1, could remain, and the resulting rational point (A/2^(5k), B/2^(3k)) lies in the excluded disk, with parameter valuation k. This theorem concerns the dyadic sum signature (3,5,r) only. It does NOT prove the full generalized Fermat signature (3,5,r) with arbitrary right-hand base, the dyadic difference case, the general Beal conjecture, or the complete set C(Q) outside this disk. All exclusions depend on the earlier certificates, not merely on the finite numerical tests in this stage. No independent human review has yet been obtained.

## 2. A second rational divisor from a cubic field

A bounded discovery search over small quadratic polynomials in y found the exact identity
 y^5+(-y^2+y-1)^3-2
 = -(y^3-y^2-1)(y^3-3y^2+3y-3).
Let f(Y)=Y^3-Y^2-1. It is irreducible modulo 2 (neither element of F_2 is a root), hence over Q and Q_2. Let y_i be its three roots and x_i=-y_i^2+y_i-1. The factorization proves that each Q_i=(x_i,y_i) is on C. The divisor D=Q_1+Q_2+Q_3-3O is rational; let P=[(1,1)-O] in J(Q), and denote the class of D also by D. The two classes need not be a saturated integral basis.

Both x_i and y_i are 2-adic units: f has unit constant and irreducible degree-three residue, and x_i reduces to a nonzero quadratic polynomial at an element of degree three. Therefore the local parameters t_i=x_i/y_i^2 are units. In Q[Y]/f,
 t_i=y_i^2-2y_i,
 t_i^3+t_i^2+4t_i+3=0.
The latter polynomial is also irreducible modulo 2. The trace sequence T_n=sum_i t_i^n is integral and satisfies
 T_0=3, T_1=-1, T_2=-7,
 T_n=-T_(n-1)-4T_(n-2)-3T_(n-3) for n>=3.
The verifier independently computes every trace used by the matrix of multiplication by t^n on Q[Y]/f, as well as checking both polynomial identities. The discovery search is not used as a completeness argument.

## 3. Abelian logarithm coordinates at 2

We use the differential basis and formal primitives from AR39/AR41, re-derive their expressions here. Put t=x/y^2, z=1/y; then z+t^3=2z^6. Write z=-t^3 h, where h=1-2t^15 h^6. For |2t^15|_2<1 the implicit equation has the unique integral solution congruent to 1 modulo the maximal ideal, by contraction (or formal recursion and convergence). Write Z=2t^15 and h=H(Z)=sum b_j Z^j, with b_0=1 and b_j=(-1)^j binom(6j,j)/(5j+1) for j>=1 by Lagrange inversion. The coefficients are integers by the recursion H=1-Z H^6. We have x=t^(-5)h^(-2), y=-t^(-3)h^(-1). At finite points omega=dx/y^4 is regular (at y=0 use the curve equation); at O the four independent forms y^2 omega, x omega, y omega, omega have orders 0,1,3,6. Thus they form a basis, since genus=4.

With D_t=t d/dt=15Z d/dZ, their coefficients relative to dt are respectively
 -5-2D_t(h)/h,
 t*(-5-2D_t(h)/h),
 t^3*(5h+2D_t(h)),
 t^6*(-5h^2-2hD_t(h)).
For d in {1,2,4,7} write c_(d,j) for the coefficient of Z^j in the indicated parenthetical differential factor (the first factor is shared by d=1,2). All are integers and c_(d,0)=-5,-5,5,-5 respectively. Their primitives with constant zero are
 I_d(t)=sum_(j>=0) c_(d,j) 2^j t^(d+15j)/(d+15j).

The primitives compute the abelian logarithm, not a path integral chosen through a singular fiber. As in AR41, pass to a finite local extension containing a=2^(1/15). The scaling X=x/a^5,Y=y/a^3 identifies C with X^3+Y^5=1, a smooth projective curve with good reduction at 2 (the complete-intersection model of AR39, constant a unit; affine and infinity Jacobian criteria). The infinity coordinates become T=a*t and 1/Y=a^3*z. For P, for each Q_i, and for every linked-denominator candidate, both coordinates are in the maximal ideal, so all are in this good-reduction infinity disk. In particular at Q_i, v_2(t_i)=v_2(y_i)=0 and h=-z/t^3 is the integral solution of the displayed implicit equation. The same holds for P with t=1. The Abel-Jacobi map based at O sends this disk into the formal group of the good-reduction Jacobian. The pullbacks of the invariant forms under that map are the given curve differentials, so the unique primitives vanishing at O agree with the corresponding formal abelian logarithm coordinates. Pulling back through the scaling gives the same I_d(t) in the original differential basis. This uses standard formal logarithm functoriality and trace additivity and does not assume good reduction of the original J over Q_2.

Consequently
 L_d(P)=I_d(1),
 L_d(D)=sum_i I_d(t_i)=sum_(j>=0) c_(d,j) 2^j T_(d+15j)/(d+15j).
Both are Q_2-valued by rationality and trace. The logarithm is a group homomorphism, so linear independence over Q_2 of log columns implies independence of the corresponding rational divisor classes. A rank bound on J(Q) gives the same upper bound for the dimension of their Q_2-log span.

## 4. Certified logarithm minors

Compute the logarithms after multiplying by 16, modulo 2^32, using j=0,...,64. Every included scaled term is integral, as checked exactly. For every omitted j>=65 we have d+15j <= 7+15j < 2^floor(j/2) (check j=65,66 and induct with step 2). The trace T_n is integral. Thus the scaled tail term has valuation at least j+4-v_2(d+15j)>32, tending to infinity. The same bound applies at P; no missing term changes the residues. The coefficient recursion, Lagrange inversion, inverse series, odd denominator inversions and traces are checked in the exact verifier. In row order (1,2,4,7), the resulting residues are:
 16 L(P) mod 2^32 = (3458258796,1213994500,3503815292,2951802896)
 16 L(D) mod 2^32 = (2227984764,3367585588,3561350060,689771568).
For both columns the individual coordinate valuations are (-2,-2,-2,0). More importantly, define the 2-by-2 minor M_ab=L_a(P)L_b(D)-L_b(P)L_a(D). For rows 1,4,7:
 (16^2 M_14) mod 2^32 = 1403981952,
 (16^2 M_17) mod 2^32 = 1632566400,
 (16^2 M_47) mod 2^32 = 1963797632.
Each has valuation 7 in the scaled residue, so
 v_2(M_14)=v_2(M_17)=v_2(M_47)=-1.
These are certified finite residues with controlled infinite tails, not floating-point estimates. Any one proves that P,D have independent logarithms. Hence rank J(Q)>=2; AR40 supplies rank<=2, so the exact rank is 2. The classes therefore span J(Q) tensor Q; no integral index or generators are needed for the rank or annihilator conclusions.

## 5. Exclusion of every nonzero point in the dyadic infinity disk

Let Q be a rational point with nonzero parameter t in 2 Z_2 and in the infinity chart with z in 2 Z_2. Write k=v_2(t)>=1. In particular any original linked-denominator candidate has t=A2^k/B^2, z=2^(3k)/B, so belongs to the chart. The contraction z=-t^3+2z^6 on 2 Z_2 gives the above formal branch uniquely. Each primitive I_d(t) has leading valuation d*k-v_2(d); for j>=1, the additional term valuation is at least j+15j*k-v_2(d+15j)+v_2(d)>0 relative to the leading term. For instance d+15j<2^(15j) for all j>=1,d<=7, proving strict dominance. In particular the log Q has valuations k,4k-2,7k in rows 1,4,7.

Use the determinant of the three log columns P,D,Q on rows 1,4,7. Expanding in the Q column gives terms (with signs) of exact valuations
 v_2(M_47 I_1)=k-1,
 v_2(M_17 I_4)=4k-3,
 v_2(M_14 I_7)=7k-1.
The first is strictly smaller than both others for ALL k>=1: the respective gaps are 3k-2>=1 and 6k>=6. Therefore the determinant is nonzero and has valuation k-1. Thus the three rational divisor classes are independent, contradicting rank J(Q)=2. Equivalently the differential M_47*y^2 omega - M_17*y omega + M_14*omega (with coefficients in Q_2) is a certified annihilator of the rational log span, and its integral never vanishes at a nonzero point of this disk. This proves exclusion of the entire disk (apart from O) by one uniform inequality, not a numerical search over k or a finite local sieve.

## 6. Consequence for the original equation

The earlier AR33, AR36–38 and AR42 proofs reduce any coprime positive odd A^3+B^5=2^r with A,B>1,r>=3 to r=15k+1 with k>=1. (If the original right side is even, coprimality forces both A,B odd.) Its rational point on C is x=A/2^(5k), y=B/2^(3k), with t=A2^k/B^2 and z=2^(3k)/B, so v_2(t)=k>=1 and v_2(z)=3k. Section 5 excludes that point. All other residues were excluded by the prior exact simultaneous pure-field descent, not by the new rank proof. Hence there are no solutions of the specified primitive dyadic (3,5) sum branch. This does not exclude arbitrary bases C on the right, or arbitrary exponents outside this branch.

## 7. Reproduction, sources and review status

Run node beal-search/verifyAR43.mjs. The stored exact BigInt verifier rechecks the factorization, cubic irreducibility mod2, parameter identities, 968 traces by multiplication and recurrence, series coefficients through order 64, tail estimates, exact scaled residues and minors, plus 32 synthetic disk parameters to test the uniform determinant formula. The finite examples are not used to extrapolate the universal determinant result: that follows from the strict valuation inequalities in section 5. Initial discovery and logarithm evaluation used independent Python/SymPy/integer arithmetic; the JS verifier executed as stored in the connector runtime. No separate Node, Magma, Sage or PARI run was performed. No changes were made to the user's BNF calculation.

Classical background: Schaefer's explicit cyclic-cover descent (Math. Ann. 310 (1998), 447–471, corrected arXiv:1507.08325), used in the prior rank certificates; formal abelian logarithms and Chabauty theory as in AR39/AR41. Actual searches 2026-12-09 checked related generalized Fermat literature (Ratcliffe–Grechuk survey, Expositiones Mathematicae 43 (2025), 125688, DOI 10.1016/j.exmath.2025.125688), recent parity results (DOI 10.1112/blms.13094 and 10.1112/plms.70083), and targeted searches for the exact curve and cubic factor. The parity theorems are not used. No complete published resolution of this specific dyadic branch was established by the preliminary searches; no exhaustive prior-art audit, no scientific priority claim, no independent human review. Status: PRIORITY UNRESOLVED. Candidate specialized result: rational cubic divisor, certified logarithm minors, exact rank and uniform dyadic disk exclusion, combined with earlier global certificates. The general Beal conjecture remains open.


## Candidate AR44 — Sign-independent dyadic (3,5) exclusion and shortened dependency chain

**Status: PRIORITY UNRESOLVED / INDEPENDENT REVIEW REQUIRED.** All three dyadic orientations follow using known repeated-exponent theorems and sign-independent simultaneous descent on 45 labels with the AR40 rank certificate. Known literature distinguished from our specialized argument. Full proof in PROOF-AR44.md. No claim of general Beal proof.


## Candidate AR45 — Signed simultaneous descent for dyadic (3,7)

**Status: PRIORITY UNRESOLVED.** Specific exact class/unit certificate and joint residue reduction to one genus-six twist in PROOF-AR45.md; classical tools credited. Remaining s=1 unresolved; no claim of general Beal proof.


## Candidate AR46 — Uniform gap-logarithm and linked-depth theorem

**Status: PRIORITY UNRESOLVED.** Specialized generalization of AR39–44 to arbitrary coprime exponents, rational twists and local primes. Classical Neron, logarithm and Strassmann theory credited. See PROOF-AR46.md for full proof and rank-dependent limitations. No general Beal proof or new unrestricted signature exclusion.


## Candidate AR47 — General-base Kummer obstruction and joint split ray-class quotient

**Status: PRIORITY UNRESOLVED.** Generalization of AR35–36 with q-adic loss and joint ramification/splitting conditions in PROOF-AR47.md. Classical Kummer and class-field inputs credited. Necessary arithmetic restriction only, no universal contradiction or Beal proof.


## Candidate AR48 — Smaller-field character multiplicity and unit-generated obstruction to AR47 strategy

**Status: PRIORITY UNRESOLVED.** Exact representation reduction and proof that the q-ramified-allowed ray condition is automatically realizable for fixed A,C,p and all sufficiently large q, independent of the Diophantine equation. Classical theory credited. See PROOF-AR48.md. No general Beal proof or new unrestricted exclusion.


## Candidate AR49 — Mixed rectangle Kummer module and four-field character reduction

**Status: PRIORITY UNRESOLVED.** Exact cross-factor identity, sufficient mixed nonpower criterion, character inclusion-exclusion, and unit-generated barrier in PROOF-AR49.md. No unrestricted signature exclusion or Beal proof. Classical inputs credited.


## Candidate AR50 — Exact mixed wild depth and leading residue rank

**Status: PRIORITY UNRESOLVED.** Application of classical Kummer depth to actual AR49 rectangles: shallow q|AC implies mixed injection without size bound, explicit conductor and one-break degree q^ord_(pr)(q) local subextension. Deep case splits; local equation compatible with shallow case. No general exclusion or Beal proof. See PROOF-AR50.md.


## Candidate AR51 — Complete shallow mixed moment filtration

**Status: PRIORITY UNRESOLVED.** Exact local qth-power criterion via truncated moments, orbit formula for degree and every upper break, conductor-discriminant count, and pairwise Hilbert reciprocity barrier for the actual mixed factors. Classical Kummer and character inputs credited. No general exclusion or Beal proof. See PROOF-AR51.md.


## Candidate AR52 — Finite-logarithm mixed-support theorem in the q-unit branch

**Status: PRIORITY UNRESOLVED.** Exact normalized Frobenius-defect polynomial including the singular q|B case; universal full mixed injection and ramification at every q prime for max(p,r)<q<pr, q not dividing AC; exact local break/rank criterion for all q>max(p,r). Classical finite logarithm and local field inputs credited. No unrestricted signature exclusion or Beal proof. See PROOF-AR52.md.


## Candidate AR53 — Folded finite-log support bound and local-equation barrier

**Status: PRIORITY UNRESOLVED.** CRT and rational numerator root bound extend forced mixed ramification to q<pr*((p-2)*(r-2)+1)/2 for q not dividing AC. Exact constant coefficient equals ordinary local qth-power condition; all residue ratios compatible with a q-adic solution. Classical finite log and elementary root bound credited. No global exclusion or Beal proof. See PROOF-AR53.md.


## Candidate AR54 — Degree-pr mixed virtual-unit regulator certificate

**Status: PRIORITY UNRESOLVED.** Explicit mixed gamma, commuting norm projections, degree-pr simultaneous local defect/unit-image test and specific mixed ideal-class obstruction, with full mixed class representation over L on nonmembership. Classical virtual-unit exact sequence and Dirichlet theorem credited. Conditional candidate test only; no actual class groups computed, no signature excluded, no Beal proof. See PROOF-AR54.md.


## Candidate AR55 — Fixed-core infinite-family congruence certificate

**Status: PRIORITY UNRESOLVED.** Scale-invariant mixed virtual unit depends locally only on a/c mod q², enabling a single certified field computation to test infinite base families. Full virtual-unit image includes q-class lifts; local equation alone allows every eligible ratio after adjusting scale. Classical arithmetic inputs credited. GP implementation unexecuted, no actual family exclusion yet, no Beal proof. See PROOF-AR55.md.


## Candidate AR58 — Two-chart shallow scale certificate

**Status: PRIORITY UNRESOLVED.** First-order mixed virtual-unit expansion reduces each valuation-one scale branch to a single residue vector. Elementary tame-prime Fermat quotient congruence removes 3|B and 5|B for fixed cores (2,3); no originality claim for that congruence. No actual shallow class computation yet; deep branch unresolved; no Beal proof. See PROOF-AR58.md.


## Candidate AR59 — Full-factor global power descent and finite-local barrier

**Status: PRIORITY UNRESOLVED.** Under certified trivial q-class group and injective unit localization, deep scale forces the actual factor cX-aY to be an integral global qth power, not only a mixed class. For p=3 obtains a restricted Fermat-curve locus over degree30 field. Explicit endpoint perturbations show finite ordinary local power checks cannot alone exclude deep branch. Classical virtual-unit sequence, Hensel and Faltings credited; no effective curve analysis, no new exclusion, no Beal proof. See PROOF-AR59.md.


## Candidate AR60 — Sextic norm descent and quantitative q=11 bound

**Status: PRIORITY UNRESOLVED.** Cubic norm twist gives sextic Fermat orbit, invariant injects primitive positive solutions into these orbits, discriminant excludes known trace-zero orbit. Applying Tzermias 2005 gives at most 13 fixed-core q11 solutions under AR55–59 certified arithmetic. No actual list or exclusion for q11. Explicit rational quotient chart and filters. **Prior-art correction:** fixed-core q7 family already excluded by stated Dahmen–Siksek 2024 Theorem 1; not a new family closure by this project. See PROOF-AR60.md. No Beal proof.


## Candidate AR61 — Three-disc Chabauty bound for fixed-core q11

**Status: PRIORITY UNRESOLVED.** Exact mod31 projective filter, nonhyperelliptic trigonal quotient, and common-zero annihilator bound reduce AR60's at-most-13 to at-most-3 possible primitive positive solutions conditional on AR55–59 arithmetic. Tzermias genus/rank and classical Chabauty, Riemann-Roch, Strassmann credited. No actual rational-point determination or complete q11 exclusion. See PROOF-AR61.md. No Beal proof.


## Candidate AR62 — Mod-7 two-occupied-disc bound

**Status: PRIORITY UNRESOLVED.** Exact mod7 projective filter with three quotient disks, two already occupied by known non-solution rational points. AR61 common-zero Chabauty argument gives <=2 primitive positive solutions for fixed-core q11 conditional on AR55–59. Tzermias rank and known orbit credited; no actual annihilator or rational point enumeration, no complete exclusion, no Beal proof. See PROOF-AR62.md.


## Candidate AR63 — Explicit Coleman exclusion of fixed-core q11

**Status: PRIORITY UNRESOLVED; INDEPENDENT REVIEW REQUIRED.** Computed actual mod-7 Coleman logs via exact Frobenius reduction, with explicit precision proof and two truncations, and excluded all three AR62 disks using tangent evaluations and the rank-one logarithm line. Complete exclusion of primitive positive solutions of 8a^15+B^11=243c^15 conditional on the prior AR55–59 certified arithmetic and correctness of this computational certificate. Classical Coleman and Tzermias credited. No full (3,5,11) signature proof or Beal proof. See PROOF-AR63.md.


## Candidate AR64 — Uniform inert-cubic trace obstruction

**Status: PRIORITY UNRESOLVED; depends on AR63 computational proof.** All cubic fields inert at 7 have the same three possible quotient reduction disks for Tr(z^11)=0. AR63 gives two explicit types of global triples; pure cubics exclude the -31 discriminant type and retain only single radical monomials. No new full fixed-core Beal exclusion without separate global descent. Mac replay AR63 archived. See PROOF-AR64.md.


## Candidate AR65 — Direct cubic descent for restricted infinite signatures

**Status: PRIORITY UNRESOLVED; depends on AR63 computational proof.** For C=D*c³, D=2,3,4,5, primes r>=5 distinct from11, exclude primitive positive A³+B^11=C^r under 11|AC. Elementary cubic class-number proof and explicit unit localization replace all AR55–59 degree15 arithmetic for this branch. Arbitrary D criterion given, unit branch open, no full signature or Beal proof. Classical class group and local arithmetic credited. See PROOF-AR65.md.


## Candidate AR66 — Singular quadratic localization and fifteen trace twists

**Status: PRIORITY UNRESOLVED; depends on AR63 computational proof.** In AR65's restricted infinite signatures, exclude 11|B via the quadratic local factor and hence force 11 not dividing ABC. Exact mod121/67 filters reduce remaining nonzero unit classes to ten in the D2/4 field, three for D3, two for D5, hence at most fifteen smooth plane trace twists independent of r. Classical descent and twisting credited. Rational points not determined; no full signature or Beal proof. See PROOF-AR66.md.


## Candidate AR67 — Two-level modular reduction for core 5

**Status: PRIORITY UNRESOLVED; MODULAR SIEVE NOT EXECUTED.** The enlarged coefficient equation A³+B^11=d Z³ for d=5,25 gives an irreducible Frey mod11 representation and exact lowered level 1350 or10800 after a quadratic sign choice. Exact trace sets and newspace dimensions computed; GP common-prime sieve prepared. Classical Frey, Tate, isogeny and level-lowering results credited. No completed family exclusion, no Beal proof. See PROOF-AR67.md.


## Candidate AR68 — CM boundary obstruction and simultaneous Hecke bounds

**Status: PRIORITY UNRESOLVED; NO FULL EXCLUSION.** Corrects AR67 all-form objective: two genuine CM boundary forms at level10800 survive the relaxed trace test. Conditional on residual CM and 11 not dividing B, every prime divisor of B is +/-1 mod33; combining with AR66 excludes unit class j=10 for r=5 in that branch only. Exact projective trace filter and rational Hecke characteristic-polynomial upper-bound method implemented; GP unexecuted. Classical CM and Hecke theory credited. See PROOF-AR68.md.


## Candidate AR69 — Joint cubic-unit and modular trace exclusion of CM candidates

**Status: PRIORITY UNRESOLVED; CONDITIONAL ON AR63/66.** Exact mod67 Frey traces restrict both CM residual candidates to the rational or pure-radical boundary classes, where the global unit character forces j=0. Thus the CM branch is excluded for all r in the D5 scope, not just r5. Joint fixed-j trace filters at67,199,1123 and exact simultaneous Hecke zero-test script prepared; actual newforms not computed. No full family or Beal proof yet. Classical inputs credited. See PROOF-AR69.md.


## Candidate AR70 — Two-sided singular odd-localization obstruction

**Status: PRIORITY UNRESOLVED; NECESSARY CONDITIONS ONLY.** For arbitrary distinct odd p,r,q with q|B and p,r not dividing B, both actual marginal virtual units have even trace-zero q-adic localization. Odd-kernel dimension bounded by h+c-rho; finite logarithm forces nonpower for s>q and all s>=5 distinct11 when q11. With AR64 on inert cubic side this forces two independent defects, not a contradiction. No uniform class/regulator exclusion, no new full family or Beal proof. AR69 certificate remains unverified. See PROOF-AR70.md.


## Candidate AR71 — Coupled singular affine profile and mixed nonpower

**Status: PRIORITY UNRESOLVED; NECESSARY CONDITIONS ONLY.** A single degree-pr root ideal has the two marginal ideals as norms. The entire singular local log, including the exceptional normalized component, is a universal affine profile with one shared scalar. The mixed class is nonzero for q<pr without requiring q>max(p,r); a third independent class/regulator defect follows, together with a common-scalar image test. Refines AR49/52/54/70, no claim of novelty of standard projectors or Selmer sequence. No universal global incompatibility, no new family closure or Beal proof. See PROOF-AR71.md.


## Candidate AR72 — Split-support affine ray obstruction

**Status: PRIORITY UNRESOLVED; NECESSARY CONDITIONS ONLY.** The full common factor splits locally at all primes over AC. Exact ray quotient kernel characterizes simultaneous global virtual-unit compatibility with these splitting conditions, including q-class lifts. Folded harmonic recurrence and explicit two-principal-ideal certificate for fixed cores implemented. Classical ray exact sequence and CRT credited. GP unexecuted, no actual new ray groups, no new full family closure or Beal proof. See PROOF-AR72.md.


## Candidate AR73 — Chebotarev detecting sets and full-support compatibility barrier

**Status: PRIORITY UNRESOLVED; NO FULL EXCLUSION.** For fixed cores with nonempty affine compatible family not containing zero, construct simultaneous detecting primes by Kummer duality and Chebotarev; possible scales have density zero. Cyclotomic scalar-action argument gives split primes in arbitrary unit progressions modulo q^k, permitting infinitely many full-support AR72 test-passing prime-scale pairs if a core profile is compatible. This is a conditional barrier, not actual Beal solutions or a concrete compatible field, and does not disprove a universal core-only separator. Classical Kummer and Chebotarev credited. No actual ray/Chebotarev field computations. See PROOF-AR73.md.


## Candidate AR74 — Signed rectangle hyperelliptic descent and exact recovery

**Status: PRIORITY UNRESOLVED; NO FULL EXCLUSION.** Mixed signed rectangle yields norm-one Cayley model of genus q-1 over degree pr(p-1)(r-1)/4 field. With rational scale recovery and both marginal norm power tests it is equivalent to the actual global q-power condition. Injection into normal closure proved even when q divides its relative degree. Compatible mixed class with q<pr excludes zero-scale boundary points. Classical generalized Fermat and hyperelliptic descent credited; no novelty claimed for fixed-signature finiteness. GP model generator unexecuted, no compatible representative or rational points determined. See PROOF-AR74.md.


## Candidate AR75 — Universal Dickson quotients and mixed reflection obstruction

**Status: PRIORITY UNRESOLVED; NO FULL EXCLUSION.** For q<pr and a compatible AR74 class, h/mu is not a qth power by the translation norm. The natural reflection requires a degree-q extension; two genus-(q-1)/2 universal Dickson quotient equations have coefficients independent of cores and nu, with maps descending to the degree-q field F'. Actual rectangle points give quotient x of exact degree q over F. Classical dihedral quotient and isogeny theory credited. No universal rank estimate, actual compatible class or arithmetic points computed. See PROOF-AR75.md.


## Candidate AR76 — Hypergeometric periods and equivariant mixed-twist detection

**Status: PRIORITY UNRESOLVED; NO FULL EXCLUSION.** Explicit Picard-Fuchs equation for AR75's rank-two sectors; exact character-sector Frobenius trace formula and uniform nonvanishing via reduction modulo (1-xi). Labelled traces distinguish Kummer twists; ordinary traces modulo q do not. For fixed cores Chebotarev and AR74 identify distinct mixed classes via finitely many separating labelled trace tests. Classical hypergeometric and trace theory credited. No actual compatible class, global trace constraint or rational points determined; no Beal proof. See PROOF-AR76.md.


## Candidate AR77 — Exact tame relative discriminant and variable-field barrier

**Status: PRIORITY UNRESOLVED; NO FULL EXCLUSION.** For the universal degree-q point field, outside p,r,q, relative field discriminant norm exponent is exactly zero or (p-1)(r-1)(q-1), according as q divides v_ell(C^r-A^p) or not. This reformulates the required exponent condition, not a new contradiction. Universal joint degree-q points with the required rational scale and local singular equation exist infinitely often in varying, wrongly ramified fields; explicit (10,3),(3,5,11) example verified. Classical Kummer, Dickson and Chebotarev credited. No actual compatible twist or Beal solution. See PROOF-AR77.md.


## Candidate AR78 — Universal wild relative discriminant and Kummer-sector conductors

**Status: PRIORITY UNRESOLVED; NO FULL EXCLUSION.** Exact singular degree-q point-field discriminant at q via universal polynomial gcd weights; (3,5,11) gives exponent330 for all common scalars, independently checked by direct cyclotomic powers. Kummer conductor over cyclotomic local field 2 or0; tame good rank-two sector conductor 2 or0. Classical different, conductor and base-change theory credited. No universal motive inertia computation at q or functional equation obstruction, no Beal proof. See PROOF-AR78.md.


## Candidate AR79 — Two-cluster wild inertia and scalar-sensitive sector conductors

**Status: PRIORITY UNRESOLVED; NO FULL EXCLUSION.** At q two odd clusters give compact-type tails and an explicit labelled inertia decomposition; each sector has conductor 2+m depending on the two branch Kummer classes. Universal gcd weights at (3,5,11) separate lambda=7 from other scalars by q-primary conductor norm. Standard hyperelliptic cluster theory and local conductor theory credited. No global L-function, epsilon factor or contradiction, no Beal proof. See PROOF-AR79.md.


## Candidate AR80 — Dual-sector root-number cancellation and neutral-tensor barrier

**Status: PRIORITY UNRESOLVED; NO FULL EXCLUSION.** Reflection/cup product gives normalized untwisted sector determinant one; order-q Kummer twist yields det ratio chi^(2j). Opposite sectors are dual, so paired local root numbers multiply to one. Full Jacobian root numbers are +1 at every place of E=L(mu_q) and every further extension; odd cyclotomic degree local fields also covered. Projective, adjoint and neutral tensors lose the twist; explicit conductor-one/two local Gauss sums evaluated symbolically. Classical duality and local constants credited. No actual global L-function, new family exclusion or Beal proof. See PROOF-AR80.md.


## Candidate AR81 — Actual rational-form sieve and persistent imprimitive projective class

**Status: PRIORITY UNRESOLVED; CORRECTION TO AR69; NO FULL EXCLUSION.** Actual 122 Cremona rational forms tested: all 22 level1350 and 96/100 level10800 excluded; four j4 survivors. Exact cubic identity (X-2)^3=-3epsilon yields an imprimitive signed rational coefficient solution whose four quadratic-twist forms survive all relaxed signed good-prime trace/unit tests. Hence AR69 four-zero certificate is impossible for that sieve, and nonrational forms remain untested. Direct mod11 sector/Frey identification fails in D5 r5 (trivial residual semisimplification of sector, nontrivial Frey fourth-power trace at67); no necessary identification or new Beal exclusion claimed. Classical modularity, point counts and twist theory credited. See PROOF-AR81.md.


## Candidate AR82 — Local inertia and ordinary reduction restrictions

**Status: PRIORITY UNRESOLVED; NECESSARY CONDITIONS ONLY.** For the four rational AR81 candidates, 5-adic semistability defect splits candidates by r mod3; a 2-adic 3-division Newton polygon forces v2(A)=1 and c odd in this branch. Ordinary reduction at11 eliminates supersingular j4 rows, leaving t=2 or63 mod121; full local scale congruences enumerated. Freitas–Kraus criteria force compatible symplectic type at2,3,5, not a contradiction. No nonrational forms computed or complete exclusion. See PROOF-AR82.md.

## Candidate AR83 — Full residual image and prime-support density bounds

**Status: PRIORITY UNRESOLVED; NECESSARY CONDITIONS ON RATIONAL BRANCH ONLY.** The mod11 image of E*: y²=x³−30x+65 is GL2(F11), using exact projective orders12 and5 at7 and23 and Dickson classification. Its torsion field is disjoint from the S3 splitting field of X³−5. Prime divisors of A,c in the rational residual branch must satisfy trace-zero or nonsplit-Cartan conditions according to l mod3; those of B must fix a cubic root and have residual eigenvalue ±1. Chebotarev gives necessary-set densities 727/2640 and 113/900 respectively; their supported integers have density zero, not emptiness. Exact matrix enumeration PASS. Classical tools credited; application priority not established. No nonrational forms eliminated or complete family closure. See PROOF-AR83.md.

## Candidate AR84 — Independent Kummer and residual prime-support conditions

**Status: PRIORITY UNRESOLVED; NECESSARY CONDITIONS ON RATIONAL BRANCH ONLY.** The three conjugate epsilon units span the irreducible rank-two S3 module modulo eleventh powers. Their Kummer extension of degree 121 is disjoint over K(mu11) from the SL2(F11) residual extension. Conjugate-ratio constraints on prime divisors yield a joint Chebotarev set of density 27699/106480 for A,c and 2351/19800 for B; exact enumeration PASS (joint group size 9,583,200). Every cyclotomic residue still occurs in both sets. Standard Kummer, group and Chebotarev tools credited; application priority not established, no complete family closure. See PROOF-AR84.md.

## Candidate AR85 — Galois quotient obstruction and minimal cubic genus-five descent

**Status: PRIORITY UNRESOLVED; GEOMETRIC REDUCTION, NO COMPLETE EXCLUSION.** Rank-two Kummer conjugation forces every nontrivial Galois-stable geometric subgroup of Aut(T) over Q or a quadratic extension to contain the diagonal group, hence its quotient has genus zero. Over E=Q(cuberoot5) an explicit free order-eleven quotient gives the genus-five curve 1+3Y²=4epsilon^(-1)U^11; rational points of T satisfy N(U)=1 and epsilon U in Q* E*^3. The known imprimitive witness [10:5:4] maps to U=1, Y=−(X+2)/(X−2), proving the target is not empty. Exact Python fixtures PASS. Classical Fermat automorphisms and descent credited; no comprehensive priority audit, no Jacobian rank or rational-point classification, no nonrational form exclusion. See PROOF-AR85.md.

## Candidate AR86 — Torsion-free genus-five Jacobian and exact denominator support

**Status: PRIORITY UNRESOLVED; UNCONDITIONAL TORSION AND LOWER RANK FOR C/E, CONDITIONAL BEAL APPLICATION.** Exact reduction orders 371294 and 1419858 bound torsion by 22; the irreducible degree-11 polynomial excludes 2-torsion and the order-11 action at23 gives #J(F23)=1 mod11. Hence J(E)_tors=0 and the known point gives rank>=1. For a hypothetical primitive solution the negative valuations of U are exactly -2v_l(B) at a unique degree-one prime above each l|B, so integral U forces B=1. Rational U=1 is excluded by the coefficient ratios and primitivity. Exact standalone Python verifier PASS. Magma Selmer driver prepared but NOT RUN; upper rank unknown. Classical torsion method credited, no complete exclusion, no nonrational forms eliminated. See PROOF-AR86.md.

## Candidate AR87 — Uniform cube B exclusion and nonzero degree-eleven descent class

**Status: PRIORITY UNRESOLVED; RESTRICTED RATIONAL BRANCH EXCLUSION AND EXACT NONDIVISIBILITY.** Keeping the actual norm difference in the AR81 signed trace sieve gives B mod13 in {4,6,7,9}, disjoint from all cubes; mod31 distinguishes the two charts. Hence B=1 and every cube B are excluded, so no integral U can arise from a primitive solution in the rational branch. For the genus-five Jacobian the classical cyclotomic descent rank identity and absence of phi-kernel over E(mu11) give rank J(E)=dim J(E(mu11))/phi J(E(mu11). The known P class has local evaluation residue35 at67 with 35^6=25, proving nondivisibility by phi. Python regression executed PASS. Magma driver prepared but NOT RUN; no upper rank bound or complete family closure. Classical descent credited; novelty of specific application not established. See PROOF-AR87.md.

## Candidate AR88 — Sextic class number one and exact rational phi descent image

**Status: PRIORITY UNRESOLVED; EXACT RATIONAL IMAGE, NOT RANK ONE.** Elementary Minkowski certificate proves h(K)=1 for K=Q(cuberoot5,sqrt(-3)); normalized evaluation has all finite valuations divisible by 11, including bad primes and nonintegral points. The norm-unit kernel over K has dimension one, attained by P. Hence J(E)/(J(E) cap phi J(F0)) has dimension one, whereas rank J(E) can be larger (cyclotomic lattice counterexample). Full descent bound is 15+dim Cl(F1)[11]^-; class term unknown. All rational trace-curve points have the same normalized evaluation class as P, so this descent cannot alone distinguish primitive solutions. Python exact fixtures actually executed PASS. Classical ingredients credited; scientific priority not established, no complete exclusion. See PROOF-AR88.md.

## Candidate AR89 — Cyclotomic filtration and nonconstant second-descent certificate

**Status: PRIORITY UNRESOLVED; EXACT FILTRATION AND LOCAL NONCONSTANCY ONLY.** The ten rational layers M_i/M_(i+1) identify with chi^(-i) components of the first evaluation image over E(mu11). Their dimensions sum to rank; the first is 1 and the second <=2+c_1, with unknown 11-class component. At 11551 the Jacobian order has 11-adic valuation 3; explicit trace-curve point Q passes the first descent and relaxed trace test, yet Cantor arithmetic gives phi R=(x²,3166) nonzero and phi² R=0 for the 11-primary projection of [Q-P]. This proves genuine local second-layer information, not a global point or exclusion. Classical methods credited; no global Selmer computation or numerical upper rank bound. See PROOF-AR89.md.

## Candidate AR90 — Degree-30 class-group transfer and normalized second-layer local obstruction

**Status: PRIORITY UNRESOLVED; EXACT TRANSFER AND LOCAL COMPATIBILITY, NO NEW EXCLUSION.** Since Q(mu33) has class number one, the 11-class group of F1 is standard-isotypic for S3; s-s^(-1) identifies the minus components with Cl(F0)[11] of degree 30, character by character. The abelian unit line for chi^(-1) has explicit generator u=product_j ((1-zeta3*zeta11^j)/(1-zeta3^(-1)*zeta11^j))^j. Exact Cantor arithmetic gives normalized second local log 1 at11551, equal to log(u^8). Thus the AR89 witness is compatible with the global virtual-unit space, not necessarily the actual Selmer image. Python verifier executed PASS; degree-30 class group and Selmer not computed, GP driver NOT RUN. Classical ingredients credited; scientific priority not established. See PROOF-AR90.md.

## Candidate AR91 — Exact local phi image and three global exclusions

**Status: PRIORITY UNRESOLVED; PROVED LOCAL IMAGE AND CONDITIONAL-NUMERICAL RANK IMPROVEMENT.** At the degree-one prime over 11, epsilon/4 is an eleventh power and J(Q11(mu11))/phi has dimension 5. Evaluations of five explicit points at depths 6..10 span the entire image, of cyclotomic weights 6,7,8,9,0. Global abelian cyclotomic units of weights 1,3,5 have nonzero leading local coefficients 4,2,3 times (1+2*zeta3) and are excluded by the local condition. Hence rank J(E)<=12+dim Cl(F0)[11], three below AR90; the chi^(-1) weight remains admissible. Exact Python verifier executed PASS. Class group and full Selmer group not computed. No comprehensive novelty audit; classical local index and descent tools credited. See PROOF-AR91.md.

## Candidate AR92 — Complete second local image and unramified Kummer reflection

**Status: PRIORITY UNRESOLVED; EXACT LOCAL IMAGE AND GLOBAL CHARACTER EXCLUSION.** At the degree-two prime above 11, b=epsilon/4 has b^120=(100,44) mod121; the normalized square-root coefficient (8,6) is nonsquare. Passing to an unramified quadratic extension and taking norms of explicit point differences constructs all eleven classes in the depth-6 unit image, equal to J(H2)/phi by the local index. Combined with AR91, weights 1..5 give everywhere-unramified Kummer classes; equivariant Kummer duality yields d_k<=c(1-k), hence d_1=0 unconditionally by class number one of K. Rank<=min(11+r11-c(1),7+2R_high), with R_high=sum of class components 6..9 of F0, still unknown. Exact Python fixtures executed PASS, AR91 replay PASS. No class-group computation, no rank<5, no full family exclusion. Classical index and reflection tools credited; novelty of specific application not established. See PROOF-AR92.md.


## Candidate AR93 — Exact rational-image reconstruction and constrained Chabauty tangent

**Status: PRIORITY UNRESOLVED; EXACT BIJECTION AND LOCAL CRITERION ONLY.** The rationality condition Y=(t-X)/(t+X), t rational, gives U^11=epsilon(t^3+5)/(t+X)^3 and the inverse projective point z=1/(X U^4(t+X)). Thus the trace-curve point problem is equivalent to a one-parameter restricted genus-five image. The explicit simultaneous Abel-Jacobi tangent gives a sufficient local isolation test against the logarithm span; AR92 rank bounds meet standard restriction-of-scalars dimension thresholds under stated class conditions. No computed logarithm span, transversality or global classification. Classical Chabauty credited; novelty not established. See PROOF-AR93.md.


## Candidate AR94 — Full jet determinant and uniform conditional disk bound

**Status: PRIORITY UNRESOLVED; EXACT JET CERTIFICATE AND CONDITIONAL DISK BOUND.** The 15 by 15 Taylor matrix for simultaneous differential pullbacks at t=-2,U=1 has nonzero determinants 46,112,1006,8117 modulo 67,199,1123,11551 respectively. If the logarithm span has dimension <=14, any normalized nonzero annihilator gives a nonzero analytic function, with at least one unit derivative coefficient among degrees 0..14. Strassmann then bounds the known residue branch by 15 rational points per prime; no specific annihilator or rank bound certified, other disks not covered. Classical techniques credited; novelty not established. See PROOF-AR94.md.


## Candidate AR95 — Complete split-prime coverage and conditional global bound

**Status: PRIORITY UNRESOLVED; GLOBAL CONDITIONAL QUANTITATIVE BOUND ONLY.** At 67 every one of 242 projective reduction points lies in one of 121 regular branches over each t=38,65; no exceptional poles or zero coordinates. Two normalized jet determinants 36,46 certify every branch. Saturation of the annihilator lattice modulo 67 and its full dimension imply a Strassmann bound ell+1 per branch when logarithm span dimension ell<=14. Consequently #T(Q)<=242(r+1) for rank r<=14, including <=1936 if AR92 R_high=0. Rank/class conditions not certified, no point classification or Beal exclusion. Classical tools credited; novelty not established. See PROOF-AR95.md.


## Candidate AR96 — Mixed-character rank bound and smaller even-class certificate

**Status: PRIORITY UNRESOLVED; PROVED CONDITIONAL RANK INEQUALITY, NO CLASS CERTIFICATE.** The degree-15 fixed field F+ supplies e=c(2)+c(4)+c(6)+c(8) by norm transfer. Combining AR89 unit bounds for d2,d4 with AR92 reflection for d3,d5 gives r<=9+H+e, hence r<=min(7+2n,11+n,9+n+e). Certified n<=5,e=0 or n<=4,e<=1 suffices for AR95. A new GP driver uses quotient-only bnfcertify(B,1), sufficient for 11-rank upper bounds; NOT RUN. No class numbers or rank certified, no family closure. Classical tools credited; novelty not established. See PROOF-AR96.md.


## Candidate AR97 — Reflection within F0 eliminates the degree-30 certification requirement conditionally

**Status: PRIORITY UNRESOLVED; PROVED CLASS/RANK INEQUALITY, NO CLASS CERTIFICATE.** The archimedean unit multiplicities of F0 and Kummer reflection, together with explicit cyclotomic units in even weights 2,4,6,8 having nonzero degree-one local images, give c(1-j)<=1+c(j). The trivial-weight epsilon local test gives c(1)=0. Hence H<=2+e, n<=4+2e, and rank J(E)<=11+2e. Certified e<=1 in the degree-15 field alone suffices for AR95; e=0 gives <=2904 points and e<=1 gives <=3388. No e computed, no classification or family closure. Classical reflection credited; novelty not established. See PROOF-AR97.md.


## Candidate AR98 — Explicit mixed unit removes reflection defects

**Status: PRIORITY UNRESOLVED; PROVED RANK INEQUALITY, NO CLASS CERTIFICATE.** Two integral elements of norm -89 vanish at the same prime (89,X-21,t-55), so their ratio is a global unit. Its projected local logarithm directions together with AR97 cyclotomic units have determinants 8,4,7,2 in weights 2,4,6,8. Reflection now gives c(1-j)<=c(j), H<=e, n<=2e and rank J(E)<=7+2e. Degree-15 certified e<=3 suffices for AR95; e=0 also forces trivial 11-class group in degree 30. Exact Python verifier run PASS. No class number, actual rank or family closure. Classical reflection credited; novelty not established. See PROOF-AR98.md.


## Candidate AR99 — Degree-one generator reduction for the 11-class quotient

**Status: PRIORITY UNRESOLVED; EXACT GENERATOR REDUCTION, NO CLASS CERTIFICATE YET.** In F+=E Q(zeta11+zeta11^-1), norm transfer to the class-number-one subfields removes primes not split in the quintic field, cubic-inert primes, and replaces degree-two primes by degree-one primes. Minkowski bounds the remaining rational primes by 209554437. This does not certify e<=3. Added a bounded CI certificate path and strict log parser; no class rank asserted from setup alone. Classical tools credited. See PROOF-AR99.md.


### AR99-RUN-01 — certified numerical consequence of AR98/95

GitHub Actions run 48492059520, job 148965089865, completed SUCCESS. Actual GP output PROVISIONAL_CYC [] and CLASS_GROUP_QUOTIENT_CERTIFIED 1, expected discriminant verified. Hence Cl(F+)=0 unconditionally; by AR97/98 Cl(F0)[11]=0, 1<=rank J(E)<=7, and AR95 gives #T(Q)<=1936, subject to correctness of the preceding proofs. No exact rank or rational point classification, and prior conditional Beal reduction/nonrational forms remain open. See AR99-RUN-01.md and ar99-class15-certified.log.


## Candidate AR100 — Shared logarithm-space jet budget across split-prime disks

**Status: PRIORITY UNRESOLVED; CERTIFIED FINITE PREFIX-JET TEST AND GLOBAL UPPER BOUND, NO CLASSIFICATION.** At 67 the 242 disks form 22 rows of 11 branches. For each of two normalized row templates all 43758 prefix-jet collections of length eight have rank eight over F67 (87516 total). If ell<=7 is the common simultaneous logarithm span dimension, the sum of initial derivative jets lying in its reduction is <=ell per row. Strassmann bounds each disk by one plus its initial jet length, giving #T(Q)<=242+22ell<=396 by AR99; at least 88 disks have bound one, identities not determined. No actual annihilator, exact rank or Beal family closure. Classical tools credited; novelty not established. See PROOF-AR100.md.


## Candidate AR101 — Exact nonrational orbit exclusion at 1350 and simultaneous local descent

**Status: PRIORITY UNRESOLVED; CONDITIONAL EVEN-B BRANCH EXCLUDED.** Actual PARI CI run 48493728086/job 148970716001 enumerates all 26 dimensions at level 1350 (22 rational and two quadratic orbits), with no survivor for j=4 or10. Conditional on previous descent/level lowering, the entire even-B branch is excluded. Level10800 was still running when recorded. At 98473 all three Jacobian reductions have cyclic phi-primary length three and first evaluation zero; twelve exact second invariants for four admissible t values give constant triples 10,4,8,7, compatible with the explicit abelian unit. No classification or additional family exclusion from this local test. Classical tools credited; novelty not established. See AR101-RUN-01.md.


## Candidate AR102 — Explicit third-layer line and incompatibility of equal second classes

**Status: PRIORITY UNRESOLVED; EXACT AMBIENT THIRD-LAYER BASIS AND PAIRWISE NECESSARY CONDITION.** The AR98 unit projected to weight eight and transformed by the ratio of cubic conjugates has logs (4,4,3) at 98473; it spans the one-dimensional minus weight-eight virtual-unit space by AR99. Absolute second invariants at five t residues are 9,8,2,6,5 in all three embeddings. Exact 165 Cantor shifts PASS. Each of the five regular 121-branch fibers partitions into eleven cosets; distinct cosets cannot contain rational points of equal global second descent class. At t=-2 mod p, 110 branches require a nonzero global second class in the localization kernel, not yet proved impossible. No unconditional individual disk exclusion or family closure. See PROOF-AR102.md.


## Candidate AR103 — Sufficient odd-weight witness criterion, search inconclusive

**Status: NO NEW UNCONDITIONAL EXCLUSION.** A nonzero sum-zero weight-nine local vector is necessarily independent of the abelian vector (7,7,7); an exact global witness would make localization injective and exclude 110 branches over -2 mod 98473. The 30 split roots of the product primitive-element polynomial and all 120 nonzero sum-zero triples were verified exactly. Two GP runs failed, with inconsistent denominator diagnostics in the second, and incomplete local LLL/HNF searches gave no witness. The sufficient criterion is not a unit-existence proof. No novelty assertion. See AR103-RUN-01.md.


## Candidate AR104 — Injective second-layer localization and explicit residue exclusions

**Status: PRIORITY UNRESOLVED; EXACT UNIT CERTIFICATE AND 110 SPECIFIC DISKS EXCLUDED UNDER THE PRECEDING PROOFS.** Completed CI run 48498842222/job 148987802431: 14 integral units independently certified, five nonzero standard weight-nine witnesses. Witness 10 has exact monic integral characteristic polynomial of degree30 and constant term1, projected logs (2,6,3), conjugate ratio logs (3,1,7), independent of (7,7,7) by determinant8 mod11. Ambient weight-nine dimension2 by AR99 implies injective localization. AR102 then excludes 110 of 121 regular branches over t=-2 mod98473; remaining U triples are (z^a,z^a,z^-2a). For each of four other sample fibers at most eleven branches can contain rational points (unknown labels). Local Python independently rechecked witness, third line, three orders, P second invariant and 33 shifts. No global point count improvement or Beal family closure; scientific novelty not established. See AR104-RUN-01.md and ar104-witness.json.


## Candidate AR105 — Complete regular-fiber census and shared third-invariant labels

**Status: PRIORITY UNRESOLVED; EXACT FINITE SIEVE UNDER PRECEDING DESCENT PROOFS.** At p=98473, 806 regular fibers (including infinity), 3 singular, 97559 projective disks. 806 exact Cantor projections give constant second triples in every regular fiber. Injectivity from AR104 and the third line from AR102 imply one shared quotient label per second class across all t. Exact aggregation of 97526 regular branches gives at most 9592 occupied regular disks, plus all 33 singular, i.e. at most 9625 occupied disks. Known label (2,9) fixes 78 fibers and excludes 8580 individually specified disks (8470 new). Independent common-scalar census and exact Jacobi-sum order checks PASS. Not a rational point count; AR100 bound 396 unchanged. Fourth layer not accessible at this length-three prime; no family closure. See PROOF-AR105.md.


## Candidate AR106 — Length-five prime and fourth-layer quadratic obstruction

**Status: PRIORITY UNRESOLVED; EXACT FINITE SIEVE UNDER PRECEDING PROOFS.** At p=980893 all three local orders equal 11^5*5651176414485110745729439. Explicit certified units give injective localization of weights 9,8,7,6. At t=-2, 33 exact Cantor shifts yield third vector -2(a1,a2,a3), forcing (k,-k,0). Fourth-coordinate pairing modulo its ambient plane gives F(k)=6k²+8k. On M2 this pairing factors linearly through the global third class, so F(k)=d*k for one common unknown slope d, proving at most two occupied branches among 121 (110 individually identified exclusions). Coupling to the old prime forces k=4b and at most two occupied pairs over t=-2 at both primes. No fifth-layer exclusion or full point classification; global 396 bound unchanged. Equivalent exact JS computations executed, standalone combined verifier not run. See PROOF-AR106.md.


## Candidate AR107 — Joint fifth-layer map constraint on the full zero-second locus

**Status: PRIORITY UNRESOLVED; EXACT FINITE SIEVE UNDER PRECEDING PROOFS.** At p=980893 the 8180 regular fibers have constant second vectors, with 696 in the known P class S=2. Of 84216 disks there, 7656 satisfy the third line. The common fourth relation is n=d*k. The fifth quotient y vanishes on M4; the kernel of (k,u1,u2) on M2 lies in M4 by injectivity of third and fourth localizations. Thus y is one common linear map F11^3->F11^2 on this locus. Exact maximization over all 19487171 choices of d and maps yields at most 25 occupied disks. Third line identifies 76560 impossible disks, fourth k=0,n!=0 another 627. Other exclusions collective; no actual maps or point classification. Equivalent exact JS computations and audit executed PASS; standalone Node not run. Global point bound 396 unchanged. Classical tools credited; novelty not established. See PROOF-AR107.md.


## Candidate AR108 — Shared descent maps and a full-census spread bound

**Status: PRIORITY UNRESOLVED; EXACT FINITE UPPER BOUND UNDER PRECEDING PROOFS.** At p=980893 all regular branch differences have second vector (s,s,s) and third sum 2s; the global filtration and injective localizations force common maps v3=beta*s, n=d*k+e*s, y=L(s,k,u1,u2). Exact Node.js census and third/fourth counts give regular caps 90882 and 8454. Partition nonzero-second inputs via lambda=(u1+i*u2)/(s+i*k) in F121, and sum exact per-subspace linear-map maxima as a relaxation. All 1331 triples and 1205305684 counter updates evaluated in C++, adding independently replayed AR107 per-d caps. Regular cap 655, plus all 33 exceptional disks: at most 688 occupied out of 989813. Not an actual list or global point count; 396 point bound unchanged. Standalone arithmetic PASS; no full family closure or scientific priority certification. See PROOF-AR108.md.


## Candidate AR109 — Signed Frey trace filter coupled to higher descent

**Status: PRIORITY UNRESOLVED; CONDITIONAL RATIONAL RESIDUAL BRANCH ONLY.** At 98473 exact signed Frobenius trace tests retain 162/806 regular parameters, with all regular absolute second class 0 excluded. Common third-label fit gives 1782 regular occupied disks plus 33 singular. At 980893, known second class retains 123/696 fibers and 1353 third-compatible rows; exact joint fifth fit gives cap12 (per-slope caps 12,10,10,9,10,10,9,10,10,10,11). Replacing AR108's additive cap uniformly improves its branch-specific bound by at least 11 to 677, without claiming an exact full spread maximum. Cross-prime absolute second classes satisfy S0=9+8(S-2) including singular reductions, so S=5 forces 98473|B. No new unconditional exclusion, no full point classification; unrestricted trace-curve bounds unchanged. Exact equivalent JS checks executed, standalone Node not run. See PROOF-AR109.md.


## Candidate AR110 — Full Frey filtering of the fifth-layer spread certificate

**Status: PRIORITY UNRESOLVED; CONDITIONAL RATIONAL RESIDUAL BRANCH ONLY.** All 8180 regular traces at 980893 computed directly and matched the 1364 orbit-representative replay. Correct signed residues {5,6} exclude all 33 singular disks (signed multiplicative residues {2,9}); AR109 text corrected. 1308 regular fibers pass, giving 158268 disks, then third cap 14707 and fourth cap 1407. Exact known-class replay of 19487171 map pairs agrees with AR109 cap vector. Recomputed all 1331 spread relaxation parameters and 190845435 counter updates give regular/all cap 338. No actual global maps, full classification, completed family exclusion, or unconditional point count improvement. Node and C++ runs actually completed. See PROOF-AR110.md and ar110-result.json.


## Candidate AR111 — Global scalar consistency on the complete spread

**Status: PRIORITY UNRESOLVED; CONDITIONAL RATIONAL RESIDUAL BRANCH ONLY.** Extend the AR110 partition to all 122 planes including the vertical plane and all s=0 rows. For each output direction rho, maximize the sum of local two-output fit tables conditioned on restrictions of one common global scalar form g=rho L. The explicit four-coefficient restriction formula couples all pieces; min over output directions remains a valid bound for every common L. Exact computation over 1331 parameter triples gives two-direction cap152 and 12-direction cap146 (previous338). The two maximizing cases and previous two-direction maximizer independently replayed by direct local tables in Node. C++ and Node actually executed PASS. This is a collective occupied-disk upper bound only, not the exact common-map maximum or point count; no family closure. See PROOF-AR111.md and ar111-result.json.


## Candidate AR112 — Exact common-map threshold bound and completed nonrational sieve

**Status: PRIORITY UNRESOLVED; CONDITIONAL ON PREVIOUS DESCENT AND LEVEL LOWERING.** Actual CI job 148987801759 completed SUCCESS: all 24 nonrational level10800 orbits (dimension52) excluded for j=4,10 via 48 nonzero norm residues. Together with AR101/81 only four rational forms remain, j=4. On AR110/111 data, common two-output map on s=k=0 gives cap67. Exact normalization of the other directions turns full global compatibility into a nonnegative-loss threshold test: enumerate every compatible pair of values on two independent quotient directions, determine A,B uniquely and check all remaining directions. All 1331 triples, threshold47, 9814187538 candidate pairs, zero hits. Thus <=46 occupied disks. Direct unpruned full 11^8 maps at (2,3,9) give exact37 and all beta0 triples exact max39. Overall exact finite max unknown (39..46); no point classification or new full family closure. Classical linear algebra/modular norm tests credited; specific application priority unresolved. See PROOF-AR112.md.


## Candidate AR113 — Distinct seven-jet spaces and a rational-point bound for the surviving branch

**Status: PRIORITY UNRESOLVED; EXACT FINITE JET CERTIFICATE UNDER PREVIOUS PROOFS.** At p=980893 all 1308 AR110 regular parameters are finite; normalized 15-jet matrices have rank15 and all 19620 columns independently satisfy the logarithmic derivative recurrence. Exact canonical scaled RREFs of the first seven jets are distinct for all 158268 disks (2616 direct checks). By AR99 rank<=7 and common saturated log-space reduction S, each disk has <=8 rational points by Strassmann; a disk with eight forces its seven-jet space to equal S, so at most one does. AR112 <=46 occupied disks gives #T_F(Q)<=323 rather than uniform368. Known P at t=-2 cannot lift to a primitive positive tuple, and the negative rational t uniquely selects a chart by sign of t^3+5 and its reduced coefficients; hence <=322 reduced coefficient quadruples, not exponent-labelled solutions. Standalone Node verifier actually executed PASS. No identified new disk, exact rank, point classification or full family closure; unrestricted curve bound396 unchanged. Classical tools credited; novelty not established. See PROOF-AR113.md.


## Candidate AR114 — Actual first-order Mordell-Weil logarithm and augmented jet incidence

**Status: PRIORITY UNRESOLVED; EXACT MOD-p² LOGARITHM AND FINITE JET CERTIFICATE UNDER PREVIOUS PROOFS.** At p=980893, translated Cantor multiplication computes ell=Lambda(N[P-infinity])/p mod p in 15 coordinates, using two distinct auxiliary degree-five divisors per embedding; doubling and local parameter derivative tests agree. Nonzero ell belongs to the saturated log-space reduction. All 158268 actual seven-jet spaces miss ell, and all 158268 spaces E6+F_p ell have dimension seven and are distinct. With rank<=7 at most one occupied disk has seven points and none eight; <=46 occupied disks gives #T_F(Q)<=277, hence <=276 reduced coefficient quadruples after removing P. Python/SymPy and standalone Node executed PASS. Not a complete global log basis, actual classification or family closure. Classical tools credited; novelty not established. See PROOF-AR114.md.


## Candidate AR115 — Logarithmic center offsets and known-disk incidence

**Status: PRIORITY UNRESOLVED; EXACT FINITE CERTIFICATE UNDER PREVIOUS PROOFS.** At p=980893 translated Cantor arithmetic computes 3924 local-center logarithm blocks, with 66 repeated translation checks, 12 direct sigma and 12 parameter-shift checks. A local-center log is not presumed in the global space; an occupied disk requires V_B in S+E1, and >=2 points implies V_B in S. The spaces E5+ell+V_B have rank7 and are distinct for all 158267 non-P disks; E6+ell+V_B has rank8 there, so at most one non-P disk has six points and none seven. For j=2..6 all 791335 ranks of W_j(P)+E_(7-j)(B)+V_B equal8; if P disk has seven points, zero other disks satisfy occupancy incidence. Combining the seven possible P-disk counts with <=46 occupied disks yields <=227 T_F(Q) points and <=226 primitive reduced coefficient quadruples. Actual Python/SymPy and Node PASS; offsets regenerated from saved source. No additional unconditional individual exclusion, classification, or full family closure. Classical tools credited; novelty unresolved. See PROOF-AR115.md.


## Candidate AR116 — Exhaustive non-P pair incidence in the quotient by the known logarithm

**Status: PRIORITY UNRESOLVED; EXACT FINITE CERTIFICATE UNDER PREVIOUS PROOFS.** At p=980893 quotient the common log-space reduction S by the actual nonzero ell (dimension <=6). Each non-P disk with >=4 rational points forces a four-dimensional space pi(E3+V_B) into this quotient. All 158267 such spaces computed. All 12524142511 unordered pairs checked: common-pivot 3x3 difference minor suffices if nonzero, every zero minor and exceptional-pivot pair receives exact elimination (3336041 fallbacks). No pair sum has dimension <=6. Independent Python audit of 6554 pairs all rank8; exhaustive claim is rank>=7, not necessarily8. Thus at most one non-P disk has >=4 points. AR115 seven-case bounds and AR112 <=46 occupied disks give <=139 T_F(Q) points and <=138 primitive reduced coefficient quadruples. Node/C++/Python executed PASS. No individual new empty disk, independent rational divisor, full classification or family closure. Classical tools credited; novelty unresolved. See PROOF-AR116.md.


## Candidate AR117 — Partitioned exact triple incidence and point bound 98

**Status: PRIORITY UNRESOLVED; EXACT FINITE CERTIFICATE UNDER PREVIOUS PROOFS.** In quotient by known ell, each non-P disk with >=3 points forces a dimension-three W=pi(E2+V_B) into pi(S), dim<=6. A common invertible column shear puts all 158267 spaces in graph form. Partition by parity of the canonical absolute second coordinate, 86030 and 72237 disks. For each anchor, compare two normalized maximal minors of the 3x11 difference matrices; every possible matching triple and all relevant zero-minor cases receive exact rank checks. Both C++ runs complete, 6309593401 pairs, 3168860 full stacked triple checks, zero compatible triples within either group. Mixed triples not checked. Python direct sample audit 4048 triples and four synthetic cases PASS. At most four non-P disks >=3; combine AR115/116 and cap46 for <=98 T_F(Q) points and <=97 primitive reduced quadruples. Separate bounded C(E) search 509418 normalized U candidates gives only known U=1 after local and norm-square tests, no new independent direction. Node/C++/Python executed PASS; no actual classification, individual new exclusion or family closure. Classical tools credited; novelty unresolved. See PROOF-AR117.md.


## Candidate AR118 — Bounded higher-degree Mumford-support classification

**Status: EXACT BOUNDED NEGATIVE RESULT; NO NOVELTY CLAIM.** For C/E of AR85, 531441 monic quadratic supports in coefficient box [-4,4] give 21 local/norm survivors, all repeated linear factors; exact E-square-root tests leave only (U-1)^2, yielding +/-2P. 1953125 monic cubic supports in [-2,2] give 175 local and six norm-square survivors, all repeated supports with a root different from 1 that fails the exact E-square test. No degree-three support in this box. A separate 23437 intersection-polynomial test shows irreducibility of all bounded nonzero linear-v intersections and degree-ten residuals of the stated quadratic-v family through P. Python/SymPy actually executed. These are finite boxes, not an upper rank bound or classification. Rank remains 1..7; point cap98, reduced primitive quadruple cap97 unchanged. Classical tools credited; no new family exclusion. See PROOF-AR118.md.


## Candidate AR119 — Explicit absolute 2-descent field and exact odd bad-place images

**Status: EXACT LOCAL THEOREMS; GLOBAL 2-SELMER NOT COMPUTED; PRIORITY UNRESOLVED.** For the AR85 genus-five curve the 2-descent root field is Q(rho), rho=2 alpha^5, alpha^11=epsilon/4, polynomial T^33-420006 T^22+112500900012 T^11-8, signature (1,16), absolute discriminant 2^30*3^33*5^22*11^31. At 3 root factors have residue degrees 1,5,5; 2-torsion images have valuation/bit relation sum(v)=0, u=(v2,v0,v1) and span the full dimension-two image. At 11 degree-one completion image is generated by (11,1-zeta11); degree-two completion has zero norm kernel. At 2 image dimensions 5 and 10; explicit bases still missing. Norm-kernel global source dimension 18+c_2, c_2 the unknown S-class 2-rank, localization target dimension18. Rank-one certificate needs matrix rank17+c_2. Exact finite JS arithmetic executed; independent GP field/class CI drivers prepared, not locally executed. No 2-class certificate or rank improvement; previous caps98/97 unchanged. Classical tools credited. See PROOF-AR119.md.


## Candidate AR120 — Complete explicit dyadic descent images

**Status: EXACT LOCAL THEOREM; GLOBAL SELMER NOT COMPUTED; PRIORITY UNRESOLVED.** For K=E_v unramified degree d=1,2 at 2 and F=K(rho), rho^11=2 epsilon^5, construct local points over odd Eisenstein extensions of degrees1,3,5,7,9 by prescribing y and taking a unique principal-unit eleventh root for x. Norm evaluation determinant, normalized by a square, gives 5d independent unit squareclasses. Exact depth elimination proves their span is precisely the odd depths13,15,17,19,21 with all d residue coordinates. Dimension from AR119 proves full local image. Unit membership low 6d bits and terminal trace zero; on norm-square kernel equivalently square mod rho^12 after removing even valuation. All15 basis reps checked at higher precision, known P and terminal tests PASS; exhaustive parity-check enumeration4096+8388608 vectors. Equivalent JS actually executed, standalone Node not run. AR119 independent GP field job SUCCESS, class job still running at last check. All local images explicit, global S-class/units/localization matrix unknown; rank1..7 and caps98/97 unchanged. Classical tools credited; novelty unresolved. See PROOF-AR120.md.


## Candidate AR121 — Absolute-field global localization and virtual class basis algorithm

**Status: EXACT REDUCTION AND PARTIAL FINITE TEST; FULL MATRIX NOT COMPUTED; PRIORITY UNRESOLVED.** The bad-place local image conditions plus positivity imply global square norm by h_E=1 and the nonsquare positive unit epsilon at linear dyadic completion. Thus a 32-row absolute localization on virtual space dimension23+c2 has exact Selmer kernel; rank-one criterion22+c2. Five explicit embedded base classes and known P give rank-five submatrix with P in kernel, verified by exact JS including dyadic masks and odd residue tests. General full virtual basis algorithm handles arbitrary ordinary class 2-torsion and S-prime parity kernel. Prepared GP idealstar/compact principalization implementation and CI selftest/global certification, not locally executed. AR119 class job still running at last check. No complete matrix, certified class basis, new rank bound or Beal family closure; caps98/97 unchanged. See PROOF-AR121.md.


## Candidate AR122 — Conditional complete point classification at rank one, rank-two cap two

**Status: EXACT CONDITIONAL CERTIFICATE; RANK HYPOTHESIS NOT PROVED; PRIORITY UNRESOLVED.** AR88 first image dim1 implies dim M1/11J(E)=r-1. In 158268 Frey-filtered disks the full relative primary reduction vectors have unique zero (P), 13637 individual necessary-condition failures, and 144630 nonzero rows on 144589 projective lines: 41 doubles, all others singleton. The quotient by known log ell has rank2 tangent/offset planes in every non-P disk, rank1 at P; every tangent nonzero. Thus actual log-span dimension1 forces T_F(Q)={P}, excluding restricted D=5 family if rank1 under previous assumptions. For rank<=2 the 41 mod11 double-line pairs have stacked log-plane rank4, so at most one non-P disk occupied, and no such disk if P disk has two points; hence <=2 points and <=1 primitive reduced quadruple. Actual standalone Node replay PASS. Independent AR121 idealstar selftest CI SUCCESS; class/global CI still running at last observation. No exact rank or completed family exclusion; rank1..7 and previous caps98/97 unchanged. See PROOF-AR122.md.


## AR123 — split Selmer certificate
Standard class quotient and image rank bounds; no novelty claim. Provisional S 2-rank zero not certified. Prepared exact virtual membership verification and independent quotient certification; no rank improvement yet. See PROOF-AR123.md.


## Candidate DP1 (Darmon program thread) — Darmon program audit: uniform-in-q reduction of x^3+y^q=2^n to the conductor-54 curve E0 (Frey–Mazur wall)

**Status: DERIVED (Bennett–Vatsal–Yazdani method applied to their excluded case p=2); PRIORITY UNRESOLVED; no independent review.** Full text and survey: beal-search/darmon/DARMON-PROGRAM.md; replay: beal-search/darmon/dp1_check.py (cypari2).

Statement. Let q>=11 prime, x,y coprime, |y|>1, n>=1, q not dividing n, x^3+y^q=2^n. With the (q,q,3) Frey curve E_{x,n}: Y^2+3xXY+2^nY=X^3 (Delta=-27*2^{3n}*y^q, (0,0) of order 3) and E0=E_{1,1}=[1,-1,1,1,-1] (conductor 54, j=9261/8, non-CM):
1. 3 does not divide y and (x mod 3, n mod 6) lies in {(0,0),(0,2),(0,3),(0,5),(1,1),(1,3),(2,0),(2,4)} (all other classes give Serre level 18, S_2^new(18)=0);
2. rho_{E,q} ~ rho_{E0,q} (the other level-54 newform has a_2=-1, while E_{x,n} is always split multiplicative at 2);
3. every prime l|y satisfies q | (l+1)^2-a_l(E0)^2, hence l>=(sqrt q-1)^2 (q=11: l in {19,79,97,...}; q=13: l>=107);
4. the isomorphism is symplectic iff n is a square mod q (Kraus–Oesterlé at 2).
Case q|n: Darmon–Merel (x^q+y^q=z^3).

Proof. Modularity; irreducibility for q>=11 since a q-isogeny plus rational 3-torsion gives a noncuspidal point of X_0(3q)(Q), none for q>=11 (Kenku list); Ribet removes l|y (q|v_l(Delta)) and keeps 2 (q does not divide 3n); conductor exponent at 3 by class (finite 3-adic classification, sampled exhaustively in dp1_check.py, consistent with BVY epsilon_3 table); a_2 matching at 2||N; trace congruence at multiplicative l; Kraus–Oesterlé criterion.

Corollary (conditional). Frey–Mazur for E0 with constant C implies x^3+y^q=2^n has no solutions with |x|,|y|>1 for all primes q>max(C,7): an isogeny to E0 forces conductor 54, so y=±1, and x^3±1=2^n gives only x=n=1.

Verdict recorded: Darmon's program (Frey hyperelliptic curves / Frey abelian varieties over Q(zeta_r)^+) degenerates to the elliptic Frey curve over Q for our family because the fixed exponent is 3. The trivial solution's Frey curve E0 is non-CM and is congruent to every hypothetical solution symplectically and locally at 2 and 3 (Kodaira II, v3(Delta)=3, e=12 for all admissible classes). No infinite family of q is closed unconditionally; uniformity is equivalent to Frey–Mazur for the single curve E0. Literature screened 2026-12-10: Darmon Duke 2000; Billerey–Chen–Dieulefait–Freitas arXiv 2205.15861 (r=3 blocked by Catalan; r=5 conditional on Darmon's large image conjecture); Chen–Koutsianas arXiv 2210.02316; arXiv 2504.01967 (effective Darmon program); arXiv 2509.23540, 2503.21568, 2605.02632; Bennett–Vatsal–Yazdani Compositio 140 (2004) Thm 1.3 excludes exactly p=2=1^3+3^0. Open refinement R1: Freitas–Kraus symplectic criterion at 3 (e=12) could exclude all n with (n/q)=-1 uniformly; not done.


## AR124 — Verified unramified characters for the S-class correction
Classical class field theory and linear algebra; no novelty claim. If verified unramified real-split quadratic characters have rank t on six S primes, c_S<=c_ord_upper-t, so rank J(E)<=23+c_ord_upper-t-R. No reliance on provisional S-prime coordinates. Prepared GP profile/kernel/replay driver and CI selftest, not locally executed. Exact JS bounded norm search156240 expressions finds only known r-1; explicit six-class unramified profile submatrix rank6, no character on their span. Global jobs incomplete, no numerical rank improvement, caps98/97 unchanged. See PROOF-AR124.md.

## AR125 — Class-independent local image completeness
Classical principal ideal extension and class-field/Kummer theory: ordinary unramified characters split at 2, and their S Frobenius vectors satisfy a0+a1+a2=b0=b2=0 (each expression zero). The full bad-place localization kernel is dual to Cl(O_L[S^-1])/2, so its rank is 23 regardless of c_S; local Selmer quotient dimension 23-R_true. Profile rank 23 certifies completeness without class certification; T rank 22 implies the known P local line. This does not certify global rank one; no numerical improvement or full family closure. Exact JS checks pass; GP driver prepared. Related arXiv:2308.08663, abstract-level audit only; priority unresolved, no novelty claim. See PROOF-AR125.md.

## AR126 — Simultaneous Kummer parameter filter
Conditional on AR125 local P line, every rational trace point has the P profile at 3 and both dyadic primes. Exact exhaustive mod4 tables show t=2 mod4, eliminating chart s=2 via v2(Z)=1 incompatible with Z=5^k c^r; chart s=1 forces v2(A)=1. No global local-line certificate, no unconditional exclusion, rank and caps unchanged. Classical local squareclass arithmetic (Bruin–Stoll); specialization priority unresolved. See PROOF-AR126.md.

## AR127 — Actual local-line certificate and chart exclusion
AR123 matrix job 149161840522 SUCCESS, verified virtual count 23 and rank lower 22, AR125 selftest SUCCESS. AR125 implies exact local Selmer P line without class certification. AR126 excludes chart s=2 in retained D5,j4 branch, subject to prior descent hypotheses. New 11-adic test removes t=91 mod121 via cyclotomic odd valuation; only t=-2 mod484 remains in chart 1. Logged matrix rank independently replayed. Global rank and caps unchanged; class certificate pending. Classical methods, no novelty claim. See PROOF-AR127.md.

## AR128 — Hidden S-class amplification
Restriction to M=L(zeta11) is injective for real-split unramified classes, since the unique quadratic subextension of M/L is imaginary. Norm to E is square. Phi11 irreducible over F2 and semilinear Frobenius descent yield 10*c_S independent unramified quadratic classes of M split over 2,3,11. Any hidden class produces degree1024 unramified extension of M. No upper bound on its class group computed; M has degree330, so this is not known to be easier. Independent direct exact prime-ideal audit for the GRH-conditional Grenie–Molteni generation bound 113179 prepared; full audit manual, not run. Classical ingredients, no novelty claim or unconditional improvement. See PROOF-AR128.md.

## AR129 — Verified odd saturation of units
Actual logged AR123 matrix first 17 unit columns have rank17, full rank22. PARI guarantees genuine finite-index units without GRH, hence index I odd. This does not certify class group. Prepared exact S-parity replay: rank6 would give c_S=c_ord. Alternative rigorous analytic criterion H/R0=h/I, R>1/5, I<=floor(5 R0_upper); strict interval around odd integer k within 1/B certifies h=kI odd. Exact synthetic interval checks PASS, no rigorous H or R0 enclosure for L. Classical unit group and class-number formula; no novelty claim or unconditional class improvement. See PROOF-AR129.md.

## Candidate FK1 (R1 of DP1) — Freitas–Kraus symplectic criterion at 3: every solution of x^3+y^q=2^n has (n/q)=1

**Status: DERIVED; PRIORITY UNRESOLVED; no independent review.** Full text: beal-search/darmon/FK-SYMPLECTIC.md; replay: beal-search/darmon/fk_check.py, fk_cremona_test.py (cypari2 + Cremona allcurves files).

Statement. Let q>=11 prime, x,y coprime, |y|>1, n>=1, x^3+y^q=2^n. Then q does not divide n and n is a quadratic residue mod q. Corollary FK2: if n is not a perfect square, no solutions for all primes q>=11 with (n/q)=-1 (density 1/2), e.g. n=2: q=±3 mod 8; n=3: q=±5 mod 12.

Proof. q|n: Darmon–Merel. Otherwise DP1 gives 3∤y, the 8 admissible (x mod 3, n mod 6) classes and a G_Q-isomorphism phi: E_{x,n}[q] -> E0[q], unique up to scalar, with Weil-pairing multiplier r. At 2 both curves are multiplicative, v2(Delta)=3n and 3, q∤3n, so by Kraus–Oesterlé r is a square iff (n/q)=1. At 3: Delta=-27*2^{3n}y^q, v3(c6)=3 (c6=-27(27x^6-36x^3 2^n+8*4^n)), v3(c4)>=2, so triple (>=2,3,3), and Dt=Delta/27 = -(-1)^n(2^n-x^3) mod 9 depends only on the class: the 8 DP1 classes give Dt in {1,5,7,8} (case Ga of Freitas–Kraus Table 5: e=12, Dic12, N=27), the 4 level-18 classes give Dt in {2,4} (e=4). E0 has (2,3,3), Dt=1, case Ga. Same inertial field (from phi). Freitas–Kraus arXiv 1607.01218 Thm 10 ((3/q)=1) and Thm 11 ((3/q)=-1, both curves in case (a) of Table 4): phi|I_3 is symplectic, so r is a square. Hence (n/q)=1.

Checks. fk_check.py: triple, Dt formula, case and conductor exponent verified on all (x,n), |x|<=301, n<40, 3∤y. fk_cremona_test.py: 12 genuine congruences E'[p]~E0[p] (p=5,7) in Cremona's tables (N<200000, 2||N, 27||N): global type from the prime 2 equals the FK prediction at 3 in all cases, including 4 anti-symplectic case-(b) curves (702j1, 1350o1, 12258d1, 168102o1).

Scope. Does not touch n ≡ square mod q (contains the trivial solution n=1); for q=11,13 descent already leaves only n≡1, so no new single-q case. Value: first unconditional uniform-in-q statement for the family. Literature screened 2026-12-10 (Freitas–Kraus applications; arXiv 1606.04374; Freitas CMH 2016 x^3+y^3=z^p; BVY 2004): no application to (q,q,3) with coefficient 2 found.

## AR130 — Good-prime Kummer constraints from exact odd principal powers
AR127 full GP replay PASS rank23/22 local line; AR129 parity rank6 proves c_S=c_ord; AR128 small audit PASS verifies 25 principal ideals. Hidden C_S classes vanish at all odd-order prime ideals, hence Q matches P there. Exact census at 12 small primes uses 20 already verified prime ideals, with signed Frey intersection. At 241,769,1297,1429,1627 full 18-bit census leaves only t=-2 at each, pending odd principal power certificates (new CI). No global class parity, no rank improvement, no new complete family exclusion. Classical class field and Mordell-Weil sieve; priority unresolved, no novelty claim. See PROOF-AR130.md.

## AR131 — Fixed-support effective height ceiling and CRT height floor
Direct application of published Berczes–Bugeaud–Gyory–Mello–Ostafe–Sha arXiv:2310.09704 Theorem 2.1(ii), PDF p.4 visually checked, to f(x)=d-x^3, x=A/Z, y=B, b=Z^-3 S-unit, gives log Z <= (18s)^(503118s) d^26136 Q_S^3267 uniformly for fixed prime support of Z; bounds r for fixed support of c, not for unrestricted c. AR127 M=484 implies Z>242 via positive A<2Z; AR130 pending audit would give Z>135244155430222718. Exact BigInt lower bounds on c for selected r verified. No practical upper bound, no new complete family exclusion, no global class parity, no novelty claim. See PROOF-AR131.md.

## AR132 — Exact S-rank doubling in a quadratic extension
For F2=E(sqrt(-11)), Chevalley formula with t=3, h_E=1, independent nonnorm units -1 (real) and epsilon (nonsquare 7 at linear 11) gives trivial ambiguous group, hence odd h(F2). In M=L(zeta11), decompose C(M) by C11 trace; trace-zero H-invariants descend exactly to C(L), using real sign to split the central extension and force square norm, then even valuation at the two noncyclotomic primes over 11. Semilinear descent and odd C5 restriction yield c_S(L(sqrt(-11)))=2 c_S(L) with S over 2,3,11. Thus a certified degree66 ordinary 2-rank upper bound <=1 suffices; not computed, not known easier. Exact JS checks PASS, independent degree6 CI and optional manual degree66 job prepared. No new rank or Beal exclusion. Standard class-field/Chevalley/Galois descent; specialization priority unresolved. See PROOF-AR132.md.

## AR133 — Full 2-primary S-class reflection
Replace quadratic characters by Z/2^n-valued characters, descend H-fixed trace-zero characters using real complex conjugation to split the central cyclic extension and corestriction at the two remaining 11 places. Finite etale Galois descent of modules over (Z/2^n)[T]/Phi_11 gives G_S(K){2} ≅ G_S(L){2}^2, G_S(M){2} ≅ G_S(F){2} ⊕ G_S(L){2}^10, noncanonically. S-class order of K has square 2-part; ordinary class group need not. No computation of unknown 2-part, no new rank or family closure. Corrected AR132 GP sign assertion from positive to negative discriminant after actual CI failure. Exact JS checks PASS, rerun pending. Standard class-field/finite etale descent, norm-relation literature Biasse et al. 2022; specialization priority unresolved. See PROOF-AR133.md.

## AR134 — Completed 90-ideal audit and limitation of unconditional generator criterion
AR130 actual GP PASS all 90 principal (five primes, 18 each); t=-2 modulo 270488310860445436 now certified under preceding dependencies, Z>=135244155430222719. Corrected degree6 AR132 and AR133 CI PASS. AR121 cancelled after three hours, Zimmert bound 5302673345665475010363392; AR123 quotient still running. Belabas–Diaz y Diaz–Friedman Theorem 5.1 unconditional explicit-formula generation criterion: f<=1 implies prime sum <=4 sum log(q)/(q-1). Exact full residue factor census up to 1e6, 78045 ideals, upward rounded bound 56.565214 < RHS 59; no admissible test function with support T<=1e6 certifies generation by this theorem. Not a proof of non-generation or class parity; no novelty claim. See PROOF-AR134.md.

## AR135 — One-disk Chabauty with actual known logarithm
AR130/134 certified all 18 ideals over 241 principal, forcing every rational trace point into t=-2 mod241, one branch as gcd(11,240)=1. AR99/100 rank <=7. Exact two-method 8-jet check plus actual translated-Cantor first-order log of 242P gives rank(v0,...,v6,ell)=8, so Strassmann bounds the entire trace curve by 7 points and the retained primitive reduced quadruples by 6 after subtracting known P. Actual JS tests PASS, independent translations/doubling/shift. No class parity, no point classification or full Beal closure. Classical methods, specialization priority unresolved. See PROOF-AR135.md.

## AR136 — Uniform logarithmic Vandermonde independence
AR135 and AR134 independent CI PASS. For m<=7 distinct nonzero h_i=t_i+2 in 241 Z_241, Newton divided differences of the integrated log have reductions N v_(j-1)/j; unit minors [40,59,181,156,240,196,220,75] certify exact log determinant valuation 1+sum v_p(h_i)+sum v_p(h_j-h_i), regardless of coincident residues. All actual trace point classes independent; k distinct primitive quadruples require rank>=k+1 and c_S>=k, degree66 S-class number divisible by 4^k. If seven trace points, saturated global log reduction equals explicit 7-space with eight listed annihilators; a verified global log violating one would lower cap. Exact 24 synthetic fixtures PASS (not additional global points). No numerical cap improvement or class parity; standard interpolation/Chabauty, specialization priority unresolved. See PROOF-AR136.md.

## AR137 — Certified bounded secant-divisor search
AR136 standalone CI PASS. For lines Y=Y_P+s(U-1), all 132591 normalized slopes (a+bX+cX^2)/d with coefficients bounded by 16 and d<=4 yield irreducible residual degree-ten polynomials. Thirty split-completion factor-degree masks reject all but one; last exact cubic norm has degree30 and irreducible reduction at79 by Rabin test. Each residual divisor is equivalent to -P; no independent class from this family. Actual JS PASS. Bounded negative result, not a rank or parity proof, no improvement of point caps. Standard methods, priority not asserted. See PROOF-AR137.md.

## AR138 — Two vanished odd-weight layers for all trace differences
AR130/134 one-disk certificate at241. Exact maximal curve counts over F_(241^2) give J[phi^20] rational there; for D in B∩M_i with i=1,3 the phi^i-preimage reduces into phi J, so its evaluation vanishes. Certified standard/abelian unit directions have weight9,7 localization minors 1,9, respectively, implying B⊂M2, B∩M3⊂M4. AR99 low layers vanish, hence image B mod11 dimension <=2. AR136 independence gives saturation index divisible by 11^max(0,k-2). Not a rank-two proof or a tighter point cap; no class parity or actual saturation. Exact JS PASS, standalone CI pending. Classical methods, specialization priority unresolved. See PROOF-AR138.md.

## AR139 — Single shared label after odd-layer vanishing
AR138 implies on B the additive vector (u1,u2,u3,y1,y2) factors through third scalar k. Complete AR107 table 7656 rows: only P survives k=0, 695 rejected; 6960 nonzero rows form 6773 labels, histogram sizes1/2/3 =6591/177/5. Thus at most four occupied regular trace disks. Exact signed Frey traces on all five triples leave at most one per triple, and a passing double gives relaxed maximum three disks including P. Actual JS PASS; no global point cap improvement (7/6), no rank/saturation/class parity proof. Classical methods, specialization priority unresolved. See PROOF-AR139.md.

## AR140 — Fully split even-layer criterion
At p215359 and239713, exact complete 33-bit Kummer profile census leaves only t=-2, U=(1,1,1); exact Jacobi norms give rational phi^3 torsion, and weight8 localizations [3,5,3],[7,2,2] are nonzero. If either complete exact audit of 33 odd principal powers succeeds, AR130 forces all trace differences to reduce zero there, so B⊂M3 then B⊂M4 via AR138. Image B mod11 dimension ≤1, only P disk at980893 by AR139. New audits prepared, not yet observed; no unconditional new global disk/point bound, no rank or class parity. Classical methods, specialization priority unresolved. See PROOF-AR140.md.

## AR141 — Completed third layer and finite fifth-layer target
Both AR140 exact audits PASS, all66 ideals principal; B⊂M4 and only P disk at980893 now certified. AR123 class quotient cancelled, no parity. Standalone C++ scan to30m gives21 split primes, three depth>=5; 9082261 rejected H6=0. At15540823 and20789407 exact full profiles leave only P, v11(J order)=5, nonzero weight6 vectors (10,2,10),(2,7,2). If either new 33-ideal exact audit succeeds, B⊂M5=11J(E), hence zero mod11 difference image and index divisible by11^k. This is not B=0; quotient by11 need not be trace difference. Actual finite C++ runs PASS, new audits pending. No new point cap or rank, no novelty claim. See PROOF-AR141.md.

## AR-Q11S — x^3+y^11=2^n unconditional modulo one class-group certificate (Stoll 3-adic method, R1–R3 closed), 2026-12-10

**Status: DERIVED; not yet reviewed.** Full text: beal-search/dyadic3q/q11/stoll2/STOLL-RIGOR.md; scripts lat3.py, r2check.py (+txt), rigor/.

Statement. Assuming the class group / S-units of L=Q(zeta3,2^(1/11)) computed by bnfinit are correct (GRH; bnfcertify running),
every rational point of C: x^3+y^11=2 maps into the saturation of Gamma=<P0-inf, D-4inf>, hence A^3+B^11=2^r has no coprime solutions
with |A|,|B|>1 (with the reviewer-checked 2-adic Chabauty chab11.py).

Correction. The earlier "Step 2 done numerically" used a lattice Lambda' of index 3 in log J(K_v): the old rho was nonzero on
J(K_v)[phi] (computed exactly, rigor/tors.py, rhotors.py) and the generators reached 11 of 12 dimensions. Fixed by a point over the
totally ramified cubic K_v(2^(1/3)) with v(y)=1/6 whose log is a tiny integral around (0,-2^(1/3)) (div y kills the base point).
With 83 generators: 12/12, ker rho = torsion exactly, Lambda exact by Nakayama. Condition 2 proved for ALL of C(Q3) by three regions:
z in 3Z3 (Kummer class constant = delta(W1-inf), outside im sigma), z in -1+3Z3 and near infinity (leading-term lemma: level 2k-1,
class of phi*beta outside rho(im sigma); higher terms in phi^(2k) Lambda since Lambda contains 3^2 Z^20). A priori coefficient bound
v(c_n) >= 1+(n+3i-29)/22 for the T-series via omega=(3/11)y^(i-10)z^(2-j)dz; Hensel uniqueness on the disc. Old 88-point sample
rerun with the corrected lattice: identical verdicts (cond3.txt).

## AR142 — Bad-prime logarithmic flags and saturation target
Stoll arXiv:1506.04286 Thm2.1/Remark2.2 already supplies the general division-tower method; do not claim novelty. For the retained first chart t=-2 mod121 (not all T(Q)), good model W²=Z^11-Z over ramification <=20/220 and prime-to-11 reduction order give raw log lower bounds 0/-1. Explicit containing lattice Lstar and uniform expansion F(w)/w=c+11^v(w)L0, w=(t+2)/11. Nine unit minors [8,7,9,8,1,3,7,8,3] give exact Vandermonde valuation regardless of depth; k<=5 saturated span in Lstar has explicit k-flag F_k^star. General rank-nullity criterion k<=kappa+dim(V∩F_k) for k independent point differences and their 11-saturation, with V containing actual log-mod-11 image and kappa bounding kernel. These two global inputs NOT computed; no new numerical cap, rank, parity or family closure. Exact Python PASS. AR141 CI failed missing Boost, audits skipped; actual local finite replay PASS, workflow installs libboost-dev. Specialization novelty unresolved. See PROOF-AR142.md.

## AR143 — Completed fifth layer, exact linear local log lattice
AR141 repaired CI PASS both33-ideal audits (all principal), B⊂11J(E) now certified; AR142 CI PASS. Formal infinity primitive in good model yields raw log mod11 closed formula for unit r=U/alpha-1,Y, only m=0 and exceptional m=1 denominator -11 survive. Known P log mod11 linear (2,1,8,6,7), quadratic (3w,7w,w,9w,5w); sigma_star(P)=(2,1,8,6,7,0^10). Five actual Q11 points via Hensel yield unit determinant9, proving exact linear log image Z11^5 and local quotient isomorphism using absence of local11 torsion. P outside F_k^star for k<=4, giving augmented necessary image dimension >=1+max(0,k-kappa). No global upper V or kernel bound yet, no point cap or rank improvement; local surjectivity alone cannot exclude direction. Exact JS PASS, new CI pending. Standard formal integration/Stoll; specialization priority unresolved. See PROOF-AR143.md.

## AR144 — Injective exact quadratic logarithmic localization and exact depth
AR143 CI PASS. At the quadratic 11-adic completion the global phi ambient weights 6,8 have nonzero localized vectors; weights7,9 have independent pairs (minors5,2). Known P and rational phi torsion T evaluations have determinant3 mod11; T not phi-divisible, so local 11-primary torsion exactly <T>. If a global D has log in11 times the ACTUAL local log lattice, first layer separates P and torsion, and each higher preimage has nonzero weight distinct from torsion weight0; global localization injectivity forces D in M5=11J(E). Thus exact log localization kernel zero, not the coarse AR142 sigma_star kernel. Unit point logs rank9 over F11 at quadratic place; ten small-shift logs span11 O_K^5, and c_K belongs to actual lattice. AR142 uniform expansion then proves maximal global 11-divisibility depth s=v11(t+2)-1 for nonzero eligible differences. Primitive quotient first class=7*((t+2)/11^(s+1))*P; both local first-layer checks AGREE, so no exclusion there. Actual JS PASS, new CI pending. Global image upper space and full quadratic lattice basis unresolved; caps7/6 unchanged, no class parity or family closure. Classical Stoll/Poonen–Schaefer framework; specialization priority unresolved. See PROOF-AR144.md.

## Candidate N23 — x^3+y^q=2^n, n ≡ 2 (mod 3): Frey curve of signature (3,3,q) with A=1, B=4
For n=3k+2, w=2^k: 4w^3−x^3=y^q, Frey curve Y^2=X^3−12wxX+4(4w^3+x^3), Δ=−2^8·3^3·y^{2q}; 3∤y (2^n≡4,5 mod 9); v3(N)=3, v2(N)∈{2,4} (k≥1) or {3,4} (n=2); ρ̄ irreducible for q≥5 (odd conductor exponent at 3). Level 108/432: mod-ℓ sieve (ℓ≤200) kills all 9 newforms for q≥11. ⇒ no coprime solutions, |y|>1, for n≥5, n≡2 mod 3, all q≥5 (q=5,7 from the paper). n=2: only form 216 #3 = E_{x=1} (pseudo-solution 4−1=3) survives; with FK1 open only n=2, x≡1 mod 4, q≡±1 mod 8, q≥17. REVIEWER VERIFIED for n>=5 (main ac782b9). See beal-search/n2mod3/N2MOD3.md.

## AR145 — Candidate trace-curve classification by incompatible second-layer invariants
**Candidate closure pending independent review:** T(Q)={P} given retained earlier lemmas; for the D=5 Beal application keep the separate conditional cubic/modular reductions. All rational t forced to -2 mod121 by complete local power census and previously certified bad-place 2-line. Local trace(phi^i D_k) generators of both 11-adic filtrations yield explicit raw log rows (critical k6: linear n5 correction, quadratic degree10 correction; degree120 vanishes). Deeper ranks4/8 determine weight9 invariants despite quadratic raw lattice rank9. Primitive difference quotient R-7uP in M1 forces scaled pair ((9,7),(5,2)); global basis coefficients (3,6) from quadratic imply linear (6,1), mismatch (3,6). All nonzero u excluded, arbitrary depth. Exact JS and independent Python PASS, AR144 CI PASS, AR145 CI pending. No degree33 class parity, no global rank-one proof, no dependence on AR130–141 good-prime audits. Independent review checklist and minimized dependencies in AR145-REVIEW-CHECKLIST.md. General Poonen–Schaefer/Stoll methods known; specific obstruction and classification priority unresolved. No claim of complete Beal proof. See PROOF-AR145.md.
## Candidate N13 — x^3+y^q=2^n, n ≡ 1 (mod 3), n ≥ 4 (takes over crazy-ideas B-R2(3))
Frey Y^2=X^3−6wxX+2(2w^3+x^3), w=2^((n−1)/3), level 1728; sieve leaves 8 rational forms; exhaustive 2-adic twist signatures leave only x≡1 mod 4 with the CM curve j=−12288000. q≡1 mod 3 ⇒ point on X_s^+(q): Bilu–Parent–Rebolledo (q≥11, q≠13) + BDMTV (q=13) ⇒ contradiction. Corollary: for q=13 only n=1 remains (integral points of x^3+y^13=2); for all q≡1 mod 3, q≥13: only n=1, n=2 (q≡±1 mod 8), n=3 (q>10^9). REVIEWER VERIFIED (main bb2963e). See beal-search/n1mod3/N1MOD3.md.

## AR146 — AR145 self-audit and one raw-log obstruction
AR145 CI SUCCESS (149829260689); reviewer only triaged, not accepted. Independently structured sparse bivariate series + explicit F_(11^4) endpoint Frobenius trace reproduces critical rows and ranks5/9, deeper4/8. Schaefer Theorem2.3 checked; rational dual generator over theta,mu11 makes true evaluation injective. Simultaneous raw-log mod11 kernel zero by linear first layer and quadratic deeper row independence + AR144 weight localization; removes exact local-lattice saturation calculation from final argument. Functional f=(6,0,7,8,5,5,3,4,6,10,10,9,7,0,0) kills every global raw log mod11 by common weight9 compatibility and P; f(c)=3. Maximal division gives s=m via raw injection and contradicts f(u c)=3u. Exact Python replay PASS; new CI pending. Candidate T(Q)={P} remains subject to earlier descent/analytic lemmas and independent mathematical review. No general Beal or novelty claim. See PROOF-AR146.md.

## AR147 — Signed coefficient consequence, archived
AR146 CI PASS (149912351653). Conditional on AR64, prior modular/descent and AR145/146 classification, A^3+B^11=5^s Z^3, s=1,2, has no nonzero signed primitive triples, without r-dependent Z condition. Replayed both finite charts and rational trace sieve; audited archived nonrational logs, not a fresh eigenform calculation. j=0 independent exclusion not obtained. Remains a fixed-core result, independent review and priority unresolved. See PROOF-AR147.md. User redirected work to universal Beal; GLOBAL-01 records the simultaneous inertia identities and the gcd/lcm level-lowering trap, with exact negative controls. These are standard facts, not a proof or novelty claim.

## GLOBAL-02 — Uniform large-exponent discriminant gap (specialization, priority unresolved)
Classical quotient E0 of Frey curve by (0,0) has model discriminant -256ab c^4; elementary c4,c6 valuation argument bounds 2-adic scaling by2, so D_min>=2^-16 ab c^4 and N<=2^7 rad(abc). For 6<alpha<17/2 and emax>=max(ceil alpha,ceil(4alpha/(17-2alpha))), use reciprocal exponents and the difference-of-two-cubes gap to prove D>=2^(-16-7alpha) N^alpha c^min(5-7alpha/12,(17-2alpha)/6), all positive primitive signatures. Concrete alpha=42/5, emax>=168: D>=2^-75 N^(42/5)c^(1/30). Opposing effective upper bound D<=K N^(42/5) would bound emax<=30(75+log2 K), but NOT proved; finite small remainder still open. Infinite distinct counterexamples would force liminf peak Szpiro ratio>=17/2 by Darmon–Granville. Known isogeny formulas already in Zeng Nov2026 preprint; no novelty claim or unconditional Beal closure. Exact JS PASS, new CI pending. See GLOBAL-02.md.

## D3-1 — Family A^3+B^11=D^s Z^3: reduction of the core D=3 to one trace curve T_(3,1)
Candidate (2026-12-11, family thread). Frey levels 486/3888 (2-adic as AR67; 3-adic exponent 5 by exhaustive classes mod 3^5), joint trace+cubic-unit-character sieve over all newform orbits (primes <=2500): B even impossible; B odd leaves j in {0,1}; j=0 by AR64. Hence every primitive nonzero solution gives a point of T_(3,1): Tr(eps z^11)=0, eps=X^2-2, X^3=3, which carries the point z=X from 2^3+1^11=9. Same scheme on D=5 reproduces AR66/AR81 (j=4); D=2 leaves j=1,7,8,10 (all with points). Not reviewed. See family-x3dy3/D3-REDUCTION.md, RESULTS.md, PORT-PLAN-T31.md.

## D3-3 — T_(3,1)(Q)={P}; A^3+B^11=3^s Z^3 has only ±(2,1,1) (s=2)
Files: family-x3dy3/D3-3-LOCAL11.md, family-x3dy3/T31/verifyT.py (D-general port of AR144–146; D=5 control reproduces
f=(6,0,7,8,5,5,3,4,6,10,10,9,7,0,0), f(c)=3). D=3: f(c)=5 != 0. Also closes the two gaps of D3-2 (§4).
Status: candidate, NOT reviewed; retains AR64 and the D-independent lemmas listed in §5. PRIORITY UNRESOLVED.

## D2 — A^3+B^11=2^s Z^3 (family extension of AR146, candidate, NOT reviewed)
Curves T_(2,j), j=1,7,8,10 (j=0 by AR64). New 11-adic regimes (b not an 11th power with square leading term: extra
weight-5 generator; linear place at a Weierstrass point for j=10) handled by a new exact log engine (validated on D=5).
Non-t0 11-adic discs killed by the Frey trace at l=11 itself (a_11(f) ≡ ±a_11(E_{A,Z}) mod 11), except j=8 chart s=1
(killed by exhaustive 2-adic Selmer profiles: v2(t)>=1 forced; GRH for a degree-33 field). t0-discs: AR146 functional,
f(c) != 0 for all four curves. Result: A^3+B^11=2Z^3 only ±(1,1,1); =4Z^3 none. Conditions: AR64, sampled levels,
GRH for Cl(F0)[11] (cert running), retained AR lemmas. Files: family-x3dy3/D2/D2-CLOSE.md, D2-J8-STATUS.md.

## D2-U / LEVELS / PSEUDO — family A^3+B^11=D^s Z^3 (D=2,3,5): conditions removed, paper draft (2026-12-11)
Paper draft: beal-search/paper/x3y11-dz3.tex (theorem now unconditional, computer-assisted). New items for review:
1. LEVELS (levels-proof/tate_prec.py, classes.py): Tate's algorithm with explicit absolute p-adic precision; every
   divisibility test is decided by known digits or the residue class is split. WLOG Z (or A) fixed by twisting with
   squares u in Z_p^x (E_{uA,uZ} = twist by u). All classes decided (M<=60); table = paper Lemma lem:tate (levels
   1350/10800, 486/3888, 1728/432 confirmed, one tau suffices). Implementation agrees with PARI elllocalred on 3000
   random curves. 3∤B for D=2,5: d ≢ ±1 mod 9.
2. D=2 Cl(F0)[11]=0 WITHOUT GRH (T31/refl.py, refl-D2.txt): AR97/98 reflection with joint localization at BOTH
   places over 11: rank 2 in weights 2,4,6,8 (quadratic alone rank 1 at weight 2); Cl(F+)[11]=0 certified; c(1)=0
   (eps^10 ≡ 45 mod 121 at linear place).
3. D=2 j=8 2-descent without Cl(L): AR125 argument, descent2/runQD2.py: 23 verified S-units, full bad-place+real
   localization rank Q=23=r_S+1, 2 ∈ S so ker = C_S ⊂ ker T.
4. Pseudo-solutions (paper Prop prop:pseudo, pattern/sunit.py): if (A0,Z0) has D^sZ0^3-A0^3 supported on primes
   of 6D and (alpha0) on totally ramified primes, then alpha0^3/w0 = ±eps^m and alpha0 ∈ ±eps^(4m) Q^* E^*11; its
   Frey curve passes every sieve for j=4m. Survivor sets for D=2,3,5,7 coincide with these j; D=6 (s=2, N=3888)
   has an extra survivor j=8 (same form, pseudo-solution (3,1) with 3|A) — so no general converse.
5. j=0 (AR63/64) recast as unconditional computer-assisted proof (Tzermias rank 1 + Coleman at 7).
