# PROOF-F37 — coupled coefficient classes for all parity placements

## Statement and scope

Continue F36 with its hypotheses EXCEPT its parity assumption.
Let A,B,C denote signed pairwise-coprime nonzero integer terms
with A+B+C=0 and respective distinct prime exponents p,q,r>=5,
where p and q lie in [5,101]. Assume the F27 two-prime union
structure: p divides its own leg A, a distinct odd prime L divides
B, R_p={L}, R_q={p}, and q | v_q(ABC), including valuation zero.
Then the F35 weight-two reduction at q applies, with level dividing
2p. This stage proves exclusions for arbitrary parity placement,
not just C odd or pq|v2(ABC). It does not address weight q+1,
general two-prime support, or entire Beal signatures.

## 1. Exact coefficient classes

Put e=v2(ABC)>=5, E_p=e mod p, E_q=e mod q, t=v_p(A) mod q.
Because p is in R_q, t is nonzero. Let h=0,1,2 denote the even
leg A,B,C respectively. By the support criterion F13,
every odd prime valuation of C is divisible by both p and q
(the valuation at q is covered by hypothesis, and C is prime
to p and L). Therefore C=2^e w^(pq) if h=2 and C=w^(pq)
otherwise, with signed w. Moreover A is a signed pth power,
B a signed qth power, and A has q-power-free coefficient
p^t times 2^e if h=0, or p^t otherwise. Thus the relevant
q-power-free coefficients of A,B,C are
 D_A=p^t*2^(E_q if h=0 else 0), D_B=1,
 D_C=2^(E_q if h=2 else 0).
Necessarily E_p=0 when h=0 and E_q=0 when h=1.
E_p,E_q are independent residues linked by CRT to ONE
e mod pq. The third exponent only adds restrictions that
we may omit for a necessary test. All signs are absorbed
in powers of odd exponent.

## 2. Local q^2 coefficient test, and prior cyclotomic obstructions

Let F=F_q be the Fermat quotient modulo q and put a=F(D_A),
c=F(D_C). The subgroup of qth powers of units mod q^2 is
exactly ker F and consists of the q-1 distinct powers
z^q for z=1,...,q-1. If all three terms are q-units,
the equation admits a local solution only if
 a belongs to J_c={F(-C0-z^q): 1<=z<q, q not dividing C0+z^q},
where C0=1-q*c is a unit with F(C0)=c. Indeed C/C0 is
a qth power unit, so dividing all terms by it normalizes
C to C0 and B to a qth power. This local condition is exact
for these coefficient classes and unit placement.

If q divides a term, its valuation is a positive multiple
of q by hypothesis, hence that term vanishes mod q^2.
The other two are opposite q-units. Accordingly the
necessary conditions for q dividing A, B, C respectively
are c=0, a=c, a=0. We retain a coefficient profile if ANY
of the four possibilities passes.

We additionally apply F32 and F33 when q is regular,
p!=1 mod q, and B,C are exact signed qth powers
(h!=2 or E_q=0). Rewrite their signed sum as the
A-leg with coefficient p^t and possible power of 2.
In the q-unit case F33 yields F(D_A)=F_q(2); if q divides
one of B,C it yields F(D_A)=0. If q divides A, its positive
valuation is a multiple of q, which F32 excludes whenever
g_q(p)+[h=0 and E_q!=0]g_q(2)<=q-3.
Here g_q(d)=(q-1)/ord_q(d); the tested splitting conditions
are read from the exact F32 table. All these restrictions
are conditional on the corresponding placement of q.
The test takes the union, not the intersection, across
the four possible placements. The audit never assumes q
is absent from the product.

## 3. Simultaneous auxiliary prime character test

