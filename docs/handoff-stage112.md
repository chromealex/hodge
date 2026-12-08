# HODGE — stages 111–112: reduced Hodge loci, algebraic arcs, and a conditional de Rham descent theorem

Base: 8821c0256126e60e60063b6c6edb9c6d8c8f0fe6.

Scope. The last stage recovered the two de Rham line coordinates from a nonreduced third embedded jet. The present stage examines whether the known field-of-definition theorem for reduced Hodge loci can be used instead. We obtain a sufficient geometric condition involving the tangent cone of an actual reduced algebraic germ, rather than assuming descent of its nonreduced Hodge scheme. We do not prove that the condition holds at either of the two test fibers, nor that their hypothetical rational class is de Rham absolute or potentially Tate.

## 1. Stage 111: what the field-of-definition theorem gives

Reference: M. Saito and C. Schnell, Fields of definition of Hodge loci, arXiv:1408.2488; published in Recent Advances in Hodge Theory (Cambridge University Press, 2016), pp. 275–291. Author PDF https://www.math.stonybrook.edu/~cschnell/pdf/papers/HL.pdf . Inspected Theorems 1 and 2, Corollaries 1 and 2, conventions on p. 3, and proof passages on pp. 4–6 (text and page images of pp. 1–2).

Theorem 1 concerns a reduced irreducible component of the Hodge locus on the base that contains a point rational over the given algebraically closed field of finite transcendence degree. Over k=Qbar it therefore gives descent of such a component containing an algebraic parameter, for a polarized integral variation on a smooth base over k. The full smooth sextic parameter space, or a transverse polynomial slice through an algebraic point, carries the required primitive polarized integral variation after twisting by (2). Theorem 2 concerns an irreducible component inside the de Rham bundle, with the additional hypothesis of a k-rational point in the bundle itself. A k-rational point of the base is not a k-rational point of the bundle. Corollary 2 also separates descent of the component in the bundle from preservation of Hodge classes under all conjugate embeddings.

Two qualifications matter here. First, the authors explicitly work with reduced varieties, so their theorem does not assert descent of the natural nilpotent thickening. Second, one must verify that the projected reduced germ for the particular hypothetical vector is a component of the Hodge locus to which Theorem 1 applies. The paper's proof of Theorem 2 explicitly distinguishes a projection that is only contained in a larger component. In the full sextic family many other Hodge classes occur; we will not assume that every sublocus cut out by a specified vector is maximal in the union. Our theorem below is formulated for a k-defined reduced germ contained in the actual Hodge locus of this fixed vector; the Saito–Schnell theorem supplies this input whenever its component hypotheses apply. No blanket claim about all individual projected germs is made.

For an elementary illustration of the scheme issue, at the origin of affine five-space the ideals (e,d,b-B*u^2,c-C*u^3,u^5), with arbitrary complex B,C, all have the same reduced point, defined over Q. Nevertheless their third jets descend to k exactly when B,C belong to k, by the quotient-basis argument of stage 110. This is just an example of algebraic schemes, not an assertion that arbitrary such ideals arise from rational Hodge classes. It demonstrates why descent of a reduced point alone does not establish the needed nilpotent descent.

## 2. A full normal graph defined by the period ratios

Let k=Qbar, let t in k satisfy t!=0 and t^6!=1, and let v be a nonzero vector on the real middle Hodge line in the primitive diagonal-invariant block of the sextic Dwork fourfold. If v is rational, the local analytic equations below define the ordinary Hodge locus of its flat transport. Put

    X=t h3/h2, Y=t^2 h4/h2,

with the residue pairings h_j as in stage 110. We use the earlier result h0=h1=0, h2!=0, and the residue basis. The line in the algebraic de Rham structure descends to k iff X,Y lie in k.

There is a convenient permutation- and diagonal-stable choice of polynomial slice. In degree six the Jacobian relations are the 36 products x_j*(x_i^5-t product_(l!=i) x_l). Each has a different monomial with exponent at least five as its first term, namely x_i^5 x_j. Its other term has all exponents at most two. The 36 bad monomials are precisely all degree-six monomials with an exponent at least five. Thus the remaining 426 monomials, those with all exponents at most four, give a basis of R_6 without a choice of graph roots. Their polynomial span is a transverse slice to projective coordinate changes, since the degree-six Jacobian space includes the defining equation by Euler's identity. Work on its smooth open over k centered at F_t.

Use the earlier rank calculation (stage 42) of the Hodge Hessian: its kernel K is the span of the 120 distinct monomials of exponent multiset (0,0,0,1,2,3). These have distinct diagonal characters. Let N be the complementary span of the other 306 monomials. Both K and N are invariant under the diagonal action and coordinate permutations. Write u in K, y in N for the deformation coordinates. Normalize the scalar period f by t^2 h2 at the base point, as in stage 110. Its Taylor expansion in the full slice has homogeneous terms f_j; f0=f1=0 and f2=(1/2)y^T H y with H an invertible matrix over k. Here H is algebraic because a second period derivative uses only h2 and lower (zero) pairings. Noninvariant residue pairings vanish. The exact Griffiths residue reduction gives

    f3 in k[X][u,y], affine linear in X,
    f4 in k[X,Y][u,y], affine linear in X,Y.

