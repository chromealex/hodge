# BSD-STRING-14 — arbitrary line-pencil obstruction and genuinely quadratic branch matching

Base 9d98e0d07ad8955099f24479772a0e4fb305dbb0. We investigate reducible quadratic fibers, as proposed in STRING-13. The result excludes arbitrary degree rational reparameterizations of line pencils, and forces at least two genuinely quadratic pencils in a degree-at-most-two solution. No nonzero correspondence or BSD arithmetic progress.

## 1. Setup and statement

Let k be an algebraic closure of the modular function field over C, t transcendental over C, m(x)=x(x-1)(x-t), g(u)=u(u-1)(u+1). The necessary condition from STRING-12 is

    g(u1)g(u2)g(u3)=m(x)m(y)h² in k(x,y),

with each ui nonconstant on the generic surface. Call a function line-composed if ui=Ri(Li/Mi) for independent homogeneous linear forms Li,Mi and a nonconstant rational function Ri in one variable over k. The degrees of Ri are unrestricted.

Theorem A: no identity of this form exists with all three ui line-composed.
Theorem B: if all ui have reduced plane degree at most two, at least two must be non-line-composed quadratics, and some irreducible conic must occur among the four marked fibers of two distinct indexed functions. In particular one genuinely mixed quadratic plus two line-composed functions of arbitrary degrees cannot work. These are obstructions within the x-only rational lift ansatz, not obstructions to general correspondences.

## 2. Odd branch sets of a line-composed function

Fix ui=R(s), s=L/M. Let T be the places of P¹_s where g(R(s)) has odd valuation. It is finite and has even cardinality n. It is nonempty: otherwise g(R(s)) would be a square in k(s) (even divisor on P¹ and algebraically closed constants), yielding a nonconstant rational map P¹→E:g(u)=v², impossible by Riemann–Hurwitz. The double cover D of P¹ with function field k(s,sqrt(g(R(s)))) is smooth after normalization, has genus (n-2)/2, and maps nonconstantly to E by (R(s),sqrt(g(R(s)))). Riemann–Hurwitz again gives genus at least one, so n≥4.

If n=4, D is a genus-one curve, hence after choosing a k-point an elliptic curve isogenous to E by the displayed nonconstant map (up to translation). Its j-invariant is in C: for example a dual isogeny from E has finite kernel contained in E[N] for some positive integer N; all torsion points of the constant E over k are already C-points, so its quotient is constant up to k-isomorphism. Consequently the cross-ratio of the four branch points is in C as well: the Legendre j formula is a nonconstant rational function in the cross-ratio, so a fixed j gives only finitely many values, all in algebraically closed C. The cross-ratio need not be harmonic: this is precisely the generalization of STRING-13.

On P², each odd place s=a pulls back to one line through the pencil center with multiplicity one at its generic point (including s=infinity). There are no other odd prime divisors. Thus each function contributes a set of at least four distinct concurrent lines; if there are exactly four, their cross-ratio must be constant.

## 3. Geometric parity argument for unbounded degrees

The symmetric difference of the three sets is the six affine modular lines x=0,1,t and y=0,1,t. Each must occur at least once. Each nonmodular line must occur exactly zero or twice. Write V,H for the infinity centers of the vertical and horizontal modular lines.

If V occurs as a center but H does not, at most two other centers can cover the three horizontal lines: each covers at most one, and V covers none. Impossible, symmetrically for H alone. If both V,H occur and the third center is distinct, the singleton pencil at that third center has at most two possible lines: each of its modular lines joins it to V or H, and each nonmodular line must also pass through another center to cancel. This contradicts its size at least four. If both occur and one repeats, the other is a singleton with exactly its three modular lines and the line at infinity (its only possible extra line, joining the centers). In the intercept parameter these four directions are 0,1,t,infinity. Their cross-ratio is nonconstant, contradiction to Section 2.

