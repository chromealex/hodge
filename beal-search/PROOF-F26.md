# PROOF-F26 — uniform exclusion of empty R31 for Beal exponent 31

## Theorem

Let X+Y=Z be a primitive positive Beal triple, with an
exponent equal to 31 and all three exponents at least 5.
For the normalized Frey curve of F18, its odd prime-to-31
residual ramification support R31 is NONEMPTY.

Together with F18 and F21 this proves that for any
hypothetical primitive Beal solution with three distinct
prime exponents in [5,101], all three odd residual
supports are nonempty, and their union contains at least
two distinct odd primes. This eliminates the ENTIRE
singleton-union configuration from F21–F25, for arbitrary
sizes of the bases and arbitrary sizes of the singleton
prime. It does not exclude any whole Beal signature.

## 1. Reduction to a finite coefficient family

Suppose R31 is empty. All the hypotheses of F25 hold.
Write e=v2(XYZ), k=v31(XYZ). F25 gives
 k=7(e-4) mod31, k!=0 mod31,
and if the 31-divisible term is odd then e=0 mod31.
Primitivity puts 31 on a unique term. Every odd prime
other than 31 has valuation divisible by 31 by the
exact F13 tame criterion. Hence both terms not divisible
by 31 are exact 31st powers, since either they are odd,
or their even valuation is a multiple of 31 by F25.
The 31-divisible term, after removing full 31st powers,
is 2^s*31^t times a 31st power, with s=e mod31 and
t=k mod31 in [0,30]. If this term is odd, s=0 as
required. Move terms and absorb minus signs into bases
(31 is odd), obtaining nonzero signed integers u,v,w:
 u^31+v^31 = D*w^31,
 D=2^s*31^t, t=7(s-4) mod31, t!=0.
There are exactly 30 coefficient profiles. This is
a necessary reduction, not a converse. No assumption
about the other residual supports or a bound on primes.

## 2. Auxiliary primes forced good by the global representation

By F21 the normalized Frey curve has E[31] isomorphic
to E0[31] with E0:y^2=x(x+1)(x+32). Let l be 311 or 373,
both prime and congruent to 1 mod31. The exact character
sums and independent direct point counts yield
 a_311(E0)=8, a_373(E0)=-26.
Both residues mod31 differ from +/- (l+1), which
here are +/-2. Since R31 is empty, the tame criterion
and multiplicative trace formula of F13/F20 show
E cannot have bad reduction at either auxiliary prime.
Thus l does not divide XYZ, and u,v,w are all nonzero
mod l (also D is a unit). At both primes we must have
 a_l(E)=a_l(E0) mod31. This is a consequence of the
GLOBAL representation identification, not a freely
assumed trace of a local curve.

## 3. Complete finite field test

Let H_l=(F_l^*)^31, and chi_l(x)=x^((l-1)/31).
Its kernel is H_l. The ratio U=(u/v)^31 belongs to
H_l, and U!=-1. Dividing the coefficient equation
by v^31 gives (U+1)/D in H_l, hence
 chi_l(U+1)=chi_l(D).
The Frey curve for the signed pair u^31,v^31 is
y^2=x(x-u^31)(x+v^31). It differs from
E_U:y^2=x(x-U)(x+1) by scaling the roots by v^31,
i.e. by at most a quadratic twist over F_l. The
signed normalization of F18 may permute the terms
and reverse their signs, which permutes and translates
the three roots and can introduce a twist by -1.
Therefore its trace must be one of +/- a_l(E_U).
Allow BOTH signs, which is conservative: no assumption
of a particular sign or ordering is necessary.
Necessary conditions for each coefficient profile:
  U in H_l, U!=-1,
  a_l(E_U)=+/-a_l(E0) mod31,
  chi_l(U+1)=chi_l(2^s*31^t).
The audit exhausts the full subgroup (10 or 12 elements),
not a bounded search of integer bases.

