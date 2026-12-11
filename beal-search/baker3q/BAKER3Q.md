# BAKER3Q: an explicit exponent bound for x^3 + y^q = 2

> **Update (Section 12, k = −1 forced):** for every prime 13 ≤ q ≤ 159486 the unit exponent is
> forced to k = −1 by an exact F_l sieve, and Laurent's Theorem 2 then gives **q < 19041**
> (with sieves: |y| > 10^5, and |y| > 10^12 for 19041 ≤ q < 19921), **q < 24733 unconditionally**.
> No lower bound for |y| can take this method below **17585**. See Section 12.4 for why the
> remaining 2158 primes q are out of reach.
>
> **Update (Section 11, real two-log form):** the bound is now **q < 41338** (with the sieve,
> |y| > 10^5) and **q < 159486** unconditionally, certified in ball arithmetic by
> `baker3q_real.py`. Sections 1–10 (three-log kit, Q0 = 1.79·10^9) remain valid and serve as the
> a-priori bound; Section 11 also gives a kit-independent route (Matveev + Laurent only):
> q < 41545 / 160284.

## Theorem

Let q be a prime with **q > Q0 = 1.79·10^9**. Then the equation x^3 + y^q = 2 has no
solution in integers x, y with |y| > 1. The only solution with |y| <= 1 is (x, y) = (1, 1).

Two versions are proved:

* **Unconditional bound (Baker method only, using just |y| >= 5): q < 8.41·10^9.**
  Source: `baker3q_t0_log5.out`.
* **Sharpened bound: q < 1.79·10^9.** This uses the congruence sieve of Section 7, which
  shows |y| > 10^5 whenever q > 31. Source: `baker3q_t0_log1e5.out` together with
  `sieve_1e5.out`.

Matveev's theorem alone, applied once to three logarithms, gives q < 2.9·10^15. Everything
below that comes from the Mignotte–Voutier three-log kit, from two-log bounds (Laurent,
Gouillon) and from the sieve.

Notation: z := -y, so the equation reads x^3 - 2 = z^q. Put t := log|z|, θ := 2^{1/3},
K := Q(θ), and L := Q(θ, ω), where ω = e^{2πi/3}.

## 1. Field data (checked with PARI; `baker3q.py` §1)

* K = Q(θ) has disc -108, signature (1,1) and class number 1 (`bnfcertify` = 1). Its
  torsion is {±1}. The fundamental unit returned by PARI is 1 - θ = -ε^{-1}, where
  **ε = 1 + θ + θ^2** (ε = 3.8473...). The identity (θ - 1)ε = 1 holds.
* The primes 2 and 3 are totally ramified: 2O_K = (θ)^3 and 3O_K = (1+θ)^3, because
  (1+θ)^3 = 3ε.
* L = Q(θ, ω) has degree 6 and is totally complex. Its only roots of unity are the 6th roots
  of unity, so w = 6.
* Let σ be the embedding θ ↦ ωθ. Its complex conjugate is σ̄: θ ↦ ω̄θ. Define
  β2 := σ(ε)/σ̄(ε). Then |β2| = 1, Arg β2 = φ2 = 1.179808826..., and β2 has minimal
  polynomial x^6+12x^5+51x^4-20x^3+51x^2+12x+1, which is irreducible. Hence
  **h(β2) = (1/2) log ε = 0.673688674...**. For every n ≠ 0, β2^n has six distinct
  conjugates (their absolute values are ε^{±3n/2}, 1, 1), so Q(β2^n) = L.

## 2. Reduction to a linear form

**Lemma 1 (elementary).** Every solution with q ≥ 5 has x odd, gcd(z, 6) = 1 and |z| ≥ 5.

* If x were even, then x^3 - 2 ≡ 6 (mod 8), so v_2 = 1. That is not a multiple of q.
* If 3 | z, then x ≡ 2 (mod 3), and x^3 - 2 ≡ 6 (mod 9), so v_3 = 1. Again not a
  multiple of q.
* z = 1 forces x^3 = 3, which is impossible. z = -1 is the trivial solution.

**Lemma 2.** x - θ = ε^k α^q with α ∈ O_K and |k| ≤ (q-1)/2. No extra factor γ is needed.

Proof. Modulo (x - θ) we have x^2 + xθ + θ^2 ≡ 3θ^2. So any common prime of (x - θ) and
(x^2 + xθ + θ^2) divides 6. But N(x - θ) = z^q is prime to 6, so the two ideals are coprime.
Hence (x - θ) is the q-th power of an ideal. That ideal is principal (h_K = 1), so
x - θ = ±ε^n α0^q. Write n = k + qs; the factor ±ε^{qs} is absorbed into α (q is odd).

**The linear form.** Put

* u := σ(x-θ)/σ̄(x-θ) = (x-ωθ)/(x-ω̄θ), which has |u| = 1;
* β1 := σ(α)/σ̄(α), also on the unit circle;
* ζ := e^{iπ/3} ∈ L.

Then u = β2^k β1^q, and

  **Λ := Log u = q·Log β1 + k·Log β2 + (6j)·log ζ**, with log ζ = iπ/3 and j ∈ Z.

Λ ≠ 0 because u ≠ 1.

Using ζ rather than -1 cuts the "a" of the torsion term by a factor of 3. The price is a
larger coefficient, 6j instead of 2j.

The coefficients are bounded by |6j| ≤ 3(q + φ2(q-1)/(2π) + 0.03) < 3.57q. In the case
k = 0, |2j| ≤ q - 1.

**Upper bound.** Let R = |x - ωθ|. Since √3θ = 2.18225 and |z|^q = |x-θ|R^2 ≤ R^3 + √3θR^2,
and |z|^q ≥ 5^5, we get R > 10. Also |u - 1| = √3θ/R, and |Λ| ≤ (π/3)|u - 1|. Therefore

  **log|Λ| ≤ c_up - q·t/3**, with c_up = log(π√3θ/3) + (1/3)log(1 + √3θ/10) = 0.892271.

**Heights.** The ideals (σ(x-θ)) and (σ̄(x-θ)) are coprime: a common prime would divide
(ω - ω̄)θ, but their norms are z^{2q}, which is prime to 6. Hence

* the finite part of h(u) is (1/6)log|z|^{2q} = qt/3;
* the archimedean part of h(u) is (1/3)|log(|x-θ|/R)| ≤ (1/3)log(10/(10-√3θ)) = 0.08206.

Since h(β1) = h(uβ2^{-k})/q, this gives **h(β1) ≤ t/3 + h(β2)/2 + 0.0821/q**. When k = 0 the
h(β2)/2 term disappears. The phase satisfies |Log β1| < π.

β1 and β2 are multiplicatively independent. If β1^a β2^b were torsion with a ≠ 0, then u^a
would be a unit times a root of unity. But u has nonzero valuation at the primes above z,
because |z| > 1. Hence log β1, log β2 and log ζ are Q-linearly independent (kit, Lemma 3.16).

## 3. Case split