Indeed the monomial coefficient of ordinary degree j is a pairing with a residue of pole order j+1. For j<=4 reduction of invariant monomials only uses eta_0,...,eta_j. In degrees 18 and 24 their normalized values use h0=h1=0, h2, h3/h2=X/t and h4/h2=Y/t^2. The Tate and t^2 normalization is common and algebraic except for the nonzero factor h2 that cancels. No assumption of algebraicity of X,Y is being made.

The normal critical equations partial_y f=0 eliminate y uniquely as a holomorphic graph y=Phi(u), with no linear or constant term. Its quadratic and cubic homogeneous parts satisfy

    Phi2(u) = -H^-1 partial_y f3(u,0) = A2(u)+X B2(u),
    Phi3(u) = -H^-1 (partial_y f4(u,0)
                         + partial_y^2 f3(u,0) Phi2(u))
             = A3(u;X)+Y B3(u).

In this notation A2,B2 are N-valued homogeneous quadratic maps over k, A3 is homogeneous cubic in u with coefficients polynomial in X of degree at most two over k, and B3 is homogeneous cubic over k independent of X,Y. These statements follow by comparing the second and third degrees in the normal equations; the second derivative of f3 is linear in u at y=0. All points of the actual reduced Hodge germ lie in this graph. The additional critical equations in u and the scalar period equation need not be solved here; the graph is only a necessary condition, not an assertion that every u gives a Hodge point.

Both recovery maps B2 and B3 are nonzero. More precisely, for each of the 120 coordinate axes e_i of K they are nonzero at e_i. For the representative axis m_u=(0,0,0,1,2,3), the fixed-character slice of stage 110 is contained in the present stable polynomial slice: its representatives P,m_b=(0,0,0,2,4,0),m_c=(0,0,0,3,0,3),m_d=(0,0,0,4,2,0) all have exponents at most four and lie in N. Uniqueness of the full normal graph makes it equivariant under the kernel of the order-six character of this axis; hence the restriction to this axis lies entirely in the five-dimensional fixed slice and equals its normal graph. By the previously replayed five residue coefficients,

    (Phi2(e_i))_b=(3X+1)/2,
    (Phi3(e_i))_c=9X^2/2+5X/3-2Y+47/216.

Thus (B2(e_i))_b=3/2 and (B3(e_i))_c=-2. Coordinate permutations transport this computation to every axis because the residue form and the invariant Betti class both transform by the permutation sign (stage 42), so their pairing and the normal graph are invariant in the appropriate sense. Equivalently, permute the residue computation and the polynomial slice coordinates. This proof uses only the exact stage-110 coefficients, not any assertion about integrability of an axis or about the earlier sixth-order coefficient.

## 3. Stage 112: algebraic arc recovery

Theorem. Let Z be a reduced germ at the origin of the full slice, obtained from a reduced algebraic subvariety defined over k (or a specified algebraic local germ over k), and suppose its complex analytic germ lies in the Hodge locus of the flat transport of v. Let C_Z be its geometric tangent cone, regarded as a cone in K using projection along N. Then:

(i) If C_Z is not contained in {B2=0}, X belongs to k.
(ii) If X belongs to k and C_Z is not contained in {B3=0}, Y belongs to k.
In particular if neither containment holds, the invariant de Rham line descends to k. The two noncontainment hypotheses can be witnessed by different tangent directions. One single coordinate axis in C_Z suffices for both.

Here the tangent cone refers to the reduced actual locus, not the 120-dimensional scheme tangent of the natural Hodge equations. The projection identification is legitimate because every point of the germ lies on y=Phi(u) with dPhi(0)=0, so its tangent cone lies in K.

Proof. We first recall an elementary algebraic curve-selection fact over the algebraically closed field k. For a nonzero k-rational direction w in the geometric tangent cone of a reduced algebraic germ, the blowup of the germ at the origin has an exceptional point corresponding to [w]. The projectivized tangent cone is its exceptional fiber. Choose an irreducible component of the blowup through this point whose generic point is not exceptional (the Rees algebra of the reduced variety embeds in the polynomial algebra; the blowup is the closure of the complement of the center). Cut that component by hypersurfaces over k through the point to obtain a curve branch not contained in the exceptional divisor. One may use an affine embedding and general hyperplane cuts through the point, or the usual dimension-one curve-selection argument; the field k is infinite and algebraically closed. Normalize the curve and choose a k-point over the given point. Its completed local ring is k[[s]], since it is a nonsingular algebraic curve at a k-point. Mapping back to the original germ gives an arc with leading direction w. Equivalently this follows in a blowup chart from writing the original coordinates as one coordinate times the regular direction ratios. It has u(s)=s^m w+O(s^(m+1)), y(s) of order greater than m, with coefficients in k, for some m>=1, after rescaling the parameter or w by a nonzero algebraic scalar. The chosen arc can be taken from a normalized algebraic curve, so its complex germ is convergent and lies in Z. This argument also covers singular branches: m need not equal one.

