# BSD Stage 17 — isolate the infinite divisibility obstruction

This is a theorem-based deduction for the central-vanishing pure Selmer rank-two subfamily. It does NOT prove algebraic rank two. It identifies exactly why further finite 2-power descent cannot prove rank two in these cases merely by determining the Selmer groups.

## Inputs from published mathematics

1. Burungale–Tian, *A rank zero p-converse to a theorem of Gross–Zagier, Kolyvagin and Rubin*, Annals of Mathematics 203 (2026), 1–13, DOI 10.4007/annals.2026.203.1.1, Theorem 1.1: for a rational CM elliptic curve, corank_Zp Sel_(p^infty)=0 implies L(E,1)!=0, including p=2. https://annals.math.princeton.edu/2026/203-1/p01
2. T. and V. Dokchitser, *Root numbers and parity of ranks of elliptic curves*, Theorem 1.8 (= Corollary 5.8), https://arxiv.org/abs/0906.1815: the p-infinity Selmer corank has parity given by the root number for a rational p-isogeny, including p=2. Here E_n has rational 2-torsion and hence a rational 2-isogeny. This is Selmer parity, not unconditional Mordell–Weil parity.
3. Stage 06 proves L(E,1)=0 by Tunnell, s=dim Sel_2−2=2 by Monsky, and sign +1 by n modulo 8, for all 3453 selected squarefree n.

## Deduction (without assuming BSD or finite Sha)

Let S_inf=Sel_(2^infty)(E). The standard Kummer exact sequences give
0 -> E(Q)[2^infty]/2^k E(Q)[2^infty] -> Sel_(2^k)(E) -> S_inf[2^k] -> 0.
The 2-primary rational torsion is E[2]≅C2². Indeed no nonzero 2-torsion point can be halved: for (n,0) this would require n and 2n both rational squares; for the other nonzero 2-torsion points at least one root difference is negative. Thus dim S_inf[2]=s=2. Cofinite generation over Z2 yields S_inf≅(Q2/Z2)^t⊕F with F finite 2-primary, so t<=2. The contrapositive of the published rank-zero converse gives t>=1; parity and sign +1 give t even. Hence t=2 and F=0.

For every k>=1, S_inf[2^k]≅(Z/2^k)^2. The Kummer sequence above splits as an abstract Z/2^k-module sequence because its quotient is free. Consequently
Sel_(2^k)(E) ≅ (Z/2^k)^2 × (Z/2)^2
for all k, independent of the still unknown Mordell–Weil rank. The transition maps induced by multiplication by 2 are surjective: the MW quotients map surjectively, and Sha[2^k] does as well by the following argument.

Let r=rank E(Q). The exact infinite Kummer sequence is
0 -> (Q2/Z2)^r -> S_inf -> Sha(E)[2^infty] -> 0.
The first term is divisible, hence injective as an abelian group, so the sequence splits abstractly. Since S_inf is divisible of corank two, Sha(E)[2^infty]≅(Q2/Z2)^(2-r), with no finite reduced part. This leaves r=0,1,2 as possibilities on the evidence used here. If r<2 the 2-primary Sha is infinite and divisible. Neither its possible existence nor its exclusion is inferred by finite-level descent. The 53 explicit rank-two certificates already prove Sha[2^infty]=0 for their curves.

## Result
{
  "limit": 100000,
  "centralZeroPureSelmerTwo": 3453,
  "provedSelmerCorankTwo": 3453,
  "provedFullTwoPowerTower": 3453,
  "provedEqualRankTwo": 53,
  "rankAndShaUnresolved": 3400,
  "finiteLevelsCannotDistinguishDivisibleSha": true,
  "groupSizes": [
    16,
    64,
    256,
    1024,
    4096
  ],
  "rankFourSelmerCandidates": 207
}

For all 3453 candidates, not just the 53 with known rational generators, the full finite 2-power Selmer tower has been determined abstractly from existing theorems. This is a new deduction in this research workflow, not a new unconditional proof of BSD or a claim of research priority. Stage 05 has independently established exact analytic and algebraic rank two for 53 curves; for the other 3400 only central vanishing and Selmer corank two are established here, not exact analytic rank two. The 207 central-zero pure Selmer rank-four cases are not included in this argument.

## Next mathematical target

For this subfamily, prove Sha(E)[2^infty] has corank zero (equivalently r=2) and certify L''(E,1)!=0. The key missing step is global arithmetic, not another finite Selmer layer. A successful universal proof must exclude infinitely divisible Sha classes without assuming the finiteness conjecture. Explore a genuine rank-two converse via CM Iwasawa theory, derived Euler systems or an independent rational-point construction; test each proposed implication against the exact rank-zero controls and never substitute Selmer corank for MW rank.

Reproduce the finite input checks with node bsd/theorem-audit-run.mjs. This validates data and deductions' numerical hypotheses; it does not mechanically verify the deep published theorems.