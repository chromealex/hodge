# BSD theory stage 18 — Atkin–Lehner quotient trace sieve, with its exact limitations

## Scope and outcome

Continue theory-stage17.md on the previously solved E_34 control at p=5, ell=19. Let K=Q(i), F=K(sqrt(34)), D_1=X_0(32) with equation Y^2=X^3+4X, X=X_0(608), and d_1,d_2:X->D_1 the forgetting and quotienting degeneracy maps. Let J denote the twist of J_X by 34 when discussing the rational Mordell–Weil image of stage 15. We examine degree-two divisors pulled back from Atkin–Lehner quotients. The aim is to find nonzero residues in both sign components of the degeneracy image.

Actual results: exact descriptions of the sign images; quotient genera 37 and 31 for w_19 and w_608; a self-contained reconstruction modulo 29 and 89 of the classical modular polynomial Phi_19 from its q-series; an exhaustive necessary-condition sieve on all 8800 points of D_1 over the two quadratic residue fields. The sieve checks six j-invariants along the complete 32-isogeny chain. It removes some spurious candidates, but all five residue classes in the local trace quotients survive. No rational point on either quotient with the desired nonzero trace has been constructed. We do not claim global saturation or nonsaturation of the Jacobian image, an additional rank equality, or a proof of BSD.

Sources checked:
- Ye Tian, Congruent numbers and Heegner points, Cambridge J. Math. 2 (2014), Proposition 2.1 and its proof, https://archive.ymsc.tsinghua.edu.cn/pacm_download/232/8762-35_Ye_Tian_Congruent_Numbers_and_Heegner_Points.pdf . The model, eight cusps and action w_32(R)=(2,4)-R are used here.
- Leonardo Colo, PhD thesis, appendix A, printed pp. 236–239, https://www.leonardocolo.com/documents/thesis/PhD_Thesis.pdf . PDF indices 253–256 were visually checked this stage; they give both degree-two forgetting/quotienting maps at levels 32,16,8 and Fricke compatibility. Use the actual generalized equation and its change of coordinates, rather than the other scaled Weierstrass equation in the text.
- Andrew Sutherland, On the evaluation of modular polynomials, https://mathweb.ucsd.edu/~kedlaya/ants10/sutherland/paper.pdf , for the standard defining properties of the classical modular polynomial. Also the structural coefficient formula in https://homes.esat.kuleuven.be/~fvercaut/papers/SEA.pdf . The finite-field polynomial reconstruction below is independently specified and executed.
- Standard Fricke fixed-point class number formula, also stated in Colo, thesis, Theorem 2.49 (printed p.60): for N>5 and N not congruent to -1 mod 4, the number of fixed points of w_N on X_0(N) is the class number h(-4N). See also https://mat.uab.cat/~francesc/xzeroquotientgeneral.pdf for quotient genera via Riemann–Hurwitz. The class number in this stage is computed by reduced binary quadratic forms.

## 1. Which sign can a quotient contribute?

On the base elliptic curve put C=(2,4), the cusp 0 of order 4. The involution w_32 on D_1 is R->C-R. The modular interpretation gives

    (d_1,d_2) w_19 = (d_2,d_1),
    (d_1,d_2) w_32 = (w_32 d_1,w_32 d_2),
    w_608 = w_19 w_32.

For degree-zero divisors the translations by C disappear. On the pushforward beta=(d_1*,d_2*) the three involutions thus act by S,-I,-S respectively, where S swaps the two coordinates. This is an exact equality on Jacobians, not merely an eigenspace calculation up to isogeny.

For q_w:X->X/<w>, a degree-zero divisor pulled back from the quotient is w-invariant. Its image under beta is therefore diagonal (T,T) for w_19, anti-diagonal (T,-T) for w_608, and killed by 2 for w_32. At p=5 the last image vanishes. In fact for the Jacobian homomorphism beta q_w^* in the last case, the image of the connected domain is connected and killed by 2, hence zero. These statements descend to the twist by applying the anti-trace for F/K, and hold in its 5-adic completion. A point on either useful quotient may supply only its own sign; the stage-15 target requires both signs.

For a geometric point x on X, write R=d_1(x), R'=d_2(x). The pullback of a quotient point consists of x+w(x), including multiplicity two at a ramified fixed point. Its pushforward to the first coordinate, up to subtracting the degree at an origin, is
    R+R' for w_19,
    R+C-R' for w_608.
If x and w(x) are exchanged by an element of Galois, this is a trace of R. The second coordinate agrees with the first in the plus case and is its negative up to a torsion translation in the minus case. Subtract the pullback of the quotient image of a rational cusp to obtain an actual degree-zero divisor; the resulting constant cusp terms have order a power of 2 in D_1 and do not change the mod-5 trace. These observations give a concrete test for a new rational divisor, rather than assuming it exists.

## 2. The quotient genera are high

