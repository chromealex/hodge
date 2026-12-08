# PROOF-F34 — fully split singleton prime: exact Fermat quotient image

Continue F32/F33. We give an elementary restriction on the fully
split branch that has no clean cyclotomic factor, and combine it with
F33. This is a necessary condition, not a proof of an entire Beal
signature or an exclusion of every two-prime union.

## 1. Exact rational factor allocation

Let p>=5 be prime, L!=2,p prime, 0<=s<p, 1<=t<p.
Suppose pairwise coprime nonzero signed terms satisfy
 x^p+y^p=2^s L^t z^p, with p not dividing x*y*z.
Set S=x+y, Q=(x^p+y^p)/(x+y).
Neither S nor Q is zero, p does not divide S, and Q>0 since
the odd-power function is strictly increasing on the real line.
The identity Q=sum_(i=0..p-1) (-1)^i x^(p-1-i)y^i
gives Q=p*x^(p-1) mod S. Since gcd(x,y)=1 and p does not divide S,
gcd(S,Q)=1. Q is odd: if x,y are both odd its p summands are odd;
if one is even only one summand is odd. For any prime ell dividing
Q, ell does not divide x*y or S. It cannot be p since Q=S^(p-1)
mod p and S is a unit. Thus -x/y has exact multiplicative order
p modulo ell, proving ell=1 mod p.

Therefore there are exactly two allocation branches (necessarily
L divides the product, since t is nonzero):
 A. L|S: S=2^s L^t a^p, Q=b^p.
 B. L|Q: S=2^s a^p, Q=L^t b^p, L=1 mod p.
Here a is signed, b positive; full pth powers of 2 and L are
absorbed in a or b. All a,b are p-units. This allocation is exact
for every integer solution, not a claim that arbitrary choices
of a,b solve the original equation.

If the original term T=x^p+y^p is additionally a signed qth
power for a distinct odd prime q, the coprime S,Q are each signed
qth powers too. Hence every valuation on S,Q is a multiple of q.
The same formulas hold with exponent pq on a,b and coefficient
residues s,t replaced by their unique residues modulo pq that
are zero modulo q and congruent to s,t modulo p. This uses CRT
and unique factorization; it is not a classification of the
resulting norm equation.

## 2. A finite polynomial with an exact p-adic interpretation

Define C_p(U)=(U^p+(1-U)^p-1)/p mod p. It is well-defined for
any p-adic integer U (equivalently, choose an integer lift mod p^2)
and depends only on U mod p, by the binomial theorem.
The polynomial over F_p is
 C_p(U)=-sum_(i=1..p-1) U^i/i.
This follows by expanding (1-U)^p and using
 binom(p,i)/p=(-1)^(i-1)/i mod p.
It satisfies C_p(1-U)=C_p(U), and for U!=0,
 C_p(1/U)=-C_p(U)/U.
The latter follows by multiplying the numerator by U^p and
using (U-1)^p=-(1-U)^p. These identities are polynomial or
rational-function identities mod p, not empirical patterns.

Write F_p(v)=(v^(p-1)-1)/p mod p for a p-adic unit.
The exact norm identity
 Q=S^(p-1) * ((x/S)^p+(y/S)^p)
implies
 F_p(Q)=-F_p(S)-C_p(x/S) mod p,
because the Fermat quotient of 1+p*C is -C, and it is additive
on products. Since x,y,S are all p-units, U=x/S mod p belongs
to F_p excluding 0,1. Hence C_p(U) belongs to the explicit
finite image I_p={C_p(u):u in F_p excluding 0,1}.

In branch B, F_p(S)=s*F_p(2) and F_p(Q)=t*F_p(L).
Consequently the uniform necessary condition is
 t*F_p(L)+s*F_p(2)+C_p(U)=0 mod p.
Write L=1+p*h mod p^2, so F_p(L)=-h. Then
 h belongs to { (s*F_p(2)+c)/t : c in I_p }.
