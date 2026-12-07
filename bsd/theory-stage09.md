# BSD theory stage 09 — bounded capitulation, spectral descent, and why differentiating a point-valued raw unit cannot work

## Scope

Continue theory-stage08.md without raising the precision or enlarging the numerical census. Work with E=E_n/Q, K=Q(i), p>=5 a split prime of good reduction, and even functional-equation sign. Retain the hypotheses and coefficient convention of stages 03–06 when referring to the primitive elliptic-unit derivative z=D_j with the direction of the nonzero generalized Kato class. We do not assume Sha finite or the unknown algebraic rank is two. The minimal order j=1 remains an additional hypothesis outside the already solved control E_34.

This stage proves a stronger sufficient criterion for a point-valued realization of the derivative over varying fields, and a negative result for trying to realize the undifferentiated units by points. No actual realization satisfying the stronger criterion on an unresolved curve has been obtained.

Sources: Agboola–Howard, with appendix by Rubin, Anticyclotomic Iwasawa theory of CM elliptic curves, Ann. Inst. Fourier 56 (2006), DOI 10.5802/aif.2206, https://web.math.ucsb.edu/~agboola/papers/bisi_aif_2006.pdf, Theorem 2.4.17(1) (printed p. 1034, checked visually) and control Proposition A.5 (p. 1043). Castella, https://arxiv.org/abs/2204.09608, for the nonzero fine class under the earlier hypotheses. We also reviewed the introduction and limitations of Calonge Fabregat's November 2026 preprint, https://arxiv.org/html/2611.09192v1. Its rank-two formulas start with a rank-two Mordell–Weil group; they cannot be used to establish that group's existence. We do not rely on that preprint for the proofs below.

## 1. Uniform p-primary capitulation in the even-sign anticyclotomic tower

Let D_r/K be the degree p^r layer of the anticyclotomic Z_p-extension. By the even-sign CM Iwasawa theorem and ordinary control, the rational dimensions of the ordinary finite-layer Selmer spaces are uniformly bounded. Indeed the dual upstairs is finitely generated torsion over Z_p[[s]]; the dimensions of its finite-layer coinvariants after inverting p are bounded by the degree of the distinguished polynomial in its structure theorem. Apply this to both CM constituents. The Mordell–Weil ranks are therefore bounded. Since restriction of points is injective, choose N such that rank E(D_i)=rank E(D_N) for all i>=N. We need existence, not an effective determination of N.

For this E_n and good split p there is no p-primary rational torsion in any pro-p extension L/K. At each p-adic place of K the local field is Q_p. Full rational 2-torsion and Hasse's bound show p does not divide #E(F_p): a positive multiple of p below 3p cannot be divisible by 4. The formal group over Q_p has no p-torsion. Thus E(Q_p)[p]=0, and the two split residual CM characters are nontrivial. A p-group extension cannot kill either nontrivial prime-to-p character. This applies in particular to D_i and to composita with finite layers of the cyclotomic Z_p-extension.

**Proposition.** For every i>=N, restriction H^1(D_N,E) -> H^1(D_i,E) is injective (in particular on the p-primary Sha subgroup). Consequently, for every i>=0 the kernel of restriction on Sha(E/K)[p^infinity] to Sha(E/D_i)[p^infinity] is killed by the single power p^N.

Proof. Put G=Gal(D_i/D_N), A=E(D_i), T=A_tors. The order of T is prime to p. Every g in G acts as identity on A tensor Q, because this rational vector space is the span of E(D_N). Hence it acts trivially on the free abelian quotient A/T. In the exact cohomology sequence H^1(G,T)=0 (|G| invertible on T) and H^1(G,A/T)=Hom(G,A/T)=0 (the source is finite, target torsion-free). Thus H^1(G,A)=0. Inflation–restriction for the discrete Galois module E(overline K) gives the asserted injection. For i>=N a base class killed over D_i is killed already over D_N, so cor res kills it by p^N. For i<N the smaller degree suffices.

