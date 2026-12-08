# HODGE — stages 187–188: full connected local monodromy via a cubic-tensor obstruction

Base: 542df8160400f299932b07b09df72a5cea897eac (stage 186).

Scope. Strengthen potential absolute irreducibility at the good ramified Fermat lifts to full connected local SO5, conditional on the crystalline comparison, residue identification, diagonal Frobenius formula and its precision theorem, and potential absolute irreducibility of stages 121–124. This is not a comparison of ordinary rational Betti Hodge tensors with arithmetic tensors.

## 1. Stage 187: a cubic detects the proper connected group

Use p=5, t^2=5/3 for z=125/27 and p=11, t^2=11/2 for z=1331/8, with K=Q_p(t). Let V_p denote the rank-five primitive invariant Tate-normalized crystalline representation and G its local algebraic monodromy group. By stage 124 its identity component G^0 acts absolutely irreducibly (kill the finite component group by finite extension). The polarization puts G in O5.

Over an algebraic closure, G^0 is reductive: its unipotent radical has a nonzero fixed space, which is invariant under G^0 by normality, so irreducibility forces the radical to act trivially. The connected center acts by scalars by Schur's lemma and lies in the finite scalar center of O5, hence G^0 is semisimple. An irreducible representation of a product of simple groups is a tensor product; primality of dimension five and faithfulness allow only one simple Lie algebra factor. Rank is at most two and dimension at most ten, so the possible simple types are A1, A2, B2. Type A2 has no irreducible representation of dimension five by the highest-weight dimension formula (a+1)(b+1)(a+b+2)/2. Type B2 has dimension ten and fills the ambient SO5. Type A1 acts by the five-dimensional irreducible representation Sym^4 of its two-dimensional standard module.

The Sym^4 representation preserves a nonzero symmetric cubic: view a binary quartic as a symmetric tensor of degree four on a two-space, and group its indices into two pairs. The resulting map from the dual of the symmetric square to the symmetric square has determinant invariant under SL2, since the determinant of Sym^2 of an SL2 matrix is one. In binomial coefficient coordinates this is the determinant of the 3-by-3 Hankel matrix (a_(i+j)) for i,j=0,1,2. It is not identically zero (a_2=1, other entries zero). Polarizing the polynomial gives a nonzero symmetric trilinear form.

If G^0 is proper, the invariant cubic descends to a nonzero element of (Sym^3 V_p^vee)^(G^0): invariants commute with scalar extension by linear algebra. After killing the component group with a finite extension L/K, this tensor is invariant under G_L. Tensor-compatible crystalline comparison gives a nonzero symmetric trilinear form C on D tensor L_0, valued in L_0, fixed by semilinear Frobenius, and in Fil^0 of Sym^3 D_L^vee. Here D and eta_j are the common Fermat crystalline space and residue basis of stage 122, L_0 the maximal unramified subfield of L. Only arithmetic invariants are being transported; no ordinary Hodge tensor is assumed invariant.

## 2. Four crystalline flags

Put u=t^2=p/den. In the rational crystalline basis E_j=6^j u^floor(j/2) eta_j, the linear Frobenius F sends E_j to r_j E_(4-j) (stage 124). The filtration at t has a basis v_i(t)=t^i (d/dT)^i eta_0(T)|_(T=t), 0<=i<=4, in the horizontal trivialization. The residue identity and successive invariant Jacobian pieces of stage 122 give v_i in Fil^(2-i), and these vectors give the full flag. The powers of t and constant factors do not affect the filtration over K.

The coordinate of E_j in v_i(t) is

    t^(j mod 2) sum_(n>=0) h_(j,n) (j+6n)_(fall i) (t^6)^n,

where h_(j,n) are the A_j coefficients of stage 180 and the falling factorial arises by differentiating the convergent Taylor expression of stage 122. The necessary dual-filtration condition C in Fil^0 requires

    C(v_i(t),v_j(t),v_k(t))=0 if i+j+k<6,

because the total filtration index of the arguments is positive. There are exactly 15 unordered triples of indices satisfying the inequality.

The form C has coordinates over L_0 in the E basis. Since L_0(t)/L_0 is ramified quadratic, applying t -> -t gives the same vanishings on the flag at -t. The semilinear Frobenius sigma on L_0 extends to L_0(t) fixing t, because its Eisenstein polynomial t^2-u has rational coefficients. Both flags have coordinates in K in the E basis. The Frobenius invariance C(F sigma(a),F sigma(b),F sigma(c))=sigma C(a,b,c) thus gives the same vanishings for the flags F(v_i(t)) and F(v_i(-t)). This uses no assertion that F itself preserves the de Rham filtration at the lift. The four flags produce 60 homogeneous linear equations on 35 symmetric trilinear coordinates. Full rank over K excludes C over every extension L_0(t).

## 3. Stage 188: precision-two rank certificate