The genus of X is 73, computed in stage 14. The involution w_19 has no fixed points in characteristic zero. It exchanges distinct cusps: the denominator-divisor of a cusp of level 608 either contains 19 or not, and w_19 switches this alternative. A noncuspidal fixed point would be fixed in the upper half plane by a matrix of determinant 19 of the form

    [[19 a,b],[608 c,19 d]].

Its trace is a multiple of 19 with absolute value strictly below 2 sqrt(19), so is zero. Then d=-a and the determinant equation becomes -19 a^2-32 b c=1. This is impossible modulo 8, since it forces a^2=5 mod 8. The argument includes the elliptic-point possibilities; a matrix representative of the fixed point is obtained by composing with Gamma_0(608), which retains the indicated form. Hence Riemann–Hurwitz gives genus (73+1)/2=37.

For w_608 the Fricke fixed-point formula gives h(-2432). The reduced primitive positive definite forms (a,b,c) of discriminant -2432 are enumerated by 1<=a<=sqrt(2432/3), -a<=b<=a<=c, with b>=0 on the boundaries |b|=a or a=c, c=(b^2+2432)/(4a), and gcd(a,b,c)=1. Exactly 24 are found, saved in the supplementary report. Thus the quotient genus is (148-24)/4=31. Faltings' theorem makes the rational points over F finite on both quotients, but does not enumerate them or furnish any effective list here. We have not computed equations for their canonical models.

## 3. Exact reconstruction of Phi_19 over the two residue fields

For r=29 and 89 work modulo r, with a formal variable q. Compute the coefficients of J(q)=q*j(q) through degree 404 by
    E_4(q)=1+240 sum_(d>=1) d^3 q^d/(1-q^d),
    D(q)=prod_(d>=1)(1-q^d)^24,
    J(q)=E_4(q)^3 / D(q).
All arithmetic is truncated polynomial arithmetic over F_r, with D(0)=1 allowing exact series division. The code checks the first three coefficients 1,744,196884. It also constructs J(q^19).

The standard form of the classical polynomial at prime ell=19 is X^20+Y^20 plus a symmetric linear combination of X^a Y^b with 0<=a,b<=19. (This follows also from symmetry and monicity in both variables.) For a<=b the symmetric basis element has leading pole order a+19b when evaluated at X=j(q), Y=j(q^19). These orders are distinct for all the 210 basis elements: a collision would require the first exponents to differ by 19, forcing a=0 and a'=19, incompatible with a'<=b'<=18 in the required collision. The term Y^20 has pole order 380. Consequently the coefficients are uniquely determined by triangular cancellation in decreasing pole order, with no division by a nonunit and no interpolation hypothesis. The actual classical polynomial exists with these defining properties, so this procedure recovers its reduction. Multiply the evaluated expression by q^380 and check that all coefficients up to degree 404 vanish, including the 24 positive-power coefficients beyond the principal part and constant. We do not infer the modular-polynomial characterization from finitely many checks alone; uniqueness in the standard symmetric coefficient box and existence of the classical polynomial are the reasons the reconstruction is exact.

