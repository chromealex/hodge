# BSD — constructive rank-two lower bound in an infinite parametric subfamily

This is a change of scope from the blocked universal rank-two converse. We construct two explicit independent rational points for every odd integer parameter t>=5, without assuming Sha finiteness or testing a list of curves. We do not claim mathematical priority: rank-at-least-two parametric families of congruent number curves are known (Halbeisen–Hungerbuehler, https://arxiv.org/abs/1809.02037; Rubin–Silverberg, https://arxiv.org/abs/math/0010056). Their abstracts were checked, not the full proofs. The following specific formulas and uniform elementary proof are derived directly. No claim is made that this family covers the previous unresolved targets. No numerical experiment, code tests or machine-formalized verification was performed.

## 1. Identity

For any odd integer t>=5 let A=t^2+4, B=t^2-2, C=t^2-8, F=ABC, N=6F. All are positive. On E_N: Y^2=X^3-N^2 X define

    P = (F B, F^2),
    Q = (-2 F C/t^2, 8 F^2/t^3).

For x=B, x+6=A and x-6=C, so x(x+6)(x-6)=F. For x=-2C/t^2=16/t^2-2, x+6=4A/t^2 and x-6=-8B/t^2, so x(x+6)(x-6)=64F/t^6. Scaling X=Fx verifies the two point identities exactly. N need not be squarefree: if N=n u^2 with n positive squarefree and u positive integral, (X,Y)->(X/u^2,Y/u^3) is a Q-isomorphism E_N->E_n, preserving ranks and independence.

## 2. Uniform proof of independence

Use the classical full rational 2-descent homomorphism
    delta: E_N(Q) -> (Q*/Q*^2)^3,
    delta(X,Y) = (X, X-N, X+N)
for Y!=0. At a root e, replace the vanishing factor by the product of the differences from the other two roots; at O use (1,1,1). This standard Kummer map kills 2E_N(Q). Its homomorphism property follows also from the chord-and-tangent law: if three nonexceptional collinear points with x-coordinates x_j sum to O, evaluating the monic cubic minus the square of the line at each root e gives product_j(x_j-e) equal to the square of the line's value at e. The extension to the root points uses the indicated nonvanishing leading factor. For the standard complete descent statement see Math 844 elliptic-curve lecture notes, section VI.2.2, https://math.bu.edu/people/drhast/Notes/Math844-elliptic-curves-notes.pdf#page=118 (indexed text accessible; direct PDF and screenshot unavailable). We only need the homomorphism and the fact it kills doubles, not the full kernel equality.

Direct substitution, modulo squares, gives

    delta(P) = (AC, AB, BC),
    delta(Q) = (-2AB, -2AC, BC),
    delta(T0) = (-1, -N, N),       T0=(0,0),
    delta(T+) = (N, 2, 2N),        T+=(N,0).

Because t is odd, F is odd and v_2(N)=1. Signs of P and T+ are (+,+,+), and signs of Q and T0 are (-,-,+). The vectors of parity of 2-adic valuations are

    P:  (0,0,0)
    Q:  (1,1,0)
    T0: (0,1,1)
    T+: (1,1,0).

Suppose a delta(P)+b delta(Q)+c delta(T0)+d delta(T+) = 0 in additive F_2 notation. Signs force b=c. The third 2-adic valuation parity gives c=0, hence b=0, and the first gives d=0. It remains to rule out delta(P)=0. A,B,C are pairwise coprime: their differences are 6,12,6, all are odd, and none is divisible by 3 (check t^2 modulo 3). A is strictly between t^2 and (t+1)^2 for t>=5, so A is nonsquare. As gcd(A,C)=1, AC is nonsquare. Therefore a=0.

The four images are independent in the target, hence the four points have independent images modulo 2E_N(Q). By Mordell–Weil finite generation,
    dim_F2 E_N(Q)/2E_N(Q) = rank E_N(Q) + dim_F2 E_N(Q)[2]
                          = rank E_N(Q)+2.
Thus rank E_N(Q)>=2. More precisely the torsion subgroup's image modulo doubles has dimension 2 and is spanned by the independent T0,T+ images; P,Q have independent images in the free quotient modulo 2. Hence P and Q are independent modulo torsion over Z (if there were a rational dependence, clear denominators and divide the common factor 2 until at least one free coefficient is odd). No assumption on Sha is involved.

## 3. Infinitely many distinct squarefree twists

Suppose only finitely many squarefree n arose. Let S be all odd prime divisors of those n, adjoining 3. Choose odd t>=5 divisible by every prime of S. Then A=t^2+4 is coprime to every prime of S, is odd, and is not square. It has some prime q of odd valuation outside S. Since A is coprime to B,C and q is not 2 or 3, q has odd valuation in N and divides its squarefree part n. Contradiction. Thus the construction yields infinitely many distinct positive squarefree n.

Additionally t^2=1 mod 8, so F=3 mod 8 and N=2 mod 8. Its square divisor u^2 is odd and 1 mod 8, so n=2 mod 8. This places the constructed twists in the even-root-number congruent-number residue class (standard root number formula), though the proof of rank lower bound does not require the sign.

## 4. Exact scope relative to the original BSD problem

For any member of this family and any prime p for which rational p-Selmer dimension is independently shown to be two, the Kummer exact sequence now proves rank=2 and primary Sha finite. Indeed rank>=2 by section 2 and rank<=Selmer dimension, and the remaining primary Sha corank is zero; primary Sha is finitely cogenerated. If analytic rank exactly two is independently proved, this gives the rank equality for that curve. Neither uniform Selmer dimension two nor uniform analytic rank two nor finite full Sha is established here. An arbitrary n in the earlier target family is not known to be represented by this parametrization; the construction does not exclude hypothetical rank-one curves with Selmer corank two.

The constructive result is a proved lower bound for an infinite subfamily, not an advance on the universal implication or the full BSD leading-coefficient formula. The original proof attempt remains blocked; preserve the stop rule of theory-stage30.md.
