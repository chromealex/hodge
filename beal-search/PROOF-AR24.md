# PROOF-AR24 — Coprime exponent unit coordinates and exact dyadic gap bounds

## 1. Scope
Let A,B>1 be coprime positive integers, p,q>=3 coprime, and A^p+B^q=P^r with prime P and r>=3. The results are necessary conditions for this actual hypothetical Beal branch, not for approximate equality. No conclusion that all such triples are excluded.

## 2. Exact modular parametrization (standard group theory)
Put M=P^r. Both A,B are units modulo M. Since gcd(p,q)=1 at least one exponent is odd; swap the two terms if necessary so q is odd. The congruence A^p+B^q=0 mod M is equivalent to A^p=(-B)^q mod M. In any abelian group of units, pairs (a,b) satisfying a^p=b^q are in bijection with t by a=t^q,b=t^p. Choose integers i,j with qi+pj=1; the inverse is t=a^i b^j. Raising to q and p and using a^p=b^q verifies both coordinates. Thus all modular pairs are exactly (A,B)=(t^q,-t^p) mod M, with t a unit; there are phi(M) such pairs. The statement also works modulo P^k for every k>=1, including P=2. This is classical Bezout arithmetic, not a claim of originality. It shows why the full unit congruence alone gives no local impossibility for coprime exponents. Positive integer representatives with A^p+B^q=M are a much smaller subset; the modular parametrization does not force any of them to exist.

## 3. Exact dyadic gap formula
Now P=2, so A,B odd. More generally let odd A,B>1, positive distinct p,q, q odd, and write R=v2(A^p+B^q). Put m=|p-q|. The difference
 A^p+B^q - (A^q+B^q) = A^p-A^q
has valuation v2(A^m-1), since its other factor is odd and a possible sign is irrelevant. Odd-exponent LTE gives v2(A^q+B^q)=v2(A+B). Therefore
 min(R,v2(A+B))=min(R,v2(A^m-1)).
In particular if A^p+B^q=2^r with p,q>=3, A+B<2^r, and v2(A+B)<r. Hence the equality is exact, with no truncation:
 v2(A+B)=v2(A^|p-q|-1).
If both exponents are odd, m is even and LTE gives
 v2(A+B)=v2(A-1)+v2(A+1)+v2(p-q)-1.
Swapping A,B yields the identical formula with B. In particular v2(A-1)+v2(A+1)=v2(B-1)+v2(B+1), and v2(A+B)>=v2(p-q)+2, because one of the two consecutive even integers A-1,A+1 is divisible by 4 and the other by 2. Since A^p<2^r and B^q<2^r, writing e=min(p,q) gives A+B<2*2^(r/e). Combine:
 2^(v2(p-q)+2) <= A+B < 2^(1+r/e).
Taking logs gives the strict integer constraint r>e*(v2(p-q)+1). The sharper bound r>e*(v2(A+B)-1) also follows. These are restrictions directly on the original labels and bases. They do not contradict arbitrary r.

## 4. Mixed parity dyadic branch
If p is even and q odd, m is odd, so section 3 gives v2(A+B)=v2(A-1). A second exact identity comes from
 (A^p+B^q)-(B^q+1)=A^p-1.
Since B+1<2^r, odd-exponent LTE gives
 v2(B+1)=v2(A^p-1)=v2(A-1)+v2(A+1)+v2(p)-1.
Thus v2(B+1)>=v2(p)+2 and B>=2^(v2(p)+2)-1. Therefore
 2^r>B^q >= (2^(v2(p)+2)-1)^q > 2^(q*(v2(p)+1)),
which gives r>q*(v2(p)+1). This works for arbitrary even p>=4, not only p=4. Swapping the two terms handles an even q. The elementary inequalities need not be sharp and give no upper bound on r.

## 5. Odd-prime analogue and a limit on the gap method
For odd P, set a=A,b=-B with q odd as above. If P divides A+B, LTE applied to A^q-(-B)^q gives v_P(A+B)+v_P(q). As A^p+B^q is divisible by P^r, subtracting gives
 min(r, v_P(A+B)+v_P(q)) = min(r,v_P(A^|p-q|-1)).
If v_P(A+B)+v_P(q)<r the truncation can be removed. In particular this holds whenever P does not divide q and P divides A+B, since A+B<P^r for the actual power equation. If P does not divide A+B, one must not apply this LTE identity; distinct residue-field roots can have equal qth powers. This prevents a uniform use of the dyadic argument for odd P. Nothing here proves that P divides A+B. The minus orientation with P^r as a leg may not satisfy A+B<P^r, so the exact untruncated bounds above are for P^r as the sum only.

## 6. Status and literature
Actual web search 2026-12-09: generalized Fermat distinct prime exponents and prime-power sum; unit-group equations; LTE and dyadic valuations. Standard LTE formulas appear, e.g., in P. Pongsriiam, JIS 24 (2021), article 21.10.1, Lemma 2, https://cs.uwaterloo.ca/journals/JIS/VOL24/Pongsriiam/pong23.pdf ; related generalized Fermat research: S. Dahmen, Generalized Fermat equations with three distinct prime exponents (MPIM talk 2025), https://www.mpim-bonn.mpg.de/node/13952 . The elementary LTE deductions and group parametrization are standard; the combined explicit exponent-gap constraints in this branch are recorded as PRIORITY UNRESOLVED, not asserted original. The search did not establish priority; no independent review. This is a necessary-condition result, not a universal contradiction, a new unconditional solved signature, or a proof of Beal.

Reproduce node beal-search/verifyAR24.mjs. Exact BigInt regression tests the full modular bijection, truncated valuation identities, and non-Beal controls with exponent 1. No positive numerical fixture of a primitive Beal counterexample is known or asserted. Mac BNF untouched.
