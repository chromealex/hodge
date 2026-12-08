# BSD — exact CM 13-Selmer reduction to a relative class-group eigenspace

Follow-up to theory-constructive-genus-three-padic-jet-compression.md at 36ea1b40. We abandon direct twist-symbol summation for the 51-digit specialization and give an independent exact criterion for its 13-primary Sha. We specify a cyclic degree-12 extension of Q(i), prove the needed Selmer/class-group identity, and exhibit an explicit nontrivial unramified cyclic degree-13 extension of that field by a Mordell–Weil Kummer class. We do NOT compute the remaining class-group eigenspace dimension, the large p-adic coefficient, or the complex analytic rank. No mathematical priority claim.

## 1. Input and standard facts

Let
    D=251398945898609190730856497212413935039366774001970,
    E:y^2=x^3-D^2*x,
    K=Q(i), pi=3+2i, pibar=3-2i.
Thus pi*pibar=13. The full CM order acts over K; [i](x,y)=(-x,iy), and the action on the invariant differential is multiplication by i. We use the endomorphism phi=[pi]. Previous notes established:
- exact algebraic rank E(Q)=2 and Sha(E/Q)[2^infinity]=0 (the uniform Monsky certificate and actual prime tuple);
- the two known points P1,P2 are independent modulo 13 in the free Mordell–Weil group (the unit 13-adic regulator and integrality argument in theory-constructive-genus-three-padic-regulator.md);
- the factorization of D into eleven distinct primes and minimal equation; at 13 good ordinary nonanomalous reduction with #E(F_13)=20, a_13=-6. We independently recount that group in the new script.

