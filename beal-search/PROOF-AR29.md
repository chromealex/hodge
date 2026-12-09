# PROOF-AR29 — Exact conductor-order identity and local lifting profiles

## 1. Exact order at the product discriminant

Let X,Y>1 be coprime odd positive integers with X+Y=2^r, r>=3. Write XY=D w^2 with D squarefree, w>0. Since XY=-X^2 mod 8 and w is odd, D=7 mod 8; in particular D>=7. Put K=Q(sqrt(-D)), B=O_K, and O_f=Z+fB for positive odd f. Fix a prime p of B above 2; let m_f be the order of its contracted class in Pic(O_f). Either prime above 2 gives the same order (the two classes are inverses). The fundamental field class order is m=m_1.

The exact identity is
 m_w=2(r-2).
This holds for every ordinary primitive odd dyadic sum with nonunit legs, without perfect-power or least-conic assumptions.

Proof. Put L=2^(r-1), z=(X-Y)/2, and gamma=(z+w sqrt(-D))/2. Both z,w are odd. Its norm is (z^2+XY)/4=L^2/4=2^(2r-4). Its trace z is odd; hence only one of the two prime ideals above 2 divides gamma. Conjugate if needed to make (gamma)=p^N with N=2(r-2). In the basis 1,omega=(1+sqrt(-D))/2 of B, gamma=(z-w)/2+w omega. Thus gamma belongs to O_w and is a unit at every odd conductor prime, since its norm is a power of 2. By extension/contraction for ideals prime to the conductor, the contracted p^N is principal, so m_w|N.

