# PROOF-AR02 — rational root coordinates and the exact primitive-lift defect

## Scope and objective

Continue the alternative research series after AR01. Investigate inverse rational correspondences in which actual perfect-power roots a,b,c are available as extra coordinates. We establish two precise results: a rational torus-coordinate parametrization for every pairwise coprime exponent signature, and a complete prime-by-prime formula for the unique minimal positive integer lift of a primitive additive triple to that signature. The parametrization also shows that allowing rational expressions in all three roots cannot generically supply a nontrivial fixed inverse algebraic branch over the ratio. This does not exclude specialization on the unknown primitive integral solution set, nor give a descent. No new signature is excluded. We make no priority claim for the classical monomial-lattice method or the following elementary CRT reformulation.

## 1. The rational surface really is rational

Fix integers p,q,r>=3 which are pairwise coprime. They need not be prime or odd; this includes exponent 4 when the other two exponents are odd and coprime to one another. Work on the nonzero-coordinate locus of

 a^p+b^q=c^r.

Set t=a^p/c^r and u=b^q/c^r. The equation is exactly t+u=1. Because gcd(qr,pr,pq)=1, choose integers i,j,k such that

 qr*i+pr*j+pq*k=1.

Explicitly choose i in [0,p-1] with qr*i=1 mod p, j in [0,q-1] with pr*j=1 mod q, and k=(1-qr*i-pr*j)/(pq). The latter is integral since its numerator vanishes modulo both p and q. Define s=a^i*b^j*c^k. The matrix of Laurent monomials from (a,b,c) to (t,u,s) is

 M = [ p  0 -r ; 0  q -r ; i  j  k ].

Its determinant is one by the displayed Bezout identity. Its inverse is an integer matrix, so these monomial coordinates are an isomorphism of three-dimensional algebraic tori, not merely a finite covering or an extraction of multivalued roots. Restricting to the equation gives an isomorphism

 {a,b,c nonzero : a^p+b^q=c^r} ~= {(t,u,s) in G_m^3 : t+u=1}
 ~= (A^1 minus {0,1}) times G_m.

In particular the function field over Q is Q(t,s). For positive rational points, t in (0,1) and s>0; every such rational pair yields positive rational a,b,c by integer Laurent monomials in t,1-t,s, and conversely. No analytic root extraction is required.

The third column of M^(-1) is (qr,pr,pq)^T: multiply M by this vector and obtain (0,0,1)^T. Therefore changing s by a factor h changes the roots by

 a -> a*h^(qr), b -> b*h^(pr), c -> c*h^(pq).

All three powered terms change by h^n, where n=pqr. The two ratios t and u stay fixed. Thus rational solutions are abundant; integer primitivity is the essential arithmetic restriction. This is compatible with the standard character-lattice description of algebraic tori, e.g. Cox, Little and Schenck, Toric Varieties, chapter 1 and the monomial-map discussion. Here the entire coordinate calculation is explicit and independent of any classification result.

## 2. A generic inverse branch cannot be obtained just by rational use of all three roots

For any field K, K is relatively algebraically closed in the rational function field K(s). Indeed, if g(s) is a nonconstant rational function in s, then s is algebraic over K(g): clear denominators in g=g(s) to get a nonzero polynomial in s over K(g). If g were algebraic over K, then s would be algebraic over K, a contradiction.

Take K=Q(t) and use section 1. Any rational function of the three roots a,b,c on the whole surface which is algebraic over Q(t) already lies in Q(t).

In particular, fix any nonconstant rational f in Q(z), possibly chosen depending on the fixed signature, of degree d>1. There cannot be a rational function z=F(a,b,c) on the nonzero-coordinate surface satisfying

 f(F(a,b,c))=t

as a rational identity. Such an F is algebraic over Q(t), and hence F in Q(t). It cannot be constant. Degrees of nonconstant rational maps of P^1 multiply under composition (equivalently, use the function-field extension degrees), which would give d*deg(F)=1, impossible. The same relative-closure argument applies to a finite correspondence over Q(t): adding the rational scale coordinate s cannot produce a generic rational point of an algebraic extension of degree greater than one.

