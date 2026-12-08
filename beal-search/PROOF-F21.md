# PROOF-F21 — rigidity of the two surviving residual systems

Continue F18–F20. This stage uses the entire common Hecke
eigenspace, rather than only the finite trace profile. It
strengthens the ramification theorem for Beal signatures with
three distinct odd prime exponents in [5,101].

## 1. Identification of the residual representations

Assume a positive primitive additive triple X+Y=Z with
v2(XYZ)>=4, and choose the SAME semistable normalization
a+b=c, b even, a=-1 mod 4, as in F18. Write R_m for its
odd prime-to-m residual ramification support. F18 excludes
R_m=empty for all tested m except 17 and 31.

Define reference curves E17 and E31 by the signed Frey
terms (a,b,c)=(-1,-16,-17) and (-1,32,31), respectively.
By the exact minimal model from F18 they have odd bad
primes only 17 and 31 respectively. Their conductors
are 17 and 62: the first is good at 2; the second is
multiplicative at 2. Both have full rational 2-torsion.
Their residual representations in their respective
characteristics are absolutely irreducible by the
F18 irreducibility argument. Each satisfies the
corresponding empty support hypothesis.

As in F18, any hypothetical E with R_m empty gives
a reduced cuspidal eigenform in the complete level-2
space of weight m+1, with trivial character. Its
common odd Hecke profile is the unique surviving
profile in F18. The exact combined kernel of the
equations (T_l - a_l I) has dimension 2 for m=17
and dimension 1 for m=31 (recomputed from the
committed full matrices). Direct point counts of
the reference curves at the tested primes match
the surviving profile.

For m=31 the common eigenspace is a line over F31;
all eigenvectors on that line have the same Hecke
eigenvalues at every odd prime l !=31. In particular
the forms attached to E and E31 do. This comparison
is not limited to primes through 23.

For m=17 the kernel has dimension 2, so dimension
alone does NOT imply a unique eigencharacter.
Instead, S_18(SL2(Z)) is one-dimensional with
normalized form f=E6*Delta. Its two degeneracy
images f(z), f(2z) in level 2 are eigenvectors with
identical eigenvalues at every odd prime.
Using the actual F18 triangular basis, the first
three coefficients determine their coordinate
vectors modulo 17: [[1,6,8],[0,1,13]].
Their independence and membership in the combined
kernel are explicitly checked. Since its dimension
is 2, these two oldforms span the entire surviving
kernel, even after scalar extension. Therefore
every possible eigenform for E and E17 has the
same odd prime-to-17 eigenvalues at ALL such primes.

It follows that the respective characteristic
polynomials of Frobenius agree at almost all primes:
the determinants agree by the Weil pairing and
the traces by the above eigencharacter comparison.
Chebotarev and Brauer-Nesbitt, using absolute
irreducibility, give E[m] ~= E_m[m] over the
algebraic closure of F_m, for m=17 or 31, whenever
R_m=empty. This suffices for all ramification and
trace comparisons here. No isomorphism of elliptic
curves is inferred. No Frey-Mazur conjecture is used.
See Bennett–Dahmen, Klein forms and the generalized
superelliptic equation, Proposition 5.3 (residual
case), https://personal.math.ubc.ca/~bennett/BeDa.pdf .

## 2. The prime 2 eliminates the 17 exception

Assume v2(XYZ)>=5. The F18 minimal model is then
multiplicative at 2, with discriminant valuation
2*v2(XYZ)-8. Suppose R17=empty. By Section 1 its
mod-17 representation is isomorphic to that of
E17, which has good reduction at 2 and hence an
unramified mod-17 representation there.
If the Tate parameter valuation of E is not
divisible by 17, the representations differ in
inertia, a contradiction. If divisible by 17,
the multiplicative representation is unramified
and its Frobenius trace is +3 or -3 mod17.
But the good curve E17 has integer trace of
absolute value <=2*sqrt(2), hence in [-2,2];
it cannot be either +3 or -3 modulo 17.
The direct point count gives a2(E17)=-1.
This also contradicts the representation isomorphism.

