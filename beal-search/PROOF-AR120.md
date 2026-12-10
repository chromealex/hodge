# PROOF-AR120 — Complete explicit dyadic 2-descent images

## Scope and theorem
Use the genus-five Jacobian J/E of AR119, E=Q(X), X^3=5, epsilon=1-4X+2X^2, a=12/epsilon and C: y^2=x^11-3a^10. At each dyadic completion K of E, let d=[K:Q2] in {1,2}, and let F=K(rho), rho^11=2 epsilon^5, the totally ramified degree-eleven root field. Then the local x-theta image J(K)/2J(K) in F*/F*^2 is exactly the d*5-dimensional subspace spanned by the classes
    1+c*rho^r, r=13,15,17,19,21,
where c runs through the residue field's F2-basis, lifted as 1 for d=1 and 1,z for d=2, with z^2+z+1=0.
In particular, on the norm-square kernel, the complete local condition is that a class of even valuation, represented by a unit after removing the square of a uniformizer power, is a square modulo rho^12. No actual global localization matrix or class group of the degree-33 field has yet been obtained; the rank bound 1..7 and previous point/quadruple caps 98/97 are unchanged. This theorem concerns the specified Jacobian; the application to Beal retains earlier conditional dependencies.

## 1. Explicit squareclass coordinates
The two fields K are unramified over Q2 because the cubic discriminant is odd. The root field F has uniformizer rho, ramification index 11 and residue field k=F_(2^d). In terms of the monic model's root theta=a*alpha from AR119,
    alpha^11=epsilon/4, rho=2 alpha^5, rho^2=epsilon/alpha,
    theta=12/rho^2=6 epsilon^(-5) rho^9.
Also epsilon is 1 modulo 2 in both completions. The ring of integers has the power basis in rho over O_K by Eisenstein. Arithmetic modulo 8 in this basis suffices for all depths through 22, since 8 is a unit multiple of rho^33. After extracting valuation parity, a unit class can be represented in principal units, because every nonzero residue in k is a square; the implementation normalizes the residue using the square of its lift in the quadratic case.

Write U_r=1+rho^r O_F. For 1<=r<22, the leading term of the square of 1+b*rho^j has depth 2j when j<11, with coefficient b^2. Consequently every even depth r<22 can be eliminated by a square, with any leading coefficient. A square cannot have an odd first depth less than 22: if v(b)>=11 in the expression (1+b)^2=1+2b+b^2, the depth is at least 22, and otherwise it is even. At depth 22, the square of 1+b*rho^11 has coefficient b^2+b in k because 2/rho^11=epsilon^(-5) has residue 1. Its image is the trace-zero subspace. At depths >=23 all principal units are squares by Hensel (v_F(2)=11). This proves the unit-squareclass basis of 11*d+1 bits: at every odd depth 1,3,...,21 one bit per residue basis element, and the final absolute trace bit at depth 22. In particular at d=2 the terminal trace of a+b*z is b.
The implementation removes leading coefficients successively. At an odd depth it records bits and multiplies by the corresponding fixed representatives 1+c*rho^r, whose classes are their own inverses; at an even depth it multiplies by the square of 1+b*rho^(r/2), taking b to lift the unique residue square root. Because epsilon=1 mod2, extraction at depth r=11*q+i from the i-th power-basis coefficient divided by 2^q has precisely the desired residue. The terminal bit is the trace. All reductions preserve the squareclass after subtracting the recorded generators. The filtration argument proves uniqueness of this representation and therefore its additivity under multiplication. This is a proof of the coordinate system, not an assumption inferred from numeric examples.

## 2. Construct genuine local divisor classes
For each odd m in {1,3,5,7,9}, choose units u,h in O_K, using 1 and the simple residue lifts z,1+z for d=2. Let K'=K(v) with v^m=2u (for m=1, K'=K). The polynomial is Eisenstein and has degree m; it is totally ramified, and is disjoint from F because m is prime to eleven. Over F it still has degree m by the Newton polygon of T^m-2u, whose slope is -11/m. Put
    y=h^11 * v^(11(m-1)),
    c=3*(3/epsilon)^10 * u^(-20) * h^(-22),
    q=(1+c*v^(22-2m))^(1/11),
    x=h^2 * v^(2(m-1)) * q.
Since 22-2m>0, the quantity in parentheses is a principal unit, with a unique eleventh root in that group by Hensel (11 is odd). Direct expansion using v^m=2u proves
    x^11=y^2+3*(12/epsilon)^10.
This gives a point over K', not a claimed global algebraic point over E. Its pushforward [Q-infinity] to K is a rational divisor class, and the descent evaluation commutes with the norm. Its representative in F*/F*^2 is Norm_(FK'/F)(x-theta). Even if the point belongs to a proper subfield, pushforward with its field multiplicity is valid. The norm is computed as the determinant of multiplication by x-theta in the power basis 1,v,...,v^(m-1).

