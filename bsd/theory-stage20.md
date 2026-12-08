# BSD theory stage 20 — exact p-adic height pencil on E_34 and a characteristic-series criterion over Q_p

## Scope and actual outcome

Continue theory-stage19.md. The arithmetic target was the mixed coefficient of the two-variable Katz measure, not another census. Direct computation of the absolutely normalized local Katz measure from elliptic units was not achieved. The global finite residue moments of stages 07–08 are not its local scalar measure coefficients, and neither those values nor the one-variable modular-symbol jet determines the mixed coefficient by itself.

Instead we compute an actual projective quadratic term of the relevant two-variable characteristic series, hence of the corresponding Katz branch up to common scalar, on the already solved control E_34 at p=5, by the Perrin–Riou height formula. The calculation uses the previously established rank two and finite 5-primary Sha; we do NOT use this formula to infer either hypothesis on a curve of unknown rank.

Result: in equally normalized cyclotomic and anticyclotomic tangent coordinates the normalized height pencil has projective reduction 3X^2+4Y^2 over F_5. This is anisotropic on P^1(F_5). An improvement to stage 19 shows that anisotropy of the lowest nonzero augmentation-degree homogeneous term over Q_p suffices to exclude homogeneous character flats of a characteristic series, even if its primitive mod-p initial form has a different degree. On this control it yields a qualitative uniform p-primary capitulation bound throughout the two-variable tower, without computing an actual annihilator or presuming pseudo-null submodules vanish. No explicit value of the bound is claimed.

## Sources and exact dependencies

- B. Perrin-Riou, Arithmetique des courbes elliptiques et theorie d'Iwasawa, Mem. SMF 17 (1984), Theorem V.17 and the discussion of the CM height pencil on pp. 118–120, https://doi.org/10.24033/msmf.318 . For the precise statement and normalization used here see the explicit presentation in the November 2026 preprint below.
- M. Calonge Fabregat, Elliptic units, derived Heegner classes and the p-adic Birch and Swinnerton-Dyer quotient of CM elliptic curves of rank two, arXiv:2611.09192v1, https://arxiv.org/html/2611.09192v1 , (2.4), Theorem 3.3, Lemma 3.4 and Theorem 3.5. We use its presentation of the classical height formula and pencil, NOT its conjectural comparison with the complex BSD quotient. The preprint has not been independently peer reviewed here. The theorem explicitly assumes finite p-primary Sha on an already rank-two curve.
- Mazur–Stein–Tate, Computation of p-adic heights and log convergence, Documenta Math. Extra Volume Coates (2006), 577–614, Theorem 1.3, p.580, https://www.maths.tcd.ie/EMIS/journals/DMJDMV/vol-coates/mazur_stein_tate.pdf . The theorem's page was visually inspected: the canonical sigma series is odd, integral, and has linear coefficient one.
- Agboola–Howard, Anticyclotomic Iwasawa theory of CM elliptic curves, Ann. Inst. Fourier 56 (2006), 1001–1048, https://doi.org/10.5802/aif.2206 . Their introduction states Coates' torsion theorem and Rubin's two-variable characteristic-ideal theorem for the ordinary CM constituent. The conjugate constituent is obtained by conjugation. This is the arithmetic setting of stage 19, not a conjectural identification of arbitrary local unit moments with a characteristic series.
- Alonso–Castella–Rivero, An anticyclotomic Euler system for adjoint modular Galois representations, Theorem 4.5, p.18, https://web.math.ucsb.edu/~castella/ACR2.pdf . The page was visually inspected. The Katz functional equation involves conjugate inverse and the norm twist. The separate algebra lemma in section 5 explains the implication IF the central-branch ideal identity has been matched with our Selmer normalization; we do not use an unspecified pointwise unit as an integral formal-series unit.
- Prior exact repository inputs: stage23.json for n=34 at p=5, stage26.json for the same curve, and bsd.mjs (original 2-descent certificate). The height runner replays the latter and reads the two earlier arithmetic certificates. No new calculation of the complete Selmer group is made in this stage.

