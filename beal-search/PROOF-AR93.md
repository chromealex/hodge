# PROOF-AR93 — Exact rational-image reconstruction and one-parameter Chabauty

## Scope
Continue AR85 and AR92. Let E=Q(X), X^3=5, e=1-4X+2X^2, T: Tr(e^4 z^11)=0 and C: 1+3Y^2=4 U^11/e. The following is an exact equivalence for T, not a proof of the Beal family; the earlier reduction remains conditional and nonrational forms remain open.

## 1. Inverse reconstruction
For a rational projective point of T write W=e^4 z^11=bX+cX^2. Neither z nor W vanishes. AR85 gives Y=(b-cX)/(b+cX) and U=N(z)/(e z^3). If c=0 or b=0 then Y=+1 or -1 and U^11=e, impossible because e is not an eleventh power (AR84, or its nonzero unit logarithm AR82). Thus t=b/c is a finite nonzero rational number. Conversely suppose (U,Y) in C(E) satisfies Y=(t-X)/(t+X) for a rational t. Put H=t^3+5 and V=t+X. Both are nonzero since X is irrational. Direct substitution yields
 U^11=e H/V^3.
Taking norms gives N(U)^11=1, hence N(U)=1. Define z=1/(X U^4 V). Then
 V=e^4 H^4/(U^4 V)^11,
 X V=e^4 (5H)^4 z^11.
Thus e^4 z^11=X(t+X)/(5H)^4 has trace zero. The reconstructed projective point maps back to (U,Y): its ratio b/c is t and N(z)=1/(5H), so N(z)/(e z^3)=U^12 V^3/(e H)=U. Conversely the original z and reconstructed z have eleventh powers differing by a rational factor, so their ratio is rational: if a in E has a^11 in Q, the degree of Q(a) divides 3 and a^11 rational implies degree 1 (alternatively take norms, a^33=N(a)^11, hence a^3=N(a), then Bezout). Consequently this is a bijection between T(Q) and the affine points on C(E) with (X(1+Y)/(1-Y)) in Q, with Y != 1. The exceptional point at infinity on C is not an image; t=0 cannot occur by the same unit obstruction. No independent norm or cube-class filter is necessary once this exact rationality condition holds.

## 2. A smaller p-adic target
Choose a rational prime p of good reduction splitting E, outside 2,3,5,11; write X_i,e_i for the three p-adic conjugates. In a disk where t is finite, V_i nonzero and U_i nonzero, the exact restricted image is contained in the one-parameter analytic locus
 Y_i=(t-X_i)/(t+X_i), U_i^11=e_i (t^3+5)/(t+X_i)^3.
The implicit function theorem supplies a unique analytic branch of U_i near each chosen nonzero solution. This is a one-dimensional locus in the product of three genus-five curves. For the differential basis U^j dU/Y, j=0..4, the tangent of its Abel-Jacobi image has coordinates
 D_(i,j)=3 e_i X_i U_i^(j-10)/(11 (t+X_i)^2).
Indeed differentiate the curve equation and the rational Y expression; the formula extends across Y=0 by regularity where U is nonzero. At the known AR85 point t=-2 and U_i=1, each five-coordinate block is constant and nonzero.

Let L be the Q_p-span of the simultaneous abelian logarithms of J(E), inside the 15-dimensional product Lie algebra. Its dimension is at most rank J(E). For any linear functional killing L, its composition with the logarithm of the Abel-Jacobi image relative to a known global point vanishes at every rational image point. If D is not in L at that known point, at least one such analytic function has nonzero derivative. It then has an isolated zero there by the p-adic inverse function theorem. This is a precise local criterion, not a global point classification or a computable certificate without a verified upper bound on L. Other disks, poles and uniform precision remain to be handled.

AR92 implies rank <=12 if R_high<=2, or independently if r11-c(1)<=1. This meets the usual dimension heuristic for restriction-of-scalars Chabauty (S. Siksek, Explicit Chabauty over number fields, Algebra Number Theory 7 (2013), 765–793, https://arxiv.org/abs/1010.2603). The one-dimensional constrained locus instead requires only rank <=14 for the existence of a nonzero annihilator, not for transversality. AR92 gives this if R_high<=3 or r11-c(1)<=3. Rank alone does not ensure D outside L, nor that all zeros can be classified. No class components, logarithms, or saturation have been computed here.

## 3. Verification and handoff
The algebraic identities above are exact. verifyAR93.mjs tests the inverse on split finite-field points with norm-one U and on the known point, and checks the differentiated equation. Finite tests do not establish p-adic transversality. Classical restriction-of-scalars Chabauty and Bezout descent credited; the specific inverse formula and restricted tangent application are PRIORITY UNRESOLVED, no comprehensive novelty audit. Next compute certified class components and a certified logarithm span or alternative annihilator; use the explicit tangent to test isolation and then cover all residue disks. No family closure.
