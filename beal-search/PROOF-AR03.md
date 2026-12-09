# PROOF-AR03 — generalized defect dynamics and rigidity of monomial support redistribution

## Scope and outcome

Continue AR02. Two exact results are obtained. First, the primitive-lift defect extends to arbitrary exponent signatures (including repeated and non-coprime exponents), with an explicit compatibility condition and a precise reduction law under componentwise exponent divisibility. Second, a monomial transformation using any finite number of factors of the three legs cannot give a nonconstant new primitive ratio by an algebraic identity on the corresponding additive variety: it can only permute the original absolute terms. This is a restriction on a specified architecture of universal algebraic identities, not a theorem that no arithmetic descent exists on actual primitive integral solutions. No Beal signature is excluded. No novelty or priority claim is made.

## 1. Generalized primitive-lift defect

Let X,Y,Z be positive integers, X+Y=Z, gcd(X,Y)=1. Then all three are pairwise coprime. Let p,q,r>=3 be arbitrary integers, not necessarily pairwise coprime; the arithmetic statements in sections 1–3 also hold with positive exponents 1 or 2. Write N=lcm(p,q,r). Seek a positive integer D for which DX,DY,DZ are exact pth,qth,rth powers respectively.

At a rational prime l, write h_X=v_l(X), h_Y=v_l(Y), h_Z=v_l(Z). An integral or rational scaling factor must have integer valuation d satisfying

 d+h_X=0 mod p, d+h_Y=0 mod q, d+h_Z=0 mod r.

At most one h is positive. For l|X put h=h_X, L_X=lcm(q,r), g_X=gcd(p,L_X). Then the last two congruences are exactly d=0 mod L_X, so d=L_X*j. The first is

 L_X*j=-h mod p.

It has a solution if and only if g_X divides h. If compatible, its least nonnegative solution for d is

 d_l=L_X*residue_(p/g_X)(-(h/g_X)*(L_X/g_X)^(-1)),

where the residue is in [0,p/g_X-1]. When p/g_X=1 the residue is zero and there is no nontrivial inverse to compute. In every case 0<=d_l<N, because N=L_X*(p/g_X). The formulas for l|Y,l|Z are cyclic. For primes outside XYZ the least solution is zero.

This is also the full generalized-CRT compatibility criterion. If any leg fails at any prime, there is no positive rational common multiplier making the three terms the specified powers, because a rational multiplier also has integer valuations. Define the defect to be undefined (or infinity) in this case. If all conditions hold, define the finite defect D=product_(l|XYZ) l^d_l. Its construction proves existence, uniqueness and divisibility-minimality among positive integral multipliers. Each other positive integral multiplier is D*m^N for a unique positive integer m. Each positive rational multiplier is D*m^N for a unique positive rational m. This follows by the valuation congruences, since any two solutions differ by a multiple of N at every prime and positive rationals are determined by their prime valuations.

Since 0<=d_l<N, D*m^N is integral if and only if m is integral: a negative valuation of m would force the corresponding valuation of D*m^N to be negative. Thus the canonical minimal integer lift is unchanged when rational weighted scalings are allowed.

## 2. Compatibility, ordinary primitivity and defect size

When finite, let a0,b0,c0 be the unique positive integer roots of DX,DY,DZ. Every positive integer lift of the same primitive ratio has the form

 (a0*m^(N/p), b0*m^(N/q), c0*m^(N/r)), m>=1 integral.

The analogous rational formula allows m in positive rationals. A prime divides all three bases exactly when it divides D*m^N: the three powered terms have gcd D*m^N. In particular ordinary primitivity is equivalent to D=1 at the minimal lift. Minimality under weighted scaling alone does not imply ordinary primitivity.

Every nonzero d_l on the X leg is a positive multiple of L_X, with cyclic statements on the other legs. Thus, whenever D is finite and D>1,

 D>=2^min(lcm(q,r),lcm(p,r),lcm(p,q)).

No inference that D>1 is made; D=1 is exactly the original fixed-signature condition. For pairwise coprime exponents all g_i=1, and this recovers AR02. Repeated exponents now have an explicit compatibility condition. For example, if (p,q,r)=(s,s,t) with gcd(s,t)=1, any prime on X or Y must already have valuation divisible by s, and its defect is zero. Only Z can contribute a nonzero defect, whose exponent at a prime l|Z is s*residue_t(-v_l(Z)*s^(-1)). The repeated exponent problem has not been solved: existence of a zero defect is still exactly the required arithmetic obstruction. If all exponents equal s, compatibility requires each leg already be an sth power and the defect, if defined, is one. For s>=3 this positive primitive case is ruled out by Fermat's Last Theorem. We make no claim to dispose of mixed repeated signatures.

## 3. Exact reduction law on the exponent lattice

Fix a primitive additive triple and suppose the defect for signature (p,q,r) is finite. Let p'|p, q'|q, r'|r be positive divisors, N'=lcm(p',q',r'). Then N'|N. Every compatible prime valuation d_l of the old defect solves the reduced system of congruences. Therefore its canonical least residue is precisely

 d'_l=d_l mod N', 0<=d'_l<N'.

Consequently D' is finite and is the N'-power-free part of D:

 D'=product_l l^(d_l mod N'), D=D' * m^(N')

with m a positive integer. In particular D' divides D, and D=1 implies D'=1. This exact law handles arbitrary non-coprime signatures and makes clear that simply reducing exponents cannot reduce the underlying primitive height H=Z. It may change the question (e.g. allow squares or exponent 1); a zero defect after reduction is not a solution of the original signature. If the original defect is undefined, a reduced signature may still have a finite defect; no converse compatibility claim is made.