Standard inputs: the Kummer and Selmer exact sequences, unramified local Kummer conditions away from the order of the torsion when the Tamagawa number is prime to that order (Cremona–Fisher–O'Neil–Simon–Stoll, Explicit n-descent on elliptic curves III, section 2.2, printed p.7; PDF index 6 visually checked at https://www.mathe2.uni-bayreuth.de/stoll/papers/Explicit-Descent-III.pdf); local Tate duality and the local Euler characteristic formula (Milne, Arithmetic Duality Theorems, I.2 and I.5); the connected/etale decomposition of the torsion of a good ordinary elliptic curve and the formal logarithm on E_1(Q_p) for p>=5 (Silverman, Arithmetic of Elliptic Curves, chapter IV); global and local class field theory, in particular the ordinary ideal/ray class exact sequence (Neukirch, Algebraic Number Theory, chapter VI). We use these established facts, not Banwait's recent criterion or complex BSD, to derive the new algebraic statements below.

## 2. Explicit degree-12 division field over K

First use E_1:y^2=x^3-x, with coordinate u. The duplication and triplication formulas give
    x(2P)=(u^2+1)^2/(4u(u^2-1)),
    x(3P)=u-8(u^3-u)(u^6-5u^4-5u^2+1)/(3u^4-6u^2-1)^2.
The equation x(3P)+x(2P)=0 has numerator
    13u^12+26u^10+39u^8-228u^6+235u^4-22u^2+1
      =f(u)*bar f(u),
    f(u)=pi*u^6+(7-4i)*u^4+(-11+10i)*u^2+1.
These polynomial identities are verified exactly in the accompanying script. Every nonzero point in E_1[pi] or E_1[pibar] satisfies the equation because [3]P=+/-[2i]P, and x([i]Z)=-x(Z). They are not poles of the duplication or triplication formula since their exact order is 13. There are 12 distinct x-coordinates in the union: each kernel has 12 nonzero points and pairs of opposite points are the only points sharing x. Their x-coordinates therefore exhaust the degree-12 numerator.

Let r=1/u. The reciprocal polynomial
    f_rev(r)=r^6+(-11+10i)*r^4+(7-4i)*r^2+pi
is Eisenstein at pi: modulo the ideal pi one has i=5 in F_13, and every nonleading coefficient vanishes, with constant term of valuation exactly one. Its roots have pi-adic valuation 1/6. Thus the corresponding u are nonintegral at pi, so the associated torsion points belong to the formal group there. The derivative of [pibar] is a pi-adic unit, so [pibar] is invertible on the formal group and cannot kill those nonzero points. This identifies f with the pi kernel, not merely the union of both kernels.

For E_D, over K(sqrt(D)) the scaling (u,v)->(D*u,D*sqrt(D)*v) commutes with the CM action. Since D is a unit at pi, the same argument applies to x(P)=D/r. The square of the formal parameter t=-x(P)/y(P) is
    t^2=r/(D*(1-r^2)).
Hence the field of a nonzero kernel point has the explicit description
    B=K(r), f_rev(r)=0,
    F=K(E_D[pi])=B(sqrt(D*r/(1-r^2))).
The field B is independent of D, of degree six over K, and is totally ramified at pi; the expression under the square root has odd valuation in B at that place. Thus F has degree twelve over K and is totally ramified at pi. Equality with the full phi-kernel field holds because any one nonzero point generates the cyclic kernel and all its integer multiples are rational functions of that point. The Galois group G=Gal(F/K) injects into F_13^* by its action chi on that kernel. Its order is twelve, so chi is an isomorphism. In particular F has absolute degree 24, and need not be Galois over Q.

For a single monic integral defining polynomial put z=2D*t. From z^2/D=4r/(1-r^2) and the displayed reciprocal polynomial one obtains
    z^12+(44-40i)*D^2*z^8+(112-64i)*D^4*z^4-64*pi*D^6=0.
For verification substitute 4r/(1-r^2) for z^2/D, clear (1-r^2)^6; the resulting polynomial is exactly -64*f_rev(r)*f(r). It is Eisenstein at pi (D and 2 are units there), hence generates F over K. Both this polynomial and the relative tower are available for a future exact class-group computation. The small extension degree is a reduction of the arithmetic problem, not an assertion that the degree-24 field has a small discriminant or that its class group is computationally easy.

## 3. Local Selmer conditions over K

Put M=E_D[pi], regarded as the one-dimensional F_13-representation with character chi. At every finite place of K outside 13 the 13-Kummer image is unramified. Indeed the only possible bad places lie above D, and at every such place the curve has potentially good reduction (integral j=1728); its good or additive component group has order prime to 13 by the standard Kodaira component-group classification. Projection onto M gives precisely the unramified phi-Kummer condition, because pi and pibar are coprime and their product is [13]. The local Kummer image for [13] is the direct sum of those for the two factors, by the Chinese remainder identity in the CM module. There is no condition at the complex infinite place.

At the two places of K over 13 both completions are Q_13. At v=pi the phi kernel is the connected ordinary component, and the pibar kernel is etale: equivalently the derivative of [pibar] is a unit, and its degree-13 map on the good special fiber is separable. The etale character is unramified, with Frobenius equal to the unit root a_13=7 mod 13, not one. This follows from the Frobenius action on the etale quotient of ordinary p-torsion (the characteristic polynomial of Frobenius is X^2-a_13 X+13). The Weil pairing identifies the Tate dual of M with E_D[pibar]. The character on M is nontrivial on inertia by the total ramification of F at pi from section 2. Thus H^0(K_v,M)=H^0(K_v,M^dual)=0, and the local Euler characteristic and Tate duality give
    dim_F13 H^1(K_v,M)=1.
The local phi-Kummer image is the entire one-dimensional space. In fact reduction gives the group of order 20, on which phi is an automorphism (pi*pibar=[13] and 13 is invertible on that group). On the formal subgroup the formal logarithm identifies E_1(Q_13) with 13 Z_13 and multiplication by phi with multiplication by pi of valuation one. The local quotient has order 13, as required.

At v=pibar the roles are exchanged: phi is etale with nontrivial unramified Frobenius 7, and its derivative is a unit, so it is an automorphism on the formal group and on the reduction group. The local phi-Kummer image is zero. Its unramified cohomology is also zero, since an unramified one-dimensional module with Frobenius not one has H^1_ur=M/(Frob-1)M=0. Consequently
    Sel_phi(E/K)=H^1(K,M) with unramified conditions at every finite place except pi,
with no additional restriction at pi.

## 4. Exact class-field interpretation

Restriction to F gives an isomorphism
    H^1(K,M) ~= Hom_cont(G_F,M)^G
because [F:K]=12 is prime to 13 and M is trivial over F (inflation-restriction; positive-degree cohomology of a group of order prime to the coefficient characteristic vanishes). Equivariance means f(sigma x)=chi(sigma)f(x), using conjugation action on the abelianized G_F. The unramified condition descends and ascends under restriction: for inertia its index after intersecting with G_F divides 12, so the same prime-to-13 inflation-restriction argument gives injectivity. Thus by global class field theory
    Sel_phi(E/K) ~= Hom_G(Cl_m(F)/13, M),
    m=P^14, P the unique prime of F above pi.
Here the power 14 is sufficient, not claimed minimal for all characters. In the totally ramified local extension F_P/Q_13 the ramification index is 12. The local logarithm on the higher unit group U_2 is an isomorphism to P^2, since 2>12/(13-1); taking thirteenth powers maps U_2 onto U_14, because 13 has valuation 12. Thus any local character of exponent 13 kills U_14, and every extension of exponent 13 unramified away from P is represented by this ray modulus. The field F is totally imaginary, so no real-place modulus is needed. Conversely all equivariant characters of the specified ray group satisfy the unramified conditions in section 3.

Define c=dim_F13 Hom_G(Cl(F)/13,M). This is the multiplicity of the character chi in the ordinary class group modulo 13, with the displayed convention fixing the eigenspace (not its inverse). It is the dimension of the kernel of localization at pi on Sel_phi. Indeed the global unramified condition at every other place is already imposed. At pi the local M is ramified with no inertia invariants, so the unramified local subgroup over K_pi is zero. Equivalently a character of G_(F_P) unramified at P that is G-equivariant into M is zero, since G acts trivially on the unramified quotient and chi is nontrivial. Thus an everywhere-unramified character of F corresponds exactly to a Selmer class with zero localization at pi. This proves an exact sequence with final image contained in the one-dimensional H^1(K_pi,M). In particular
    c <= dim Sel_phi(E/K) <= c+1.
We will prove equality at the upper end for this actual D, rather than assuming a unit-surjectivity condition in the ray class exact sequence.

## 5. Executed local certificate on the actual points

The rational parameters from the exact-rank note are
    m=1773870, n=169691, Q0=3m^2+n^2,
    P1=(D*Q0/(4*m*n), D^2/(8*m^2*n^2)),
    P2=(-D*Q0/((m+n)*(3m-n)), 2*D^2/((m+n)^2*(3m-n)^2)).
Define the homomorphism
    ell(P)=t(20P)/13 mod 13
on E(Q_13), where t=-x/y is the formal parameter. It is well-defined because 20 kills the reduction group. It is additive modulo 13 because the formal group law is additive to first order in the parameters in 13 Z_13. The formal logarithm shows its kernel is exactly phi E(Q_13): multiplying by 20 is invertible on the phi quotient, reduction has no phi-cokernel, and pi maps the formal group onto E_2(Q_13).

The new standalone script computes each 20-multiple exactly in reduced coordinates x=A/d^2, y=B/d^3, verifies its curve equation and the gcd conditions, and calculates ell by -A*(d/13)/B mod 13. The executed residues are
    point          A mod 13   B mod 13   d/13 mod 13   ell
    20 P1          1          1          12            1
    20 P2          3          1          9             12
    20(P1+P2)      3          12         0             0.
In particular the global Kummer class of P1 has nonzero localization at pi and hence spans the one-dimensional local image. Section 4 now gives the exact equality
    dim Sel_phi(E/K)=c+1.

The point P1+P2 has nonzero GLOBAL phi-Kummer class. To see this, if a rational point R belongs to pi E(K), conjugation implies it also belongs to pibar E(K). Since the two endomorphisms are coprime, their images intersect in 13 E(K) (Bezout in Z[i]). Applying the norm from K to Q and using gcd(2,13)=1 gives R in 13 E(Q). But P1+P2 is not divisible by 13 in E(Q) by the earlier unit-regulator certificate of mod-13 independence. Thus its class is nonzero. The localization just computed is zero at pi, and all other local conditions are unramified. Its restriction to F is nonzero by inflation-restriction. Therefore adjoining to F the coordinates of any point R with [pi]R=P1+P2 gives a cyclic extension of degree 13 of F, unramified at every finite place (and there are no real places). Indeed the torsor cocycle restricted to F is a nonzero homomorphism to the now rational cyclic kernel. This is an explicit algebraic description of one unramified extension, not a computed defining polynomial of degree 312 or a computation of the whole class group. In particular c>=1.

## 6. Exact target for Sha over Q and a relative class-number test

The 13-Selmer group over K decomposes as the direct sum of the pi- and pibar-Selmer groups (the same coprime factor argument used locally). Complex conjugation exchanges the two. Restriction over the quadratic extension K/Q identifies Sel_13(E/Q) with the conjugation-invariant part of Sel_13(E/K): the degree is prime to 13, so inflation-restriction gives the isomorphism on cohomology, and the local Kummer conditions descend by the same restriction/corestriction argument (norm of a restricted local Kummer class is the Kummer class of the norm, and multiplication by 2 is invertible). This remains valid at the real place for odd 13. Hence
    dim Sel_13(E/Q)=dim Sel_phi(E/K)=c+1.
There is no rational 13-torsion, by the nonanomalous good local group and formal logarithm at 13. Since rank E(Q)=2, the Kummer exact sequence yields the exact identity
    dim_F13 Sha(E/Q)[13] = c-1.
Consequently Sha(E/Q)[13^infinity]=0 if and only if c=1. This implication does not require an assumption of finiteness of the full Sha group.

One may even avoid computing the full G-action if the relative class number has a small enough 13-valuation. The involution tau in Gal(F/B), of order two, acts by chi(tau)=-1. Thus the chi eigenspace is contained in the minus component of the 13-primary ordinary class group under tau. Norm and extension of ideals identify the plus component with the 13-primary class group of B, since their two composites are [2] and 1+tau, respectively. Therefore
    1 <= c <= v_13(h_F/h_B).
In particular v_13(h_F/h_B)=1 is a sufficient certificate of c=1. This is a relative class-number criterion, not a claim that the valuation is one. If the valuation is greater than one the exact chi-component criterion remains usable. A class-group result needs certified class numbers or a certified eigenspace computation, not a numerical approximate residue or an unverified conditional CAS class-group output.

## 7. Handoff and limits

- New symbolic results: explicit degree-24 CM division field, its fixed degree-12 absolute subfield and quadratic tower; exact local Selmer conditions; a finite ray-class representation; exact ordinary class-group dimension identity for this actual curve. These avoid the enormous direct twisting sum and do not rely on the complex/p-adic comparison.
- New arithmetic certificate: exact integer calculations of the local images (1,-1,0) of P1,P2,P1+P2. Combined with the preceding 13-saturation certificate, this gives a nontrivial everywhere-unramified cyclic degree-13 extension over F and c>=1. The accompanying script verifies the two polynomial identities, Eisenstein conditions, good-reduction point count, exact point operations and local residues. These checks do not compute the class group itself.
- Standard references checked: the explicit descent local unramified statement (printed p.7, PDF image inspected), local Euler characteristic/Tate duality, formal group and ray class facts. No use of the recent Banwait preprint is needed for the new criterion.
- The class groups of B and F have NOT been computed. No proof that c=1, no large-curve p-adic coefficient, no new complex rank certificate or analytic rank-two infinitude, no odd-primary Sha vanishing for the large curve, no full BSD proof. No repository-wide test suite or formal proof checker was run.
- Next: use the displayed degree-24 field or its relative tower for a certified 13-primary class-group calculation. The required answer is precisely c=1 (or the sufficient relative class-number valuation one); this is a concrete independent arithmetic problem, not a computation of the entire complex L-function.
