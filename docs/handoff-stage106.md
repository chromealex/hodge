# HODGE — stages 105–106: independent scalar period identities and rational comparison audit

Base: 0539275e47928c220e128988590ef64ca0a459ce.

Scope: this stage closes the outstanding symbolic replay of the noninvariant scalar differential transformations in stages 23–26, and checks explicitly the change of variable for the invariant fifth-order system used in the monodromy proof. It is an audit of finite algebraic identities and the stated comparison argument, not a new special-value theorem. In particular it does not determine the ordinary rational Hodge rank of the invariant block at either test parameter.

## 1. Stage 105: residue operators and full symmetric squares

For a valid sextic residue tuple a=(a_i), let theta_t=t d/dt, and b_i(n) be the residues of a_i+n modulo six in {0,...,5}. The earlier Griffiths reduction argument gives zero when any b_i(n)=0; for valid shifts the coefficient C_n satisfies

    C_(n+6)/C_n = product_i(n+a_i)/product_(j=1)^6(n+j).

This follows directly by comparing the residue reduction products at n and n+6: b_i is unchanged, so each product gains the factor n+a_i and the factorial denominator gains the six consecutive factors. The pole-order factors are unchanged. The nonzero initial terms n in {0,...,5} come from distinct Fermat character residues. They satisfy the indicial equation and their independence follows from the Fermat decomposition and the nondegenerate pairing. Thus the recurrence applies to every period coefficient, not just finitely many Taylor terms. This step uses the earlier identification of Griffiths residues and the flat Taylor expansion; it is not asserted as a theorem proved by the executable.

Let N be the multiset of repeated entries after deleting one copy of each distinct a_i; let D be the complement of the distinct entries in {1,...,6}. Cancel the common factors in the recurrence. With z=t^6 and theta_z=z d/dz, the scalar operator is

    product_(j in D) (theta_z+(j-6)/6)
      - z product_(j in N) (theta_z+j/6).

The new dependency-free implementation generates all eight (N,D) pairs from the character tuples, verifies them against the historical parameter list, and expands the full ordinary-derivative operator in Q(z), by the Leibniz rule. Polynomial coefficients and rational-function numerators/denominators are BigInt, with exact primitive-polynomial gcd cancellation. There are no floating-point evaluations or finite Taylor fits.

For the three rank-three blocks, the proof independently acts with the entire residue operator on the product jets (u v, u'v+uv', u'v') of two solutions of the relevant second-order Gauss equation. For p,q the coefficients of y''+p y'+q y=0, their derivative connection is

    [  0    1     0 ]
    [ -2q  -p     2 ]
    [  0   -q   -2p ].

The code computes the successive derivative rows by the product rule and verifies that the full third-order residue operator annihilates each of the three jet components identically. Since products of two independent Gauss solutions span their three-dimensional symmetric square, this is a full operator comparison, not a comparison of one local solution.

Verified cases (a,b;c):

| character | Gauss parameters | identity |
|---|---|---|
| 111135 | (1/12,1/12;2/3) | symmetric square |
| 122223 | (1/6,1/6;5/6) | symmetric square |
| 112233 | (1/12,1/4;5/6) | symmetric square |
| 111234 | (1/6,1/6;5/6) | rank two directly |

The last comparison uses equality of all ordinary-derivative coefficients. These are exact identities over Q(z). The rank-two block 111234 is already excluded independently by stage 104; the rank-three blocks 122223 and 112233 are the comparisons still needed for the rank accounting.

### Invariant coordinate convention

For 111111 the operator at the Fermat end z=0 is

    product_(j=2)^6 (theta_z+(j-6)/6) - z*(theta_z+1/6)^5.

Put x=1/z and y(z)=z^(-1/6) v(x). Conjugating theta_z gives -theta_x-1/6, so the first product becomes -product_(j=1)^5 (theta_x+j/6) and the second term becomes +z theta_x^5. Dividing by z gives

    theta_x^5 - x product_(j=1)^5 (theta_x+j/6).

