# PROOF-18 — local seventh-power sieve for 864c1

## Scope and dependencies

Continue the necessary-condition descent of PROOF-15–17 for a primitive signed solution U^4+V^3=W^13, U>0, V,W nonzero. This stage completes the analogous modulo-49 local-character upper bound for the third target field, 864c1 (both quadratic twists), including its singular j-reduction branch. No global class groups, fundamental units, Selmer set or complete signature proof are computed. Use the transported-line field identification of PROOF-15 and the identity alpha=W(u-1)/(v-1)=gamma^2 with all finite valuations of gamma divisible by 7 from PROOF-16 (lambda=1 for 864c1).

Stage 09 requires the projective ratio r=j/1728=V^3/W^13 to reduce modulo 7 to 0 or 4 in this model. In particular W is a 7-adic unit, j is integral and u is integral at each place over 7, by the monic polynomial equation f_j(u)=0. Norm(alpha)=W^14 implies Norm(gamma)=+/-W^7, a seventh power. The field discriminant and power-basis discriminant of the target have no factor 7.

## 1. Local algebra and the character

Use P(X)=X^2+3X+9, R(X)=X^4+3X^3+5X^2-4X-4,
f_j(X)=P(X)R(X)^3-j(X-1), and j0=1536.
Modulo 7,
f_j0=(X+3)(X-3)(X^4-X^2+3X-1)(X^4+2X^3+X^2+X-1)(X^4+3X^3-3X^2-3X+3),
with all factors distinct and irreducible. The code checks this degree pattern by finding all 14 distinct roots in F_(7^4) and enumerating the Frobenius orbits. Hence K tensor Q_7 is the product of two copies of Q_7 and three copies of its unramified degree-four extension. The transported u generates the full product as an algebra; its roots across components form the complete set of 14 conjugates. One therefore cannot assign the same orbit twice to distinct factors of the same degree.

For each component of residue degree d=1 or 4, use the seventh-power unit character L_d(a)=(a^(7^d-1)-1)/7 mod 7 as in PROOF-17. Its domain here is the unit group because gamma and alpha have zero valuations at 7. A common rational unit has the same scalar character in all five components: (7^d-1)/6=1 mod 7, so L_d(a)=L_1(a) for rational a. The seven possible scalar characters are attained among rational units 1+7s. The norm condition restricts the total vector to the kernel of the sum of the five field traces, of dimension 13 over F7. The scalar diagonal has dimension 1 and lies in that kernel because the total degree is 14. The quotient has dimension 12.

The reference coordinates for v are obtained by Hensel lifting the two linear roots 3,4 and one root of each of the three quartic orbits of f_j0. All computations take place in the unramified residue rings modulo 7 and 49. We subtract the reference characters L_d(v-1) from L_d(u-1), multiply by 4 (the inverse of 2 in F7), and quotient by the common scalar, which eliminates W. To fix a representative, subtract the first linear component from every component. Thus each enumerated projected vector is a necessary local class of gamma, not necessarily realizable by an actual solution.

## 2. Linear component restrictions from the genus-2 model

The Stage 12 map is u=N/D, with
N=v(x^3-3x-1)-9x(x+1), D=x^3+3x^2-1+v*x*(x+1),
and the curve H is y^2=delta(v)*((N+2D)^2+4D^2), delta(v)=(v+2)^2+4.
At 7 the projective map has good reduction: delta(v) and P(v) are units (Stage 12 norm certificates), the resultant of N,D is -P(v)^3, and the leading coefficient of D is one. At infinity the image is v. A finite u cannot reduce to a pole at these places since u is integral. Enumerating all x in F7, admitting square or zero right-hand sides, and including infinity, gives the following intersections with {3,4,5,6}:
- reference v=3: u in {3,5};
- reference v=4: u in {4,6}.
The independent implementation enumerates all (x,y) in F7^2. These restrictions determine the assignment of the two linear factors in both branches. We deliberately impose no further genus-2 projection constraints on the quartic components or lifts.

## 3. Regular branch r=4

Here j=3 mod 7, and all bases are units. Since cubes of nonzero residues in F7 are +/-1 and W^13=W, we have W=+/-2 mod 7. The relation U^4=(1-r)W=4W mod 7 and the nonzero fourth-power residues {1,2,4} force W=2 mod 7.

