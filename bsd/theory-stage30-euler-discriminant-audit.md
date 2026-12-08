# BSD — bounded geometry follow-up: Euler characteristics and capitulation discriminants

This is a feasibility addendum to theory-stage30-all-prime-geometry-audit.md, not a new numbered proof milestone. It checks whether the proposed bound on auxiliary geometry can follow from known invariant-theoretic and discriminant estimates. There is a useful exact extension of the earlier genus obstruction to proper varieties of arbitrary dimension. No independent bound excluding Q/Z from Sha, new rank equality, or proof of BSD is obtained. No arithmetic experiment or proof-assistant verification was performed; no claim of mathematical priority is made.

## 1. An Euler-characteristic obstruction in every dimension

Let k be a number field, E/k an elliptic curve, and C a smooth projective genus-one torsor of period N. Its index I is the gcd of degrees of its closed points; N divides I, and if C is everywhere locally soluble then I=N by the period-index argument in theory-stage28.md. Let X be any nonempty proper k-scheme of finite type with a k-morphism f:X->C. For every coherent sheaf F on X we have

    I divides chi(X,F), and therefore N divides chi(X,F).

Here chi(X,F)=sum_i (-1)^i dim_k H^i(X,F). This statement requires an actual morphism to the torsor, not merely a map to its Jacobian or an isomorphism after scalar extension. It does not impose a dimension or smoothness hypothesis on X.

Proof. The morphism f is proper (use the closed graph into X x_k C and properness of the projection to C). Its higher direct images R^j f_*F are coherent and vanish for sufficiently large j. By the Leray spectral sequence,

    chi(X,F)=sum_j (-1)^j chi(C,R^j f_*F).

For every coherent sheaf G on the smooth genus-one curve C, split off its torsion subsheaf T; the quotient V is locally free because the local rings of a regular curve are discrete valuation rings. The Euler characteristic of T is

    chi(C,T)=sum_x length_(O_C,x)(T_x) [k(x):k],

a multiple of I. Riemann-Roch for a vector bundle on a smooth projective curve gives

    chi(C,V)=deg(det V)+rank(V)(1-g(C))=deg(det V).

The determinant is an actual k-defined line bundle, hence its degree is a multiple of I: a nonzero rational section over k(C) supplies a divisor defined over k. Additivity gives I | chi(C,G). Apply this to each higher direct image to conclude. No finiteness of Sha is used.

The gcd of all these Euler characteristics on C itself is exactly I, since the skyscraper sheaf at a closed point of degree d has Euler characteristic d. Thus the divisibility on a genus-one curve is sharp.

For a smooth projective curve X of genus g, taking F=O_X yields N | (g-1), including even N. This strengthens the earlier canonical-divisor bound N | 2g-2 when N is even. For any proper X with chi(X,O_X)=1, such a morphism forces C to be trivial. If chi(X,O_X)=2, it forces the period to divide 2. In particular a nontrivial odd-primary torsor cannot receive such a morphism from a K3 surface over k, whose structure-sheaf Euler characteristic is 2. These are obstructions, not constructions of maps.

For a fixed finite collection of possible nonzero Euler characteristics, choose a prime p not dividing their product. A map from an appropriate X with one of these characteristics to every locally soluble torsor of period p would prove Sha(E/k)[p]=0. But no such construction exists in this work. Uniformly bounding dimension alone gives no bound on Euler characteristic, and the zero characteristic gives no constraint. In particular trivial projective-bundle operations on C do not help: for a projective bundle X->C, R^0 f_*O_X=O_C and R^j f_*O_X=0 for j>0, hence chi(X,O_X)=0.

Background: Stacks Project, Higher direct images of coherent sheaves, https://stacks.math.columbia.edu/tag/02O3, Proposition 30.19.1, checked in this session. We use standard Leray and curve Riemann-Roch; the above proof is given explicitly. The related literature on indices and Euler characteristics (Esnault–Levine–Wittenberg, https://arxiv.org/abs/1207.1883) has different hypotheses on the ground field; its general index-divisibility theorem is not imported for number fields.