This obstruction is stronger than just ruling out fixed rational expressions in t: it allows rational expressions involving all three actual roots as coordinates, and then rules out an identity on the surface. It does NOT prove that f(z)=t lacks a rational solution at an individual primitive integral point. A branch might exist only on a special arithmetic subset, through an operation not given by a rational function on the surface. The actual primitive solutions, if any, need not be Zariski dense. No inference about their existence is justified. The result also does not constrain a rational map whose target depends genuinely on s rather than being an algebraic branch over t, or a family of correspondences chosen from prime-factor data.

## 3. Exact primitive-lift defect for an arbitrary additive triple

Let X,Y,Z be positive integers, X+Y=Z, gcd(X,Y)=1. Then all three are pairwise coprime. Fix the same pairwise coprime p,q,r and n=pqr. We ask for the smallest positive integer D for which

 DX=a^p, DY=b^q, DZ=c^r

with positive integer a,b,c. This multiplier measures the failure of the primitive additive triple to already have the desired signature. Call it D_(p,q,r)(X,Y,Z), or D below. This is a new piece of notation for an elementary invariant, not a claim of novelty of the CRT.

For each rational prime l write x_l=v_l(X), y_l=v_l(Y), z_l=v_l(Z). The required valuation e_l=v_l(D) must satisfy

 e_l=-x_l mod p,
 e_l=-y_l mod q,
 e_l=-z_l mod r.

The CRT gives exactly one residue in [0,n-1], which we call d_l. At primes outside XYZ this residue is zero. Define D=product_(l|XYZ) l^d_l. Its valuations solve all the requirements and are individually minimal among nonnegative solutions. Hence the powered terms DX,DY,DZ are perfect powers of the indicated exponents, giving a positive integer lift. Any other positive integral multiplier K has e_l=d_l+n*h_l with h_l>=0; therefore K=D*m^n for a unique positive integer m. This proves existence, divisibility-minimality, numerical minimality, and the complete set of integral multipliers, simultaneously for arbitrary pairwise coprime exponents.

There is a useful exact formula at a prime in the support of a single term. For l|X, the other two input valuations vanish, so d_l is a multiple of qr and

 d_l = qr * residue_p(-x_l*(qr)^(-1)),

where residue_p takes values in {0,...,p-1}. Likewise for l|Y and l|Z use respectively pr and pq, with residue modulo q and r. This also covers any input term 1 (empty support). Consequently, if a prime contributes a nonzero defect, it contributes at least the product of the other two exponents to v_l(D). In particular

 D>1 implies D>=2^min(pq,pr,qr).

For this signature the defect is either exactly one or at least this explicit threshold. The threshold is not a bound forcing D>1: it says nothing about whether the value one occurs.

## 4. Unique normalized representative in each weighted orbit

Let (a0,b0,c0) be the positive integer roots of DX,DY,DZ. They are unique. Their powered terms have gcd exactly D, since the original X,Y,Z were primitive. The bases have common prime divisor exactly when D>1: a prime divides all three powered terms if and only if it divides all three bases. Thus

 gcd(a0,b0,c0)=1 iff D=1 iff
 p divides every valuation of X, q divides every valuation of Y, and r divides every valuation of Z.

The original fixed-signature Beal problem in the pairwise coprime class is precisely the assertion that D!=1 for every positive primitive additive triple (including bases one when relevant). Rephrasing it in terms of D is an exact equivalence, not a proof.

Every positive integer solution with the same ratio t=X/Z is of the form

 (a0*m^(qr), b0*m^(pr), c0*m^(pq)), m in positive integers.

Indeed its powered terms are a common scalar K times the primitive triple. K is an integer because the three terms are integers and gcd(X,Y,Z)=1 (or use a Bezout combination). The classification of K in section 3 gives the formula.

The analogous classification of positive rational solutions in that fibre is the same formula with m in positive rationals. A rational common scalar K has valuations d_l+n*h_l with integers h_l, so K/D is an exact positive rational nth power. Conversely rational weighted scaling clearly gives solutions. A rational weighted scale yields an integral lift exactly when m is integral: if v_l(m)<0 then v_l(D*m^n)<0 because 0<=d_l<n, so not all three powered terms are integers. The minimal integer lift is therefore unique even among rational weighted scalings.

This separates two notions of primitivity: minimality under division by a whole weighted scale h is automatic for (a0,b0,c0); ordinary gcd(a0,b0,c0)=1 is the much stronger Beal condition. A construction that removes all common factors which are nth powers does not necessarily remove the defect.

