# PROOF-F15 — global odd-valuation gcd and simultaneous conductor support

Continue PROOF-F13. The local scaling theorem permits all good-prime
ratios for pairwise-coprime exponents. We now derive a genuine GLOBAL
necessary condition using established variants of Fermat's Last
Theorem. This is a deduction from known theorems, not a claim of
research priority or a proof of Beal.

## 1. Odd-valuation gcd

Let X,Y,Z be pairwise-coprime positive integers with X+Y=Z.
Exclude the triple (1,1,2). There is exactly one even term, and
at least one odd prime divides XYZ; otherwise both odd terms
are 1 and positivity forces (1,1,2).

Define d_odd = gcd { ord_l(XYZ) : l odd prime dividing XYZ }.
Then
                         d_odd divides 2.

Proof for an odd prime m >= 5 dividing d_odd:
The two odd terms are exact m-th powers. The even term is
2^k w^m with w positive odd and k>=1. Since m is odd, after
reordering and using signed bases this gives u^m+v^m=2^k w^m
with nonzero pairwise-coprime integer bases. Write k=mt+s,
0<=s<m, and absorb 2^t into w. If s=0 use Fermat-Wiles; if
s=1 use Darmon-Merel's main theorem part 1; if 2<=s<m use
Ribet Theorem 3. The only possible primitive triple from
the s=1 exception is (1,1,2), excluded. If m=3, the same
reduction uses Euler's FLT exponent 3 for s=0, Darmon-Merel
for s=1, and Euler's nonexistence of nonzero solutions to
a^3+4b^3+c^3=0 for s=2 (explicitly cited in Ribet, p.2).
Thus no odd prime divides d_odd.

If 4 divides d_odd, strip the powers of two from each term,
giving 2^a u^4+2^b v^4=2^c w^4 with u,v,w odd positive.
Suzuki Theorem 1 says u=v=w and a=b=c-1. Primitivity
then gives u=v=w=1, a=b=0,c=1, again excluded. Hence
4 cannot divide d_odd either, proving the assertion.
The restriction is sharp: 1+8=9 gives d_odd=2, although
this triple is not a Beal counterexample (9 is not a
perfect power of exponent greater than 2).

References, with precise scope:
- K. Ribet, On the equation a^p+2^alpha b^p+c^p=0,
  Acta Arithmetica 79 (1997), 7–16, Theorem 3 for
  primes p>=5 and 2<=alpha<p; p.2 discusses the
  classical cubic exceptions separately.
  https://arxiv.org/abs/math/9508208
- H. Darmon and L. Merel, Winding quotients and some
  variants of Fermat's Last Theorem, J. reine angew.
  Math. 490 (1997), 81–100, Main Theorem part 1.
  https://www.math.mcgill.ca/darmon/pub/Articles/Research/18.Merel/paper.pdf
- Y. Suzuki, On the Diophantine equation
  2^a X^4+2^b Y^4=2^c Z^4, Proc. Japan Acad. Ser. A
  72 (1996), 92–94, Theorem 1.
  https://doi.org/10.3792/pjaa.72.92

## 2. Consequence for residual inertia

For any odd prime m, at least one odd l dividing XYZ has
ord_l(XYZ) not divisible by m. For the Frey curve of F13,
at odd l != m the exact tame criterion identifies such
a prime with ramification of E[m]. If m itself is the
only witness, the residual characteristic must divide XYZ
with valuation not divisible by m. We do not apply the
tame formula at m or assert a level-lowering theorem
without its remaining hypotheses.

In a Beal signature with m an odd prime exponent of one
leg, the witness cannot be on that leg. In particular,
if m divides its own base, or m is absent from abc,
there is necessarily an odd prime l != m at which
E[m] is ramified. If every prime-to-m odd inertia
representation is unramified, then m divides a different
base with the corresponding valuation not divisible by m.
This holds for all odd prime exponents simultaneously,
including 3. It does NOT prove that this exceptional
case is impossible.

For three distinct odd prime exponents p,q,r, if all
three residual representations have no odd ramification
away from their respective characteristics, each of p,q,r
must divide one of the two bases not carrying its exponent.
The assignment defines a map on the three legs with no
fixed point, and hence a cycle of length two or three.
This is a necessary global support pattern, not a new
signature exclusion.

## 3. Exact finite coefficient normal form

Let m_i be any finite list of distinct odd residual
characteristics and M=product m_i. Let S consist of
2, all the m_i, and the union of the odd prime-to-
characteristic ramification supports of the full
representations E[m_i]. For each l outside S, all
m_i divide ord_l(XYZ) by F13, so M divides it.
By unique factorization and primitivity we obtain
 X=A*u^M, Y=B*v^M, Z=C*w^M,
where A,B,C are pairwise coprime M-power-free positive
integers supported on S. This gives
 A*u^M+B*v^M=C*w^M.
For a fixed finite S there are finitely many coefficient
triples, at most (1+3*(M-1))^|S|. Each prime is either
unused or belongs to one coefficient with exponent
1,...,M-1. This bound counts coefficient choices,
not actual solutions.

For the special hypothetical case of empty odd
prime-to-characteristic ramification for all p,q,r,
S={2,p,q,r} is independent of the unknown bases.
At l=m in {p,q,r}, the two other representations
force ord_m(XYZ) to be divisible by M/m, and Section
2 forces it not to be divisible by m. Thus in the
coefficient triple that prime must occur with exponent
(M/m)*h, 1<=h<m. It cannot be placed on its own leg.
At 2 the coefficient exponent is between 0 and M-1
and occurs on at most one leg. Consequently there are
at most (1+3*(M-1))*8*(p-1)*(q-1)*(r-1) coefficient
profiles in this special case; this overcounts some
profiles that violate signature conditions. The
remaining equations are twisted Fermat equations of
exponent M, not ordinary FLT unless all coefficients
are 1 (already impossible here). No claim that these
twisted equations have been solved. For unrestricted
ramification, S can vary without bound; the normal
form alone does not solve the Beal conjecture.

## 4. Executed finite audit and scope

verifyF15.mjs exhaustively enumerates unordered positive primitive
X,Y with X+Y<=600, factors all numbers by trial division, checks
the odd gcd and witnesses for ten odd characteristics, and checks
the coefficient normal form for M=105. It includes the trivial
exception and cases of gcd two and characteristic-only witnesses.
This is a regression audit, not the proof of the global theorem.
The JS audit function ran in the connector; standalone Node
was not separately run. Result: {"status":"PASS","bound":600,"primitiveTriples":54750,"trivial":1,"oddGcdOne":54738,"oddGcdTwo":11,"witnessChecks":547490,"exceptionalOnly":9,"normalFormChecks":164247}.
No new signature exclusion, no modular forms computed, no numerical
class group or Selmer bound for (3,4,13). Mac BNF untouched.
Next: investigate whether modular representations and the characteristic-
only support pattern can be made incompatible for fixed families;
do not claim a uniform bound on the unknown ramification support.
