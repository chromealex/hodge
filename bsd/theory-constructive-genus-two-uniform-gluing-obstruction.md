# BSD — a uniform genus-two obstruction for the one-quadratic branch construction

Follow-up to theory-constructive-genus-two-four-gluing-obstruction.md at 2954d9ae. We close all remaining elliptic quotient degrees simultaneously for the proposed genus-two construction with four rational branch points. The conclusion is a negative feasibility theorem in this restricted geometric setting, not a proof of BSD or of any new rank-two infinitude. No mathematical priority is asserted.

## 1. Statement and dependencies

Let N be a nonzero rational, E=E_N:y^2=x^3-N^2*x, and C/Q a smooth geometrically connected projective genus-two curve. Then
    Jac(C) Q-isogenous to E x E
implies C has at most three rational Weierstrass points.

We use the preceding two notes:
- theory-constructive-genus-two-odd-gluing-obstruction.md: the rational isogeny class of E consists of E and its three degree-two neighbors; only E has full rational 2-torsion. Every odd optimal rational elliptic quotient degree is impossible for a smooth genus-two Jacobian in this isogeny class. The centralizer on E[m] for odd m is the scalar algebra Z/m. A rational degree-two elliptic morphism is incompatible with four rational Weierstrass points.
- theory-constructive-genus-two-four-gluing-obstruction.md: for even gluing degree n, if the Jacobian has rational 2-torsion dimension at least three, both elliptic factors in the gluing must be rationally isomorphic to E. Four rational Weierstrass points imply that dimension bound. No degree-four optimal rational elliptic quotient is possible under the same hypothesis.

For the polarized quotient theorem we rechecked Franciosi–Pardini–Rollenske, (p,d)-elliptic curves of genus two, https://arxiv.org/pdf/1611.06756, Propositions 2.3–2.4 and Lemma 2.5, printed p.3 (PDF index 2 visually inspected). In the presence of a rational point on C, an elliptic quotient of its Jacobian with connected kernel gives an optimal elliptic morphism of C; the complementary elliptic subvarieties give the Frey–Kani graph of a Galois-equivariant Weil anti-isometry, with polarization pullback n times the product polarization.

For completeness, existence of a rational elliptic quotient with connected kernel follows by taking a nonzero map Jac(C)->E from the given rational isogeny and quotienting by the identity component of its kernel. The resulting elliptic curve is Q-isogenous to E. The four-rational-Weierstrass-points hypothesis provides the rational base point for Abel–Jacobi. All descent and quotient statements below are over Q unless specified otherwise.

## 2. No equivariant self anti-isometry on E[8]

Claim: for every Galois-equivariant automorphism A of E[8], det(A)=1 mod 4. In particular it cannot be a Weil anti-isometry on E[8], which would require det(A)=-1 mod 8.

The curve E_N is a quadratic twist of E_1. Indeed the isomorphism over Q(sqrt(N)) multiplies x by N and y by N*sqrt(N); its Galois conjugates differ by the central sign. Thus the Galois representations differ by scalar signs, and their matrix centralizers agree at every torsion level. Work on T_2(E_1).

Let I be the action of the CM automorphism [i] defined over Q(i). It satisfies I^2=-1, and its reduction modulo 2 is nonscalar since it exchanges the points (1,0) and (-1,0) on E_1[2] over Qbar while fixing (0,0). Hence there is a vector v with v,Iv a basis modulo 2: choose v not fixed by I. Lifting it gives a basis of the integral 2-adic Tate module. The centralizer of I over Z_2 or Z/4 is then precisely the algebra of matrices a+bI. This follows by specifying the image of the cyclic basis vector v and using commutation to determine the image of Iv.

At the good split prime 5, Frobenius F commutes with I since its action on Q(i) is trivial. Direct count gives #E_1(F_5)=8, so its characteristic polynomial has trace -2 and determinant 5. Write F=a+bI in the above integral algebra. Its trace is 2a and determinant a^2+b^2, so a=-1 and b=+/-2 (Z_2 is an integral domain). In particular
    F=-Id +/- 2I.
The possible convention of inverse Frobenius has the same centralizer, since F is invertible on the Tate module.

