# HODGE — stages 257–258: spinor ruled surfaces and quadratic special-value obstruction

Base: d1e1edaae19c3f3200168472c8e7b970e12b6e4b.

Scope: reduce the degree-four Plucker obstruction of stage 256 over an explicitly specified candidate-dependent quadratic field. This is a geometric elimination theorem, not a special-value nonvanishing theorem. Retain the rational cycle and geometric monodromy assumptions of stages 250–256.

## 257. Rational Clifford model and the candidate norm

Use the dual five-space with coordinates l_j and quadratic form q(l)=6*l^t J^(-1)*l:
    q(l)=12*l0*l4 - 3*l1*l3 + l2^2.
Write S=exterior algebra of a two-space with basis (1,e1,e2,e1 wedge e2). Let E_i be exterior multiplication by e_i, I_i contraction by its dual, P parity on the exterior algebra. Define
    c(l)=l0 E1 + l1 E2 + l2 P - 3 l3 I2 + 12 l4 I1.
The exterior algebra identities imply c(l)^2=q(l)Id and the corresponding polarized anticommutator. The alternating form Omega on S given by Omega(1,e12)=Omega(e1,e2)=1, all other basis pairs zero except their skew partners, makes each c(l) self-adjoint. These are rational matrices.

For a nonzero spinor s, the image of l -> c(l)s lies in s^perp for Omega, by self-adjointness and alternation. Its kernel has dimension at least two, and the Clifford identities make this kernel totally isotropic. The Witt index is two, so the kernel has dimension exactly two. Conversely every maximal isotropic plane U of the dual five-space annihilates a unique spinor line. Indeed by Witt extension and the spin action it suffices to check U=span(e0,e1) in the dual coordinates, where the common kernel of E1,E2 is span(e12). Thus projective spinors parametrize all maximal isotropic planes over the algebraic closure.

For the row plane of (A,B) use its dual-coordinate image U=span(J A^t,J B^t). Its two vectors u,v are independent isotropic and orthogonal for q. The matrix T=c(u)c(v) has rank one, with image the corresponding spinor line, as follows again by Witt extension from E1 E2. It is skew-adjoint for Omega. Hence T Omega^(-1) is symmetric of rank one and proportional to s s^t. The product is linear in the ten W_ij because c(u)c(v) is half the commutator and J is fixed. Therefore every homogeneous polynomial of even degree 2m in the spinor coordinates pulls back (up to a nonzero scalar on each fiber) to a homogeneous degree-m polynomial in W, by pairing the variables of each monomial and using the entries of T Omega^(-1). A nonzero polynomial in s is nonzero on the bivector cone, since every projective spinor occurs. This gives the degree-two Veronese description without assuming any arithmetic spin-period comparison.

For a candidate coefficient vector b in K^5 (K=Q(zeta_6)) define l(lambda)=(b_j lambda^j) for lambda!=0. The Hodge equations of stage 250 imply that l(lambda) annihilates the original row plane at the physical lambda=t/R, hence is q-orthogonal to U. The Clifford anticommutator shows c(l(lambda)) preserves the spinor line. Conversely if it preserves that line then the anticommutator with c(u) for u in U implies q-orthogonality. Thus this condition is equivalent to the two period equations at the chosen lambda, before elimination.

A key simplification is
    q(l(lambda)) = lambda^4 Q_b,
    Q_b=12 b0 b4 -3 b1 b3+b2^2 in K.
For the rational Fourier coefficients of stage 130, Q_b is rational, because conjugate Fourier coordinates have rational products and the middle coefficient is rational. No square-root transcendence hypothesis is needed. Let L_b=K(sqrt(Q_b)) (L_b=K if Q_b=0). This extension has degree at most two, and depends on b.

## 258. A degree-at-most-four ruled surface in projective spinor space

Put D(lambda)=diag(lambda^3,lambda,lambda^2,1) in the displayed spinor basis. Directly from the weights of exterior multiplication and contraction,
    c(l(lambda)) D(lambda) = lambda^2 D(lambda) c(b).
