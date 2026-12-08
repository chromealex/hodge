# PROOF-F49 — projective Frobenius certificate and a new local quotient obstruction

## Scope and actual outcome

Retain the precise F44–F48 hypotheses. The last directed pair
(p,q)=(31,7) in the weight-two own-characteristic branch
has signed primitive nonzero terms
 A=31^155 a^217, B=b^7, C=2^215 c^217, A+B+C=0,
where C is additionally an rth power for a distinct prime r>=5.
R_31={L}, R_7={31}, R_r={31,L}, with L odd dividing B.
F39 identifies E[7] with E0[7] globally,
 E0:y^2=x(x+1)(x+32).
F48 left five third exponents and 35 placement/coefficient
tuples. This stage establishes a stronger local invariant and
a new restriction at r=71, but eliminates NO additional
third exponent or coefficient tuple. The directed count
remains 551/552, and the five third exponents remain open.
This is explicitly not progress toward a complete proof
measured as a percentage.

## 1. Frobenius on the nonzero 7-torsion x-coordinates

At a good auxiliary prime ell=1 mod7, ell!=7, arithmetic
Frobenius acts on E[7] by a matrix of determinant 1 over F7.
The x-coordinates of nonzero torsion points identify exactly
the pairs {P,-P}; there are (49-1)/2=24 distinct coordinates.
Thus the order of Frobenius on these 24 coordinates is the
least positive d such that its matrix is +I or -I after
raising to the dth power. Indeed if a linear map fixes every
pair {P,-P}, it sends every nonzero vector to plus or minus
itself, and applying it to two independent vectors and their
sum forces a common sign. This order is invariant under
isomorphism of E[7] and under quadratic twisting, so it
does not require fixing the sign of the normalized Frey trace.

The exhaustive SL2(F7) matrix classification (336 matrices)
in the audit gives:
 trace 0: order 2;
 trace +/-1: order 3;
 trace +/-2: order 1 or 7;
 trace +/-3: order 4.
The trace +/-2 case distinguishes scalar from nontrivial
unipotent Frobenius (up to sign). For order 1 all 24 x-values
are fixed; for order 7 exactly three are fixed (the six
nonzero vectors on its unique eigenline, modulo sign).
For orders 2,3,4 none are fixed. The matrix audit checks
both the orders and fixed-pair counts exhaustively.

## 2. Exact division-polynomial computation

For the ratio curve y^2=x(x-u)(x+1), write
 f=x^3+a2*x^2+a4*x, a2=1-u, a4=-u.
The standard division polynomials satisfy
 psi_2=2y, psi_3=3x^4+b2*x^3+3*b4*x^2+b8,
 psi_4=psi_2*G4,
 G4=2x^6+b2*x^5+5*b4*x^4+10*b8*x^2+b2*b8*x+b4*b8
with b2=4*a2,b4=2*a4,b8=-a4^2.
Here a1=a3=a6=b6=0. The recurrence for odd indices is
 psi_(2m+1)=psi_(m+2)*psi_m^3-psi_(m-1)*psi_(m+1)^3.
Consequently
 psi_5=(4f)^2*G4-psi_3^3,
 psi_7=psi_5*psi_3^3-(4f)^2*G4^3.
It has degree24 and leading coefficient7. Its roots are
the 24 torsion x-coordinates in good characteristic !=7.
The polynomial is squarefree since multiplication by 7 is
separable and the nonzero torsion points occur in distinct
pairs modulo sign.

Use the monic version P=psi_7/7. In F_ell[x]/(P), calculate
Y=x^ell by modular repeated squaring. If Y=x, the order is1.
Otherwise gcd(P,Y-x) has degree3 exactly in the order7 case;
the other allowed degrees are0. For degree0, iterate the
Frobenius power two, three and if necessary four times,
testing equality with x. The classification above proves
that this computes the exact order. The final implementation
explicitly verifies equality in the order4 branch.
All polynomial products are modular integer operations;
the tested ell^2 is below 2^53.

Reference: Christophe Debry, Coefficients of division
polynomials, J. Théorie des Nombres de Bordeaux 28 (2016),
pp. 593–602, section 1, DOI 10.5802/jtnb.881,
https://jtnb.centre-mersenne.org/item/10.5802/jtnb.881.pdf .
We use only the standard recurrence and torsion-root property.
The SL2(F7) classification is exhaustively verified here.

## 3. Application to the five surviving third exponents

