# PROOF-F27 — close the small-parity gaps and classify two-prime support

## 1. Scope

For a primitive positive Beal triple X+Y=Z (all exponents >2)
and a prime m occurring as an exponent, use the normalized
Frey curve and odd prime-to-m support R_m of F13/F18.
We prove R_m nonempty for every m in {5,7,11,13,17,19,23,29,31},
without the earlier restriction that the other exponents are
at least 5. This is a necessary condition, not a proof of
any signature. We also give the exact shape of the
two-prime union configuration for the F26 exponent range.

Write e=v2(XYZ)>=3. F19 already proves the assertion for
11,13,19,23,29. For 5,7 F18 handles e>=4; for 17 F21
handles e>=5; for 31 F26 handles e>=5 after observing that
F25/F26 only require e>=5 and k=v31(XYZ)>=2 (not that
every exponent is >=5). The latter k condition holds
because the 31-divisible term is a perfect power of
exponent >=3. We fill the remaining cases below.

## 2. Level-eight residual rigidity

Recompute the complete common Hecke kernels of F19
from its saved matrices. For 7,17,31 their dimensions
are 1,4,3 respectively. The reference curves
E7=(-1,8,7), E17=(-1,-16,-17), E31=(-1,32,31)
denote the signed Frey triples, not Weierstrass
coefficients. The curve E7 has e=3 and conductor
dividing 8*7 by F19. The two others have conductors
17 and 62 by F21. Each has empty odd support at
its respective characteristic and absolutely
irreducible torsion by F18. Their point-counted traces
match F19's surviving profiles (audit).

For 7 the kernel is a line, so the eigencharacter
is unique at all odd primes away from 7.
For 17 the four level-one oldforms f(dz), d=1,2,4,8,
f=E6*Delta of weight 18, lie in the kernel: F21
identifies their common odd eigencharacter at
level 2 with that of E17. They are independent
mod17 by their distinct initial q orders and leading
coefficient one. Thus they span the dimension-four
kernel at level 8. For 31 take a normalized
weight-32 classical eigenform at level dividing 2
attached by F18 to E31[31]. Its three degeneracy
images f(dz), d=1,2,4, reduced mod31, have independent
leading terms and lie in the level-8 kernel by
the matching profile. This spans the dimension-three
kernel, even if the form has level 1. All three
images have the same eigenvalues at every odd
prime not 31, so uniqueness follows.
Chebotarev and Brauer-Nesbitt as in F21 now identify
E[m] with Em[m] whenever R_m is empty and e>=3,
for m=7,17,31 (for 7 e>=4 already impossible).

If e=3, F19's conductor exponent at 2 is 3.
Its Swan conductor is positive: the codimension
of inertia invariants is at most 2. Wild inertia
at 2 acts nontrivially on the m-adic lattice, and
its image is finite of 2-power order for odd m
(the congruence kernel is pro-m). Reduction mod m
is injective on that image. Hence E[m] has nontrivial
wild inertia at 2. But E17 has good and E31 has
multiplicative reduction there, both with trivial
wild inertia. This excludes empty R17 or R31 at e=3.
At e=4 E is good at 2, whereas E31 has a
nontrivial Tate transvection mod31. This excludes
empty R31 at e=4. The reduction and Swan statements
are standard conductor theory; see Silverman,
Advanced Topics in the Arithmetic of Elliptic
Curves, Ch. IV, and F19's conductor recipe.

## 3. General small-parity normal form

Assume R_m empty, m=5,7,17 or 31, with m an exponent.
F15 forces a unique m-divisible term with k=v_m(XYZ)
positive and not divisible by m. It is not the
exponent-m term. Because it is a perfect power of
exponent >=3, k>=3. Every odd prime other than m
has valuation divisible by m by F13.

If m divides an odd term, the two nondivisible terms
include the even term. If the even term has exponent m,
then m divides e. Otherwise that term is congruent
up to sign to the exponent-m term mod m^2, since
k>=2. The Fermat quotient F_m(u)=(u^(m-1)-1)/m mod m
of the signed exponent-m term is zero. On the other
hand the even term is a signed mth power times 2^e
because its odd valuations are multiples of m. Thus
e*F_m(2)=0 mod m. The numbers F_m(2) are nonzero for
all four m under consideration (5:3, 7:2, 17:13,
31:6). In particular when e=3 for 5,7 or e=4 for 17,
m must divide the even term. The other two terms
are exact signed mth powers and
 u^m+v^m = 2^e*m^t*w^m, t=k mod m, 1<=t<m.
This normal form does not assume the size of the
other residual supports.

## 4. Characteristic 5, e=3