## 4. A broader candidate descent architecture: split every factor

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

## 5. Proof: use the full kernel of the three input characters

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

## 6. Proof: only six nonconstant unit identities

The rational functions U and 1-U=W have zeros and poles only at B={0,1,infinity}. Therefore the union U^(-1)(B) is contained in B. Since a nonconstant rational map on P^1 is surjective, each of the three fibres is nonempty and they are disjoint. The union has exactly three points.

If d is the degree, the sum of ramification contributions from these three fibres is 3d-3. Riemann-Hurwitz bounds this by 2d-2. Hence d<=1. Since U is nonconstant, d=1 and U permutes the three punctures. Its six possibilities are exactly the six expressions listed in section 4. This proof includes all integer exponents and all nonzero constants, not just small polynomial exponents.

For rational inputs t=X/Z with X,Y,Z positive primitive, the three absolute terms obtained from each of these ratios are precisely the original X,Y,Z up to permutation. For a signed rational representative u/v with coprime integers u,v, the primitive absolute terms are |u|,|v-u|,|v|. Direct substitution of the six functions permutes these numbers. Thus a nonconstant universal monomial identity preserving the additive relation cannot lower the primitive height.

The theorem is stated for an identity on the whole complex variety. It also applies to a Laurent-polynomial identity valid on its entire positive-real locus: that locus is Zariski dense. Here is a justification if needed. Within each variable block an integer unimodular monomial basis change sends the primitive exponent vector (weights divided by their gcd) to a coordinate character. The equation becomes a^P+b^Q=c^R times free torus coordinates, where P,Q,R are the positive gcds of the three blocks. This hypersurface is irreducible over C: a^P+b^Q is squarefree in C[a,b] because its common gcd with its partial derivative P*a^(P-1) is one; choose any irreducible factor with valuation one. The polynomial c^R-(a^P+b^Q) is Eisenstein at that factor over the fraction field, hence irreducible (the case R=1 is immediate). Localization and product with free torus factors preserve irreducibility. The nonzero-coordinate positive-real points include a smooth real-open chart, because the derivative with respect to the last variable is nonzero. The complex implicit function theorem supplies a corresponding complex-open chart; a polynomial vanishing on the real-open chart vanishes on the complex-open chart by the one-variable identity theorem successively in its independent coordinates, and then on the irreducible variety. This is an optional extension; the algebraic-identity hypothesis already suffices for the theorem.

## 7. What this tells us about a state-dependent arithmetic descent

The theorem permits any fixed number of factors, all integer valuation weights, all exponent signatures, Laurent powers, and constants, provided the formula preserves the additive identity on the formal factorized variety. Thus selecting a monomial rule using the signature, the number of factors, or their multiplicities does not help if each selected rule is intended to be such a universal algebraic identity. The proof does not cover a rule exploiting numerical properties of the actual primes or requiring extra relations among their values. In particular it does not rule out a state-dependent operation valid only on genuine primitive Beal solutions, a transformation involving sums of factors, nonlinear arithmetic functions of primes, or a new variable introduced by factorizing a mixed expression.

AR03's arithmetic defect formula covers repeated exponents but does not force any nonzero defect coordinate. Its monomial-rigidity result restricts an architecture, not the set of actual Beal solutions. There is no descent yet. Avoid treating the two statements as a proof of the conjecture. The next positive construction would need a nonmonomial identity introducing mixed factors, followed by a global divisibility argument controlling their common power depths. Do not spend another stage enumerating more monomial identities that the theorem already classifies.

## 8. Executed tests

verifyAR03.mjs was actually executed in the JS tool runtime. It checks:
 - 18,432 generalized CRT residue cases against exhaustive enumeration of residues in [0,N-1] for exponent triples in {3,...,10} and one nonzero prime valuation in {1,...,12}; 9,903 compatible and 8,529 incompatible;
 - 237,744 componentwise divisor reductions of compatible residues (including exponents 1,2);
 - 90 primitive positive additive triples with Z<=24 combined with 125 signatures in {3,...,7}; 2,781 compatible exact integer lifts, 8,469 incompatible triple/signature cases, and 5,562 weighted-scale identities;
 - 38,416 exact symbolic Laurent-monomial pair tests after clearing denominators, exponents -3..3, constants in {-2,-1,1,2}; exactly the six nonconstant unit pairs, with constant identities omitted;
 - 50,625 elementary two-variable integer kernel-lattice equivalence checks (positive weights 1..9, output exponents -12..12).

PASS. These are exact checks of residue calculations and illustrative algebraic identities, not a finite proof of the general rigidity statement. The proof above establishes that statement independently of the test ranges. No standalone CAS or Node process was executed. No new Beal signatures, no proof of positive defect for all signatures, no proof of descent, no uniform height bound, no replay of the entire earlier research chain. Mac BNF untouched.

Reproduce: node beal-search/verifyAR03.mjs

## References and priority

The generalized CRT, character kernels on algebraic tori, Eisenstein criterion and Riemann-Hurwitz are standard. AR01 supplies the earlier puncture-map count and height convention; AR02 supplies the pairwise-coprime defect and torus context. The present arguments are explicit and self-contained apart from standard theorems; no literature priority assessment or external peer review has been performed. The exact combined formulation is new to this repository's alternative research series, not asserted to be new to mathematics.
