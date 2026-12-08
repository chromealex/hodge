# PROOF-F25 — wild local Kummer constraint at 31 and global finiteness

Continue F15 and F21–F24. Rather than increase the bound on
the singleton prime, use the actual exponent 31 and the
local extension class at the residual characteristic. This
also gives a non-effective finite global reduction. No new
full Beal signature is solved.

## 1. Hypotheses and local representation

Let X+Y=Z be a primitive positive Beal triple with all three
exponents at least 5, one of them equal to 31. Assume
R31=empty, where R31 is the odd prime-to-31 ramification
support of the normalized Frey curve E from F18. We do
NOT assume that the union of the other supports is a
singleton. Put e=v2(XYZ), k=v31(XYZ). Then e>=5.
F15 forces k>0 and 31 does not divide k: otherwise all
odd valuations would be divisible by 31, contradicting
the odd-valuation gcd theorem. In particular 31 divides
a different leg than the exponent-31 leg, and k>=5.

By F21 the global residual representation E[31] is
isomorphic to E0[31], where
 E0: y^2=x(x+1)(x+32).
The isomorphism can be taken over F31: the space of
intertwiners is a linear system over F31, and absolute
irreducibility implies any nonzero intertwiner is an
isomorphism. The same representation comparison applies
at 2 and 31.

Both E and E0 are multiplicative at 31. For a multiplicative
curve over Q_l, the representation on m-torsion is the
Tate extension, twisted by the unramified quadratic
character in the nonsplit case:
 0 -> F_m(1) -> E[m] -> F_m -> 0
(before the twist). The extension class is the Kummer class
of the Tate parameter q in Q_l^*/Q_l^{*m}. This holds also
at l=m in characteristic zero; we do NOT use the tame
inertia criterion at 31. Since the valuations of the
parameters at 31 are 2k and 2, both nonzero modulo 31,
both extensions are nonsplit, with unique invariant line.
The diagonal characters on that line identify the same
quadratic twist for both curves. Untwisting therefore
preserves the isomorphism. In particular the splitting
type at 31 agrees (nonsplit for E0, since the double root
is -1 and its tangent coefficient is -1).

An isomorphism between nonsplit extensions preserves the
unique line. If its scalar factors on line and quotient
are alpha,beta, the extension classes satisfy
 [q_E]=(alpha/beta)[q_0].
This follows by comparing upper-right cocycles in a
basis of roots of unity and a parameter root (a change
of the off-diagonal entry adds a coboundary). The
valuation map on Kummer classes implies alpha/beta=k
at 31. Thus
                    [q_E]=k[q_0] in Q31^*/Q31^{*31}.

## 2. Explicit second Kummer coordinate

For a 31-adic unit u define
 F(u)=(u^30-1)/31 mod31.
This is the Fermat quotient, determined by u mod 31^2,
and F(uv)=F(u)+F(v). The two maps
 x -> (v31(x) mod31, F(x/31^v31(x)))
identify Q31^*/Q31^{*31} with F31^2. Indeed the
unit group is the product of the order-30 roots of unity
and 1+31 Z31; the 31st-power map is bijective on the
first factor and maps the second onto 1+31^2 Z31
(by the p-adic logarithm or Hensel on principal units).
In particular F(2)=6 != 0.

Write the signed normalized terms as a+b=c and
 S=a^2+ab+b^2. At 31 the Tate parameter is determined
by j and satisfies q=j^{-1}+O(j^{-2}) with integral
coefficients, by the Tate j-expansion. Since v31(j^{-1})
=2k>=2, its unit after dividing by 31^(2k) agrees
mod31^2 with the unit of
 j^{-1}=(abc)^2/(256 S^3).
This formula also holds for E0, where k=1.

For E0 the signed terms are (-1,32,31), S=993.
Thus the unit of its Tate parameter is
 4/993^3 = 2^(-13) mod31^2
and its Fermat quotient is -13*F(2)=15 mod31.
This gives Kummer coordinates (2,15).

For E, write the 31-divisible term as 31^k U, and
let A be the signed exponent-31 term. Then A is
a 31-adic unit and a signed 31st power, so F(A)=0.
The other nondivisible term is congruent to A or
-A modulo 31^2 because k>=2. For every position of
the divisible term, S=A^2 mod31^2. Therefore
 q_E/31^(2k) = 2^(-8)*(U/A)^2 mod31^2,
and its Fermat quotient equals -8*F(2)+2*F(U).

Every odd prime other than 31 dividing U has valuation
divisible by 31, because R31 is empty and the triple
is primitive. Thus U is a signed 31st power times
2^e if the 31-divisible term is even, and a signed
31st power otherwise. Set e_T=e in the even case
and e_T=0 in the odd case. Then F(U)=e_T*F(2).
Comparison with k times the reference Kummer class yields
                    2 e_T - 8 = -13 k (mod 31).

