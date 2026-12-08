# HODGE — stages 113–114: square-group and cubic obstructions to de Rham descent

Base: cc59322646e0ee4c64902723efb9458b70483649 (stage 112).

Scope: strengthen the conditional algebraic-arc criterion by studying the exceptional loci of its recovery maps. The main new bound is dim Z <= 30 if a reduced germ Z defined over Qbar is contained in the hypothetical fixed-vector Hodge locus and the first period ratio X is transcendental. This is a restriction on such a germ, not a proof of its existence, a lower bound on its dimension, or an unconditional improvement of the previous full Hodge-scheme dimension bound 85. We also obtain necessary multiplication identities in the Jacobian ring and an explicit avoidance plane for the cubic recovery map. The two test fibers' invariant ordinary Hodge ranks remain unknown.

## 1. Setup and conventions

Let k=Qbar, t in k, t !=0, t^6 !=1. Let R be the graded Jacobian ring of the smooth sextic Dwork fourfold, with P=product x_i, and let v be a nonzero vector on the real middle Hodge line in the invariant primitive block. We retain the stage-110 notation h_j for the pairings with eta_j=Res(P^j Omega/F^(j+1)), h0=h1=0, h2!=0, and X=t*h3/h2, Y=t^2*h4/h2. Projective de Rham descent is equivalent to X,Y in k. We do not assume v rational unless discussing its ordinary Hodge locus.

Use the stable 426-dimensional polynomial slice of stage 112, with monomial representatives of degree six and all exponents <=4. Write K for the 120 tangent variables indexed by the permutations of (0,0,0,1,2,3) and N for the complementary 306 coordinates. Characters are exponent tuples modulo common translation and modulo six; on this degree-six space they are distinct. One quick verification of distinctness is that for a common shift s=1,2,3 the number of entries that wrap modulo six would have to be exactly s, since both sums are six. For s=1 a wrap needs an entry >=5, forbidden; for s=2 two wraps need total >=8; for s=3 three wraps need total >=9. The remaining shifts reduce to these by reversing the two tuples.

The normalized scalar period f and its first derivatives define the natural Hodge scheme near the base point. We use the previous Hessian rank 306, its invertibility on N, and the analytic normal graph y=Phi(u) obtained by solving its normal critical equations. In the stage-112 notation

    Phi2(u) = A2(u) + X B2(u),
    Phi3(u) = A3(u;X) + Y B3(u),

where A2,B2,B3 have algebraic coefficients, and A3 has polynomial dependence on X over k. The scalar potential after normal elimination g(u)=f(u,Phi(u)) has g3=f3(u,0), and g4=f4(u,0) minus the normal quadratic correction, which depends on X but not Y. These previous residue and normal elimination statements are used explicitly. No analytic continuation or numerical period values are needed.

Let Z be a k-defined reduced algebraic local germ at the origin whose complex germ lies in the actual fixed-vector Hodge locus. Its tangent cone C_Z is a k-defined cone in K because dPhi(0)=0. We use stage 112's algebraic curve-selection argument: every nonzero k-direction w in C_Z is the leading coefficient (up to algebraic rescaling) of an algebraic arc u(s)=s^m w+..., y(s) in k[[s]], m>=1. These arcs satisfy the actual Hodge equations, not just their first-order tangent conditions.

## 2. Stage 113: the 30 disjoint square groups

Write a tangent monomial m_{ijk}=x_i x_j^2 x_k^3, where i,j,k are pairwise distinct coordinate indices in {0,...,5}. Denote its coefficient by u_{ijk}. Its doubled character is represented by 2e_i+4e_j, independent of k. These are 30 different characters (there are four zero entries and unique entries 2 and 4, so a common shift preserving that form must be zero). Their fibers contain exactly four variables, indexed by k outside {i,j}. The corresponding normal representatives are x_i^2 x_j^4, not tangent monomials.

Lemma. No sum of two distinct tangent characters equals a doubled tangent character.

Proof. A doubled character has all entries of the same parity, including after any common shift. Every tangent exponent vector has precisely two odd positions, those carrying 1 and 3. If two such vectors have odd-position sets of size two, their symmetric difference has size zero, two, or four, never six. Therefore their sum can have constant parity only if their odd-position sets coincide. The sum then has even residues. If their assignments of 1 and 3 agree, those two positions contribute 2 and 0 modulo six. If the positions carrying 2 also agree the vectors are identical. Otherwise there are two additional entries 2 and no entry 4, with pattern three 2 and three 0. No common even shift has four equal entries with the other two distinct. If the assignments of 1 and 3 are opposite, the two positions each contribute 4. The positions of the 2's either agree, giving three 4 and three 0, or differ, giving two each of 4,2,0. Neither pattern has four equal entries. This proves the lemma, including modulo common shifts.

