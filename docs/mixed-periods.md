# Stages 23–24: Picard–Fuchs equations and an elliptic exclusion argument

## Scope

We continue the sextic Dwork fourfold project from stage 22. At z=t^6=1331/8 and 125/27 the preceding construction gives primitive algebraic rank at least 1200. Here we derive the eight mixed period operators and give a candidate mathematical argument excluding two mixed orbits (270 dimensions) at both parameters. The resulting primitive rational Hodge rank bounds are 1200 <= rho <= 1481, conditional on review of the argument below and earlier stages. The exact ranks, algebraicity of all exceptional classes, novelty, and the general Hodge conjecture are not established.

## 1. Period equation for every mixed block

Let a=(a_i) be the representative with entries 1,...,5. Write q=sum(a_i)/6 and theta=t d/dt. Put b(n)=(a_i+n mod 6), using residues in 0,...,5. If any entry of b(n) is zero the corresponding residue is zero. Otherwise set q_n=sum(b(n))/6. Griffiths reduction at the Fermat point gives the coefficient of t^n, relative to the residue class with character b(n), as

    C_n = 6^(q_n-q) (q_n-1)! / ((q-1)! n!)
          * product_i product_(j=1)^((a_i+n-b_i(n))/6) (a_i+n-6j).

Indeed the Taylor numerator gains 6^n (q)_n/n! and the reduction has q+n-q_n steps. Each lowers the corresponding exponent by six and contributes the numerator factor divided by six times the previous pole order minus one. The factorials telescope. The surviving congruence classes have distinct residue characters; their initial coefficients are nonzero and the opposite-character pairing is nondegenerate. Consequently the scalar period space of this residue section has dimension equal to the number of valid shifts. Each congruence class of coefficients is multiplied by its own flat pairing constant.

For a valid n, q_(n+6)=q_n, so C_(n+6)/C_n equals product_i(n+a_i)/product_(j=1)^6(n+j). Let S be the set of distinct entries in a; let N be the multiset obtained by deleting one copy of each entry from a, and D={1,...,6} minus S. Cancelling common factors proves the exact period operator

    L = product_(j in D)(theta+j-6) - t^6 product_(j in N)(theta+j).

The shifts at zero are precisely 6-j for j in D, each in 0,...,5. Thus the initial coefficients satisfy the operator as well. This proves the identity at every Taylor order, not only the 120 tested orders. The dimension equals the order of the operator, so these periods span its solution space; analytic continuation extends the assertion off the singular locus.

In z=t^6 this is the generalized hypergeometric operator with upper parameters N/6 and lower parameters (D minus {6})/6.

| Representative | Blocks | Upper parameters (numerators /6) | Lower parameters (numerators /6) |
|---|---:|---|---|
| (1,1,1,1,1,1) | 1 | 1,1,1,1,1 | 2,3,4,5 |
| (1,1,1,1,3,5) | 30 | 1,1,1 | 2,4 |
| (1,1,1,1,4,4) | 15 | 1,1,1,4 | 2,3,5 |
| (1,1,1,2,2,5) | 120 | 1,1,2 | 3,4 |
| (1,1,1,2,3,4) | 240 | 1,1 | 5 |
| (1,1,1,3,3,3) | 20 | 1,1,3,3 | 2,4,5 |
| (1,1,2,2,3,3) | 90 | 1,2,3 | 4,5 |
| (1,2,2,2,2,3) | 30 | 2,2,2 | 4,5 |

