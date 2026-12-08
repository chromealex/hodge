# HODGE — stages 121–122: a local crystalline obstruction at the two ramified Fermat lifts

Base: a68748ffd56b45319f3e161bda8c45b8513250c1 (stage 120).

Scope. This stage leaves the singularity-length approach and gives a new local arithmetic exclusion, using the explicit crystalline Frobenius at the Fermat fiber and the convergent Taylor comparison at the two ramified lifts. We show, subject to the standard crystalline comparison, residue-system identification and the cited diagonal Frobenius formula, that the normalized primitive invariant p-adic representation has no nonzero vector fixed by an open subgroup of the LOCAL Galois group, at p=11 for z=1331/8 and at p=5 for z=125/27. This differs from the earlier global two-prime discriminant obstruction (stages 34–40,98–100). It needs no assumption of the Mumford–Tate conjecture, spin comparison, or full connected arithmetic SO(5). It still does NOT decide whether the complex Betti Hodge line contains a rational vector. That requires an additional comparison of a particular Betti class with its local p-adic realization.

## 1. Stage 121: good reduction and the Taylor comparison

Use the sextic family F_t=sum_(i=0)^5 x_i^6-6t product x_i. Choose

    p=11, t^2=11/2, z=1331/8;
    p=5,  t^2=5/3,  z=125/27.

In each case K=Q_p(t) is a ramified quadratic extension by Eisenstein's criterion (the denominator is a unit) and v_p(t)=1/2. The hypersurface over O_K has smooth Fermat reduction, since p does not divide 6. The diagonal invariant primitive projector is defined after an unramified extension containing the sixth roots of unity; its average is Galois-stable and commutes with the good-reduction comparison, as does the primitive projector. We use V for its rank-five summand, with Tate twist (2).

The crystalline realization D at the special fiber is over Q_p and is the primitive invariant part of H^4_cris of the Fermat sextic, twisted by (2). Let eta_j, j=0,...,4, denote the residue basis P^j Omega/F_0^(j+1) at the Fermat lift (P=product x_i), transported to D by the rational crystalline–de Rham comparison and with the compatible Tate convention. At t these same residue expressions, now with denominator F_t, define the de Rham frame. Each of these frames is a basis because the successive associated graded invariant Jacobian pieces are spanned by P^j. The filtration Fil^1 on the weight-zero object is spanned by eta_0(t), eta_1(t), and its orthogonal complement is Fil^0 by the algebraic polarization.

The rational comparison of Berthelot–Ogus identifies the de Rham cohomology of either smooth proper lift with the common crystalline cohomology after extending scalars. In this residue disk the change between the two lift evaluations is the horizontal Taylor isomorphism of the relative Gauss–Manin crystal. We explain the ramification point: the two evaluations of the smooth formal family over Z_p[[T]] at T=0 and T=t agree modulo the maximal ideal (t) of O_K. This ideal admits the compatible divided powers gamma_n(a)=a^n/n! for a in (t). Indeed v_p(a)>=1/2 and v_p(n!)<=n/(p-1), so v_p(gamma_n(a))>=n(1/2-1/(p-1)) tends to infinity for p>=5. Thus the divided powers are integral and topologically nilpotent, extend the canonical ones on p, and define the Taylor comparison on the common special-fiber crystal (at finite truncations, then in the limit). Applying the associated connection to the residue frame yields the convergent Taylor expressions below. This uses the standard compatibility of the rational good-reduction comparison with the Gauss–Manin connection and its crystalline Taylor stratification; no identification of integral lattices or comparison at a lift outside this disk is asserted. Extension from K to a finite local field L is by functorial base change.

Suppose that a nonzero vector in V_p is fixed by the absolute Galois group of some finite extension L/K. Write L_0 for its maximal unramified subfield and sigma for its Witt-vector Frobenius. The good-reduction crystalline comparison and its filtration compatibility give a nonzero vector w in D tensor L_0 satisfying

    phi(w)=w,   w in Fil^0(D tensor L).

This implication can also be seen from the inclusion of the trivial crystalline representation given by the fixed vector and functoriality of the filtered phi-module realization. No converse is needed. The polarization identifies w with a linear functional on D tensor L_0. Put h_j=<w,eta_j(0)> in L_0; nondegeneracy implies they are not all zero. The filtration condition requires the pairings with eta_0(t) and eta_1(t) to vanish.

