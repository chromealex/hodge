# HODGE — handoff, stages 65–66: rational spin period coordinates

Base: ad6817512aaeb60b4c24e03dbcffc7f5cd8d60bf.
Source: 0fdbd1df5dadbcacdae78aab3e997ff2e67faa12.
Interval pipeline: 425f85fc2203341dfa6309a84dd3f933c41e3554.

## 1. Scope

This stage explicitly identifies the rational orthogonal and spin coordinates in the transported Fermat-cycle basis of stage 36. It does not assume that the companion basis of stage 54 is the Fermat-cycle basis. The new formulas allow one to convert previously certified real Hodge-line ratios into certified complementary spin-plane projectors. No special-fiber rationality or quadratic-field exclusion of unrestricted height is claimed.

## 2. Determine the polarization from Fermat periods

Use the five rational primitive cycles delta_j (j=0,...,4) of stage 36, and let f(t) be the row of holomorphic periods on these cycles. Transport the intersection form H along the same Gauss–Manin path. The row pairing of two cohomology classes is therefore given, up to scale, by the inverse H^{-1}. At Fermat the rotation on the first coordinate acts on these cycles by the companion matrix of 1+x+x^2+x^3+x^4+x^5. Indeed its sixth power is the identity, the five distinct nontrivial sixth-root eigencharacters occur by the stage-36 period Vandermonde calculation, and the sum of the six translates vanishes. It is an isometry.

Put zeta=exp(pi*i/3), and define F_k=(zeta^(kj))_(j=0,...,4) for k=1,...,5. These independent rows are left eigenvectors of the rotation. Its invariance implies that F_k H^{-1} F_l^T is zero unless k+l=6. Symmetry leaves three unknown entries lambda_1,lambda_2,lambda_3 with lambda_5=lambda_1, lambda_4=lambda_2.

Write the holomorphic period row at Fermat as f(t)=sum_(n>=0) a_n F_(n+1) t^n, with the index interpreted mod 6 and the trivial character coefficient zero. The first five coefficients a_n from stage 36 are, up to the same scalar,

    a_n = w_n * 6^n * Gamma((n+1)/6)^6/n!,
    w=(1,-27,64,-27,1).

The gamma reflection formula gives the exact product ratios

    a0*a4 : a1*a3 : a2^2 = 1 : 108 : 384.

For example, after removing the common squared normalization and pi^6, these products are 3456,373248,1327104. The cohomological polarization vanishes on F^3 x F^3 for a weight-four structure, so f H^{-1} f^T=0 and f' H^{-1} (f')^T=0 identically. Comparing the t^4 coefficient in the first identity and t^2 coefficient in the second gives

    2 lambda1 + 216 lambda2 + 384 lambda3 = 0,
    648 lambda2 + 1536 lambda3 = 0.

Hence lambda1:lambda2:lambda3 = 64:-64/27:1. None is zero, and this determines the invariant symmetric form up to scale by the Fourier basis. One convenient integer normalization on the rational *cycle* coordinates is

    H = [[  2, -6, 15,-20, 15],
         [ -6,  2, -6, 15,-20],
         [ 15, -6,  2, -6, 15],
         [-20, 15, -6,  2, -6],
         [ 15,-20, 15, -6,  2]].

The code checks exactly in Q[zeta]/(zeta^2-zeta+1) that the five-by-five Fourier matrix gives F H^{-1} F^T antidiagonal with entries 6,-2/9,3/32,-2/9,6. It also checks rotation invariance. This is a determination of the form using the previously established periods and Hodge bilinear relations, not a numerical fit. It relies on the rational cycle and normalization arguments of stage 36; those still require independent review.

## 3. Rational Witt coordinates and spin norm

Choose columns u1=(0,1,1,-2,2), u2=(-3,-6,-5,4,1), and put U=(u1,u2). They span a totally isotropic plane for H. Let e consist of the first two standard coordinate columns, and put

    D=e*(U^T H e)^(-1),
    D'=D-U*(D^T H D)/2,
    n=(107,814,1431,1268,571)^T/534,
    C=(u1,u2,n,3*D'_2,3*D'_1).

Then C^T H C=3 Q0 and det C=-1/4, where Q0 has entries Q0[0,4]=Q0[4,0]=Q0[1,3]=Q0[3,1]=1, Q0[2,2]=2 and zeros elsewhere (zero-based indexing). These are checked by exact rational multiplication.

Use the same J and five trace-free symplectically self-adjoint matrices E_i as in stage 54. For a cycle vector c define

    T(c)=sum_i (C^(-1)c)_i E_i,
    d(c)=c^T H c/6.

The Clifford identity is

    T(c)^2=d(c) I4.

