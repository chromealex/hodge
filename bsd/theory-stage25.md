# BSD theory stage 25 — executed nested trace on a two-prime conductor and actual E10011 coordinate polynomials

## Status

Continue theory-stage24.md at 3e15abd5. We construct a degree-48 unramified coordinate ring for E_21, embed its degree-eight subring, and evaluate all three weighted critical interpolation residues at two precisions. Each seed trace is checked three ways: nested relative trace, direct Frobenius sum, and algebraic trace from Newton sums. On the actual unresolved E_10011 we compute the complete monic division polynomials and algebraic trace bases for the conductor primes 3, 47, 71 at both working precisions. We have therefore constructed explicit equations for the target component coordinate algebras, not only counted their dimensions. We have NOT evaluated the full mixed conductor trace on E_10011, factored its 71-division polynomial explicitly, or proved a new rank equality.

The initial development attempt stopped at a JavaScript syntax error (unparenthesized unary minus before an exponent). That attempt was not counted as a test. The corrected scripts were executed before upload; all assertions in the recorded reports passed. Mac replay remains pending.

## 1. Two-prime control and exact ring construction

Take n=21, p=5, and E_n:y^2=x^3-n^2*x. The twist has Frobenius sign +1 at 5. Use i=2 mod 5 and primary Frobenius pi=-1-2i. We retain the stage22–24 critical-value convention for (k,l)=(17,0),(13,4),(9,8). The source is Bannai–Kobayashi, Algebraic theta functions and the p-adic interpolation of Eisenstein-Kronecker numbers, Duke Math. J. 153 (2010), 229–295, arXiv:math/0610163v4, https://arxiv.org/pdf/math/0610163 . Theorem 3.11 and its proof on printed pp.44–45 were visually rechecked this stage; the unramified Gauss factor is 1 and both local Euler factors must be accounted for. The algebraic derivative and distribution conventions are inherited from stages23–24.

Use division polynomials with psi_2=2y, psi_3=3x^4-6n^2*x^2-n^4, and psi_4=4y*f, where f=x^6-5n^2*x^4-5n^4*x^2+n^6. Then

    psi_5=32*(x^3-n^2*x)^2*f-psi_3^3
    psi_7=psi_5*psi_3^3-128*(x^3-n^2*x)^2*f^3.

Construct the ring at working modulus M=5^s by adjoining x with the monic polynomial psi_7/7 of degree 24, then y with y^2=x^3-n^2*x. Its degree over the scalar ring is 48. We check the actual Rabin irreducibility criterion modulo 5 for the degree-24 polynomial: x^(5^24)=x, with both gcd tests at exponents 5^12 and 5^8 equal to one. The y^2 equation is irreducible over the degree-24 base: y^(5^24)=-y modulo 5, with y nonzero, establishes that its defining element is nonsquare. Thus this really is an unramified field reduction and finite free unramified ring at the working precisions, not a product mistakenly treated as a field. Inversion uses the norm a^2-b^2*(x^3-n^2*x) for an element a+b*y, the polynomial Euclidean algorithm mod 5 and Newton lifting. Every inversion is checked.

The point P_7=(x,y) has order seven. Compute P_7^F=[pi]P_7 by the exact group law and verify both its coordinates modulo 5 against fifth powers, as well as preservation of the monic division polynomial and curve equation at working precision. Substitution of these coordinates into the basis 1,x,...,x^23,y,xy,...,x^23*y defines the lifted Frobenius sigma. The script constructs its linear matrix explicitly and checks sigma^48=1 on both generators. It does NOT use naive fifth powers modulo higher powers of 5 as Frobenius lifts.

## 2. Embedded degree-eight base and genuine relative traces

The field of the 3-torsion component has degree eight; it is contained in the degree-48 ring. Construct fixed elements by the sum of sigma^(8j) for j=0,...,5. Since 6 is a 5-unit this map is onto the invariant ring. Find a fixed element which is not fixed by sigma^4 modulo 5, and a nonsquare in that subfield. Construct square roots by Tonelli–Shanks over its residue field of size 5^8 followed by Newton lifting, checking fixedness and the full squared equality. This gives sqrt(3), a root x_3 of the 3-division equation, and y_3. Verify P_3=(x_3,y_3) has order three, [i]P_3 is independent, and sigma(P_3)=[pi]P_3 at working precision.

The degree-eight subring is represented implicitly by invariants inside the degree-48 ring. We do not claim to have implemented a general relative-polynomial-basis constructor yet. We do implement the actual two-level trace, using sigma^8 for the degree-six relative extension and sigma for the degree-eight base:

    T_rel(a)=sum_{j=0}^5 sigma^(8j)(a)
    T_base(b)=sum_{j=0}^7 sigma^j(b).

Check sigma^8(T_rel(a))=T_rel(a), and independently sum all 48 Frobenius conjugates. For an independent check let the monic x-polynomial be F(T)=T^24+c_1*T^23+...+c_24. If s_j is its j-th Newton sum, then

    Tr(a+b*y)=2*sum_{j=0}^23 a_j*s_j.

The y part has trace zero by the quadratic involution, and Newton identities compute the x trace without conjugate evaluation. This formula remains valid modulo 5^s since the algebra is finite free and separable modulo 5. It is also valid for an etale product when one needs the trace of the full coordinate algebra. Agreement is tested for every actual EK seed value.

## 3. Weighted full conductor calculation

