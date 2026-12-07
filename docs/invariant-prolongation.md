# Stages 43–44 — sixth-order obstruction on the character-fixed slices

## Result and scope

Continue the full-sextic deformation study of stage 42. The invariant primitive real (2,2) line exists as a real line in the rank-five block whether or not it contains a rational vector. Let v be any nonzero real vector on this line and transport it flatly in a sufficiently small full polynomial deformation neighborhood.

For each of the 120 tangent monomials in the kernel of the first-order Hodge map, consider the deformation slice fixed by the kernel of its diagonal character. On each special fiber z=t^6=1331/8,125/27, the local Hodge scheme of v restricted to this five-dimensional slice has an isolated reduced point and scheme length five. This is obtained after analytic elimination of all four normal coordinates, not by holding those coordinates artificially at zero. Its reduced scalar period has a nonzero sixth-order coefficient, so the remaining first-derivative equation has order five.

This excludes nonconstant Hodge deformations inside these 120 character-fixed slices. It does NOT exclude arbitrary nonsymmetric deformations tangent to the monomial directions, does NOT bound the full local dimension below the stage-42 bound of 91, and does NOT prove absence of a rational Hodge vector at either base point. All claims use the previous residue and period-basis arguments, which still require independent mathematical review.

## 1. Scalar period and symmetry-fixed slice

Write F_t=sum x_i^6-6tP, P=product x_i, and eta_j=Res(P^j Omega/F_t^(j+1)). Set h_j=<v,eta_j>. The Hodge condition gives h_0=h_1=0 and h_2!=0.

For a polynomial deformation F_t+sum u_i m_i, the scalar period

    f(u)=<v_flat, Res(Omega/(F_t+sum u_i m_i))>

and all its first derivatives generate the local analytic Hodge equations: the residues of pole order at most two span F^3 in a small transverse slice, and a real class pairing to zero with F^3 has Hodge type (2,2). In these coordinates the Hessian is, up to a common nonzero factor, the bilinear pairing for multiplication by P^2 in the Jacobian ring. Its rank is 306 by stage 42.

Choose the tangent monomial a=(0,0,0,1,2,3) (exponent vectors, not residue characters). Its restricted character chi has order six. The annihilator of ker(chi) in the character group consists exactly of j*chi, j=0,...,5. The program checks the degree-six Jacobian basis explicitly: the dimensions of these six pieces are (1,1,1,1,1,0). Their common fixed slice is five-dimensional, with coordinates corresponding to

| Coordinate | Polynomial monomial | Character |
|---|---|---|
| e | P | 0 |
| u | x_3 x_4^2 x_5^3 | chi |
| b | x_3^2 x_4^4 | 2 chi |
| c | x_3^3 x_5^3 | 3 chi |
| d | x_3^4 x_4^2 | 4 chi |

The invariant monomial representative x_5^6 of the degree-six quotient is replaced by P, a valid basis change since x_5^6=tP in that quotient and t!=0. The polynomial slice is transverse and preserved by the finite diagonal group. The test verifies the fixed characters independently by enumerating the exponent group with the sixth exponent determined by minus the sum of the first five. In that enumeration the kernel contains 1296 elements; dividing out the six common scalar phases gives its effective projective order 216.

On the fixed slice all derivative equations for nonfixed directions vanish automatically by ker(chi)-invariance of the transported class and the scalar period. The induced cyclic symmetry of order six acts by the corresponding character powers on (u,b,c,d,e), up to a simultaneous inverse convention. The only tangent direction on this slice is u. The Hessian on the four normal variables (e,b,c,d) is nondegenerate: its quadratic term is

    h_2 e^2 + t^2 h_2 (2 b d+c^2).

There are no other quadratic terms because the character sum must be zero. Thus the analytic implicit function theorem uniquely solves the four normal critical equations for (e,b,c,d) as functions of u near zero. The solution is equivariant under the residual cyclic group, by uniqueness. Its Taylor expansions necessarily have the forms

    e=O(u^6),
    b=b2 u^2+O(u^8),
    c=c3 u^3+O(u^9),
    d=d4 u^4+O(u^10).

The invariant scalar period after substitution is a power series in u^6, with zero constant term. Since its coefficient linear in e vanishes and every other term containing e has weighted order at least 12, e does not affect the coefficient at order six. Consequently only the weight-six part in (u,b,c,d), with weights (1,2,3,4), is required. This is why the calculation must eliminate b and c first; checking only the straight line b=c=d=0 would not establish the asserted result.

## 2. Exact residue reduction through degree 36

For a degree-6k invariant monomial m with m_i>=6, the full Griffiths reduction is

    R(m,k)=t R(m+1-6e_i,k)+(m_i-5)/(6k) R(m-6e_i,k-1),

where R(m,k)=Res(x^m Omega/F_t^(k+1)), 1 denotes the all-ones vector, and e_i is a coordinate unit vector. For k<=4 the earlier invariant reduction applies. For k=5,6 the same recursion reduces to eta_5 and eta_6. These are computed in the five-element de Rham basis from the exact invariant Picard–Fuchs operator:

    theta(theta-1)(theta-2)(theta-3)(theta-4) f
        = t^6 (theta+1)^5 f,   theta=t*d/dt.