## 1. Verify the input and height conventions

E:y^2=x^3-1156x over Q has independent points P=(153/4,867/8) and Q=(289/4,4335/8). The exact existing 2-descent routine again gives lower=upper=2. The previously certified ordinary 5-Selmer corank is two (stage 23; its normalized modular-symbol measure has degree-two coefficient 3 mod 5 and smaller coefficients zero). Stage 26 records finite selected-primary Sha. In particular E(Q) rank two and finite Sha(E/Q)[5^infinity] are prior inputs to the height formula, not new consequences of the calculation here. Since the -1 quadratic twist is isomorphic over Q to E itself, restriction/corestriction and the two idempotents of Gal(Q(i)/Q) give finite Sha(E/K)[5^infinity] and rank four over K=Q(i). The two CM components each have rank two.

At p=5 the direct point count is 8, so a_p=-2, ordinary and nonanomalous. The two embeddings of i modulo 25 are 7 and 18, respectively.

Use h_+(S)=h_p(S)+h_pbar(S) and h_-(S)=h_p(S)-h_pbar(S), where h_p(S)=-log_p(sigma(t_S)/delta_S), t_S=-x(S)/y(S), x(S)=A/delta_S^2 in coprime Gaussian integers, for S in the formal group at both primes above 5 and nonsingular reduction at the bad places. Extend by quadraticity to other points. Use the bilinear convention (h(S+T)-h(S)-h(T))/2. Let H be the symmetric 2x2 matrix of h_+ on P,Q, and j the entry <iP,Q>_-.

## 2. Exact finite p-adic height computation without a numerical sigma approximation

The p-adic sigma series is odd with integral coefficients and linear coefficient one. Hence for t in 5 Z_5, sigma(t)/t belongs to 1+25 Z_5. For this precision it is therefore sufficient to compute the logarithm of t/delta.

For each S in P,Q,P+Q,iP,iP+Q,P-Q,iP-Q take k=8 and separately k=24. Compute [k]S exactly using Gaussian-integer rational arithmetic. The Gaussian gcd is computed by Euclidean division with nearest Gaussian-integer quotient. Write the reduced x-coordinate as A/B. The ideal of B is a square, since an integral Weierstrass equation has v(x)=-2v(t) whenever x has negative valuation. Thus B differs from delta^2 by a Gaussian unit, killed by the 5-adic logarithm; no square-root extraction or floating-point recognition is needed.

At either 5-adic embedding form u=t([k]S)^2/B. It is a 5-adic unit (checked by exact modular evaluation after Gaussian fraction cancellation), and

    h_p(S) = -(1/(2k^2)) log_5(u) mod 25,
    log_5(u) = (u^4-1)/4 mod 25.

All inversions are of units modulo 25. The code checks the full curve equation of each resulting multiple and that t has positive valuation at both 5-adic embeddings. The additional verifier checks the bad places: on the displayed integral model, every [k]S has negative x-valuation at the prime above 2, hence reduces to the identity (also after passing to a minimal integral equation). At each of the two primes above 17, all [k]S have integral coordinates with nonzero x-coordinate in the reduced cubic y^2=x^3, hence nonsingular reduction. There are no other bad primes. The model is minimal at 17 and 5, and the denominator formula in the stated convention applies; passage from an integral nonminimal model at 2 causes no local error for points in the formal group of that model (equivalently, rescaling the differential rescales sigma and delta by the same unit factor in their quotient). No assumption about a Mordell–Weil generator beyond the two known points is needed to determine the projective shape of the pencil: changing the rational basis multiplies the discriminant by a common nonzero factor.

Executed heights modulo 25, identical for k=8 and k=24:

| point | h_p | h_pbar | h_+ | h_- |
|---|---:|---:|---:|---:|
| P | 15 | 15 | 5 | 0 |
| Q | 5 | 5 | 10 | 0 |
| P+Q | 10 | 10 | 20 | 0 |
| iP | 15 | 15 | 5 | 0 |
| iP+Q | 0 | 15 | 15 | 10 |
| P-Q | 5 | 5 | 10 | 0 |
| iP-Q | 15 | 0 | 15 | 15 |