Equivalently, if xi is locally trivial and p^b res_(D_i/K) xi=0, then p^(b+N)xi=0. This bound uses no assumption on Sha finiteness. It is not a bound for the entirety of Sha; it only bounds classes which capitulate (become zero after restriction) in this particular tower.

Let xi_m be the compatible Sha images of z mod p^m, as in stage 02. If their restrictions have bounded exponent in any varying D_{r(m)} along an unbounded sequence m, then tau=(xi_m)=0. More generally m-b_m unbounded above suffices when p^b_m res xi_m=0. For a nonzero tau the exact order of xi_m is p^(m-h) for a fixed h and all sufficiently large m, contradicting the bound. There is NO term r(m) in this criterion.

For example, it would suffice to find a point P_m in E(D_m) whose projected Kummer class equals res(z mod p^m), at arbitrarily large m. Neither a known basis over K nor a restriction on [D_m:K] is required. This is stronger than the field-degree test of stage 02, which on its own loses m digits in this tower.

## 2. Allow points in a two-variable ray field: spectral rather than field-degree loss

Write C_s for the degree p^s cyclotomic layer. Let L=D_r C_s. In K=Q(i) the two Z_p-extensions are independent at odd p. For the finite ray fields J_m used in stage 06, one may choose cofinal equal split-prime conductor exponents and fixed tame conductor, so J_m contains L_m=D_{r_m} C_{s_m} with v_p([J_m:L_m])<=c for a fixed c. This follows from class number one and the ray-class exact sequence: modulo a fixed conductor away from p, the p-part is fixed; the two local principal-unit quotients at the split primes are cyclic, and the cyclotomic/anticyclotomic sum and difference coordinates have determinant 2, a p-adic unit. Alternatively impose the displayed bounded-index condition on the chosen fields. The two-variable ray tower itself is not asserted to have bounded Mordell–Weil rank. Use r_m sufficient for the actual moment depth of stage 06.

Suppose there is a point P_m in E(J_m) with

delta(P_m)=p^b_m res_(J_m/K)(z_m),

where z_m=z mod p^m, delta is the chosen CM-projected p^m-Kummer map and b_m>=0 is an allowed defect. The multiplicative equality of stage 06 with a normalized Weil-function evaluation at P_m is precisely such an equality after the same fixed pairing identification. It is NOT assumed to hold.

Let d=[J_m:L_m], a=v_p(d)<=c. Corestrict the equality and multiply the traced point by an integer inverse of d/p^a modulo p^m. This produces a point R_m in E(L_m) satisfying

delta(R_m)=p^(a+b_m) res_(L_m/K)(z_m).

Let sigma generate Gal(L_m/D_{r_m}), a cyclic group of order p^{s_m}. On the finite-dimensional Q-space generated by the orbit of R_m in E(L_m) tensor Q, the possible irreducible factors of the minimal polynomial of sigma are X-1 and Phi_{p^j}(X), 1<=j<=s_m. The action is semisimple over Q since it has finite order. Let S_m be the set of indices j for which the primitive p^j-character component of R_m is nonzero, and t_m=|S_m|. Define the integer polynomial

f_m(X)= product_{j in S_m} Phi_{p^j}(X),    f_m(1)=p^{t_m}.

The point f_m(sigma)R_m is fixed modulo torsion by sigma: f_m kills every nontrivial character component. All torsion in L_m is prime to p. Multiply by its finite order (a p-unit) to obtain an actual point over D_{r_m}, and undo this multiplier modulo p^m with an integer inverse. On the other hand, the right side of the Kummer equality is invariant under sigma, since it is a restriction from K. Thus applying the integral group-ring operator multiplies it by f_m(1)=p^{t_m}. Restriction H^1(D_{r_m},E[p^m]) -> H^1(L_m,E[p^m]) is injective by inflation–restriction, since E[p^m](L_m)=0; the same holds for the projected component. We conclude that p^(a+b_m+t_m) res_(D_{r_m}/K)(z_m) is itself a global Kummer class.

Applying §1 to the Sha quotient gives

p^(N+c+b_m+t_m) xi_m = 0.

