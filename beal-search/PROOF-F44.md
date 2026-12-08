# PROOF-F44 — second-case generalized Fermat theorem closes (31,5)

## Scope

Retain the precise F37–F43 branch: signed primitive nonzero
A+B+C=0, distinct prime exponents p,q,r>=5, p,q in [5,101],
p divides its own exponent-p leg A, unknown odd L!=p on
exponent-q leg B, R_p={L}, R_q={p}, and q|v_q(ABC).
F43 left (31,5) and (31,7). This stage closes (31,5)
unconditionally by an existing published theorem, without
a further auxiliary-prime search. It reduces (31,7) to
an exact diagonal curve and derives new necessary conditions.
It does not close (31,7) or a complete Beal signature.

## 1. Published second-case theorem

Billerey, Chen, Dieulefait and Freitas, A multi-Frey
approach to Fermat equations of signature (r,r,p),
Transactions of the AMS 371 (2019), 8651–8677,
DOI 10.1090/tran/7477, Theorem 3, p.8653, proves
nonexistence of nontrivial primitive integer solutions of
 x^5+y^5=d*z^p, d in {1,2}, with p dividing z.
The authors' definition of primitive and nontrivial is in
section 1.1, p.8652. Signs are permitted. The theorem is
unconditional and valid for all prime p.
Primary source checked directly, including the page image:
https://lmbp.uca.fr/~billerey/Research/Published/BCDF19_MultiFrey.pdf
arXiv:1703.06530. We invoke this theorem as an external
mathematical input; do not claim to have reproduced the
Hilbert modular-form computations of its proof.

## 2. Apply the theorem to the complete quintic residue set

The actual F40 result lists nine remaining tuples for
(31,5), each with C even, e=v2(C)=0 mod5, and
t=v31(A)=1 mod5. The ep=v2(C) mod31 values are
2, 5, 9, 11, 15, 16, 21, 22, 29.
By F37, B is an exact signed fifth power (its original
exponent is 5). Since R_5={31}, every odd valuation of C
away from 5 and31 is a multiple of 5. C is prime to31
because 31 divides A; at 5 the assumed weight-two
condition makes the valuation divisible by 5. Its
2-valuation is divisible by 5 by the surviving tuple.
Thus C is also an exact signed fifth power.
The A-leg is an exact signed 31st power with base
divisible by31. Write B=x^5, C=y^5, -A=z^31.
Then x^5+y^5=z^31, with 31|z and pairwise coprime
nonzero terms. In particular |xyz|>1.
Theorem 3 contradicts this. All nine tuples are eliminated
simultaneously, with no bound on L or on the integer bases.

More generally, under the same own-characteristic support
hypotheses R_5={p}, 5|v5(ABC), p|A and A a pth power,
the theorem applies whenever C is a fifth power.
In particular it covers all positions with C odd, and
the even-C case 5|v2(C). This observation is independent
of a modular reference, of regularity of p, and of the
tested exponent bound. It does not cover an even C with
a nontrivial 2-coefficient modulo fifth powers.

## 3. Exact normal form of the remaining pair

For (31,7), F40 has one necessary tuple:
 ep=v2(C) mod31=29, e=v2(C) mod7=5,
 t=v31(A) mod7=1.
By F39, E[7] is globally isomorphic to E0[7],
 E0:y^2=x(x+1)(x+32),
and E has good reduction at 7. Thus 7 does not divide
ABC. A is odd (C even), prime to L and has every
prime valuation divisible by31. At every odd prime
other than31 its valuation is also divisible by7 by
R_7={31} and the weight-two hypothesis. Its valuation
at31 is 0 mod31 and 1 mod7. The unique residue modulo
217=31*7 satisfying these conditions is 155.
For C all odd valuations are multiples of217, and its
2-valuation has the unique CRT residue 215 mod217.
Therefore there are pairwise coprime signed terms
 A=31^155*a^217, B=b^7, C=2^215*c^217,
 A+B+C=0,
where the bases are nonzero integers (a and c can
absorb full additional factors at31 and2 respectively).
Equivalently the diagonal equation
 31*x^7+y^7+32*z^7=0
must have a primitive nonzero solution with
 x=31^22*a^31, y=b, z=2^30*c^31.