The valuation of x in the v-normalization is 2(m-1), while that of theta is 20m/11, strictly larger for m<11. Thus the valuation of the norm in F is 22(m-1), and division by 2^(2(m-1)), a square in F, produces a unit. The verifier performs this division on the determinant coefficients after computing modulo 2^(2(m-1)+3), obtaining exact residues modulo 8. It verifies coefficientwise divisibility before dividing. To compute q, the principal-unit exponent modulo 2^k in K' divides 2^(k+4): squaring a depth-r unit raises depth to at least min(2r,r+m), reaches depth >=m within four squarings for m<=9, and then increases by at least m per squaring. Raise the input principal unit to the inverse of 11 modulo 2^(k+4). Each finite calculation checks q^11 equals the input. All multiplications of integers are exact safe JavaScript arithmetic with intermediate reductions (maximum modulus is 2^20 in the higher-precision replay, products and short sums below 2^53).

## 3. Complete bases and parity-check certificate
Use bit position ((r-1)/2)*d+j for odd depth r and residue coordinate j, and bit position 11*d for the terminal trace. The verifier constructs and reduces the norm representatives from section 2. For d=1 the five independent masks in integer encoding are
    1024,512,256,640,1728.
For d=2 the ten are
    1048576,3145728,262144,524288,65536,131072,
    278528,573440,1331200,3727360.
These were obtained from five and 45 local construction records, respectively. Their rank is 5d; their supports are precisely within bits 6d,...,11d-1, and they span that entire subspace. Every vector is an actual local descent image by section 2. AR119 proves the full local image dimension is 5d, since J(K)[2]=0 (the root field is a field) and the multiplication-by-2 local index is 2^(5d). Thus these are bases of the entire image. No assumption on global rank is used.

The explicit unit membership equations are:
    bits 0,...,6d-1 equal zero,
    bit 11d equal zero.
The number of equations is 7 for d=1 and 13 for d=2 in the entire unit-squareclass space. The separate matrix verifier enumerated all 4096 and 8388608 unit bit vectors, respectively, and found exactly 32 and 1024 members; Gaussian elimination and direct enumeration of basis combinations agree. These larger equation counts are not new independent constraints on the norm kernel. Within the norm kernel the dimensions are still 5 and 10 for the local quotients, as in AR119.

Equivalently, on the norm-square kernel one need only require a square modulo rho^12 after removing an even valuation: such a unit has no odd bits below depth 12, by the coordinate elimination in section 1. All high odd bits are in the image and hence have square norm. The terminal line has nontrivial norm class: a generator is 1+c*rho^22=1+4*c*epsilon^10, a K-unit with nonzero terminal trace (take c=1 or z according to d). Its norm from F is its eleventh power, so is nontrivial modulo squares in K. The latter follows from the analogous depth-two trace criterion for an unramified dyadic field (v_K(2)=1). Therefore a norm-square class has terminal bit zero once its lower odd bits vanish. This proves the equivalent concise condition, including both directions.

## 4. Checks and independent field certificate
All 15 basis representatives were recomputed at one additional binary digit of precision; the normalized unit residues modulo 8 were identical. Multiplication tests for all pairs of basis elements verified XOR additivity. For the known global point x=a, the evaluation x-theta divided by (2/rho)^2 is 3*(rho^2/epsilon-1). Its computed masks are 1792 (d=1) and 4169728 (d=2), both in the constructed image. The terminal examples produce respectively bits 2048 and 4194304. These are checks of the explicit normalization, not independent full Selmer computations.
Independent AR119 GP field verification, Actions run 48525794422, job 149080041249, completed SUCCESS and returned AR119_FIELD_COMPLETE. The actual field log confirms discriminant and all prime decompositions at 2,3,5,11. The class job 149080197976 remains in progress at last observation; no S-class result or certification has been obtained.

## 5. Reproduction and limitations
The exact JS determinant, unit-root and squareclass arithmetic ran in the connector execution runtime, as did the full finite binary matrix enumeration and known-point checks. The archived standalone equivalent Node scripts were not separately executed via Node.
    node beal-search/verifyAR120.mjs
    node beal-search/verifyAR120-matrix.mjs
Results in ar120-dyadic.json and ar120-matrix.json; field log ar120-field-certified.log. All finite local images at bad places now have explicit descriptions (AR119/120). What remains is a certified global S-class basis and unit representatives, and their actual localization to these coordinates. No certified 2-class rank, no completed global Selmer matrix, no new rank bound or classification. In particular no assumption that the class job will finish or that its result is trivial. Classical local squareclass filtrations, determinant norms and local descent credited; priority of this particular complete local image computation is unresolved, no comprehensive novelty or independent review of all dependencies. Next: use the simple square-mod-rho^12 condition to implement global localization on certified S-unit and class representatives; then compute the Selmer kernel rather than guess its dimension.