**Spectral descent criterion.** If the above point-valued moment comparison exists at an unbounded sequence of precisions m with m-b_m-t_m unbounded above, then z has global-point origin. The criterion requires neither a known second point over K nor bounded rank over J_m. It only charges for the number of active transverse conductor levels of the representing point after the fixed trace. The proof is valid for arbitrary points with the stated properties, not just for points from a particular geometric construction.

There is an alternative rank-based sufficient condition. Let Rdim_m be the rational dimension of the cyclic orbit span of R_m under sigma. Every active Phi_{p^j} contributes degree (p-1)p^(j-1), so the sum of those degrees is at least p^{t_m}-1. Hence t_m<=floor(log_p(Rdim_m+1)). For example, with bounded b_m, orbit ranks O(p^{(1-epsilon)m}) for any epsilon>0 would suffice. This concerns only the orbit of the representing point, not the whole field's Mordell–Weil group. A single primitive high-conductor character costs one digit, no matter how deep its conductor.

## 3. Exact certificate for the active conductor levels

The conductor support in §2 can be tested using group operations and traces on the representing point, without computing all generators of E(L_m).

For a cyclic group of order p^s generated by sigma put

N_j = sum_{k=0}^{p^(s-j)-1} sigma^(k p^j),     0<=j<=s.

The operator e_j=N_j/p^(s-j) projects onto the vectors fixed by sigma^(p^j). Therefore e_j-e_(j-1) is the projector onto primitive p^j-character components. In particular j is active on R exactly when

(p N_j - N_(j-1)) R

is nontorsion. The numerator is an ordinary integer combination of traces. Thus a construction of R_m with few active levels can give a concrete certificate of the spectral bound. We have not constructed such R_m for an unresolved curve. The test is distinct from merely checking Frobenius values of the multiplicative moment.

## 4. Sharpness: invariance alone does not descend a finite point class

A purely formal argument based only on Galois invariance modulo p^m cannot remove the loss t_m. Here is an exact algebraic countermodel, not an asserted example of an elliptic curve with infinite Sha.

Take the cyclic group G of order d=p^s and its augmentation ideal I in Z[G]. In the regular basis put w=N_G-d*1, where N_G is the sum of all group elements. Then w lies in I and

(sigma-1)w=-d(sigma-1).

The class of w in I/dI is invariant, has exact additive order d (its nonidentity coefficients are 1), but I^G=0. All the nontrivial rational conductor levels are active. Thus the loss of s digits can be unavoidable, even for a torsion-free lattice. Equivalently H^1(G,I)=Z/d, by the augmentation exact sequence and vanishing of H^1(G,Z[G]). This model prevents replacing the spectral criterion with an unproved assertion that every invariant finite Kummer point class descends.

Furthermore the first derivative group-ring operator D=sum_{k=0}^{d-1} k sigma^k obeys

(sigma-1)D=d-N_G.

It is multiplication by d/(zeta-1) on every nontrivial character with sigma eigenvalue zeta. It does NOT remove any nontrivial rational conductor levels. Thus a first derivative alone does not ensure sparse character support.

## 5. A concrete obstruction: the raw elliptic unit cannot be a point-valued input at increasing precision

Stage 06 excluded realizing the nonzero derivative solely by torsion-point Weil evaluations. We now show that an apparently stronger route—realizing the UNDifferentiated unit by arbitrary, even nontorsion, points and then differentiating—is also obstructed at high precision.

Let u be the fixed nonzero twisted elliptic-unit Iwasawa class in the anticyclotomic tower, with compatible integral components u_r in H^1(D_r,T_pi), T_pi the chosen CM Tate summand. It is an inverse-limit class; choose N sufficiently large both for rank stabilization and u_N!=0. A nonzero component at some finite level persists at all deeper levels by corestriction. The group H_N=H^1(D_N,T_pi) is p-torsion-free and p-adically separated. Indeed the relevant residual invariants vanish; the coefficient exact sequences give injectivity of reduction on the quotient modulo p^m, and the inverse-limit cohomology description has zero H^0 obstruction. Put h=max{a>=0:u_N in p^a H_N}, finite.

