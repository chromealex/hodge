# PROOF-AR10 — Coupled exact valuations in the midpoint polynomial branch

Assume the AR09 branch: m=1,g=2, x=(S-1)^k,y=(S+1)^k, S even >=4, k odd prime, d=D_k(S)=P^a with P odd prime and a>=3, W=S Q_k(S)=B^q, z=2W=C^r, q,r>=3, L=qr. Here D=((S+1)^k-(S-1)^k)/2 and Q=((S+1)^k+(S-1)^k)/(2S). AR09 proves gcd(q,r)=gcd(k,L)=1, and W=2^t K^L with t=v2(S), q|t,r|(t+1). If k|S, write S=2^t k^b F^L, Q=k G^L, b>=1, L|(b+1), F,G odd coprime to k. Otherwise Q=G^L. All statements below are conditional on this branch, not on arbitrary Beal triples.

## 1. Known global exclusions (not original)

For k=3, D=3S^2+1. Nagell's theorem excludes 3S^2+1=P^a for positive integers S,P and a>=3 (Terai–Takakuwa, On a Diophantine Equation Concerning Eisenstein Numbers, Tokyo J Math 24 (2001), Lemma 2(3), p.431, DOI 10.3836/tjm/1255958185). Thus k>=5. In fact for k>=5, Darmon–Merel's main theorem parts 2 and 3, with modularity of all elliptic curves over Q now established, excludes r divisible by 2 or 3: z would be a square or cube in the primitive equation (S-1)^k+(S+1)^k=z. Also k does not divide a: if it did, (S+1)^k+(-(S-1))^k=2(P^(a/k))^k is a nontrivial primitive solution of the equation excluded by part 1 of that theorem. These applications do not require a bound on S and are not submitted as original. Reference: Darmon–Merel, Winding quotients and some variants of Fermat's Last Theorem, J reine angew Math 490 (1997), 81–100, DOI 10.1515/crll.1997.490.81; authors' copy https://perso.imj-prg.fr/loic-merel/wp-content/uploads/merel-pub/winding.pdf, main theorem p.2. The cube result was conditional on modularity at publication; that premise is now a theorem.

## 2. Prime support of both polynomials (standard cyclotomic argument)

Set V=S+1,U=S-1; gcd(U,V)=1. D and Q are odd, and gcd(D,Q)=1 by AR09. Every prime P0 dividing D is odd, does not divide U V, and V/U mod P0 has exact order k: it cannot be 1 since V-U=2. Thus P0=1 mod 2k. For any odd prime R|Q with R!=k, R cannot divide S, because Q=k mod S^2. The relation (V/U)^k=-1 mod R implies order 2k, since order 2 would give R|2S. Hence R=1 mod 2k. Consequently G=1 mod 2k in either AR09 factor branch. These order statements are standard; they are used below to obtain simultaneous stronger congruences.

## 3. Exact coupled valuation theorem (k divides S)

Suppose k>=5 and b=v_k(S)>=1. Binomial expansion gives
 D=1+binom(k,2)S^2+binom(k,4)S^4+...+k S^(k-1),
 Q=k+binom(k,3)S^2+binom(k,5)S^4+...+S^(k-1).
Every nonconstant coefficient of D is divisible by k exactly once (k prime, index between 1 and k-1). Its lowest nonconstant term has valuation 2b+1, strictly below all others. For Q-k, the coefficient binom(k,3) has valuation 1; every later nonleading coefficient also has valuation 1, and the leading monomial has valuation (k-1)b>2b+1. Therefore
 v_k(D-1)=2b+1, v_k(Q/k-1)=2b.
By section 2, P=1 mod k and G=1 mod k. By section 1 k does not divide a, and AR09 gives k coprime to L. Applying odd-prime LTE to D=P^a and Q/k=G^L proves the simultaneous EXACT identities
 v_k(P-1)=2b+1, v_k(G-1)=2b.
In particular P>=1+2k^(2b+1), G>=1+2k^(2b), since both are odd. As b>=L-1, these are explicit exponential lower bounds in the fused exponent. No conclusion that the bounds are contradictory for arbitrary S.

## 4. Dyadic valuation and odd-L pure-support obstruction

For any odd prime k>=5 and t=v2(S)>=1,
 v2(Q-k)=2t+v2(k-1)-1.
Proof: binom(k,3)=k(k-1)(k-2)/6 has valuation v2(k-1)-1. For the term of index 2j+1, j>=2, the identity
 binom(k,2j+1)=k(k-1) binom(k-2,2j-1)/[(2j)(2j+1)]
 gives valuation at least v2(k-1)-v2(2j). Hence its S^(2j) multiple has valuation >=2jt+v2(k-1)-v2(2j), strictly above the j=1 valuation: 2(j-1)t>v2(2j)-1=v2(j) for j>=2. Thus there is a unique minimum and no cancellation. Dividing by odd k preserves this valuation.

In the branch k|S with odd L, odd-exponent LTE yields v2(G-1)=2t+v2(k-1)-1. Combining with section 3 gives
 G >= 1+2^(2t+v2(k-1)-1) k^(2b) >= 1+(2^t k^b)^2.
This uses global equality Q=kG^L, not just a finite local power test.
Write M=2^t k^b, so S=M F^L. Since S>=2k, Q<(S+1)^(k-1)< k S^(k-1). For the second inequality, expand (1+1/S)^(k-1), bound binom(k-1,j)<= (k-1)^j, and sum the geometric series: the ratio is <=1/[1-(k-1)/S]<2<k. Therefore
 M^(2L) < G^L = Q/k < S^(k-1) = M^(k-1) F^(L(k-1)).
Consequently M^(2L-(k-1)) < F^(L(k-1)) (negative exponents interpreted as rational numbers).
If F=1, necessarily k-1>2L. In particular NO AR09 solution in the odd-L branch with S supported only on {2,k}, k|S, and k<=2L+1. More generally the inequality constrains how large the additional odd-prime part F must be. This is a genuine exclusion of an infinite restricted subfamily, not a proof of nonexistence for unrestricted F or even L. For even L, LTE instead gives v2(G-1)+v2(G+1)+v2(L)-1=2t+v2(k-1)-1; the odd-L product bound must NOT be transferred to that case.

## 5. Literature, status, scope

Known ingredients: Nagell, Darmon–Merel, prime orders of cyclotomic divisors, binomial coefficients and LTE. Focused web searches 2026-12-09 covered Nagell's 3x^2+1=y^n, Cohn's x^2+3=y^n, Darmon–Merel's generalized Fermat variants, and prime divisors of cyclotomic polynomials. Verified Darmon–Merel main theorem in authors' PDF, and Nagell statement in Terai–Takakuwa's indexed Lemma 2(3) (PDF screenshot access returned a redirect, so the latter statement is based on the indexed text and corroborating Luca/other references). The coupled exact valuations and odd-L support inequality are recorded as PRIORITY UNRESOLVED; no claim that these elementary consequences are absent from all literature. The search did not establish priority, and no independent review. No new unconditional Beal signature solved. No proof of universal descent; the restrictions on an AR09 descent cannot exclude arbitrary hypothetical Beal counterexamples. Mac BNF untouched.

Reproduce node beal-search/verifyAR10.mjs. Tests use exact BigInt synthetic polynomial identities, not genuine Beal solutions. 
