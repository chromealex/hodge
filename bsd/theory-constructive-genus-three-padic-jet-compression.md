# BSD — exact compression of the mod-13 jet and a noncongruence obstruction

Follow-up to theory-constructive-genus-three-padic-jet.md at 9f6becbc. We remove the lower-level term of the ordinary measure exactly at the required precision, fold the remaining sum by CRT and sign symmetry, and certify a unit second cyclotomic coefficient for E_5610 from the earlier companion family. We also prove that the fixed-level base modular symbol modulo 13 cannot be replaced by a lookup table depending on a primitive cusp pair modulo any fixed integer. This rules out one proposed shortcut but is NOT a lower bound for all algorithms. The 51-digit specialization's coefficient has NOT been computed. No complex rank-two converse, full Sha finiteness or BSD proof is claimed.

## 1. Input

Use the exact base plus symbol F(r) of E_1:y^2=x^3-x, normalized by F(0)=1 and F(infinity)=0, and the 48 integer Manin-symbol values certified in the preceding note. In particular F(r) is an integer for each rational cusp. It satisfies F(r+1)=F(r) and F(-r)=F(r), by translation invariance and real-part symmetry. For a positive even squarefree D, f=4D, let chi be the primitive quadratic Dirichlet character of conductor f. In the full real Neron-period convention the preceding note proved
    MS_D(r)=(1/16)*sum_(j mod f) chi(j) F(r+j/f).
The factor 1/16 uses the fixed exact external base datum L(E_1,1)/Omega_1=1/8; we do not independently reevaluate that datum here. It is a unit at every odd p.

Let p=13, p not dividing f, with good ordinary reduction, and let alpha be the ordinary unit root of X^2-a_p X+p. Write ell(a)=log_p(a)/log_p(1+p), reduced modulo p when needed. The ordinary measure at level p^2 is
    mu(a+p^2 Z_p)=alpha^(-2) MS_D(a/p^2)-alpha^(-3) MS_D(a/p)
for a a unit. The Iwasawa coefficients c_j modulo p for j=0,1,2 are the integrals of binomial(ell(a),j). This is the ordinary modular-symbol measure used in the previous note; Sage reference https://doc.sagemath.org/html/en/reference/arithmetic_curves/sage/schemes/elliptic_curves/padic_lseries.html, measure method. All algebra below only requires the already established integrality of MS_D at p and the unit root.

## 2. Exact cancellation of the lower-level measure

For any p>=5 and 0<=j<p-1, the coefficient c_j mod p needs only the upper-level term. Indeed for each nonzero residue a0 mod p, its p lifts a=a0+pk satisfy
    ell(a0+pk)=ell(a0)+k/a0 mod p.
This follows from the p-adic logarithm of 1+pk/a0; division by log_p(1+p), of valuation one, gives the displayed residue. Thus ell runs through every residue mod p exactly once. MS_D(a/p)=MS_D(a0/p) by translation invariance. Since binomial(x,j) is a polynomial of degree j<p-1 over F_p, its sum over F_p is zero, including j=0 (p=0 in F_p). The lower-level term therefore cancels in the sum for c_j. In particular
    c_j = (alpha^(-2)/16) *
         sum_(a mod p^2 units) sum_(b mod f) chi(b)
              F(a/p^2+b/f) binomial(ell(a),j) mod p.
No approximation of an ordinary root beyond its unit residue mod p is necessary. This exact cancellation does not apply to arbitrary higher jets or arbitrary higher p-adic precision.

## 3. CRT and reflection compression

Put M=f*p^2. The map (a,b)->t=f*a+p^2*b modulo M is a bijection from pairs of units to units modulo M because gcd(f,p)=1. Then
    chi(b)=chi(t),
    ell(a)=ell(t)-ell(f) mod p.
The first equality uses the fact that p^2 is a square unit mod f; the second uses the multiplicativity of the logarithm and its dependence modulo p^2. Periodicity of F changes the argument to t/M without any error. Since chi is even and ell(-t)=ell(t), the terms at t and M-t are equal, by the real-part symmetry of F. No unit is fixed by the reflection because M is even. Therefore
    c_j = (alpha^(-2)/8) *
         sum_(0<t<M/2, gcd(t,M)=1)
             chi(t) F(t/M) binomial(ell(t)-ell(f),j) mod p.