Actual complete ratio tables:
l=311, H=[1,6,36,52,95,216,259,275,305,310], reference trace=8, all nondegenerate ratios [{"u":1,"trace":0,"character":91,"agrees":false},{"u":6,"trace":8,"character":169,"agrees":true},{"u":36,"trace":-12,"character":265,"agrees":false},{"u":52,"trace":-8,"character":169,"agrees":true},{"u":95,"trace":-24,"character":83,"agrees":false},{"u":216,"trace":12,"character":265,"agrees":false},{"u":259,"trace":0,"character":225,"agrees":false},{"u":275,"trace":-24,"character":83,"agrees":false},{"u":305,"trace":0,"character":225,"agrees":false}], admissible coefficient profiles [{"s":24,"t":16,"character":169}].
l=373, H=[1,69,88,89,104,173,200,269,284,285,304,372], reference trace=-26, all nondegenerate ratios [{"u":1,"trace":14,"character":366,"agrees":false},{"u":69,"trace":-26,"character":119,"agrees":true},{"u":88,"trace":38,"character":1,"agrees":false},{"u":89,"trace":-10,"character":356,"agrees":false},{"u":104,"trace":10,"character":309,"agrees":false},{"u":173,"trace":26,"character":119,"agrees":true},{"u":200,"trace":-14,"character":163,"agrees":false},{"u":269,"trace":-10,"character":309,"agrees":false},{"u":284,"trace":38,"character":1,"agrees":false},{"u":285,"trace":-10,"character":356,"agrees":false},{"u":304,"trace":14,"character":163,"agrees":false}], admissible coefficient profiles [{"s":18,"t":5,"character":119}].
At 311 only (s,t)=(24,16) remains among the 30 F25 profiles.
At 373 this profile fails. Thus no coefficient profile
satisfies both necessary conditions, contradicting R31
empty. This proves the theorem, using F13/F15/F18/F21/F25
and two finite field certificates. No new external
theorem about rational points, no Frey–Mazur conjecture,
and no conjectural class group or height bound are used.

## 4. Consequence for all previously tested distinct signatures

For three distinct prime exponents in [5,101], e>=5.
F18 proves nonempty supports for all tested characteristics
except 17 and 31. F21 excludes empty R17 for e>=5.
The above theorem excludes empty R31 when 31 is an
exponent, regardless of the other supports.
Therefore all three supports must be nonempty for
each of the binomial(24,3)=2024 unordered signatures.
At an odd prime dividing XYZ only one leg can be
divisible, and that leg's exponent divides the prime
valuation. Hence no such prime can lie in all three
supports by F13. Their union must have size at least 2.
In particular the remaining 253 singleton configurations
of F21 have been excluded without a bound on their prime.
The full Beal conjecture and even the full 2024 signatures
are NOT proved, since larger supports are possible.
No statement about exponent 3, 4 or an untested
residual characteristic is inferred from this count.

## 5. Executed independent finite audit

verifyF26.mjs computes the ratios via modular exponentiation
and character sums, then independently enumerates every
ordered pair in H_l with direct square-residue point counts.
It tests all signed permutations of each nondegenerate
zero-sum triple to verify that the traces differ at most
by sign, and compares the possible coefficient cosets
from both approaches. A fixed pair need not realize both
signs under permutations (in particular -1 is square
at 373); the independent enumeration includes all scaling
factors in H_l, which contains nonsquares because 31 is odd.
An initial audit assertion requiring both signs for a
fixed pair was too strong and was corrected to a one-way
implication plus equality of aggregate coset sets.
It checks all 30 profiles at BOTH primes, including those
already excluded at the first one.
Checks: 2908 direct point counts, 20
ratios, 60 coefficient checks (two methods),
2664 signed permutation checks.
Exact integer arithmetic; executed JS audit in the connector.
Standalone Node was not separately run. Prior modularity
and local results are used as proved in their respective
stages, not reproved by the finite computation.
The F25 non-effective finiteness statement about arbitrary
additive triples remains valid and is not claimed to
classify their rational points. Mac BNF untouched.
Next: investigate nonempty supports, especially union
size two, without reverting to an unbounded level scan.