| case | method | bound, t0 = log 5 | bound, t0 = log 10^5 |
|---|---|---|---|
| k = 0, j = 0 | Liouville: \|Λ\| ≥ q\|β1-1\| ≥ q·e^{-6h(β1-1)} | q < 18 | q < 8 |
| k = 0, j ≠ 0 | Gouillon 2006, Thm 2.1, with α1 = β1 and α2 = ζ (a root of unity is allowed) | 9.5·10^6 | 2.6·10^6 |
| k ≠ 0, j = 0 | Laurent 2008, Cor. 1 (general case, Table 1 C1(m)), on β1, β2; D = 3 | 1.3·10^6 | 6.0·10^5 |
| k ≠ 0, j ≠ 0 | Mignotte–Voutier kit, Thm 2.1, with α's = β1^{±1}, β2^{±1}, ζ^{±1}; D = 3 | **8.41·10^9** | **1.79·10^9** |
| (any) | Matveev Thm 2.1, n = 3, D = 6, χ = 2 (a priori bound only) | 2.94·10^15 | 1.94·10^15 |
| k = 0 (comparison only) | Matveev, n = 2 | 7.6·10^12 | — |

Throughout we assume q > 10^6. This makes the 1/q terms negligible, and the kit's degenerate
exceptions (2.14)–(2.15) require q to be at most quantities below 10^6, so q > 10^6 rules
them out. The final Q0 is far above 10^6, so the assumption costs nothing.

## 4. Matveev (a priori bound)

Matveev's Theorem 2.1 (Izv. Math. 64 (2000)) is used for n = 3, with D = 6 and χ = 2. Its
statement was taken from two secondary sources, which agree: Mignotte–Voutier Thm 3.1 and
Bennett–Siksek Thm 7.

* C1 = (5·16^5/(6χ))·e^3·(7+2χ)·(3e/2)^χ·(26.25 + log(D^2 log(eD))) = 4.95·10^10.
* A1 = 2t + 3h(β2) + 0.5/q. A2 = 6h(β2) = 4.0421. A3 = π/3. B = q.
* Conclusion: log|Λ| > -C1·D^2·A1A2A3·log(1.5eDB log(eD)).

Combined with the upper bound this gives q < 2.94·10^15.

## 5. Main case k ≠ 0 ≠ j: the Mignotte–Voutier kit

The kit is Theorem 2.1 of Mignotte–Voutier, "A kit for linear forms in three logarithms",
Math. Comp. 93 (2024), arXiv:2205.08899. We use its imaginary case: two multiplicatively
independent numbers plus a root of unity (ζ), gcd(q, |k|, |6j|) = 1, and
0 < |Λ| < 2π/6.

**Uniform-in-t trick.** Set a_P = A·t with A = 2 + (ρπ + 6·0.337 + ...)/t0. Since
A·t ≥ ρπ + 6h(β1) for every t ≥ t0, this is a valid value of "a" simultaneously for all
t ≥ t0. The other two values are a_B = ρφ2 + 6h(β2) and a_C = ρπ/3.

**Parameters.** These follow kit §5:

* K = ⌊mLΩ⌋ with Ω = a_P a_B a_C;
* c1 = max{2^{1/3}, (χmL)^{2/3}, (2mL/a)^{1/2}};
* c2 = max{(mL)^{2/3}, (m/a)^{1/2}L};
* c3 = (3m^2)^{1/3}L;
* R_i, S_i, T_i = ⌊c_i·(products of a's)⌋.

By kit §5.2, (2.9)–(2.13) then hold for every t. (Independently of §5.2, `baker3q_interval.py`
proves them for all t ≥ t0 for the chosen parameters; see §9.) We also check them literally, at
t = t0·{1, 1.5, 3, 10, 100, 10^4}, in `kit_direct_check`.

**Checking (2.8) for all t ≥ t0.** (2.8) is
(KL/2 + L/2 - 0.37K - 2)log ρ ≥ 4 log N + gL(a1R + a2S + a3T) + 2(K-1)log b.
Each term is bounded by an explicit linear function of t, valid for all t ≥ t0:

* log N is concave, so it is bounded by its tangent line at t0;
* g is bounded using the fact that N/(12RST) increases with t;
* log b is bounded by Lemma 3.5(b) with all b_i ≤ 3.57·q_up. The ratios (R+T-2)/K and
  (S+T-2)/K decrease in t.

So (2.8) for all t ≥ t0 reduces to two checks: the slope inequality, and the inequality at
t0. The conclusion Λ' > ρ^{-KL} then gives

  q < 3[KL log ρ/t + (c_up + 1 + log(L·T))/t].

The right-hand side is maximal at t = t0.

All three choices of which α carries index 3 are treated (each sign pattern of Λ), and the
worst one is kept.

**Degenerate case (2.15).** Here u_P·q + u_B·|k| + u_C·|6j| = 0.

1. Suppose u_B = 0. Since q does not divide 6j, q must divide u_C. That forces
   |u_C| ≥ q > U_C, a contradiction.
2. Suppose u_C = 0. Then q divides u_B, and the same contradiction follows.
3. In the remaining case both u_B and u_C are nonzero, and the relation gives
   |u_P| ≤ |u_B|/2 + 3.57|u_C|. Eliminate either the ζ-term or the β2-term, whichever is
   better. This leaves a two-log form in γ_P = β1^{±u}·(β2 or ζ)^{...} and
   γ = β2^{±u_C}·ζ^{...}. These are multiplicatively independent, and D = 3 exactly because
   β2^n generates L (more precisely Q(γ) ⊇ Q(γ^6) = Q(β2^{±6u}) = L). Apply Laurent's
   Corollary 1 (general case) with the constants (m, C1(m)) ∈ {(10, 32.3), ..., (30, 22.8)}
   of his Table 1, and h = max{log b' + 0.38, m/D, 1} (the published value is +0.21; using
   0.38 only weakens the bound). Note: earlier versions of this file and the comments/prints
   of `baker3q.py` call this "Cor. 2"; in Laurent's numbering it is Corollary 1 (Corollary 2
   is the real case, with constants C2(m)).

**Bounds on U_B and U_C.** We use U_B, U_C ≤ (p+1)(c1A·a·t+1)/(c1At(χ√((p+1)a_Ba_C) - a) - p).
This expression decreases in t, so evaluating it at t0 bounds it for all t ≥ t0.

**Worst case is the corner.** Both two-log bounds are nondecreasing in |u_B| and |u_C|,
because log b' > 2 (this is asserted in the code). So the worst case is the corner
(⌊U_B⌋, ⌊U_C⌋). The code checks this claim by brute force over the whole box.

**Final kit parameters (iteration 4):**

| t0 | ρ | L | m | χ | K/t | U_B, U_C | nondeg. bound | degenerate bound | (2.14) forces q ≤ |
|---|---|---|---|---|---|---|---|---|---|
| log 5 | 5.5 | 280 | 24 | 3 | 5.70·10^6 | 95.8, 52.3 | 8.17·10^9 | 8.41·10^9 | 44928 |
| log 10^5 | 5.5 | 280 | 20 | 2.5 | 1.25·10^6 | 101.9, 55.6 | 1.79·10^9 | 1.74·10^9 | 35232 |