For j=2 omit the residues where ell(t)-ell(f)=0 or 1. For a fixed value of ell(a), there are p-1 units a mod p^2 (one lift per nonzero residue mod p). Hence the number of nonzero-weight symbol terms in the folded c2 sum is exactly
    ((p-1)*(p-2)/2)*phi(f).
At p=13 this is 66 phi(f). All three jet coefficients together require at most 78 phi(f) such terms if each upper symbol is used once. The previous literal upper-and-cached-lower computation required 168 phi(f) terms. The single-coefficient reduction factor is therefore 168/66=28/11. One can implement the folded CRT sum by enumerating unit pairs with one representative a from each pair {a,-a}, or by scanning t<M/2 and filtering. The latter may scan extra zero-weight integers; the count above is of surviving weighted symbol evaluations, not all loop instructions.

For the 51-digit D from the preceding note, phi(f)=229821551586051831764443337375579999873778892800000, so the exact number of terms in this reduced direct c2 method is
    15168222404679420896453260266788279991669406924800000.
This is still about 1.52e52 terms, compared with about 3.86e52 before compression. The exponent in D has NOT improved. Precomputing the 32-by-32 bottom-row table speeds up evaluation of the Euclidean continued fraction but does not permit discarding the Euclidean path. The finite sum is reproducible and exact for small D; no evaluation of the large sum is claimed.

## 4. A rigorous obstruction to fixed congruence lookup

It is tempting to claim that since F is a sum of only 48 base symbols, its mod-13 value at a reduced cusp a/b depends only on a,b modulo some fixed modulus L (possibly larger than 32). This is false for EVERY L.

Suppose such a function exists on primitive pairs with b positive. Enlarge L by lcm with 13 and 32; a congruence lookup for the original L would also work for the enlarged one. For every prime l=1 mod L, l does not divide the level or 13. For j=1,...,l-1 the reduced pair (j,l) has the same residues as (j,1), hence F(j/l)=F(j)=1 mod 13. The j=0 term is also F(0)=1. The ordinary weight-two Hecke formula evaluated at cusp 0 says
    a_l F(0)=F(0)+sum_(j=0)^(l-1) F(j/l).
This is obtained by integrating the standard Hecke operator on the weight-two form, as in the previous note's T_3 formula. Thus the supposed congruence table forces a_l=l+1=2 mod 13 for EVERY prime l=1 mod L.

We now contradict that consequence for arbitrary L, not just for small tables. The mod-13 representation rho on E_1[13] is defined over F_13. The CM action I=[i] has distinct eigenvalues 5 and -5 modulo 13, with characteristic polynomial X^2+1. Frobenius at 5 commutes with I since 5 splits in Q(i), and has trace -2 and determinant 5 (count E_1(F_5)=8). Its characteristic roots modulo 13 are 9 and 2, distinct, so they occur in the two different I-eigenspaces. Complex conjugation C interchanges those eigenspaces since C I C^(-1)=-I. Consequently the image of the commutator of Frobenius at 5 and complex conjugation has eigenvalues 9/2 and 2/9, i.e. 11 and 6 modulo 13, hence trace 4 modulo 13. If the assignment of eigenspaces is reversed the trace is unchanged.

Consider the finite Galois extension Q(E_1[13],zeta_L)/Q. Take lifts in its Galois group of the Frobenius and complex conjugation just used (a lift at 5 is allowed even if 5 ramifies in the cyclotomic factor; only the image in Q(E_1[13]) needs to be Frobenius). Their commutator acts trivially on the abelian cyclotomic quotient, and has trace 4 on E_1[13]. Chebotarev's theorem applied to its conjugacy class supplies infinitely many unramified primes l with precisely those properties. Such primes satisfy l=1 mod L and a_l=4 mod 13 by the good-reduction trace formula. This contradicts the forced trace 2. See the Encyclopedia of Mathematics statement of Chebotarev, https://encyclopediaofmath.org/wiki/Chebotarev_density_theorem , and the standard Hecke action on modular symbols in W. Stein, Modular Forms: A Computational Approach, section on weight-two modular symbols. The proof uses only the elementary Hecke identity, the fixed CM representation and Chebotarev.

