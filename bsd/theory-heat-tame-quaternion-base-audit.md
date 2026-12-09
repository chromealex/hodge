# BSD heat — exact norm-five base case of the quaternion transfer

Continuation from 838d01e3a5607b168b4ece5051014c51a0a6bef4. HEAT-038 and HEAT-039 are parallel contributions already present in the branch; this note does not overwrite or independently certify their reported results. HEAT-037's class group computation is running on the user's machine. The user supplied a preliminary PARI log with class number 68, factors [34,2], 17-rank 1 and START_UNCONDITIONAL_UPPER_BOUND_CERTIFICATION. No certification result is yet supplied. We do not claim 17-primary vanishing on that basis.

This stage independently verifies the small algebraic base case used to transport the quaternion formula in Jaswal's Appendix A, with explicit symbolic expressions. It is not a new proof of the paper's full Theorem 8.2, not a proof of the scalar C_(34,p)=1/2, and not a new primary Sha-vanishing theorem.

## 1. Source audit and scope

Manvir Jaswal, Tame theta elements and the Tate–Shafarevich group of congruent number curves of rank two, https://hexagonmath.org/pdf/2612.00903v1#page=60, dated 2026-12-09. The actual PDF was accessible through that URL. Visually inspected PDF page indices 59,60,68--76 (printed pp.60,61,69--77), including Lemma 8.1, Theorem 8.2, Lemmas A.1--A.6 and the final assembly of Appendix A. Read the indexed text of Lemma 7.6 and its use in A.3. The declaration at https://hexagonmath.org/2612.00903v1 describes the preprint as primarily AI-generated without human understanding of the contribution. Accordingly separate checked algebra from unverified global analytic and cohomological inputs.

The paper's Lemma A.5 explicitly uses a finite exact computation at norm five to prove a sign formula at every other split auxiliary prime. That computation was not in our earlier audit. Below we reconstruct it by rational functions and exact field operations, not by using the author's data or assuming the stated answer. The lemma itself is prior art, not claimed as original. The normalization-sensitive explicit expression for the five values and the independent replay are new to this repository. No worldwide priority claim or independent specialist review.

## 2. A small exact field and the correct kernel

Work on E1: y^2=x^3-x over K=Q(i), with the standard invariant differential. Set beta=1+2i, alpha=-1+2i, and c=(1+2i)/5. For a point P in E1[1-2i] minus O one has [2]P=[-i]P. From the doubling formula, x([2]P)=-x(P) yields 5x^4-2x^2+1=0. The sign of the y-coordinate relation selects x(P)^2=c; indeed y([2]P)/y(P)=2x^2/(x^2-1)=-i for that choice.

We can construct such a point in the exact quotient
    F=K[Y]/(Y^4-(44+8i)/125),
    y(P)=Y, x(P)=Y^2/(c-1).
Here c(c-1)^2=(44+8i)/125, so the equation and x(P)^2=c follow directly. The companion SymPy program checks irreducibility over K, the curve equation, [5]P=O and [2]P=[-i]P by exact rational-function arithmetic. No numerical complex torsion recognition is needed. The two x-coordinates of the nonidentity points of E1[beta] modulo sign have polynomial h(X)=X^2-(1-2i)/5, by the conjugate doubling relation.

## 3. Exact normalization of the five theta values

Use the notation of Lemma A.3 of the paper: o=(-1,0), and t_5(c0) is the corresponding normalized one-variable theta value. To avoid confusion, c0 in the subscript is a residue class modulo 5, distinct from c=(1+2i)/5 in Section 2. For any generator P of E1[1-2i], Lemma A.3(i) identifies these values, with a possible permutation of residue labels by a nonzero scalar, with the values at O of a normalized rational function X_R for R=[k]P. We explain the algebraic formula used for that function, keeping its normalization exact.

Let f_R be any rational function with divisor 5[-R]-5[O]. Take
    D(T)=h(x(T+o)).
Its divisor is the sum of the translates o+H for H in E1[beta], minus 5[o]: the two x-roots of h give the four nonzero beta-kernel points and the degree-four pole at o is the omitted kernel origin. Consequently
    D(T+R)/D(T) * f_R(T+o)
has divisor sum_{H in E1[beta]} ([o+H-R]-[o+H]), the divisor of the normalized function. As D is even, at T=-R/2 the D ratio is one. Multiplying by the inverse of f_R(o-R/2) therefore makes the value at T=-R/2 exactly one. In particular at T=O the normalized value is
    t(R) = h(x(o+R))/h(-1) * f_R(o)/f_R(o-R/2).           (1)
For R=O put t(O)=1. This independently justifies the rational-function part of Lemma A.3(ii), without choosing an unspecified square root or multiplying the result by a unit. The analytic identification with the normalized theta function uses A.3(i): it is the ratio of translated theta sections with the same divisor and with value one at -R/2. This was visually inspected, not independently derived from the entire global special-value formula of Section 7.

Compute f_R using elementary addition lines. For U,V with finite coordinates, define l_(U,V)(T) to be the secant or tangent line at T divided by x(T)-x(U+V); if U+V=O take x(T)-x(U). Its divisor is [U]+[V]-[U+V]-[O]. With S=-R, the product
    f_R(T)=l_(S,S)(T)^2 * l_(2S,2S)(T) * l_(4S,S)(T)
