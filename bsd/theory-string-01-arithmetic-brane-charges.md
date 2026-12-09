# BSD-STRING-01 — arithmetic B-fields and exact numerical brane charge defects

Base 414e64c4c0ae8b0cd17255471e281f70c5e49309. New direction in the existing research/birch-swinnerton-dyer branch. The goal is to find an independent arithmetic restriction via the mathematics of string dualities, rather than assume a physical model over Q. This stage establishes exact categorical charge invariants for each individual hypothetical Sha class and explains why complex topological K-theory loses the relevant information. It does NOT prove that Sha is finite or nontrivial, bound its order or rank, close any new prime, or establish the complex BSD leading coefficient.

## 1. Published bridge and inherited arithmetic

Let E=E34:y^2=x^3-1156x over Q (the argument also holds for any elliptic curve over Q), with origin O. For xi in Sha(E/Q) of exact order n (including n=1 for zero), let C=C_xi be its genus-one torsor. Use the classical natural isomorphism Br(E)_O = ker(O^*:Br(E)->Br(Q)) ~= H^1(Q,E). The proof via Hochschild-Serre, Tsen and the Picard degree splitting is in theory-heat-brauer-splitting-dimension.md and Ramachandran–Rosenberg Theorem 1. Let beta correspond to xi. Normalization implies beta restricts to zero on every E_(Q_v), not merely to a constant local Brauer class. It is zero on E_Qbar as well.

Published source actually inspected: Niranjan Ramachandran and Jonathan Rosenberg, Derived categories of curves of genus one and torsors over abelian varieties, Math. Res. Lett. 32 (2025), 293–318, arXiv:2212.14497v2, https://arxiv.org/pdf/2212.14497. PDF indices 2 and 6 (printed preprint pp.3,7) visually inspected on 2026-12-09. Theorem 1 gives the normalized Brauer isomorphism; Theorem 2 gives the Q-linear Fourier–Mukai equivalence

    D^b(C) ~= D^b(E,beta^{-1}).

Remark 3 discusses physical orientifold duality over R; section 3.1 gives the twisted universal Poincare kernel and its base change to ordinary Mukai duality. Use only the genus-one statement. Jonathan Rosenberg, Algebraic K-theory and derived equivalences suggested by T-duality for torus orientifolds, J. Pure Appl. Algebra 221 (2017), 1717–1728, https://arxiv.org/abs/1604.04535, abstract retrieved; Doran–Mendez-Diez–Rosenberg, String theory on elliptic curve orientifolds and KR-theory, Commun. Math. Phys. 335 (2015), 955–1001, https://arxiv.org/abs/1402.4885, abstract retrieved. These concern real/complex orientifold duality and twisted KR groups, not arithmetic Sha finiteness. No physical string vacuum defined over Q is asserted. The earlier arithmetic note proves per(beta|Q(E))=ind(beta|Q(E))=n using Cassels' period-index theorem for locally soluble genus-one torsors. Retain that arithmetic input; no claim that these classical results or derived equivalence are original.

## 2. Numerical K-theory and geometric image

Define N(C) to be K_0(D^b(C)) modulo the radical of the Euler pairing (on either side, since on a genus-one curve it is alternating). Define N(E,beta^{-1}) similarly for twisted objects. Use actual algebraic coherent sheaves and their derived category, not merely Galois-invariant geometric classes. The proper smooth curve categories have well-defined Euler characteristics of Ext groups. Scalar extension preserves the Euler pairing by proper coherent base change.

On C over an algebraically closed field the numerical class of a perfect complex is (rank,degree) in Z^2, with Euler form

    <(r,d),(s,e)> = r e - s d.

This follows from genus-one Riemann-Roch and additivity. Over Q every line bundle has degree divisible by n: its divisor is rational, and degrees of closed points are divisible by n by restriction/corestriction applied to xi. Conversely there is an actual Q-line bundle of degree n. The degree-n Picard torsor has a rational class since n xi=0; the obstruction to an actual line bundle in Br(Q) vanishes everywhere locally because C(Q_v) is nonempty, hence globally by Brauer–Hasse–Noether. Genus-one Riemann-Roch supplies an effective divisor of degree n. It consists of a single closed point of degree n since every closed point degree is a positive multiple of n. Thus the image of the degree map on Pic(C) is exactly nZ.

A virtual class has integral rank and its determinant is an actual line bundle; its degree is in nZ. Conversely O_C and the class of a degree-n closed point give (1,0) and (0,n). The image of K_0(C) in the geometric numerical lattice is exactly Z direct sum nZ. Its Euler form is nondegenerate over Q, so the kernel of the geometric numerical map is exactly the radical over Q: orthogonality to both generators forces both coordinates zero.

Choose a geometric point of C to identify C_C with E_C. Trivialize the twist on E_C using the universal degree-zero Poincare kernel normalized at O, which has degree zero also on the other fibers after choosing the point of C. The geometric Fourier–Mukai transform acts numerically by (r,d)->(d,-r), with inverse or overall sign depending on convention. Apply it to O and a skyscraper to verify the matrix. A different geometric point changes this transform by translation and tensoring by a degree-zero line bundle, preserving numerical coordinates. An arbitrary gerbe trivialization may shift the degree by an integer multiple of rank but preserves the lattice nZ direct sum Z. It follows that

    Lambda_xi := image(K_0(E,beta^{-1}) -> N(E_C))
              = nZ direct sum Z,
    N(E,beta^{-1}) ~= Lambda_xi,
    [N(E_C):Lambda_xi]=n.                                (1)

