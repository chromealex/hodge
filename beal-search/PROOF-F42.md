# PROOF-F42 — characteristic-local Hecke coefficients close (43,7)

## Scope

Retain the F37–F41 weight-two branch, signed primitive
A+B+C=0 with distinct prime exponents p,q,r>=5, p,q in
[5,101], p dividing its own exponent-p leg A, unknown
prime L!=p on B, R_p={L}, R_q={p}, q|v_q(ABC).
F41 left (31,5),(31,7),(43,5),(43,7). We eliminate
(43,7) entirely and eliminate even A in (43,5).
The two p=31 pairs are not treated in this stage.
No complete Beal signature is solved.

## 1. Recover T_q without a rational reference curve

F38's surviving level-86 kernels are replayed from the
actual F35/F37 eigenvalue profiles, then intersected with
the recorded surviving U2 eigenvalue. The full absolute
modular-symbol space is used, including possible eigenforms
with nonrational coefficient fields, as justified in F35.
At the residual characteristic q, which does not divide
86, T_q is computed by the same two independent integral
Hecke implementations as at other good primes (even
though its eigenvalue is now interpreted locally).
At p=43 compute U_p by the determinant-p representatives
(1,j;0,p), j=0,...,p-1, as in F41. Check boundary
preservation and commutativity. For each of the four
branches, test all q possible eigenvalues of these
operators by exact common-kernel rank; the unique values
are T5=1 for q=5 and T7=2 for q=7, and U43=1 in both.
An actual modular eigenform has scalar eigenvalue at T_q
in its residue field, which may be an extension of F_q.
Here the verified unique F_q eigenspaces have dimension
equal to the whole branch kernel (dimension 2); therefore
the operators actually act by these scalars on the whole
kernel and on every scalar extension. No extension-field
eigenvalue is missed.

## 2. Local interpretation at the characteristic

The standard ordinary local description for weight-two
eigenforms of level prime to q states: if the coefficient
a_q is a unit at the chosen prime over q, the associated
q-adic representation has an unramified one-dimensional
quotient with arithmetic Frobenius eigenvalue the unit
root of X^2-a_q X+q; its mod-q value is a_q. Reduction
of an invariant lattice gives an unramified constituent
with this value. The other constituent has inertia
character the mod-q cyclotomic character, which is
nontrivial for q>=5, so the two characters are
distinguished on inertia. This identifies the
unramified constituent, independently of whether a
particular residual extension splits. For elliptic
curves of good supersingular reduction, inertia instead
has the two niveau-two characters and cannot be ordinary.
For good ordinary reduction the same unramified
constituent is a_q(E) mod q. For multiplicative
reduction it is +1 or -1. These local descriptions
apply to E[q] by level lowering and irreducibility,
without assuming the associated modular form is rational.

Since the exact scalar T_q is nonzero, a hypothetical
E cannot be supersingular. Thus if E has good reduction
at q it must satisfy a_q(E)=a_q(f) mod q; if bad,
semistability forces multiplicative reduction and
a_q(f)=+1 or -1 mod q. The finite-flatness assumption
q|v_q(ABC) remains in force and is the reason the
level-lowered form has weight two and level prime to q.

For q=5, Hasse and full rational 2-torsion give only
good traces -2,2 (t^2<=20, t=6 mod4). Neither is 1 mod5.
Thus E is multiplicative at 5, and exactly one of
A,B,C is divisible by 5 with positive valuation
divisible by 5. For q=7, a_q(f)=2 mod7 differs from
+/-1, so multiplicative reduction is impossible and
E is good ordinary at 7. These conclusions do not
depend on the unknown prime L.

References: Deligne's ordinary local description,
as recalled in Some local (at p) properties of residual
Galois representations (the ordinary representation
theorem); also the local descriptions already used in
F39. Level lowering: F35 and
https://www.few.vu.nl/~sdn249/modularforms15/FLT.pdf .
Ordinary and supersingular elliptic curve descriptions:
Freitas et al., On the degree of the p-torsion field
of elliptic curves, section 20,
https://www.maia.ub.es/~freitas/MSCA/preprint2.pdf .

## 3. Exact q^2 coefficient obstruction

Use the F37 coefficient classes and notation h=0,1,2
for the even leg, e=v2(ABC) mod q, ep=v2(ABC) mod p,
t=v_p(A) mod q. The coefficient classes of A,B,C
modulo qth powers have Fermat quotients
 a=t F_q(p)+1_{h=0} e F_q(2), 0,
 c=1_{h=2} e F_q(2).
If all three are q-units, normalize C to C0=1-q*c
mod q^2 and enumerate B=b^q, b=1,...,q-1. Set
A0=-C0-B; require that it is a unit of quotient a.
Its ratio u=A0/C0 mod q is A0 mod q. The reference-free
T_q scalar fixes the actual Frey trace mod q; count
the ratio curve y^2=x(x-u)(x+1) over F_q and allow
both signs to account for scaling and permutation.
The local test is necessary, including both signs.
Independently verify it by enumerating every B,C
unit of the required quotient modulo q^2.

If a term is q-divisible, its positive valuation
is a multiple of q and it vanishes mod q^2. The
other two are opposite q-units, so for A,B,C
divisible respectively require c=0,a=c,a=0.
These options are allowed only if T_q=+/-1.

For (43,7), the only F38 surviving parity is even C.
F37 gives (e,t)=(3,2),(5,1),(6,4). The Fermat
quotients are F_7(43)=1, F_7(2)=2. Exhausting the
all-unit test with the trace 2 mod7 (allowing signs)
gives no allowed ratio for any of the three choices.
All divisibility placements are prohibited by good
reduction. Both U2 branches are excluded.

For (43,5), F37 gives (e,t)=(1,2) on both surviving
parities (even A or even C). Here F_5(43)=0,
F_5(2)=3. Good reduction impossible as above.
If A is even, (a,c)=(3,0), so only q|A is allowed.
But B,C are exact fifth powers in this placement,
and A has exceptional coefficient primes 2,43.
Both are inert in Q(zeta_5), since their residues
mod5 are 2,3 of order 4. Thus there are two
exceptional prime ideals, at most 5-3. F32's
sparse-support descent excludes v5(A)=0 mod5
when 5 divides A, a contradiction. This closes
the even A branch. If C is even, (a,c)=(0,3),
so only 5|C remains; the residue pair is not
contradictory by this test. F37's possible ep
values 0,17,21,31 remain as a necessary superset.
Since R_p={L} and 5 divides C, 5 cannot be L.
The valuations v5(C) are divisible by p and q,
and by its own exponent r when r differs from
p,q; hence 215*r | v5(C). In particular there is
a strong divisibility condition but no contradiction.

## 4. Results and limitations

Cumulative 549/552 ordered systems excluded, 3
remain: (31,5), (31,7), (43,5). All surviving pairs
now require even C. The last additionally requires
5|C with 215*r dividing v5(C). The proof is
uniform in L, the bases and the third distinct
prime exponent r>=5. It does not cover weight
q+1 or general support unions, and no whole
Beal signature is excluded.

Exact audit: 1357 independent good Hecke row
comparisons, 3780 boundary coordinates,
24400 commutator entries, 44
normalized local residue checks, 44 independent
coset checks, 52 dual point counts. All four
surviving level-86 branches replayed, T_q and U_p
scalar tests exact. The U_p operator is checked by
boundary/commutator checks, not a second implementation.
Standalone Node/Sage not separately run. Mac BNF
untouched. No rational reference curve was required
for the level-86 exclusion.
