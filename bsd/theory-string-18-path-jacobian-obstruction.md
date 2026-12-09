# BSD-STRING-18 — path Jacobian and the outer-basepoint obstruction

Base 8b7178e006ca489149e0de44b07b71e0710051f9. We derive a full Jacobian identity and local necessary conditions on the remaining distinct-three-pencil path. We do NOT close the path, construct a nonzero correspondence, or obtain new BSD arithmetic. The previous triangle exclusion is not extended by assumption.

## 1. Normal form

Use a finite extension K of the complex modular function field to define the pencils, coefficients and square roots of base scalars as necessary. Let k be its algebraic closure for geometric generic fiber arguments. The derivation d/dt on C(t) extends to K uniquely. The generic modular surface is the product of Legendre elliptic curves, v1²=m(x), v2²=m(y), m(z)=z(z-1)(z-t). Put M=X(X-Z)(X-tZ)Y(Y-Z)(Y-tZ).

In a path, the outer pencils share smooth conics A and B respectively with the middle pencil. The outer pencils have exactly one smooth marked member each, and the middle two (all smooth members must occur twice, with distinct spans sharing at most one). Make constant fractional-linear changes of the three target CM coordinates, mapping the shared outer member to infinity and the two middle members to zero and infinity, with orientation chosen so that

    u1=R/A, u2=B/A, u3=S/B.

Rescale the forms to absorb base-dependent nonzero factors; R,A,B,S are homogeneous quadratics with coefficients in K. The remaining finite branch values of u1 and u3 are three distinct constants r_i and s_i each; those of u2 are two distinct nonzero constants p_j. The CM forms in these coordinates are constant nonzero multiples of du1/sqrt(prod(u1-r_i)), du2/sqrt(u2 prod(u2-p_j)), and du3/sqrt(prod(u3-s_i)). No claim that these coordinate changes preserve the original equation literally.

The remaining eight marked conics are

    R-r_i A (i=1,2,3);
    B-p_j A (j=1,2);
    S-s_i B (i=1,2,3).

All are singular, possibly double lines in the middle pencil. They need not be distinct across pencils. Their product F has degree 16. The shared smooth conics cancel in the square class. The necessary parity identity gives

    F=M H²

up to a nonzero base scalar, absorbed into H after a finite extension. H is homogeneous of degree five and is a product of lines counted with multiplicity. Indeed every factor of the squarefree M occurs with odd positive multiplicity and every other irreducible factor has even multiplicity. This is a geometric generic identity. The assumption of total-threefold dominance is retained throughout.

## 2. The full path Jacobian

On the affine chart Z=1, denote the vector (A,R,B,S) by Q, and let N=det[Q,Q_x,Q_y,Q_t], with column order as written. Ordinary differentiation of ratios yields

    det d(u1,u2,u3)/d(x,y,t)=N/(A³ B).

For example replace u3 by u2*u3=S/A in the Jacobian and use the standard determinant for the three ratios R/A,B/A,S/A; the change multiplies the determinant by u2. Direct multiplication of the three squared denominators of the CM invariant forms gives F/(A^6 B²). Hence the pulled-back product volume form, as a form on the modular threefold after the square-class identification and a possible finite base change, is a nonzero constant times

    (N/H) dx∧dy∧dt/(v1*v2).

This is a nonzero holomorphic form by STRING-11: resolve the integral common-cover component, and use the trace of regular top forms and the fact that its pullback form is invariant over the base field of the cover. The trace is a nonzero degree multiple. By restriction to the smooth proper generic abelian surface, its coefficient relative to the invariant volume is constant on that fiber. Thus N/H belongs to K*.

Euler's relation for quadratics gives, at Z=1, det[Q_X,Q_Y,Q_Z,Q_t]=2N. By homogeneity, both sides of the following equality have degree five in the homogeneous variables:

    D=det d(A,R,B,S)/d(X,Y,Z,t)=lambda H, lambda in K*.

In particular D is not identically zero. This supplies an exact necessary relation, including the derivative with respect to the modular parameter. A parity identity alone, including STRING-16's degenerate example, is insufficient.

## 3. Local order lemma

