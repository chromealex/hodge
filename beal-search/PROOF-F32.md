# PROOF-F32 — cyclotomic descent with sparse exceptional ideal support

Continue F27/F30/F31. We prove a uniform valuation obstruction
for singleton residual support {L}, including arbitrary large L,
and apply it to the two-prime union configuration. This does
not exclude all two-prime unions or any complete Beal signature.

## 1. Sparse-support descent theorem

Let p>=5 be a regular prime, K=Q(zeta_p), O=Z[zeta_p],
lambda=1-zeta_p. Let S be any fixed set of at most p-3 prime
ideals of O other than (lambda). Suppose a,b are nonzero,
coprime elements of O, both prime to lambda, with a^p+b^p
nonzero. Assume N=v_lambda(a^p+b^p)>0 and that every
prime-ideal valuation of a^p+b^p outside S and (lambda)
is divisible by p.

Then a necessary condition is
 N mod p in {1,2,4,6,...,p-3}.
In particular residues 0,p-1 and odd residues 3,5,...,p-2
are impossible. This is a necessary condition only.

Proof. Factor the sum as the product of f_j=a+zeta^j*b,
j=0,...,p-1. All factors are lambda-divisible. Exactly one
has valuation >=2: after dividing by lambda, the p residues
are distinct in F_p since differences of distinct roots
have valuation one and b is a unit. Rotate b by a root of
unity so this exceptional high-valuation factor is f_0.
The other p-1 factors have valuation one, so N>=p+1.
Outside lambda the factors are pairwise coprime by (a,b)=1.

Each prime in S occurs in at most one factor. At most p-3
low factors can be contaminated, leaving at least two
distinct nonzero indices j,k. Their valuations outside
lambda are multiples of p. Thus the principal ideal of
f_j/lambda is a pth power of an integral ideal. Regularity
(no p-torsion in the ideal class group) makes that ideal
principal. Likewise for k. Write
 f_j=lambda*epsilon_j*c_j^p,
 f_k=lambda*epsilon_k*c_k^p
with c_j,c_k integral, lambda-units, and coprime. The
epsilon are units. No exceptional prime in S needs to
be principal: we do not extract a root from f_0.

Use the identity
 (1-zeta^k)*f_j + (zeta^j-1)*f_k
             = (zeta^j-zeta^k)*f_0.
The three displayed differences are lambda times units.
After dividing by lambda^2 and by a unit, we obtain
 c_j^p + eta*c_k^p = U*f_0/lambda
where eta,U are units. The right side has valuation N-p.
All prime valuations on the right outside S and lambda
are divisible by p, because they are valuations of f_0,
which are those of the original product there.

If N-p>=p-1, the RHS vanishes modulo (p)=(lambda)^(p-1).
Every pth power in O reduces to a rational integer mod p,
and c_k is invertible there. Hence eta is congruent to a
rational integer mod p. Kummer's unit lemma for regular
primes makes eta a pth power of a unit. Absorb this unit
into c_k. The two new bases are coprime lambda-units,
the sum nonzero, and satisfy precisely the same hypotheses
with N replaced by N-p and the same set S. No choice of a
generator for any prime in S was needed. This is stronger
than the conjugate-pair version of F30.

Iterate while N>=2p-1. Since N decreases by p, the only
possible terminal valuation is N=p+r with 1<=r<=p-2;
residues 0 and p-1 would instead reach a value <p+1,
contradicting the five-factor-style valuation lower bound
N>=p+1 just proved. For the terminal pair, repeat the
linear identity but do not assume eta is a pth power.
Its RHS has valuation exactly r. Choose nonzero rational
integer residues A,B of c_j^p,c_k^p modulo p.
Thus v_lambda(eta-C)=r for a rational integer C
with C=-A/B modulo p (since r<p-1 and B is a unit).
If r>=2, eta is real: eta/bar(eta) is a root of unity by
Kronecker (all conjugates have modulus one), equal to
+zeta^h since its residue mod lambda is 1. The congruence
eta=C mod lambda^2 implies eta/bar(eta)=1 mod lambda^2,
so h=0 mod p. Now conjugation sends lambda to -lambda
mod lambda^2 and fixes the residue field. For the nonzero
real element eta-C, this implies its valuation r is even:
the leading residue of (eta-C)/lambda^r must equal its
negative if r is odd, impossible in odd characteristic.
This eliminates odd terminal r>=3. For r=1 we do not
claim eta is real. The stated residue restriction follows.

References for regularity, no p-torsion, and Kummer unit
lemma: Keith Conrad, Fermat's Last Theorem for Regular
Primes, https://kconrad.math.uconn.edu/blurbs/gradnumthy/fltreg.pdf
and Kummer's Lemma,
https://kconrad.math.uconn.edu/blurbs/gradnumthy/kummer.pdf .
The arbitrary-pair sparse-support and terminal-residue
arguments are proved here; no claim of priority in the
literature is made.

## 2. Application to primitive rational sums