A matrix A on E_1[8] commuting with F therefore commutes with I modulo 4: from 2[A,I]=0 mod 8 one gets [A,I]=0 mod 4. Thus A mod 4 equals a0+b0 I. Complex conjugation C0 acts on I by C0 I C0^(-1)=-I. Since A is equivariant, its reduction commutes with C0, forcing a0+b0 I=a0-b0 I mod 4, i.e. 2b0=0 mod 4. Hence b0 is even. Invertibility forces a0 odd, because det(A mod 4)=a0^2+b0^2. Consequently
    det(A)=1 mod 4,
as claimed. No choice of integral model of complex conjugation is needed.

For any n divisible by 8 a rational anti-isometry E[n]->E[n] would restrict to a rational anti-isometry on E[8]. This can be seen in a symplectic basis over Z/n: the determinant -1 reduces to -1 modulo 8, and restriction to the subgroup killed by 8 is represented by the same reduced matrix (multiply basis vectors by n/8). This contradicts the claim. The proof does not exclude anti-isometries between two different elliptic curves, but section 1 forces both curves to be E for the application.

## 3. Remove the entire odd part of any rational self-gluing

Let n=k*m with k a power of 2 (including 1) and m odd. Let alpha be a rational self anti-isometry of E[n], with graph G in (E x E)[n]. Put G_m=G intersect (E x E)[m], G_k=G intersect (E x E)[k]. The graph splits as the direct sum of these primary parts. On E[m], alpha is scalar c by the preceding odd centralizer theorem. If m>1, c is a unit with c^2=-1 mod m.

There are integers x,y with
    x^2+y^2=m, x odd, y even, y=-c*x mod m.
Indeed the surjective ring map Z[i]->Z/m sending i to c^(-1) has a kernel ideal of index m; Euclideanity of Z[i] makes it principal. A generator x+iy has norm m, and its vanishing under the map gives the congruence. Since m is odd exactly one coordinate is odd; multiplication by a unit i if necessary makes x odd. It preserves membership in the ideal, hence the congruence. For m=1 use x=1,y=0.

Define the rational isogeny on E x E
    Psi(P,Q)=(x*P-y*Q,y*P+x*Q).
With respect to the product principal polarization lambda_0, Psi^dagger Psi=[m], so Psi has degree m^2 and Psi^*lambda_0=m*lambda_0. It kills G_m because on (P,cP) its coordinates are (x-yc)P and (y+xc)P; both coefficients vanish modulo m by c^2=-1. Since G_m has order m^2, it equals ker Psi. Thus quotienting by G_m gives exactly E x E with its product polarization after dividing the pullback scale by m.

On E[k] Psi is invertible, since its determinant in the product-coordinate algebra is m, a unit modulo k. Write A_k=alpha restricted to E[k]. The image G'_k=Psi(G_k) consists of
    ((x Id-y A_k)P,(y Id+x A_k)P).
For k>1 the first endomorphism is invertible because it reduces to Id modulo 2 (x odd,y even). The second is invertible because it reduces to A_k modulo 2. Therefore G'_k is again a graph, of
    beta=(y Id+x A_k)*(x Id-y A_k)^(-1)
on E[k]. All matrices and maps are rational in the Galois-equivariant sense. Psi multiplies the product Weil pairing at level k by m, since Psi^dagger Psi=[m]. Hence it preserves isotropy of the graph and beta is again a Weil anti-isometry. Equivalently, writing A_k as a two-by-two matrix in a symplectic basis, det(A_k)=-1 mod k and
    det(x Id-y A_k)+det(y Id+x A_k)
      =(x^2+y^2)*(1+det(A_k))=0 mod k,
so the ratio of these determinants is -1.

Let pi:E x E->J be the original polarized quotient, pi^*lambda_J=n*lambda_0. Because ker Psi=G_m, factor pi=q compose Psi. The remaining kernel is G'_k. Equality of polarization pullbacks gives
    Psi^*(q^*lambda_J)=k*m*lambda_0=Psi^*(k*lambda_0).
Pullback by an isogeny is injective on polarization homomorphisms (invert the isogeny rationally in Hom tensored with Q). Thus q^*lambda_J=k*lambda_0. We have proved an isomorphism of principally polarized quotients: the original gluing of degree n can be represented as a self-gluing of degree k alone. For k=1 it is simply a product. This is a new gluing presentation, not a claim that the original optimal map has degree k.

