# BSD theory stage 17 — a complete mod-5 sieve for the E_34 modular fibers

## Scope and actual result

Continue theory-stage16.md. This is a uniform obstruction on the known rank-two control, not a census of new curves. Let K=Q(i), F=K(sqrt(34)), D=D_34:y^2=x^3+4*34^2*x, D_1=X_0(32):Y^2=X^3+4X, and let d_1:X_0(608)->X_0(32) be the degree-20 forgetting map. Let f:E_34->D be the rational two-isogeny of stage 14. Untwisting over F identifies D with D_1 and commutes with the CM endomorphism i.

We prove: for EVERY R in D(K) not in 5D(K), the geometric fiber of d_1 over its untwisted modular point is a single degree-20 closed orbit over F. This follows from two complete finite reduction tables and the exact rank-two certificate for E_34. In particular it applies to every representative of the nonzero stage-15 CM target, not merely the six points tested in stage 16. It does NOT prove that the entire global degeneracy image is divisible by 5, nor exclude fibers at points divisible by 5, arbitrary non-fiber divisors, or all possible auxiliary extensions.

## Sources and conventions

The modular formulas are those of Leonardo Colo, *Oriented supersingular elliptic curves and class group actions*, appendix A, printed pp. 233–238, https://www.leonardocolo.com/documents/thesis/PhD_Thesis.pdf . Pages with generalized model and forgetting maps were inspected visually. The generalized equation y^2+4xy+8y=x^3+2x^2 becomes Y^2=X^3+4X by X=x+2,Y=y+2x+4. The first map to level 16 gives t=Y/X-2; subsequently u=t^2/(t+2), v=u^2/(u+4) and j=(v^2+256v+4096)^3/(v^4(v+16)). Use the origin and sign convention of stage 16. The exact group-law and Frobenius conventions are unchanged. Standard Frobenius action on prime-to-residue-characteristic torsion and the modular fiber identification from stage 16 are the only external arithmetic facts needed for the sieve, in addition to the Mordell–Weil theorem and the previous exact 2-descent rank bound.

## 1. Complete reduction tables, not a sample of global points

For r=29,89,197, verify r is prime and that both -1 and 34 are squares in F_r. The pairs of square roots used to orient the reductions are:
- r=29: sqrt34=11, roots of -1 are 12,17;
- r=89: sqrt34=37, roots of -1 are 34,55;
- r=197: sqrt34=25, roots of -1 are 14,183.

These choices correspond to actual degree-one places of F; the two square roots of -1 specify different embeddings of K while the selected sqrt34 can be kept fixed.

Enumerate every point of D_1(F_r), including the origin, by square-residue lists. For each affine point at which the displayed modular map is defined and j !=0,1728, use the model y^2=x^3+A*x+B, A=3j/(1728-j), B=2j/(1728-j). Compute its point count and trace a_r. When the discriminant of X^2-a_r X+r modulo 19 is nonsquare, use the companion action x -> -r/(x+a_r), infinity -> 0 to enumerate all projective cycles. A 20-cycle is a certificate of a transitive geometric fiber over F. A cycle of length 5 or 10 in the computed permutation implies that the corresponding global image contains an element of order 5. All three residue characteristics are prime to the level and 19. At the points actually classified as good, the model has good reduction and no exceptional automorphism; twists of the underlying elliptic moduli point do not affect its projective action.

The exact output is:

| r | #D_1(F_r) | #5D_1(F_r) | certified cycle types | omitted |
|---:|---:|---:|---|---:|
|29|40|8|32 with (20)|8|
|89|80|16|72 with (20)|8|
|197|200|40|160 with (5,5,5,5), 32 with (10,10)|8|

There are 43 independently recomputed model point counts (4,15,24 distinct j values respectively), by the direct pairwise (x,y) oracle rather than by the square-residue list. All match exactly. Every omitted point is killed by 8 and belongs to 5D_1(F_r); the proof only uses these checked containments and does not require that the list is identified with a complete cusp divisor. Therefore every point outside 5D_1(F_r) has a 20-cycle at r=29 or 89, and an element with order divisible by 5 at r=197. In particular the quotient at every listed prime has order 5. The latter prime is an additional independent control, not required for the theorem.