In the Taylor comparison write f(T)=<w,eta_0(T)> for the horizontally transported functional. This is a p-adic analytic function near 0. The residue identity d eta_j/dT=6(j+1) eta_(j+1) gives f'(T)=6<w,eta_1(T)>. Its initial Taylor coefficients c_j=6^j h_j for 0<=j<=4 follow by repeated differentiation (the factorial cancels). The invariant equation, in the Fermat coordinate, is

    theta(theta-1)(theta-2)(theta-3)(theta-4) f
      = T^6 (theta+1)^5 f,   theta=T*d/dT.

This is the historical residue-system equation, independently reconciled with the reciprocal hypergeometric operator in stage 106. It gives c_5=0 and, for n>=6,

    c_n = ((n-5)^5/[n(n-1)(n-2)(n-3)(n-4)]) c_(n-6).

Thus the five independent normalized analytic solutions have the shape

    f(T)=sum_(j=0)^4 6^j h_j T^j A_j(T^6), A_j(0)=1,

where the series A_j have rational coefficients. We require an actual p-adic convergence/precision argument rather than a formal truncation. Expanding (theta+1)^5 in ordinary derivatives gives coefficients 1,31,90,65,15,1 multiplying T^i f^(i). Hence

    (1-T^6) f^(5)
      = T*(f+31T f'+90T^2 f''+65T^3 f'''+15T^4 f'''').

In the jet frame (f,...,f^(4)) this is a first-order linear system with coefficients in Z_p[[T]] for both primes. Initial jets for each normalized solution T^j A_j(T^6) are integral. Iteratively applying the connection gives integral derivatives at zero: each derivative and multiplication by an integral Taylor-coefficient matrix preserves integral Taylor coefficients before evaluation. Therefore the n-th coefficient has valuation >=-v_p(n!). The coefficient of T^(6r) in A_j, evaluated at T=t, has valuation at least

    3r - (j+6r)/(p-1), r>=1.

For p>=5 and j<=4 this is strictly positive and tends to infinity; since t^(6r) lies in Q_p it is at least one in integer valuation. Multiplying by the derivative factor j+6r preserves this estimate. In particular at the chosen t,

    A_j(t^6) = 1 mod p,
    B_j(t^6) = j mod p,
    B_j(Z)=j A_j(Z)+6Z A'_j(Z).

This also proves convergence of f and T f' on the disk of the required radius, in any finite L containing the coefficients h_j. There is no assumption of bounded height for those coefficients.

## 2. Stage 121: the filtration cuts out a single rational p-adic line

Put u=t^2 in Q_p. Since L_0 is unramified, t is not in L_0. The quadratic subfield L_0(t) of L has the automorphism t -> -t over L_0. Both equations f(t)=0 and t f'(t)=0 lie in that field: all series coefficients and h_j lie in L_0, and evaluation at t converges there. Apply the automorphism to obtain f(-t)=0 and (-t)f'(-t)=0. This does NOT assume that the full extension L is Galois. Separating the even and odd parts of these two equations gives independent systems on h1,h3 and on h0,h2,h4.

For the odd part divide by t and use the unknowns (h1,u h3). The two-by-two matrix has reduction modulo p

    [ 6    216 ]
    [ 6    648 ].

Its determinant 2592 is a unit at p=5 and p=11. Consequently h1=h3=0, exactly.

For the even part use the unknowns (h0,u h2,u^2 h4). The matrix over Z_p has reduction

    [ 1   36   1296 ]
    [ 0   72   5184 ].

It has rank two over Q_p since the first-two-column minor is a unit. Its kernel is a line over Q_p, and the vector with third component 1 has reduction (1296,-72,1). All three of these coordinates are nonzero modulo both primes. Thus a nonzero w satisfying the filtration constraint has h4!=0, h2!=0, both ratios h0/h4 and h2/h4 belong to Q_p, and necessarily

    h0/(u^2 h4) = 1296 mod p,
    h2/(u h4) = -72 mod p.

The ranks and residues are rigorous from the leading matrix and the Taylor tail bound, not a numerical evaluation of a candidate kernel. This one-dimensional candidate is a condition in the unramified crystalline coordinates; it is not the whole Fil^0 on the ramified de Rham fiber.

## 3. Stage 122: the Frobenius comparison gives a contradiction

At the Fermat fiber, crystalline Frobenius acts on eta_j by

    phi(eta_j) = lambda_j eta_(4-j),

because p=-1 mod 6 permutes the corresponding Fermat characters (j+1,...,j+1) to (5-j,...,5-j). The coefficients are in Q_p. We now compute the required normalized ratio lambda_0/(p^2 lambda_2) modulo p, with precise reference and tail control.

Reference: S. Pancratz and J. Tuitman, Improvements to the deformation method for counting points on smooth projective hypersurfaces, arXiv:1307.1250v2, Definition 4.1, Theorem 4.3, Propositions 4.5–4.6 and 4.10. The PDF at https://arxiv.org/pdf/1307.1250 was inspected at printed pp.15–16 and 19–20 (page images, zero-based indices 14,15,18,19). Their formula computes p^-1 F_p on H^5 of the complement in P^5. Via the residue isomorphism H^5(U)=H^4_prim(X)(-1), this is Frobenius on the primitive untwisted H^4. The extra twist (2) divides by p^2. The monomial tuple in their formula is (j,...,j), its partner is (4-j,...,4-j), the degree is six, all six diagonal coefficients are one, and their pole orders are k=j+1 and k'=5-j.

Specializing their formula, put a_j=(j+1)/6 and delta_j=(p(j+1)-(5-j))/6. This is an integer in [0,p-1]. Set m=pr+delta_j. The single-factor series and normalized Frobenius coefficient are

    S_j = sum_(r>=0) (a_j)_r
            * sum_(i=0)^r p^(r-i)/((m-pi)! i!),
    alpha_j=S_j^6,
    lambda_j = (-1)^(5-j) * (4-j)!/j! * p^(2-j) / alpha_j.

Here (a)_r denotes the rising factorial. The six factors in Definition 4.1 are identical, hence the sixth power. The formula is for geometric cohomological Frobenius as in the cited paper, not the inverse Dwork operator used internally in its proof. We checked the direction and the p^-1 normalization against the displayed Theorem 4.3. We only need one residue digit of S_j and the units of lambda_j/p^(2-j). All factorials j!, (4-j)! are units for both primes.

The grouped-summand precision bound in the proof of Proposition 4.10 (using its Propositions 4.5–4.6) permits truncating at

    m <= ceil(p^2/(p-1)*(N+log_p(N+3)+4))-1

for accuracy mod p^N. We use N=1 and the larger integer cutoff m<=100; log_p(4)<1 and 6p^2/(p-1)<100 for p=5,11. The proof bounds the grouped summands individually, so the truncation computes S_j itself to the required precision, not only the sixth power. The sums are evaluated as exact rational numbers, including any cancellation inside each inner sum. Reduction modulo p is performed only after reducing the rational denominator to a unit; no illegal inversion of p is used. The result is a unit in every case checked.

The independent BigInt audit gives the following residues for the needed j:

| p | S_0 mod p | S_2 mod p | lambda_0/p^2 mod p | lambda_2 mod p | lambda_0/(p^2 lambda_2) mod p |
|---|---:|---:|---:|---:|---:|
| 5 | 1 | 3 | 1 | 1 | 1 |
| 11 | 1 | 10 | 9 | 10 | 2 |

The output also includes j=1,3,4, but the argument requires only j=0,2. It uses no numerical archimedean periods or search for rational vectors.

Now the Tate-normalized polarization is phi-compatible, and w is phi-fixed. Therefore

    sigma(h_j) = <phi(w),phi(eta_j)> = lambda_j h_(4-j).

Since h2/h4 is a nonzero element of Q_p, the j=2 equation implies sigma(h4)/h4=lambda_2. The ratio h0/h4 also belongs to Q_p, so the j=0 equation forces

    lambda_0/lambda_2 = h0/h4.

Combine with the filtration congruence to obtain

    lambda_0/(p^2 lambda_2) = 1296*(u/p)^2 mod p.

The right side equals 1296/9=4 mod 5 and 1296/4=5 mod 11, whereas the explicitly computed left side equals 1 mod 5 and 2 mod 11. Both are contradictions. This proves the claimed local obstruction:

    V_5^(G_L)=0 for every finite L/Q_5(sqrt(5/3)), at z=125/27;
    V_11^(G_L)=0 for every finite L/Q_11(sqrt(11/2)), at z=1331/8.

The conclusion uses the filtered phi-module of the actual ramified lift, not simply the Frobenius polynomial of the Fermat special fiber, whose potentially Tate behavior alone would be insufficient. Since we allow every finite extension of K, the obstruction also applies to the geometric invariant representation of the rational z-model at the indicated place, after passing to any common field defining the isomorphism with X_t.

## 4. Precise relation to the remaining Betti Hodge problem

The local theorem implies a concrete incompatibility: a nonzero vector from the p-adic etale realization cannot simultaneously be the p-adic comparison image of an algebraic de Rham vector defined over a finite extension and satisfy the corresponding fixed-vector equality. To spell this out, if w_dR is defined over a finite local extension L and its image under the p-adic de Rham comparison belongs to V_p tensor 1 (rather than to V_p tensor B_dR with arbitrary period coefficients), Galois equivariance implies that vector is fixed by G_L. The local theorem excludes it. This is a local statement about an exact comparison of vectors; it does not assert that every de Rham class has that property.

Even if a rational Betti Hodge vector has algebraic complex de Rham coordinates, the complex de Rham–Betti comparison does not imply equality of that vector's p-adic realization with the algebraic de Rham vector under the p-adic comparison. Such a compatibility is extra data, not a consequence of the definitions of a de Rham representation or of Fil^0. In particular, a general crystalline representation is not a representation with every vector Galois fixed.

We reviewed the available de Rham–Betti literature. Kreutz–Shen–Vial, arXiv:2206.08618, studies the conjecture and proves results for products of elliptic curves and certain hyper-Kahler situations; it does not automatically apply to this weight-four rank-five motive with a weight-three parabolic spin realization. Tang, Cycles in the de Rham cohomology of abelian varieties over number fields, Compos. Math. 154 (2018), DOI 10.1112/S0010437X17007679, concerns absolute Tate cycles in abelian varieties. A recent preprint S. Chen, The Mumford–Tate conjecture implies the Ogus conjecture over number fields (arXiv:2612.00182, abstract inspected via indexed text), is in the abelian-type setting and assumes the relevant Mumford–Tate comparison. None of these statements supplies the needed pointwise comparison for our sextic invariant block. The ordinary Hodge conjecture, de Rham–Betti conjecture, and Ogus's absolute Tate conjecture are distinct assertions. We have not proved any new comparison between them.

Thus the new local exclusion is stronger in locality than the earlier arithmetic exclusion, and provides a concrete obstruction for any proposed bridge using p-adic equality of vectors at these places. It is not a proof of ordinary Betti irrationality or of the Hodge conjecture. The two invariant ordinary rational Hodge ranks remain 0 or 1. A solution still needs an independent reason that a hypothetical rational Hodge vector must obey the specific local comparison above, or another pointwise theorem. No such reason is assumed.

## Verification and references

- The explicit Frobenius formula and grouped-sum error estimate were checked against the primary PDF page images described in section 3.
- For good-reduction crystalline comparison and filtration compatibility, see O. Brinon, Filtered (phi,N)-modules and semi-stable representations, introduction, https://www.math.u-bordeaux.fr/~obrinon/publications/pst.pdf ; also the rational Berthelot–Ogus comparison discussed in Abhinandan–Youcis, arXiv:2507.17631. We use the standard rational comparison with the crystal's Taylor stratification; no integral comparison theorem in arbitrary ramification is claimed.
- The Picard–Fuchs identification is the previous residue calculation (stages 23–24,44,106); the ordinary expansion, parity matrix determinants, cutoff inequalities and rational Frobenius sums are checked by audit/stage122-local-crystalline.mjs. The same function was executed in the JS tool runtime with PASS for both primes. No full crystalline cohomology package or etale representation computation was run, no historical regression/CI was run, and the external comparison proofs were not independently audited. The proof is written explicitly for review; no claim of novelty or external referee approval.

Reproduce: node audit/stage122-local-crystalline.mjs

Files: this handoff, the exact finite audit and README summary.