At ell=1 mod434r use the F47 exact 31,7,r character cosets.
Compute the reference order for u=-32 and compare to the
order for each candidate ratio. Orders2,3,4 force good
reduction by the old trace criterion. Orders1,7 permit
multiplicative traces; do not remove a tuple in such a
case unless all three bad placements are excluded by
the F48 character conditions. Conservatively skip the
prime when bad A or bad C is possible. If bad B is
possible from the 31,7 classes, preserve every tuple
with trivial r-character of A/C, because the two terms
would be opposite units at that placement. All other
tuples require good reduction. Thus the comparison is
a necessary condition, not an assumption of good reduction.

For each eligible prime the CRT exponent enumerates all
candidate ratios. A surviving target records an explicit
matching ratio or the permitted bad-B branch. For a failed
target the full coset must have been examined. In this
stage there are no failed targets that reduce the current
sets; we report the negative result rather than infer
existence of a rational point. The reference trace is
also independently computed by the direct quadratic
character sum at every tested prime.

Audit range: all eligible primes ell<=3500000, then up
to ten further eligible primes per r with ell<=12000000.
This is an experimental range, not a bound on L or on
integer bases. The previous trial and the final replay
both found no reduction in the F48 coefficient sets.
Actual number of tested primes for each r:
47: 39; 2 -> 2
67: 29; 11 -> 11
71: 24; 2 -> 2
73: 25; 11 -> 11
89: 27; 9 -> 9
The JSON contains explicit surviving ratio witnesses.
In particular the extra scalar/unipotent distinction did
not produce a contradiction in the tested range.

## 4. New local constraint at r=71

In the two remaining r=71 tuples, r divides none of ABC,
C is a 71st power, and the 71-power classes of A and B
are 31^t and L^s respectively, with s!=0 mod71 and
t=34 or70 from F48. Let F=F_71 be the Fermat quotient
modulo71, and work modulo71^2. Then F(31)=70.
Divide A+B+C=0 by C, which is a 71st-power unit.
The class of u=A/C is 31^t modulo 71st powers.
Every residue u is therefore of the form
 31^t*x^71 mod71^2, 1<=x<71.
Exclude u=0,-1 mod71. The other signed ratio is
 B/C=-1-u, whose Fermat quotient equals s F_71(L).
F39 gives reference trace a_71(E0)=8. The ratio curve
must have trace congruent to either sign of 8 mod7.
All signs are retained since the normalization may twist.
For each t exhaust the 70 unit lifts and retain exactly
the allowed quotient values of -1-u. Independently
enumerate all units of the given Fermat quotient mod71^2
and verify the same set. The result is:
t=34, F(A/C)=37, s F_71(L) in {5, 7, 9, 12, 13, 14, 15, 18, 20, 21, 27, 28, 31, 38, 40, 45, 47, 52, 60, 61, 64, 69}
t=70, F(A/C)=1, s F_71(L) in {6, 7, 11, 13, 15, 23, 28, 31, 32, 34, 36, 42, 43, 44, 49, 50, 51, 54, 63, 67, 69}
Neither set contains zero. Since s is nonzero modulo71,
 F_71(L)!=0, or L^70 != 1 mod71^2.
This is necessary uniformly in L and the bases. Contrast
F48: for the other four remaining r=47,67,73,89,
r|A forces F_r(L)=0. These statements concern distinct
possible r, not simultaneous conditions on a fixed solution,
and imply no contradiction. The unknown s can range over
all nonzero residues, so the two nonempty local sets
do not by themselves eliminate t=34 or70.

## 5. Verification and limits

Executed exact JS audit: 336 SL2(F7) matrices,
1979 small ratio curves with independently counted traces,
3344 division-polynomial profiles in the main replay,
902 target coset checks,
144 independent reference trace counts.
The 71-unit quotient sets were cross-checked independently.
No additional third exponent or tuple eliminated.
Remaining r=47,67,71,73,89 with 2,11,2,11,9 tuples.
Still 551/552 directed pairs; 17/22 bounded third exponents
excluded in the final pair, no full signature excluded.
No standalone Node/Sage execution; the small trace fixtures
check the trace/order classification, not a second division
polynomial implementation for every curve. Mac BNF untouched.
Next: a global arithmetic approach to the restricted
diagonal curve, or a stronger independent modular
representation. Merely extending the auxiliary prime
range has shown diminishing returns and is not a proof
strategy for the unbounded third exponent.