The quadratic map B2 is equivariant for the diagonal group. Consequently its component in normal coordinate x_i^2 x_j^4 involves only the four squares u_{ijk}^2. The earlier stage-110 coefficient gives B2(e_{ijk}) in that coordinate equal to 3/2 for one such axis. Permuting the four remaining coordinates while fixing i,j leaves the normal coordinate fixed and transports the coefficient to each of the other axes. The invariant period pairing is permutation invariant: the invariant class and volume form both transform by the sign. Thus the exact component is

    (B2(u))_{ij} = (3/2) sum_(k not in {i,j}) u_{ijk}^2.

All 30 sums involve disjoint groups of four variables. Their common zero set has complex dimension 90 (product of 30 nonzero quadric hypersurfaces in four-dimensional spaces). In particular dim {B2=0} <=90, and the common zero set has no nonzero real point, where real refers to real coefficients in the indicated monomial coordinates. This is not a positivity claim about arbitrary complex tangent directions.

An exact finite character check verifies all 30 groups and all distinct pairs, independently of the elementary proof. Its result has no dependence on t or period ratios.

## 3. Stage 113: a stronger dimension bound in the transcendental-X case

Assume X is transcendental over Q, i.e. X not in k. Stage 112 implies B2(w)=0 for every w in C_Z: either apply its theorem or compare the s^(2m) coefficient of the algebraic arc y(s)=Phi(u(s)). We also have partial g3(w)=0 from the leading part of the actual tangent critical equations.

The invariant triples in K have two types as in stages 42 and 46:
    A: total exponents (3,3,3,3,3,3),
    B: total exponents a permutation of (0,0,0,6,6,6).
The exact character replay enumerates unordered triples with repetition permitted and verifies that these are the only two types, that every triple uses distinct variables, and that there are 240 A triples and 40 B triples. Denote the sums of their squarefree cubic monomials by C_A and C_B. By the exact residue identity from stage 42 (lower-pole terms included), the normalized cubic potential on K is

    g3 = -6 * [ (X/t^3) C_A + (X+1/3) C_B ].

For type A, the residue is eta3. For type B it is t^3 eta3+(t^2/3)eta2 plus multiples of eta0,eta1 which pair to zero. This explains the different t factors; a common scaling does not alter its critical equations.

For any k-rational w in the cone, each coordinate of the identity partial g3(w)=0 is a linear equation in X with coefficients in k. Since 1 and X are linearly independent over k, both the coefficient and constant term vanish. In particular partial C_B(w)=0 and partial C_A(w)=0. These equations then hold on the entire geometric cone, by density of k-points in a k-defined cone.

The B triples partition the 120 variables into 40 disjoint sets of size three. Indeed choose a support of three coordinate indices. A B triple is a triple of permutations of (1,2,3) on that support, with each column sum six. A column is either a permutation of (1,2,3) or consists of three 2's. If any column consists of three 2's, the other columns contain only odd entries, and three odd entries cannot sum to six. Thus every column is a permutation. Once the first assignment is fixed, the other two must be its cyclic rotations of the three positions. There are exactly two such unordered triples per support, the two cyclic-permutation orbits on the six assignments. There are 20 supports, giving 40 triples. Each tangent variable belongs to exactly one. This also follows from the independent finite check.

It follows that every vector in C_Z has at most one nonzero entry in each B triple, since the partial derivatives of the product of its three variables are their pairwise products. Thus its support has size at most 40. On a given possible support S of size s<=40, the square-group conditions of section 2 give independent homogeneous equations on the disjoint occupied groups. If r of the 30 groups are occupied, then r>=ceil(s/4). On the corresponding coordinate linear subspace, each occupied group gives a nonzero sum of squares of its variables. The product variety has dimension s-r (a group with only one allowed variable still gives a zero-dimensional hypersurface). Intersecting with further equations cannot increase dimension. There are finitely many possible supports. Hence

    dim C_Z <= max_(0<=s<=40) [s-ceil(s/4)] = 30.

Since the dimension of an algebraic local germ equals the dimension of its tangent cone, dim Z<=30.

This is conditional on X not in k and on Z being defined over k, not an unconditional dimension bound for the full natural Hodge scheme. The same proof gives a useful sharper implication for real deformations: if the k-defined cone contains ANY nonzero real tangent direction, then X belongs to k, because the 30 sums of real squares cannot all vanish. A complex reduced positive-dimensional germ may have no nonzero real tangent direction. No inference of that existence is made.

## 4. Stage 114: Jacobian-ring multiplication restrictions

These conclusions also have coordinate-independent algebraic expressions in R. The perfect Gorenstein pairing R_6 x R_18 -> R_24 follows from the regular sequence of six degree-five partial derivatives. The socle R_24 has dimension one spanned by P^4. The invariant graded pieces R_18^G and R_24^G are spanned by P^3 and P^4 respectively. These are nonzero by the previously reviewed residue calculation. Multiplication by P sends the former generator to the latter.