Change basis over K to H_j=t^(j mod 2)E_j=6^j t^j eta_j. F reverses indices and preserves parity, so its K-linear extension has the same coefficients r_j in this basis. Now the coordinates of the plus flag are rational p-adic numbers

    P_(i,j)=sum_(n>=0) h_(j,n)(j+6n)_(fall i)(t^6)^n.

The minus flag has additional factors (-1)^j. For n>=2 the integral-jet estimate of stage 122 gives valuation at least 3n-(j+6n)/(p-1)>=2 at both primes; the bound increases with n. The first coefficient is h_(j,1)=(j+1)^5/prod_(k=0)^4(j+6-k). Of these five denominator factors at most one is divisible by 5 and none by 11, and all are <=10. Thus multiplying by t^6, of valuation three, gives valuation >=2. Falling factorials are integral. Consequently P_(i,j)=(j)_(fall i) modulo p^2 for all five jets. This is an all-order tail bound, not an uncertified truncation.

Recompute r_j modulo p^2 by the rational diagonal Frobenius formula from stage 122, reusing its grouped-summand precision theorem (Pancratz–Tuitman, arXiv:1307.1250v2, Definition 4.1, Theorem 4.3, Propositions 4.5–4.6 and 4.10). The cutoff for N=2 there is ceil(p^2/(p-1)*(2+log_p(5)+4))-1; it is <100 for both primes since log_p(5)<=1 and 7p^2/(p-1)<100. All sums are evaluated with exact rational cancellation before reduction.

| p | lambda_j/p^(2-j) mod p^2, j=0..4 | r_j mod p^2 |
|---|---|---|
| 5 | 1,21,1,6,1 | 4,8,1,22,19 |
| 11 | 97,118,120,40,5 | 103,20,120,115,47 |

The unit products r_j*r_(4-j) are one modulo p^2.

Index columns by unordered triples 0<=a<=b<=c<=4; the unknowns are the values C(H_a,H_b,H_c). Each equation row is obtained by expanding C(v_i,v_j,v_k) by trilinearity, summing ordered products of the three coordinates whose sorted indices equal the column. This avoids any convention about polynomial factorial coefficients. Unit-pivot Gaussian elimination over Z/p^2 gives:

| p | unit pivots | residual unpivoted columns | nonzero residual entry |
|---|---:|---|---|
| 5 | 34 | 25 (zero-based) | 15 mod 25 |
| 11 | 35 | none | not needed |

At p=5 perform the same row operations in Z_5 on the actual matrix: the pivots are units, and the residual entry is 15 mod 25, hence nonzero of valuation one. The pivot columns have zero entries outside their pivot rows, so this gives the missing independent row in characteristic zero (a suitable full minor has valuation one). At p=11 the 35 unit pivots already suffice. No division by a nonunit modulo p^2 is used.

The matrix thus has rank 35 at each prime and excludes every nonzero C. This contradicts the cubic invariant of the proper group. Conditional on stages 121–124, G^0 is the full special orthogonal group of the normalized polarization at each lift. Equality over the algebraic closure implies equality of rational algebraic subgroups. The result is independent of the earlier global l=53 certificate. Restriction to every finite extension preserves the connected algebraic group. This does not assert surjectivity on rational points or determine a particular integral lattice image.

## 4. Limits and research direction

This upgrades local absolute irreducibility to the full group. Potentially invariant tensors in any fixed rational tensor construction are exactly the invariants of the connected special orthogonal group: invariance under an open Galois subgroup implies invariance under its connected Zariski closure, and the finite components can be killed by a finite extension. But an ordinary rational Betti Hodge vector has not been shown to satisfy this arithmetic invariance condition. Even the full local group supplies no proof of that missing implication. Neither ordinary invariant Hodge rank is determined (0 or 1). The good-prime result does not repair the bad-prime Taylor obstruction, give complex-to-p-adic period equality, or prove a special-value theorem.

Further local group calculations alone cannot improve the essential comparison now that the full group has been obtained under the stated inputs. No proof of the general Hodge conjecture, counterexample or priority claim.

## 5. Verification

Run node audit/stage188-crystalline-cubic.mjs. The exact script recomputes the precision-two rational diagonal sums with cutoff 100, checks the first-coefficient and all-order Taylor-tail inequalities and involution reductions, constructs both matrices, and certifies their rank by unit elimination with a nonunit residual witness at p=5. Executed in the JS tool runtime: PASS, 48 counted checks. An initial integrated audit had a Number/BigInt initialization error, corrected before publication. The classification, crystalline tensor implication, and precision-lifting argument are mathematical derivations, not finite numerical search. The earlier crystalline comparison and its diagonal Frobenius precision theorem were not independently rebuilt on this turn. No full historical regression, CI run or independent expert review. No numerical evaluation of complex periods.

Files: this handoff, the exact precision-two audit and README summary.
