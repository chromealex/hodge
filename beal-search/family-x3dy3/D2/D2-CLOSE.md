# D2 — A^3+B^11 = 2^s Z^3 (s=1,2): only ±(1,1,1) for s=1, none for s=2   (candidate, NOT reviewed)

E=Q(X), X^3=2, eps=X-1 (fundamental unit), h_E=1. Primitive nonzero (A,B,Z): B odd (coprimality), hence A odd.
alpha = Z X^s - A = ±eps^j beta^11. Curve T_(2,j): Tr(eps^j z^11)=0; z -> t := c1/c2 where eps^j z^11 = X(c1+c2 X)
(chart s=1: t=-A/Z, v2(t)<=0; chart s=2: t=-2Z/A, v2(t)>=1). C_j: U^11 = (kappa_j/4)(1+3Y^2), Y=(t-X)/(t+X),
kappa_j = (t0+X)^3/(t0^3+2) ≡ eps^(3j) mod 11th powers; known point P: U=1 at t=t0.

## 1. Which j (RESULTS.md, jsieve.py, levels 1728 / 432)
Joint sieve (l<=2500): s=1 survivors j=0,10 (CM), 1,7,8; s=2: j=0,10 (CM), 8. 11|B forces j=0
(AR66 §2: L_quad(eps)=(3,10), omega-coordinate 10 != 0). j=0: AR64 (7 inert in E: 2 is not a cube mod 7).

| j | kappa | t0 | point z | regimes at 11 (lin / quad) | 11-adic discs (cover11) |
|---|---|---|---|---|---|
| 1 | 1+3X-3X^2=(X-1)^3 | -1 | X^2 (1+1=2) | R3 / R2 | 9, 90, 120=t0 |
| 7 | 1+X+X^2 | 1 | (4,2,1) | R3 / R2 | 1=t0, 86 |
| 8 | (X-1)^2 | -2 | (2,1,2) | R2 / R3 | 63, 119=t0 |
| 10 | 1+100X-80X^2 | -5/4 | (4,2,1) | R1 (b≡1 mod 121, P near Weierstrass pt) / R3 | 29=t0, 64, 104 |
Singular residues (t ≡ -R mod 11) survive the quadratic place only at one class each (59, 4, 15, 37) and are killed
at the linear place (v11(t+R)=1 => v(U^11)=-2). Non-integral t never allowed.
Note (reviewer 12-11): the class t ≡ -R ≡ 48 (mod 121), where v11(t+R) >= 2 and could be ≡ 0 mod 11, is NOT
handled by the linear-place valuation argument; it is excluded at the QUADRATIC place: for singular t the
condition is that the omega-coordinate of L(kappa/(t+R omega)^3) vanishes (t^3+2 is rational), which depends only on
t mod 121, and cover11.py finds it nonzero for t ≡ 48 for all four j. So T(Q)={P} holds as stated, without
restricting to 11∤B.
Levels: for s=2 the minimum over tau is 2^2 or 2^3 at 2, but one sign tau always gives exponent 4 (depending on
A mod 4); we choose that tau, giving N=432. For s=1 the conductor is 2^6 3^3 = 1728 for both tau.

## 2. Extra discs: Frey trace at l=11 itself (D2/sieve11all.py)
For j != 0 the Frey curve is good at 11 and a_11(f) ≡ ±a_11(E_{A,Z}) (mod 11) (ordinary: unramified quotient
character; supersingular: both 0). a_11(E_{A,Z}) depends only on t mod 11 (up to sign = twist). Result: every
non-t0 disc is incompatible with all surviving forms of that j and chart, EXCEPT j=8, s=1, disc 63 (forms 5,6,13,14,
Frey curve of the pseudo-solution (A,Z)=(-1,1)). That case: D2-J8-STATUS.md (chart s=1 empty by exhaustive 2-adic
Selmer profiles; uses GRH for the degree-33 field L, bnfcertify running).

## 3. Disc of t0: AR146-type functional (D-general, new engine for regimes R2/R3)
Global inputs (D=2, j-independent): Cl(F+)[11]=0 certified; Cl(F0)[11]=0 (GRH; bnfcertify running); unit ambient
ranks per weight (glob-D2.json); weight-9 quadratic localization has rank 1 (line l). Weights 1..4: d_k=0 by AR92 §4
unramified reflection. Weight 5: whatever d_5 is, the quadratic localization of the 2-dim weight-5 ambient is
injective, so the AR146 §3 injectivity argument passes through weight 5 (and f kills the D5 row individually).
Functional f kills: deep linear rows, deep quadratic rows (incl. D5 / weight-6 line rows), the weight-9 combination
on l (both conjugation conventions tried), and P. Raw-log conventions cross-checked: engine P-log = AR143 formula
(j=1,7 quad; D=5 control).
| j | lin rows rank/deep | quad rank/deep | P first coeff | f-space | f(c) |
|---|---|---|---|---|---|
| 1 | 5/4 | 9/8 | 5 | 3 | (2,10,4) |
| 7 | 5/4 | 9/8 | 2 | 3 | (9,2,10) |
| 8 | 5/4 | 9/8 | 9 | 3 | (8,7,5) |
| 10 | 5/4 (AR145 R1 rows; P log by Y-series about W, Lambda(W-inf)=0) | 9/8 | 6 | 3 | (4,9,9) |
=> in the disc of t0 the only rational point is P.

## 4. Conclusion
T_(2,1)(Q)={P}: t=-1, chart s=1, A=Z=1, B=1: 1+1=2. T_(2,7)(Q)={P}: t=1 => (A,Z)=(-1,1), B^11=3: none.
T_(2,8): none (P: Z=A, B^11=3). T_(2,10)(Q)={P}: t=-5/4 => s=1: (5,4), B^11=3; s=2: (8,5), B^11=-12: none.
**A^3+B^11=2Z^3: only ±(1,1,1). A^3+B^11=4Z^3: no primitive nonzero solutions.**
Conditional on: AR64 (j=0, AR63 Coleman certificate), Frey levels (sampled Tate algorithm), GRH for Cl(F0)[11]
(cert running) and for L (j=8 chart s=1 only), retained AR85-146 lemmas. Not reviewed.
Scripts: D2/{inflog,driver,loc,p0,test_engine}.py (engine), jR3R2*.py, jfunc.py, j10*.py, j8*.py, sieve11all.py,
descent2/{paramD2,runD2exh,runD2up}.

## UPDATE 2026-12-11 ~17:45 UTC: D=2 now UNCONDITIONAL (no GRH)
1. Cl(F0)[11]=0 without GRH, by reflection (AR97/98 §3) using BOTH places over 11 (T31/refl.py, refl-D2.txt):
   for each even weight j=2,4,6,8 the weight-j projections of the cyclotomic unit and of the certified units of F0
   have joint localization rank 2 at (linear, quadratic) places (quadratic alone has rank 1 at j=2, which is why the
   earlier one-place test failed). Since dim V_(chi^j) = 2 + c(j), c(j)=0 (Cl(F+)[11]=0, certified) and the
   unramified Kummer radical localizes to zero in even weights at both places, c(1-j) <= c(j) = 0 for j=2,4,6,8.
   c(1)=0: eps=X-1 is not an 11th power at the linear place (eps^10 ≡ 45 mod 121). Hence Cl(F0)[11]=0.
2. GRH for L (deg 33) removed by the AR125 argument (D2-J8-STATUS.md, runQD2.py: Q=23/23).
=> A^3+B^11=2Z^3 only ±(1,1,1), =4Z^3 none: unconditional (computer-assisted), given the reviewed AR85-146 lemmas.
