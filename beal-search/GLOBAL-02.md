# GLOBAL-02 — Uniform large-exponent discriminant gap via a 2-isogeny and the cube gap

## Status and scope

Continue the universal objective of GLOBAL-01. No fixed core, fixed coefficient or fixed residual characteristic is imposed. We establish an unconditional necessary inequality for ANY primitive positive perfect-power triple with sufficiently large maximal exponent. We do not establish the opposing upper bound and do not claim a proof of Beal, a new excluded signature, or scientific priority. This is a more concrete target for a global height argument, not an actual new upper bound on the exponents.

Prior art is substantial: Zeng Chunping, *The Discriminant Structure of Frey Curve Isogeny Classes: Crater–Peak Duality, the Volcano Law, and a Mass Criterion* (preprint dated 5 November 2026), https://hexagonmath.org/2611.00085v1, gives the model-discriminant formulas and studies the largest discriminant in the isogeny packet. The 2-isogeny construction is classical. Our exact large-exponent gap below uses the elementary gap between two cubes; we have not established priority for this specialization or independently reviewed that preprint. Darmon–Granville, *On the Equations z^m=F(x,y) and Ax^p+By^q=Cz^r*, BLMS 27 (1995), 513–543, DOI 10.1112/blms/27.6.513, gives finiteness for fixed hyperbolic signatures. Do not treat either result as proving a uniform height upper bound. The survey Ratcliffe–Grechuk (2025), DOI 10.1016/j.exmath.2025.125688, provides the solved-signature landscape.

## 1. A concrete curve with the same conductor

Let a=A^p, b=B^q, c=C^r=a+b, where A,B,C>1 are pairwise coprime positive integers and p,q,r>=3 are arbitrary integers. Write R=rad(abc), L=log c and Emax=max(p,q,r). Unit bases in the original positive Beal problem are separately excluded by Mihailescu or the direct all-unit check. Nothing here assumes the normalized exponents are prime.

Start with E: y^2=x(x-a)(x+b)=x(x^2+u*x+v), u=b-a, v=-ab. The standard quotient by the rational point (0,0) is
    E0: Y^2=X(X^2-2u*X+(u^2-4v))
       =X(X^2-2(b-a)*X+c^2).
Indeed X=x+u+v/x=y^2/x^2 and Y=y(1-v/x^2) satisfy the displayed equation, since (X-u)^2-4v=(x-v/x)^2. The map extends to the elliptic curves, sends infinity to infinity, and has degree two (solve a quadratic for x generically). In particular this is a rational 2-isogeny. It preserves the conductor and all odd-adic Galois representations (the inverse on odd torsion follows by composing with the dual and inverting multiplication by 2). Thus taking the quotient is useful for discriminants, not a way to manufacture an independent odd-residual representation.

The integral model invariants are
    c4(E0)=16(u^2+12v),
    c6(E0)=64u(36v-u^2),
    Delta(E0)=256v(u^2-4v)^2=-256ab c^4.
The prime supports of a,b,c remain distinct. At every odd prime l dividing abc, either v=0 mod l with u a unit, or u^2=4v mod l with v a unit. In both cases c4 is a unit. Hence the model is minimal multiplicative there, and every other odd prime is good.

We need a uniform correction at 2 rather than confusing the model discriminant with the minimal one. If an integral minimal model is reached by a scaling with v2 of the scaling factor k>0, then v2(c4)>=4k and v2(c6)>=6k. For k>=3, c4 first forces u even. Since gcd(u,v)=1, v is odd. Write u=2w; then
    c4=2^6(w^2+3v), c6=2^9*w*(9v-w^2).
If v2(c4)>=12 then w^2+3v=0 mod64, so w is odd and 9v-w^2=3(w^2+3v)-4w^2 has valuation exactly two. This gives v2(c6)=11, contradicting v2(c6)>=18. Therefore k<=2. No exact minimality at 2 is claimed, but the discriminant can lose at most a factor 2^24. Consequently, with D=|Delta_min(E0)|,
    D >= 2^(-16) ab c^4.

The conductor N=N(E0)=N(E) satisfies N<=2^7 R: exactly one of a,b,c is even, all odd bad primes are multiplicative, and the general conductor exponent at 2 over Q is at most 8. Reference: reviewed LMFDB conductor knowl https://www.lmfdb.org/knowledge/show/ec.conductor, citing Tate and Silverman, and MIT 18.783 lecture 24. This deliberately uses a crude absolute bound, not a delicate 2-adic case classification.

## 2. A uniform theorem with adjustable slope

For real 6<alpha<17/2 define
    M_alpha = max(ceil(alpha), ceil(4 alpha/(17-2 alpha))),
    delta_alpha = min(5-7 alpha/12, (17-2 alpha)/6)>0.
If Emax>=M_alpha, then
    D >= 2^(-16-7 alpha) N^alpha c^delta_alpha.             (G2)

Proof. Since rad(a)<=A=a^(1/p), etc.,
    log R <= log(a)/p + log(b)/q + L/r.
Write U=log a, V=log b, so 0<U,V<L. Our basic difference is
    log(ab c^4)-alpha log R
      >= (1-alpha/p)U + (1-alpha/q)V + (4-alpha/r)L.       (*)

Case I: at most one exponent equals 3. Replace each exponent e by min(e,alpha) in the upper bound for log R; this only weakens the lower bound. Now the two summand coefficients are nonpositive and can be evaluated at L. The smallest two actual exponents are at least 3 and 4, while Emax>=alpha supplies a capped exponent alpha. Hence
    (*) >= [6-alpha(1/3+1/4+1/alpha)] L
         = (5-7 alpha/12)L.
This is positive even at alpha approaching 17/2, since 17/2<60/7.

