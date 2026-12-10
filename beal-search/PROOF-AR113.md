# PROOF-AR113 — Common logarithm space, distinct jet spaces, and a point bound for the surviving branch

## Scope and theorem

Retain AR63–112, their previous arithmetic and level-lowering dependencies, and especially AR99's rank <=7, AR110's exact signed-trace census, and AR112's bound of 46 occupied disks at p=980893. Define T_F(Q) as the rational points of T that reduce to one of the regular residue disks passing the AR110 signed Frey test at this prime. This set includes the known point P, t=-2. All hypothetical primitive positive solutions of A^3+B^11=(5c^3)^r, r>=5 prime, r!=11, map into this set under the previous conditional reductions, now including the completed nonrational sieve.

We prove #T_F(Q)<=323. The uniform per-disk estimate first gives 368; distinct seven-jet spaces improve it to 323. Consequently at most 322 distinct primitive reduced coefficient quadruples (A,B,Z,d), d=5 or25, can occur across all the indicated exponents. This is not a classification, and it is not an upper bound of 322 on the number of exponent-labelled tuples (A,B,C,r); a coefficient quadruple could admit multiple exponents. The unrestricted curve still has AR100's point bound 396. The bound on occupied disks remains 46, and no new complete Beal family exclusion is obtained.

## 1. Complete analytic branch coverage

AR110 retained 1308 regular projective parameters at p=980893, all finite; the three singular fibers and the infinite parameter do not pass its signed trace criterion. Each regular t_0 has exactly 121 norm-one triples (U_i) over F_p. In the fixed order X_i=(62776,108563,809554) write epsilon_i=1-4X_i+2X_i^2, using their p-adic lifts. In a branch t=t_0+h, h in p Z_p, each U_i has a unique analytic eleventh root with the selected residue, from AR93:
    U_i(t)^11=epsilon_i*(t^3+5)/(t+X_i)^3.
The quantities U_i, H=t^3+5 and t+X_i are units. The power-series coefficients are integral by Hensel's lemma (11 is a unit) and the norm-one relation is preserved. These branches cover exactly the relevant regular reduction disks. The inverse in AR93 shows that a parameter in one fixed branch gives at most one point of T. No extra assumption about existence of a rational point in a disk is made.

Use the 15 invariant differentials on the product of the three genus-five Jacobians, in the order (i,j) with j=0..4, and their pullback coefficients from AR93/95:
    D_ij(h) = 3 epsilon_i X_i U_i(t)^(j-10) / (11 (t+X_i)^2).
They are analytic with integral coefficients at every order (including at Y=0, by the differential identity). For t_0 let V_i=t_0+X_i and H_0=t_0^3+5. After dividing a column by the unit U_i(t_0)^(j-10), its series is
    F_ij(h) = 3 epsilon_i X_i/(11 V_i^2)
      * (1+(3t_0^2 h+3t_0 h^2+h^3)/H_0)^((j-10)/11)
      * (1+h/V_i)^(-2-3(j-10)/11).
The first 15 coefficients reduce exactly modulo p and can be evaluated by finite binomial expansions. As a second arithmetic check put a=(j-10)/11, b=-2-3a and solve the differential recurrence H V_i(h) F'=(a H' V_i(h)+b H)F, with V_i(h)=t_0+h+X_i and the same constant. Coefficient division by n+1 and H_0 V_i is legitimate through degree 14 since p>15 and these are units. The two computations agree for all 19620 columns.

## 2. Exact finite jet certificate

For every t_0 compute the normalized 15 by 15 matrix M whose row n is the vector of h^n coefficients in the preceding column order, n=0,..,14. Exact finite-field elimination gives rank 15 for all 1308 t_0; in particular the first eight and first seven rows are independent. Column multiplication by units U_i(t_0)^(j-10) preserves all these ranks for every one of the 121 branches.