The parallelogram identities, CM symmetry and equality across the two multipliers are explicitly verified. The normalized quantities are

    H/5 = [[1,3],[3,2]] mod 5,
    det(H)/25 = 3 mod 5,
    j/5 = 1 mod 5.

Thus det H and j are nonzero, of valuations exactly 2 and 1 respectively.

## 3. Actual projective quadratic term from the height pencil

In the character coordinates (s,s*) of the two CM components, Perrin-Riou's characteristic leading term is a nonzero common factor times the height discriminant, provided the preceding finite-Sha and rank hypotheses hold. In the conventions cited above its matrix is

    M0 = (H + r^(-1) J)/4, r=iota_p(i), J=[[0,j],[-j,0]],
    det(s M0+s* transpose(M0))
      = ((s+s*)^2 det H - (s-s*)^2 j^2)/16.

The conjugate pairing is the transpose; the minus sign comes from r^(-2)=-1. Choose equally normalized cyclotomic and anticyclotomic tangent coordinates X=s+s*, Y=s-s*. Passing to integral augmentation coordinates with the same normalized local generator multiplies both tangent directions by the same nonzero logarithm factor (or one may keep these rational linear coordinates). The change of coordinates is invertible over Q_5. Separate rescalings by nonzero Q_5 scalars also preserve anisotropy; do not identify their individual residues without specifying the generators.

The genuine quadratic shape is therefore det H X^2 - j^2 Y^2, up to a common nonzero scalar. Dividing this HEIGHT PENCIL by 25, the exact projective reduction is

    3 X^2 + 4 Y^2 (mod 5).

Its discriminant is 2 mod 5, a nonsquare. The six projective direction values in the order (1,0),(0,1),(1,1),(2,1),(3,1),(4,1) are 3,4,2,1,1,2. None is zero.

By the two-variable CM main conjecture the appropriate Katz branch generates the characteristic ideal up to a unit after the coefficient extension, as in the cited theorem. The height formula therefore determines the projective lowest nonzero augmentation-degree quadratic part of that branch. It does NOT calculate the common absolute scalar, the p-adic period, or the full Katz measure. In particular the 3 from stage 23 is a coefficient of a differently scaled modular-symbol measure, and must not be used to set the absolute normalization of the two-variable Katz measure. We do not infer that the primitive mod-p initial homogeneous form of the entire characteristic series is necessarily this quadratic: higher-degree terms might have lower p-valuation.

## 4. Improvement to the stage-19 criterion: rational tangent anisotropy suffices

Let F be a nonzero characteristic series of a finitely generated torsion two-variable Selmer dual over Lambda=Z_p[[Gamma]], with Gamma=Z_p^2. Work also over a coefficient extension if the Katz normalization requires it. Suppose the lowest nonzero homogeneous part F_d in augmentation degree has no nonzero zero with coordinates in Q_p.

Then F has no factor gamma-1 for any primitive gamma in Gamma. Indeed writing gamma=gamma_1^a gamma_2^b, with a,b in Z_p not both divisible by p, the initial degree-one part of gamma-1 is aX+bY. If gamma-1 divides F, its initial homogeneous part divides F_d because the associated graded ring for augmentation degree is a domain. A nonzero rational vector (-b,a) is then a zero of F_d, contradicting the hypothesis. Multiplying by a common nonzero scalar or a power-series unit does not change this argument.

This improves the previous finite mod-p criterion: one may use rational tangent anisotropy even if there is no information on the higher-degree coefficients modulo p. It suffices to scale the actual lowest augmentation-degree form so that it has integral coefficients with anisotropic mod-p reduction; every hypothetical rational direction can be scaled to a primitive integral vector. It does not give the effective cyclotomic conductor bound of stage 19 section 5, which required a true primitive annihilator and control of the lowest mod-p degree.