Suppose x,y are coprime nonzero rational integers,
p does not divide xy, and p divides their nonzero sum
of pth powers T=x^p+y^p. Let k=v_p(T)>0.
If every rational prime valuation of T outside
{p} union a set B is a multiple of p, then every
prime-ideal valuation in K outside lambda and the
primes over B is a multiple of p, since primes other
than p are unramified in the cyclotomic field.
A prime l!=p has g_p(l)=(p-1)/ord_p(l) distinct
primes above it. This is the standard splitting
formula, from the degree of the irreducible factors
of Phi_p over F_l. If sum_(l in B) g_p(l)<=p-3,
Section 1 applies with N=(p-1)*k. It forces
 k mod p in {3,5,7,...,p-2,p-1}.
In particular k=0,1,2 mod p are all excluded, and
so are all other even residues except p-1.
Only the necessary congruence is claimed.
This gives an obstruction even when k=0 mod p:
no nonzero coefficient at p is required.

## 3. Singleton residual support in Beal

Let X+Y=Z be primitive positive perfect-power terms
with exponents >2, one exponent p a regular prime
>=5. Assume R_p={L} for an odd prime L!=p, as defined
in F13. Let e=v2(XYZ), k=v_p(XYZ), t=v_L(XYZ) mod p,
so t!=0. By primitivity both p and L (if present)
lie on unique legs, and the exponent-p leg cannot
contain L. Every odd prime other than p,L has
valuation divisible by p, by F13.

First suppose p divides the L-leg, so k>=3.
If 2 lies on a different leg, the two p-unit terms
are congruent up to sign modulo p^2 because the
p-divisible term is a multiple of p^3. At most one
of the p-unit terms can have a nontrivial coefficient
2^e after extracting pth powers. The other is a
signed pth power; its Fermat quotient is zero.
Thus e*F_p(2)=0 mod p, where F_p(u)=(u^(p-1)-1)/p mod p.
If F_p(2)!=0, e=0 mod p in this case. If 2 lies
on the L-leg, its entire coefficient is on that leg.
So under F_p(2)!=0 (or directly when 2 is on the L-leg
or p divides e), the two p-unit terms are exact signed
pth powers and we can express the L-leg as their sum.
The only exceptional rational primes away from p
are L and, if e!=0 mod p, 2. Define
 G=g_p(L)+[p does not divide e]*g_p(2).
If G<=p-3, Section 2 yields
 k mod p in {3,5,7,...,p-2,p-1}.
This is uniform in L and the bases. It includes
arbitrarily many other rational primes whose
valuations are multiples of p.

For p>=11 in the tested range [5,101], if L is
not 1 mod p, the splitting bound holds even if
the coefficient 2 is present (see audited table).
For p=5 and 7 there are the additional order
conditions recorded in results/fermatF32.json.
For p=5: without 2, all L!=1 mod5 pass the splitting
bound; with 2, only L=2,3 mod5 pass. For p=7:
without 2, all L!=1 mod7 pass; with 2, only
L=2,3,4,5 mod7 pass. These are exclusions of
valuation classes for a given splitting condition,
not exclusions of every L in those classes.
Regularity is essential to this proof.

Second suppose p divides a different leg than L.
The two p-unit terms are the L-leg and one other.
Their congruence up to sign modulo p^2 implies
 equality of Fermat quotients, since p>=5 and
the valuation of the p-divisible term is >=3.
Write s=e mod p and let delta be +1 if the even
leg is the L-leg, -1 if it is the other p-unit
leg, and 0 if it is the p-divisible leg. Then
 t*F_p(L)+delta*s*F_p(2)=0 mod p.
In particular if s=0 or delta=0, F_p(L)=0 mod p
because t!=0, i.e. L^(p-1)=1 mod p^2. This
congruence does NOT require regularity. It is
a restriction on L modulo p^2, not a proof of
nonexistence. If p does not divide XYZ, neither
of these characteristic-divisibility arguments
applies.

## 4. Two-prime union consequence

In the exact F27 structure, L1 lies on exponent-p
leg and L2 on exponent-q leg, with R_p={L2},
R_q={L1}. Thus Sections 2–3 apply to either
singleton support separately whenever their
hypotheses hold. For example, if p is regular
>=11 with F_p(2)!=0, p divides the L2 leg and
L2!=1 mod p, then v_p(XYZ) cannot have residues
0,1,2 or any even residue other than p-1.
If p divides a different leg and p|e (or the
p-divisible leg is even), L2 must be a pth power
unit modulo p^2. Analogous conditions hold with
p,q interchanged. The third support may contain
both primes; we do not assume otherwise.
These arguments do not force the characteristic
primes to divide XYZ, do not eliminate every
remaining residue, and do not give a contradiction
for all two-prime unions. F31's 84 signatures
with union {3,L} excluded remain as before.

## 5. Executed audit

verifyF32.mjs computes regularity by the standard
Bernoulli criterion. For each p<=101 the recurrence
for B_n modulo p through n=p-3 has denominators
invertible modulo p; it finds irregular primes
37,59,67,101 (cf. Conrad and the standard list).
There are 20 regular
tested primes in [5,101]. It checks 36282
formal cyclic linear identities, 1108
allocation bounds, 12716 valuation
terminal cases, and 74828 Fermat
quotient tests. The algebraic proof, not the finite
audit, establishes the unbounded descent. No
independent number-field class group computation
is claimed; regularity and Kummer's unit lemma are
established theorems. Exact JS audit executed;
standalone Node/Sage not separately run. No full
signature or all two-prime unions excluded.
Mac BNF untouched.