For the first seven rows compute their reduced row echelon form R. The pivots are columns 0..6 for every t_0 (the code also stores the pivot pattern rather than assuming it). For each norm-one residue triple take the diagonal matrix D with entries U_i^(j-10) in F_p. Every such triple is obtained from the stored norm-one triple by multiplying its components by zeta^(a,b,-a-b), zeta=232407 of order 11 and a,b in F11. The actual seven-jet row space is that of RD. If p_i is the pivot column in row i, the reduced row echelon form of RD is exactly the matrix with entries R_ij D_j/D_(p_i), since pivot normalization restores leading ones, pivot zeros remain zero, and leading positions are unchanged by nonzero diagonal scaling. Therefore equality of two seven-jet spaces is decidable by exact equality of their pivot patterns and 7*8=56 nonpivot entries. No probability or hash-collision assumption is used: the program stores the complete canonical decimal-string signature, not a truncated digest.

The exact result is **158268 distinct signatures in 158268 branches**, maximum multiplicity 1, no collisions. Recomputing the full scaled RREF directly for two choices per t_0 (2616 cases) agrees with the scaled form. All ranks, all binomial and differential recurrence coefficients, and every signature were computed in standalone Node.js with safe exact integer arithmetic: every product is reduced before another multiplication and all intermediates are below 2^53. The signatures use the same fixed global differential coordinate order across different t_0; comparing normalized but unscaled spaces would not prove the claim.

## 3. Shared logarithm-space argument

Let L be the Q_p-span of the simultaneous abelian logarithms of J(E), embedded in the common 15-dimensional coordinate space using the above invariant differentials. Its dimension ell is at most 7 by AR99. Let S be the reduction of L intersect Z_p^15. This is an ell-dimensional F_p-space by saturation. The integral annihilator lattice reduces onto S^perp: its reduction is contained in S^perp and has dimension 15-ell by saturation (AR100). Consequently any mod-p functional vanishing on S lifts to an integral annihilator of L.

For each branch denote its actual coefficient vectors by v_n, and let k be the first n such that v_n mod p is not in S. Since the first eight are independent, k<=ell<=7. An integral annihilator a pairs nontrivially with this v_k modulo p. Compose it with the simultaneous abelian logarithm of [Q_i(t)-P_i]. This gives an analytic function F(h) on the branch that vanishes at every rational point of T in that disk, with F'(h)=sum b_n h^n, b_n integral and b_k a unit. For h=pw the coefficient of w^(k+1) has valuation k+1, whereas every later coefficient has valuation >=m-v_p(m)>k+1 for m>k+1. The constant term need not vanish or be integral; it cannot invalidate the conclusion about the largest index of maximum absolute coefficient. Strassmann bounds the distinct zeros by k+1<=8. This does not require the actual annihilator or the exact rank.

If a disk contains eight or more rational points, its first seven vectors v_0,...,v_6 must all lie in S: otherwise the same argument gives at most seven. Their span is seven-dimensional, so ell=7 and that span equals S. By the distinct-space certificate in section 2, at most one of all the 158268 disks can have eight rational points. All others have at most seven. If the true rank is lower there are no eight-point disks. The argument uses a single S common to every disk, not independent log spaces. AR112 proves at most 46 of these disks can be occupied by points of T_F(Q): its finite shared-map conditions hold for every such point because they come from the same rational Mordell–Weil group, regardless of whether a point lifts to a primitive Beal solution. Hence the uniform bound 46*8=368 improves to
    #T_F(Q) <= 7*46+1=323.
No computation of actual p-adic logarithms or actual global maps has been claimed.

## 4. Exact reconstruction of reduced coefficient candidates and exponents