has divisor 5[S]-5[O], by adding these divisors. This is simply the usual Miller construction. For R of order five, -R/2=[2]R. Both arguments of f_R in (1) are nonzero points with even order, not in the odd torsion supporting the divisors of the lines; all evaluated denominators are invertible. This removes any branch ambiguity from the finite calculation.

The exact replay gives, in the order k=0,1,2,3,4:
    t([k]P) = 1, a, b, b, a,
    a=-i/2+w, b=-i/2-w,
    w=(-1/2+i)x(P), w^2=1/4-i/2.                        (2)
In the Y basis these are a=Y^2(1-3i/4)-i/2 and b=Y^2(-1+3i/4)-i/2. All identities are checked in F, including the Miller values before simplification. The explicit expression is algebraic, not an approximation or an inferred sign from a numerical theta sum.

## 4. All six line sums, with no sign ambiguity

For v=(v1,v2) in P^1(F5) form kappa(v)=sum_{k in F5} t([kv1]P)t([kv2]P). Formula (2) gives
    a+b=-i,
    a^2+b^2=-i,
    ab=-1/2+i/2.
Hence the two axis sums are 1+2(a+b)=1-2i, the slopes 1 and 4 give 1+2(a^2+b^2)=1-2i, and slopes 2 and 3 give 1+4ab=-1+2i. Thus the exact ordered table is
    (1,0): 1-2i
    (0,1): 1-2i
    (1,1): 1-2i
    (1,4): 1-2i
    (1,2): -1+2i
    (1,3): -1+2i.
Replacing P by [u]P for any nonzero u in F5 just permutes k, so the same table holds for all choices of generator. The companion checks all 24 cases rather than only the representative used above.

For the prime of K over 5 where i=3 mod5, the six normal-form quaternions of norm five are (1,±2,0,0), (1,0,±2,0), (1,0,0,±2). The companion independently computes each matrix's kernel line and evaluates its sign (2/5)(-1)^(a2/2). The signs are negative on the first four lines in the table, positive on the last two. With the paper's primary generator alpha=-1+2i, this proves kappa(v)=sign(J(v))*alpha at norm five, with the normalization of (1). This recovers exactly the finite algebraic input to Lemma A.5. No dependence on a choice of radical sign remains in this particular calculation.

## 5. What can and cannot be transferred

The source's proof of A.5 transports this base identity to every other split prime r using the commuting line-trace identity A.2(iii) and the equality of the quaternion sign products for the two orders of composition. The action of the norm-five matrices is transitive on P^1(F_r) by A.4; the constant is fixed by the axis sum (Lemma 7.4). We visually checked these steps and the subsequent use of the sign formula in A.6. In particular the elementary group action argument in A.4 and the sign multiplicativity calculation are plausible under the stated conventions. We have not performed a complete formal proof audit of the analytic line-trace descent or Lemma 7.4.

The final step of A.3 squares a first logarithmic moment. It needs sum_{k != 0} b_k=0, not just a vanishing sum over all k. The proof explicitly obtains the former from Lemma 7.6(i) and the evenness of b_k. To check the formal reduction, for arbitrary b_k with that vanishing, write ell(hk)=ell(h)+ell(k) in F_p. Expanding D=sum_{k!=0} ell(k)b_k gives
    D^2 = -1/2 sum_{h!=0} ell(h)^2 sum_{k!=0} b_k b_(hk).
The two other terms cancel by the zero-sum hypothesis. One may add the k=0 term inside the inner sum, because sum_h ell(h)^2=0 when p>=5 and p divides q-1. Thus the autocorrelation table from A.6 does yield the claimed weighted second moment after the scalar conjugation comparison. This algebra is sound and does not by itself establish the analytic formulas from which b_k comes.

The remaining analytic normalization in Theorem 8.2 includes Section 7's Hermitian-square formula (Theorem 7.2(ii)), the integral algebraicity of its unary theta coefficients, and the change-of-root transformation (Lemma 7.7 and Corollary 7.8). Those inputs have not been independently proved or fully audited in this turn. Therefore we retain the conditional label on the quaternion-to-actual-theta identification, including the large prime 840139 certificate. The finite computations of HEAT-036 are not upgraded to unconditional theorems by this audit. Even a complete proof of Theorem 8.2 would certify those finite primes via HEAT-030, not the uniform C_(34,p)=1/2 identity. No claim is made that the class-number certificate or universal comparison is closed.

## 6. Reproduction and handoff

The standalone Python companion was executed with SymPy in the current calculation environment. PASS: exact field irreducibility, CM kernel and order, normalized Miller values, the simplified identities (2), 24 generator-line cases and six quaternion signs. No numerical evaluation, PARI/GP, or heavy additional job on the user's Mac was required. Run it with python3 bsd/heat-tame-quaternion-base-check.py in a Python environment with SymPy. The full repository suite, complete proof of Section 7, full independent referee audit, and proof-assistant verification have not been performed.

The new task is an independently checked derivation or audit of the actual Hermitian-square normalization in Section 7; not another census. HEAT-040 is a verification of an existing paper's finite base case and a source audit, not a potentially original general theorem. Register it with that explicit status. The previous HEAT-037 bad-prime calculation remains pending its unconditional certification log. General BSD, full base Sha finiteness, and the universal scalar are open.
