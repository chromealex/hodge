# BSD — the mixed-height obstruction as a quadratic-form and branch-intersection test

Continuation of theory-rank-two-integral-heegner-division.md at 2a2bad7c. We separate two distinct causes of the remaining H6 condition and give a geometric interpretation of the mixed cubic coefficient, as well as an exact higher-order criterion from the Selmer matrix. No assertion of a general H6 nonvanishing theorem or of a complex rank-two converse is made.

## 1. Source scope and the remaining hypothesis

Miquel Calonge Fabregat, Elliptic units, derived Heegner classes and the p-adic Birch and Swinnerton-Dyer quotient of CM elliptic curves of rank two, arXiv:2611.09192v1, https://arxiv.org/html/2611.09192v1, actual HTML read at Hypotheses 5.1, section 5.2 equation (5.1), sections 5.6–5.7 including Theorem 5.9, and Remark 6.6. The last remark explicitly identifies H4 (relative class-number condition) and H6 (nonzero mixed coefficient) as not guaranteed in general. Theorem 5.9 still assumes H1, which includes complex analytic rank two. Its proof uses H6 when cancelling Q_2. We do not apply that theorem to a hypothetical analytic-rank-at-least-four curve. Instead the lemmas below apply to the separately stated, noncircular inputs of fa04de70 through 2a2bad7c.

Write W=E(F) tensor k, k=Q_p, with plus and minus dimensions 2 and 1, and use the height matrices
    H_c=diag(H,h), H_a=[[0,v],[v^t,0]]
where H is the two-by-two cyclotomic block OVER F, h is the one-dimensional block, and v is a two-dimensional column. This convention absorbs the factor 2 on base-field heights in the preprint. Assume det H and h nonzero. The cubic determinant is aX^3+bXY^2, with a=h det H nonzero and b=-v^t adj(H)v. H6 is b!=0, up to the nonzero normalization factors.

## 2. A quadratic-form simplification of H6

For a nonsingular binary symmetric matrix H over a field k of characteristic not two, its quadratic form is anisotropic if and only if -det H is not a square in k*. Indeed choose a vector of nonzero norm (one exists by polarization), and diagonalize with a basis of that vector and its orthogonal complement, giving diagonal entries A,B nonzero. An isotropic nonzero vector then exists exactly when -B/A is a square, equivalently -AB is a square; determinant changes under a basis change by a nonzero square. This criterion is unchanged by multiplying the entire height pairing by a nonzero scalar, because the dimension is two.

Let J=[[0,1],[-1,0]]. The vector q=Jv=(v_2,-v_1) satisfies q^t H q=v^t adj(H)v, by direct multiplication. Thus H6 fails in exactly one of two ways:
    v=0 (the mixed height pairing itself vanishes);
    v!=0 and its radical line in the plus space is cyclotomically isotropic.
If -det H is nonsquare, only the first failure is possible. This observation is independent of every complex L-value and of the choice of bases and height normalization. It does NOT prove v!=0 for some admissible F. An invertible H by itself does not imply anisotropy, and no global theorem about v as F varies follows from this binary test.

For the previously large genus-three specialization, use the actual earlier normalized input from theory-rank-two-converse-fine-line-determinant.md section 5, not the small curve E_210. The known lattice of two independent rational points has an integral normalized cyclotomic height matrix reducing at 13 to
    [[11,4],[4,4]].
Its determinant is 28=2 mod 13, a unit; the negative determinant is 11 mod 13, not among the nonzero squares {1,3,4,9,10,12}. Hence the normalized cyclotomic form on the two-dimensional Q_13-space is anisotropic. The same holds for the block over an auxiliary quadratic field, whose cyclotomic height on base points is twice the original form. Scaling by 2 does not change the binary discriminant squareclass. This is a deduction from the previously certified height input, not a new computation of the height or the primary Sha of that large specialization. An exact elementary JS check of all 168 nonzero vectors over F_13 found no isotropic vector. We did not compute an auxiliary-field mixed height vector; H6 for that specialization remains unproved. In particular no claim that the large curve has finite 13-primary Sha is made.

## 3. Geometric interpretation at augmentation

Let f in k[[X,Y]] satisfy f(0,Y)=0 and have initial homogeneous polynomial aX^3+bXY^2 with a!=0, as would follow from the earlier local main-conjecture comparison. The following is an elementary local theorem requiring only that polynomial information.

Write f=X*G. The formal Weierstrass preparation theorem applied in X over k[[Y]] gives
    f = u(X,Y)*X*(X^2+A(Y)*X+B(Y)),
where u is a unit with u(0,0)=a, and A(0)=B(0)=0. Comparing degrees <=2 in G gives
    A in Y^2 k[[Y]], B=(b/a)Y^2+O(Y^3).
In particular, the mixed coefficient b!=0 if and only if the residual degree-two factor meets X=0 with exact intersection multiplicity two, measured as the Y-adic order of B. If b=0 this multiplicity is strictly larger (or infinite if B is identically zero). When b!=0, the discriminant A^2-4B has order two and nonzero leading term -4b/a. Over k'=k(sqrt(-b/a)), its square root belongs to Y*k'[[Y]] by the formal unit square-root construction (characteristic zero). The two roots x_+(Y),x_-(Y) then satisfy
    x_±(Y)=±sqrt(-b/a)*Y+O(Y^2).
