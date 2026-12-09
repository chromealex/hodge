# BSD-STRING-17 — Jacobian identity and exclusion of the distinct-pencil triangle

Base 2a337cdf01d882d210bdffcae52ed0b15de6693e. This stage closes the triangle graph of three distinct genuinely quadratic pencils for DOMINANT solutions, using a holomorphic-form constraint in addition to parity. The path graph remains open. No construction of a nonzero CM correspondence, Sha closure or BSD proof.

## 1. Normal form and marked lines

Work over a finite extension of the modular function field over C sufficient to define the construction, extending to its algebraic closure k for plane geometry. Differentiation with respect to the nonconstant Legendre parameter t extends uniquely to that field in characteristic zero. The smooth modular generic fiber is the product of two Legendre elliptic curves, with v1²=m(x), v2²=m(y), m(s)=s(s-1)(s-t). Write the homogeneous modular branch polynomial M=X(X-Z)(X-tZ)Y(Y-Z)(Y-tZ).

Assume all three reduced plane-degree-two pencils are distinct, genuinely quadratic, and the smooth-marked-conic graph is a triangle, as defined in STRING-16. Label the shared smooth conics A,B,C; these are linearly independent (otherwise the spans coincide). A constant Möbius change of each CM coordinate, taking its two shared marked values to 0,infinity, puts the functions in form

    U1=a A/C, U2=b B/A, U3=c C/B, U1 U2 U3=kappa=abc.

Here a,b,c are nonzero elements of the modular field. The other two branch values r_i,s_i for each transformed coordinate are distinct nonzero finite constants in C. The CM invariant differential is a nonzero constant times dUi/sqrt(Ui(Ui-r_i)(Ui-s_i)), after the corresponding change in the square-root coordinate. This follows by the rational change of variables on the fixed elliptic curve, and a constant square root may be absorbed into the normalization.

Dominance on the total threefold forces kappa nonconstant, since otherwise the three Ui satisfy a nontrivial constant polynomial relation. It also forces the plane map phi=[A:B:C] dominant on the generic fiber: if its image has dimension ≤1, the three Ui have relative transcendence degree ≤1, and over the modular curve total transcendence degree ≤2. Thus J=det(d(A,B,C)/d(X,Y,Z)) is not identically zero by separability and Euler's homogeneous identity.

On the target plane with coordinates [A:B:C] treated as independent, the six remaining marked lines have equations

    a A-r1 C, a A-s1 C,
    b B-r2 A, b B-s2 A,
    c C-r3 B, c C-s3 B.

They are distinct and no three concurrent: two of the same pair meet at a coordinate point not on any other pair; one from each pair could meet only if kappa is a product of three of the fixed branch constants, contrary to its nonconstancy. Their pullbacks are six distinct marked conics, all singular: every smooth marked conic has already been paired with its unique neighbor in the triangle. Thus each is a pair of lines, possibly a double line. Denote their homogeneous product by F. Cancellation of shared smooth conics in the square class and the square identity of STRING-12 imply

    F=M H²

up to a nonzero constant in k, absorbed into H (a finite extension suffices). H is a homogeneous cubic: every factor of the squarefree M occurs with odd positive multiplicity in F, and every other irreducible factor with even multiplicity. In fact H is a product of three lines counted with multiplicity.

## 2. Differential identity J proportional to H

On Z=1, put omega_i=dUi/sqrt(Ui(Ui-r_i)(Ui-s_i)). The trace criterion of STRING-11, under dominance and the assumed square relation, gives a nonzero holomorphic 3-form on a smooth projective modular threefold over the finite modular base change. Up to nonzero constants and a nonzero scalar factor from a degree-four trace, it is the product differential omega1∧omega2∧omega3, whose rational expression has denominator in the modular threefold field after adjoining the finite base constants as needed. This uses the square identity, not a conjectural height transfer.

Logarithmic differentiation gives

    dU1∧dU2∧dU3 = kappa' dlog(A/C)∧dlog(B/A)∧dt.

In the last wedge only the relative x,y derivatives matter. Euler's identity gives

    drel log(A/C)∧drel log(B/A) = J/(2ABC) dx∧dy.

The square of the product of the three denominators is kappa F/(ABC)^2. Combining, the form is, up to a nonzero function of t only,

    (J/H) dt∧dx∧dy/(v1 v2).

Any global holomorphic 3-form on the modular threefold has a coefficient depending only on the base in this expression: over the smooth modular locus dt times the invariant relative volume trivializes the canonical line over a sufficiently small open base, and every regular function on a connected proper smooth abelian surface is constant. Equivalently this follows by restricting the canonical-bundle section to the generic fiber. Birational invariance permits a smooth projective model. Hence J/H is a nonzero element of k, and homogeneity gives J=lambda H in k[X,Y,Z], lambda≠0. We do not assume an isomorphism of motives or Tate conjecture.

## 3. Both infinity points are basepoints

Let V=[0:1:0] and W=[1:0:0], the common points of the three vertical and horizontal modular lines respectively. At either point P, mult_P M=3. If P were not a basepoint of phi, its image would be on at most two of the six target lines, since there are no triple intersections. Therefore at most two marked conics vanish at P, each of multiplicity at most two. The equality F=M H² forces mult_P F odd and ≥3, hence exactly 3, and H(P)≠0. One of the vanishing conics must have multiplicity two, so its target line's local defining equation pulls back with zero differential at P. Since that equation has nonzero differential in the target, phi has differential rank at most one there. This implies J(P)=0 (Euler identity and nonbasepoint local coordinates). Contradiction to J=lambda H. Thus both points are basepoints.

