# HODGE — stages 183–184: higher cancellation and exact radii of the full proposed rational relation

Base: dfdf9e3f1f05b7c97d205805f21278c1ed392926 (stage 182).

Scope. Close the higher-cancellation gap in the p-adic Taylor radius analysis of the explicit two-branch quadratic functions. For every rational pair in the proposed Hodge relation (except the irrelevant zero pair at the ternary place), prove the exact radius of the full linear combination. The proof uses fixed low-order congruences on infinite subsequences, not a search over possible rational coefficients. It does NOT prove that a complex relation specializes to a p-adic relation, or rule out p-adic continuation in another sense. Neither ordinary invariant Hodge rank is determined.

## 1. Notation and modular substitution

Use the definitions and exact factorial/digit formulas of stages 180–182. At z=1331/8 use p=2,d=101,lambda=6; at z=125/27 use p=3,d=5,lambda=3. In the scaled variable s=p^lambda*t/a_+, write eta=a_-/a_+. Its residue has exact order d in every completion of the coefficient field above p. For the unit-numerator indices put H_(j,n)=p^(lambda*n) h_(j,n), and let L_j(w)=sum H_(j,n)w^n. They are p-integral. The scaled branches are

    U_j = L_j(psi(p^lambda*t)/p^lambda),
    V_j = L_j(psi(p^lambda*eta*t)/p^lambda),
    psi(w)=1-(1-w)^d.

Since psi has integer coefficients, the arguments reduce to d*t and d*eta*t modulo p^lambda. Therefore through modulus 4 for p=2, or modulus 27 for p=3, we can work with L_j(y), L_j(eta*y), y=d*t, without changing any coefficient in that modulus. This is a formal coefficientwise statement in the valuation ring; eta itself need not be a root of unity or be congruent to a root of unity modulo p or its higher powers. In the proofs below its exact powers are retained up to the final reduction modulo the maximal ideal.

For two series F,G use the notation

    [F,G](y)=F(y)G(eta*y)-F(eta*y)G(y).

Define unprefactored scaled expressions B0=[U_0,V_4] in the sense U_0 V_4-V_0 U_4, B1=U_1 V_3-V_1 U_3, and D=U_2-V_2. Equivalently modulo the stated powers, B0=[L_0,L_4], B1=[L_1,L_3], D=L_2(y)-L_2(eta*y) when the participating indices are of unit-numerator type. We distinguish B0,B1,D from their prefactors in the actual C_j. In particular

    Q(s)=r0 C0(s)-4 r1 C1(s)+(3 sqrt(3)/8) C2(s)
        =(i r0/2) B0-2i r1 B1-(3 sqrt(3)/32) D^2.

Here the right-hand side is interpreted in the scaled variable when B0,B1,D are so interpreted. The remaining, convergent term at each place is analytic on a t-disk of radius strictly greater than 1 by stage 182. Multiplication by any fixed scalar does not change this property. Its coefficient valuations tend to +infinity at an exponential rate, so it cannot change the bounded valuations of coefficients on the infinite witness sequences below for sufficiently large n.

## 2. Stage 183: the binary higher-cancellation case

The factorial valuation formula gives

    v_2(H_(0,n))=s_2(6n) >=2 for every n>0,

because no positive multiple of three is a power of two. Thus L_0=1 modulo 4. In particular, for n>0,

    [y^n]B0 = (eta^n-1) H_(4,n) mod 4.

Let n_k=(2^(2k+1)-2)/6=(4^k-1)/3 for k>=1. These are positive odd integers. Since

    6n_k+4=2^(2k+1)+2,

its binary digit sum is two, so v_2(H_(4,n_k))=1. Infinitely many n_k are not divisible by d=101: the sequence of powers of 4 is periodic modulo 3d, and choosing k congruent to 1 modulo its multiplicative order gives n_k=1 mod d. At all such n_k, eta^n_k-1 is a unit. Consequently the coefficient of B0 at these n_k has valuation exactly one (also in t, since d is a unit).

For D, the constant coefficient is zero. Its reduction has support only at odd positive n, by the stage-182 support of H_(2,n). To compute a coefficient of D^2 of odd degree n, pair the terms in the convolution with indices a+b=n; there is no diagonal term. The pair contributes twice the product of the two D coefficients. At least one of a,b is even, and its coefficient is divisible by 2, using the stronger modulo-2 integrality of L_2 and the composition formula above. Thus every odd coefficient of D^2 is divisible by 4, not merely by the maximal ideal squared. At the specified n_k the B0 coefficient has valuation one and the D^2 coefficient has valuation at least two. This proof works with arbitrary eta of the prescribed residue order, including its ramified higher corrections.