At precision m choose J_m as in stage 06 containing the division field and D_{r(m)}. With the fixed complementary-character twist and coefficient identification, the raw unit epsilon_(J_m) gives the J_m-layer twisted Kummer class of the unit Euler system modulo p^m. Its corestriction to D_{r(m)} equals u_{r(m)} modulo p^m. This is the norm compatibility of the actual unit system; no division by a degree is used.

Suppose after a defect b>=0 this raw class itself is a projected elliptic Kummer class of a point in E(J_m). Corestriction to D_r then realizes p^b u_r mod p^m by a global point over D_r. For r>=N, the completed Mordell–Weil group stabilizes under restriction from D_N to D_r: a point at the higher level is fixed modulo finite prime-to-p torsion by Gal(D_r/D_N), so multiplying by a prime-to-p integer and then inverting it in the completion gives descent. The norm on this completed group is therefore multiplication by p^(r-N).

Corestricting the finite Kummer equality to D_N gives

p^b u_N in p^(r-N) M_N + p^m H_N,

where M_N is the integral projected Mordell–Weil Kummer module. In particular p^b u_N lies in p^min(m,r-N) H_N. By the definition of h and p-torsion-freeness,

b+h >= min(m,r-N).

For the first jet depth r(m)=m, this gives b>=m-N-h at large m. The same asymptotic conclusion holds for r(m)=m+floor(log_p j). Thus the order of the raw unit class modulo the entire projected global-point Kummer subgroup of J_m is at least p^max(0,m-N-h) for large m. The quotient here is global H^1 modulo Kummer, not necessarily Sha, since the raw class at a higher level need not satisfy the ordinary local conditions.

In particular no bounded-defect representation of the raw unit by point evaluations over these J_m can persist to arbitrary precision. This obstruction also holds on a genuine rank-two control. It does NOT imply non-rationality of the primitive bottom derivative. Differentiation first, with cancellation among the weighted conjugates, can change the situation. The desired comparison must address the derivative as a whole; proving a term-by-term point-valued formula for the raw unit and differentiating it is impossible in this setup.

This result uses the actual norm-compatible unit class from stage 06, not an arbitrary sequence of independently chosen units. It is a quantitative application of the even-sign norm obstruction of stage 03.

## 6. Executed finite-algebra controls

The companion theory-stage09-check.mjs uses BigInt group-ring arithmetic on cyclic groups of order p^r for p=2,3,5 and r=1,2,3,4. In all twelve group rings and all subsets of conductor levels it constructs exact integer spectral blocks, adds three possible invariant components, tests support extraction by trace differences, and compares the integral projector result with p^t times the invariant component. It also checks the sharp augmentation example and the first derivative operator identity on every primitive block.

Executed results: 270 support checks, 270 projector checks, 12 sharpness controls, 30 derivative controls = 582 counted comparisons, PASS. These were actually executed in isolated JavaScript before uploading the script. The standalone Node CLI has not been separately run in a local checkout. No numerical computations of actual elliptic units, new rational points, or new field-level Kummer identities were made in this stage. The finite-module examples do not establish anything about the conductor support of a real unknown-rank curve.

Replay: node bsd/theory-stage09-check.mjs

## 7. Exact missing constructive step

The new target is weaker than the stage-08 comparison with a known basis: at arbitrary precision construct one point over the ray field whose projected Kummer image is the moment A_(j,m) after bounded defect, and certify sparse transverse conductor support after the trace in §2. A realization over the anticyclotomic layers alone would be sufficient with no growing degree penalty. In the rank-two Selmer setting with one known nontorsion point, success implies z has rational origin over K, then over Q by CM conjugation/corestriction as before, and the algebraic rank is two. If the analytic rank two is established independently, this gives equality of ranks. Neither the construction of the new point nor the necessary support bound follows from the moment formula, the local reciprocity law, or Galois invariance alone.

The proofs are written mathematical deductions, not machine-formalized proofs or claims of originality in the literature. General BSD and the uniform rank-two converse remain open. No numerical percentage is assigned to theoretical progress.
