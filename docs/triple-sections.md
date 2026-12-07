# Stages 11–12: three-coordinate hyperplanes and nodal rank

## Scope

We examine sections of a smooth sextic Dwork fourfold with t != 0
by x2=a*x0+b*x1, where a,b are nonzero. We derive a test for nodal
sections, an interpolation bound on their defect, and an exact
symmetric example with 108 nodes and defect 2. No new algebraic
representatives of persistent type C are constructed. The special
parameter example is not a family over the generic Dwork parameter.

## Reduction to binary sextics

Write x=x0, y=x1, L=a*x+b*y, A=xyL, B=x^6+y^6+L^6,
and z=(x3,x4,x5), p=z0*z1*z2. The section in P^4 is

    f=B+sum(z_i^6)-6t A p.

A singular point cannot have x=y=0, since then the z derivatives
would force every z_i to be zero. If any z_i vanishes, all three
must vanish by the z derivatives. Such a point is singular exactly
when the binary form B has a multiple root. We henceforth assume
B is squarefree; this hypothesis is essential.

If all z_i are nonzero, the gradient equations imply
z_i^6=t A p and p^3=(t A)^3. In particular A is nonzero and
p=omega*t*A for omega^3=1. The equation and the remaining base
derivatives are exactly the conditions for a multiple projective
root of

    D_omega=B-3*omega*t^2*A^2.

Conversely every multiple root with A nonzero produces 36 singular
points, by choosing two sixth roots independently and solving for
the third with the prescribed product. Distinct (root,omega)
pairs give disjoint orbits; the base roots themselves are distinct
because t*A is nonzero.

The finite group H={(zeta0,zeta1,zeta2) in mu_6^3:
product zeta_i=1} acts freely and transitively on each such orbit.
In a base affine chart, the Hessian in the z variables is invertible:
rescaling tangent coordinates by the nonzero z_i makes this block
a nonzero multiple of 36 I - 6 J, with eigenvalues 18,36,36.
The implicit function theorem solves the z critical equations
locally; the critical value is D_omega. By the Schur complement,
the full Hessian is nondegenerate exactly when the binary root
has multiplicity two. Thus if every relevant multiple root is
double and B is squarefree, the section is nodal.

## Defect and a general interpolation bound

For a nodal degree-six threefold in P^4 the defect is the number
of nodes minus the evaluation rank of homogeneous degree-seven
polynomials at them (Kloosterman, Proposition 3.7, citing Cynk).
The primitive image of surface classes in X_t has dimension at
most the defect: the ambient class h^2 accounts for one dimension
of H_4 of the section. In particular defect zero excludes all
new primitive surface classes.

For e=(e0,e1,e2), a z monomial has H-character
(e0-e2,e1-e2) modulo six. There are 36 characters. Let m(k) be
the smallest total degree of a nonnegative exponent vector of
character k. Enumerating exponents 0..5 suffices since subtracting
6 cannot change the character and reduces the degree.

    m:     0  1  2  3  4  5  6
    count: 1  3  6  9  9  6  2

If there are N distinct base roots (N orbits of nodes), a fixed
minimal monomial for k is nonzero at all representatives. Multiply
by all binary forms of degree 7-m(k). Evaluation on the N distinct
points of P^1 has rank min(N,8-m(k)), by binary interpolation.
The rank in this character is at least that value. Summing distinct
character subspaces gives the lower bound

    rank >= sum_k min(N,8-m(k)).

For N=1,2 this gives full rank 36*N: no primitive image.
For N=3 the bound is 106, so defect <=2. The two possible deficient
characters are (2,4) and (4,2), with minimal degree six.
If N=3 and at least two different omega occur, their degree-six
monomials include the cyclic shifts of (0,2,4) or (0,4,2).
The ratio of a shifted monomial to the original is
p^2/z_i^6=omega, using the critical equations. Thus the two linear
base evaluation columns and their omega multiples span rank three:
a dependence among the three rows of the binary linear evaluation
matrix has all coefficients nonzero (distinct base points), and
cannot also annihilate the omega-scaled columns unless the three
omega values agree. This proves defect zero in that mixed case.
The remaining N=3 case has all three double roots in a single
binary sextic, which must be a nonzero constant times a cubic square.
This last necessary condition suggests a finite polynomial system
to solve in the next stage. No classification for N>=4 is asserted.

## Exact symmetric example

Take L=-x-y. With q=omega*t^2, the univariate discriminant in the
chart y=1 is

    Disc_x(D_q)=139968*(q-1)^4*(2*q-11)^3.

The leading coefficient is 2, so the chart loses no multiple
root at infinity. B is squarefree. At q=1 the ambient X is
singular (t^6=1) and excluded. At q=11/2,

    D_q=(x-y)^2*(x+2y)^2*(2x+y)^2/2.

The three double roots have A nonzero; t^6=1331/8 gives a smooth
ambient fiber and just one omega with q=11/2. Hence this section
has exactly 108 ordinary nodes. Choose t with t^2=11/2 (other
choices are obtained by base rotations). Normalize the base points
to (1,1),(1,-2),(-2,1); all have A=-2. The z torsor representatives
can therefore be chosen identical at all three base points,
(z0,z1,z2)=(c,c,c) with c^3=-2t. All degree-six monomials of a
fixed minimal-degree-six character then differ by constant
multipliers on the three representatives. There are no degree-seven
z monomials in either character (the total degree modulo 3 is
fixed by the character), so the binary degree-one evaluations
exhaust its rank. The other 34 characters have rank three.

    evaluation rank = 34*3+2*2=106
    defect = 108-106=2.

The code independently evaluates all 330 degree-seven monomials at
the 108 nodes after scaling the common z representative to 1.
The cyclotomic evaluation matrix is reduced modulo 109 using a
primitive sixth root. The modular rank is 106, a rigorous lower
bound on the characteristic-zero rank (a nonzero minor survives
reduction). The character argument supplies the matching upper bound.

Both deficient evaluation characters also occur among restrictions
of persistent type-C Fermat characters, with 18 directions for
each restriction. This is only a character-compatibility check,
not a calculation of the equivariant defect representation or
of the image of H_4(Y) in H_4(X_t). The two extra homology
dimensions might map trivially or into other character spaces.
Even a nonzero image at this special t would not itself establish
algebraicity at very general t. No new persistent coverage is claimed.

## Next steps

Solve the cubic-square condition B-3*q*A^2=C^2 with arbitrary
nonzero a,b and unknown binary cubic C. Determine whether its
solutions dominate the t-line or are isolated. Analyze cases
with four or more double-root orbits and nonnodal sections
separately. For any promising geometric class, construct an actual
surface, compute its pushforward primitive class, and verify
transport before adding to persistent coverage.

## Reference and limits

R. Kloosterman, Maximal families of nodal varieties with defect,
Math. Z. 300 (2022), 1141-1156, Proposition 3.7:
https://doi.org/10.1007/s00209-021-02814-7

The finite computations are reproducible using triple_sections.py.
The geometric arguments have not received independent review.
The work is not a general Hodge conjecture proof or a priority claim.