These are the rows for the worst sign pattern. The other patterns are within 5%; see the
`.out` files.

The run iterates the a priori bound q_up, which enters through log b:
2.9·10^15 → 2.1·10^10 → 9.0·10^9 → 8.46·10^9 → 8.41·10^9 for t0 = log 5, and
1.9·10^15 → 5.0·10^9 → 1.98·10^9 → 1.79·10^9 for t0 = log 10^5.

## 6. Case k = 0: Gouillon instead of Matveev

For k = 0 the form q·Log β1 + 6j·log ζ involves only one non-torsion number. Laurent's
corollaries require multiplicative independence, so they do not apply. Matveev with n = 2
gives only 7.6·10^12.

Gouillon's Theorem 2.1 (JTNB 18 (2006) 125–146; read in the primary source) has no
independence hypothesis. The torsion enters only through its cardinality conditions, and
these use Card{β1^r ζ^s} = (R+1)·min(S+1, 6), together with R < q.

The parameters are K = ⌊κt⌋, constant R_i, S_i = ⌈σ_i t⌉, T_i = ⌈τ_i t⌉, ω = 1, and
V = ¼(1 - 1/(L+1) + √(1 - 2/(L+1)))(K+2)(L+1)log E. This is exactly the V of the published
statement (confirmed on a clean text extraction of the journal PDF, see "Rigour status"; it
had first been re-derived from Lemma 4.7 because one extraction was garbled). Hypothesis (2) is
verified for all t ≥ t0 in the same linear-in-t way as in Section 5.

Result: q < 9.5·10^6 at t0 = log 5 (λ = 1.5, L = 160, K/t = 26357, R = (106, 170, 1446)).

## 7. Sieve: |y| > 10^5 whenever q > 31 (`baker3q_sieve.py`, `sieve_1e5.out`)

**Stage 1.** Fix z with 5 ≤ |z| ≤ 10^5 and gcd(z, 6) = 1. There are 66664 such values. Use
the 59 primes l ≡ 1 (mod 3) with l - 1 | M = 720720. Then z^q + 2 must be a cube mod l, and
this depends only on q mod (l-1). Intersecting over all l leaves no class q mod M with
gcd(q, M) = 1, except for 30 values of z. All 30 are of the form z = c^3 - 2, so they have
the trivial "q = 1" solution, and their only surviving class is q ≡ 1 (mod 720720), or
mod 360360 for z = 25.

**Stage 2.** For each of these 30 values of z, primes l = 1 + p·d with d | M0 force
q ≡ 1 (mod p) for p = 17, 19, 23, 29 (and also 31 for z = 25). So q ≡ 1 (mod N) with
N ≥ 1.55·10^11. That is larger than the unconditional bound 8.41·10^9, which is valid for
all t ≥ log 5. So no prime q > 31 gives a solution with |z| ≤ 10^5. Hence t ≥ log 10^5,
and the t0 = log 10^5 run applies.

## 8. Remark on x^3 + y^q = 2^n

This is a sketch only; it was not run numerically. Assume gcd(x, y) = 1 and n ≢ 0 (mod 3).

The same descent goes through with θ replaced by θ^n:

* x is odd, and 3 ∤ z because 2^n ≢ ±1 (mod 9);
* x - θ^n = ε^k α^q, again with no extra factor γ;
* the heights of β1 and β2 are unchanged.

Only the upper bound changes: |u - 1| = √3·2^{n/3}/R. This gives roughly

  q ≤ Q0 + n·log 2/log 5 + O(1).

The other regime, R ≲ 2^{n/3}, gives directly q·t ≤ n log 2 + O(1).

So the bound is **linear in n, not uniform**. When |z|^q ≈ 2^n, neither the complex nor the
real embedding produces a small linear form, so a bound uniform in n cannot come from this
method. The case n ≡ 0 (mod 3) factors over Z, leading to a problem in Q(√-3), and needs a
separate treatment.

## 9. Rigour status

Status after the follow-up of the independent review (verification/PROOFS-REVIEW.md on main,
commit 4bdbc2b), which had left three gaps open. All three are now closed.

**Gap 1: Laurent 2008, constants C1(m). Closed: checked against the primary source.**
* Source: M. Laurent, Acta Arith. 133.4 (2008) 325–348. The publisher's PDF
  (impan.pl, product 82485) contains pp. 325–331. Those pages hold Theorems 1 and 2,
  Table 1 and Corollaries 1 and 2.