If m_w<N, then m_w<=N/2=r-2. A principal contracted p^m_w extends to the ideal p^m_w in B with an integral generator eta=(z'+w' sqrt(-D))/2 in O_w. Its norm is 2^m_w. Here w' is divisible by w and cannot be zero: a rational generator would have conjugation-invariant ideal, impossible for a positive power of just one split prime. Hence
 XY=D w^2 <= D(w')^2 <= 2^(m_w+2) <= 2^r.
But XY>X+Y=2^r since X,Y>=3 (equivalently (X-1)(Y-1)>1). Contradiction. Thus m_w=N. QED.

The discriminant of O_w is exactly -XY, not the fundamental discriminant -D. In particular its class number is divisible by 2(r-2). This is an exact order identity, not an upper bound uniform in X,Y. It replaces the odd multiplier in AR26 by choosing an order depending on the entire product. The price is that this order also depends on the unknown solution.

## 2. Complete conductor-lifting formula

Choose a generator gamma0=(z0+w0 sqrt(-D))/2 of p^m in B. It is unique up to sign, since B has units +/-1. Its norm is 2^m and trace odd as above; w0!=0. At an odd prime l let e_l be the multiplicative order of the residue of gamma0 in the quotient
 (B/lB)^* / (Z/lZ)^*.
Let h_l=v_l(w_e), where gamma0^e=(z_e+w_e sqrt(-D))/2 and e=e_l. Then h_l>=1 and finite. For any odd f=product l^s_l, the exact formula is
 m_f = m * lcm_{l^s_l || f} (e_l * l^max(0,s_l-h_l)).
The empty lcm is 1.

Proof of the order formula: for f odd, an ideal prime to f contracts to a principal invertible O_f-ideal iff its maximal-order generator can be chosen scalar and invertible modulo fB. This is the standard ring-class exact sequence, with the global unit group +/-1 already scalar. Thus m_f is m times the order of gamma0 in (B/fB)^*/(Z/fZ)^*. In the basis 1,omega a residue is scalar iff its omega coefficient is zero; that coefficient is w_j for gamma0^j. The norm is a unit at f, so scalar residues are automatically invertible. CRT reduces the quotient order to the lcm of local orders.

To compute the order modulo l^s, any admissible j is a multiple of e_l, say j=e_l n. In B tensor Z_l set R=gamma0^e_l / conjugate(gamma0^e_l). Both elements are local units. Since l^h_l divides w_e_l, R=1 modulo l^h_l B_l and in particular R=1 modulo lB_l. For odd l and any n>0,
 R^n-1=(R-1)*l^v_l(n)*U
with U a unit in B_l. Indeed for exponent prime to l the geometric sum is n modulo l; for exponent l, the geometric sum of (1+l T) is l modulo l^2 by binomial expansion, so division by l gives a unit. Iterate the l-step and then the prime-to-l step. This works for split, inert and ramified local algebras alike, including l=3 because the initial R is already 1 modulo lB_l. No use is made of an unramified-field-only version of LTE.

Now gamma0^j-conjugate(gamma0^j)=w_j sqrt(-D). Dividing by the conjugate unit and applying the preceding identity gives w_j/w_e_l=l^v_l(n)*U' with U' a unit in B_l (cancel the nonzero sqrt(-D) in the total quotient algebra). The ratio on the left is rational, and a rational local unit in B_l has ordinary l-adic valuation zero. Hence
 v_l(w_j)=h_l+v_l(n).
Therefore the least multiple of e_l making w_j divisible by l^s is e_l*l^max(0,s-h_l). This proves the claimed formula.

The residue quotient modulo l has order l-chi(l), chi(l)=(-D/l), with chi=0 at ramified primes: respectively split product of two fields, inert quadratic finite field, or dual numbers at a ramified odd prime. Thus e_l divides l-chi(l). This classical finite-ring fact and the exact sequence are not originality claims.

## 3. Least dyadic-conic branch: exact plateau and power tests

The preceding formula immediately gives m_f=m iff f divides |w0|. In particular for each odd l dividing w0 the initial plateau is exactly
 m_(l^s) = m*l^max(0,s-v_l(w0)), s>=1.
For the least nonunit partition of AR27, r=m/2+2, and its product is D*w0^2. The maximal odd conductor at which the order has not grown is precisely |w0|. This is a global interpretation of the coefficients, not a way of obtaining them without arithmetic.

Suppose now the reconstructed terms X=L+z0, Y=L-z0 are required to be pth and qth powers with odd p,q>=3. For each odd prime l|D*w0 assign l to the unique leg it divides (the sign of z0 relative to L modulo l identifies this leg). Write d_l=1 if l|D, otherwise 0, and a_l=v_l(w0) (zero permitted). Then the exact power condition on each leg is that its designated exponent divide d_l+2*a_l for every prime assigned to that leg. This follows from coprimality and the full prime factorization XY=D*w0^2. Equivalently, if l is ramified and assigned exponent e, its plateau length a_l satisfies 2*a_l+1=0 mod e, hence a_l>= (e-1)/2. At an unramified prime dividing the product, e|a_l and a_l>=e. In particular D|w0, so m_D=m is necessary for the least Beal branch, and D^3|XY. The order tests for each prime combined with the leg assignment are sufficient for the two specified power conditions, but they are essentially an exact re-encoding of the full valuation vector. They do NOT show that simultaneous high powers are impossible.

For a general solution gamma is a power of gamma0, up to sign/conjugation, with exponent N/m. Section 1 shows that at its conductor w the full local lcm in section 2 is exactly N/m. Thus one cannot drop the nonminimal multipliers without further argument. None of the identities bounds m or r independently of the unknown field and conductor.

## 4. Provenance, scope and tests

Classical background for extension/contraction and the ring-class exact sequence: D. Cox, Primes of the Form x^2+ny^2, Propositions 7.20–7.22; G. Y. Noh, Algebraic Number Theory II lecture notes, Spring 2025, Theorem 13.29, https://www.math.columbia.edu/~gyujinoh/Spring2025/ANT2.pdf ; https://openmaths.org/courses/NT-CFT/hilbert-and-ring-class-fields-and-quadratic-prime-forms.html , ring class exact sequence. Searches performed 2026-12-09 for ring-class order of a prime, conductor lifting and quadratic orders. The exact sequence and local lifting are classical tools. A focused search did not establish scientific priority for the combined exact product-discriminant order identity and its power-depth plateau interpretation; recorded as PRIORITY UNRESOLVED, not asserted original. The proof of section 1 is elementary and may already be known in another formulation. No exhaustive comparison or independent peer review.

The central goal of AR29 (exclude simultaneous perfect powers in all least conics) was NOT achieved. This is an exact global invariant for all ordinary odd dyadic sums and a local order-lifting formula, not a new unconditional Beal signature exclusion or proof of Beal. It does not cover the dyadic-leg case. No discriminant sweep extended beyond AR28; tests instead use constructed ordinary dyadic sums and exact local ring arithmetic. Mac BNF untouched.

Reproduce node beal-search/verifyAR29.mjs. Exact BigInt tests compare the conductor order with independent norm tests for divisors of the known exponent, verify local quotient periods and lifting, and reconstruct full prime valuations. No actual Beal counterexample is asserted; tests are not a proof of the class group facts.
