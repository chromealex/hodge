# BSD heat — kernel-polynomial compression and scalar trace moments of the tame theta element

Continuation of HEAT-031 at 2ed14d1ec29a883e0a2c04042e91abfb8914f9dd. This stage supplies a new exact evaluation of the same actual E34 tame theta element, using a line-kernel formula and an independent JavaScript implementation. It also proves a scalar Artin--Schreier trace formula under explicit Frobenius hypotheses. The test prime is still p=5, for which base primary vanishing was known. No uniform nonvanishing or high-prime certificate is claimed.

## 1. Scope and established inputs

Keep E_D:y^2=x^3-D^2*x over K=Q(i) with positive even squarefree D, the good test prime p>=5 and admissible split q of HEAT-030. Let f be an integer conductor modulus for the CM character, prime to p and q, and N=fq. The genuine residual theta expression of HEAT-031 is the input, in the same fixed period convention:
    b_j(P)=1/(4N) sum_(alpha in (O_K/N)^*, lambda(alpha)=j)
                        epsilon(alpha)^(-1) Z([alpha]P).
Here P generates E[N] as an O_K/(N)-module, Z is the periodic Eisenstein value E_1^*, epsilon is the finite unit character of the primary-generator formula, and lambda is the projection onto the degree-p ring-class quotient at q. The dependence on an arbitrary generator is exactly the unit/translation ambiguity proved in HEAT-031; residual order is unaffected. No identification with Jaswal's quaternion expression is assumed. The explicit epsilon, f=68, and lambda for D=34,q=41 are as in HEAT-031, not asserted for arbitrary twists without checking their conductor and character. For the general algebra below only the conductor support, the CM unit relation and the stated finite-group quotient are needed.

Literature checked in this turn, 2026-12-09: NIST Digital Library of Mathematical Functions, https://dlmf.nist.gov/23.10, equations 23.10.1--2, actual HTML lines 40--65, gives the Weierstrass addition formulas. The indexed abstract of Miret, Moreno and Rio, Generalization of Velu's formulae for isogenies between elliptic curves, Publ. Mat. extra (2007), 147--163, https://ddd.uab.cat/pub/pubmat/pubmat_a2007vEXTRA/pubmat_a2007vextrap147.pdf, discusses the standard kernel-point power-sum approach; no full PDF was opened or analyzed here. The classical special-value formula, torsion integrality and CM reciprocity are inherited from the source-checked HEAT-030/031 arguments, not independently re-established in this stage. Kernel polynomials, batch inversion, finite-field traces and Artin--Schreier theory are standard. No exhaustive literature or independent specialist audit. The candidate contribution is the specialized compression of this theta sum and scalar-moment formula, with a second implementation on the actual fixture; priority pending, not a worldwide originality claim.

## 2. Kernel-polynomial identity removes the q-torsion Eisenstein values

Let S be a nonzero torsion point of order prime to pq, and let H be a cyclic subgroup of E[q] of order q. The two orders are coprime, so S+R is never the origin for R in H. Also x(S) differs from x(R) for every nonzero R in H, both before and after reduction at p: equality would identify S with R or -R, which is impossible by the good-reduction injectivity on prime-to-p torsion. Let
    h_H(X)=product_(pairs {R,-R} in H minus {O}) (X-x(R)).
This is the usual monic kernel polynomial of degree (q-1)/2. Work initially in characteristic zero with the specified differential; all the torsion values and denominators are integral at p by HEAT-030. The periodic linear correction to Weierstrass zeta is additive, so its addition identity gives
    Z(S+R)=Z(S)+Z(R)+(y(R)-y(S))/(x(R)-x(S)).
The terms Z(R) cancel under R -> -R by oddness. For each unordered pair the sum of the two slopes is
    (y(R)-y(S))/(x(R)-x(S))
      +(-y(R)-y(S))/(x(R)-x(S))
        =2y(S)/(x(S)-x(R)).
Thus the exact identity, before reduction, is
    sum_(R in H minus {O}) Z(S+R)
       =(q-1)Z(S)+2y(S) h'_H(x(S))/h_H(x(S)).           (1)
The rational function evaluation can be done without constructing h_H as a polynomial, by summing the reciprocals of its linear factors. Since p divides q-1 for admissible q, the first term of (1) vanishes after reduction at p. The compressed sum is
    K(S,H)=2y(S) h'_H(x(S))/h_H(x(S))                  (2)
in the actual residue field. In particular NO computation of Z on q-torsion or on the conductor-torsion part is required for this residual formula. This identity is a direct consequence of addition and is not a new general isogeny theory.

