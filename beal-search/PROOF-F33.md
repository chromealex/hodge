# PROOF-F33 — first-case cyclotomic rigidity from a clean factor

Continue F32. We treat a complementary case, p not dividing
the sum of two exact pth powers, and obtain stronger
congruences than the elementary first-case comparison modulo p.
No whole Beal signature or unrestricted two-prime union is solved.

## 1. A clean factor lemma

Let p>=5 be regular, K=Q(zeta_p), O=Z[zeta_p],
lambda=1-zeta_p. Let x,y be nonzero coprime signed integers
with T=x^p+y^p nonzero and p not dividing T. Suppose that
for at least one j in {1,...,p-1}, the ideal of
 f_j=x+zeta^j*y
is a pth power of an integral ideal. Then:

(i) If p does not divide xy, x=y mod p^2 and
    x^(p-1)=y^(p-1)=1 mod p^2.
(ii) If p divides x, then p^2 divides x and
     y^(p-1)=1 mod p^2.
     If p divides y, interchange x and y.

The assumptions imply f_j is a lambda-unit, because its
residue is x+y, nonzero by T=(x+y) mod p.
By regularity its ideal pth root is principal, so
 f_j=epsilon*c^p
with epsilon a unit and c a lambda-unit.

## 2. First reduction modulo p

Complex conjugation gives epsilon/bar(epsilon)=zeta^h.
Indeed it is a root of unity by Kronecker, and its residue
mod lambda is 1, ruling out the negative sign.
Every pth power in O reduces to a rational integer mod p,
since zeta^p=1 and the freshman's dream holds in O/(p).
In particular c^p and bar(c)^p have the same unit residue
mod p. Thus
 x+y*zeta^j = zeta^h*(x+y*zeta^(-j)) mod p O.

By replacing zeta with zeta^j we may take j=1 for
coefficient comparison. The only relation among the p
cyclic basis symbols modulo p is their sum: a polynomial
of degree at most p-1 vanishes iff all its coefficients
are equal (a multiple of Phi_p). The displayed relation
has at most four nonzero coefficients; p>=5 ensures at
least one coefficient is zero. Hence the coefficients
must vanish separately. If x,y are both units, the two
supports {0,1} and {h,h-1} must coincide, forcing h=1,
then x=y mod p. If x vanishes mod p, h=2; if y vanishes
mod p, h=0. Both cannot vanish by coprimality.

## 3. Remove the residual cyclotomic unit

For case (i) define
 g=(x+zeta^j*y)/(1+zeta^j).
The denominator is a cyclotomic unit, and g is congruent
to x mod p O by Section 2. For p|x define
 g=zeta^(-j)*(x+zeta^j*y);
then g is congruent to y mod p O.
For p|y take g=f_j, congruent to x mod p O.
In all cases g=epsilon'*c^p with epsilon' a unit
congruent to a rational integer mod p O, because
c^p is congruent to an invertible rational integer.
Kummer's unit lemma for regular primes makes epsilon'
a pth power of a unit. Therefore g=d^p for a
lambda-unit d in O. This is the only use of the unit
lemma beyond regularity of the class group.

## 4. A stronger conjugation congruence

In the local field K_lambda, any unit w with residue
1 mod lambda can be multiplied by a power of zeta so
that it is 1 mod lambda^2: the classes of zeta^h
exhaust (1+lambda O_lambda)/(1+lambda^2 O_lambda).
Since zeta^p=1, w^p is then congruent to 1 modulo
lambda^(p+1). Indeed for v_lambda(u)>=2, expand
(1+u)^p. The intermediate binomial coefficients
are divisible by p, which has valuation p-1, and
the last term has valuation at least 2p.

Apply this to w=d/bar(d), whose residue is 1, to get
 g/bar(g)=(d/bar(d))^p = 1 mod lambda^(p+1).
Since g is a unit, v_lambda(g-bar(g))>=p+1.

In case (i),
 g-bar(g)=(x-y)*(1-zeta^j)/(1+zeta^j).
The denominator is a unit and the numerator's
cyclotomic difference has valuation 1. Thus if x!=y
we have (p-1)*v_p(x-y)+1 >= p+1,
which forces v_p(x-y)>=2. If x=y the congruence
is automatic. In the case p|x, the analogous
difference is x*(zeta^(-j)-zeta^j), and if p|y it
is y*(zeta^j-zeta^(-j)); again the root difference
has valuation 1. This proves p^2 divides the
divisible base.

In each case g is now congruent modulo p^2 O
to the unit rational base, say b. Take norms to Q:
 N(d)^p=N(g)=b^(p-1) mod p^2 Z.
The norm congruence follows by multiplying the
p-1 conjugate congruences and intersecting p^2 O
with Z. Also N(d)=1 mod p, since its p-1 conjugates
have the same nonzero residue mod lambda and their
product is 1 in F_p. Thus N(d)^p=1 mod p^2.
It follows that b^(p-1)=1 mod p^2.
In case (i) the other base is congruent to b mod
p^2, so the same holds for both. This completes
the clean factor lemma.