At l=11, F19's unique surviving mod-5 profile
requires trace 4 mod5. It differs from +/- (11+1)
mod5, so l is forced good as in F26.
The subgroup H=(F_11^*)^5 is {1,-1}. The ratio
U=(u/v)^5 must belong to H and cannot be -1,
as all three terms are nonzero modulo 11.
Thus U=1, whose Frey curve y^2=x(x-1)(x+1)
has trace zero at 11 (direct count in the audit).
All its quadratic twists also have trace zero.
This contradicts the required residue 4.
No knowledge of the global mod-5 reference curve
is needed.

## 5. Characteristics 7 and 17: wild Tate Kummer coordinate

Use F25's Kummer class calculation with m replacing 31.
At m the reference curve is multiplicative with
parameter valuation 2; the hypothetical curve's
parameter valuation 2k is nonzero modulo m.
The nonsplit extensions have a unique invariant
line, with the same quadratic twist by isomorphism.
Comparing the valuation of the Kummer class gives
[q_E]=k[q_Em] in Q_m^*/Q_m^{*m} as in F25.
The Fermat quotient of the parameter unit of E
is (2e-8)*F_m(2), by the same j^{-1} formula;
the m-divisible even term has unit part
2^e times an mth power, and the other terms are
signed mth powers congruent up to sign mod m^2.
The leading unit approximation is valid also for
the reference curve, whose j^{-1} has valuation 2.

For m=7, E7 has S=57=8 mod49 and product after
removing 7 equal up to sign to 8. Its reference
parameter unit is 2^(-11) mod49. Thus its Fermat
quotient is -11*F_7(2) mod7. Equality of Kummer
coordinates at e=3 yields -2=-11*k mod7,
i.e. k=4 mod7.
However l=29 (1 mod7) is forced good by F19:
the trace must be 6 mod7, not +/-30.
The entire subgroup H=(F_29^*)^7 is
[1,12,17,28]. The ratio trace
and coefficient character computation of F26 allows
only t=3 in the normal form u^7+v^7=8*7^t*w^7.
This contradicts k=4 mod7. The complete finite
table is in results/fermatF27.json.

For m=17, e=4, E17 has S=273=-16 mod289
and the reference parameter unit is -2^(-12)
mod289. Its Fermat quotient is -12*F_17(2),
nonzero. The hypothetical parameter unit has
Fermat quotient (2*4-8)*F_17(2)=0.
The required equality gives 0=-12*k mod17,
contradicting k!=0. No auxiliary-prime search
is required for this case.

Consequently all small-parity gaps for the nine
characteristics 5..31 are closed. For 31 and e>=5,
the proof of F25-F26 is unchanged with k>=3:
all valuation, Kummer, coefficient and auxiliary
arguments used only e>=5 and k>=2, not the
other exponent lower bound 5.

## 6. Exact two-prime support shape

Under F26, let p,q,r be distinct prime exponents
in [5,101] and suppose the union R_p union R_q
union R_r has exactly two odd primes L1,L2.
Both must lie on different exponent legs; otherwise
the support of their common leg would be empty.
After relabeling L1 divides the exponent-p term,
L2 the exponent-q term. Then necessarily
 R_p={L2}, R_q={L1}, R_r in {{L1},{L2},{L1,L2}}.
This uses nonemptiness and the exact F13 criterion,
including the characteristic exclusion. In particular
L1!=q, L2!=p; if L1=r then R_r={L2},
and if L2=r then R_r={L1}.
The exponent-r term is divisible by neither L1
nor L2. For every odd prime l outside {p,q,r,L1,L2},
all three exponents divide v_l(XYZ), so its valuation
is a multiple of M=p*q*r. Thus the third term's
M-power-free part is supported only on {2,p,q,r};
at l=p (respectively q) on the third term, the
valuation must be divisible by q*r (respectively p*r);
at l=r on its own term all p,q,r divide the
valuation, so no coefficient r occurs. In fact the
third term has M-power-free part supported on {2,p,q}.
This is a finite coefficient description of ONE leg
even for arbitrarily large L1,L2. The other two
terms still have unknown primes in their coefficients.
No exclusion of the entire two-prime configuration
or upper bound on either prime follows.

## 7. Verification and limits

verifyF27.mjs reads F18/F19 results, recomputes
kernel ranks, independently counts reference points,
checks 97512 unit identities across
all three placements, and performs the complete
auxiliary-prime coefficient tests. It also checks
5733 abstract two-support assignments
including coincidences with residual characteristics.
Exact JS audit executed, standalone Node not run.
The mathematical assertions rely on the previously
proved F13,F15,F18,F19,F21,F25,F26 results and standard
Tate/Serre theory. No full signature excluded, no
change to the degree-56 BNF or the (3,4,13) descent.
In that signature R13 is already nonempty by F19;
this stage does not handle characteristic 3 or
the exponent 4 directly. No uniform assertion for
m>31 in parity e=3; the tested level-2 range is
still [5,101] for e>=4. Next use the exact two-prime
support structure and finite third-leg coefficients
to seek a global obstruction.
