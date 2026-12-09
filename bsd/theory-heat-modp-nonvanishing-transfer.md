# BSD heat — can mod-p nonvanishing methods make the quaternion sums nonzero for almost all p?

Continuation of HEAT-041. Target: show that the quaternion sums S_q of Jaswal's Theorem 8.2 are nonzero mod p for all (or almost all) good p, for some admissible q. With Theorem 1.1(ii) this would give Sha(E34/Q)[p]=0 for almost all p, i.e. finiteness of Sha(E34) away from 17. Verdict: **the known methods do not transfer.** The reason is structural, and we isolate it precisely below. No new theorem.

Correction to the framing of the request: Theorem 8.2 is NOT a Gross/Waldspurger formula. The audit (HEAT-041) shows it comes from an elementary Poisson-summation identity |theta_chi(tau_q)|^2 = q L^(q)(psi Xi_chi,1) (up to constants) and theta functions on (C/Z[i])^2. No definite quaternion algebra class numbers or Brandt matrices enter. The quaternions parametrize a level subgroup.

## 1. Exact reduction: variation in q carries no information

Fix a good p>=5. For admissible q (q=1 mod 4, p | (q-1)/2, p not dividing N_q=#E(F_q)) put
    M_2(A_q) = (34/q) S_q / 2   (Thm 8.2),     M_2(A_q) = -C_p N_q j_q^2   (Thm 1.1(i)).

**Lemma.** For fixed p the following are equivalent:
(a) S_q != 0 mod p for some admissible q;
(b) C_p != 0;
(c) S_q != 0 mod p for EVERY admissible q with j_q != 0 (a set of relative density 1-1/p, Thm 4.2 / HEAT-034).
Proof: from the two displays, S_q = -2 (34/q) C_p N_q j_q^2 mod p, and N_q is a unit by admissibility.

So the family {S_q mod p}_q is all-or-nothing. Either it vanishes identically (exactly when Sha[p]!=0), or it is nonzero at every q with j_q!=0. The census agrees: at each of 689 primes, C_model was the same at all 4–5 q tested (HEAT-036). **The entire difficulty lies in the p-direction.** Nonvanishing must be proved for infinitely many DIFFERENT primes p, each with its own auxiliary q (q > 2p).

## 2. What each known method controls, and why it misses

| method | fixed | varies | output | why it does not reach C_p != 0 for a.a. p |
|---|---|---|---|---|
| Ono–Skinner (Ann. Math. 147, 1998); Bruinier (Duke 98, 1999) | the prime l | quadratic twist D | infinitely many D with L(E_D,1)/Omega != 0 mod l | At fixed p, varying the twist or q is useless by the Lemma. They also concern central values (rank 0 twists), not a second-order tame coefficient. |
| Vatsal (Invent. 148, 2002); Cornut–Vatsal (Doc. Math. 2005) | p (and K) | conductor l^n of anticyclotomic characters | Gross/Heegner points nonzero mod p for n large (Ratner equidistribution) | Fixed p, tower in the conductor. Our conductor q is a single tame prime tied to p, so there is no tower. And again q-variation is all-or-nothing. |
| Finis (Ann. Math. 163, 2006); Hida (mu=0 for Katz) | p | l-power anticyclotomic conductors of Hecke characters | mu=0 / nonvanishing mod p of CM theta values | Closest in spirit (CM theta functions), but fixed p again. mu=0 for the cyclotomic L_p of E34 is likewise per p; it does not bound lambda_p, cf. p=61. |
| Michel–Venkatesh (subconvexity, equidistribution of CM points) | nothing mod p | discriminant / conductor | complex nonvanishing of many twists, asymptotically | Complex nonvanishing is not the issue: L''(E34,1) != 0 is known. The obstruction is mod-p divisibility, which equidistribution in characteristic 0 does not see. |

Common pattern: every known mod-p nonvanishing theorem either fixes the prime and varies an auxiliary twist, or reduces a FIXED characteristic-0 nonzero number modulo varying primes. The first kind is excluded by the Lemma. The second kind is the only known source of uniformity in the prime, and it is unavailable in rank 2 (Section 3).

## 3. Where exactly the rank-2 transfer breaks

- **Rank 0.** Sha[p]=0 for almost all p follows from L(E,1)/Omega in Q^x being a fixed nonzero rational number (Kolyvagin/Kato/Rubin bound Sha by it). Its reduction is nonzero mod all but finitely many p.
- **Rank 1.** The fixed object is the Heegner point (or elliptic-unit class) with its finite index in E(K). Kolyvagin bounds Sha by that index for all p at once.
- **Rank 2.** The mod-p quantity C_p is a SECOND-ORDER TAME DERIVATIVE: a coefficient of the theta element in I^2/I^3, with I the augmentation ideal of F_p[Gal(L_q/K)], where p | q-1. It is intrinsically a mod-p object. The discrete logarithms ind_g(h) in S_q and the division polynomial Psi_p in j_q only make sense modulo p. No characteristic-0 quantity is known whose reduction is C_p. The conjectural one is #Sha*Tam/32 (Tan's refined Mazur–Tate conjecture; Jaswal Question 5.5). Proving it means comparing a tame second derivative with the archimedean leading term L''(E,1)/(Omega*Reg). That would be a mod-p Gross–Zagier formula in rank 2.
  - In rank 1 such tame/archimedean comparisons exist: Bertolini–Darmon derived heights and Darmon's refined conjectures for Heegner points, proved in many cases. They rest on Gross–Zagier and Heegner points.
  - In rank 2 there is no Gross–Zagier formula and no global point-like object. The leading term involves a 2x2 regulator, and the Kolyvagin system's first nonzero class sits in a derived position that is not controlled uniformly in p (W. Zhang's proof of Kolyvagin's conjecture works prime by prime).

**This is the break: the uniformity-in-p of all existing proofs comes from a global characteristic-0 object, and rank 2 has none.**

## 4. What can honestly be pursued

1. (Sharp equivalent target.) Prove that the residues C_p come from ONE rational number: C_p = c mod p for a fixed c in Q^x. Numerically c=1/2 for every good p<=5000 (HEAT-036/041). This is equivalent to Tan's conjecture for E34 at all p. It is a precise, testable, explicitly finite-sum statement: for every admissible pair (p,q),
       (34/q) * S_q = N_q * j_(q,p)^2   (mod p).
   Here S_q is an INTEGER independent of p, while j_(q,p) depends on p (via Psi_p and the p-th root). A proof would need an identity of the form "j_(q,p)^2 = (reduction of a p-independent quantity built from q)". This is the one concrete algebraic lead. (A bare CRT lift of j_(q,p) over the primes p | (q-1)/2 always exists and proves nothing; the lift must have independent arithmetic meaning, e.g. as a Weil/tame pairing of points computed in E(F_q) without reference to p.)
2. (Partial, per prime.) Keep extending unconditional certificates: Sha[p^inf]=0 for all good p<=2000 now (HEAT-041). This is cheap in p, but never reaches almost all p.
3. (Literature.) Darmon's refined conjectures and Bertolini–Darmon's derived-height theorems are the right comparison results to study for a rank-2 analogue. We know of no rank-2 version.

## Status
- No new theorem.
- New exact observation: the Lemma in Section 1 (all-or-nothing in q). It shows that q-variation methods cannot help.
- Precise identification of the break (Section 3) and of the one concrete algebraic target (Section 4.1).
- Finiteness of Sha for a rank-2 curve remains open.