Every j modulo 49 reducing to 3 is represented by j0+7t, t in F7. For each of the 14 roots of the target polynomial modulo 7, Hensel lift the corresponding simple root of f_j modulo 49. The linear assignment is fixed by Section 2; the three quartic orbits can be permuted in 3! ways and each can be rotated in four ways. There are 384 assignments for each j lift. Compute the projected character vector for every assignment, allowing all rational W scalar characters. The exact union consists of 2688 distinct projected vectors. This computation does not claim that all j lifts and all assignments are globally realized.

## 4. Singular branch r=0

Now 7 divides V. Put k=ord_7(V)>=1, c=j/7^(3k), a 7-adic unit. Then modulo 7 the polynomial f_j is P R^3: P has the two simple roots 5 and 6; R is irreducible of degree 4 with four distinct roots in F_(7^4), and P and R are coprime. The two P roots lift uniquely over Q_7 and must correspond to the linear components of K. The remaining roots, in the unramified quartic components, reduce to roots of R. The P-root lifts agree modulo 49 with the corresponding roots of P, since f_j-P R^3 is divisible by 7^(3k).

At a quartic component let r0 be the residue of u, a root of R. Both P(u) and u-1 are units. The equation gives ord_7 R(u)=k and, writing h=R(u)/7^k mod 7, the necessary identity
h^3 = c_bar*(r0-1)/P(r0).
Enumeration of all 2401 elements of F_(7^4) for each of the six nonzero rational residues c_bar gives exactly three roots h for c_bar=1 or 6, and zero roots for c_bar=2,3,4,5. The condition is invariant under the Frobenius automorphism on r0.

In particular c_bar is +/-1. From c=1728*(V/7^k)^3/W^13, we have c_bar=+/-6/W mod 7; so W=+/-1 mod 7. The equation U^4=W mod 7 forces W=1 mod 7. Together with Stage 17 this gives W in {1,2} mod 7 for every primitive signed solution surviving the previous reductions; this refers to the signed W, not its absolute value in an arbitrary orientation.

For completeness of the necessary enumeration, fix the actual 7-adic value of c. For each residue r0 choose the unique local root rho of R lifting it. If u reduces to r0, the valuation condition gives u=rho+7^k z. Divide f_j(rho+7^k z) by 7^(3k); this is integral and its reduction is P(r0)*(R'(r0)*z)^3-c_bar*(r0-1). Its roots corresponding to h are simple, since h, P(r0) and R'(r0) are nonzero and 7 does not divide 3. Hensel's lemma thus gives at most one actual root per pair (r0,h), and the twelve pairs form three orbits of length four under Frobenius. The transported-line identification therefore requires one orbit per quartic factor. For k=1, modulo 49 the roots are rho+7*h/R'(r0); for k>=2 they agree with rho. This covers all positive k, not merely a bounded search of V valuations.

For each of c_bar=1,6 the k=1 case gives 384 projected vectors, and k>=2 gives 64. The union over these cases has size 832. It has empty intersection with the 2688 vectors of Section 3, as checked by exact finite-field arithmetic. The overall necessary projected set thus has size 3520, and adding all seven scalar characters gives a necessary full set of size 24640. This is a union of local classes, not a computed global Selmer set.

## 5. Verification and limitations

The Python generator uses R itself to present the unramified quartic extension, checks its irreducibility using SymPy, enumerates roots and all assignments, and checks the trace condition on each assignment. It was executed locally; the committed source matches the executed file by Git blob hash. Full coefficient-level output can be generated with the script's optional output path. Its SHA-256 is recorded in the compact summary.

The independent JavaScript implementation instead uses X^4-X^2+3X-1 to present the quartic extension. It verifies all 2400 nonzero field elements have multiplicative order dividing 2400, uses left-to-right powering, explicitly enumerates (x,y) for the linear projection, checks 129 ordinary Hensel lifts, 153 character evaluations, 14406 cube-root tests and 4224 assignments and trace conditions. It was executed in the JavaScript tool environment and all counts matched the Python output. The two implementations use different field coordinates; agreement here is on counts and branch classification, not a claimed coefficientwise identification of those coordinate systems. The standalone Node wrapper was not executed in this session.

No class group or global mod-seven unit basis has been computed. The results constrain possible localizations of global classes of gamma; the localization map and global representatives remain unknown. No case is globally excluded. This does not prove (3,4,13) or the Beal conjecture. The next step is to obtain certified global 7-primary class-group data and unit generators, or replace that bottleneck with a separate rigorous global argument.