If C_Z is not contained in the algebraic zero set of B2, there exists a direction w in C_Z(k) with B2(w)!=0 (the cone is defined over k, and a nonempty open has a k-point). Apply curve selection to it. Along that arc the analytic graph identity holds. Comparing coefficients of s^(2m) gives

    [s^(2m)] y(s) = A2(w)+X B2(w).

The left side and the two vectors A2(w),B2(w) are algebraic. Divide any component with B2(w) nonzero to conclude X is algebraic. No smoothness assumption on the Hodge locus is needed.

Now suppose X is algebraic and choose a direction (possibly a different one) with B3(w)!=0. Along its algebraic arc subtract the full polynomial Phi2(u(s)) from y(s), including terms contributed by any higher-order tangent coefficients. Since Phi2 has coefficients over k this subtraction has coefficients in k. At order 3m the result is

    [s^(3m)] (y(s)-Phi2(u(s))) = A3(w;X)+Y B3(w).

All quantities except Y are algebraic, and a nonzero component of B3(w) yields Y in k. In particular this works for an arbitrary nonsymmetric arc tangent to a coordinate axis. It does not require the arc to stay inside the corresponding fixed-character slice, which would generally be too restrictive. The polynomial subtraction is essential for a singular or nonsymmetric arc; reading a raw third normal coefficient without it could introduce extra second-order contributions.

This proves the theorem. The converse field implication for a rational v that descends in de Rham follows from the earlier norm argument: its actual Tate-normalized vector is algebraic because q(v,v) is rational and nonzero. This gives a de Rham–Betti class; it does not give a motivated tensor or potentially invariant l-adic realization.

## 4. Consequences and limits

A useful corollary: if the full reduced Hodge germ of this fixed invariant vector is defined over k, smooth as a reduced germ, and has positive dimension, then the line descends to k. Indeed its tangent space is a nonzero diagonal-invariant linear subspace of K. The diagonal group fixes v and preserves the deformation germ, and its distinct characters on K make every invariant subspace a sum of coordinate eigenlines. It therefore contains a coordinate axis, to which the theorem applies. This is a sufficient condition different from Voisin's surjectivity condition on the natural Hodge scheme. The latter fails (rank 306 rather than 426), and that failure does not rule out a smaller smooth reduced locus. The same corollary holds for a k-defined smooth positive-dimensional invariant reduced subgerm contained in the fixed-vector locus.

For a general k-defined reduced germ the contrapositive gives explicit necessary restrictions:
- if X is transcendental over Q, its whole tangent cone is contained in the proper quadratic zero locus of B2;
- if X is algebraic and Y is transcendental, the cone is contained in the proper cubic zero locus of B3.
In either case no coordinate-axis direction is possible. Properness follows from the nonzero axis evaluations above. This does not imply the cone is zero-dimensional: a proper homogeneous zero locus can still contain many nonsymmetric directions. Nor does diagonal stability of a nonlinear tangent cone force it to contain any coordinate axis; the invariant-linear-subspace argument is restricted to the smooth case.

We have not proved positive dimension, smoothness of the reduced germ, either noncontainment, or that a projected component for v meets the Saito–Schnell component hypotheses at either test parameter. In particular the previously demonstrated sixth-order obstruction in a fixed-character slice cannot be used to manufacture an actual arc tangent to its axis. It excludes arcs staying in that slice, whereas the above theorem is an implication for an arbitrary actual arc. The nilpotent third jet may descend or fail to descend when the reduced locus is just the origin. No inference from Theorem 1 to descent of that jet is made.

Even if this new sufficient condition is established, de Rham descent is weaker than full de Rham absoluteness (which also requires rational Hodge conjugates at the other embeddings), and weaker still than the required potentially Tate realization. No such arithmetic bridge is established. The algebraic invariant rank is excluded by the earlier arithmetic certificates; ordinary rational invariant Hodge rank remains zero or one at both specified fibers. The general Hodge conjecture remains open.

Verification: mathematical deductions and the elementary curve-selection argument, using stages 42, 44 and 110 as stated inputs. No executable files changed, no new numerical period values, no new independent execution of the five-coefficient certificate or full regression/CI. References checked as specified in section 1; the full proofs of the cited external theorem were not independently audited. Independent expert review remains necessary.

Next meaningful work: determine whether the actual reduced germ of the hypothetical fixed vector contains a recoverable tangent direction or whether its tangent cone is forced into the two exceptional algebraic loci, and pursue a justified arithmetic bridge if de Rham descent is obtained. Neither additional finite-height enumeration nor identifying the scheme tangent with an actual reduced tangent cone is a substitute.

Files: this handoff and README summary.