Example (p,q,r)=(3,5,7), X=Y=1,Z=2. At 2, the conditions e=0 mod3 and mod5, e=-1 mod7 give e=90. Thus D=2^90 and the canonical lift is

 (a0,b0,c0)=(2^30,2^18,2^13).

Indeed (2^30)^3+(2^18)^5=(2^13)^7. It is an exact positive integer solution but highly nonprimitive, even though no nontrivial integral weighted scaling can be divided out. This illustrates the difference between weighted and ordinary primitivity.

## 5. Height and the actual descent condition

Define H(t)=Z for t in (0,1), using the primitive positive additive triple, as in AR01. The least maximum powered term of any positive integer solution at t with signature (p,q,r) is exactly D(t)*H(t). The rational coordinate change by itself controls t and s but supplies no estimate that D(t)=1. For a proposed inverse f(t')=t and a possible new pairwise coprime signature p',q',r', the necessary and sufficient arithmetic conditions for a successful descent, given a starting primitive solution, are:

 - a rational t' in (0,1) (or a signed representative with a primitive positive reordered triple);
 - D_(p',q',r')(t')=1;
 - H(t')<H(t).

The first condition alone, even accompanied by a smaller H(t'), is not sufficient. For a fixed degree d>1 inverse, standard height functoriality gives H(t') of order H(t)^(1/d) up to constants depending on f whenever such a rational branch exists; AR01 derived the height bound. But the new defect can be very large. No general relation between D(t') and D(t) has been proved here. Nor does a universal algorithm for reducing D follow from the CRT formula.

The pairwise coprime restriction is essential for the universal torus isomorphism and for unconditional solvability of the three residue congruences. For arbitrary exponents the congruences need compatible residues modulo their pairwise gcds; and the monomial rows need not span a saturated lattice. We do not reduce every Beal signature to the pairwise coprime class in this stage. In particular two repeated normalized primes or repeated exponent 4 require separate treatment. The all-equal case is excluded by FLT, but mixed repeated exponents cannot simply be discarded. The exact equivalence in section 4 concerns the specified class, not an unrestricted new Beal theorem.

## 6. Executed tests

verifyAR02.mjs was actually executed in the JS tool runtime. Exact BigInt and rational arithmetic:
 - 264 determinant-one monomial matrices and inverses for ordered pairwise coprime signatures with exponents from {3,4,5,7,8,9,11,13};
 - 2160 minimal CRT lifts of positive primitive additive triples with Z<=24 for pairwise coprime signatures in {3,4,5,7};
 - 22464 prime/exponent CRT checks;
 - 7488 checks of the positive defect valuation quantum;
 - 6480 checks of the complete weighted scaling formula for m=1,2,3;
 - 264 exact Laurent-monomial rational round trips on a subset of the lifts.

PASS. These are regressions for the explicit formulas, not a test of Beal, not a search for a smaller counterexample, and not a proof of the generic inverse obstruction by numerical evidence. The algebraic arguments above establish the formulas for arbitrary pairwise coprime exponents. No independent CAS/Node execution, no rational inverse branch on primitive solutions, no new signatures, no uniform upper bound, no full earlier-chain replay. Running Mac BNF untouched.

Reproduce: node beal-search/verifyAR02.mjs

## 7. AR03 — genuinely arithmetic state-dependent transforms

The main lesson is not that descent is impossible. It is that fixed rational inverse branches expressed through a,b,c cannot be forced generically just because the three roots are available, and weighted normalization cannot eliminate the ordinary gcd defect. The next research direction should act on the exponent-residue vector underlying D, potentially using the prime support to choose a transformation. A useful target is an operation that sends a hypothetical defect-one state to another defect-one state with strictly smaller H, or an invariant of the additive relation that gives a positive defect at at least one prime without assuming a height bound. Neither operation has been constructed. Avoid repeating rational parametrizations or treating the equivalent defect-one condition as a contradiction.

References: standard monomial maps on algebraic tori/character lattices (Cox, Little and Schenck, Toric Varieties, https://math.berkeley.edu/~bernd/gsm211.pdf); elementary CRT and the degree of compositions of rational maps. No priority claim, no peer review.