Stage 182 already proves that Q has scaled radius one if v_2(r0) != -4: the lower-valuation divergent term has a nonpolynomial residue, while the other is killed by that reduction. If v_2(r0)=-4, normalize Q by the nonzero factor i*r0/2. Then the B0 coefficient is 1 and the D^2 multiplier is a unit in the local coefficient field, since both original multipliers have valuation -5. At infinitely many of the odd n_k the valuation of the normalized divergent part is exactly one. The remaining C1 term has coefficient valuation tending to infinity. Hence the scaled series has infinitely many coefficients of valuation one, while its coefficients are bounded below in valuation (the divergent terms are integral after this normalization and the convergent term is bounded). Its radius is exactly one. This completes the case omitted at stage 182.

For EVERY rational r0,r1, including r0=0, the actual unscaled Taylor radius is therefore

    R_2(Q)=2^(-6-3/101).

The fixed coefficient of C2 is nonzero, so there is no all-zero divergent pair in this place.

## 3. Stage 184: ternary congruences through modulus 27

Now p=3. Write H_j(n)=H_(j,n) for j=0,1,3,4. The exact factorial expression gives

    H_1(n)/H_0(n) =
      1/(6n+1) * prod_(k=0)^(n-1) ((6k+2)/(6k+1))^6,

    H_4(n)/H_3(n) =
      4/(6n+4) * prod_(k=0)^(n-1) ((6k+5)/(6k+4))^6.

All displayed ratio factors are 3-adic units. A sixth power of a 3-adic unit is 1 modulo 9, since the group of units modulo 9 has order six. For n>0 we have v_3(H_0(n))>=1 by the digit formula (the digit sum of 6n is positive even). It follows that

    H_0(n)-H_1(n) = 6n H_0(n) mod 27.

The second ratio is 1+3n modulo 9: expand 1/(1+3n/2) and reduce modulo 9. The unit support of H_3(n) for n>0 is n=(3^k-1)/2, k>=1, so n=1 mod 3 on that support. Consequently

    H_4(n)-4 H_3(n)=0 mod 9 for n>0,

and if H_3(n) is divisible by 3 then, more precisely,

    H_4(n)-4 H_3(n)=3(n-1) H_3(n) mod 27.

Define L=L_4-4L_3, M=L_0-L_1. Their constant coefficients are -3 and 0, respectively. All positive coefficients of L are divisible by 9; all coefficients of M are divisible by 9. The exact bilinear expansion of the formal wedge, modulo 27 using section 1, gives

    B0-4B1 = [L_0,L]+4[M,L_3] mod 27.

Since L_0 is 1 modulo 3, the first wedge is divisible by 9: the constant -3 of L is multiplied by differences of L_0, divisible by 3. The second wedge is also divisible by 9. Thus B0=4B1 modulo 9 as formal series, a stronger relation than the modulo-3 equality in stage 182.

## 4. The surviving coefficient at every n=3^k, k>=1

Fix n=3^k. In particular n=0 mod 3. The digit-sum formulas give v_3(H_0(n))=v_3(H_3(n))=1: the relevant sums are s_3(2n)=2 and s_3(2n+1)=3. Their ratio is

    H_3(n)/H_0(n)=
      6/((6n+1)(6n+2)(6n+3))
        *prod_(j=0)^(n-1)((6j+4)/(6j+1))^6.

Cancel 3 in the rational prefactor. At n divisible by 3 this is a unit with residue 1. Therefore H_3(n)=H_0(n) modulo 9 at these n. The coefficient of [L_0,L] modulo 27 has only two potentially surviving terms: the cross terms at positive indices are divisible by 3*9=27. The two constant-end terms sum to

    (eta^n-1) * (L_n+3 H_0(n))
      = (eta^n-1)*3*(H_0(n)-H_3(n)) =0 mod 27,

using n=0 mod 3 and the preceding congruences.

For [M,L_3], a term with M_m (m>0) and H_3(l), m+l=n, can survive modulo 27 only if M_m has valuation exactly two and H_3(l) is a unit. By the formula M_m=6m H_0(m) mod 27, this requires m not divisible by 3 and v_3(H_0(m))=1. The endpoint l=0 would give m=n divisible by 3 and does not survive. For l>0 the support is l=(3^h-1)/2, h>=1, hence l=1 mod 3 and m=2 mod 3. Since 2m=1 mod 3 and its digit sum must be two, necessarily

    2m=1+3^j, j>=1.

Then m+l=(3^j+3^h)/2=3^k. This equality forces j=h=k: if j!=h, taking the 3-adic valuation gives min(j,h)=k and the remaining unit equality 1+3^|j-h|=2, impossible. Therefore there is exactly one surviving cross term, with

    m=(3^k+1)/2, l=(3^k-1)/2.