## 2. Linear forms in the selected CM component

The global source points are P=(153/4,867/8) and Q=(289/4,4335/8) on E_34. Write P'=f(P),Q'=f(Q) on D and use their untwisted coordinates from stage 16. On the quotient modulo 5, define e=3+4i in Z[i]/5. It is the idempotent projecting to the branch i=2 modulo 5, because its values at i=2,3 are 1,0 respectively. Its complementary idempotent is 1-e, or equivalently its Gaussian conjugate modulo 5. Computing with the integer endomorphism [3]+[4]i is sufficient for the finite quotient; it need not be an actual idempotent before reduction.

For each choice of the residue square root of -1, enumerate the 25 pairs (a,b) modulo 5 and the ENTIRE coset
    e(aP'+bQ') + 5D_1(F_r)
after untwisting and reducing. No assumption on the unknown global representatives is required for this calculation: any reduction of a global 5-multiple lies in the displayed finite image, even when coordinates of that global point have poles (properness and good reduction define the reduction homomorphism at every point).

The quotient is one-dimensional over F_5. At r=29 with i->12 it is the active e-component, and with i->17 it is the complementary component: e kills the quotient for the second root. The same holds at r=89 with active root 55 and inactive root 34, and at r=197 with active root 14 and inactive root 183. The computed active quotient forms, with generator chosen as the reduction of e(Q') when nonzero, are exactly
    L_29(a,b)=b,
    L_89(a,b)=3a+b,
    L_197(a,b)=b.
For each nonzero value of each form, every point in the corresponding finite coset is certified (20 at 29 and 89; cycles divisible by 5 at 197). The runner verifies all coset sizes, both root choices, the zero-kernel equivalences, and the independent forms at the first two primes.

The determinant of [[0,1],[3,1]] is 2 mod 5. Thus for every nonzero (a,b) at least one of 29,89 is a witness; the 24 nonzero pairs are all covered. This is a proof for every representative of these residue classes, not an extrapolation from finite point samples.

## 3. Prove the basis is complete modulo 5 without an elliptic-unit hypothesis

Replay the original exact 2-descent certificate of bsd.mjs on P,Q:
    n=34, lower=2, upper=2, sha2Dimension=0.
Consequently rank E_34(Q)=2. This statement does not require Sha finiteness at 5 or any elliptic-unit comparison. The degree-two isogeny gives rank D(Q)=2. The quadratic twist by -1 of the equation of D is literally the same short Weierstrass equation, so the usual invariant/anti-invariant decomposition under Gal(K/Q) gives rank D(K)=4. Explicitly the nontrivial automorphism of K sends i to -i; multiplication by i interchanges the rational invariant and anti-invariant rational Mordell–Weil spaces.

Since p=5 splits in K, the CM action on D(K)/5D(K) splits into its two idempotent summands. D(K)[5]=0: at either place over 5, the curve has good reduction, the local field is Q_5, its reduction has order 8 (equivalently the prime-to-5 isogeny from E_34), and the formal group over Q_5 has no 5-torsion. Directly the order can also be counted on y^2=x^3+4*34^2*x modulo 5. Thus D(K)/5D(K) has dimension 4 over F_5.

The two forms of §2 show that the classes eP',eQ' are linearly independent: a relation in the global quotient would reduce to zero in both active finite quotients, so both coefficients would vanish. Complex conjugation fixes P',Q' and interchanges e and 1-e, yielding independence of (1-e)P',(1-e)Q' in the complementary summand. The four classes together are independent and the dimension is four. They are therefore a full basis. No claim is made that P',Q',iP',iQ' generate the full integral group without a prime-to-5 index; only the quotient modulo 5 is needed here.

## 4. Uniform irreducibility theorem over the fixed field F

Let R in D(K) be any point whose class modulo 5 is nonzero. Express its class in the basis above. If its selected e-component is nonzero, choose r=29 or 89 with nonzero corresponding form. At the active root, the complementary component reduces to zero in the finite quotient, as verified in §2 (or by the one-dimensional idempotent decomposition). Consequently the actual reduction of the untwisted R belongs to a coset consisting solely of points certified with a 20-cycle.

If only its complementary component is nonzero, apply complex conjugation on K, extended to F fixing sqrt34; equivalently use the opposite root of -1 at the chosen prime. This switches the components and preserves the modular fiber degree and transitivity (the maps are defined over Q). The same proof applies. This covers all 624 nonzero elements of the four-dimensional global quotient by the independent two-dimensional coverage argument. The runner explicitly enumerates the 24 nonzero pairs for the selected component; the passage to both components is a mathematical consequence of conjugation and the dimension calculation, not an additional 624-element test count.

A good reduction with j!=0,1728 gives an actual projective Frobenius permutation in the global fiber (stage 16). Thus the fiber above R is noncuspidal and irreducible of degree 20 over F. No factorization of a degree-20 number field is necessary.

Corollary: no R outside 5D(K) has an F-rational cyclic-19 lift, nor any rational divisor supported on its fiber whose degree is prime to 5. Over any finite extension of F of degree prime to 5 this degree divisibility persists: the projective image contains a 5-element, its restricted subgroup has index prime to 5, and an order-five subgroup acts freely on P^1(F_19), because a point stabilizer has order 19*18 prime to 5. Hence all restricted orbits have degree divisible by 5.

We do NOT assert full PGL_2 image for every R in this theorem, or persistence of transitivity through all pro-5 extensions. Those stronger properties were proved only for the six individually certified fibers in stage 16. A single 20-cycle need not by itself prove them.

## 5. Consequence and limits for the trace route of stage 15

The mod-5 target (3,3) of stage 15 in the e-component is nonzero. Its half-target (4,4) is nonzero as well. The theorem excludes obtaining a smaller orbit by replacing either with ANY other representative in D(K), including arbitrary complementary component or arbitrarily high height. For any R outside 5D(K), every F-rational integral divisor supported on the fiber is a multiple of the full degree-20 fiber. Its first degeneracy pushforward, after subtracting the corresponding degree at the infinity cusp, is a multiple of 20R, and the second is zero by the Hecke trace a_19=0. Taking the anti-trace for the quadratic twist preserves the factor 5.

If R is inside 5D(K), any rational divisor supported on its fiber has first pushforward equal to its degree times R after subtracting its degree at the origin on X_0(32); this first coordinate is already divisible by 5. In that case the second pushforward could still be useful, and the theorem says nothing about orbit sizes at such R. It also says nothing about rational divisors whose support lies above non-anti-invariant base points, combinations of partial orbits above different points, or independent maps of Jacobians. Do not conclude that the complete global image L, or either of its Atkin–Lehner sign parts, is contained in 5M. No global saturation or nonsaturation is proved.

This closes a broad part of the attempted fiber search with a uniform certificate, not a proof of rational origin of the Kato class on a curve of unknown rank. All work is on E_34, which already has known rank two.

## 6. Actual execution and handoff

The companion theory-stage17-check.mjs reuses the exact rational curve arithmetic and modular map from stage 16, executes the original rank certificate and the complete finite tables, independently checks 43 point counts, enumerates both root choices and 25 coefficient pairs per prime, and verifies all 24 nonzero CM classes are covered by the first two primes. The full report includes 320 reduction points with exact traces and cycle types where defined, omitted points, coset sizes, linear forms and witness primes. All executed assertions passed in isolated JavaScript before uploading. The Node filesystem CLI was assembled from these functions, not separately run on the user's Mac. The published scripts still contain the original stage-16 helper functions; the entry point is run17.

Replay:
    node bsd/theory-stage17-check.mjs

No new rational point, global Jacobian Mordell–Weil image, exceptional lift, or general rank equality has been computed. No proof-assistant verification or claim of research priority is made.

Next substantive task: do not keep searching different representatives of the same nonzero mod-5 target. Either construct partial orbit divisors above 5-divisible points and compute their OTHER degeneracy coordinate, or move to divisors not supported over the anti-invariant twist points and independently compute their integral image. A promising concrete route is to examine rational points on the quotients by the Atkin–Lehner involution and their corresponding degree-two divisors, with verified pushforward, rather than enlarge the same fiber search. The standard old–new gluing still has the critical retraction ideal of stage 14, so even a new image vector on the known-rank control would not by itself prove BSD.