Each of the six marked conics then vanishes at both points, so mult_P F≥6. Parity forces ≥7, whence mult_P H≥2, and the same for J. The line Z=0 joining V and W divides the cubic H: otherwise its restriction to that line would have at least four zeros counted with multiplicity despite degree three. Since M has no Z factor, Z has positive even multiplicity in F.

The net contains a smooth conic, so its restriction to Z=0 is not identically zero as a net. All its forms vanish at V,W and consequently their restrictions are scalar multiples of XY. Hence phi contracts Z=0 to a single target point on its domain of definition. A marked conic contains Z exactly when its target line passes through that point. At most two do, since no three target lines concur; each contributes at most two copies of Z, and two distinct conics cannot both be proportional to Z². The positive even multiplicity of Z in F must therefore be exactly two. There are two possibilities: one double line Z², or two distinct marked conics each with a single Z factor. In both, H has Z multiplicity exactly one.

## 4. One marked double line Z² is impossible

If the net contains Z², choose it as one basis member; other basis quadrics have no X² or Y² terms because of V,W. Thus each is of form alpha XY+beta XZ+gamma YZ+delta Z². Their determinant of X,Y derivatives is divisible by Z (the terms proportional to XY cancel). Expanding the homogeneous Jacobian along the row of Z² now shows that J is divisible by Z². Basis change only scales J. This contradicts J=lambda H with mult_Z H=1.

## 5. Two distinct marked conics containing Z are impossible

Write them as Z L1, Z L2, neither Li proportional to Z. The remaining four marked conics are singular with no Z factor, yet each passes through V,W. Each must split into a line through V and a line through W: a single line containing both would be Z, and a double line could not pass through both without being Z². Their contribution to mult_P F at P=V,W is four, and the two Z Li give an additional two plus the count of Li passing through P. Parity forces that count to be exactly one at each point. No Li can pass through both, so after exchanging labels L1=X-alpha Z and L2=Y-beta Z up to scalars.

Thus besides two copies of Z, F consists of five vertical and five horizontal lines counted with multiplicity. Each of the three prescribed modular vertical lines has odd multiplicity, all other vertical lines even. The excess of two implies exactly one compensating vertical factor in H (possibly a prescribed line), and likewise exactly one horizontal factor. Hence H=constant*Z*(X-uZ)*(Y-vZ).

The net now contains Z(X-alpha Z), Z(Y-beta Z). A third basis member must have a nonzero XY coefficient, since otherwise all members divisible by Z, contradicting presence of smooth conics. Scale and subtract the first two basis members to obtain (X-alpha Z)(Y-beta Z)+delta Z². In shifted homogeneous coordinates X'=X-alpha Z, Y'=Y-beta Z its Jacobian is

    det d(ZX',ZY',X'Y'+delta Z²)/d(X',Y',Z)
      = 2Z(delta Z²-X'Y').

Since J proportional to H, the quadratic residual factor must split into one vertical and one horizontal line. Comparing coefficients of (X'-aZ)(Y'-bZ) with X'Y'-delta Z² forces a=b=delta=0. Thus the net is the standard quadratic Cremona net [ZX':ZY':X'Y'].

In these new target coordinates [D:E:G], the first two marked conics correspond to target lines D=0 and E=0. Each of the remaining four is a reduced pair of lines with nonzero coefficient nu of X'Y'; its equation is lambda ZX'+mu ZY'+nu X'Y'. This factors if and only if lambda*mu=0 (determinant of its doubled symmetric matrix is 2 lambda mu nu). Accordingly the corresponding target line passes through [1:0:0] or [0:1:0]. Each of these points already lies on one of the first two marked lines. No three marked target lines may concur, so at most one extra line can pass through either point. This allows at most two of the remaining four, a contradiction. This argument also verifies that the standard Cremona net cannot be a loophole.

## 6. Status and next task

The triangle case is rigorously excluded for the degree-at-most-two DOMINANT x-only ansatz. Bare parity solutions of differential rank below three are not excluded by this theorem. Together with STRING-12–16 this leaves precisely the distinct three-pencil path case at that degree. The path pencils are not automatically contained in one net, so the proof here does not establish their exclusion. No claim about general correspondences or higher-degree maps.

Next: investigate the path, preferably using the holomorphic-form/Jacobian constraint rather than repeating purely combinatorial parity. The standard Cremona net and its basepoints are classical (verified HTML source: *The geometry of rank drop in a class of face-splitting matrix products: Part II*, section 2.1, DOI 10.1515/advgeom-2024-0017, https://www.degruyterbrill.com/document/doi/10.1515/advgeom-2024-0017/html ; see definition and proof). Our specific application of the modular top-form identity to the two infinity points and triangle exclusion is a deduction, with priority unverified; no comprehensive priority audit or external referee review. The determinant and log-Jacobian identities are replayable by the accompanying SymPy script. No repo-wide tests, no actual nonzero correspondence, no new Sha closure. We also independently replayed the previous STRING-16 four symbolic identities and Hessian -4 in the local Python runtime.