The source verifies it symbolically in five variables and verifies trace zero and J-self-adjointness. Thus the rational equivalence is in the actual transported period basis. It realizes an abstract spin Hodge structure; identification with the geometric W of stage 58 still relies on the comparison and possible choice of spin lift. The normalized primitive exterior-square Hodge structure and the self-adjoint plane criterion are independent of scalar twists.

## 4. Recover the holomorphic spin line

The holomorphic period row f and its derivative f' represent cohomology classes with coordinates H^{-1} f^T and H^{-1} (f')^T in the cycle basis under Poincare duality, up to the harmless common scalar. At a smooth finite fiber where the two classes span F^3 of the invariant block, their spin images are two independent rank-two square-zero matrices. To see the geometric linear algebra, in a symplectic Hodge basis of the rank-four spin structure, the primitive exterior square F^3 after the twist is generated by w_3 wedge w_2 and w_3 wedge w_1, where w_j is a vector of type (j,3-j). The bivectors represent the matrices (u v^T-v u^T)J. Each of the two independent bivectors has image equal to its kernel and is a decomposable bivector supported on a two-plane containing w_3. The two planes meet exactly in the line spanned by w_3. It follows that

    W^(3,0) = ker T(H^{-1} f^T) intersect ker T(H^{-1} (f')^T).

The derivative may be changed by adding a multiple of f or by multiplying by a nonzero scalar; the common kernel is unchanged. This works in the chosen abstract rational spin model without computing a basis of period solutions of a different fourth-order equation. The program supplies an exact algebraic-input implementation, not a numerically certified nullspace solver for arbitrary interval matrices.

## 5. Real line and complementary plane projectors

For the real Hodge-line vector c, d(c)>0 in the indicated normalization. Indeed the sign is fixed at Fermat where c=(1,0,1,0,1) and d=16; the real (2,2) polarization is nonzero and of fixed sign in the smooth connected variation. Alternatively use the eigenvalues on the two conjugate Hodge planes, as in stage 54. The two orthogonal plane projectors in the real spin model are

    P_plus=(I+T(c)/sqrt(d(c)))/2,
    P_minus=I-P_plus.

They are rank two and complementary; the sign of c only exchanges the two. The holomorphic spin line identifies which is the (3,0)+(0,3) plane. If c is rational, then d(c) is rational, and d square gives rational projectors, while d nonsquare gives a real quadratic conjugate pair. Conversely a pair of projectors of the rational or quadratic-conjugate kind yields a nonzero rational trace-free self-adjoint T as in stage 64, hence a rational Hodge line in the original cycle coordinates. This is the same unrestricted rationality problem, not an easier theorem proved by changing variables.

The interval pipeline calls the existing exact continuation and cofactor ratio routine from stage 36, then uses its outward-rounded interval arithmetic and the new rational matrices to enclose d and both projectors. It aborts if the positive norm is not certified. Every entry is formed by linear combinations, products, positive square root and division with interval denominators excluding zero. The resulting bounds are in a completely specified rational spin basis. They may be used for bounded denominator or field searches, but cannot exclude all rational or real quadratic fields. In particular the quadratic parameter field of r cannot be substituted for an unknown endomorphism field.

## 6. Verification and limitations

Independent exact SymPy computations were performed in a Python interpreter during this stage:
- reconstruction of H^{-1} from the prescribed Fourier pairings, and the rational Witt basis;
- Fourier pairing in the cyclotomic polynomial quotient;
- the square-zero rank-two matrices for the first two Fermat Fourier rows, and their one-dimensional common kernel;
- Fermat control c=(1,0,1,0,1): T(c)^2=16 I, and the recovered holomorphic spin line lies in the +4 eigenspace;
- the five-variable Clifford identity and symplectic self-adjointness;
- separate real quadratic control c=C*(1,0,0,0,2): T(c)^2=2 I, exact idempotent and conjugation exchanging the two projectors.

These computations passed. They were independent reconstructions of the core formulas, not execution of the complete newly committed module from a checkout. The new --special path was NOT executed in this session; no new numerical interval outputs, finite-height bounds, complete regression tests or remote CI are claimed.

Reproduce:

    python3 spin_period_coordinates.py
    python3 spin_period_coordinates.py --special

The first command checks the exact algebraic identities and Fermat controls. The second runs the existing certified period continuation at both special fibers and outputs interval projector matrices. Next: execute the full pipeline, verify all committed controls and compare the interval widths against certified rational and quadratic-field bounds. Consider a separate argument excluding the special-fiber Hodge groups; finite-height computation alone is insufficient. Conditional primitive Hodge rank bounds remain 1200..1201 and 1290..1291. No proof of the general Hodge conjecture or priority claim.