This obstruction applies to dependence on primitive numerator and denominator residues, including a table on their projective residue class. It does NOT rule out a finite automaton processing continued-fraction digits with an accumulating mod-13 path value, a noncongruence finite quotient, a sophisticated arithmetic summation method, or an algorithm for particular composite f. The CRT itself is exact; it is the proposed replacement of F by a fixed congruence function that fails. An exact computation at 51-digit size therefore needs a genuinely nonlocal compression mechanism, rather than only CRT applied to a supposed fixed lookup.

## 5. Executed independent finite tests and a new 13-primary certificate

We independently evaluate the old measure including the lower term, the reflected upper-level sum, and the single CRT sum for D=210 and D=5610. The exact results BEFORE the common factor alpha^(-2)/16 are respectively
    D       a_13     phi(4D)    upper moment (0,1,2)   lower moment
    210      -6       192        (0,0,2)                 (0,0,0)
    5610     -6       5120       (0,0,9)                 (0,0,0).
Both alternative calculations match the old upper moment. With alpha=7 mod 13 the normalized jets are (0,0,7) and (0,0,12) mod 13. We checked respectively 14976 and 399360 reflected symbol pairs, and the same number of CRT log-coordinate identities. For c2 only the nonzero term counts are 12672 and 337920. The test computes these with safe exact integers on the two small moduli; all calculations of giant operation counts use BigInt. The two computations use the same certified 48 Manin values; they are independent summation reorganizations, NOT independent modular-form constructions.

E_5610:y^2=x^3-31472100x is the companion-family specialization t=3. The earlier theorem in theory-constructive-companion-all-factors.md proves exact algebraic rank two and trivial 2-primary Sha (empty residual matrix). The previous rank-zero/rank-one theorem and functional equation argument gives central zero, and 5610=2 mod 8 gives sign +1. At p=13 both curves have trace -6, #E(F_13)=20, good split ordinary nonanomalous reduction. For E_5610 the conductor ideal over Q(i) is (2D), as established in the previous jet note, and the ray class formula gives
    #Cl_(2D)(Q(i))=2*product_(l|D,l odd)(l-1)*(l-(-1/l))
                 =7864320 = 9 mod 13
for D=2*3*5*11*17. Thus the ray class exclusion does not apply. Bad Tamagawa orders divide products of integers <=4 by additive reduction, and rational torsion prime to 13 follows from the good reduction count. The previous CM isogeny-class argument excludes rational 13-isogenies, and the comparison period is supported over 2 by the same square-lattice argument of the preceding note. These verify the remaining exclusions S_bad, S_an, S_red, S_cmp, S_cl of Banwait's criterion for this particular curve.

Rechecked B. S. Banwait, Second derivatives of p-adic L-functions and the Shafarevich–Tate group of rank-two CM elliptic curves, arXiv:2609.08431v1, https://arxiv.org/html/2609.08431v1 , Proposition 3.3, section 3.3 and Theorem 3.8 (Theorem A). The unit condition c2=12 mod 13 gives, by that theorem,
    Sha(E_5610/Q)[13^infinity]=0.
The normalized cyclotomic 13-adic regulator is also a unit by its Proposition 4.2 (unit equivalence). This new arithmetic conclusion is conditional only on the correctness of the cited external theorem, not on complex BSD or Schinzel H. Its complete proof is not independently reproduced here. We have not performed a complex analytic rank certificate for E_5610 in this stage. We make no assertion about its other primary Sha groups or the finiteness of the full Sha.

## 6. Handoff

- New exact algorithm: lower-level cancellation at the jet precision, CRT single-sum expression, reflection and zero-weight compression. The reduction is a constant factor, not a practical solution for the large D.
- New theoretical limitation: a fixed-modulus congruence table for the normalized level-32 modular symbol modulo 13 cannot exist; proof by Hecke eigenvalues and a CM commutator plus Chebotarev. This is not a general complexity lower bound.
- New actual certificate: D=5610, second cyclotomic coefficient 12 mod 13; eligible prime 13 and vanishing 13-primary Sha by the cited theorem. D=210 reproduced. Standalone exact regression script included; no external CAS cross-check or repository-wide suite was run.
- Next: if continuing on the large curve, seek a noncongruence-aware summation method or an independent 13-Selmer argument. Repeating fixed-congruence tables cannot solve this particular obstruction. No large-curve p-adic coefficient, large-curve complex rank equality, new infinite rank-equality theorem, full BSD leading coefficient or general BSD proof. No mathematical priority claim.