Case II: precisely two exponents equal 3; write e=Emax for the third. If the large exponent is on c, substitute U,V<=L in the negative coefficients, giving (6-2alpha/3-alpha/e)L. If it is on a summand, say b, the other summand and c are cubes. The exact difference of two distinct positive cubes is at least c^(2/3): if c=C^3 and a=A^3 with A<C, then
    b=C^3-A^3 >= C^3-(C-1)^3 >= C^2.
Thus V>=2L/3. Since e>=alpha, its coefficient 1-alpha/e is nonnegative. Substituting U<=L in the other summand gives
    (*) >= [5-2alpha/3+(2/3)(1-alpha/e)]L
         = [(17-2alpha)/3 - 2alpha/(3e)]L.
The bound when the large exponent is on c exceeds this last expression by (1-alpha/e)L/3>=0. By e>=4alpha/(17-2alpha), both expressions are at least (17-2alpha)L/6. The all-three-cubes case cannot occur under Emax>=M_alpha. This proves the claimed lower bound delta_alpha L for (*), uniformly over all arrangements of the exponents. Combining with D>=2^-16 ab c^4 and R>=N/2^7 proves (G2). No enumeration of signatures or possible solutions occurs in the proof.

The role of the cube gap is important. Merely bounding U,V<=L and capping the largest exponent would give the threshold 15/2 for the two-cube family (5/(2/3)). The arithmetic fact that one summand is a difference of cubes improves the asymptotic threshold to 17/2. For the other signatures the threshold from the same argument is 60/7. This is why the universal bound uses 17/2. No optimality claim over actual solutions is made.

## 3. Explicit numerical form and precise missing statement

Taking alpha=42/5 gives M_alpha=168 and delta_alpha=1/30 (the other-signature gap is 1/10). Since 16+7*42/5=374/5<75, (G2) yields the particularly simple unconditional necessary condition
    |Delta_min(E0)| >= 2^(-75) N^(42/5) c^(1/30)
    whenever max(p,q,r)>=168.                              (G2-explicit)

It is uniform over all bases and all exponent arrangements. Since R<=c^(1/p+1/q+1/r)<=c and N<=2^7 R, one also has c>=N/2^7. In particular D>=2^(-76) N^(253/30), if desired. Neither statement is an upper bound or a contradiction.

Here is a precise weaker-than-Szpiro height target: prove an effective constant K such that
    |Delta_min(E0)| <= K N^(42/5)
for the indicated family of 2-isogenous Frey curves, independently of the bases and exponents. Under that extra inequality,
    c <= (2^75 K)^30,
    Emax <= 30*(75+log2 K)
for every primitive solution with Emax>=168, because c>=2^Emax. This would give an effective bound on every large signature without enumerating them separately. It would leave the finitely many small signatures (all exponents <168) to other arguments. It is not a proof of Beal: K has NOT been obtained and the small signatures are not all disposed of here.

More generally, an inequality D<=K_alpha N^alpha for any fixed alpha<17/2 in the indicated range implies a uniform bound on the large exponents. By Darmon–Granville, together with FLT for the all-three-cubes signature, the finite remainder consists of finitely many possible primitive triples. This gives conditional finiteness, not emptiness or automatically effective finiteness of the remainder.

Equivalently, if there were an infinite sequence of distinct primitive positive counterexamples, Darmon–Granville implies Emax tends to infinity along that sequence (each bounded finite set of signatures has finitely many solutions). Applying (G2) for every fixed alpha<17/2 and using c>=2^Emax gives
    liminf log|Delta_min(E0)|/log N >= 17/2
along that sequence. For each alpha the additional factor c^delta eventually exceeds the fixed power of 2. The conductor is >1 for these elliptic curves; no assumption that N grows is required for this argument. A proof of a uniform asymptotic upper slope strictly less than 17/2 on these curves would therefore rule out infinitely many primitive counterexamples. Again it would not automatically exclude a finite exceptional set.

## 4. Why this is not yet a breakthrough

The full Szpiro conjecture predicts upper slope 6 (with an arbitrary positive epsilon). Our missing upper slope 8.4 on a restricted family is substantially weaker, but still not known. Known unconditional estimates of exponential type, e.g. Stewart–Yu for abc triples, do not imply any fixed polynomial discriminant/conductor upper bound. Hector Pasten, *Improved bounds for Szpiro's conjecture*, arXiv:2609.17390 (15 September 2026), https://arxiv.org/abs/2609.17390, reports log Delta << N log log N in general and log Delta << N for semistable curves. These are valuable but of a different order than log Delta <= (42/5) log N + O(1). The latter must not be inferred from them. The recent isogeny-packet preprint already recognizes that comparing members of the packet by isogenies does not bound their absolute discriminants. Our use of the packet and the cube gap changes the required target, not the available upper-bound theorem.

Next serious research problem: find a genuinely new conductor-height argument for the specific model E0, ideally using the fact that its three discriminant factors are perfect powers on disjoint supports. A proof of an absolute upper bound at slope <17/2 for the relevant curves would be major progress. Do not report the formulation of this target as its proof, and do not return to merely adding fixed-core stages.

## 5. Reproduction

Run node beal-search/verifyGLOBAL02.mjs. Exact JS BigInt computations ran in the connector runtime: 2519 coprime pairs verify invariants and the polynomial identity for the quotient map, 8650 odd-prime checks, 8192 residue pairs check the 2-adic invariant scaling bound, 999 cube-gap fixtures, and exact rational endpoint checks for nine alpha values. These are implementation controls; the uniform inequalities are proved above and not inferred from a search of hypothetical solutions. The new CI is prepared but not yet observed. No exhaustive literature priority audit or independent review of the specialized bound. No claim of an unconditional conductor-height upper bound or a solution of Beal.