Thus the zero divisor of f consists formally of three distinct smooth pairwise transverse branches through the origin over k': X=0 and the two graphs X=x_±(Y). Conversely the case b=0 has triple tangent X=0; it cannot have these three pairwise transverse branches. This is a local geometric interpretation, not a claim that the two additional branches contain finite-order characters or that their zeros encode the complex rank of E.

Let f be the actual Rankin series, and assume its coefficient [X]f is, up to a unit, Howard's sesquilinear height series H_z(Y) of an actual compatible Heegner system z. If H_z(Y) is not identically zero, its order is even: H_z(Y)=H_z(-Y/(1+Y)), so the first nonzero homogeneous coefficient is fixed by multiplication by (-1)^ord. Hence ord_Y B is even, since [X]f=u(0,Y) B(Y). Under these hypotheses b=0 forces intersection multiplicity at least four, or infinite. This statement does not require the mixed height to be nonzero.

## 4. Higher-order contact and derived classes

For a minimal Selmer matrix Phi over k[[X,Y]] as in 0d2f8356, assume its determinant is proportional to f by a unit and that Phi_a=Phi(0,Y) has rank two over k((Y)). Over S=k[[Y]] choose invertible U,V such that
    U Phi_a V=diag(Y^e1,Y^e2,0), e1,e2>=1.
Units in the nonzero elementary divisors have been absorbed into U,V; both exponents are positive because Phi is minimal. Regard U,V as matrices independent of X over the plane, and let C(Y)=(U ([X]Phi) V)_(3,3). Expansion of the determinant to first order in X gives exactly
    [X]det Phi=det(UV)^(-1) * Y^(e1+e2) * C(Y).
Indeed the only nonzero cofactor of the diagonal anticyclotomic matrix is the last diagonal cofactor. Thus when [X]f is nonzero its order equals e1+e2+ord_Y C. This formula remains valid when B_a is zero or degenerate; no division by a determinant vanishing on the anticyclotomic line occurs.

If rank B_a=2, e1=e2=1 by the earlier normal form. The last column of V(0) spans the right kernel of B_a; the last row of U(0) spans the left kernel. In the compatible height bases B_a is symmetric, so these two kernels correspond to q and q^t up to nonzero scalars. Thus C(0) is nonzero exactly when q^t H_c q is nonzero. If rank B_a=2 and H6 fails, C(Y) has positive order (or is zero); the height symmetry above forces its finite order to be at least two. This explains a genuine higher-order degeneracy beyond the first anticyclotomic Bockstein even when the primitive line lifts.

Under the integral division theorem of 2a2bad7c, if z is divisible by Y^r and write z=Y^r w with base value D_r=w_0, the norm-compatible height identity gives
    H_z(Y)=Y^r (Y^iota)^r H_w(Y),
    Y^iota=-Y/(1+Y).
This uses Howard's compatible sesquilinear height, including the specialization of H_w at 0 to a nonzero fixed normalization times h_c(D_r,D_r). It is an extra height-control input, not deduced from abstract divisibility. Consequently ord_Y [X]f >=2r, with equality if and only if h_c(D_r,D_r)!=0. For a finite maximal division order r, exact augmentation saturation implies D_r!=0; the Bockstein comparison puts D_r in the radical of H_a. If rank B_a=2 and the plus cyclotomic form is anisotropic, D_r is on its nonisotropic plus line, so equality follows, and Section 3 (b!=0) forces r=1. Equivalently under the already stated matching analytic comparison, height compatibility and actual integral division, the first derived class is nonzero as soon as the mixed vector is nonzero in the anisotropic case. No independent proof of these global inputs is offered. In the isotropic case even nonzero D_r does not guarantee equality of the height order with 2r; a vanishing leading self-height is not a proof of vanishing of the class.

These formulas permit an exact higher-order diagnosis, but they do not prove that the branch multiplicity is two or that v is nonzero for arbitrary curves. A formal matrix with cubic X^3 or a nonzero isotropic vector is not an example of a genuine elliptic Selmer module with that behavior.

## 5. Handoff

- Verified H6 and its explicit lack of a general existence theorem in the actual November 2026 preprint, including equation (5.1), Theorem 5.9 and Remark 6.6.
- Proved the binary anisotropy criterion, eliminating the isotropic failure mode for the earlier large p=13 height certificate, conditional on that earlier input. Exact finite field replay passed; no new numerical height computation.
- Proved formal branch-transversality equivalence, exact first cyclotomic coefficient using anticyclotomic Smith exponents, and conditional higher-derived-height order identity. This is local algebra, not a theorem asserting H6 for the family.
- No new synthetic test file; the proof is algebraic, and the small finite field check was run directly. No full repository suite, actual mixed vector, auxiliary field, Heegner class, or complex derivative computed this stage.
- Remaining: find an admissible auxiliary field satisfying H4 and v!=0 (or directly certify H6), establish the remaining global comparison premises without H1, and, independently, a real/p-adic zero-transfer theorem. Anisotropy is a simplification of H6, not a general proof of it. No proof of BSD, no claim of novelty or priority.
