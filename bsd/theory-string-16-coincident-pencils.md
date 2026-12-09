# BSD-STRING-16 — explicit square identity, rank degeneration, and exclusion of coincident quadratic pencils

Base 72b9f0dbced4770b336fbd67136a8de43a576aca. We construct an exact solution of the Legendre square relation, but it has differential rank at most two and hence gives no dominant correspondence. We then prove the coincidence-of-pencils case cannot be repaired within the degree-two strategy. The distinct-three-pencil path and triangle remain open.

## 1. Explicit functional identity

Write g(u)=u(u-1)(u+1), m(z)=z(z-1)(z-t), with t transcendental. Work in k(x,y), where k is an algebraic closure of C(t), or a finite extension of the modular function field as needed. Set

    d = 2t/(t+1)
    s = y(y-1)/((y-t)(x-d))
    v = (2s-1)/(s+1)
    u1=v, u2=1-v=(2-s)/(s+1)
    u3=(1-d)x/(x-d).

All denominators are nonzero rational functions. The first two functions have reduced degree two in the projective plane: the quadratics y(y-1) and (y-t)(x-d) homogenize without common factors, and the two independent linear combinations in each ratio are also coprime. The pencil is genuinely quadratic, since a line-composed pencil would have only singular members but the determinant is not identically zero: a general linear combination of those two products is a nonsingular conic (e.g. t=2,d=4/3,s=1 gives a nonsingular member by the determinant check below; hence the generic discriminant is nonzero). The third coordinate is fractional-linear in x.

Direct multiplication gives

    g(v)g(1-v) = [v(v-1)]²(v+1)(2-v)
                = [3v(v-1)/(s+1)]² s.

Also d/(2-d)=t, so

    g(u3) = C(t) m(x)/(x-d)³,
    C(t) = -(1-d)d(2-d) = 4t(t-1)/(t+1)³.

Since s=m(y)/[(y-t)²(x-d)], we obtain the exact identity

    g(u1)g(u2)g(u3)
      = m(x)m(y) C(t) [3v(v-1)/((s+1)(y-t)(x-d)²)]².

Thus the desired relation holds over k, or after adjoining sqrt(C(t)) over the modular field. This is a genuine identity, not a finite specialization or numerical fit. But u1+u2=1 identically over C, so their total threefold differential wedge with u3 vanishes. The map is not dominant; the field-trace nonzero criterion of STRING-11 requires independence and does NOT apply to give a nonzero trace here. The example is a warning that parity alone is insufficient even when solved exactly.

## 2. Two equal genuinely quadratic spans with line-composed third

A reduced genuinely quadratic pencil P has a nonzero cubic determinant in its parameter, hence at most three singular members, as established in STRING-14. A degree-two function in P is a projective coordinate on its parameter line. Its four marked fibers form a harmonic four-set F_i, and the odd support of g(u_i) is the mod-2 divisor sum of those members (double lines contribute zero). Distinct members of P have no shared irreducible component.

Suppose two functions have the same span P and a line-composed third. All smooth marked conics of the first pair must cancel, since the third has only lines as odd branch divisors and the target has only six modular lines. Hence their marked-set symmetric difference consists of singular members only, at most three. It has even cardinality, so size zero or two. Their sets share at least three members. Each function sends these three distinct shared members to three distinct elements of {0,1,-1,infinity}. Therefore the relative Möbius transformation u2=M(u1) is uniquely determined by three pairs of constants, and M belongs to PGL2(C) (indeed to PGL2(Q)). This conclusion holds even if the original pencil and coordinates depend on the modular parameter. Consequently the three total-space coordinates are algebraically dependent. No dominant map of this type exists. Unlike STRING-15, the bare square relation can have solutions, as Section 1 shows.

## 3. All three genuinely quadratic functions in one span

If all three share a genuinely quadratic span P, every one of the six modular lines must occur in a singular member of P, since smooth members have no line components. There are at most three singular members, each carrying at most two distinct lines. Therefore exactly three distinct singular members are necessary, each a reduced pair of distinct modular lines, exhausting the six lines. A nonsingular member together with these three distinct singular members gives a transverse four-point base locus and the complete quadrangle of STRING-15 section 2. Its six lines include the three sides of a triangle of three noncollinear basepoints. But the modular lines consist of only two parallel families, so cannot contain such a triangle. Contradiction. This excludes the bare parity identity in this case, not just dominance.

## 4. Exactly two equal genuinely quadratic spans and a distinct third