For k>1 each coordinate E of the second product embeds in J because a graph intersects both axes trivially. Restriction of lambda_J has degree k on each embedded E, by the pullback formula. The dual elliptic quotient has connected kernel, and composing with Abel–Jacobi gives an optimal degree-k map from C if C has a rational point. More explicitly for the inclusion j:E->J, its polarization adjoint j^dagger:J->E satisfies j^dagger j=[k]. The map j^dagger is surjective with connected kernel by duality for an embedded abelian subvariety; the pullback of the induced curve map on Picard varieties equals j. Its norm/pullback composition is multiplication by the degree of the curve map, hence that degree is k.

## 4. Uniform contradiction

Suppose now that C has four rational Weierstrass points. Take an optimal rational elliptic quotient as in section 1, with gluing degree n.
- Degree one is impossible for a smooth genus-two curve, and every odd degree is excluded by the preceding odd-gluing theorem.
- If n is even, the rational 2-torsion bound of the preceding four-gluing note forces both elliptic factors to be E. This applies to every even n.
- If 8 divides n, section 2 forbids the necessary anti-isometry.
- Otherwise the power-of-two part k of n equals 2 or 4. Section 3 gives an optimal rational elliptic quotient of degree k on the same C, preserving the canonical polarization, not merely the unpolarized isogeny class.
- Both degrees are excluded under the four-rational-Weierstrass-points hypothesis by the preceding notes.

This exhausts every positive integer degree. Thus such C does not exist. Equivalently, every smooth genus-two curve over Q whose Jacobian is Q-isogenous to E_N^2 has at most three rational Weierstrass points. The theorem does not assert that the bound of three is attained, or classify all smooth curves with fewer rational Weierstrass points.

## 5. Consequence for the rank-two twist strategy

For a rational function F(t) with genus-two smooth double cover C:s^2=F(t), two independent rational sections of the F-twist of E_N over Q(t) give two independent maps C->E_N by quadratic descent. Their induced homomorphisms Jac(C)->E_N are independent over Q, since constant anti-invariant maps give only torsion, and End_Q(E_N)=Z. In dimension two this implies Jac(C) is Q-isogenous to E_N^2: the joint homomorphism has image an abelian subvariety of E_N^2; a one-dimensional image would give a rational linear relation between the two component maps in the isogeny category. Therefore the theorem applies.

If the twist square class is a product of rational linear factors and at most one rational quadratic factor, after removing squares it has at most two nonrational geometric branch points. A genus-two double cover of P^1 has six geometric branch points including infinity when relevant. Consequently it would have at least four rational Weierstrass points, contrary to section 4. No rational parametrization with precisely these properties exists, regardless of the degrees of the elliptic maps. This closes the whole genus-two version of the proposed one-quadratic prime-value strategy, not just the previously analyzed even sextics.

It does NOT exclude higher-genus double covers with an E_N^2 factor of their Jacobian, other parameter varieties, a stronger prime-value theorem, or other methods of proving exact rank or analytic rank. It does not show that all genus-two rank-two twist families are impossible: the previously constructed families have fewer rational branch points.

## 6. Handoff and verification

- New symbolic results: no rational self anti-isometry at level 8 or any multiple of 8; removal of arbitrary odd parts of rational self-gluings with polarization preserved; uniform genus-two obstruction under the four-rational-Weierstrass-points hypothesis.
- Exact finite verification in genus-two-uniform-gluing-check.mjs: all 4,096 matrices modulo 8 for each of the 8 possible tested complex-conjugation models, with the stipulated CM relation and reduction mod 2. Each model has 32 invertible matrices commuting with Frobenius and conjugation, all with determinant 1 mod 4. Checked 65 Gaussian norm cases for odd m<=201 and 3,510 transformed graph determinant cases at k=2,4. All PASS in the JavaScript execution environment used for this session. These are finite algebra sanity checks; the proof itself covers arbitrary degree without extrapolation.
- The standalone JavaScript check is committed for reproducibility. No repository-wide test suite or formal proof checker was run. No new exact-rank specialization, analytic rank, odd-primary Sha, or general BSD proof.
- Next direction: higher genus or return to an independent arithmetic method. Do not spend further stages trying larger optimal degrees of the now-excluded genus-two one-quadratic construction. No mathematical priority claim.