The CRT decomposition of the torsion generator P gives P_f+P_q=P, with P_f and P_q generating their respective CM torsion modules. The decomposition of the unit alpha modulo N is a pair alpha_f in (O_K/f)^* and alpha_q in (O_K/q)^*. The conductor part determines epsilon(alpha), while the q-part determines lambda. In the split q-torsion plane, alpha_q ranging over units gives the complement of the two coordinate axes; its nonzero elements partition into the q-1 non-axis one-dimensional F_q subspaces H, each of size q-1 after removal of the origin. Here F_q is the coefficient field of the abstract q-torsion module, not the characteristic-p coordinate field. The character lambda on the split coordinate ratio is invariant under multiplication by a nonzero rational scalar modulo q, hence constant on each of these lines. Summing over a line gives exactly (2) with S=[alpha_f]P_f. Therefore the genuine residual coefficients become
    b_j=1/(4N) sum_(alpha_f,H, lambda(H)=j)
                       epsilon(alpha_f)^(-1) K(S,H).    (3)
This is an exact grouping of the original HEAT-031 sum, not sampling or an approximation to complex values. Batch inversion of the (q-1)/2 nonzero factors x(S)-x(R) needs just one field inversion and O(q) multiplications per pair. For example compute prefix products, invert the total product, and walk backwards to recover each reciprocal. No claim of sublinear total complexity in q is made: the kernel roots still need to be obtained.

## 3. Combined Gaussian-unit and Frobenius compression

The diagonal action of any Gaussian unit v on (alpha_f,H) does not change lambda, since its split coordinate ratio is 1 or -1 and p is odd. The finite character satisfies epsilon(v alpha_f)=v^(-1) epsilon(alpha_f), because the Hecke value on a principal ideal is unchanged by changing its generator by v. The Eisenstein values satisfy Z([v]T)=v^(-1) Z(T); equivalently this follows for (2) from x([i]T)=-x(T), y([i]T)=i y(T) and the transformation of the kernel roots. Thus epsilon(alpha_f)^(-1) K(S,H) is invariant under the diagonal unit action. It is legitimate to quotient these pairs by the unit action, keeping the orbit multiplicity.

In a split good test-prime setting in which the CM Frobenius is pi, assume its chosen scalar satisfies epsilon(pi)=1 (as in the fixture), and let h=lambda(pi) in F_p. If the torsion is realized over k=F_(p^d), Frobenius permutes the pairs, shifts lambda by h and sends the weighted value to its p-th power. If the action of <Frob, units> on a set of pairs is free of size 4d, then taking one representative per such orbit and multiplying its complete Frobenius contribution by 4 counts that orbit exactly. For nonfree orbits one must instead account for stabilizers, not blindly multiply by 4d. The special formula below requires this freeness and h!=0; it is not assumed for inert p or arbitrary q.

For the actual (D,p,q)=(34,5,41) and f=68, the earlier field k=F_5[z]/(z^80+4z^16+2) has d=80, pi=-1-2i and h=1. There are exactly 2048 conductor units and 40 q-lines. The number of pairs is 81920, representing 81920*40=3276800 original residues. The combined action is free: the companion program checks all 320 distinct pairs in every orbit, all orbit closures, and coverage of the entire pair set. Equivalently a Frobenius power acts as a Gaussian unit on the conductor generator and as the same unit up to rational scalar on a q-line only for the identity among the 80 powers and four units. The resulting number of representative pairs is 256. The prior direct HEAT-031 algorithm evaluated 40960 representatives of Frobenius orbits of individual residues. Each new pair evaluation needs 20 denominators, so there are 5120 denominator factors in the main kernel summation, plus auxiliary grid and generator costs and four independent direct slope-sum checks. There are 256 batch inversions in that main summation. The count 160-fold concerns representative OBJECTS, not an asserted measured speedup. It reduces the main number of denominator factors eight-fold; no runtime comparison or asymptotic uniform bound is claimed.

## 4. Scalar moments by an Artin--Schreier trace

Let s_j be the sum of weighted kernel evaluations at representatives of label j, before the unit multiplicity and normalization. Under the freeness hypotheses in Section 3, the reduced coefficients are
    b_j=N^(-1) sum_(j0,k with j0+k*h=j mod p) Frob^k(s_j0),
with 0<=k<d. The factor 4 of the Gaussian units has canceled the denominator 4 in (3). Assume h!=0; then p divides d, since a full Frobenius orbit fixes the label. There exists u in k with u^p-u=h: the image of Frob-1 is the trace-zero hyperplane, and the trace of h to F_p is d*h=0. One can choose u in F_(p^p) inside k. For every integer r>=0 define the scalar
    T_r=N^(-1) sum_(j0) Tr_(k/F_p)((u+j0)^r s_j0).
