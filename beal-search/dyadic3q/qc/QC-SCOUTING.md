# Quadratic Chabauty / Chabauty–Kim for x^3+y^q=2 — scouting verdict (2026-12-10, unreviewed)

Question: does quadratic Chabauty (QC, Balakrishnan–Dogra) or Chabauty–Kim (CK) remove the obstacle on
C_q: x^3+y^q=2 (genus g=q-1) that blocks A^3+B^q=2^r for q>=11?

## 1. The obstacle is not "rank >= genus"
- q=11: rank J(Q) <= 4 (Sel^(1-zeta3), GRH class group), g=10. q=13: Selmer bound 3 (local image at 3 still 14/16), g=12.
- So r < g by a wide margin; classical Chabauty-Coleman already applies (and already gives the conditional q=11 result, chab11.py).
- The real gap: Selmer rank > number of known independent classes (q=11: Sel 4, known P,D; q=13: only P known).
  Chabauty needs the p-adic closure of J(Q) (= span of logs of a finite-index subgroup). QC needs the same input plus p-adic heights
  of generators, so it does not help with unknown generators.

## 2. QC has no extra input over Q: rho(J/Q)=1
- End(J_Qbar) ⊇ Z[zeta_3q] (CM, degree 2g), but over Q: V_l(J) = Ind_{G_K}^{G_Q} psi, K=Q(zeta_3q), and
  dim End^0_Q(J) = #{sigma: psi^sigma = psi} = E[a_p^2/p] over all primes = (1/2g)·E_{p≡1 (3q)}[a_p^2/p].
- mom2.py (p<4e5, exact point counts): m = 0.994±0.019 (q=5), 0.996±0.025 (7), 0.993±0.033 (11), 0.988±0.035 (13),
  0.946±0.038 (17), 0.971±0.044 (19). Hence End^0_Q(J)=Q, NS(J/Q) has rank 1: Balakrishnan–Dogra QC over Q has no
  nontrivial class to use. Also no rank-divisibility constraint from endomorphisms.
- Over Q(zeta_q)^+ rho grows to (q-1)/2, but QC over a number field (Balakrishnan–Besser–Bianchi–Müller 1910.04653) needs
  generators of J(Q(zeta_q)^+) — strictly harder.

## 3. Chabauty–Kim with Selmer rank
- Leonhardt–Lüdtke (arXiv 2301.11193, Thm A; Ex. 2.2 is exactly superelliptic y^m=f, gcd(deg f,m)=1): for S-integral points
  of Y=C\{inf}, linear CK locus finite if g - r_p + b - s > 0 with r_p = p^inf-Selmer rank. Our solutions are {2}-integral
  points (x=A/2^{qk}, y=B/2^{3k}), b=0, s=1: 12 - 3 - 1 > 0 for q=13. Finiteness: yes, without generators.
- But explicit computation of that locus needs the image of Selmer in J(Q_p)⊗Q_p — i.e. phi^n-Selmer at higher levels.
  That is exactly Stoll's "Chabauty without the Mordell–Weil group" (1506.04286), which the q=11 thread is already running
  (STOLL-PLAN.md). Leonhardt–Lüdtke "Affine Chabauty I" (2511.15949) is the effective version of finiteness bounds only.
- Conclusion: for our curves CK/QC adds no new mechanism beyond Stoll's method; it is the same computation in other language.

## 4. Tools without Magma
- Sage/passagemath: Coleman integration only for hyperelliptic curves (Balakrishnan–Bradshaw–Kedlaya); QC code
  (Balakrishnan–Dogra–Müller–Tuitman–Vonk, QCMod) is Magma-only. Superelliptic Coleman integration (Best) is Magma.
  Our own power-series logs on discs (q11/stoll2/) are the practical substitute.

## 5. q=13 (consequence for this branch)
- Second class search, x=h(y) in Z[y], F=h^3+y^13-2 with a factor other than y-1 (div13.py; sanity: q=11 recovers D):
  deg 4 |c|<=10, deg 5 |c|<=5, deg 6 |c|<=2: none. Also none for q=17,19 at deg 4 |c|<=4.
- Pipeline to close q=13 = port of q=11: (a) finish local image at 3 (16/16) for a valid Selmer bound;
  (b) if Sel=1 after conditions: rank 1 with Gamma=<P>, Chabauty immediate; otherwise Stoll with Gamma=<P> (needs
  im sigma ∩ ... ⊆ pi(Gamma)); (c) 2-adic Chabauty at the disc at infinity as in chab11.py.
- Where QC would genuinely be the right tool: a reduction producing curves with r >= g and rho >= 2 (e.g. modular curves
  X_E^-(p) of Freitas–Naskręcki–Stoll for x^2+y^3=z^p). Not present in our Beal branch now.