This explicitly reconciles the two operator conventions in the historical residue and monodromy notes. The exponent tuples were checked by the new script. On the finite cover making the scalar gauge single-valued, this is the rank-five hypergeometric system with numerator parameters 1/6,...,5/6 and denominator parameters all one (including the implicit theta). Finite covers do not change connected geometric monodromy. Together with the earlier residue cyclicity and stage-100 Lie rank, this explains why the companion-matrix calculation pertains to the invariant geometric variation. No fixed-fiber Betti/arithmetic comparison is inferred.

## 2. Stage 106: independently derive the elliptic equation

Consider E_k: Y^2=P(X,k)=X^3+3kX+2k. Its invariant is j=1728k/(1+k), by the elementary Weierstrass formula. Write omega=dX/Y. Differentiating twice in k and putting all terms over Y^5, seek a relation

    (d_k^2 + p(k) d_k + q(k)) omega = d_X(R(X,k)/Y^3)

with R of degree at most four in X. Equating the seven X coefficients gives the equation

    (3/4) P_k^2 - (p/2) P_k P + q P^2
       - R_X P + (3/2) R P_X = 0.

Instead of inserting the previous answer for p,q,R, the new implementation constructs this seven-by-seven linear system over Q(k) and solves it exactly by rational-function Gaussian elimination. All seven pivots are nonzero and the substituted solution has zero residual in every coefficient. It recovers

    p(k)=(2k+1)/(k(k+1)),
    q(k)=(27k-4)/(144 k^2(k+1)),

and the polynomial R reported in stage 24. This proves the differential identity for the actual elliptic differential; integration over flat cycles gives the Picard-Fuchs equation. Nonconstant j and the usual Legendre monodromy argument imply that the two independent elliptic periods span its solution space.

## 3. Full pullback and gauge identities