If the 31-divisible term is odd, the even term is
one of the two nondivisible terms. If it is the
exponent-31 leg, its valuation e is a multiple of
31 by definition. Otherwise it is congruent to
plus or minus the exponent-31 term modulo 31^2
and has Fermat quotient zero; all its odd valuations
are multiples of 31, hence F(even term)=e*F(2).
In both cases e=0 mod31. Thus e_T=e mod31
in both parity cases. The final necessary conditions are
                 k = 7(e-4) mod31,
                 e != 4 mod31,
and if 31 divides the odd term, e=0 and k=3 mod31.
Here k and e denote valuations of TERMS, not bases.
No upper bound on the valuations is inferred.

## 3. Symplectic type: a genuine restriction, not a contradiction

For a torsion isomorphism its multiplier on the Weil
pairing is well-defined up to squares after rescaling.
The Tate parameter bases can be chosen symplectic
with the same primitive root of unity; twisting
both by the same quadratic character preserves the
pairing. In these bases the multiplier squareclass
of the isomorphism is alpha*beta, the same squareclass
as alpha/beta. At 31 it therefore equals the class of k.
At 2 both curves have split multiplicative reduction,
and parameter valuations 2(e-4) and 2 respectively
by F21. The same Tate extension comparison gives
squareclass e-4. These must agree for a single global
isomorphism. Since k=7(e-4) and 7=10^2 mod31, they
indeed agree automatically. Thus the comparison is
NOT a contradiction. When 31 divides an odd term,
the squareclass is k=3, a nonsquare modulo 31,
and the isomorphism must be antisymplectic.
When 31 divides the even term, the squareclass depends
on e-4; both types survive the local necessary condition.
This proof does not claim that every surviving type is
locally or globally realized.

## 4. Global finite reduction independent of the prime bound

There is a separate consequence of F21 which is stronger
than an indefinitely increasing sieve bound, although
non-effective. For ANY primitive positive additive triple
with e>=4 and R31 empty, its normalized Frey curve has
the fixed global representation E0[31]. Therefore its
j-invariant occurs among the rational points of one
of the two twists X_{E0}^+(31), X_{E0}^-(31) of the full
level-31 modular curve. These twists parametrize strict
symplectic and strict antisymplectic isomorphisms after
scalar normalization; the previous section selects
the minus twist when 31 divides the odd term in a Beal
solution containing exponent 31.
Both twists are smooth projective geometrically
irreducible curves of genus 1001, as follows from
the degree of X(31)->X(1), |PSL2(F31)|=14880,
its 480 cusps, and torsion-free level-31 subgroup:
 g=1+14880/12-480/2=1001.
By Faltings' theorem each has finitely many rational
points. Consequently there are only finitely many
possible j-invariants. The Frey j-map
 j(t)=256*(1-t+t^2)^3/(t^2*(1-t)^2), t=X/Z,
has degree 6, so each j gives at most six rational
ratios. Each ratio determines at most one primitive
positive integer triple X+Y=Z. Hence there are only
finitely many such additive triples, even without
bounding the exponents or individual bases.
In particular, for the distinct exponent primes
5..101 the remaining singleton union cases from F23
lie in a finite set of triples and singleton primes.
The proof gives neither a list nor an effective upper
bound. This does not assert Frey-Mazur or identify the
elliptic curves up to isogeny. It also does NOT cover
cases with all three residual supports nonempty.
The positive Chebotarev density from F24 is compatible
with this finiteness: it describes a necessary trace
condition on primes, not actual global curves.

## 5. Executed finite audit and scope

verifyF25.mjs checks the Fermat quotient homomorphism
on all 864900 ordered unit pairs modulo 961,
930 unit 31st-power checks, and 83700
model-unit identities across all three placements
of the 31-divisible term. The representatives use
31^2 U because only residues mod31^2 and the
normalized unit enter the formula. They are algebraic
test fixtures, not candidate Beal solutions. It also
checks the reference parameter unit, the congruence
profiles, the symplectic squareclasses, and the genus.
All arithmetic exact in JS; standalone Node not run.
The proof uses Tate uniformization, prior F15/F21
theorems, and Faltings, not the finite audit as
evidence for the unbounded statements.

References:
- Tate uniformization, exact sequence and Kummer class:
  https://openmaths.org/courses/LG-GAL/elliptic-curves-over-local-fields.html
- Freitas and Mocanu, Local points on twists of X(p),
  sections 3.1–3.3, https://arxiv.org/abs/2509.04294
- Faltings, Endlichkeitssatze fur abelsche Varietaten
  uber Zahlkorpern, Invent. Math. 73 (1983), 349–366.
- F15, F18, F21 for the previously established
  global ramification and residual identification.

No full Beal signature excluded. No effective bound
on singleton primes beyond F23. No change to the Mac
BNF. Next focus on the minus twist for odd 31-divisible
leg, or a method to bound its rational points;
do not claim a uniform proof of the remaining Beal cases.
