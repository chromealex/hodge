# BSD Stage 22 — generalised Kato class hypotheses and exact local Mordell–Weil lines

Stages 20 and 21 reproduced on the user's Mac, with all 506 rank equalities certified. This stage targets the missing rank-two converse, not another finite 2-descent.

## Literature audit

Francesc Castella, *Generalised Kato classes on CM elliptic curves of rank 2*, https://arxiv.org/abs/2204.09608 (updated manuscript dated March 22, 2026), Theorems A, C, 6.3.2 and 7.0.1. For a CM elliptic curve over Q, a good split odd prime p, positive even analytic order, and a known infinite-order rational point, the theorem gives a nonzero fine Selmer class kappa_p when dim_Qp Sel(Q,V_p E)=2, for auxiliary characters satisfying the paper's Choice 3.2.2. It also relates nonvanishing to that dimension. The class is not thereby proved to be in the rational Mordell–Weil subspace. The theorem's Selmer-basis construction involving a derived elliptic unit assumes finiteness of the p-primary Sha in Theorem B of the updated manuscript; do not use that assumption to prove finiteness. Earlier versions have different theorem lettering.

For our curves, p=1 mod 4 and p not dividing 2n gives good ordinary reduction, and the central zero plus sign +1 is already known. Stage 17 proves the *2*-infinity Selmer corank is two. It does NOT give the dimension at the good ordinary odd prime p. The point witness proves the local restriction is nonzero, but neither a Kato class nor that odd-prime dimension is computed here.

Related source: B. Banwait, arXiv:2609.08431 (September 2026), https://arxiv.org/abs/2609.08431, gives a criterion relating a second cyclotomic p-adic Taylor coefficient to a unit regulator and vanishing p-primary Sha, under a rank-two hypothesis. Its hypothesis cannot supply a missing second rational point. Do not equate classical L'' with the p-adic derivative.

## Exact localization of rational witnesses

Take the first good ordinary prime p among 5,13,17,29,37. Count E(F_p) exactly and put m=#E(F_p). In this range m is prime to p (checked by direct enumeration). Use integer Jacobian triples (X,Y,Z) with x=X/Z², y=Y/Z³, Y²=X³−n² XZ⁴. Standard chord-and-tangent addition and doubling are evaluated without rational division. Remove weighted common powers of p after each step; this preserves the point. Check the original and final curve equations exactly. For non-torsion P, [m]P is a nonidentity point of the formal kernel, so its p-primitive coordinates satisfy v_p(X)=v_p(Y)=0, v_p(Z)>=1. The formal parameter t=-XZ/Y is in pZ_p, and the elliptic logarithm is an isometry there. Hence the valuation of log_p(P) is exactly v_p(Z), since m is a p-adic unit.

For the short model y²=x³−n²x, the invariant differential in t is (1+O(t⁴))dt with integral coefficients. Thus log(t)=t+sum_(j>=5) c_j t^j/j, c_j in Z_p. If v_p(t)>=w>=1 and p>=5, j*w-v_p(j)>=w+3 for j>=5. It follows that log_p(P)/p^w modulo p³ equals t([m]P)/(m p^w) modulo p³. Compute this residue by exact integer division and modular inversion, with no floating-point or numerical logarithms. For a row take w to be the minimum exact valuation over its known points.

If P,Q are independent rational points, their images form a Q_p basis of the rank-two MW subspace. Put A=log_p(P)/p^w, B=log_p(Q)/p^w. The kernel line in that basis is spanned by (-B,A); at least one coordinate is a unit. The report stores its reduction modulo p³. This is a line in a p-adic vector space, NOT a rational point or an independently computed generalised Kato class. The exact line cannot contain a nonzero vector with rational coefficients: clearing denominators would give a non-torsion integral linear combination of P,Q with zero logarithm, contrary to injectivity of the formal logarithm on E_1(Q_p). For a single known point the restriction on its Q_p span is nonzero; its full Mordell–Weil rank could be two. With no known point, no negative assertion about localization follows.

## A sufficient missing lemma

Write S_p=Sel(Q,V_p E), W_p=E(Q) tensor Q_p, D_p=T_p Sha tensor Q_p. The exact sequence 0 -> W_p -> S_p -> D_p -> 0 separates rational points from infinitely divisible Sha. If a nonzero fine Selmer class is proved to lie in W_p, then dim W_p>=2: rank zero is impossible, and a rank-one W_p has injective localization because the logarithm of its generator is nonzero. Since Monsky bounds the rank by two in our family, this would prove rank two and kill the entire 2-primary Sha. In particular, if a genuine nonzero fine Kato class can be constructed and proved to have zero image in D_p, the desired algebraic conclusion follows. This is a sufficient criterion, not a proof of its premise. Neither a finite set of p-adic residues nor the equality dim S_p=2 alone establishes this rational origin.

The main research gap is therefore a geometric or cohomological argument proving the vanishing of the image in D_p without assuming Sha finite. A rank-two Kato nonvanishing theorem by itself does not close it. At a good ordinary prime, the condition dim S_p=2 also needs a separate certificate; a CM main conjecture can give a bound through a suitably proved p-adic L-function calculation, but that only addresses the dimension, not rational origin.

## Results
{
  "candidates": 3453,
  "curvesWithNonzeroLocalization": 1469,
  "rankTwoFineMordellWeilLines": 506,
  "onePointCases": 963,
  "noWitnessCases": 1984,
  "ordinaryPrimeDistribution": {
    "5": 966,
    "13": 418,
    "17": 81,
    "29": 4
  },
  "commonLogValuationDistribution": {
    "1": 1350,
    "2": 106,
    "3": 10,
    "4": 2,
    "5": 1
  },
  "primitiveAtP": 1350,
  "nonprimitiveAtP": 119,
  "provenOddPrimeSelmerDimensionTwo": 0,
  "computedGeneralisedKatoClasses": 0
}

All available point witnesses in Stage 20 have been localized, and exact fine MW line residues were obtained for every known rank-two curve. The implementation and group-law, inverse and logarithm-additivity checks ran in the JavaScript tool runtime. The Node runner also rechecks all prior rank bounds and replays the complete report. Mac replay pending. No new rational generators, actual Kato classes, odd-prime Sha finiteness claims or new general BSD theorem are asserted by this stage.

## Reproduce

```sh
node bsd/kato-localization-run.mjs
```