The map includes geometric untwisting followed by the numerical quotient; no injectivity of full K_0 base change is asserted. For every completion Q_v, the locally untwisted category has full geometric numerical image Z^2 since E has its rational origin there. Thus the cokernel of the global-to-geometric numerical map is Z/n and all corresponding local cokernels vanish. This is a local-global descent defect of the charge lattice, not identification of the entire Sha with one cyclic charge group.

## 3. Minimal rank and Euler discriminant

Every beta^{-1}-twisted vector bundle of positive rank r has n|r, either by (1) or by restricting to the generic point and using the division-algebra index. There exists an actual twisted vector bundle of rank exactly n. Take the closed point of C of degree n obtained above; its skyscraper transforms under the relative Poincare kernel to the pushforward of a twisted line bundle along the finite flat degree-n projection from that closed point times E to E. There are no higher direct images and the pushforward is locally free of rank n in the twisted sense. One may use the inverse transform and adjust the sign of the class; either twist has the same minimal rank. Consequently the endomorphism algebra is Azumaya of degree n on E representing beta or its inverse according to convention (take the opposite algebra if needed). No representative of smaller degree exists. This also realizes on the whole curve the generic index computed earlier.

In basis (n,0),(0,1) the Euler pairing has matrix [[0,n],[-n,0]]. The determinant is n^2. The dual with respect to the Euler form, inside Lambda_xi tensor Q, is Z direct sum (1/n)Z, so

    Lambda_xi^*/Lambda_xi ~= (Z/n)^2,     |det Euler|=n^2. (2)

The form is alternating, not a positive quadratic form. The order of the individual class is recovered either from (1) or the positive square root of the Euler determinant. The group in (2) is not Sha and is not the topological twisted K-group. Distinct classes of the same order, if they exist, give identical numerical lattices.

## 4. Limits of complex string charges and next independent target

For the fixed complex elliptic curve, K^0_top(E(C))=Z^2 by rank and first Chern class (complex bundles on a two-dimensional CW complex), and H^3(E(C),Z)=0. Thus the arithmetic Brauer twists, already geometrically trivial, do not produce distinct topological twists there. Ordinary complex topological K-theory cannot distinguish any of the arithmetic classes. Local categories are also untwisted because xi is everywhere locally trivial. The obstruction is rational descent of objects, not a constraint on the geometric rank-degree lattice itself. A finite-rank complex physical charge lattice cannot be used as if it were a finite group of arithmetic charges.

A rank-two ambient lattice admits nZ direct sum Z for every positive integer n. Neither its fixed rank nor integrality of the restricted Euler pairing gives a uniform bound on n. No physical requirement of unimodularity of the rationally descended lattice has been established; imposing it would amount to demanding n=1 in (2). The degree-n Azumaya construction gives objects of growing ranks even though the underlying E is fixed. Merely describing classes using brane terminology is not a new uniform upper bound.

A precise target for later STRING stages: produce, for every arithmetic twist beta_xi, an actual twisted object with nonzero rank bounded in absolute value by a fixed integer B, by a theorem independent of xi's order. Then n divides that rank, so lcm(1,...,B) annihilates all Sha. Since Sha[D] is finite for fixed D by finite D-Selmer, this proves finiteness. Conversely finiteness provides such a bound via the exact rank-n bundles, so bounded-rank existence is equivalent to finiteness. No independently constructed bounded-rank object is supplied here. Another direction is to encode the Cassels–Tate pairing through arithmetic categorical descent rather than the single-sector Euler pairing, which cannot detect different classes of equal order. No claimed pairing comparison yet.

## 5. Checks and handoff

The companion string-charge-lattice-check.mjs checks lattice models for n=1..64: the alternating Euler matrix, the dual lattice quotient representatives, the index and the Fourier–Mukai coordinate transformation. An initial exploratory check used ordinary floating-point fractions and failed an exact equality; the saved version stores rational coordinates with common denominator n and uses BigInt exclusively. Executed 99936 exact integer checks in the connector JavaScript runtime. These are checks of elementary lattice algebra only, not computations of actual torsors or Sha classes of E34. All statements for arbitrary n follow from the proofs above, not extrapolation. No repository-wide test suite or formal proof-assistant verification. No independent specialist review or comprehensive priority search of the numerical charge formula. All general inputs (Cassels, Riemann–Roch, Mukai and Ramachandran–Rosenberg) are known. The numerical charge descent calculation is recorded as a deduction with novelty unverified, not claimed as a new worldwide theorem. The new research direction remains in the BSD branch, retaining earlier certificates.

Next STRING-02: examine interactions between two distinct arithmetic twists, and whether a categorical pairing or a common bounded-rank construction can provide independent information. Avoid relabeling the usual Cassels–Tate pairing or assuming a physical consistency constraint applies to arithmetic descent. No new primary vanishing or general BSD proof.
