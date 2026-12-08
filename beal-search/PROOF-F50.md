# PROOF-F50 — uniform reduction to one symplectic Klein quartic

## Scope

Retain the F39/F44 hypotheses and exact normal form A=31^155 a^217, B=b^7, C=2^215 c^217, A+B+C=0, signed nonzero pairwise coprime terms. E[7] is globally isomorphic to E0[7], E0:y^2=x(x+1)(x+32). The third exponent r is arbitrary in the following reduction, provided these hypotheses already hold. Do not extrapolate the bounded support classification to unbounded p,q or other branches. No new tuple or directed pair is eliminated by F50.

## 1. Only the symplectic modular curve is needed

At 31 the minimal discriminant valuations are 2v31(A) for E and 2 for E0, as in F39. The normal form gives v31(A)=155+217v31(a)=1 mod7. By the Tate symplectic criterion used in F39, the global isomorphism has square Weil-pairing multiplier. Rescale it by a scalar in F7* whose square is the inverse multiplier to obtain a symplectic isomorphism. Consequently E defines a rational noncuspidal point of X_E0(7), the symplectic twist of the Klein quartic; there is no need to classify the anti-symplectic twist. This is stronger than merely matching projective Frobenius orders.

Shift X=x+11, Y=y in E0 to obtain Y^2=X^3-331X+2310. Fisher's 2016 paper, Theorem 3.1 (p.103), gives the explicit symplectic twist:
 F=-331x^4+16170x^3z+3x^2y^2-328683x^2z^2-13860xyz^2+3823050xz^3+2y^3z-993y^2z^2+219122yz^3-21344400z^4=0.
 This is a fixed smooth genus-three curve, independent of r,L and the bases. Smoothness is additionally certified by the unit gradient ideals in all three affine charts over F5. The rational point (0:1:0) exists, so an argument that the quartic has no rational points would be false.

## 2. Exact j-map and valuation restrictions

Use the covariants of Fisher, On families of n-congruent elliptic curves, section 3.1 and section 6.1 (published title On families of 7- and 11-congruent elliptic curves). Write M=Hess(F), H=-det(M)/54, C4=det([[M,grad H],[grad H^t,0]])/9, and C6=det([grad F;grad H;grad C4])/14. Their degrees are 6,14,21. The exact j-map is j=C4^3/(Psi H^7), with the constant Psi determined by the syzygy C4^3-C6^2=1728 Psi H^7 modulo F. The verifier computes the integer covariants, derives Psi=2^12*31^2 at (0:1:0), checks the symbolic identity by polynomial division over Q, and recovers j(E0)=979146657/3844 at that point. These formulas are published mathematical inputs, not inferred from a finite fit.

For the Frey curve, independent of normalization or quadratic twisting,
 j=256*(A^2+AC+C^2)^3/(A^2 B^2 C^2).
 Primitivity and the exact normal form imply v2(j)=8-2v2(C)<=-422 and v31(j)=-2v31(A)<=-310. Both are exactly -2 mod7. In particular j is finite and nonzero. Let (x,y,z) be primitive integral projective coordinates on F=0 for the Frey curve. H is nonzero and the integer C4 has nonnegative valuations. The j-map therefore implies
 7v2(H)=3v2(C4)-12-v2(j)>=410,
 7v31(H)=3v31(C4)-2-v31(j)>=308.
 Hence 2^59*31^44 divides H(x,y,z), with no assumption that the projective coordinates are small. Further v2(C4)=1 mod7 and v31(C4)=0 mod7 follow by reducing the identities modulo7. The tautological reference point, for which H=4, cannot be a point arising from the restricted normal form.

## 3. A rigorous model-dependent height obstruction

Let T=max(|x|,|y|,|z|) in these primitive coordinates. H is homogeneous of degree6 with sum of absolute coefficients S=1359061358413752. Since H is a nonzero multiple of D=2^59*31^44,
 D<=|H(x,y,z)|<=S*T^6.
 Exact integer comparison gives T>=236904986126. The verifier checks the strict inequality at T-1 and the weak inequality at T. This is an exclusion of all points below that height in this specific model, not an upper bound or a proof that no points above it exist. A coordinate minimization changes this numerical height bound and must recompute it. This result explains why an unstructured bounded point search on the raw model is not a credible global proof.

## 4. Global consequence and remaining arithmetic

Faltings implies X_E0(7)(Q) is finite. Thus the finite j-image contains all possible Frey j values for the F44 normal form. For any finite j, the equation j*u^2*(u+1)^2=256*(u^2+u+1)^3 has at most six rational solutions u=A/C. Primitivity determines signed A,C from a reduced rational ratio up to simultaneous sign; B is then fixed. Hence there are only finitely many primitive signed triples satisfying the exact normal form and the residual isomorphism, and only finitely many possible third prime exponents r because r must divide v2(C), which is a positive finite integer for each triple. This is non-effective finiteness, not an exclusion of any unbounded r. It does not prove Beal, and in fact the diagonal degree-seven equation was already of genus15; the advantage here is the explicit lower-genus modular curve.

A rigorous sufficient next step is a complete rational-point or j-image determination of this genus3 curve, followed by the necessary valuation test and exact rational-root/power tests in the finite image. A Mordell-Weil rank upper bound for its Jacobian, descent, and Chabauty/Mordell-Weil sieve when rank permits are natural tools. Neither rank nor completeness has been established here; a failed bounded search would not substitute for either. No claim that this particular curve is covered by the published classification for other twists.

## 5. Execution and dependencies

Executed verifyF50.py using Python/SymPy in the working environment. Exact symbolic syzygy, three smoothness charts, reference j and integer height inequalities all PASS. The verifier includes prior counts as carried metadata, not a replay of F49. No Sage/Magma rank or point computation was run. Mac BNF untouched. Still 551/552 directed pairs in the specified branch, 35 tuples and five third exponents in the bounded range. No full Beal signature proved.

References:
- F39 sections 1,3; F44 section 3; F48–F49 for carried counts.
- Tom Fisher, Visualizing elements of order 7 in the Tate–Shafarevich group of an elliptic curve, LMS J. Comput. Math. 19 (2016), 100–114, Theorem 3.1, DOI 10.1112/S1461157016000243. Formula verified against the page image.
- Tom Fisher, On families of 7- and 11-congruent elliptic curves, LMS J. Comput. Math. 17 (2014), 536–564, DOI 10.1112/S1461157014000059; preprint https://www.dpmms.cam.ac.uk/~taf1000/papers/highercongr.pdf, sections 3.1 and 6.1. The preprint text provides the covariant formulas; the screenshot endpoint for that preprint did not render.
- Faltings' finiteness theorem for curves of genus >1 over number fields.