Thus for every primitive additive triple with
v2(XYZ)>=5, R17 is nonempty. This result is uniform
in the integer bases. For signatures with three
distinct odd prime exponents >=5, the parity
hypothesis is automatic. Combining F18 with this
argument, among the 24 tested primes only 31
can have R_m empty. This does not exclude the
signature containing 17; it forces ramification.

For m=31, if R31=empty then E[31] is isomorphic
to E31[31]. The reference has split multiplicative
reduction at 2 with minimal discriminant valuation
2, hence nontrivial mod-31 inertia. Thus E also
has multiplicative reduction at 2, with
v2(XYZ) not congruent to 4 modulo 31.
In fact it must be split: for any Frobenius
lift at 2, its trace is +3 or -3 modulo 31,
independent of the upper triangular extension;
the reference has +3. For the F18 model at
v2(b)>=5 the mod-2 tangent cone at the node
(0,0) is v^2+uv-((b-a-1)/4)*u^2. It splits
over F2 iff a=-1 modulo 8. Therefore empty
R31 also forces a=-1 modulo 8 in this signed
normalization. None of these conditions alone
contradicts the power equation.

## 3. Uniform filter for bad primes and singleton supports

For m=31 and R31=empty, E[31] is now identified
globally. At every odd prime l!=31 dividing XYZ,
E31 has good reduction and E has multiplicative
reduction; the latter residual representation
is unramified by hypothesis. Hence
 a_l(E31) = +(l+1) or -(l+1) mod31.
This is necessary at ALL such primes l, not
just the finite set used in F18. The proof uses
equality of representations, not an extrapolation
of a finite trace test.

The executed audit computes a_l(E31) at every
odd prime l<=1000, l!=31, using two equivalent
point-count procedures (Euler's criterion and
a direct square-residue count). The only primes
passing the necessary filter are
 239, 263, 347, 463, 641, 751, 881, 971.
All other 158 tested odd primes different from
31 are forced good. In particular all other
tested exponent primes in [5,101] must be good
at E when R31 is empty. The analogous filter
for E17 is recorded as a control, applicable
when v2=4, not as evidence for R17 empty at v2>=5.
Primes larger than 1000 are not enumerated;
the displayed congruence remains necessary.

Now let p,q,r be three distinct primes in [5,101].
For a hypothetical Beal solution with this signature,
the even term is divisible by 32. If none of the
three is 31, all three residual supports are
nonempty. By the F20 unique-leg argument their
union has at least two odd primes. This covers
1771 unordered exponent triples,
rather than the 1540 from F20.

If the union is a singleton {l}, the empty support
must be R31, the exponent-31 leg contains l, and
l is distinct from the three exponents by F20.
The filter proves l>=239. In this case the other
two residual characteristics p,q are good
reduction primes of E (by the computed filter).
Thus their Serre weights are both 2, and their
prime-to-characteristic conductors divide 2*l,
with l occurring with exponent one. Their weight-2
modular systems therefore lie at level l or 2*l,
a more concrete joint modular problem than the
previous weight ambiguity. No computation of
these nonempty-conductor spaces is claimed.

Also the F15 coefficient normal form for M=31*p*q
now needs only primes {2,31,l}, since the other
characteristic primes p,q cannot divide XYZ.
This follows directly from the valuation criterion
and the forced-good conclusion, and is not a
uniform upper bound on l.

## 4. Verification and limitations

verifyF21.mjs reads the actual committed F18 matrices
and unique profiles. It recomputes kernel dimensions,
checks the two oldform vectors (42 equations), matches
reference point counts, compares 332 direct point
counts at odd primes with character sums, and checks
the normalized model at 2 and the exponent counts.
Executed JS audit; standalone Node not separately run.
General representation identification relies on the
established modularity and Serre-weight results of F18,
the level-one dimension formula, and Chebotarev/
Brauer-Nesbitt. The new conclusions do not depend on
bounded enumeration of a,b,c. The search bound 1000
applies only to the list of primes in the filter.
No full Beal signature excluded and no new result
for (3,4,13) class arithmetic. BNF untouched.

Next: compute weight-2 joint systems at levels l and
2*l for the allowed small singleton primes, or seek a
uniform argument for the remaining R31 case. Do not
claim that the union must have size >=2 for signatures
containing 31 until the singleton case is excluded.
