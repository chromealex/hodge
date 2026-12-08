# HODGE — stages 205–206: scalar spin ratios and a nonlinear differential equation

Base: 6e293428214113649d0e04b4421fc2e62e6f9067 (stage 204).

Scope. Identify the explicit spinor coordinates of stage 204 with ratios of solutions of the known scalar Yang operator already checked in stages 57–58. Obtain a nonzero scalar algebraic differential equation for W over Q(x) and prove that W is not D-finite over C(x), using its projective monodromy. These results concern analytic germs, not algebraic degrees of their values at fixed parameters. Earlier geometric monodromy, rational period identification, and the full exterior-square operator identity of stage 58 are dependencies. No arithmetic spin-motive comparison is assumed or obtained.

## 1. Stage 205: identify the spinor chart with the scalar solution line

Use theta=x*d/dx. The fifth-order hypergeometric operator for the rational z-model is

    L5=theta^5-x prod_(j=1)^5(theta+j/6).

The known fourth-order Yang operator was recorded and verified in stage 58 (docs/spin-operator.md):

    L4=(1-x)^2 theta^4 + 4x(x-1) theta^3
        +(427x^2-337x)/72 theta^2
        +(278x^2-193x)/72 theta
        +715x^2/768-755x/1296.

For scalar solutions y_i,y_j of L4, the six functions

    g_ij=(1-x)^(3/2)*(y_i theta y_j-y_j theta y_i)

span the five-dimensional solution space of L5. We use the previous exact differential-module identity and rank certificate, not a new verification or claim that this operator was discovered here. Work on the finite cover making the scalar gauge single-valued and, if necessary, the T coordinate and determinant of the rank-five monodromy single-valued. Passing to finite index preserves the earlier connected geometric SO5 monodromy.

Let E be the complex dual of the four-dimensional local solution space of L4. Write Y(x) in E for evaluation of scalar solutions at x. The covectors Y,theta Y,theta^2 Y,theta^3 Y are independent at every ordinary point, since a fundamental jet matrix is invertible. There is a one-dimensional kernel of the map from the exterior square of the solution space to the rank-five scalar solutions, by the rank statement of stage 58. This kernel is monodromy invariant, so it defines a nonzero alternating form omega on E, preserved up to scalar. It is nondegenerate: its radical is invariant under the monodromy, and the rank-four local system is irreducible on the finite cover, as proved in stage 58. Thus the rank-five period vector can be identified, by a constant invertible comparison and the scalar gauge, with Y wedge theta Y in the primitive subspace

    H=ker(omega: Lambda^2 E -> C).

In particular omega(Y,theta Y)=0 identically. Differentiating gives omega(Y,theta^2 Y)=0. The period vector and its derivative therefore span the two-plane

    Y wedge span(theta Y,theta^2 Y) = Y wedge Y^perp

in H (perpendicular with respect to omega); both sides have dimension two. The derivative of the scalar gauge merely adds a multiple of the period vector. This is the same maximal isotropic plane as F of stage 204: the nondegenerate symmetric wedge form on H is proportional to the prior period pairing under the constant comparison, by irreducibility and monodromy invariance up to scalar. In detail the rank-four group lies in GSp(E,omega); its induced action on the primitive wedge preserves the wedge pairing up to the determinant character, and the rank-five action on the cover is orthogonal. The scalar gauge is single-valued there, so the two pairings agree up to a nonzero scalar by irreducibility (the similitude on the wedge pairing must be trivial for the connected group). Equivalently the two-dimensional wedge plane is isotropic for the actual rank-five form, as also follows directly from the previous period identification.

The map

    P(E) -> OG(2,H), [Y] -> Y wedge Y^perp

is an algebraic isomorphism: the symplectic group is transitive on lines, and the induced primitive exterior-square map realizes the projective special orthogonal action. For an elementary inverse, two independent decomposable bivectors spanning such an image have unique common factor line, the intersection of their two support planes. Transitivity of SO5 on isotropic two-planes, or the projective spinor description of stage 204, proves surjectivity. The inverse common-factor map is algebraic on the relevant charts, since it is obtained as a one-dimensional kernel of constant-rank linear equations. Both this isomorphism and the explicit Veronese chart of stage 204 identify OG with P^3. Their composition is an automorphism of projective three-space, hence projective linear: the pullback of O(1) must be O(1) since the automorphism and its inverse act on the integral Picard group and preserve the ample generator; the linear sections of O(1) then give the projective matrix.

