# PROOF-AR25 — Dyadic square-branch closure and effective height audit

## 1. Complete square-branch closure by established results

Let a hypothetical primitive Beal triple of nonunit bases have unique even term 2^r, r>=3. Denote the other powered terms A^p,B^q, p,q>=3. Then neither p nor q can be even, in either additive orientation.

If 2^r=A^p+B^q and p is even, x=A^(p/2) is a proper perfect power since p/2>=2. Bennett–Skinner, Theorem 8.4, gives the sole nonunit positive solution of x^2+B^q=2^r with odd B>1,q>1 as (x,B,q,r)=(13,7,3,9). But 13 is prime. Swap the summands for even q.

If 2^r+A^p=B^q and q is even, x=B^(q/2) is a proper perfect power. The same Theorem 8.4, difference statement with odd A>1,p>2,r>1, gives (x,A,p,r)=(71,17,3,7). But 71 is prime.

If 2^r+A^p=B^q and p is even, use x=A^(p/2). Cohn and Le's complete classification of x^2+2^r=B^q for odd B and q>2 gives (x,B,r,q)=(5,3,1,3),(7,3,5,4),(11,5,2,3). Only r=5 meets r>=3, but x=7 is prime and not a proper perfect power. Thus this orientation also fails.

All three implications are direct applications of established theorems; no originality is claimed. They supersede the mixed-parity necessary condition in AR24 for actual dyadic-sum Beal triples. The exponent r of the term 2^r is not asserted odd.

Sources checked on 2026-12-09:
- M. A. Bennett and C. M. Skinner, Ternary Diophantine Equations via Galois Representations and Modular Forms, Canad. J. Math. 56 (2004), 23–54, DOI 10.4153/CJM-2004-002-2, Theorem 8.4, printed p.48, https://www.cambridge.org/core/services/aop-cambridge-core/content/view/EE8F7CB50159F52DE5CCA7350CD8936C/S0008414X0003162Xa.pdf/ternary-diophantine-equations-via-galois-representations-and-modular-forms.pdf . Original PDF page image and theorem inspected.
- M. Le, On Cohn's conjecture concerning the diophantine equation x^2+2^m=y^n, Arch. Math. 78 (2002), 26–35, DOI 10.1007/s00013-002-8213-5. The indexed author abstract explicitly lists all three solutions. Corroboration: M. Le and S. Soydan, A brief survey on the generalized Lebesgue-Ramanujan-Nagell equation, section 3.2. The full Le article was not inspected; the classification is grounded in the abstract and corroborating survey. Include r=2 exception even though it is outside Beal, rather than copying the incomplete two-solution statement in Lemma 2.3 of DOI 10.1186/1029-242X-2014-170.

## 2. Remaining dyadic normal form and radical bound

AR23 gives gcd(p,q)=1. Section 1 gives p,q odd. Consequently one can choose distinct odd prime labels ell|p, m|q, both >=3, absorb residual exponents into A,B, and retain the same powered terms and primitivity. In fact the maximal depths of the two odd terms themselves must be odd and coprime: apply sections 1 and AR23 directly to those maximal depths. This reduces the unresolved branch to two distinct odd prime exponents; no reduction of r to an odd prime is asserted.

Let H denote the maximum of the original powered terms and R=rad(2AB), with A,B the original odd bases (or their relabeled powers; radicals unchanged). The two odd powered terms are <=H and at least one of p,q is >=5, so
 R <= 2AB <= 2 H^(1/p+1/q) <= 2 H^(8/15).
The inequalities work in both orientations. This elementary bound is not claimed new.

## 3. Effective unconditional upper bound for fixed support, not for unbounded support

For the primitive additive triple X+Y=Z=H, put u=X/Z, v=Y/Z. These are rational S-units, where S is the finite set of primes dividing the three terms and N_S=R. Because fractions are reduced and X,Y<Z, their logarithmic Weil heights equal log H.

R. von Kanel, Integral points on moduli schemes of elliptic curves, Trans. London Math. Soc. 1 (2014), 85–115, DOI 10.1112/tlms/tlu003, Corollary 7.2, https://londmathsoc.onlinelibrary.wiley.com/doi/full/10.1112/tlms/tlu003 , proves the unconditional bound
 log H <= (3/2) n (log n)^2 + 65, n=128 R.
The proof of the published theorem is not reproduced. Since 2^r<=H, this yields
 r <= [(3/2) n (log n)^2+65]/log 2.
In particular if b is the bit length of n, then n<2^b, log n<b log 2, log 2<1 and log 2>1/2. A conservative integer-only upper bound is
 r < 3 n b^2 + 130.
This can be evaluated exactly without floating-point logs. It is an effective bound when R is fixed or bounded independently of H. The same height bound controls p and q through A,B>=2. It also supplies finite, in-principle exhaustive S-unit resolution for any fixed allowed prime-support set; no such exhaustive resolution is claimed here.

Why this does not prove Beal: R is an unknown unbounded quantity, and combining R<=2H^(8/15) with the height inequality gives a right-hand side of order H^(8/15)(log H)^2, which eventually dominates log H. The bound is compatible with arbitrarily large heights as an inequality, and does not provide an absolute bound on r. The analogous stronger classical asymptotic bound in terms of R from Stewart–Yu (discussed in von Kanel's section 7.2.3) has the same logical limitation here. No claim is made that these are the most recent or sharpest known estimates.

## 4. Explicitly conditional comparison

If the usual abc conjecture holds in the form H<=C_epsilon R^(1+epsilon) for all primitive positive additive triples with some uniform finite constant C_epsilon, apply epsilon=1/2 and section 2:
 H <= C_(1/2) * 2^(3/2) H^(4/5),
 hence H <= 2^(15/2) C_(1/2)^5.
This is a uniform finite bound for the dyadic branch, conditional on abc. Unless the constant is effective and available, it does not yield an explicit numerical search bound; even an effective bound alone is not emptiness. This calculation is elementary, a special case of the established implication of abc for Fermat–Catalan/Beal, and is not a new unconditional proof.

## 5. Research status

This stage closes all dyadic cases in which either odd term has an even exponent, in both orientations, using literature rather than claiming new priority. It gives an explicit unconditional support-dependent upper bound and a conditional uniform bound, not a universal contradiction. The remaining dyadic branch has two distinct odd prime labels and unrestricted r>=3; other prime-power and general branches also remain open. No new original-proof candidate is added: the stage is an audit and application of known results. Mac BNF untouched.

Next AR26: do not repeat already-solved square branches. Seek an exact global restriction for two distinct odd prime exponents, or a mechanism reducing one to a square without presupposing a smaller Beal solution. The prime support dependence in the effective bound must be removed or controlled by an additional theorem. No such bridge is proved here.

Reproduce node beal-search/verifyAR25.mjs. Tests verify the published exceptional identities, primality of the relevant square roots and integer bound arithmetic. They do not prove the cited classifications or the height theorem.