If X not in k, we claim P*w^2=0 in R_18 for every w in C_Z. To prove this for a k-rational w, consider a test monomial n of degree six (in K or N). The coefficient of X in the leading pairing with Res(w^2 n Omega/F^4) is a nonzero common factor times the coefficient of P^3 in the invariant projection of w^2 n in R_18. This is exactly the highest-pole term: the lower poles only pair with h2 or the zero h0,h1, independent of X. For n in N, the vanishing of B2(w) implies the coefficient vanishes, since H is invertible. For n in K, the splitting of partial g3(w) into its algebraic coefficients proved in section 3 gives the same conclusion. Multiplying by P and using the socle pairing shows <P*w^2,n>_socle=0 for every n in R_6; hence P*w^2=0. The polynomial identity extends to the cone by k-density. This assertion is stronger than just the normal quadratic restriction, and is a necessary condition, not a sufficient one.

If X in k but Y not in k, we claim w^3=0 in R_18 for every w in C_Z. First, B3(w)=0 by stage 112. For n in N its coefficient is the coefficient of Y in the normal cubic equation, i.e. up to nonzero constants the socle pairing of w^3 with n: partial_y f4 is the fourth residue pairing, and the lower-pole terms and normal correction involve only X. For n in K, along a k-defined algebraic arc with leading tangent w of order m, subtract partial g3(u(s)) from the tangential critical equation partial g(u(s))=0. This subtraction has algebraic coefficients because X belongs to k. At order 3m, the only remaining contribution is partial g4(w); the degree-four and higher terms of the gradient have order >=4m. The coefficient of Y in partial g4(w) therefore vanishes by linear independence of 1,Y over k. The normal correction in g4 is independent of Y, so this coefficient is again a nonzero common multiple of the socle pairing of w^3 with n. All n in R_6 have now been tested. Perfectness gives w^3=0, and density extends it to the cone. This argument uses actual arcs, not a potentially invalid inference from a scheme tangent. It does not show that the zero-cube locus is empty or that a rational Hodge vector cannot exist.

## 5. An explicit avoidance space for B3

For the cubic normal recovery map B3 we provide a separate, finite exact certificate of a linear subspace on which its only zero is the origin. The cube character of m_{ijk} is represented by 3e_i+3e_k; there are 15 such characters. Choose the 15 tangent exponent tuples

    031200 102003 020301 200013 103200
    230001 003210 002130 010302 100320
    210030 003021 021300 302010 312000.

The certificate verifies that their cube characters are distinct and that no mixed triple of these chosen variables (with repetitions allowed, except a pure cube) has a character equal to any of the chosen cube characters. This is an exact check of 665 mixed triples, not a period search. Let L be the 15-dimensional coordinate space they span. For each chosen m_{ijk}, the normal representative of its cube character is x_i^3 x_k^3. Equivariance and the verified absence of mixed triples mean its B3 component on L is a scalar times the corresponding single cube. The scalar is -2 by the stage-110 axis calculation and permutation symmetry. Consequently B3 restricted to L vanishes only at the origin. In particular the projective zero locus of B3 avoids P(L); the projective dimension theorem gives dim {B3=0} <=105 in affine K. This bound alone is weaker than the historical 85 bound on the actual Hodge scheme at the two test fibers. Its use is as a verifiable linear avoidance space for the recovery map, not as a claimed new stronger full dimension bound in the algebraic-X/transcendental-Y case. No assertion is made that arbitrary tangent cones meet L.

## 6. Verification and limitations

Run from the repository root:

    node audit/stage114-recovery-support.mjs

The same new JS function was executed in the tool runtime, status PASS: 120 distinct tangent characters, 30 groups of four, zero mixed-pair collisions, 240 A and 40 disjoint B triples, 15 distinct cube targets, and all 665 mixed triples in the explicit avoidance subspace checked. This is finite character arithmetic. We did not rerun the previous residue coefficient certificate, the original rank-306 computation, numerical continuation, or the full historical regression/CI. The new dimension and multiplication implications are mathematical arguments relying on the earlier reviewed normal graph, residue and arc results, not outcomes of the script.

The essential unresolved hypothesis is the existence and dimension of a k-defined reduced germ for the particular hypothetical vector (the qualifications concerning Saito–Schnell in stage 112 remain). There is no lower bound dim Z>30, no nonzero real direction shown, and no proof that an actual tangent cone avoids the zero-cube locus. Even de Rham descent would not alone imply an adelic potentially Tate realization. No pointwise Hodge-rank improvement or general conjecture proof is claimed. Independent expert review remains necessary.

Next: study whether the necessary multiplication conditions P*w^2=0 and w^3=0 can constrain actual integrable arcs rather than merely their leading directions. Do not equate any finite character check or upper dimension bound with a proof of rationality or irrationality of the special period values.

Files: this handoff, README summary and audit/stage114-recovery-support.mjs.