Consequently there is a constant invertible complex linear change of basis of the four scalar solutions such that their ratios give the spinor coordinates of stage 204:

    (1,a,r,tau) = (y0,y1,y2,y3)/y0,
    W=-2a=-2*y1/y0.

Here y0,...,y3 are scalar solutions of L4, and the equality is on the chosen analytic chart, with y0 nonzero there. The coefficients of the constant change of basis have not been proved algebraic in a specified arithmetic Frobenius basis. Nor are we asserting that y0 or y1 is a normalized G-series at zero. This argument identifies ratios without requiring the still conditional rational geometric spin comparison to parabolic cohomology. It does not independently construct an arithmetic realization or make the scalar solutions periods of a fixed abelian variety.

## 2. Stage 206: a scalar nonlinear equation over Q(x)

Divide L4 by (1-x)^2 to write

    L=theta^4+A3 theta^3+A2 theta^2+A1 theta+A0,

where all A_i are explicit rational functions from section 1. Let w be any ratio z/y of independent scalar solutions of L, including W by replacing z with -2*y1. Derivatives w_j below mean theta^j w, not derivatives in L=log(1/x). The identities L(y)=L(w*y)=0 and the Leibniz rule give the third-order annihilator

    R0 * (y,theta y,theta^2 y,theta^3 y)^t = 0,

with row

    R0 = (
      w4+A3*w3+A2*w2+A1*w1,
      4*w3+3*A3*w2+2*A2*w1,
      6*w2+3*A3*w1,
      4*w1
    ).

Let C be the usual 4x4 theta companion matrix of L, with the three superdiagonal ones and last row (-A0,-A1,-A2,-A3). Recursively set

    R_(j+1) = theta R_j + R_j C,  j=0,1,2.

Differentiating a vanishing row pairing gives the next vanishing row pairing. The jet vector of the nonzero solution y is nonzero at every ordinary point. It follows that W satisfies the explicit scalar differential polynomial equation

    det([R0; R1; R2; R3]) = 0.

The equation is over Q(x), has differential order at most seven, and is homogeneous of degree four in the derivatives of w (rows are linear in those derivatives). No unspecified spin basis coefficients remain. It is a necessary scalar differential identity; we neither claim minimal differential order nor that every germ solving it is the ratio of two independent solutions.

The polynomial is not identically zero. At an ordinary parameter assign formal independent jets w1=w2=w3=0, w4=1, w5=w6=w7=0. The four rows form a lower triangular matrix with diagonal binom(4+j,4), j=0,1,2,3, equal to (1,5,15,35). To see this without any assumptions on the A_i, R_j expresses theta^j[L,w]y after reducing higher derivatives by L. At the assigned jets the leading term theta^(4+j)(w*y) contributes binom(4+j,4)*theta^j y, and all other terms have y-derivative order less than j; every term with fewer than four derivatives on w vanishes. No higher y derivative needs reduction for these surviving terms. Thus the formal determinant is 2625, independent of the parameter and coefficients. This proves a nontrivial differential equation, not merely a formal determinant with identically dependent rows.

## 3. W itself is not D-finite

Although W is a quotient of solutions of a linear differential equation, it cannot satisfy a nonzero homogeneous linear differential equation over C(x). The proof uses the earlier connected geometric SO5 monodromy and the spinor identification above. On the finite cover the projective rank-four monodromy is dense in PGSp4=PSp4: it acts through the primitive exterior square, whose projective representation identifies PGSp4 with SO5 (the scalar center is killed). The rank-five geometric closure is the full SO5, hence the projective closure on P(E) is the full projective symplectic group. This is a geometric statement and does not imply the corresponding arithmetic comparison at a special value.