If Q_b!=0, c(b) has eigenvalues +/-sqrt(Q_b), each with multiplicity two, because it squares to Q_b Id, has trace zero, and is diagonalizable. If Q_b=0 and b!=0, c(b) is square-zero of rank two: choose w with nonzero polarized pairing, so the anticommutator with c(w) makes every kernel vector an image vector. Hence image=kernel and its dimension is two. In all cases a candidate spinor belongs to D(lambda)E for one of the two eigenspaces (or the sole kernel in the zero case), with E a two-space defined over L_b.

For a fixed such E consider the Zariski closure Z_E of the union of projective lines P(D(lambda)E) for lambda in the multiplicative group. This is irreducible, defined over L_b, of dimension one or two. In the dimension-one case it is a line (the irreducible union contains a line), and admits a nonzero linear equation over L_b. In the surface case it is a hypersurface of degree at most four, for the following geometric reason.

The Grassmannian Plucker vector of D(lambda)E has coordinates proportional to lambda^(w_i+w_j) times the fixed Plucker coordinates of E, with weights {0,1,2,3}. The exponents lie between 1 and 5. Dividing by lambda gives a polynomial parametrization of degree at most four. The map extends to P^1 by cancelling common factors and homogenizing, and the extended incidence of its lines is projective, with image Z_E. For a general projective line M in P^3, intersection of M with a ruling line occurs precisely when their four basis vectors have zero determinant, linear in the ruling Plucker vector. The resulting polynomial in lambda, after common-factor cancellation, has degree at most four. It is not identically zero for general M (a fixed ruling is disjoint from a general line). Such an M misses the at-most-two limiting ruling lines at 0 and infinity, and does not coincide with any ruling. Each of its intersections with Z_E thus comes from some nonzero lambda, and any one lambda contributes at most one intersection point. In characteristic zero a general line meets a reduced irreducible surface transversely in its degree many distinct points. This proves deg Z_E<=4, without needing the ruling map to be generically one-to-one.

Choose a nonzero homogeneous defining polynomial over L_b of degree at most four (a linear equation in the line case). If the degree is odd, multiply by any nonzero linear form to obtain an even degree at most four. By the rank-one symmetric matrix construction of stage 257, this yields a nonzero polynomial in W of degree at most TWO over L_b, vanishing on the candidate spinor at the physical root. The nontriviality on the full bivector cone follows from surjectivity of the projective spinor parametrization and nonzero homogeneity. Consequently it is a strongly nontrivial relation relative to the stage-256 graph fiber, over L_b.

If Q_b is a square in K (including zero), this gives degree <=2 over the original fixed field K. Otherwise the product of the polynomial and its nontrivial coefficient conjugate is defined over K, has degree <=4, is nonzero on the geometrically integral cone, and vanishes at the candidate evaluation. Thus we recover the uniform degree-four bound over K; there is no unconditional reduction to degree two over K. The new quadratic criterion is over a field which can vary with the unknown rational vector. No uniform bound on its discriminant, and no implication that the degree-four resultant itself factors as ambient polynomials, is claimed.

## Consequences and limits

A pointwise theorem excluding extra degree-two relations over all quadratic extensions of K in the specialized Plucker values would exclude the remaining rational Hodge vectors, subject to the geometric normalization. A theorem over K alone suffices for the candidates with Q_b square in K. The proof does not provide either special-value theorem; it does not construct spin G-functions, use a p-adic comparison, or show that Q_b is always a square. Do not insert the variable field L_b into the fixed-field height theorem without checking its hypotheses and constants. Neither of the two original marked points has been resolved. No new arithmetic realization or general Hodge proof.

Audit: 435 exact integer checks executed in JS runtime, including self-adjointness, Clifford anticommutators, norm identity, the diagonal conjugation at three nonzero integer parameters, a rank-one model and the Plucker weight width. The node script reproduces the fixtures. The ruled-surface degree and specialization implications are mathematical arguments, not extrapolated from fixtures. No full regression, CI or external review.