The original third exponent r further requires all
prime valuations of C to be divisible by r, so
v2(C) is divisible by r and every odd valuation of
C is a multiple of 217*r. No upper bound follows.
The displayed plane curve has genus 15 and the
rational point (1,1,-1); therefore claiming that the
diagonal equation has NO rational points would be
false. One needs to exclude the specified highly
restricted perfect-power locus, or classify its
rational points. The existing BCDF theorem for
fifth powers is not applicable to this seventh-power
equation with a coefficient 32.

## 4. Necessary conditions on every prime dividing B

B is odd and prime to 7,31. For any odd prime ell|B,
primitivity and A+B+C=0 imply -A/C=1 mod ell.
Since A is a 31st power and C is 2^215 times a
31st power, 2^215 is a 31st-power unit modulo ell.
Because 215 is coprime to31, this is equivalent to
2 being a 31st power. This condition is automatic
if ell!=1 mod31. Similarly the seventh-power
normal form implies 31/32 is a seventh-power unit
modulo ell (automatic unless ell=1 mod7).
Finally E has multiplicative reduction at ell.
Since R_7={31}, its mod-7 representation is
unramified at ell, with trace +/- (ell+1).
Global identification with E0[7] requires
 a_ell(E0)=+/- (ell+1) mod7.
These three simultaneous conditions hold for every
prime divisor of B, not only L.

At 31 the A-term is divisible by 31^155. Hence
B=-C mod31^2. The 31-power-free coefficient of B
is L^s with s=v_L(B) mod31 nonzero by R_31={L},
because B is odd and prime to31. That of C is
2^ep. Comparing Fermat quotients at31 (sign -1
has quotient zero) gives
 s*F_31(L)=29*F_31(2)=19 mod31.
Thus L is not in the Wieferich unit class modulo
31^2; for each nonzero s there are exactly 30
unit classes modulo31^2 satisfying the comparison,
by the Fermat quotient lift formula F33.
These restrictions are necessary, not a proof
that no such prime L exists.

## 5. Additional obstruction for third exponent r=5

The reference E0 has a5=-2 by exact point count.
Its residue mod7 differs from +/-6, so good
reduction at5 is forced by R_7={31}. In particular
5 does not divide ABC. If r=5, C is a fifth
power. The third support R_5 is nonempty by F27,
and it is contained in {31,L}.
If R_5={31}, B is a fifth power too: it is odd,
prime to31 and5, and all its valuations are
multiples of5 by F13. Thus B+C=-A gives
x^5+y^5=z^31 with 31|z, impossible by Section 1.
If R_5={L}, A is a fifth power too: it is odd,
prime to L and5, and all its valuations are
multiples of5 by F13. Thus A+C=-B gives
x^5+y^5=z^7, impossible by Dahmen–Siksek,
Perfect powers expressible as sums of two fifth
or seventh powers, Acta Arithmetica 164 (2014),
65–100, DOI 10.4064/aa164-1-5, unconditional
signature (5,5,7), arXiv:1309.4030.
Therefore if r=5, the only remaining possibility
is R_5={31,L}; neither singleton can occur.
This is not a full exclusion of the r=5 signature.

## 6. Audit and scope

The exact JS audit reads the actual F39,F40,F43
results, verifies all remaining tuples and their
parity and membership, computes the CRT residues,
and checks the Fermat quotient lift formula for
all units modulo31^2. It also checks the symbolic
power-character conditions on a bounded diagnostic
set of auxiliary primes <=1000, computing reference
traces by both a square-residue point count and
Euler's criterion. This diagnostic is not used to
claim an exclusion of all prime divisors of B.
Counts: 930 lift checks, 165
diagnostic primes, 31 power equivalences.
The external BCDF and Dahmen–Siksek theorems are
mathematical inputs, not verified by this finite audit.
Standalone Node/Sage not separately run.

Cumulative exclusions 551/552; only (31,7)
remains in this specified weight-two own-characteristic
branch, with the exact normal form of Section 3.
No entire Beal signature excluded. Weight q+1,
unbounded characteristic pairs, and general two-prime
support configurations remain open. Mac BNF untouched.
Next examine the genus-15 diagonal curve and its
perfect-power locus; do not simply claim a global
contradiction from finite residue filtering.