At an odd auxiliary prime l distinct from p,q, if reduction
is good, set u=A/C mod l. Since B/C=-(1+u), the sign is
irrelevant to the odd power characters. When p|l-1 let
chi_p(x)=x^((l-1)/p); likewise chi_q when q|l-1.
The necessary good-reduction character equations are
 chi_p(u)=chi_p(2)^(-E_p if h=2 else 0),
 chi_q(u)=chi_q(p)^t * chi_q(2)^(E_q if h=0,
                                  -E_q if h=2, 0 otherwise),
 chi_q(1+u)=chi_q(2)^(-E_q if h=2 else 0).
Only impose a character when its exponent divides l-1.
For every u!=0,-1 count points on y^2=x(x-u)(x+1).
By F26/F36 the actual Frey trace differs at most by sign;
allow both signs modulo q. The multiplicative residues
+/- (l+1) mod q are always permitted with NO character
restriction, even if l might equal the unknown L.
This is conservative; no unjustified good-reduction
assumption is made.

For each Hecke profile, parity placement and candidate
(E_p,E_q,t), impose the above tests at all auxiliary primes
l<=500 with p|l-1 or q|l-1, distinct from p,q. The same
coefficient residues must work at all primes. In particular
when both characters are active, test the exact joint tuple,
and keep the joint relation for subsequent intersections.
When no joint constraint has occurred, the candidate set is
a Cartesian product of the E_p and (E_q,t) projections.
Once a joint constraint occurs, retain explicit tuples.
This preserves correlations rather than merely comparing
independent marginal counts. Distinct Hecke eigenvalue
profiles are never mixed. The local q placement can be
forgotten after the union test since this only weakens
the necessary conditions.

## 4. Modular-symbol computation and reuse of earlier exclusions

Use precisely the absolute level-2p Manin-symbol quotient
and integral Hecke action of F35/F36; this includes all
classical weight-two eigenforms at level p or 2p, even
with nonrational coefficient fields after reduction.
Replay every F35 surviving profile and its full common
kernel. At each auxiliary prime intersect it with the
allowed Hecke eigenvalue equations; if the prime occurred
in F35, use its already imposed eigenvalue. Independently
check each computed Hecke row by Merel matrices and
boundary preservation as in F36.
In addition F36's exclusions apply to both h=0,1 and
to h=2 with E_p=E_q=0. Remove those branches exactly
from the surviving coefficient sets. No stronger F36
conclusion is assumed.

## 5. Executed results

There are 552 directed pairs. F35 individually eliminated
465; its remaining 87 are subjected to the present sieve.
After all three parity branches are considered:
- even A: 514/552 excluded;
- even B: 516/552 excluded;
- even C: 472/552 excluded;
- all parity placements: 472/552 excluded,
  80 pairs still have a necessary profile.

Additional pairs eliminated for ALL parity placements:
37,5,71
47,5,41
67,5,31
73,5,151
83,5,191
97,5,61
101,7,197
Columns are (p,q,last auxiliary prime used). A last prime
is not necessarily the sole witness. 42 surviving pairs
have profiles only for even C. All counts concern the
specified weight-two branch with p on its own leg and
q|v_q(ABC), not all possible two-prime configurations.
No bound on L or on the integer bases is imposed.

## 6. Verification and limitations

verifyF37.mjs reads the actual saved F35/F32/F36 results,
regenerates the integral symbol presentation, intersects
exact Hecke kernels and coefficient tuples, and stores
summary profiles and stage counts. The full candidate
sets can be regenerated; large lists are omitted from
the JSON, with their counts retained. This is a necessary
sieve, not a local-global sufficiency theorem.
Executed twice in the connector (final run after
normalizing joint projections for reporting).
315242 local q^2 coefficient checks,
1566812 single-character coefficient comparisons,
3869 joint tuple comparisons,
221035 point counts with Hasse and 2-torsion checks,
40604 independent Hecke row comparisons,
104676 boundary coordinates.
Standalone Node/Sage not separately run. No new class-group
result for (3,4,13), Mac BNF untouched.
The next unresolved branch is q not dividing v_q(ABC)
(weight q+1), as well as the surviving weight-two profiles.