## 5. When a clean factor exists

Suppose
 x^p+y^p = D*z^p, D=2^s*L^t,
 0<=s<p, 1<=t<p,
 L odd prime different from p, with pairwise
 coprime terms, nonzero signed bases and p not
 dividing the sum.
The factors f_i are pairwise coprime as ideals:
a common divisor of two distinct factors divides
y*(zeta^i-zeta^j), hence divides y or lambda;
both are impossible by coprimality and p not
dividing the sum. All valuations outside primes
over 2,L are therefore multiples of p.

If an ideal above a rational prime ell!=p divides
a nonzero-index factor, then ell cannot divide y
and -x/y is an element of order p in F_ell^*:
its image in the residue field is the nontrivial
p-th root zeta^j. Hence ell=1 mod p.
In particular no prime above 2 divides any
nonzero-index factor. If L!=1 mod p, the same
holds for L. Even if L=1 mod p, if L divides x+y
then every prime above L divides f_0 and none
of the other factors, by pairwise coprimality.
Therefore all nonzero-index factors are clean
whenever L!=1 mod p OR L divides x+y.
Otherwise the lemma does not claim cleanness.
This argument uses the rationality of the two bases,
and is stronger here than merely counting the
number of exceptional prime ideals as in F32.

## 6. Consequence for singleton supports

For a hypothetical primitive Beal solution with exponent
p regular and R_p={L}, suppose that p does NOT divide
the L-leg, and that the two non-L terms are exact pth
powers. The latter follows if 2 is on the L-leg or
p divides the valuation e=v_2(XYZ), provided all
p-valuations on the non-L terms are multiples of p.
In particular it holds if p is absent from XYZ or
p lies on the exponent-p leg. Other placements
require the stated divisibility condition, not assumed
automatically. The two non-L terms may be signed
so their sum equals the L-leg. Its coefficient
after extracting pth powers is 2^s L^t,
where t=v_L(XYZ) mod p is nonzero and s=e mod p
if the L-leg is even, otherwise s=0.

If L!=1 mod p or L divides x+y, the clean factor
lemma applies. In the first case p absent from XYZ,
the two signed pth-power bases are congruent mod p^2
and their terms congruent mod p^3 (by the binomial
expansion). Their sum has Fermat quotient F_p(2):
indeed it is congruent to 2*x^p mod p^2.
Since F_p(z^p)=0, this yields
        t*F_p(L) = (1-s)*F_p(2) mod p.
If p divides one of the non-L pth-power bases,
the lemma instead forces p^2 to divide that base,
and the valuation of its TERM is at least 2p.
The other base is a Fermat-quotient-zero unit.
The sum has Fermat quotient zero, giving
        t*F_p(L) = -s*F_p(2) mod p.
In particular if s=0, the latter condition recovers
the F32 Wieferich-type constraint, with the stronger
lower bound on the divisible base. These congruences
hold independently of the size of L.

For each fixed pair (s,t), each nonzero residue r
mod p admits exactly one lift L=r+p*h mod p^2
satisfying either condition. This follows from
 F_p(r+p*h)=F_p(r)-h/r mod p.
In the nonsplit branch L!=1 mod p there are p-2
possible lifts, out of p*(p-2) unit residues there.
This is a residue count, NOT a proof of
nonexistence, nor an upper bound on L.

For the two-prime union F27, the argument applies
to each singleton support separately when the above
hypotheses are met. For instance if p,q are absent
from XYZ, the even leg is on one of the two support
primes, and each of the two singleton primes is
not 1 mod its corresponding characteristic, both
congruences apply simultaneously. The even term
on its own exponent leg has e divisible by that
exponent, so the required exact powers hold.
We do not claim these congruences are incompatible,
or that the clean-factor assumption holds when
L=1 mod p and L does not divide x+y.

## 7. Verification and limitations

verifyF33.mjs reads F32's tested regularity table,
checks the sparse relation over the cyclic coefficient
basis, checks sample pth powers in exact cyclotomic
arithmetic modulo p^2 against the stronger conjugation
congruence, and verifies all lift and coefficient
quotient identities in the stated range.
Executed JS audit:
20 regular primes, 56444 sparse
relations, 331 local power fixtures,
55552 lift checks, 111104
coefficient checks. The fixtures are regression tests,
not a substitute for the universal algebraic proof.
No standalone Node or Sage run. No new full signature
or entire two-prime configuration excluded. BNF untouched.

References:
Keith Conrad, Fermat's Last Theorem for Regular Primes,
Case I and Kummer unit lemma,
https://kconrad.math.uconn.edu/blurbs/gradnumthy/fltreg.pdf
(especially pp.2–3 for the basic conjugation argument);
F32 for the previous sparse-support descent.
The strengthened congruences and conditional singleton
application are derived here; no claim of novelty in
the published literature is made.