For a second-order monic operator y''+p y'+q y=0 and a nonconstant rational map f(u), the pulled-back coefficients are

    P = p(f) f' - f''/f',
    Q = q(f) (f')^2.

If source coefficients are p_s,q_s and target coefficients are P,Q, set l=(p_s-P)/2. The substitution y_target=g y_source with g'/g=l identifies both solution spaces exactly when

    q_s = l' + l^2 + P*l + Q.

The script verifies this entire rational identity for each of the following three comparisons. This is equivalent to the Schwarzian/projective-normal-form comparison, but uses ordinary operators and explicit logarithmic gauges rather than the historical normal-form routine.

1. For the Gauss system (1/12,1/12;2/3), compare the elliptic family by k=z/(1-z), j=1728z. The gauge logarithmic derivative is (z+2)/(12 z(z-1)), and one may take

       g=z^(-1/6) (z-1)^(1/4).

2. For the Gauss system (1/6,1/6;5/6), pull back by z=(h+27)^2/(108h) and compare with the elliptic family through j=(h+27)(h+243)^3/h^3 and k=j/(1728-j). The logarithmic derivative recovered by exact calculation is that of

       g=h^(-1/6) (h+27)^(-1/6) (h+243)^(-1/2)
          (h^2-486h-19683)^(1/2).

   The displayed factors give rational logarithmic derivatives, with no arbitrary transcendental gauge. As a separate exact polynomial check, j-1728=(h^2-486h-19683)^2/h^3. At the two test parameters, h is nonzero and z is neither 0 nor 1; j is neither 0 nor 1728 by the ordinary reduction witnesses from stage 102. Thus all these factors are nonzero at the target fibers. The map z(h) is unramified there since its only finite nonzero critical points are h=+/-27.

3. For the Shimura comparison, pull back Gauss (1/24,5/24;3/4) by s=-(z-1)^2/(4z) and compare with Gauss (1/12,1/4;5/6). The logarithmic derivative is 1/(24z); an explicit gauge is

       g=z^(1/24).

   Both test parameters are regular, nonzero and distinct from +/-1. The target values are away from the three orbifold singularities of the uniformizing equation.

All gauges are algebraic and become single-valued nonzero functions on a finite etale cover after removing their finite zero/pole and ramification sets. Multiplicative nonzero constants do not affect period relations. In particular no transcendental connection constant is assumed rational. The three ordinary pullback identities passed in the same execution as the full symmetric-square checks. The first two explicit gauge decompositions and the j-1728 factorization were additionally checked by exact polynomial cross-multiplication. The explicit gauges sharpen the earlier finite-character argument: the scalar ambiguities in these equations can be removed on a finite cover directly.

## 4. Rational structure and consequences

A differential-system identification over C alone is not a rational Hodge comparison. The following retains the precise historical descent arguments.

For 111234 and 122223 the relevant primitive character system is over K=Q(zeta_6). After the above finite covers the elliptic homology system (or its symmetric square) is absolutely irreducible: a nonconstant algebraic family becomes Legendre up to finite level cover and twist, and its monodromy is dense in SL2. Its scalar solution space has been matched with the faithful residue period realization. The one-dimensional complex Hom space is the base change of the K-linear Hom space, because the intertwining equations have coefficients in K. Thus the complex comparison differs by a scalar from a K-linear comparison. A nonzero rational Hodge contribution therefore implies a nonzero polynomial relation of degree at most two in the elliptic period ratio tau with algebraic coefficients. This implies algebraicity of tau, hence CM by Schneider's theorem. The independently replayed ordinary reduction fields at stage 102 exclude CM on both branches at both parameters. This justifies the exclusion of the 30-direction orbit 122223 given the residue realization and the standard theorem. No sufficiency of this CM condition is asserted for those two blocks.

For 112233, the rational rank-three eigensystem from the conjugate character pair described in stage 26 compares with the rational trace-zero quaternion adjoint system. The full scalar symmetric-square and uniformizing pullback identities have now been independently replayed; the primary uniformization, rational CM coordinate classification and fixed-point witness are the external inputs previously checked in stage 102. Rational descent uses absolute irreducibility of the adjoint of a Zariski-dense Fuchsian lattice and the one-dimensional space of intertwiners. The period functional is proportional to tr(v N(w)); its annihilator contains a nonzero rational trace-zero quaternion iff the point is CM, as reviewed at stage 102. Therefore the 90-block contribution is zero at 1331/8 and 90 at 125/27, conditional on the stated geometric residue realization and the referenced uniformization and classification. This is a rank statement; algebraic representatives follow from the noninvariant Chow-support argument, not from the scalar equation alone.

The audit does not independently prove Schneider's theorem, the quaternionic uniformization theorem, or the foundational Hodge and Chow theorems; it also does not replace independent expert review. No external source was newly inspected during this symbolic replay: the relevant references and previously checked primary-source passages remain in docs/mixed-periods.md, docs/shimura-blocks.md, and docs/handoff-stage102.md. There is no new rational or motivated comparison for the invariant spin model in this stage.

## 5. Consolidated rank account and remaining gap

Combining the reviewed geometric noninvariant Chow-support proof, the finite arithmetic audits (98,100,102,104), and the scalar and rational comparisons above gives the same primitive rank account as before:

| z | algebraic rank | rational Hodge rank |
|---|---:|---|
| 1331/8 | 1200 | 1200 or 1201 |
| 125/27 | 1290 | 1290 or 1291 |

These are the consequences of the recorded proof chain with its geometric and external theorem inputs; they remain subject to independent review. The new stage independently checks the remaining scalar identities in that rank chain, not every historical premise or a full machine-formalized proof. The ambient h^2 adds one dimension. The arithmetic obstruction in the invariant block excludes algebraic classes but does not exclude ordinary rational Hodge classes there. That distinction is the only possible rank discrepancy on these fibers under the reviewed noninvariant argument.

Execution: the same new JS audit function committed in audit/stage106-period-operators.mjs was executed in the JavaScript tool runtime, status PASS. An initial coefficient-array packing error in the elliptic linear solve was fixed before the successful run. No full checkout, historical test suite or remote CI run is claimed. Run from repository root:

    node audit/stage106-period-operators.mjs

This concludes the planned independent finite symbolic/arithmetic replay for the two-fiber noninvariant rank account. The next meaningful task is not another finite-height calculation or another equivalent criterion, but a justified pointwise Betti-Hodge theorem: exclude or construct the invariant rational Hodge vector at either given algebraic parameter. The present work does not solve that problem or the general Hodge conjecture. The proposed spin geometric and motivated comparisons require separate review if used in that further proof.

Files: audit/stage106-period-operators.mjs, this handoff, README. No claim of priority or an external referee report.