## 2. Check the quantitative alternative: small discriminant splitting fields

Lazar Radicevic, Capitulation discriminants of genus one curves, arXiv:2212.00838v1, https://arxiv.org/abs/2212.00838, https://arxiv.org/pdf/2212.00838. Visually inspected original printed pp.3–4 (PDF indices 2–3), including Theorems 1.2–1.3 and Remarks 1.4–1.6. This is a preprint; the full proof has not been independently reconstructed here.

Theorem 1.3 states that an everywhere locally soluble torsor of odd index N>=3 has a point over a degree-N number field L with

    |disc(L)| <= c(N) H_E^(2N-2),

where H_E=max(|c4(E)|^(1/4), |c6(E)|^(1/6)) for a minimal Weierstrass equation, and c(N) depends only on N. The theorem applies at N=p for any nonzero p-torsion Sha class, since period=index. It does not assert a degree less than p, and it does not assert a constant independent of p. Remark 1.6 explicitly leaves the asymptotics of c(N) for future work and recalls a prior upper bound of size exp(O_E(N))*N^N.

A concrete test for this route follows from Minkowski's discriminant bound. For a degree-N number field with r2 pairs of complex embeddings,

    |disc(L)| >= (pi/4)^(2 r2) * (N^N/N!)^2
              >= (pi/4)^N * (N^N/N!)^2.

The last, weaker bound uses 2r2<=N and pi/4<1. Hence if for some odd prime p one could prove

    c(p)*H_E^(2p-2) < (pi/4)^p * (p^p/p!)^2,

the two bounds would contradict existence of a nonzero p-primary class of order p. Since any nonzero p-primary torsion group contains an element of order p, this would show Sha(E/Q)[p^infinity]=0. No BSD or rank hypothesis enters that conditional implication. In the rank-two setup of theory-stage26.md, it would imply algebraic rank two by the established parity argument.

Stirling's formula gives the Nth root of the lower bound asymptotically (pi/4)e^2. The Nth root of Radicevic's upper bound is c(N)^(1/N)*H_E^(2-2/N). Neither the theorem nor the quoted asymptotic upper bound implies that the upper bound is smaller than the lower bound at any prime for an arbitrary fixed E. In particular merely improving to a bounded root discriminant is not enough: the numerical bound must be smaller than a valid lower bound, or one needs another arithmetic exclusion. The recalled exp(O_E(N))*N^N upper bound only gives a root-discriminant estimate growing on the order of N as an upper bound.

There is an additional limitation for the congruent-number family: even if c(N)^(1/N) could be bounded above by a universal constant, the factor H_E^2 grows with E. A discriminant argument relying solely on that estimate and a constant lower bound for all number fields cannot automatically yield the desired assertion for every E. We do not assume any as-yet-unproved lower bound on c(N), and do not claim that a different discriminant argument is impossible.

Thus the preprint is relevant genuine arithmetic input, but its stated estimate does not close the all-prime gap. In particular the existence of minimal models with invariants of the fixed Jacobian is not a proof of bounded degree of the models or bounded absolute discriminant of splitting fields as N varies.

## 3. Decision

Both approaches have been examined in a form that avoids assuming Sha finite. The Euler-characteristic lemma gives a necessary condition on possible geometric constructions, and the discriminant inequality gives a specific sufficient quantitative condition at a single prime. Neither establishes that the required condition is attainable for every curve. No bounded-complexity auxiliary variety or uniform arithmetic inequality was constructed. These are not new proof milestones.

Respect the stop rule of theory-stage30.md: do not claim proof progress from more equivalent conditions or a larger search. A future advance would require an actual new arithmetic estimate or construction, not a conjectural uniform bound asserted from these results. The restricted rank-two problem and general BSD remain open in this investigation.