Use the primitive 2-component P_2=(ni,n*sqrt(n)*(1-i)), with sqrt(n)=1 mod 5 lifted exactly. Fix the 7-component P_7. Frobenius has order 48 in the group of nonzero Gaussian classes mod 7 and order 8 mod 3; the simultaneous norm-character value of pi at 3 and 7 is +1. Thus the 48 Frobenius conjugates of each seed with fixed 7-component and varying nonzero 3-component cover 384 distinct conductor unit representatives, the full (9-1)*(49-1) set. The finite weight is the sign of a^2+b^2 mod 3 on the seed, since its 7-component is fixed at one. This is the same primary-unit and norm-character convention as stage24.

For each of eight seeds form P=P_2+P_7+[a+bi]P_3. Verify exact order 84 with the prime-divisor checks. Evaluate F1 using the binary slope-accumulation formula, and the scaled mixed derivatives from stage24. Use working moduli 3125 and 15625 for output mod 125 and 625. Test all required divisibilities before dividing out the two extra 5-adic digits. Independently check Frobenius equivariance by recomputing the three EK derivatives at the actual point [pi]P for one seed. Check the stage24 distribution identity summing over the entire 3-subgroup with fixed P_2+P_7, including the zero point.

The full interpolation value in this convention is the weighted sum S times (8*n^2)^l and the two Euler factors. At this prime the first factor is 1 at the two output precisions (k-1>=8); the second is 1-pi^l/pibar^k. The relative trace evaluation and the independent Newton trace give the same residues:

| weight | S mod 125 | V mod 125 | S mod 625 | V mod 625 |
|---|---:|---:|---:|---:|
| (17,0) | 5 | 20 | 380 | 20 |
| (13,4) | 110 | 35 | 235 | 410 |
| (9,8) | 0 | 0 | 0 | 0 |

All three V are zero mod 5, and the first two are not divisible by 25. This is consistent with the odd-sign control and is NOT a rank-two quadratic certificate. Zero at finite precision is not asserted to mean exact zero. The normalization is the same algebraic interpolation convention as stages22–24, not an external independent implementation of Katz's measure. Changing the primitive conductor generator may multiply all these same-total-weight values by a common unit; the selected generators are explicit in the script.

Executed: 24 nested-trace comparisons, 24 independent Newton trace comparisons, three distribution checks, and three pointwise Frobenius EK checks at each of two precisions; all pass. The full arithmetic represents 384 conductor classes per precision, but only eight seed point evaluations (plus auxiliary verification points) are needed before traces. The direct conjugate trace uses linear ring substitutions, not repeated elliptic derivative evaluation.

## 4. Actual target E_10011: explicit large-degree equations and trace functionals

The separate target runner constructs the normalized division polynomials A_j with A_j=psi_j for odd j, A_j=psi_j/(2y) for even j. It uses the standard division-polynomial recurrences, with (2y)^4=16*(x^3-n^2*x)^2 inserted on the even-factor side of the odd recurrence. Coefficients are reduced after each convolution; n^4 and n^6 are formed modularly, not by unsafe large Number exponentiation. The runner checks degree and leading coefficient of every recursively constructed non-base polynomial. The two working precisions agree under reduction.

The actual E_10011 monic x-polynomials for primes 3,47,71 and their full coordinate-algebra trace bases (twice the Newton sums, with zero trace on every y-basis element) are saved in theory-stage25-target.json. The script independently checks the first up to twelve nonconstant Newton sums using the formal logarithmic derivative of the reciprocal polynomial. The trace bases at both precisions agree under reduction.

Frobenius orders are independently recomputed by exact Gaussian arithmetic mod q, checking that the unique power of pi equaling -1 is at half its order. By the standard ordinary CM Frobenius action (already used in stages23–24), the x-coordinates are indexed by nonzero classes modulo +/-1 and have orbit length ord(pi)/2. Since n=1 mod5 and each q is inert in Q(i), the residual q-torsion is one-dimensional over F_(q^2) and pi acts by multiplication. Thus the predicted factor degrees and counts, derived from that theorem and checked finite group orders, are as follows:

| q | degree of x polynomial | irreducible x factor degree | factor count | full point algebra degree |
|---|---:|---:|---:|---:|
| 3 | 4 | 4 | 1 | 8 |
| 47 | 1104 | 1104 | 1 | 2208 |
| 71 | 2520 | 180 | 14 | 5040 |

The degree-1104 polynomial plus its y-equation defines the target degree-2208 unramified component ring. The 71-coordinate algebra splits into fourteen components of degree 360; the actual degree-180 factors have NOT been isolated yet. These counts use the CM action, not an executed large-degree Rabin test or explicit factorization. The saved trace basis for 71 is for the full product algebra, not for any single component. No inversion, torsion point addition, or mixed EK calculation in the degree-2208 target ring has been executed in this stage. This is a concrete improvement over the abstract dimension counts of stage24, but the main target calculation remains open.

The total raw coefficient count per precision is 3631 (including leading coefficients), and the number of saved x-trace-basis entries is 3628. Newton sums allow a linear-cost final absolute trace in the coefficient-vector length once the basis is built. They do NOT make multiplication, inversion or construction of the required point expressions linear-cost. In the actual target compositum, the next engineering tasks are to isolate a degree-180 factor, construct the degree-15 relative extension over degree 2208 with the degree-24 intersection correctly matched, and exploit fast polynomial arithmetic and the trace functional. No direct full enumeration of 89,026,560 conductor points has been run.

## 5. Reproduction

    node bsd/theory-stage25-check.mjs
    node bsd/theory-stage25-target.mjs

Both scripts execute their calculations and compare against their saved JSON. Tests ran in isolated JavaScript; standalone Mac replay remains pending. The target values, anisotropic initial form for a genuinely unresolved curve, global Kummer origin, and general BSD remain unproved. No novelty or priority claim is made.