* Statement used: Corollary 1 says that if α1 and α2 are multiplicatively independent, then
  log|Λ| ≥ -C1·D^4·(max{log b' + 0.21, m/D, 1})^2·log A1·log A2 for each pair (m, C1(m))
  in Table 1. Here:
  * Λ = b2 log α2 - b1 log α1, with b1, b2 positive integers and arbitrary determinations of
    the logs;
  * D = [Q(α1,α2):Q]/[R(α1,α2):R];
  * b' = b1/(D log A2) + b2/(D log A1);
  * log Ai ≥ max{h(αi), |log αi|/D, 1/D}.
* Table 1, row C1: 32.3, 29.9, 28.2, 26.9, 26.0, 25.2, 24.5, 24.0, 23.5, 23.1, 22.8 for
  m = 10, 12, …, 30. **Every constant used matches.**
* Differences from what was written before. Neither changes a result.
  * The general case is **Corollary 1**, not "Corollary 2". Corollary 2 is the real case,
    with C2(m) = 25.2 … 17.9 and +0.38.
  * Corollary 1's additive constant is **0.21**. We used 0.38, which makes h larger and the
    bound weaker, so every bound stays valid. We kept 0.38 so that the numbers stay the same.
* Hypotheses checked:
  * The pairs (β1, β2), (γ_P, γ_B) and (γ_P, γ_C) are multiplicatively independent. This
    follows from the independence of β1 and β2 together with u_B, u_C ≠ 0 (§5).
  * D = 3 exactly, because each pair contains a number whose 6th power generates L.
  * b' is formed with the coefficients exactly as in the statement.
* Laurent's Theorem 2 is also in the same pages. It could replace Corollary 1, but that is
  not needed.

**Gap 2: Gouillon 2006, the quantity V. Closed.**
* Source: N. Gouillon, JTNB 18 (2006) 125–146, read from the journal PDF
  (jtnb.centre-mersenne.org/item/10.5802/jtnb.537.pdf), extracted with `pdftotext -layout`,
  which gives a clean text.
* Theorem 2.1 reads: V = (1/4)(1 - 1/(L+1) + √(1 - 2/(L+1)))(K+2)(L+1) log E. This is
  **identical** to the formula we use.
* Also re-checked against the text, term by term:
  * hypothesis (2): D log(N/2), (K/3)log((Rb2+Sb1)/(2K)), 1454K/927, (K/3)log(T/(KL)), 1,
    (ωT+ω0)log(107(K+3)L/(309ωT)), 2ωT+ω0, T log E, (K/3)log E, log 2, and
    g(L+1)/2·((R+1)a1+(S+1)a2);
  * the six conditions (1);
  * the definitions of N, g, ω, ω0 and of Λ'.
* Gouillon's theorem has no independence hypothesis.
* The true D of Q(β1, ζ) is 1 or 3. Every place D enters Thm 2.1 is monotone, so working with
  D = 3 is safe.
* No fallback is needed. For the record: replacing Gouillon by Matveev with n = 2 would give
  q < 7.6·10^12 in the k = 0 branch, and the unconditional Q0 would become 7.6·10^12. Laurent
  cannot be used there, because β1 and ζ are dependent.

**Gap 3: interval arithmetic. Closed by `baker3q_interval.py`, output `baker3q_interval.out`
(9 s).**
* Arithmetic:
  * every parameter and integer part is an exact rational (`flint.fmpq`);
  * every transcendental quantity is a 256-bit ball (`flint.arb`/`acb`): θ, √3θ, c_up,
    the archimedean height term, ε, h(β2), φ2 = |Arg β2|, π, the logs, and the Matveev,
    Laurent and Gouillon constants;
  * a comparison is accepted only if it is certain.
* Constants:
  * c_up = 0.892271020820128385…, arch = 0.082062651555247476…,
    h(β2) = 0.673688674164692050…, φ2 = 1.179808826089123139…;
  * the minimal polynomial of β2 is enclosed coefficient-wise;
  * h(β2) = ½ log ε is re-derived from the conjugate moduli.
* "For all t ≥ t0" is proved, not sampled.
  * Each integer-parameter condition is reduced to p(t) > 0 on [t0, ∞) for an explicit
    rational polynomial p. This covers the kit's RST ≥ N, (2.9) (all three pair conditions
    and the χV part), (2.11), (2.12) and (2.13), and Gouillon's conditions (1). Positivity is
    certified by a Taylor shift: all coefficients of p(t0 + s) are ≥ 0, and the constant
    coefficient is > 0.
  * We use only ⌊x⌋+1 > x, K ≤ κt and S_i ≥ σ_i t. So the kit's §5.2 is **no longer
    trusted**: (2.9)–(2.13) are proved directly for our parameters.
  * The card conditions (2.10) and Gouillon (1c) are nondecreasing in t, and are checked
    exactly at t0.
  * (2.8) and Gouillon's (2) are bounded by explicit linear functions of t. The script
    comments say why each bound is valid for all t ≥ t0. The resulting linear inequality is
    certified by comparing slopes and comparing values at t0.
* Two monotonicity claims of the float code are replaced by certified statements:
  * kit: r(t) = (κt-1)κt/((βt+1)(γt+1)) is increasing. Its derivative numerator is a
    polynomial, checked positive on [t0, ∞).
  * Gouillon: N/(12(R+1)(S+1)(T+1)) is **not** monotone in general. Its lower bound f(t) is
    unimodal (increasing, then decreasing), so inf f = min(f(t0), lim f) is used for g.
* Every final bound has the form 3(c + d(t)/t) with d(t)/t nonincreasing, so it is
  evaluated at t0. t0 is replaced by a rational t0' ≤ t0.
* The a-priori bound is propagated rigorously: certified Matveev bound → iteration 1 → … →
  iteration 4. Each iteration uses the certified bound of the previous one. Parameter choices
  are read from the float `.out` files and only re-validated.
* Gouillon's κ is the float search's bisection threshold, which has zero margin. It is
  enlarged by a factor 1.001, and with that factor everything is certified. The k = 0 bound
  changes only in the 4th digit and stays ≪ Q0.
* The degenerate case is scanned over the whole box 1 ≤ u_B ≤ ⌊U_B⌋, 1 ≤ u_C ≤ ⌊U_C⌋ in
  ball arithmetic.
* As a cross-check, at the last iteration all kit and Gouillon conditions are also verified
  literally, with exact integer parameters, at t = t0·{1, 1.5, 3, 10, 100, 10^4}.
* Smallest certified margins in (2.8): 0.009% (t0 = log 10^5, iteration 4, idx3 = P) and
  0.03% (t0 = log 5, iteration 3, idx3 = B). In Gouillon's (2) the smallest margin is 0.02%. They are tiny, but each is certified for every
  t ≥ t0.
* **Certified results** (`baker3q_interval.out`):

| t0 | Matveev (certified) | final, certified |
|---|---|---|
| log 5 (unconditional) | 2.93677·10^15 | **q < 8.406337·10^9** |
| log 10^5 (with the §7 sieve) | 1.94202·10^15 | **q < 1.788175·10^9** |

Hence Q0 = 1.79·10^9 holds rigorously, given the sieve, which is exact integer arithmetic.
Without the sieve, Q0 = 8.41·10^9.

**What remains taken from the literature**
* The statements of Mignotte–Voutier Thm 2.1 / Lemma 3.5(b) (arXiv 2205.08899v3, as
  published) and of Matveev (via MV Thm 3.1, Bennett–Siksek; the larger constant is used).
  These were read in the sources, not re-proved.
* The field facts from PARI: h_K = 1 (`bnfcertify`), the unit, and w(L) = 6.
* Small q: the method says nothing for q ≤ Q0. The sieve bound |y| > 10^5 needs q > 31.

**Possible improvements (not done)**
* Use Laurent's Theorem 2 in the degenerate case, or the published +0.21: worth perhaps
  about 15% in Q0.
* A finer parameter search.
* Push the sieve to |z| ≤ 10^6: about 7% gain.

## 10. Files

* `baker3q_real.py`, `baker3q_real.out`: Section 11, the real two-log form (python-flint,
  optional cypari2 for the Part 0 sanity checks). Run with
  `python3 baker3q_real.py > baker3q_real.out`; takes about 5 s.

* `baker3q.py`: PARI field data; Sections 2–6 constants; Matveev; kit search with literal
  checks; Laurent; Gouillon with literal checks; iteration. Run with
  `python3 baker3q.py` (t0 = log 5) or `python3 baker3q.py --t0 11.512925464970229`.
  Takes a few minutes.
* `baker3q_sieve.py`: Stage 1 and Stage 2 sieve. Run with
  `python3 baker3q_sieve.py 100000 1e11`; takes about 3 minutes.
* `baker3q_t0_log5.out`, `baker3q_t0_log1e5.out`, `sieve_1e5.out`: outputs.
* `baker3q_interval.py`, `baker3q_interval.out`: rigorous re-verification (python-flint ≥ 0.6,
  `pip install python-flint`). It reads the parameter choices from the two `.out` files. Run
  with `python3 baker3q_interval.py > baker3q_interval.out`; takes about 10 s.

* §12: `kforce.c` (k-forcing sieve; `gcc -O2 -o kforce kforce.c; ./kforce 13 159486`),
  `kforce_cert.txt` (certificates), `kforce.out`, `kforce_verify.py` / `kforce_verify.out`
  (independent PARI check; `python3 kforce_verify.py kforce_cert.txt 13 159486`, a few minutes),
  `baker3q_k1.py` / `baker3q_k1.out` (Laurent Thm 2 with k = −1; 15 s),
  `zsieve.c` / `zsieve_1e12.out` (`./zsieve 19041 19921 1e12`, about 1 CPU-minute per q),
  `xsieve_est.c` / `xsieve_est.out` (cost estimate for the x ≡ 1 (mod M) sieve).

## 11. Real two-log form (`baker3q_real.py`, `baker3q_real.out`)

**Result.** Every solution of x^3 + y^q = 2 with |y| > 1, q prime, q ≥ 1000 has

* **q < 41338** if |y| > 10^5 (by the §7 sieve this holds whenever q > 31);
* **q < 159486** unconditionally (|y| ≥ 5 only).

So **Q0' = 41338**, replacing Q0 = 1.79·10^9. Lower bound used: Laurent 2008 **Theorem 2**
(Corollary 2 alone gives 1.65·10^5 resp. 3.34·10^5). All numbers are certified in ball arithmetic.

### 11.1 The form

Notation of §§1–2: z = -y, x^3 - 2 = z^q, gcd(z, 6) = 1, |z| ≥ 5, t = log|z|,
x - θ = ε^k α^q, |k| ≤ (q-1)/2 (Lemma 2).

* N(ε) = 1 (minimal polynomial X^3 - 3X^2 - 3X - 1) and N(x - θ) = x^3 - 2 = z^q, so
  N(α)^q = z^q and, q being odd, **N(α) = z**.
* Put **β := α^3 / z**. In the real embedding, z = N(α) = α·|σα|^2, so β = α^2/|σα|^2 > 0.
  Hence no sign choice is needed: β > 0 automatically.
* x^3 - 2 = (x - θ)(x^2 + xθ + θ^2), and the cube of x - θ = ε^k α^q gives
  (x - θ)^3/(x^3 - 2) = ε^{3k} β^q. All three numbers are positive reals, so

  **Λ_R := log((x-θ)^3/(x^3-2)) = 3k·log ε + q·log β** (real logarithms, no 2πi ambiguity,
  no root of unity).

**Smallness.** (x-θ)^3/(x^3-2) = (x-θ)^2/(x^2+xθ+θ^2) = 1 - w with w = 3xθ/(x^2+xθ+θ^2).
* |w| ≤ 3θ|x|/(x^2 - θ|x|) = 3θ/(|x| - θ), and |log(1-w)| ≤ |w|/(1-|w|), so
  |Λ_R| ≤ 3θ/(|x| - 4θ).
* |x|^3 = |z^q + 2| ≥ |z|^q - 2. With q ≥ 1000 this gives
  **log|Λ_R| ≤ c_up^R - q t/3, c_up^R = log(3θ) + δ = 1.3296613…, δ < 10^-200.**
* Λ_R ≠ 0: equality (x-θ)^2 = x^2+xθ+θ^2 forces x = 0, and x = 0 is not a solution.

So |Λ_R| ≈ 3θ/|x| ≈ 3θ|z|^{-q/3}: the same decay as the complex form, with one log fewer.

### 11.2 Heights (exact)

**h(ε) = (1/3) log ε = 0.449126.** ε > 1 is a unit, and its complex conjugates have modulus ε^{-1/2}.

**h(β) = (2/3) t + |log β|/3** (exact, for gcd(z, 6) = 1). Proof:
* O_K = Z[θ], since disc(X^3-2) = -108 = d_K. Hence O_K/(x - θ) ≅ Z/(x^3 - 2) is cyclic.
* So for each prime l | z (l ≥ 5, unramified), the l-part of (x - θ) is 𝔩^{q e}, with 𝔩 a single
  prime of degree 1 and e = v_l(z). (Two different primes above l would make the quotient
  non-cyclic.)
* Hence (α) = ∏ 𝔩^e. With (l) = 𝔩·𝔩*, N𝔩* = l^2, we get (β) = (α)^3/(z) = ∏ 𝔩^{2e} 𝔩*^{-e}.
  The finite places contribute (1/3)Σ e·log N𝔩* = **(2/3) log|z|**.
* Archimedean places: β_real = b := α^2/|σα|^2, and |β_σ| = |σα|^3/|z| = |σα|/|α| = b^{-1/2}. So
  the contribution is (1/3)[log⁺ b + 2 log⁺ b^{-1/2}] = **(1/3)|log b|**.

PARI cross-check (`baker3q_real.py`, Part 0): the formula holds to 10^-14 for 938 test numbers
α = (x0 - θ)ε^s with gcd(x0^3 - 2, 6) = 1, computed from minimal polynomials. When 3 | x0^3 - 2,
the formula is off by exactly (2/3)log 3, as expected, because 3 ramifies.

**Correction to the original sketch: |β_σ| ≈ 1 is false in general.** The k-dependence enters
through log β:
* q·log β = Λ_R - 3k·log ε, so |log β| ≤ (3|k| log ε + |Λ_R|)/q ≤ (3/2) log ε.
* Hence **h(β) ≤ (2/3)t + (1/2) log ε = (2/3)t + 0.6737**.
* At t0 = log 10^5 this is a 9% increase of log A_β. In Theorem 2, the corresponding term in a_β is
  (3/2)(ρ+1) log ε ≈ 24.9 next to 4t0 = 46.
* The range |k| ≤ (q-1)/2 is optimal: α → αε^s changes k by multiples of q.

### 11.3 Independence, signs, D

* **Independence.** If ε^a β^b = 1, take the valuation at 𝔩 for a prime l | z (exists because
  |z| > 1): 2e·b = 0, so b = 0, and then a = 0.
* **k ≠ 0, signs.** q·log β = Λ_R - 3k·log ε with |3k log ε| ≥ 4.04 > |Λ_R|, so
  sign(log β) = -sign(k). Write Λ_R = b2 log α2 - b1 log α1 with α1, α2 > 1 real and b1, b2
  positive integers:
  * for k < 0: (α1, b1, α2, b2) = (ε, 3|k|, β, q);
  * for k > 0: (α1, b1, α2, b2) = (1/β, q, ε, 3k).

  Both logs are real and positive, which is the hypothesis of Corollary 2 and the setting
  |α_i| ≥ 1 of Theorem 2. Also h(1/β) = h(β).
* **D.** Q(α1, α2) = K, because ε has degree 3, and R(α1, α2) = R. So **D = 3**.
* In both orientations, b1/a2 + b2/a1 = q/a_ε + 3|k|/a_β, and
  b' = q/(3 log A_ε) + 3|k|/(3 log A_β) ≤ q(1/log ε + 3/(4t)).

### 11.4 Case k = 0 (Liouville)

Here Λ_R = q log β, and β ≠ 1 because (x-θ)^3 ∉ Q.
* If |β - 1| ≥ 1/2, then |Λ_R| ≥ q log(3/2) > e^{c_up^R}, which is impossible.
* Otherwise |log β| ≥ (2/3)|β - 1|. The product formula in K gives
  log|β - 1| ≥ -3h(β - 1) ≥ -3(h(β) + log 2), with h(β) ≤ (2/3)t + (log 2)/3.
* Together: q ≤ 6 + 3(c_up^R + 4 log 2 + log 3/2)/t0, that is **q < 14.4 (t0 = log 5) and
  q < 7.2 (t0 = log 10^5)**. This contradicts q ≥ 1000.

### 11.5 Case k ≠ 0: Laurent 2008

Source: the publisher's PDF of Acta Arith. 133 (2008), pp. 325–331. **Theorem 2 and Corollary 2
were re-read from a 200-dpi rendering of p. 327** (the text extraction loses the square roots).

**Corollary 2** (α_i, log α_i real and positive):
* Statement: log|Λ| ≥ -C2 D^4 (max{log b' + 0.38, m/D, 1})^2 log A1 log A2, with C2(m) =
  25.2, 23.4, 22.1, 21.1, 20.3, 19.7, 19.2, 18.8, 18.4, 18.1, 17.9 for m = 10, …, 30.
* Our choices: log A_ε = (1/3) log ε and log A_β = (2/3)t + (1/2) log ε.
* Best choice is m = 30. Final values: q < 1.651·10^5 (t0 = log 10^5) and q < 3.339·10^5
  (t0 = log 5). This matches the rough estimate of about 3·10^5.

**Theorem 2** (ρ > 1, 1/3 ≤ μ ≤ 1, σ = (1+2μ-μ^2)/2, λ = σ log ρ, H = h/λ + 1/σ,
ω = 2(1+√(1+1/(4H^2))), θ_L = √(1+1/(4H^2)) + 1/(2H)):
* Hypothesis (4): for α > 1 real, ρ|log α| - log α + 6h(α) = (ρ-1) log α + 6h(α). So we take
  * a_ε = (ρ+1) log ε;
  * a_β(t) = 4t + (3/2)(ρ+1) log ε.

  The point is that 2D·h(β) = 4t, while ρ|log β| is only O(ρ): the real form does not pay ρ times
  the height of β. This is why Theorem 2 beats Corollary 2 by a factor of 4 here.
* Hypothesis (3): h is chosen ≥ 3(log(q_up(1/a_ε + 3/(2a_β(t0)))) + log λ + 1.75) + 0.06, ≥ λ,
  ≥ (3/2) log 2. This is valid for all t ≥ t0, because the left side of (3) decreases in t.
* Hypothesis (5): a_ε·a_β(t0) ≥ λ^2 is checked.
* Conclusion: log|Λ| ≥ -C G^2 a1 a2 - √(ωθ_L) G - log(C' G^2 a1 a2), with G = h + λ/σ.
  * C(t) decreases in a2 = a_β(t), so C ≤ C0 := C(t0) and C' ≤ C0'.
  * Combined with §11.1, this gives

    q ≤ 3C0 G^2 a_ε (4 + c_β/t) + 3(c_up^R + √(ωθ_L) G + log(C0' G^2 a_ε (4t + c_β)))/t.
* **For all t ≥ t0**:
  * the first term decreases in t;
  * log(X(4t+c))/t decreases once log(X(4t0+c)) ≥ 1, which is checked.

  So the value at t0 (a rational t0' ≤ t0) bounds every t ≥ t0. No sampling is involved.
* Parameters searched: ρ ∈ {4, 4.5, …, 30}, μ ∈ {0.34, …, 1}, then a local refinement.
* Iteration of q_up through log b': 1.788175·10^9 (the certified kit bound, §9) →
  1.50·10^5 → 50878 → 42810 → 41584 → 41380 → 41345 → 41339 → 41338 (fixed point).
  Every step uses the certified bound of the previous step.

**Final data:**

| t0 | ρ | μ | a_ε | a_β(t) | h | C0 | C0' | Q0' |
|---|---|---|---|---|---|---|---|---|
| log 10^5 | 11.3 | 0.572 | 16.5727 | 4t + 24.8591 | 32.0460 | 0.113545 | 0.264005 | **41338** |
| log 5 | 7.15 | 0.568 | 10.9811 | 4t + 16.4717 | 37.4216 | 0.218975 | 0.502106 | **159486** |

An independent mpmath re-implementation of the Theorem 2 formula reproduces 41337.33 at
t = log 10^5. It also decreases monotonically for t = 12, 15, 30, 100 (40664, 37468, 30985, 26255).

### 11.6 Kit-independent route

Sections 5–6 (the Mignotte–Voutier kit and Gouillon) are only needed to start the iteration.
`chain()` replaces them by Matveev alone:
* For q in [lo, hi], use q ≤ hi, so q < F(hi). If F(hi) ≤ lo, the whole interval is excluded.
* 11 intervals cover [41545, 1.94·10^15] (t0 = log 10^5) and [160284, 2.94·10^15] (t0 = log 5).
* Combined with the certified Matveev bound (§4/§9): **q < 41545** (with sieve) and **q < 160284**
  (unconditional), using only Matveev + Laurent + Liouville + the sieve.

### 11.7 What this does not change / caveats

* The bound needs q ≥ 1000. This is only used for δ < 10^-200 and for the k = 0 case; smaller q
  are below Q0' anyway.
* As before, nothing is said for q < Q0'. The sieve bound |y| > 10^5 still needs q > 31.
* A larger sieve helps only slowly: |y| > 10^6, 10^7, 10^8 would give 37977, 35528, 33656
  (printed in `baker3q_real.out` as hypothetical runs).
* The Laurent constants and formulas are the only external input. The 1.75 in (3) could be
  lowered for large h (Laurent's Remark), which is not used here.

## 12. Forcing k = −1, and the remaining wall

**Result.** Every solution of x^3 + y^q = 2 with |y| > 1 and q prime has

* **q < 19041** (with the §7 sieve |y| > 10^5 and the new per-q sieve of §12.3, |y| > 10^12 for
  19041 ≤ q < 19921);
* q < 19921 with the §7 sieve only; **q < 24733 unconditionally** (|y| ≥ 5 only);
* no choice of lower bound for |y| can take this method below **Q∞ = 17585** (the t → ∞ limit
  of the Laurent bound, §12.2).

So 2158 primes 13 ≤ q < 19041 remain open. 2017 of them lie below the wall 17585. §12.4 explains
why none of the three per-q methods we considered can close them.

### 12.1 The k-forcing sieve (`kforce.c`, `kforce_cert.txt`, `kforce_verify.py`)

**Convention.** This is Lemma 2: x − θ = ε^k α^q with α ∈ O_K and |k| ≤ (q−1)/2, where
ε = 1 + θ + θ^2. The trivial solution (x, z) = (1, −1) has 1 − θ = −ε^{-1} = ε^{-1}·(−1)^q,
so **k = −1** and α = −1. For each q, k is unique: changing α by a unit changes k by a multiple
of q, and the sign is absorbed because q is odd.

**Local condition.** Take a prime l ≡ 1 (mod 6q) such that 2 is a cube mod l. Let t1, t2, t3 be
the cube roots of 2 in F_l, so that 𝔩_i = (l, θ − t_i) are the three degree-1 primes above l.
Define χ: F_l^* → Z/q by a ↦ dlog_w(a^{(l−1)/q}), where w is a fixed element of order q. Its
kernel is H = (F_l^*)^q. Put e_i = χ(ε(t_i)).

Reduce x − θ = ε^k α^q modulo 𝔩_i:
* if x ≢ t_i (mod l), then α(t_i) ≠ 0 and **χ(x − t_i) = k·e_i (mod q)**;
* if x ≡ t_i (mod l), which happens only when l | z, there is no condition at i.

Moreover x^3 − 2 = z^q lies in H ∪ {0}. Let S_l be the set of k mod q for which some x ∈ F_l
satisfies all of these conditions. Then every solution has k mod q ∈ ∩_l S_l.

* x = 1 always lies in S_l with k = −1, because χ(−1) = 0.
* The case l | z (x ≡ t_i) is kept as a candidate, with conditions only at the other two primes.
  So the DP1 Frey-trace filter of DARMON-PROGRAM.md is not needed.
* A prime l is skipped when e1 = e2 = e3 = 0, because then it gives no information.

A spurious k ∈ S_l needs some x with x^3 − 2 ∈ H (about (l−1)/q candidates) whose two
independent conditions χ(x − t_i) = k e_i are consistent (probability about 1/q). So
|S_l \ {−1}| ≈ l/q^2, and one l of size about 10^2·q usually suffices.

**Computation.** `kforce.c` scans all x ∈ F_l, so each prime l costs O(l). It adds primes
l = 1 + 6qm with 2 a cube until ∩ S_l = {−1}. Since |k| ≤ (q−1)/2, this gives **k = −1 exactly**.

Results (`kforce.out`):

| range of q | primes q | one l | two l | three l | max l |
|---|---|---|---|---|---|
| 13 ≤ q ≤ 41338 | 4320 | 4265 | 54 | 1 (q = 31) | 2.69·10^7 |
| 13 ≤ q ≤ 159486 | 14632 | 14570 | 61 | 1 | 1.24·10^8 |

* **No q failed.** The computation takes a few CPU-minutes up to 41338 and about 1 CPU-hour up
  to 159486.
* For q = 5, 7, 11 the method fails. Up to l ≈ 10^7 there remain |S| = 3, 2, 2 classes, which
  probably come from everywhere-local "fake" points. These q are not needed here.
* The certificate `kforce_cert.txt` has one line per q: `q n l_1 … l_n`, 237 kB.

**Independent check.** `kforce_verify.py` (cypari2) uses a different enumeration:
* the candidates are the cube roots of 2 + h for h ∈ H, found with `polrootsmod`, together with
  the t_i;
* χ is computed with `znlog`;
* the primality of q and l is certified with PARI `isprime`.

It recomputes every S_l from scratch, checks ∩ = {−1} and checks that every prime in the range
is covered. Output `kforce_verify.out`: all 14632 q verified. Everything is exact arithmetic
in F_l.

### 12.2 Laurent Theorem 2 with k = −1 (`baker3q_k1.py`, `baker3q_k1.out`)

With k = −1, the form of §11 becomes **Λ_R = q log β − 3 log ε**. Since |Λ_R| < 10^-200 and
3 log ε = 4.04, we have log β = (3 log ε + Λ_R)/q > 0. Take (α1, b1) = (ε, 3) and
(α2, b2) = (β, q), both > 1, with D = 3. The hypotheses of §11.5 change as follows.

* (4): a_ε = (ρ+1) log ε as before. a_β = 4t + (ρ+1) log β ≤ 4t + c_β, where
  c_β = (ρ+1)(3 log ε + 10^-200)/1000 ≈ 0.004(ρ+1), using q ≥ 1000. **This is the main gain:**
  before, the a_β term was (3/2)(ρ+1) log ε ≈ 25 next to 4t0 = 46, coming from the worst case
  |k| = (q−1)/2.
* (3): b1/a2 + b2/a1 = 3/a_β + q/a_ε, against q/a_ε + 3q/(2a_β) before. This removes about 1 from h.
* (5), C(t) ≤ C(t0), and the "for all t ≥ t0" argument are unchanged. The bound is a sum of terms
  that are nonincreasing in t.

Because a_β no longer grows with ρ, the optimum moves from ρ ≈ 11 to **ρ ≈ 28**. The iteration
starts from q < 41338 (§11; k = −1 is known on this range by §12.1).

| t0 | ρ | μ | a_ε | h | C0 | Q0 |
|---|---|---|---|---|---|---|
| log 10^5 (§7 sieve) | 27.56 | 0.555 | 38.4811 | 27.3423 | 0.0457338 | **19921** |
| log 5 (no sieve; start q < 159486, k-forcing up to 159486) | 24.4 | 0.487 | 34.2234 | 28.1220 | 0.0600985 | **24733** |
| log 10^12 (§12.3 sieve) | | | | | | **19041** |

* Certified in 256-bit balls and exact rationals, in the same way as `baker3q_real.py`.
* An independent mpmath evaluation of the Theorem 2 inequality at (ρ, μ) = (27.56, 0.555) and
  q = 19921 gives 19920.148 at t = log 10^5. The values decrease to 19666, 19160, 18635 and 18223
  at t = 15, 30, 100 and 1000.

**Dependence on the lower bound for |y|** (`baker3q_k1.out`; every row is certified for all t ≥ t0):

| t0 | log 10^5 | 10^6 | 10^7 | 10^8 | 10^9 | 10^10 | 10^11 | 10^12 | 10^15 | 10^20 | 10^30 | 10^50 | 10^100 | t=1000 | 3000 | 8800 | ∞ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Q0 | 19921 | 19700 | 19530 | 19395 | 19283 | 19190 | 19110 | 19041 | 18879 | 18696 | 18484 | 18274 | 18067 | 17813 | 17716 | 17661 | **17585** |

* **The wall: Q∞ = 17585.** This is lim_{t→∞} of the bound, re-optimised over (ρ, μ):
  12·C∞·G^2·a_ε with ρ = 28.36, μ = 0.588 and h = 26.96.
* For q < Q∞ the two sides of the inequality are both linear in t, roughly −c(log q)^2·t against
  −qt/3. So no lower bound on |y|, however large, excludes such q with this lower bound for
  linear forms.
* Empirically, Q0(t) − Q∞ ≈ 7900/√t.

**Alternatives considered.**
* *Complex form.* It keeps the torsion term 6j log ζ, with |j| < 0.6q unknown (§2). Since
  |k| = 1, one could absorb 2πij into the determination of log β2. But then |log α1| ≈ 2π|j| ~ q,
  so a1 ≳ ρ·2π|j|, and the resulting inequality no longer depends on q, so it proves nothing. The
  three-log kit (§5) is far weaker.
* *Corollary 2.* About 1.3·10^5 here, so it is worse.
* *Using α1 = ε^3 with b1 = 1.* This lowers h by about log 3 but triples a1, so it is worse.

So the real form with Theorem 2 is the best rigorous option we have. Two further sources of a few
per cent were not used: Laurent's Remark, which lowers the 1.75 in (3) for large h, and a finer
(ρ, μ) grid. Neither moves Q∞ by more than about 10%.

### 12.3 Per-q sieve |y| > 10^12 for 19041 ≤ q < 19921 (`zsieve.c`, `zsieve_1e12.out`)

Fix a prime q. For primes l ≡ 1 (mod 3), let T_l[r] be true when (r^q + 2) mod l is a cube or 0.
A solution needs T_l[z mod l] for every l. The method:
* the conditions z ≡ ±1 (mod 6) and l = 7, 13, 19, 31, 37 are combined into a wheel of period
  P = 11898978, which leaves 30030 admissible residues;
* every z with 5 ≤ |z| ≤ 10^12 in those classes is tested against the next 60 primes l ≡ 1 (mod 3);
* this takes about 5·10^9 values of z per q, about 1 CPU-minute.

Result: **no survivor for any of the 89 primes 19041 ≤ q ≤ 19920**. A small-Z run was cross-checked
against a Python brute force (q = 19087, Z = 10^5: 503 wheel survivors in both).

The argument then goes as follows. A solution with q ≥ 19041 has q < 19921 (§12.2), so
|y| > 10^12 by this sieve. Then t > log 10^12, so q < 19041, a contradiction.

The cost grows like Z, so the next factor of 10 (Q0 → 18960 or so) would cost about 15 CPU-hours.

### 12.4 Can 13 ≤ q < 19041 be closed? (honest assessment)

Remaining: **2158 primes** q. Of these, 2017 lie in 13 ≤ q < 17585, below the wall, and 141 lie in
17585 ≤ q < 19041.

**(ii) |y| lower bounds via "x ≡ 1 (mod M)" (`xsieve_est.c`, `xsieve_est.out`).** With k = −1
fixed, the admissible x mod l (l ≡ 1 mod 6q, 2 a cube) are
X_l = {x : χ(x − t_i) = −e_i for every i with x ≢ t_i}.
* These are two conditions, each of probability 1/q, on about l/q candidates. So |X_l| = 1, that
  is X_l = {1}, for l ≲ q^3. Measured: q = 17599 and q = 19001 give X_l = {1} for every one of the
  1901 and 1798 usable l < 4.2·10^9.
* Each such l gives x ≡ 1 (mod l). With M the product of these l, a nontrivial solution has
  |x| ≥ M − 1, hence **t ≥ 3 log(M−1)/q**. This is rigorous, using only F_l arithmetic.
* Measured: log M ≈ X/(6q) for l < X. At X = 4.2·10^9 this gives t ≥ 6.85 (q = 17599) and
  t ≥ 5.99 (q = 19001), in 17–20 s. Reaching t ≥ T needs X ≈ 2q^2·T, and the cost grows like
  X^2 (the work per l is l/q).
* Calibrated cost per q, with a factor 2 for 128-bit arithmetic above 2^32:

| target q ≥ | 19041 | 18696 | 18484 | 18274 | 18067 | 17813 | 17661 |
|---|---|---|---|---|---|---|---|
| T needed | 27.6 | 46.1 | 69.1 | 115 | 230 | 1000 | 8800 |
| X ≈ 2q^2T | 2.0·10^10 | 3.2·10^10 | 4.7·10^10 | 7.7·10^10 | 1.5·10^11 | 6.3·10^11 | 5.5·10^12 |
| CPU per q | 13 min | 35 min | 1.2 h | 3 h | 12 h | 9 days | ≈ 2 years |

* The singleton regime ends at X ≈ q^3 ≈ 5.4·10^12, where T ≈ q/2 ≈ 8800. Beyond it, X_l has
  several elements, and combining them by CRT would require enumerating exponentially large
  residue sets.
* So this sieve **could** close 17661 ≲ q < 19041 in principle. Realistically (≤ 1 CPU-day per q)
  it reaches about q ≥ 18067: the 92 primes 18067 ≤ q < 19041 for about 275 CPU-hours in total
  (estimated with the fit T(q) ≈ (7900/(q − Q∞))^2).
* **It cannot pass Q∞ = 17585.** Below the wall the Baker inequality fails for every t, so no
  lower bound on |y| helps.
* For comparison, the |z|-sieve of §12.3 costs about e^T and is cheaper only for T ≲ 28.

**(i) Per-q Thue / Bilu–Hanrot.**
* With k = −1, a solution is (a, b, c) ∈ Z^3 with ε^{-1}(a + bθ + cθ^2)^q = x − θ. That is two
  ternary forms of degree q: the θ^2-coordinate must be 0 and the θ-coordinate must be −1. This
  is not a binary Thue equation.
* The superelliptic reduction (Bilu–Hanrot 1998) uses the Siegel identity among the three
  conjugates, and factors ε_1^{-1}α_1^q − ε_2^{-1}α_2^q = θ_2 − θ_1 into the q factors
  α_1ε_1^{-1/q} − ζ_q^s α_2ε_2^{-1/q}. These are S-units in M_q = Q(θ, ω, ζ_q, (ε_1/ε_2)^{1/q}).
* Its degree is 6q(q−1): 936 for q = 13, and 2.2·10^9 for q ≈ 19000. Present technology computes
  unit groups up to degree about 50–100, and then only under GRH.
* Without the q-th roots, the S-unit equation is exactly the linear form already used, so the
  per-q method gives nothing beyond §12.2.
* **Infeasible for every q in the range**, including q = 13.

**(iii) Per-q Chabauty.**
* The curve C_q: x^3 + y^q = 2 has genus q − 1 (12 for q = 13). Its Jacobian has CM by
  Q(ζ_q) over Q(ζ_q).
* Chabauty–Coleman needs rank J(Q) < q − 1, together with explicit generators or a Selmer bound.
* The natural descent is the (1 − ζ_q)-descent. It needs class groups and units of Q(θ, ζ_q)
  (degree 3(q−1): 36, 48, 54, 66, 84, 90 for q = 13, …, 31), assuming GRH, followed by Coleman
  integration on a superelliptic curve of genus q − 1.
* Optimistically this is feasible for q ≤ 31 (6 primes). Each case would be a substantial project.
* DARMON-PROGRAM.md reports q = 5, 7 done this way, with q = 11 within reach.
* There is no route to the remaining 2000+ primes. The modular method gives nothing new per q:
  by DP1, a hypothetical solution has the same mod-q representation as E0.

**Bottom line.** Baker's method together with the sieves proves q < 19041. Feasible additional
computation (§12.4 (ii)) could lower this to about 18100, and in principle to about 17660. Every
prime 13 ≤ q < 17585 is out of reach of all three methods (i)–(iii) as they stand. What could
close it is:
* a qualitatively better lower bound for two logarithms, since Q∞ scales like the constant in
  Laurent's Theorem 2 times (log q)^2; or
* a uniform argument, namely Frey–Mazur for E0 (DARMON-PROGRAM.md).

## References used

* Mignotte–Voutier, "A kit for linear forms in three logarithms", arXiv:2205.08899.
* Bennett–Siksek, "Differences between perfect powers: the Lebesgue–Nagell equation",
  arXiv:2109.09128. Used for the Matveev statement.
* Gouillon, JTNB 18 (2006) 125–146. https://www.numdam.org/item/10.5802/jtnb.537.pdf
  (same file at jtnb.centre-mersenne.org); Theorem 2.1 checked on the primary text.
* Laurent, Acta Arith. 133 (2008) 325–348, doi:10.4064/aa133-4-3. Corollary 1 and Table 1
  checked on the publisher's PDF (impan.pl). The earlier transcription via arXiv:2608.20995
  agrees.
