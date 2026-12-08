# HODGE — stages 253–254: complete generic period ideal and algebraic subfield

Base: c4e5d1a97c877f038ccb792f9fff887c462e4380.

## 253. Full ideal, not merely dimension

Let k=K(z), K=Q(zeta_6), and F,J,H be the matrices of stage 251. Assume its exact Gram identity and full connected geometric SO5 monodromy. Write S=k[X_ij]/(entries of X J X^t-H). Since H and J are nonsingular, det(X) is a unit. Over an algebraic closure of k this scheme is isomorphic to O5 by choosing an isometry. It is smooth, with exactly two irreducible components, each of dimension ten (the determinant components of O5).

Taking determinants gives
    det(X)^2 = det(H)/det(J) = 288^2/(1-z)^5.
The right side is nonsquare in k, as its valuation at z=1 is -5. Thus Galois interchanges the two geometric components. Smoothness implies reducedness, and transitivity on geometric components implies irreducibility over k; S is a domain of dimension ten.

Evaluation X -> F gives a homomorphism S -> k(F). Its prime kernel must be zero: the image has fraction field of transcendence degree ten by stage 251, whereas any nonzero prime in this finite-type domain has quotient of strictly smaller dimension. Therefore the fifteen Gram equations generate the entire ideal of generic algebraic relations among the 25 jet entries over k. This includes all polynomial relations, not just quadrics; rational relations follow by clearing denominators where defined.

## 254. Algebraic part and geometric components

Put s=(1-z)^(-1/2), choosing the germ s(0)=1. Stage 251 gives det(F)=288*s/(1-z)^2, so s belongs to k(F). Let L=k(s). Over L the determinant condition det(X)=288*s/(1-z)^2 selects one component. It is geometrically integral: after algebraic closure it is an SO5 torsor. Its coordinate ring has fraction field k(F) by the same evaluation/dimension argument. Geometric integrality implies that L is relatively algebraically closed in k(F). Hence the entire relative algebraic closure of k in the differential field is exactly L, of degree two.

In particular no additional algebraic function of z can be obtained rationally from these jets unless it lies in L. This is a generic function-field statement and does NOT identify the algebraic part of any specialized value field.

The projection to the first two rows has generic image the independent isotropic-pair locus I from stage 250. Over the algebraic closure and on either oriented component the fiber is the pointwise stabilizer of an ordered maximal isotropic frame. In a Witt decomposition U + W + U*, with U two-dimensional, W one-dimensional and Gram matrix [[0,0,I],[0,1,0],[I,0,0]], an element fixing U pointwise must have block form
    [[I,a,B],[0,1,-a^t],[0,0,I]],
where B+B^t=-a a^t. (The middle diagonal entry is +1 by determinant one.) Hence B=S-a a^t/2 for skew S of size two. There are exactly three free coordinates: two in a and one in S. Multiplication gives (a,S)*(b,T)=(a+b,S+T+(b a^t-a b^t)/2). Thus the geometric fiber is a torsor under a three-dimensional unipotent group, with underlying variety affine 3-space after a choice of point. This explains the dimension drop 10 -> 7 without losing any hidden discrete component inside a fixed orientation.

## Scope and next target

The generic ideal is now explicit, and the sole generic algebraic extension is identified. These are deductions conditional on stage 251 and its historical dependencies, not numerical extrapolations. Neither result transfers a complex Hodge relation to a finite place or supplies a bound on a hypothetical class at either marked point. The two fixed ranks remain unresolved. The next genuine obstacle is specialization: prove an additional-relation exclusion at the actual algebraic parameters, or construct the missing cycles. No claim of a general Hodge proof.

Audit: the accompanying exact integer test verifies the Witt stabilizer formulas after clearing denominators (using even a), including the multiplication law and determinant parity. It does not prove monodromy or specialization. Exact BigInt checks executed in JS runtime: PASS, 1250 checks. No full regression or external review.
