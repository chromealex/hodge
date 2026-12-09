# PROOF-AR08 — Prime-power gap rigidity across unlike shared exponents

## 1. Gap inequalities (elementary global lemma)

Let k,l>=2 be distinct coprime integers, T>=2 an integer, and W=T^(kl). Define the adjacent power gaps at W
 L_k = W-(T^l-1)^k, R_k=(T^l+1)^k-W,
 L_l = W-(T^k-1)^l, R_l=(T^k+1)^l-W.
Then L_k<R_l and R_k<R_l if k<l; L_k>R_l and R_k>R_l if k>l. In particular L_k!=R_l.

Proof. Put a=T^(-l), b=T^(-k), both in (0,1). The normalized gaps are L_k/W=1-(1-a)^k and R_l/W=(1+b)^l-1. If k<l then a<b, k<l, so Bernoulli gives L_k/W<=ka<lb<=R_l/W; also (1+a)^k<(1+b)^l proves R_k<R_l.

If k>l, Bernoulli applied to (1-a)^(-1)>=1+a gives L_k/W>=ka/(1+ka). Since lb<1, the binomial coefficient bound binom(l,j)<=l^j gives R_l/W<=lb/(1-lb). The first bound is strictly greater than the second whenever ka-lb>2klab, equivalently k*T^k-l*T^l>2kl. This holds because T^k>=2*T^l, T^l>=2^l>=2l for l>=2, and (2k-l)>k. Thus L_k>R_l. Strict convexity gives R_k>L_k, proving the remaining comparison. All inequalities are exact; no asymptotic approximation. QED.
For k=l, at any integer kth power W with base >=2, the forward gap is strictly larger than the backward gap by strict convexity. This case does not require W=T^(k^2).

## 2. Odd prime-power gap forces consecutive roots

Recall the AR06 support lemma: for coprime positive integers V>U and odd d=V^k-U^k, omega(d)>=omega(V-U)+Omega(k). For completeness: refine k into successive prime factors ell; at each step E=A-B and Q=(A^ell-B^ell)/(A-B) are odd, gcd(A,B)=1, and a prime dividing E and Q must equal ell. By odd-prime LTE its valuation in Q is 1. If ell=2, there is no shared prime since E and Q are odd. But Q>ell since A>B>=1, so at least one new prime divides Q. Induction gives the stated bound. Thus if d is an odd prime power and k>1, k is prime and V-U=1. This is classical factorization/LTE, not claimed novel.

## 3. Global unlike-exponent rigidity theorem

Suppose X=A^p, X+d=B^q, X+2d=C^r, with A,B,C>=2, p,q,r>=2, d an odd prime power and gcd(X,d)=1. Then at least one of gcd(p,q), gcd(q,r) equals 1.

Proof by contradiction. Put k=gcd(p,q)>1 and l=gcd(q,r)>1. The adjacent terms are coprime since gcd(X,d)=1. Section 2 applied to each adjacent gap shows both k and l are primes, and both pairs of corresponding roots are consecutive. Let W=X+d. If k=l, the two gaps equal d but strict convexity makes this impossible. Otherwise k,l are distinct primes, and W is both a kth and an lth power. By unique factorization W=T^(kl) with T>=2. The first gap is L_k and the second is R_l from section 1. Their equality is impossible in either ordering of k,l. QED.

The theorem requires no assumption that the common difference itself has depth >=3, and permits squares as endpoints. It is not the unrestricted assertion that primitive arithmetic progressions of three unlike perfect powers do not exist. It also does not rule out configurations where one or both adjacent exponent gcds are 1. Equivalently, if all three nonunit terms are powers, the gcd statement applies to their maximal power depths as exponents.

## 4. Coupling original and transformed triples

For an AR04 descent with m=1, x=A^p>1, d=P^a (P odd prime, a>=3), and mx+d=B^q, mx+2d=C^r, section 3 applies directly to x,x+d,x+2d. Therefore gcd(p,q)>1 forces gcd(q,r)=1 and conversely gcd(q,r)>1 forces gcd(p,q)=1. The theorem applies also if mx>1 is itself a perfect power, using its exponent in place of p; no assertion that a general m makes mx a perfect power.

A second coupling uses an actual original term y. Suppose N=y-x=P^b, d=P^a with 1<=a<b, and x=A^p, y=Y^s, x+d=B^q, all bases >=2, exponents >=2, gcd(x,N)=1. If k=gcd(p,s)>1 and l=gcd(p,q)>1, section 2 again forces k,l to be primes, now both forward gaps based at x. If k=l, both gaps would equal the unique forward gap, contradicting N>d. If k!=l, write x=T^(kl). Then N=R_k, d=R_l; section 1 implies k>l. Thus simultaneous shared exponents force a strict ordering. In particular if p has only one distinct prime factor, the two gcds cannot both exceed 1. This corollary uses the original global y power and the strict proper-divisor relation, not just residues. Neither corollary involves the original z power except through AR04 height/primitivity context; the planned use of all three original powers simultaneously remains unsolved.

## 5. Prior art and scope

Focused web screen on 2026-12-09: 'three perfect powers arithmetic progression prime power common difference adjacent exponents coprime consecutive roots difference of powers'; 'Darmon Merel arithmetic progression perfect powers different exponents three terms prime power common difference'. Related: N. Bruin, K. Gyory, L. Hajdu, Sz. Tengely, Arithmetic progressions consisting of unlike powers, https://www.academia.edu/15373633/Arithmetic_progressions_consisting_of_unlike_powers ; L. Hajdu, Powerful arithmetic progressions, https://www.sciencedirect.com/science/article/pii/S0019357709000123 ; M. A. Bennett, N. Bruin, K. Gyory, L. Hajdu, Powers from products of consecutive terms in arithmetic progression, DOI 10.1112/S0024611505015625. These sources discuss broader perfect-power progressions; the screen did not establish whether the specific adjacent-gcd rigidity or forward-gap ordering has previously appeared. PRIORITY UNRESOLVED. Standard factorization, Bernoulli and convexity not individually claimed original. The theorem and adaptive coupling are candidates only. No full-literature audit, independent peer review, or new solved Beal signatures. No proof of universal descent or Beal. Tests use exact BigInt inequalities and finite synthetic fixtures, not a proof of novelty or global existence.

Reproduce: node beal-search/verifyAR08.mjs.
