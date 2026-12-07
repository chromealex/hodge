# Stages 45–46 — full multivariate quartic Hodge obstruction

## Scope and result

Continue the sextic Dwork fourfold study at z=t^6=1331/8 and 125/27. Let v be any nonzero vector on the real invariant primitive (2,2) line. No rationality is assumed. The local period equations for its flat transport describe a rational Hodge locus only if that vector is rational.

The full deformation slice has 426 coordinates, of which 120 span the kernel K of the period Hessian. We now compute the complete cubic and quartic Taylor terms of the scalar period after eliminating all 306 normal critical equations. The generic formulas are exact Laurent polynomials in t and the normalized period ratios X,Y.

Results:

- 280 cubic terms, 7350 quartic terms after normal elimination.
- Five independent diagonal infinitesimal symmetries of the cubic term, giving five further degree-four tangent-cone equations in addition to the Euler equation.
- A weighted leading-monomial certificate gives an upper bound of 85 on the local Hodge-scheme dimension on both special fibers, improving the previous bound 91.
- On 240 two-coordinate tangent planes the cubic gradient vanishes identically, but the corrected quartic restricts to a single nonzero coefficient times the square of the product of the two coordinates. Thus mixed tangent vectors on those planes cannot occur in the full tangent cone, even when arbitrary other coordinates are allowed at higher orders of an arc.
- The full nonsymmetric tangent cone is not proved zero-dimensional. The existence of the initial rational Hodge class remains unknown, and the conditional rank conclusions of previous stages do not change.

## 1. Analytic normal elimination

Use the local polynomial deformation slice of stage 42. For the scalar period write

    f(u,y) = <v_flat, Res(Omega/(F_t + deformation))>/h2,

where h_j=<v,eta_j>, eta_j=Res(P^j Omega/F_t^(j+1)), h0=h1=0, and h2!=0 by the primitive polarization. The coordinates u span the 120 tangent directions, and y span the 306 remaining monomial representatives of the degree-six Jacobian quotient. Since the Hessian is zero on K and nondegenerate on the complement, the quadratic term is

    f2 = (1/2) y^T H y.

The restricted diagonal group preserves the normalized period. In the chosen normal basis there is exactly one monomial per occurring character, the normal characters are closed under negation, and H has only the entries H[c,-c], all nonzero. These entries are exact nonzero Laurent monomials in t times 2, as follows also from the degree-12 residue reduction.

The analytic implicit function theorem solves partial_y f=0 uniquely near the origin. Put

    q(u) = partial_y f3(u,0).
    y(u) = -H^(-1) q(u) + O(|u|^3).
    g(u) = f(u,y(u)).

The remaining Hodge equations are g=0 and partial_u g=0: the scalar period and first derivatives generate the local analytic Hodge equations by the pole-one and pole-two residue description, and the chain rule applies because the normal derivatives vanish. Thus

    g3(u) = f3(u,0),
    g4(u) = f4(u,0) - (1/2) q(u)^T H^(-1) q(u).

This correction is essential. The raw restriction of the quartic to K alone is not the quartic of the reduced analytic germ. No symmetry restriction is imposed on the 120 tangent variables.

## 2. Complete sparse cubic and quartic enumeration

Use the exact invariant Griffiths residue recursion from stages 42–44 and normalize h3/h2=X/t, h4/h2=Y/t^2. All products used here have polynomial degree at most 24, so no additional period ratios are needed. For a degree-6k invariant monomial m, define

    R(m) = <v,Res(x^m Omega/F_t^(k+1))>/h2.

The coefficient of a deformation monomial with multiplicities n_i and total degree k in f_k is

    (-1)^k k! / product_i(n_i!) * R(sum_i n_i*m_i).

Noninvariant terms vanish by diagonal averaging. Index the tangent basis by the lexicographically sorted exponent vectors of the 120 permutations of (0,0,0,1,2,3).

For a normal variable of character c with representative n_c the Hessian entry is 2 R(n_c+n_-c). The coefficient of u_i u_j in q_c is -6 R(m_i+m_j+n_c) for i!=j and -3 R(2m_i+n_c) for i=j, provided the character sum is zero. It is zero otherwise. The inverse Hessian acts as a weighted permutation matrix; its quadratic correction can therefore be enumerated as ordered products of pairs, without numerical matrix inversion or a dense 426-variable expansion.

The 280 invariant cubic monomials consist of the 240 type-A triples and 40 type-B triples of stage 42. Each involves three distinct tangent variables. The quartics are enumerated by grouping all tangent pairs (including repeated indices) by total character and pairing opposite-character buckets. There are exactly 7350 invariant quartic monomials: 7110 have four distinct indices and 240 have multiplicity pattern (2,2). All 7350 coefficients remain nonzero as formal Laurent polynomials after the normal correction. We do not assert that every coefficient is nonzero at every specialization of X,Y.

The SHA-256 digest of the canonical sorted sparse reduced quartic string used by the executable is

    708bae89127f4a7b635a626cfd62bb42c4180a5cfbd1fc7ef39dffefad677ea3

The test suite independently checks every repeated-index quartic and 200 distinct-index quartics at t=2,X=2/7,Y=3/11, using an alternative residue reduction order and direct ordered partitions. It also checks the entire cubic and normal Hessian/gradient. This is an exact rational crosscheck of the symbolic enumeration, not evidence from a floating-point sample.

## 3. Additional equations of the full tangent cone

The analytic ideal of the reduced germ contains all partial_i g. Its ordinary degree-two initial forms are the partial_i g3.