Application to E_34: the preceding quadratic form is anisotropic over Q_5 by this argument. Both ordinary CM constituents have the same property by conjugation (conjugation preserves or reverses the character coordinates and is an invertible linear change). The product characteristic series of the full ordinary dual therefore has no homogeneous simple factor either. The localization argument in stage 19 section 4 supplies an actual second annihilator outside each homogeneous prime occurring in the zero set of an arbitrary actual nonzero annihilator. Monsky's theorem and the translated-flat argument then provide a fixed group-ring operator of augmentation 5^c that kills the nontrivial Mordell–Weil character spaces throughout the two-variable tower.

Using the no-5-torsion and Kummer descent of stage 19 section 2, there exists a uniform integer c such that all 5-primary classes of H^1(K,E_34) that capitulate in any finite pro-5 subextension of the cyclotomic–anticyclotomic compositum are killed by 5^c. We have not calculated c, enumerated the actual translated flats, or proved absence of pseudo-null contributions. This is a qualitative theorem-based consequence on a previously solved control. It does not produce global-point representatives for an unresolved curve, and the application of the rank-two height pencil used finite Sha in advance.

## 5. Separate non-circular algebra lemma about the mixed term

The functional equation for Katz's p-adic L-function uses the transformation xi -> xi^(-c) N^(-1). At a self-dual central branch the induced map on the varying character is chi -> chi^(-c). In cyclotomic and anticyclotomic coordinates the corresponding involution is

    iota(X,Y)=((1+X)^(-1)-1,Y).

The following purely algebraic result gives a way to avoid calculating the mixed coefficient, IF the appropriate branch has been identified and the functional equation is a formal-series ideal identity (rather than only a pointwise equality with unspecified units).

Suppose F^iota=uF for a power-series unit u and F has no terms of degrees zero and one. If its X^2 coefficient is nonzero, the degree-two identity forces u(0)=1 and B=0 in F_2=A X^2+B XY+C Y^2, by comparing X^2 and XY. In fact (F+F^iota)/2=((1+u)/2) F is a unit multiple of F which is invariant under iota. In the coordinate U=X/(2+X), the involution acts by U->-U exactly. Thus this representative contains only even powers of U. The same proof works with p-integral coefficients when the unit identity is integral and p odd. This lemma does not assume the Mordell–Weil rank or Sha finiteness. To turn it into an unconditional statement about a particular Selmer branch with unknown rank, one must match the central twist, ordinary CM component, Euler factors and formal unit identity, and prove the requisite orders on the two axes. The cited functional equation alone as a pointwise statement up to a p-adic unit is not used to assert that this normalization work has been completed here.

## 6. Reproducibility and next task

Artifacts:
    bsd/theory-stage20-check.mjs
    bsd/theory-stage20-results.json
    bsd/theory-stage20-verify.mjs
    bsd/theory-stage20-verify.json

The exact Gaussian fraction calculations, original 2-descent replay, saved Selmer-input checks, 28 local height evaluations (7 points x 2 multipliers x 2 embeddings), two parallelogram identities at each scale, six direction tests, and 42 bad-place tests (14 at 2 and 28 at 17) were actually executed in isolated JavaScript. The verifier re-executed the uploaded code and matched the full JSON, then tested the bad-place conditions. All passed. These are arithmetic checks of a known rank-two control, not a machine-checked proof of the external height theorem. The standalone filesystem Node CLI has not separately been run on Mac.

    node bsd/theory-stage20-check.mjs
    node bsd/theory-stage20-verify.mjs

The task of computing the local Katz measure independently of known rank remains open in this project. A concrete next direction is exact arithmetic evaluation of the interpolated Hecke values via algebraic Eisenstein–Kronecker numbers, with denominators certified before taking finite differences. Do not recover coefficients of an unknown-rank curve by invoking a height theorem assuming finite Sha. The separate, central missing arithmetic statement remains global Kummer origin of the generalized Kato class; no comparison over ray fields or other proof of this statement was obtained. No new rank equality, new rational point, proof of general BSD, or numerical percentage of theoretical completion is claimed.
