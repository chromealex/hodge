# BSD — Stage 08 research checkpoint: isolate the remaining lifting obstruction

## What the experiment establishes
The first 53 central-vanishing pure Selmer rank-two curves have both ranks exactly two by explicit rational points and certified Mellin enclosures. Stages 06–07 extend the exact central-value/Selmer census to n<=100000 and a known Cassels-pairing criterion to 2634 eligible curves. The latter is a theorem-based specialization, not general 4-descent.

Write S=Sel_2(E)/E(Q)[2]. For dim S=2 the Kummer exact sequence has quotient Sha(E)[2]. Cassels' alternating pairing on S has radical equal to the image of Sel_4 modulo rational torsion. If the pairing is nondegenerate, S has no Mordell-Weil contribution, so r=0 and Sha[2^infty]=C2 x C2. If the pairing is zero, all of S lifts from Sel_4, but the image of E(Q)/2E(Q) may still be a proper subspace of S.

The 1018 rank-zero examples with zero pairing prove that a full radical does not imply a positive Mordell-Weil rank. Example E_113: h(-452)=8, S has dimension two, the central value is nonzero, and Sha[2^infty] contains C4 x C4. This is a control for any proposed lifting lemma.

Among the 290 central-vanishing curves in this specialized domain, 7 are already covered by the Stage 05 certificates; 283 remain targets for our own certificates. This is not a claim that their ranks are unknown to the literature.

## Precise research target
Seek a proved implication for an infinite subfamily:
  L(E,1)=0, L''(E,1) != 0, dim S=2
  => E(Q)/2E(Q) modulo torsion surjects onto S.

The left-hand side is computably certifiable. The right-hand side is the hard direction of rank-two BSD. A finite enumeration cannot establish this implication. A zero Cassels pairing is only a necessary condition for the intended rank-two conclusion, not sufficient, and even with central vanishing it does not by itself exclude an odd algebraic rank if no parity or Sha-finiteness theorem is assumed. The proof must avoid assuming Sha finite as a shortcut.

Next concrete implementation: general local Hilbert-symbol Cassels pairing; then 4-covering construction and tests on E_17, E_41, E_113. The test should distinguish nondegenerate, degenerate with independently known rank two, and degenerate with independently known rank zero. A general proof or a novel infinite-family theorem has not been achieved.
