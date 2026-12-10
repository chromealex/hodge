# PROOF-AR118 — Bounded search for higher-degree rational Mumford divisors

## Scope and theorem
Use E=Q(X), X^3=5, epsilon=1-4X+2X^2, C: Y^2=(4 epsilon^(-1) U^11-1)/3, J=Jac(C), P=(1,-(X+2)/(X-2)). This stage changes priority from collective disk counts to actual rational divisor classes. The finite computations below classify reduced degree-two Mumford supports with monic u=U^2+aU+b and a,b in Z[X] with each coefficient in [-4,4], and reduced degree-three supports with u=U^3+aU^2+bU+c and coefficients in [-2,2]. Only (U-1)^2 occurs in the degree-two box; the associated reduced classes are +/-2[P-infinity]. No degree-three support occurs in its box. A separate bounded intersection test excludes new factors in two small families. None of these bounded tests determines the rank or classifies J(E). The previous point cap 98 and reduced primitive coefficient cap 97 are unchanged. No completed Beal family exclusion.

## 1. Necessary local and norm filters for Mumford supports
For a reduced affine divisor of degree m, its monic support u of degree m and interpolation polynomial v of degree less than m satisfy u divides v^2-F, where F=(4 epsilon^(-1) U^11-1)/3. In the coordinate ring E[U]/u this means F is a square. All searches restrict the coefficients of u to the stated integer boxes, but place no height bound on v. Since epsilon^(-1)=41+24X+14X^2, F has integral coefficients away from 3.

For each rational prime 7<=p<180 except 11 and every simple root z of X^3-5 modulo p, evaluate the coefficients in the degree-one completion of E. If the reduced u is squarefree, its quotient ring modulo p is a product of finite fields. A global square root v is integral in the corresponding finite etale algebra over the local integers because it is a root of the monic equation T^2-F; integrally closedness of the product of unramified integer rings follows from squarefree reduction of monic u. Thus its reduction is a square in every field factor. If u has repeated reduction, deliberately skip that component; no false rejection is made based on ramification. The checks include zero as a square.

For degree two, reduce F numerator to c+dU. If u splits with distinct roots, test F at both. If irreducible, test its norm c^2-a*c*d+b*d^2, since a finite-field element in F_(p^2) is a square iff its norm to F_p is a square (including zero); the denominator 3 contributes a square to that norm. For degree three, factor the squarefree residue polynomial and perform the exact Euler test in each factor F_(p^k), k<=3, by polynomial modular exponentiation.

Also a square in E[U]/u has a square determinant of multiplication; this applies even to the nonreduced algebra for repeated global roots. Compute the norm of F numerator by the determinant of multiplication in basis 1,U,...,U^(m-1) using exact integer arithmetic in Z[X]. Then take its E/Q norm, given by a^3+5b^3+25c^3-15abc for a+bX+cX^2. For m=2 the rational denominator 3^6 is a square, so the resulting integer numerator norm must be a nonnegative integer square. For m=3 the denominator 3^9 has squareclass 3, so three times the integer numerator norm must be a nonnegative integer square. These are necessary tests only; they do not prove existence of a square root.

## 2. Exhaustive finite box results and repeated supports
Degree two: 9^6=531441 monic polynomials, 21 pass every local check, all 21 pass the norm-square test. Exact factorization over E confirms every survivor is a repeated linear factor (U-r)^2; all 21 distinct roots are in E. Exact factorization over E of T^2-F(r) for each root shows that only r=1 admits an E-point. At r=1, F(1)=Y(P)^2 nonzero, and the two square roots lift uniquely modulo (U-1)^2 by the derivative 2Y(P) invertible in E. Their corresponding reduced classes are +/-2[P-infinity]. No new independent class.

Degree three: 5^9=1953125 monic polynomials, 175 pass local checks and six pass the integer norm-square test. Exact E-factorization gives the six supports
 (U-1)(U-X)^2,
 (U-1)U^2,
 (U-1)(U+X)^2,
 (U-1)(U+1-X)^2,
 (U-1)(U+1)^2,
 (U-1)(U+1+X)^2.
For each of the seven distinct linear roots, factor T^2-F(r) exactly over E. Only r=1 has an E-square root; every survivor contains another root, so no v can satisfy the congruence modulo u. This proves the claimed finite-box absence of degree-three supports. Degree-three supports outside this box, nonintegral support coefficients, and degrees four and five remain unclassified. Reduced divisors may have repeated support at a non-Weierstrass point; the proof does not simply discard them on the basis of repeated reduction.

## 3. Separate bounded intersection-factor search
For nonzero v(U)=a+bU with a,b in Z[X], all six integer coefficients in [-2,2], choose one sign representative of v and -v, since the intersection polynomial f=4 U^11-epsilon(1+3v^2) is unchanged. There are (5^6-1)/2=7812 polynomials counted with parameter multiplicity. For v(U)=Y(P)+(U-1)(b+cU) with b,c in the same box there are 15625 choices, and f has the known factor U-1. Divide it out exactly once before testing the degree-ten residual polynomial.

For every degree-one reduction as above, factor the fixed-leading-coefficient intersection polynomial (or its residual polynomial). Form the bitset of all attainable sums of degrees of its irreducible factors, retaining multiplicities. A factor over E of degree d reduces to a factor of the same degree: after making the polynomial monic, its coefficients are local integers and monic factors are integral over the local integers, which are integrally closed. Thus d must occur among the degree sums at every place. Any reducible polynomial of degree 10 or 11 has a proper factor of degree <=5. Intersect the possible degrees 1..5 across places. For both search families the intersection becomes empty for every parameter. All 23437 tests exclude reducibility of the corresponding full or residual polynomial. The known factor yields only P; the residual full-degree factor gives the opposite class by the divisor of the intersection function, not an independent divisor of small degree. This restricted function family is not a classification of all Mumford v.

## 4. Replay and limitations
The actual Python/SymPy scripts executed in this session: intersection at B=1 and B=2 (the larger run includes the smaller box for this purpose), quadratic at B=4, cubic at B=1 and B=2, and exact E-factorization of all surviving supports and all distinct roots. Counts in ar118-result.json refer to the three larger runs, not double-counting the smaller runs. Total distinct tested parameter records across the different methods is 2508003 (7812+15625+531441+1953125). The archived scripts reproduce the executed algorithms; the archive adds explicit count assertions, shares the cubic and quadratic field arithmetic in one module, and packages the final factorization audit. These packaged copies have not been independently executed after archiving. Reproduce:

    python3 beal-search/verifyAR118-intersections.py 2 > /tmp/ar118-intersections.json
    python3 beal-search/ar118_quadratic.py 4 > /tmp/ar118-quad.json
    python3 beal-search/verifyAR118-cubic.py 2 > /tmp/ar118-cubic.json
    python3 beal-search/verifyAR118-classify.py /tmp/ar118-quad.json /tmp/ar118-cubic.json

Only bounded families have been exhausted. No actual new rational class or improvement to 1<=rank J(E)<=7, and no global logarithm space, new empty disk, height bound, or complete family proof. The earlier conditional dependencies are unchanged. Mumford representation, local square testing, polynomial factorization and norms are standard tools. No novelty or priority claim for the method. Next pursue an independent rank upper bound (e.g. rigorously certified 2-descent on the degree-eleven model, including number-field class and local calculations) rather than assuming small-height searches imply rank one.