There are independent coordinate linear forms s0,s1 on E such that W=-2*s1(Y)/s0(Y). The projective symplectic group contains, for every complex c, an element whose action on these two forms replaces s0 by s0+c*s1 and fixes s1. Indeed any such map on their two-dimensional span preserves the restricted alternating form, whether it is zero or nondegenerate; symplectic Witt extension gives the full isometry. The resulting functions of x are therefore rational transformations W/(1-c*W/2). They belong to the family obtained by applying the algebraic group to the period line.

Suppose the branches of W spanned a finite-dimensional complex vector space of germs of dimension n. In particular this would hold if W were D-finite, since the continued branches would solve the same fixed linear equation and would belong to its finite-dimensional solution space at an ordinary basepoint (avoid its finitely many singularities). Choose n basis germs among the branches, and n+1 arbitrary nearby evaluation points avoiding their poles. The augmented evaluation determinant of the basis germs together with any monodromy-transformed W is zero. At those fixed evaluation points the determinant is a rational function of the projective monodromy matrix; after clearing denominators it is a polynomial identity on the dense monodromy group, hence also on its algebraic closure. At points of the group for which all evaluations are defined, the original determinant is therefore zero. Varying the evaluation points gives the same linear dependence of germs for every transformed W, including W/(1-c*W/2) for every nonzero c with no pole at the basepoint. For clarity the implication from evaluation determinants to dependence follows by choosing n evaluation points at which the basis evaluation matrix is invertible, solving for the n coefficients there, and varying the last evaluation point. Such points exist by independence of the basis germs.

But infinitely many distinct nonzero c give functions linearly independent over C: a finite relation among the rational functions z/(1-c*z/2) would have a distinct simple pole for each participating c, forcing every coefficient to vanish; substitution z=W(x) preserves a nonzero rational identity test because W is nonconstant by stage 204. This contradicts the finite-dimensional span. Meromorphic continuations can be considered on paths avoiding their discrete poles. Clearing denominators and choosing ordinary basepoints ensures the same argument applies to a putative linear differential equation. Thus W is not D-finite over C(x). In particular it cannot itself be a G-function (D-finiteness is part of the definition), even if expanded at a point where its Taylor coefficients happen to have suitable arithmetic growth. This does not prevent its numerator and denominator from having suitable G-function descriptions, or a method using a simultaneous system of G-functions.

## 4. Arithmetic consequence and the remaining task

At a fixed ordinary algebraic point x the necessary condition of stage 202 is still [Q(W(x)):Q]<=2 if the rational Hodge line exists. The new expression as a ratio gives the exact remaining target: rule out an algebraic-coefficient relation of the form -2*y1(x)-w0*y0(x)=0 for w0 of degree at most two, in the identified (but not yet arithmetically normalized) spinor chart. The scalar differential equation is an identity of functions and contains no such specialization theorem. A solution of a nonzero nonlinear differential equation may have algebraic values at algebraic arguments. Non-D-finiteness likewise does not imply numerical transcendence. No linear G-function specialization theorem is invoked; in particular one cannot treat W as a single G-function.

The two marked points 8/1331 and 27/125 remain unresolved. No algebraic degree lower bound for either value, no proof of the required comparison of constant basis changes, no rational Hodge rank improvement (both remain 0 or 1), no proof or counterexample of the general Hodge conjecture, and no priority claim. Further work needs a genuinely pointwise argument or a justified arithmetic comparison rather than another differential elimination alone.

## 5. Verification

Run node audit/stage206-spin-ratio-equation.mjs from the repository root. Executed the exact JS audit in the tool runtime: PASS, 36 counted checks. At four rational ordinary centers it expands the known L4 coefficients in log(x/x0), builds rational Taylor jets for three pairs of solutions from specified rational initial conditions, computes their ratios and verifies the four annihilator rows and determinant. It separately verifies the triangular formal-jet witness and determinant 2625 at those centers. These finite fixtures only check the algebraic recurrence; the Leibniz and triangular arguments prove the all-input equation, and the density argument proves non-D-finiteness. No actual marked period solutions were numerically evaluated. Earlier exterior-square identity, irreducibility, geometric period and polarization comparisons were used as dependencies, not independently rebuilt. No full historical regression, CI run or referee review.

Files: this handoff, the exact scalar-ratio audit and README summary.
