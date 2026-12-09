# BSD heat — explicit signed character obstruction at the first Kummer level

Continuation of HEAT-009 at a82f1b943d00323d931bb258ebbabd34bc97f945. This is a finite-level obstruction to using positivity of central orders in the marked-defect character method. It is not a rank converse, and it does not rule out a different arithmetic-to-analytic identity.

## 1. Hypotheses and priority audit

Retain the CM family E_D:y^2=x^3-D^2*x over Q and K=Q(i), with two marked rational points satisfying the full split affine Kummer image of HEAT-006/007 for a fixed good split auxiliary prime p>=5. Take N=1 and r=2. Put M=K(E[p],p^(-1)P,p^(-1)Q), G=Gal(M/Q), H=Gal(M/K), V=F_p^2. The assumed full image gives
    H=B x B,  B=V semidirect F_p^*,
where the complement acts by scalar multiplication on V. Write h=((U,u),(W,v)) for its two affine rows. The notation x here denotes a direct product, not a Frobenius trace. Define d(h)=dim_Fp coker([diag(u-1,v-1)|C]), C having rows U,W. Write c(h)=d(h)-mean_H d, the restriction of the centered class function c_1 of HEAT-009.

Prior art actually searched 2026-12-09: Serre, Linear Representations of Finite Groups (1977), Section 8.2 (reference identified in Brian Conrad, Mackey theory handout, Example 2.1, https://math.stanford.edu/~conrad/210BPage/handouts/mackey.pdf ; indexed text only), gives the standard little-groups method. The publisher text of A supercharacter theory and Frobenius groups, DOI 10.1007/s10801-026-01608-6, Proposition 3.1, gives the standard irreducible characters for a Frobenius group. P. Delsarte, Bilinear forms over a finite field, with applications to coding theory, JCTA 25 (1978), 226–241, DOI 10.1016/0097-3165(78)2990015-8 (publisher abstract) establishes the rank-metric association-scheme Fourier framework. Gurevich–Howe, Ranks for representations of GLn over finite fields, their agreement, and positivity of Fourier transform, https://www.sciencedirect.com/science/article/pii/S0019357721000616, Section 0.5 (publisher excerpt) treats fixed-rank matrix Fourier transforms. Thus finite-field rank Fourier coefficients and the general character method are established, not new. For arithmetic context: V. Dokchitser, R. Evans, H. Wiersema, On a BSD-type formula for L-values of Artin twists of elliptic curves, DOI 10.1515/crelle-2020-0036 (UCL abstract, https://discovery.ucl.ac.uk/id/eprint/10112651/); M. Bisatt and V. Dokchitser, On the Birch–Swinnerton-Dyer conjecture and Schur indices, BLMS 50 (2018), 1027–1034, DOI 10.1112/blms.12199 (publisher abstract). Twisted rank constraints and Artin formalism are known. Queries combined Kummer reduction index, affine group characters, fixed rank Fourier transforms and CM twists. No exhaustive proof/priority audit, no PDF was opened as a document. The candidate is the application of the explicit signed coefficients to the marked Kummer central-order method and its torsion-only correction obstruction, not discovery of character theory or the rank Fourier transform.

## 2. Exact character coefficients

For a projective line L in V^* (the space of nonzero linear forms up to scalar), choose a nonzero form l in L. The additive character exp(2*pi*i*l(U)/p) has an orbit of size p-1 under scalar multiplication. Induction from V to B gives an irreducible character tau_L. Indeed the restriction to V is a sum of distinct characters in that orbit; a B-invariant subspace must be a sum of their weight spaces, and the complement acts transitively, so it is zero or the whole space. The induced character formula gives
    tau_L(U,u)=0 if u!=1;
    tau_L(U,1)=p-1 if l(U)=0, and -1 otherwise.
This is real-valued and independent of the representative l. Distinct L give inequivalent characters by disjoint V-orbits. The remaining irreducibles are the p-1 scalar characters inflated from F_p^*: the displayed irreducibles exhaust B because their squared dimensions sum to (p-1)+(p+1)(p-1)^2=p^2(p-1)=|B|. Hence tau_L tensor tau_J are irreducible characters of H, and unique coefficients in the complex character expansion of any class function.

A direct rank case split gives
    d(h)=A(U,u)+A(W,v)+D(U,W,u,v),
    A(U,u)=1_(u=1,U=0),
    D=1_(u=v=1,U!=0,W!=0, U and W proportional).
If both diagonal entries are units in F_p, d=0; if exactly one is zero only its row can survive. If both are zero, d=2-rank(C), yielding the displayed formula.

Use the normalized inner product over H. For any L,J the terms A and the constant mean have zero inner product against tau_L tensor tau_J, by nontriviality of each factor. Only D contributes. For each one-dimensional subspace Z of V, the nonzero row pairs with common span Z contribute
    sum_(U in Z\{0}) tau_L(U,1) = (p-1)*(p*1_(Z=ker(l))-1).
The analogous sum for J holds. There are p+1 choices of Z. Thus
    sum_Z (p*1_(Z=ker(l))-1)*(p*1_(Z=ker(j))-1)
       = p^2-p+1 if L=J,
         1-p if L!=J.
Here distinct projective forms have distinct kernels in dimension two. Dividing by |H|=p^4(p-1)^2 cancels the factor (p-1)^2, proving
    <c,tau_L tensor tau_J>_H =
       (p^2-p+1)/p^4  if L=J,
       -(p-1)/p^4      if L!=J.                            (1)
The same holds for d. The coefficients include p+1 positive diagonal entries and p(p+1) negative off-diagonal entries. Their sum is (p+1)/p^4, but this small aggregate is not an estimate of a weighted sum of unequal central orders. For p=5 the respective entries are 21/625 and -4/625; for p=13 they are 157/28561 and -12/28561.

## 3. A robust obstruction to positivity

Let q be any class function on H inflated from its scalar quotient H/(V x V), or a sum of two arbitrary class functions depending on only one B factor. Every such q is orthogonal to tau_L tensor tau_J. For inflation this follows by averaging over V in each factor: the restriction of tau_L to V is a sum of nontrivial additive characters, of average zero. For row-only terms use the average of the other nontrivial irreducible over B. Hence (1) is unchanged by any such correction. This includes mean subtraction, torsion-only normalization, and additive row-wise subtraction.

If a positive scalar multiple of c+q were a nonnegative linear combination of genuine characters of H, its irreducible coefficients would be nonnegative by semisimplicity. Equation (1) contradicts this for L!=J. The same holds for any class function on G restricting to c+q, because restriction of genuine characters remains genuine. This is stronger than observing that c has negative values: it identifies specific negative irreducible multiplicities that survive an entire class of proposed corrections. It is not a claim about all conceivable weights, nonlinear operations, or analytic identities specific to E.

There is also a CM-specific observation at every fixed level N, not just N=1. For a class function f on G supported on G\H, the logarithmic Euler functional of HEAT-009 vanishes identically in its absolutely convergent half-plane. Indeed split prime powers stay in H. For inert primes g is outside H and g^j is outside precisely for odd j; CM gives alpha+beta=0 at such primes so alpha^j+beta^j=0 for odd j. For even j, f(g^j)=0. Thus changing the values only on the inert coset cannot alter this Euler functional or remove the signed obstruction on H. This argument concerns the common good unramified factors. It does not assert a global nonvanishing theorem.

More explicitly, for any rational permutation-character combination f on G and its restriction f_H, the same functional over Q equals one half of the corresponding logarithmic Euler functional for E/K weighted by f_H. Split primes give two degree-one factors with equal weights because f is G-conjugacy invariant. Inert primes give one degree-two factor; the Q expansion has only even powers j=2k and its denominator 2k supplies the factor one half. This is an exact Euler identity, not a claim that the original prime series converges centrally. With common omitted factors, continuation of the finite-level meromorphic products by the base-change construction of HEAT-009 gives equality of the corresponding normalized central orders as well.

Consequently, a proof based solely on replacing the given weight by a positive genuine-character combination while preserving its split character up to the corrections in Section 3 cannot succeed. Even on H the coefficient of every off-diagonal tau_L tensor tau_J is strictly negative. Positivity of individual orders of holomorphic twisted L-functions is not enough to control a signed combination. No assertion that these particular twist orders are independent, positive, equal, or nonzero is made. Additional CM-specific coincidences between L-functions or relations among their orders might change the analytic problem and are not ruled out.

## 4. Marked rational vectors cannot directly supply these components

For any finite division extension M of the marked points, E(M) tensor_Q here means E(M) tensor_Z Q. A division point R with p^N R=P has R tensor 1 = p^(-N) (P tensor 1), fixed by every element of Gal(M/Q). Torsion has zero image. Thus the rational span of all such division points contributes only to the trivial representation. In particular it cannot by itself furnish the tau_L tensor tau_J components in (1). This is an elementary observation, not a new Mordell–Weil rank theorem; other points in E(M) could contribute nontrivial representations. The equality between arithmetic multiplicities and analytic orders is exactly the additional kind of information one would need and is not assumed.

## 5. Exact replay and handoff

The companion script enumerates all pairs of affine rows for p=3,5,7 and r=2,N=1, evaluates d independently by the rank cases, verifies d=A+A+D, computes the normalized character numerators directly and checks every entry in (1). It executed PASS in the JavaScript tool environment for 96,760 group elements and 116 character-coefficient entries. p=3,7 are algebraic fixtures only, not good split CM applications in Q(i). The proof is uniform in p; finite checks do not prove an analytic theorem. No actual curve-rank experiment, twisted central-value computation, full Node suite, or proof-assistant verification ran.

Added HEAT-010 to ORIGINAL-PROOFS.md as candidate application, priority pending, with prior rank-Fourier and character literature explicitly excluded from novelty. Next: investigate whether the off-diagonal twists admit a structural relation or an independent bound (for example via their monomial inducing fields), or abandon this positivity method. Do not iterate more fixed-level moments merely to restate the obstruction. No BSD or RH proof, no bound on R_N.