The combination

    g - (1/3) sum_i u_i partial_i g

belongs to the ideal and cancels g3 by Euler's identity. Its degree-four term is -g4/3. Consequently g4 is a degree-four equation of the tangent cone, in addition to the quadratic equations. This is true even if higher-order corrections to any candidate tangent arc are allowed.

There are also five diagonal derivations D_j with

    D_j = sum_i W[i,j] u_i partial_i,
    W[i,j] = indicator(m_i[j]=1)-indicator(m_i[j]=2),
    j=0,...,4.

Every cubic monomial has total weight zero for these derivations. The incidence matrix of the 280 triples has rank 115, and W has rank five. These exhaust the diagonal infinitesimal symmetries of the cubic potential on the special fibers, since both type coefficients are nonzero there (verified again by the certified period enclosures). The five D_j g belong to the analytic ideal and have degree-four terms D_j g4. These are five additional quartic expressions vanishing on the tangent cone, whether or not a particular specialization cancels some coefficients. The generic sparse expression of each has 3300 terms. We make no claim that these five quartics together with g4 are a regular sequence or independent modulo the quadratic ideal.

## 4. Stronger dimension bound by a weighted order

All 120 partial_i g3 have the seven-term support already computed at stage 42. On both special fibers the two possible scalar coefficients are nonzero; in the notation here this follows from X!=0 and X+1/3!=0.

The executable constructs a positive integer weight vector with the deterministic seed 24. For each of the 120 quadratics its leading pair is the unique pair of maximum total weight. Since the weights are positive integers, they give a monomial order after any lexicographic tie-break. In these quadratics there are no ties for the maximum.

The verified matching consists of 35 leading pairs with disjoint supports (70 distinct variables). The matching is recorded and checked explicitly; its optimality is not assumed. The monomial ideal generated by those 35 disjoint products has codimension 35: a prime containing it must contain at least one variable from each pair. The initial ideal of the homogeneous cubic-gradient ideal contains these products, and passage to the initial ideal preserves dimension. Hence the variety of the cubic gradient, and therefore the full local Hodge tangent cone, has dimension at most

    120 - 35 = 85.

This replaces the bound 91 for both target fibers. It does not show the actual dimension is 85; the quartic and higher equations can impose further restrictions.

## 5. Mixed two-coordinate tangent directions

Let i,j be distinct tangent indices and c_i,c_j their restricted characters. Select the pairs for which c_i+c_j is a nonzero character of order two. There are 240 such pairs. Their monomial exponent sums have exactly two types:

| Type | Sorted exponent sum m_i+m_j | Pairs |
|---|---|---:|
| I | (0,0,0,3,3,6) | 60 |
| II | (0,0,3,3,3,3) | 180 |

On the entire plane with only u_i,u_j possibly nonzero, every cubic partial derivative vanishes: there are no repeated-index cubic monomials and no invariant cubic triple contains both i and j. This is verified against the complete cubic support.

The corrected quartic g4 restricts to C u_i^2 u_j^2. The exact coefficients are

    C_I = t^2 * A(X,Y),
    A(X,Y) = -(972 X^2 + 360 X - 432 Y + 47)/72,

    C_II = t^(-4) * B(z,X,Y),
    B(z,X,Y) = -(324 X^2 z + 648 X^2 + 36 X z - 432 Y z + 11 z)/72.

The executable derives these from the full sparse quartic, including every normal correction, rather than taking them as input. For each type it checks the uniformity of the expression on all its pairs.

Certified interval continuation of stage 44 (Taylor order 150, 80 steps, scale 10^80, majorant 4) evaluates the two ratios of the actual real Hodge line. The following outward-rounded bounds for the real parts of A and B suffice to establish nonvanishing:

| z | A | B |
|---|---|---|
| 1331/8 | [0.0481943, 0.0481947] | [-2.578388, -2.578372] |
| 125/27 | [0.1417543882437, 0.1417543882439] | [-0.3214837569872, -0.3214837569870] |

The certificate emits the full complex rectangles with integer endpoints. Since t!=0, C_I and C_II are nonzero on both fibers.

As g4 must vanish on the full tangent cone by Section 3, its intersection with each of these 240 planes is contained in the union of the two axes. This excludes every tangent vector supported exactly on the corresponding pair with both coordinates nonzero, even for an arc that acquires other tangent or normal coordinates in later orders. This is stronger than excluding arcs constrained to stay inside the plane.

The statement does not exclude tangent vectors having other nonzero leading coordinates in addition to the two in the pair. Nor does it exclude either coordinate axis from the full tangent cone. The sixth-order symmetric calculation at stage 44 also did not exclude arbitrary nonsymmetric arcs tangent to an axis. Those distinctions are essential.

## 6. Reproduction and limits

    python3 invariant_multivariate.py
    python3 -m unittest discover -s tests -p test_invariant_multivariate.py -v

Uses the prior certified period continuation, invariant residue reduction and character census, Python exact integer and Fraction arithmetic, and SymPy. The finite computations certify the formulas and interval signs; the analytic argument uses the earlier Hodge-equation description and the analytic implicit function theorem. It remains subject to independent mathematical review.

The dimension bound of 85 is not a classification of the full tangent cone. Further work should combine the cubic-gradient ideal with the Euler quartic and diagonal-symmetry quartics, and search for certificates eliminating larger support patterns. Even a proof of isolation of the hypothetical Hodge locus would not by itself exclude an initial rational class or establish its absoluteness. No new unconditional Hodge rank or proof of the general Hodge conjecture is claimed.
