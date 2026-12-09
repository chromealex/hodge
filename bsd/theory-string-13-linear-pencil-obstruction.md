# BSD-STRING-13 — no degree-one mixed rational ansatz on the Legendre plane

Base 166f88d80707c79ce95d46e289ae2f93c3711417. We test the first genuinely mixed ansatz, ratios of arbitrary linear forms in the two fiber coordinates. It fails identically over the generic modular parameter. This rules out the entire degree-one class, including coefficients algebraic over the modular base; it does not solve the square relation in higher degrees.

## 1. Statement

After passing to a finite modular level and extending constants to an algebraic closure k of the modular function field, write the geometric generic elliptic curve in Legendre form m(X)=X(X-1)(X-t), with t transcendental over C. Rescaling the CM x-coordinate by 34 changes its cubic by a nonzero constant, a square in k, so use g(U)=U(U-1)(U+1). The necessary parity identity from STRING-12 becomes

    g(u1)g(u2)g(u3)=m(x)m(y)h² in k(x,y).

Here the ui originally must be algebraically independent over C on the total threefold, and none may be constant along the generic surface, by STRING-12. Thus each remains nonconstant in k(x,y). Theorem: there is no such identity for three nonconstant ui which are ratios of independent homogeneous linear forms in [X:Y:Z], x=X/Z, y=Y/Z. In fact no such identity exists even without the total-threefold independence condition.

## 2. Parity on the projective plane

For u=L/M with independent linear forms, the odd prime-divisor support of g(u) consists of four distinct lines L=0, L=M, L=-M, M=0, concurrent at the pencil center L=M=0. The ordered set of these directions has harmonic cross-ratio: every ordering has cross-ratio in {-1,2,1/2}, since the four values are {0,1,-1,infinity}. This is valid for arbitrary coefficients in k. The odd support of m(x)m(y) consists of the six distinct affine lines x=0,1,t and y=0,1,t. Each individual cubic has a pole of order three along the line at infinity, so their product has even pole order six there.

Equality modulo squares implies that the symmetric difference of the three four-line sets is exactly those six modular lines. In particular every modular line must occur at least once, and every nonmodular line must occur zero or twice. A nonmodular line through a center of a singleton pencil must also pass through a different pencil center to cancel. Between two distinct centers there is exactly one projective line.

## 3. Centers at infinity or repeated centers

Write V_infty for the common point of the three vertical lines and H_infty for that of the three horizontal lines. Any other point lies on at most one vertical and at most one horizontal modular line. If V_infty occurs as a pencil center but H_infty does not, at most two other centers can cover the three horizontal lines, impossible; the reverse case is symmetric. If both occur and the third center is distinct from them, the third pencil is a singleton. Its modular lines, if any, must join its center to V_infty or H_infty. Any nonmodular line in that pencil must also join its center to one of these two centers, for cancellation. At most two distinct lines are available, not four.

If both infinity centers occur and the third repeats one of them, the other infinity center is a singleton pencil. All three of its parallel modular lines must occur in that pencil, since none contains the other center. Its fourth line must cancel with another pencil, so it must be the line joining the two infinity centers, namely the line at infinity. Its four directions, in the pencil parameter (the affine intercept), are therefore {0,1,t,infinity}. These are not harmonic for transcendental t. This also handles the repeated-center separated case without reliance on a total-space condition.

If neither V_infty nor H_infty occurs, all three vertical lines require three distinct centers, each lying on exactly one vertical modular line. Similarly each center must lie on exactly one horizontal modular line. Hence all three centers are finite, distinct, and form a permutation matching the three vertical and three horizontal intercepts. This exhausts every arrangement, including other infinity centers and repeated centers.

## 4. The finite triangle and its harmonic obstruction

The three centers can be labeled P0=(0,p0), P1=(1,p1), Pt=(t,pt), where (p0,p1,pt) is a permutation of (0,1,t). Each pencil must contain the two modular lines through its center, since no other center lies on them. Its two remaining lines must be nonmodular and cancel, so they must join the center to each of the other two centers. In particular the centers cannot be collinear (then only one such line exists).

At P0 the four slopes are 0, infinity, s1=p1-p0, st=(pt-p0)/t. The two finite nonzero slopes must have harmonic ratio R=st/s1 in {-1,2,1/2}. The exact symbolic possibilities are

    permutation       R
    (0,1,t)           1                         (collinear)
    (0,t,1)           1/t²
    (1,0,t)           -(t-1)/t
    (1,t,0)           -1/(t(t-1))
    (t,0,1)           (t-1)/t²
    (t,1,0)           1/(t-1).

None is one of the three harmonic constants as a rational function of t. This is an identity-level obstruction, not specialization at finitely many t values. It proves the theorem already at the first pencil; there is no need to test the other two.

## 5. Scope and next task

Thus no affine-linear or fractional-linear mixed transform of the two modular fiber variables satisfies the required square-class identity, even allowing arbitrary algebraic base-dependent coefficients. In the x-only rational-function strategy, some coordinate must have reduced plane degree at least two (maximum of numerator and denominator degrees after homogenization and cancellation). This does not exclude general quadratic pencils, maps using modular y-coordinates, or correspondences not arising from a rational lift to the even-sign quotient.

For degree two the branch support is the mod-2 sum of four conics in a pencil: reducible fibers and tangencies now matter. A constructive next target is to find pencils with shared odd components, not to scan values of coefficients numerically. A necessary local parity check still applies at every prime divisor, but on k(P²) it is also sufficient for a square class: a rational function with even divisor is a square up to a constant because Pic(P²) is torsion-free and constants are algebraically closed. This sufficiency is over k only; descending the square to the modular field may require a finite extension and the f-projection remains separate.

## 6. Verification and prior art

The accompanying script compares each symbolic ratio to each harmonic constant by integer polynomial coefficient comparison (18 exact comparisons), checking nonzero denominators as polynomials. The geometric case split is a proof, not a numerical experiment. Standard harmonic cross-ratio/j=1728 relation is reviewed in Silverman, The Arithmetic of Elliptic Curves, 2nd ed., III.1, indexed excerpt pp. 50–51 retrieved during this stage (not a full PDF inspection). Also see https://utensil.github.io/forest/ag-0054/ for the elementary Legendre formula and six cross-ratio transforms. This is standard projective geometry and elementary divisor parity; the specialized three-pencil obstruction is a deduction with priority unverified, not a claim of a new general theorem. No external referee review, no nonzero CM cycle, no Sha closure or proof of BSD.