It has valuation exactly two: M_m/9 is a unit because m=2 mod 3 and H_0(m) has valuation one, H_3(l) is a unit, and eta^l-eta^m is a unit because m=l+1 and the residue of eta has order 5. We conclude

    [y^(3^k)](B0-4B1)
        = 4 M_m H_3(l) (eta^l-eta^m) mod 27,
    v_3([t^(3^k)](B0-4B1))=2.

Also the B1 coefficient at n=3^k is divisible by 3, since its modulo-3 support is contained in the positive unit support of H_3, all of which is 1 mod 3. These statements hold for ALL k>=1 and every completion of the coefficient field above 3. No assertion that eta^5=1 at the higher moduli is used.

## 5. Exact radius of the full ternary combination

If r0,r1 are both zero, Q is a multiple of C2, which converges at s=1 by stage 182. This pair cannot satisfy the complex Hodge relation, since the real endpoint C2 is nonzero by the earlier conifold jump computation.

For a nonzero pair, stage 182 already handles v_3(r0-4r1)=min(v_3(r0),v_3(r1)), including cases where one is zero. Otherwise both r0 and r1 are nonzero and the same valuation; put c=4r1/r0. Dividing Q by the common coefficient i*r0/2 reduces its divergent part to B0-c B1, with c a rational unit congruent to 1 modulo 3. The remaining C2 term has larger scaled radius.

Write

    B0-c B1=(B0-4B1)+(4-c) B1.

If v_3(4-c)=1, divide this expression by 3. The first term reduces to zero since it is divisible by 9, and the second term gives a nonzero scalar times the nonpolynomial residue of B1 from stage 182. This implies infinitely many coefficients of valuation one before division. If v_3(4-c)>=2 (including c=4), use n=3^k: the coefficient of the first term has valuation two, while that of the second has valuation at least three. No cancellation is possible at these indices. In both cases the convergent remainder cannot alter the witness coefficients for sufficiently large n. Coefficients are bounded below in valuation, so the scaled radius is exactly one. Restoring s proves

    R_3(Q)=3^(-18/5) for every rational pair (r0,r1)!=(0,0).

All statements concern the particular explicit polynomial pullbacks constructed at stage 180. They do not purport to apply to every other representation of the same complex periods.

## 6. Consequences and the analytical-continuation boundary

The full candidate Q(s) has radius strictly less than 1 at the relevant bad prime in each of the two fibers, for every rational pair which could satisfy the complex Hodge condition. This is an all-coefficient obstruction to direct p-adic Taylor evaluation, stronger than the leading congruences of stage 182. It also rules out a single analytic power series on an origin-centered p-adic disk of radius greater than the computed radius whose germ equals Q. Such a series would have the same Taylor coefficients by uniqueness.

This does NOT rule out a continuation on a different rigid analytic domain, Frobenius transport on an overconvergent differential module, a de Rham comparison, or a method using a different choice of functions with convergence at a given place. We have constructed none of these here. A p-adic continuation, even if available, would still need a separate theorem to identify its value with the arithmetic realization of a hypothetical complex Hodge relation. The complex value Q(1)=0 is not a statement that a p-adic Taylor series converges or vanishes. No contradiction with complex rationality is claimed.

Research decision: the full higher-cancellation issue is now settled for these explicit Taylor representations; further congruence calculations alone cannot close the ordinary Hodge problem. A productive next step must target the realization/comparison theorem or a genuinely pointwise archimedean linear-independence argument instead. Neither ordinary invariant Hodge rank has been determined (both remain 0 or 1). No general Hodge conjecture proof, counterexample or priority claim.

## 7. Verification

Run node audit/stage184-higher-cancellation.mjs from the repository root. The exact modular script computes unit parts and valuations of the rational hypergeometric coefficients by the recurrence without large factorials. It checks the binary congruences through n=341 and the ternary congruences through n=729, with the explicit five binary and six ternary witness coefficients in the group ring of a formal d-th root. For these finite checks the formal primitive-root quotient is the cyclotomic polynomial Phi_d, since d is prime. The infinite proof above requires only that the residue of eta has exact order d and retains its actual powers modulo higher valuations; it does not replace eta by a root of unity modulo those higher powers. The congruence audit uses the exact formulas before that reduction. PASS, 5766 checks executed in the JS tool runtime. These are consistency checks, not the proof by extrapolation. No full historical regression, CI run, independent period reconstruction or referee review. No numerical evaluation of complex periods or assignment of p-adic values outside convergence disks.

Files: this handoff, the exact modular audit and README summary.
