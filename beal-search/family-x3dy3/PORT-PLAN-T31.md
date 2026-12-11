# Porting the AR85–146 chain to T_(3,1)  (A^3+B^11=3^s Z^3)

Curve data (curve/basics.py, verified exactly):
- E=Q(X), X^3=3, eps=X^2-2 (fundamental unit, N(eps)=1), h_E=1.
- T_(3,1): Tr(eps (u+vX+wX^2)^11)=0, known point z=X (W=eps X^11=81X-54X^2), from 2^3+1^11=9.
- Genus-5 quotient C: 1+3Y^2 = 4 eps^(-3) U^11 (after U -> eps U), point P=(U,Y)=(1,(3+2X)/(3-2X)).
  [D=5 control: same script gives AR85's 1+3Y^2=4 eps^(-1) U^11, P=(1,-(X+2)/(X-2)).]

| AR stage (D=5) | content | D=3 status |
|---|---|---|
| AR85 | quotient T -> C, point | DONE (basics.py) |
| AR86 | J(E) torsion-free | generic: 1+p^5 gcd = 22 (p=17,29,41,...); 2-torsion 0 since x^11-c irreducible (c not an 11th power); 11-torsion 0 by AR87 phi-kernel character. To write up. |
| AR87 | rank identity, phi=1-sigma, J(F0)[phi]=0 | generic (only uses sqrt(-3) not in F0) |
| AR88 | Cl(K)=1, first layer = line of P | Cl(Q(3^(1/3),zeta3))=1 certified (bnfcertify); P-evaluation nonzero: TODO |
| AR89–92 | filtration, unit multiplicities, local images at 11 (weights) | multiplicities generic; local images at the two places over 11 must be recomputed (curve constant differs) |
| AR96–99 | class components c_i | Cl(F+)[11]=0 CERTIFIED for D=3 (degree 15, bnfcertify flag 1, class15.py); degree-30 run started |
| AR98/104 | explicit units in weights 6–9 + local minors at 11 (AR144 §2) | TODO (D-specific numbers) |
| AR119–127 | 2-adic "bad-place line": all rational t in the 11-adic disc of P | TODO (D-specific, hardest to automate) |
| AR142–146 | uniform expansion, local logs at 11, trace rows, functional f, f(c)!=0 | TODO (D-specific numbers; the decisive test) |
| AR63/64 | j=0 exclusion (Coleman at 7) | 7 inert in Q(3^(1/3)) (3 mod 7 is a noncube) -> AR64 applies |

Plan: do the decisive local test (AR142–146 analogue: does the functional f with f(P)=0 have f(c)!=0?) early,
because if it fails for T_(3,1) the rest is not worth porting.

## Progress 2026-12-11 ~12:40 UTC
- Reduction D3-1 written (D3-REDUCTION.md), sent to reviewer.
- AR93 analogue: Y=(t-X)/(t+X), U^11 = eps^3 (t^3+3)/(t+X)^3; known point t0=-3/2 (2^3+1=9).
- AR145 §1 analogue (curve/cover11.py, control D=5 reproduces [91,119] and singular t=74 excluded):
  D=3 rational t allowed 11-adically only for t ≡ 59 (= t0) or 86 mod 121; nonintegral t none;
  singular t ≡ -R: only t ≡ -R mod 11^11 possible (linear valuation), and t=112 mod 121 is excluded at the quadratic place.
  => as for D=5 exactly ONE extra residue (86) must be removed by a 2-descent profile argument (analogue of AR119–127, t=91).
- Next: adapt reviewer's beal_ar119_127_2descent.gp (main, verification/proofs-review/) to y^2=x^11-c over Q(3^(1/3)).
