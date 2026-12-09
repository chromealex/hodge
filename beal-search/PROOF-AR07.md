# PROOF-AR07 — Coupled CRT root torsor and exact bounded-window reconstruction

Let x<y be positive coprime integers, N=y-x, H=x+y, and fix odd x>1 and odd d>1 with d|N, d<N. Then gcd(x,d)=1, g=N/d>=2. For fixed q,r>=3, a genuine AR04 descent with these output exponents requires d itself to have perfect-power depth >=3 and B^q=mx+d, C^r=mx+2d, with integer m>0, gcd(m,d)=1 and C^r<H. No claim is made that every input admits such a descent. Input powers are not needed for the following conditional theorem.

## 1. Coprime-exponent simultaneous root parametrization
Assume gcd(q,r)=1. Choose u with u=0 mod q and u=1 mod r, for example 0<=u<qr. Work in the abelian unit group G=(Z/xZ)^*. Define T=2^u*d in G. The congruences b^q=d and c^r=2d in G are equivalent to a single root equation w^(qr)=T, with a bijection
 b=w^r*2^(-u/q), c=w^q*2^((1-u)/r).
Here negative powers denote modular inverses. Direct raising proves the forward construction. Conversely let b'=b*2^(u/q), c'=c*2^((u-1)/r), so b'^q=c'^r=T. Pick integers alpha,beta with r*alpha+q*beta=1. Then w=b'^alpha*c'^beta has w^r=b' and w^q=c', using the equality b'^q=c'^r. Thus w^(qr)=T and w is unique: the quotient of two such w would have both qth and rth powers 1, hence be 1. This proof works in any abelian group with a designated unit 2.

For each prime power P^h exactly dividing odd x, write phi=P^(h-1)(P-1), e=gcd(qr,phi). Cyclicity of its unit group yields local solubility iff T^(phi/e)=1 mod P^h; when soluble the root count is e. CRT gives total pair count product(e), or zero if any criterion fails. In particular if gcd(qr,phi(x))=1 the unique w=T^v mod x with qr*v=1 mod phi(x) exists, and both root residues follow without root enumeration. This is a standard group-theoretic parametrization specialized to the adaptive family; no novelty claimed for CRT or the cyclic group root criterion individually.

## 2. Global reconstruction theorem
Define floorRoot(n,e) as the exact largest nonnegative integer a with a^e<=n. Every strict descent must lie in the two inclusive integer intervals
 I_B=[floorRoot(d,q)+1, floorRoot(H-d-1,q)],
 I_C=[floorRoot(2d,r)+1, floorRoot(H-1,r)].
An interval is empty if its lower endpoint exceeds its upper endpoint. These endpoints follow from m>0 and C^r=B^q+d<H, and use no real approximation.

For each w from section 1 recover its b,c residues. Lift them to B in I_B and C in I_C. Keep exactly those pairs with C^r-B^q=d and gcd((B^q-d)/x,d)=1. Since the congruence gives integral m=(B^q-d)/x and the interval gives m>0, all retained pairs define valid strict primitive AR04 descents, and every such descent occurs exactly once by section 1. The checks include full integer equalities, not merely congruences.

One can avoid a Cartesian product of lifts: choose either side and for each of its root residues modulo x lift to its interval, then compute the other root by exact floorRoot and demand equality, and check its residue or full local pair. If both intervals have endpoint difference <x, each w has at most one lift on each side; the exact candidate count is at most product(e). More generally if just one interval has difference <x, using that side gives at most product(e) candidate integers, with possible duplicates across w removable. This is an upper bound on the number of global candidate checks, NOT a complexity bound on factoring x or obtaining modular roots.

In particular let L=max(q,r). If H<=x^L then the root of the corresponding term is strictly less than x, so its interval has width <x. Therefore in this region there is an exact decision procedure for fixed d,q,r with at most product(e) root checks, independent of the range of m. If also gcd(qr,phi(x))=1, at most ONE integer candidate remains: compute its unique residue, lift to the larger-exponent interval if possible, recover the other root, and check the equality and gcd. This is an unconditional theorem for this specified branch, not a theorem that any global output exists. In the unbalanced region where both windows can contain many lifts, no uniform bound of this type is asserted.

## 3. Exact reduction of exponent labels
Every nonunit perfect power with exponent >=3 admits a representation of exponent 4 or an odd prime: an exponent with odd prime divisor can be reduced to that prime; otherwise it is a power of 2 at least 4. Thus a search for genuine outputs can restrict the exponents to these labels without loss. If the original exponents q,r are coprime, their reduced labels remain coprime. Since B,C>=2 and their powers are <H, each label is <=floor(log_2(H-1)), computable by integer bit length. This observation is standard; it does not give a uniform bound independent of H.

## 4. Scope and prior art
The combined root-residue parametrization plus exact AR04 height-window reconstruction is a candidate for originality, PRIORITY UNRESOLVED. It is not a global invariant proving descent; it is a conditional exact decision method for fixed d,q,r and a restricted-height candidate bound. In particular AR05's compressed d set is not valid for this genuine test, and the bound of one candidate does not imply it succeeds. No new Beal signatures solved. Factoring x and root extraction may be expensive. Tests below include arbitrary odd d and smaller exponents as synthetic positive controls; they are not counterexamples to Beal.

Focused searches on 2026-12-09: generalized Fermat equations congruence local solubility coprime exponents prime power residue cyclic group simultaneous power congruences; Davenport generalized Fermat equation primitive solutions local obstructions power residues congruences Beal. Relevant literature: Ratcliffe and Grechuk, Generalized Fermat equation: A survey of solved cases, Expositiones Mathematicae 43 (2025), DOI 10.1016/j.exmath.2025.125688; Arango-Pineros, Keyes and Kobin, On p-adic solubility of Ax^ell+By^m+Cz^n=0, arXiv:2608.18525. These cover generalized Fermat and local solubility, not a confirmed priority comparison of our specific reconstruction scheme. The limited search did not establish novelty, and no exhaustive prior-art audit or independent review was performed.

Reproduce node beal-search/verifyAR07.mjs. Bounded exact BigInt regressions check the local bijection and global reconstruction against direct finite enumeration; they do not prove global descent.