Let M_r=sum_j j^r b_j be ordinary power moments, with the exponent-zero convention j^0=1 even at j=0. Expanding the trace using Frob^k(u)=u+k*h gives the exact triangular identity
    T_r=sum_(a=0)^r binom(r,a) u^(r-a) M_a.             (4)
Indeed each trace term has the factor (u+j0+k*h)^r and the indicated Frobenius conjugate of s_j0. The left side is a scalar in F_p. Consequently T_0=T_1=...=T_(r-1)=0 if and only if the corresponding M's vanish, and in that situation T_r=M_r. For 0<=r<p the coefficient c_r in the expansion in T=sigma-1 of sum_j b_j sigma^j is sum_j binom(j,r) b_j; the polynomial binom(j,r) has leading coefficient 1/r!. Therefore the first nonzero scalar trace moment of order r gives the first nonzero augmentation coefficient c_r=T_r/r!. In particular, if T_0=T_1=0, then
    c_2=T_2/2.                                          (5)
One may certify nonvanishing by three scalar traces, without storing or reconstructing the p bins as field elements. This formula does not remove the need to find the representative sums or compute in the torsion field. At the example's field, u=2 z^16 satisfies u^5-u=1 by the defining polynomial, verified directly. The program computes both the full reconstructed bins and the three scalar traces, and checks their agreement. No assumption of the vanishing of the first two moments is made in implementing the check.

A related equivalent description is useful for diagnosing the required field data: since b_(j+h)=Frob(b_j), b_0 is fixed by Frob^p and belongs to F_(p^p). After choosing a root v with v^p-v=1, F_(p^p)=F_p[v], with the Frobenius acting by v->v+1. If h=1, the generating-function identity sum_(j=0)^(p-1) binom(j,r) X^j=(-1)^r X^r (X-1)^(p-1-r) shows c_r=(-1)^r Frob^r (Frob-1)^(p-1-r) b_0. Thus residual order r equals p-1 minus the degree of the polynomial representing b_0 in v, when b_0 is nonzero. This is just finite difference theory, since differences lower degree by one with nonzero leading multiplier for degrees <p. This provides a second characterization of the nonvanishing but does not prove that the degree is p-3 uniformly.

## 5. Executed independent finite-field replay

The standalone JavaScript companion implements exact F_5^80 polynomial arithmetic, Rabin irreducibility checks, polynomial Euclidean inversion, Tonelli--Shanks with checked square roots, exact elliptic group operations, Gaussian CM projection and generation checks, the kernel grouping (3), combined orbits and the trace moments (4). It does not import the previous C++ executable or its output. It uses the same mathematically chosen field polynomial and conductor data, and a different deterministic generator search. Its generator is verified by annihilation by N and nonannihilation by N/rho for each Gaussian prime dividing N. It uses coordinate grids of the f- and q-torsion, not a polynomial of degree N^2. The reduction of the field polynomial is exact; only integer arithmetic within safe ranges is used, with BigInt for large exponents. The trace evaluations operate in the full certified finite field.

Actual executed results (basis 1,z,...,z^79):
    reps=256, pairs=81920, original unit residues=3276800
    kernel roots per representative=20
    b0 = 2+2z^16+2z^32
    b1 = 1+4z^16+2z^32
    b2 = 1+z^16+2z^32
    b3 = 2+3z^16+2z^32
    b4 = 4+2z^32
    c0=0, c1=0, c2=1
    T0=0, T1=0, T2=2.
809303 exact assertions PASS, including many Euclidean arithmetic and orbit coverage assertions. Four representative kernel sums were independently compared with all 40 direct signed-point slopes. The c2 difference from earlier C++ values 2 and 3 is allowed by the different torsion generator, as proved in HEAT-031; no absolute normalization equality with Jaswal's quaternion value is claimed. The augmentation order is exactly 2 in every run.

The exact calculation is new relative to the prior code and uses the genuine classical CM sum. It confirms the HEAT-030 sufficient criterion for this small actual example, including the already known base 5-primary vanishing and the tame degree-five field conclusion. It does NOT certify the high prime 840139, prove the quaternion identity, or verify its claimed range. The full repository test suite and an independent formal proof audit have not been run.

## 6. Handoff and next genuine bottleneck

- HEAT-032 is registered in ORIGINAL-PROOFS.md as candidate application, priority pending; established Weierstrass, kernel-polynomial and trace theory are excluded from novelty.
- The scalar traces remove a costly explicit reconstruction but still depend on genuine field sums. The q-line kernels, conductor-unit sum and possibly large residue-field degrees remain. The next useful goal is a uniform arithmetic identity linking those scalar traces to a fixed nonzero invariant, or a provable comparison with the quaternion formula. A new small-prime replay alone cannot provide the missing uniform nonvanishing.
- No new theorem of general BSD, absolute leading-term comparison, or full Sha finiteness is asserted.