In ordinary derivatives this is

    (1-t^6) f^(5)=t*(f+31t f'+90t^2 f''+65t^3 f'''+15t^4 f'''').

Using d eta_j/dt=6(j+1) eta_(j+1), the code solves for eta_5 and differentiates this relation once to express eta_6. The test independently expands the theta operator and checks the resulting formula, and compares different valid reduction coordinates for selected invariant monomials of degree 36.

In all formulas below use

    X=t h_3/h_2, Y=t^2 h_4/h_2, z=t^6.

Normalize the scalar period by t^2 h_2. Expand the reciprocal of F_t+u*a+b*m_b+c*m_c+d*m_d in its Taylor series at the origin. A monomial in the deformation coordinates with multiplicities n_i and total ordinary degree k has coefficient (-1)^k k!/product(n_i!) times its reduced residue pairing. Keep exactly the nine terms of weighted degree six. The exact normalized polynomial is

    W = 2bd+c^2 -(3X+1)u^2 d -(6X+2)ubc -(X+2/3)b^3
        +(4X+6Y+61/72)u^2 b^2
        +(8X/3+4Y+61/108)u^3 c
        + L(z,X,Y) u^4 b + M(z,X,Y) u^6,

where

    L = (-468Xz+663X-864Yz+1944Y-86z+101)/(432(z-1)),

    M = (40176Xz^2-90162Xz+74556X
         +77760Yz^2-235440Yz+293760Y
         +7092z^2-14755z+9553)/(466560(z-1)^2).

The code derives these expressions by enumerating multiplicities, not by importing these displayed formulas as input.

The leading equations from partial_d W=0 and partial_c W=0 determine

    b2=(3X+1)/2,
    c3=9X^2/2+5X/3-2Y+47/216.

The dependence on d4 cancels identically after the first equation. Thus the sixth-order coefficient in the analytically reduced scalar period is exactly

    kappa(z,X,Y)=W(1,b2,c3,0).

It is a rational function of the two period ratios, with denominator dividing 466560(z-1)^2. No truncation of the normal elimination contributes any other term at this order: the next possible terms of b,c,d have weight higher by six, the invariant e has already been dealt with, and all other terms of the scalar period have weighted order at least 12.

## 3. Certified period ratios

Use the stage-36 rational Fermat-cycle basis and its interval Taylor continuation, with the same 80-step path in s=t/t_* (t_*>0, t_*^6=z), now retaining all five normalized jets J_j=f^(j)_s/j! at s=1. The implementation uses order 150, the existing outward integer intervals at scale 10^80, the exact gamma initial enclosures and the stage-36 tail estimate. The singularity-free disk majorant is four at every step. Rotate the last step back to the s-coordinate for all five derivatives.

The real kernel of the four rows Re J_0, Im J_0, Re J_1, Im J_1 is computed by the same signed-minor method as stage 36. It gives a real coefficient vector in the transported basis, normalized by a nonzero pivot. Here no rationality of the vector is assumed. Evaluating all five jet rows on that real coefficient vector encloses the scalar jets of the actual real Hodge line. In particular J_2 is separated from zero. By the derivative relation,

    X=J_3/(6 J_2), Y=J_4/(36 J_2).

Interval evaluation of the exact rational expression kappa yields the following outward-rounded bounds (real parts; full complex rectangles are emitted by the certificate):

| z | Re X | Re Y | Re kappa |
|---|---|---|---|
| 1331/8 | [-0.267227292,-0.267227271] | [0.054812755,0.054812761] | [-0.00017235,-0.00017216] |
| 125/27 | [-0.289045229460,-0.289045229459] | [0.079532078635,0.079532078636] | [-0.000641521,-0.000641520] |

In particular both coefficient enclosures exclude zero in the complex plane. Also both quadratic coefficients from stage 42 are nonzero: X!=0 and X+1/3!=0 give this because t,h_2 are nonzero. This last assertion is about the real Hodge line on these fibers, without an assumption of rationality. It identifies the both-nonzero support case of the stage-42 quadratic obstruction, not a new improved dimension bound.

## 4. Isolated symmetric germ and limits

After eliminating the four normal critical equations, the normalized scalar period is

    g(u)=kappa u^6+O(u^12),    kappa!=0.

The remaining derivative equation is g'(u)=0, by the chain rule and the vanishing normal derivatives. It equals a unit times u^5. The full Hodge equation also requires g(u)=0, but that is already in the local ideal (u^5). Thus the restricted analytic scheme is isomorphic to the germ defined by (u^5) in one variable; its length is five, and its reduced germ is the single base point. The original tangent dimension was one on this slice. Coordinate permutations transport the argument to all 120 tangent monomials; the corresponding slices can be taken to be the permuted polynomial slices.

The fixed-slice restriction is essential. A nonsymmetric arc whose first derivative is one of these monomials may acquire other tangent coordinates at higher order, and the coefficient calculation here does not control such terms. In particular it would be invalid to conclude that all 120 axes are absent from the full tangent cone or that the full Hodge locus is isolated. Even an isolated Hodge locus would not show the nonexistence of a rational class at its base point. There is no new comparison theorem between Betti and motivated/absolute classes, no unrestricted rationality result, and no new exact Hodge rank. The conditional rank bounds of earlier stages are unchanged.

## Reproduce

    python3 invariant_prolongation.py
    python3 -m unittest discover -s tests -p test_invariant_prolongation.py -v

Uses the prior invariant_deformations.py and invariant_periods.py, SymPy, and Python's exact integer and Fraction arithmetic. The tests check finite symbolic identities, character counts and numerical enclosures. The analytic consequences use the Hodge-equation description, analytic implicit function theorem and earlier certified period normalization; no independent mathematical referee or formal proof-assistant verification is claimed.