Let P be the common span of u1,u2 and P' the distinct span of u3. Every smooth marked conic of u3 must also occur in P. Because P and P' are distinct projective lines in the projective space of conics they share at most one member. Because u3 is genuinely quadratic, it has at least one smooth marked conic. Thus it has exactly one, Q, and three distinct singular marked members. In F1 symmetric_difference F2 the only possible smooth member is Q, which must occur there by parity. All other members in this difference are singular (at most three). Its even size is either two or four.

Size two: the pair shares three marked members, so the constant Möbius dependence of Section 2 excludes dominance.

Size four: the symmetric difference consists of Q and all three singular members of P. These are three distinct singular members; with Q smooth both P and P' have transverse four-point bases B,B' on Q as in STRING-15. All line supports are the two complete quadrangles. The shared smooth conic cancels. Put r=|B intersection B'|. The bases are distinct because the span is determined by the four basepoints. The number of lines in the symmetric difference is 12-2*binomial(r,2), since a chord of a smooth conic is uniquely determined by its unordered endpoint pair. It must equal six, so r=3. Thus the remaining lines are two three-line stars, centered at the two unique basepoints, with endpoints the three shared basepoints.

Each star consists of three distinct concurrent modular lines, necessarily all three vertical lines or all three horizontal lines: a point other than the two parallel-family infinity points lies on at most two modular lines. The two stars are disjoint, so their centers are V and H, the respective infinity points. Both belong to Q. The three shared basepoints are finite, with their x- and y-intercepts each running through {0,1,t}. On Q, projection from H gives the projective coordinate y (at V it is infinity); projection from V gives x (at H it is infinity). Therefore either quadruple consisting of the three shared points and one unique center has cross-ratio equal up to permutation to {0,1,t,infinity}. In particular the base quadruple of P' is not harmonic. But P' has precisely Q and its three singular members as its marked fibers, so its quadruple is harmonic by the tangent-direction argument of STRING-15. Contradiction. We do not need to assume the base quadruple of P harmonic in this case.

Consequently any dominant solution with three reduced plane degrees at most two requires three genuinely quadratic functions in three pairwise distinct spans. This combines STRING-12 through STRING-16; all smaller cases are excluded for dominance, although some parity identities exist.

## 5. Triangle normal form for the remaining distinct case

In three pairwise distinct spans every smooth marked conic must occur exactly twice: an odd occurrence cannot appear on the target, and three occurrences would be odd. Any pair shares at most one. Each vertex has positive degree, so the graph of smooth-conic sharing is either a path or triangle. For the triangle label the three shared conics Q12,Q23,Q31. They are linearly independent: otherwise the three pairwise spans are the same. Each ui is a projective coordinate on the span of the two incident conics. Choose constant Möbius transformations M_i taking the two corresponding marked values to 0 and infinity, with orientation so that

    M1(u1)=a1 Q12/Q31,
    M2(u2)=a2 Q23/Q12,
    M3(u3)=a3 Q31/Q23.

Here a_i are nonzero elements of a finite modular-field extension (coefficients of the pencil). Their product yields

    M1(u1) M2(u2) M3(u3) = a1 a2 a3.

A necessary condition for total-threefold dominance is that the right side be nonconstant over C. This gives a concrete algebraic rank filter independent of the line-parity equations. It is not sufficient by itself; the two-dimensional map on each fiber must also have rank two and the six remaining pairs of singular marked conics must match the six modular branch lines in parity. The path case remains open. We have not proved that the product is constant, nor solved either graph case.

## 6. Checks, prior art and handoff

The accompanying exact symbolic script verifies the functional identity by rational polynomial arithmetic (without numerical interpolation), the nonzero discriminant witness, and the simple dependence u1+u2=1. Tests are algebra checks only, not a proof of nonzero correspondence. Standard projective geometry: Ulf Persson, Pencils, Normat 60 (2012), pp.1–3, indexed page 2 at https://www.math.chalmers.se/~ulfp/Teaching/pencil.pdf#page=2; Alexander Thomas, Geometric characterizations of the cross ratio in a pencil of conics, arXiv:2011.03811, indexed Corollary 1 at https://pure.mpg.de/rest/items/item_3592809_1/component/file_3592810/content#page=11 . Only indexed excerpts were retrieved in this stage. No comprehensive novelty audit; explicit identity and specialized obstructions priority unverified. No external referee review, no nonzero f-projected trace, no new Sha closure, no BSD proof. Next: solve the path/triangle constraints with nonconstant total rank, rather than count further degenerate identities as successes.