For a hypothetical primitive positive solution write r=3k+s, s=1,2, d=5^s and Z=5^k c^r. Then A^3+B^11=d Z^3, gcd(A,Z)=1, and 5 does not divide A or B. By AR109 the trace parameter is t=-A/Z for s=1, and t=-5Z/A for s=2. In particular t is negative. Set H=t^3+5, nonzero for rational t.
- For s=1, B^11=Z^3 H, so H>0. For a reduced t=-a/b with a,b positive and coprime the unique possible A,Z are a,b.
- For s=2, B^11=-(A^3/5) H, so H<0. The equation 5 b Z=a A and gcd(A,Z)=1 gives A=5b/g,Z=a/g with g=gcd(a,5). Since 5 cannot divide A, require g=5, then A=b,Z=a/5.
Thus the sign of H selects at most one chart, and t determines at most one reduced coefficient quadruple after requiring the unique positive eleventh root B of dZ^3-A^3 and all primitive conditions. A nonnegative t has no positive solution. At t=-2 (the known point P), H=-3, the chart s=1 is impossible by positivity and s=2 is impossible since 5 does not divide a=2. Consequently P is not a candidate reduced coefficient tuple. Every tuple produces a point of T_F(Q), and no point can serve two distinct tuples. There are at most 322 such quadruples.

The original exponent-labelled possibilities are also effectively reconstructible once a quadruple is known, but their multiplicity need not be one. Let v=v_5(Z), and
    M=gcd(3v+s, {v_l(Z): l!=5, l divides Z}),
taking M=3v+s if no other prime divides Z. A prime r>=5, r!=11 is eligible for the condition Z=5^k c^r exactly when r divides M and r=s mod3. Indeed the valuations give v_l(c)=v_l(Z)/r for l!=5, and v_5(c)=((3v+s)/r-1)/3; these are nonnegative integers under the stated conditions. This recovers k=(r-s)/3 and c uniquely for each eligible r. This equivalence concerns the power-form condition, not a guarantee of other local constraints. No actual factorization of unknown Z, no exponent count of 322, and no height bound are asserted.

The signed-trace direction was also reconsidered: at each good prime the projective Frey scaling twists by its quadratic class, while the cubic unit test only restricts its order-eleven character. Without independently fixing the global scale squareclass the sign-free comparison remains necessary, and one cannot simply discard the opposite trace sign. This is why the present improvement instead combines descent with analytic zeros.

## 5. Replay and limitations

After generating the inputs by the AR108/110 commands and verifying AR112's threshold certificate, run:

    node --max-old-space-size=4096 beal-search/verifyAR113.mjs

The script reads /tmp/ar110-base-filtered.json, /tmp/ar108-base.json, /tmp/ar110-traces.txt and /tmp/ar110-direct-traces.txt (optional four positional paths). It checks that both trace outputs are identical, that all 8180 regular parameters occur and that the exact filtered list is the 1308 inputs; it reuses rather than recomputes the original point counts. The standalone script was actually executed in this session twice during development and once in its final version; final result PASS as recorded in ar113-result.json. Input SHA256:
    ar110-base-filtered.json b1e0a4beabfb67b1845b63b609626471394980811eeb3beeca971285aec660c6
    ar108-base.json 974b0414f09e8b23da3e45c1935be42598c392df671495bb7d57bf5b53265cb1
    ar110-traces.txt and ar110-direct-traces.txt 928bd5bce8983b252217363947dcc7b6ad0d7097de1d26e6ef743fb470552bd0
The retained ar111-allrows.bin also matches AR112's SHA256 05ba28c8ed8e307a6901962c074bc29548a8e04eb7fd5cba0251eb3cbf80b30a. The program does not rerun AR112's exact threshold certificate or recompute the global rank; the 323 and 322 bounds depend on those preceding results and the modular/descent hypotheses.

No new particular disk has been individually excluded by this argument, no actual global logarithm space computed, no classification and no full Beal family closure. Classical restriction-of-scalars Chabauty credited to Siksek, Explicit Chabauty over number fields, Algebra Number Theory 7 (2013), 765–793, arXiv:1010.2603 (abstract checked), and the classical Strassmann theorem. The specific distinct-jet-space certificate and application to this surviving branch are PRIORITY UNRESOLVED; no exhaustive novelty audit or independent review of all dependencies. The simultaneous D=2 Stoll research commit 8a914312 is separate and preserved. Next use lower-dimensional jet incidence or actual global logarithms to isolate and classify individual occupied disks, rather than treating a collective bound as their list.