The two polynomial reductions contain 351 and 391 nonzero monomials respectively, with their coefficients saved. This is a new exact polynomial computation, not a call to a database of approximate modular polynomials. It supplies the necessary condition Phi_19(j(A),j(A'))=0 for cyclic 19-isogenies between the underlying elliptic moduli objects in characteristic r !=19.

## 4. Strengthen from one j-invariant to the entire level-32 chain

A point R=(X,Y) on D_1 encodes a chain of five cyclic two-isogenies. Put
    t0=Y/X-2, t1=X-2,
    A(t)=t^2/(t+2), B(t)=t(t+4),
    C8(u)=u^2/(u+4),
    J4(v)=(v^2+256v+4096)^3/(v^4(v+16)).
These are the two maps from level 32 to 16, the two maps from 16 to 8, the first map from 8 to 4, and the j-map at 4 in the cited coordinates. The first three j-invariants of the chain are
    J4(C8(A(t0))), J4(C8(A(t1))), J4(C8(B(t1))).
Indeed the second map at each level replaces the modular parameter tau by 2 tau, so these are j(tau),j(2 tau),j(4 tau). Apply the same three maps to w_32(R)=C-R and reverse their order to obtain the last three j-invariants. Fricke reverses the chain, so the resulting list j_k(R), k=0,...,5, corresponds to the six successive elliptic moduli objects.

If R,R' are the two degeneracy images of an actual point on X, the 19-isogeny commutes with the 2-power chains, because the two cyclic subgroup orders are coprime. In particular
    Phi_19(j_k(R),j_k(R'))=0 for every k.
This condition is necessary, NOT sufficient in general. It may be satisfied by different incompatible 19-isogenies at different steps, particularly at supersingular or extra-automorphism j-values. The code conservatively retains candidates when the coordinate formulas have poles. It does not construct an isogeny, verify compatibility of its kernel at all six positions, or claim to enumerate the actual rational points of either quotient.

## 5. Exhaustive local candidate sieve

The primes 29 and 89 split completely in F. At either, let Fr denote the residue Frobenius. A rational point of an Atkin–Lehner quotient lifts in the geometric double fiber to either a rational point of X or a pair x,w(x) interchanged by Fr. (A fixed/ramified point rational over the residue field is included in the former.) By stage 17 and a fresh verification, no rational noncuspidal point of X can reduce above any noncuspidal point of D_1(F_r): all 32 such points at r=29 and all 72 at r=89 give a 20-cycle on their 19-subgroups. The eight remaining base points are checked to be exactly the kernel of (1+i)^3, hence the eight cusps by Tian's proposition. The first and second degeneracy maps send cusps to cusps; rational lifts of this type give traces of 2-power torsion only. No special CM points are silently discarded.

For the other case put R=d_1(x) over F_(r^2). If Fr(x)=w_19(x), then R'=Fr(R); if Fr(x)=w_608(x), then R'=w_32(Fr(R)). In either case the first coordinate of the pullback divisor is the trace R+Fr(R), with the corresponding sign in the second coordinate, up to the rational cusp reference terms described in §1. The code checks the six necessary modular equations for these pairs.

Represent F_(r^2) as F_r[t]/(t^2-ns), with ns=2 at 29 and ns=3 at 89, checked nonsquare. Enumerate all points on D_1 over the extension, by lists of square residues in that field. Use the explicit elliptic group law to calculate traces, verify they are rational over F_r, and compute the finite quotient D_1(F_r)/5D_1(F_r). The code checks the involution w_32 squares to the identity at every extension-field point. The count of base points and all rational cusp/fiber conditions are independently rechecked in the supplementary runner.

Executed counts:

| r | #D_1(F_(r^2)) | #D_1(F_r) | quotient | exceptions retained | pass first j-pair | pass all six pairs | nonzero mod-5 traces among retained points |
|---:|---:|---:|---|---:|---:|---:|---:|
|29|800|40|w19|8|112|112|96|
|29|800|40|w608|8|128|128|112|
|89|8000|80|w19|8|544|400|240|
|89|8000|80|w608|8|508|484|256|

Counts are of candidate base points R, not of distinct quotient points or isogenies. Exception counts are disjoint from passed regular points. The report also includes the distinct possible trace points and illustrative retained candidates. In total 8800 extension-field points were enumerated; each was tested for both involutions. The improved necessary sieve removes 144 regular w19 candidates and 24 regular w608 candidates at r=89 beyond the single equation. It removes none at r=29. Nothing is inferred about the distribution of true global points from these counts.

## 6. The sieve does not decide the required global comparison

At both primes the quotient D_1(F_r)/5D_1(F_r) is cyclic of order 5. For each of the two signs, the retained trace points cover ALL FIVE classes, and their pairwise differences also cover all five. The half-target (4,4) in the basis of f(P),f(Q) from stage 15 has nonzero reduction (in the chosen finite quotient coordinate its residue is 1 at each prime). It is not excluded by the relaxed trace sieve. Taking the anti-trace for F/K can only be constrained by the difference of the possible reductions, which here yields no further restriction. We do not claim that every class is realized by a genuine quotient point even locally; the computed sets are overestimates from necessary conditions. Nor does local survival imply existence of an F-rational quotient point or a rational divisor class with the desired global pushforward.

Thus the stage-17 obstruction to lifting an individual nonzero base class is not enough to rule out the different degree-two quotient mechanism. The present actual computation fails to settle that mechanism. The group-theoretic sign decomposition is exact; the polynomial and finite-field candidate calculations are exact; the global existence problem is unresolved. The large genus makes a naive low-degree rational parametrization unavailable. It is not legitimate to report a new rational divisor merely because a candidate satisfies six modular equations.

## 7. Executed artifacts and next decision

The following files contain the actual finite computations:
    theory-stage18-check.mjs
    theory-stage18-results.json
    theory-stage18-verify.mjs
    theory-stage18-verify.json

The verifier re-executed the main runner from the uploaded source in isolated JavaScript and checked exact equality of the full JSON report, then computed the reduced forms, cusp tests, and all trace residue sets. All assertions passed. Replay commands:
    node bsd/theory-stage18-check.mjs
    node bsd/theory-stage18-verify.mjs
The standalone Node filesystem CLI was assembled from executed functions, not separately run on the user's Mac. Some helpers are inherited from stage 16. No actual Mordell–Weil image on the 73-dimensional twist, rational points on the genus-37/31 quotients beyond the evident cusps, or global Kummer equality have been computed. No machine-formalized proof or originality claim is made.

A possible next computation is the genuinely compatible 19-isogeny of the complete cyclic-32 structures over the quadratic residue fields (rather than the relaxed independent modular equations), followed by an arithmetic method for rational points or rational divisor classes on the quotient Jacobians. But even a successful local sieve or a new divisor on this already solved control would not address the critical retraction loss of stage 14 or give the second rational point on an unknown-rank curve. Therefore further control computations should be undertaken only with a specific argument for how they could contribute to the general rational-origin theorem. Otherwise pivot back to that missing arithmetic statement, not indefinite refinement of a solved example.

General BSD remains open. No theoretical completion percentage is assigned.