Consider either of the fixed sections P=[0:1:0] or [1:0:0] of the generic plane over K. The multiplicity of M at P is exactly three. Suppose P is not a basepoint of the projective map phi=[A:R:B:S]. In a projective chart around P, choose a target coordinate nonzero there; divide all four forms by that coordinate. The eight marked conics are pullbacks of eight fixed target planes in P³, with linear equations as in Section 1. Each marked conic passing through P has vertical order n=1 or 2. The Jacobian of the three affine target coordinates in the two local plane coordinates and t is D times a unit at P (Euler's identity and division by a nonzero form give the usual affine ratio formula). Use a fixed source affine chart, with P at fixed coordinates (0,0). Differentiation in t preserves the ideal powers of (x,y); differentiation in x or y reduces the order by at most one. These statements also hold over K because the derivation acts on coefficients.

If k0≤3 target planes through the image are independent in their affine linear parts, use their equations as k0 of the three local target coordinates. Their pullback orders are n_i, counting indexed plane equations even if their pullback conics coincide. Then

    ord_P D >= sum(n_i-1) + 1_{k0=3}.

For k0=3 every term in the determinant differentiates one of the vanishing functions in t, giving the extra unit of order; for k0<3 use the weaker row bound. The fixedness of the plane equations and of the source section is important. By F=M H² the sum of orders of all the marked conics through P equals 3+2 ord_P H. If there are at most three such planes and they are independent, this is impossible: for k0=1 no sum is odd and >=3; for k0=2 the only possible sum is 3 with ord_P D>=1>0=ord_P H; for k0=3 the sums are 3 or 5, with ord_P D>=1 or 3 respectively, greater than ord_P H=0 or 1. This contradicts D=lambda H. The six allowed order tuples in these cases are enumerated by the check script.

## 4. Both modular infinity points must belong to outer base loci

Define B_left={A=R=0} and B_right={B=S=0}. Each is a transverse set of four points on its smooth shared conic: the three other distinct marked fibers are singular, hence the discriminant has three distinct zeros, so the complete quadrangle argument of STRING-15 applies. Each of the three singular members has order exactly one at each of its four basepoints.

Suppose P lies in neither B_left nor B_right. In particular P is not a basepoint of phi. If A(P),B(P) are both nonzero, at most one marked plane from each of the three groups passes through its image. Those that occur are independent: the equations R-rA, B-pA and S-sB define independent linear forms and, in the chart A!=0, independent affine linear parts. If exactly one of A(P),B(P) vanishes, no middle plane occurs, and the outer group with vanishing denominator contributes none since P is not in its base locus; the other outer group contributes at most one. If both vanish, R(P),S(P) must be nonzero, so only the two independent middle planes occur (their linear parts remain independent in a chart R!=0). In all cases Section 3 gives a contradiction or the order of F is already less than three. Thus

    {[0:1:0],[1:0:0]} subset B_left union B_right.

This is a necessary condition, not a proof of nonexistence of such basepoint configurations.

One additional restriction: if P is in B_left and B(P)!=0, the three left marked conics each have order one at P, no middle conic vanishes, and at most one right conic vanishes. If a right conic vanishes, parity forces its order to be two (sum 5). In the target chart B!=0 use three independent linear coordinates A/B, R/B and S/B-s_i; their orders at P are 1,1,2, respectively. Section 3 gives ord_P D>=2 while ord_P H=1. Hence no right conic vanishes. The three left chord lines through P are then exactly the three modular lines through P: each must occur in F by parity and there are no other local components. The same holds with left and right exchanged when A(P)!=0. The case where the other shared smooth conic also vanishes at P, including simultaneous basepoints, is not excluded by this argument.

## 5. Handoff, tests and scope

The remaining cases are placements of the two modular infinity points in the union of the two four-point base loci, with the extra chord-line constraint when the other shared conic is nonzero. We have not proved these placements impossible, and cannot say that the degree-two strategy is closed. Next check the shared-basepoint and cross-conic cases, or stop this restricted geometric ansatz if it produces no new arithmetic result; the entire route is still only an attempt to construct the auxiliary correspondence of STRING-09.

The accompanying Python/SymPy check was executed in the local runtime: two exact rational Jacobian/product identities and six local order cases passed. These checks do not prove existence of a dominant rational map, nor replace the geometric proof. No repository-wide tests. Standard trace of regular differentials and Euler's homogeneous identity are prior art; for a related explicit trace construction see *Differential Forms and Smoothness of Quotients by Reductive Groups*, Appendix A1.3, indexed excerpt at https://www.cambridge.org/core/services/aop-cambridge-core/content/view/CEA36048EA57A2C4C983A3F48B626BEF/S0010437X02000544a.pdf#page=18 (search excerpt only, not full PDF inspection). The specialized Jacobian and outer-basepoint deductions have unverified priority, no comprehensive novelty audit or independent review. No successful CM correspondence, no new Sha closure, no BSD proof.