Three full third-order equations are symmetric squares of Gauss equations with (a,b;c)=(1/12,1/12;2/3), (1/12,1/4;5/6), and (1/6,1/6;5/6), for the 30,90,30 block orbits represented respectively by (1,1,1,1,3,5), (1,1,2,2,3,3), (1,2,2,2,2,3). The 240-block orbit (1,1,1,2,3,4) is directly the Gauss equation with (1/6,1/6;5/6). The code verifies the full symmetric-square operator: for y''+p y'+q y=0 the products satisfy

    w'''+3p w''+(p'+4q+2p^2) w'+(2q'+4pq) w=0.

This is stronger than comparing one analytic solution via Clausen's formula (DLMF 16.12.2, https://dlmf.nist.gov/16.12.E2). No elliptic comparison is asserted here for the 90-block symmetric square.

## 2. Exact comparisons with elliptic periods

For E_k: y^2=x^3+3kx+2k, let P=x^3+3kx+2k and omega=dx/y. Its j invariant is 1728k/(k+1). The periods satisfy y''+p(k)y'+q(k)y=0 with

    p(k)=(2k+1)/(k(k+1)),
    q(k)=(27k-4)/(144k^2(k+1)).

To check this directly, differentiation in k gives omega'=-P_k dx/(2y^3), omega''=3P_k^2 dx/(4y^5). The code supplies a polynomial R in x with rational k coefficients such that omega''+p omega'+q omega=d_x(R/y^3), verified after clearing the denominator y^5. Since j is nonconstant, the two independent elliptic periods span this order-two solution space.

For any second-order equation define its projective normal form I=q-p'/2-p^2/4. Under a variable change k=f(u), I transforms as I(f(u)) f'(u)^2+Schwarzian(f,u)/2. Direct rational identities give:

- The Gauss equation (1/12,1/12;2/3) agrees projectively with E_k under k=z/(1-z); hence j=1728z. In particular at the two special parameters j=287496 and 8000, consistent with the previously found additional rank on the first 30-block orbit.
- For (1/6,1/6;5/6) introduce h with z=(h+27)^2/(108h). Its projective normal form agrees with E_k for j=(h+27)(h+243)^3/h^3, k=j/(1728-j). The code verifies the rational normal forms on this common h-line exactly.

The projective comparisons are ordinary solution-space comparisons up to a common nonzero algebraic scalar on a further finite cover. Indeed the first derivative coefficients of the Gauss equations have rational residues and only simple poles, and the elliptic p(k)=1/k+1/(k+1) has the same property. Under a rational change of variable the first derivative coefficient becomes p(f)f'-f''/f', also a logarithmic derivative with rational residues. The gauge relating two equations with the same projective normal form is the exponential of half the integral of the difference of these coefficients, and is thus algebraic. Removing the finitely many singular or ramified points and taking a finite algebraic cover makes that gauge single-valued and nonzero. Taking products yields the analogous statement for the symmetric-square operators.

## 3. Rational structure: a necessary condition, not an algebraic correspondence

A complex differential equation comparison alone is insufficient to exclude rational Hodge classes. The following descent argument is essential.

For the two orbits represented by B=(1,1,1,2,3,4) and C=(1,2,2,2,2,3), let K0=Q(zeta_6). The product-one diagonal group is constant on the t-line. Its eigenspaces on primitive homology/cohomology are defined over K0, using the character idempotents. Every rational class projects to a K0-vector in each eigenspace. The F^3 generator in the representative cohomology block is the pole-two residue with character B or C (both sum to 12). Its period functions on the dual K0 homology block give a faithful realization of that local system in the scalar solutions from section 1.

On the common finite cover of the parameter curve, the complex period solution space is identified, up to the single-valued gauge, with the solution space of the rank-two elliptic homology local system for B, or its symmetric square for C. The elliptic homology local system is defined over Q. Its monodromy is Zariski dense in SL2: after finite base change, the nonconstant elliptic family becomes a Legendre family via its level-two structure and a possible quadratic twist. The nonconstant algebraic map to the Legendre parameter line is finite over a smaller open set; its induced monodromy contains a finite-index subgroup of the Legendre monodromy. Further finite covers and removal of finitely many points preserve Zariski density. Both the standard and the symmetric-square representations are therefore absolutely irreducible.

The intertwiner space between the two K0 representations is the kernel of linear equations over K0 (one for each generator of the common fundamental group). Extension to C commutes with this kernel, and by absolute irreducibility its complex dimension is one. Hence there exists a K0-linear nonzero intertwiner, necessarily an isomorphism, and the actual complex solution-space comparison differs from it only by an overall scalar. In particular the solution comparison preserves the K0 structures up to that scalar. This is a local-system argument; it does not assert existence of an algebraic correspondence or require one.

A rational primitive (2,2) class pairs to zero with every F^3 residue. For a projected nonzero K0-vector in the dual block B, this would give, after dividing the common nonzero scalar and an elliptic period, a relation u+v tau=0, with u,v in K0 not both zero. For C it gives a relation u+v tau+w tau^2=0, with u,v,w in K0 not all zero. Here tau is the ratio of two elliptic periods in an integral symplectic basis, chosen in the upper half plane. Nonzero classes in the rational conjugate pair have nonzero projection to the representative dual block because conjugation exchanges the two components (the character is nonreal); the other permutations are equivalent. Thus a nonzero rational Hodge component forces tau algebraic. Schneider's theorem states that algebraic tau with algebraic j(tau) must be imaginary quadratic. For these algebraic parameters the elliptic j is algebraic, so the necessary condition is complex multiplication (CM). A non-CM elliptic curve excludes the corresponding rational Hodge contributions altogether.

This argument only uses a necessary condition and does not infer a rational Hodge class, much less an algebraic cycle, from a CM period comparison. It must be reviewed independently, in particular the local-system descent and the comparison of the period functional. Reference for Schneider: M. Waldschmidt, Elliptic functions and transcendence, Corollary 174, https://webusers.imj-prg.fr/~michel.waldschmidt/articles/pdf/IMPA2010.pdf.

## 4. Non-CM certificates at the two special fibers

For both special z, the quadratic h^2+(54-108z)h+729 is irreducible over Q; its roots are conjugate. For each value, take two simple roots modulo the indicated distinct primes. The roots lift to degree-one places, and the displayed elliptic model has good reduction because p>3 and j is neither 0 nor 1728 modulo p. Direct Legendre-symbol point counts give:

| z | p | h mod p | j mod p | #E(F_p) | Frobenius trace | squarefree part of trace^2-4p |
|---|---:|---:|---:|---:|---:|---:|
| 1331/8 | 17 | 9 | 10 | 12 | 6 | -2 |
| 1331/8 | 29 | 17 | 6 | 36 | -6 | -5 |
| 125/27 | 13 | 6 | 7 | 10 | 4 | -1 |
| 125/27 | 31 | 18 | 17 | 40 | -8 | -15 |

All four reductions are ordinary. For a CM elliptic curve over a number field, specialization at any ordinary good-reduction prime embeds its geometric endomorphism algebra into the imaginary quadratic geometric endomorphism algebra of the reduction (after passing to an extension where all endomorphisms are defined). Both are quadratic fields, hence must coincide. The ordinary finite-field field is Q(sqrt(trace^2-4p)). For each z the two fields are different, so the elliptic curve over Q(h) cannot have CM. Its conjugate curve cannot have CM either.

The result excludes the 240 and 30 block orbits above, with maximum extra ranks 240 and 30 respectively, at both parameters. Non-CM is proved by exact finite-field arithmetic; exclusion of rational Hodge directions additionally depends on section 3.

## 5. Conditional bounds and remaining problem

Using the previous algebraic lower bound 1200 (1170 persistent plus the first mixed 30-block orbit), the remaining five mixed orbits have capacities 1,30,120,40,90, totaling 281. Subject to review of the preceding arguments,

    1200 <= rho_prim <= 1481

on either of the two special fibers, and the necessary symmetry constraint becomes

    rho_prim = 1200 + e + 15b + 120c + 20f + 90g,

where e,c,g range over 0,1 and b,f over 0,1,2. Exact enumeration gives 66 distinct possibilities, not a realization theorem. Include one additional dimension for the ambient class h^2.

The other five mixed orbit ranks are not determined. The rank-five invariant block and the remaining non-elliptic or higher-rank cases are the next targets. An algebraic upper bound or a complex period computation is not by itself a proof of rational Hodge rank; we use the rational descent above explicitly. No general Hodge conjecture proof, external review, or priority claim.

## Reproduce

    python3 mixed_periods.py
    python3 -m unittest discover -s tests -p test_mixed_periods.py -v

The executable verifies exact arithmetic, not the transcendence theorem or all geometric arguments.