For every fixed s,t this set has EXACTLY |I_p| elements,
as t is nonzero. By symmetry under u->1-u the image has
at most (p-1)/2 elements; hence at least (p+1)/2 of the
p possible lifts of a fully split L are forbidden.
The count concerns the necessary p-adic test, not the
number of globally realizable primes. It requires no
regularity, modularity, class group computation or prime bound.

Moreover this is an exact local condition on the two factor
coefficient cosets modulo p^2: given an allowed h and a
corresponding U, choose S=2^s and x=S*U, y=S*(1-U) modulo p^2
using any lift of U. Then S/2^s and Q/L^t are pth-power units
modulo p^2 (a unit is a pth power modulo p^2 iff its Fermat
quotient vanishes). Conversely the displayed identity is
necessary. This statement does not enforce the other qth
power condition or global integral coprimality. It explains
why the local test alone cannot eliminate all h.

## 3. Combine both branches

In branch A every nonzero-index cyclotomic factor is clean,
even if L=1 mod p, by F33: an exceptional prime above L
cannot occur there once it divides the linear factor S.
If p is regular, F33 implies x=y mod p^2 and F_p(x)=F_p(y)=0.
Then S=2*x mod p^2, F_p(S)=F_p(2), so
 t*F_p(L)=(1-s)*F_p(2) mod p.
There is exactly one lift for each nonzero residue L mod p.

When s=0 and F_p(2)!=0 this rules out F_p(L)=0 in branch A.
In branch B the same exclusion holds whenever 0 is not in I_p,
by Section 2, without regularity. The exact finite audit gives
0 not in I_p for the following tested primes (all have F_p(2)!=0):
5, 11, 17, 23, 29, 41, 47, 53, 71, 89, 101.
Among the regular primes of F32 this is
5, 11, 17, 23, 29, 41, 47, 53, 71, 89.
Thus for each p in the latter list, under the stated unit and
coefficient hypotheses with s=0, every possible L, split or
not, must satisfy L^(p-1)!=1 mod p^2. The earlier F33 nonsplit
restriction has been extended across the fully split exception.
For the irregular primes the branch B statement still holds,
but this combined result is not asserted.

## 4. Application to a two-prime residual union

With the F27 structure, R_p={L2}, suppose p is absent from XYZ
and the two non-L2 terms are exact pth powers (for example
the even term is on its own exponent-p leg or on the L2 leg,
or p divides e=v2(XYZ)). Move signs into the pth roots and
obtain the equation of Section 1 with L=L2 and s=e mod p if
the L2 term is even, zero otherwise.
The L2 term is originally an exponent-q power, so the exact
factor allocation with pq applies as well. If the even term
is not on L2, then s=0; likewise if p divides e. For the
regular primes listed in Section 3, the Wieferich-type class
F_p(L2)=0 is then forbidden even in the fully split branch.
All conclusions can be applied with p and q exchanged if
their hypotheses hold. In particular this is a finite residue
obstruction for arbitrary L1,L2, not a bound on either prime.

No incompatibility of the two remaining residue sets has
been proved. The characteristic-dividing cases of F32 and
the cases where a non-L term is not a pth power need further
arguments. No whole two-prime union, whole signature, or
general Beal theorem follows.

## 5. Executed audit and reproducibility

verifyF34.mjs uses exact integer modular arithmetic for every
prime 5..101. It independently computes C by its defining
quotient and truncated logarithm polynomial, checks both
symmetries and independence of lifts, checks all s,t,h
coefficient combinations and exact lift counts, and tests
the rational splitting identity on primitive bounded fixtures.
These fixtures verify the implementation; the algebra above
proves the statements for unbounded bases.
Counts: 1156 polynomial values,
75984 lift checks, 5650732 coefficient checks,
147950 splitting fixtures.
The full image and root sets are in results/fermatF34.json.
JS audit executed in the connector; standalone Node/Sage not
separately executed. No claim of novelty of the classical
finite logarithm polynomial. F33 is the only non-elementary
input for the combined branch A/B result.
Mac BNF untouched. Next: use both factor allocations together
with the residual modular constraints, rather than enumerate
unbounded split primes.