If neither V nor H occurs, all three vertical lines require three distinct centers, each on one vertical line; similarly each center lies on one horizontal line. Thus the centers are (0,p0),(1,p1),(t,pt), with (p0,p1,pt) a permutation of (0,1,t). Each has exactly two required modular lines, since no other center covers them. Nonmodular lines must connect it to another center. With the size bound at least four this forces a noncollinear triangle, with exactly four lines in each pencil. At P0 the four slopes are 0,infinity,p1-p0,(pt-p0)/t. Their cross-ratio up to reordering is R=(pt-p0)/(t(p1-p0)). STRING-13 computed the six rational functions: 1 (collinear), 1/t², (1-t)/t, -1/[t(t-1)], (t-1)/t², 1/(t-1). Every noncollinear case is nonconstant, so cannot be the branch cross-ratio of a genus-one curve isogenous to constant E. This proves Theorem A without a degree bound.

## 4. Classification of quadratic pencils consisting entirely of singular conics

Let u=L2/M2 be a reduced degree-two plane rational function: independent homogeneous quadratic forms with no common factor. Mark the four members L2, L2-M2, L2+M2, M2. If all four are singular then the homogeneous cubic determinant of the symmetric matrix pencil vanishes identically (four distinct projective zeros). In fact a singular pencil without common factor is line-composed, as follows.

Choose a rank-two member (if every member had rank at most one, two independent squares of linear forms would have a rank-two sum). Over algebraically closed k and characteristic zero put it in form Q=XY. Write an independent member R=aX²+bXY+cY²+dXZ+eYZ+fZ². The coefficients of det(Q+sR)=0, computed with symmetric matrices scaled by two, give first f=0, then de=0, then ae²+cd²=0 (after f=de=0). Explicitly the determinant for the doubled matrices is

    -2fs + (-4bf+2de)s²
    + (8acf-2ae²-2b²f+2bde-2cd²)s³.

If d is nonzero then e=c=f=0 and Q,R share X, impossible. If e is nonzero then d=a=f=0 and both share Y, impossible. Hence d=e=f=0. Both forms are binary quadratics in X,Y; any original ratio of members is a rational function of X/Y. This proves the classification directly, including pencils with repeated lines.

Therefore any reduced quadratic which is not line-composed has a nonsingular conic among the four marked fibers. Such a conic is irreducible and occurs with odd valuation in g(u): the marked members are pairwise coprime (a common component of two would divide both original forms), and the exponents are +1,+1,+1,-3. It cannot be canceled by the modular target (only lines) or a line-composed function (only lines). It must occur among the marked fibers of a second non-line-composed function. For degree at most two that function is a genuinely quadratic pencil and the corresponding marked member is proportional to the same conic. If no quadratic is genuinely non-line-composed Theorem A excludes the solution. This proves Theorem B. Two distinct indexed functions may use the same underlying pencil; we do NOT assume their pencils are distinct as linear systems.

## 5. Next concrete target and limitations

Rather than enumerating arbitrary conics independently, start with a shared nonsingular Q and two independent other members R,S, then impose parity matching of the remaining three marked members of each pencil, plus the third function. If two independent irreducible conics are shared between the two pencils, their linear systems coincide; if the systems are distinct, they share at most one marked nonsingular conic. This follows from two-dimensional vector spans. The cases remain open. No bound on higher degree genuinely mixed functions, no construction of the necessary square identity, no f-projected trace, no new Sha closure. We chose to pursue a general obstruction instead of reporting a failed coefficient search as success.

## 6. Checks and prior art

The accompanying script verifies the determinant formula symbolically by polynomial coefficient arithmetic and the nonconstant cross-ratio assertions by integer coefficients. Neither test establishes existence of any correspondence. The standard curve-to-elliptic isogeny fact and Riemann–Hurwitz, Legendre j formula, divisor parity and linear algebra are prior art. A source actually consulted (HTML, no PDF analysis) is *Orienting supersingular isogeny graphs*, DOI 10.1515/jmc-2019-0034, section Modular curves and isogenies, https://www.degruyterbrill.com/document/doi/10.1515/jmc-2019-0034/html , for the standard modular-polynomial characterization; the characteristic-zero constant-j claim above has its own proof. No source was found or claimed for the exact combined three-pencil specialization; novelty remains unverified, no comprehensive literature audit or external referee review.
