# BSD — prime-index parameter points and exact reduction orders of the new primes

Follow-up to theory-constructive-genus-one-generic-and-small-support.md at ee51be73. We give an unconditional infinite subfamily with stronger control than the previous disjoint-support construction: each new prime divisor has a prescribed exact reduction order of one fixed rational point. In particular every new prime grows at least linearly with the prime index. This is not a theorem that there are infinitely many semiprime parameters, nor an exact-rank or BSD proof. No priority claim is made.

## 1. Auxiliary curve and explicit parametrization by odd multiples

Put d=187 and
    H: Y^2=X(X+2d)(X+8d),   P=(9d,3d^2).
The earlier note theory-constructive-genus-one-parameter.md proves that P has infinite order, using x(2P)=4225/36 and Nagell-Lutz after integral change to short Weierstrass form. In particular no nonzero multiple of P is a 2-torsion point or the origin.

Use the full 2-Kummer map of H, with square-class triple (X,X+2d,X+8d). Its value on P is (d,11d,17d). Hence for every positive odd integer k, the equality of Kummer classes of kP and P implies
    X(kP)=d*t_k^2,
    X(kP)+2d=11d*u_k^2,
    X(kP)+8d=17d*v_k^2
for nonzero rational t_k,u_k,v_k. Thus
    t_k^2+2=11u_k^2,   t_k^2+8=17v_k^2.
Choose t_k positive and signs of u_k,v_k such that Y(kP)=d^2*t_k*u_k*v_k; the square of this equality is the curve equation. These are rational points on the genus-one parameter D. No choice of a square root in a nonrational field is involved. The points t_k are distinct for distinct positive odd k: equality of their squares gives kP=+/-k'P, and P has infinite order.

## 2. Simultaneous local control with prime indices

Let S be any fixed finite set of rational primes including 2,3,5,11,17. At each p in S choose an open neighborhood of P in H(Q_p) where (X/d-4)/5 is a nonzero square. At p=2 also require X/d to be a unit, and at p=3 require X/d to have valuation two. These conditions hold at P, where X/d=9. Each local elliptic curve group has open finite-index subgroups (e.g. sufficiently deep formal group neighborhoods, with finite index by compactness). We may choose a positive even integer M such that kP is in every chosen neighborhood whenever k=1 mod M: choose a common multiple of the orders of the images of P in the finite quotients.

Over R, P lies in the identity component H(R)^0, since its x-coordinate is positive and the three real roots are -8d,-2d,0. This component is a circle group. Under its real group isomorphism with R/Z, P corresponds to an irrational alpha, because P has infinite order. Choose a nonempty open arc I around P on which X/d>4 and the coordinate X is finite.

The prime-multiple equidistribution theorem of Vinogradov gives that alpha*l modulo 1 for primes l is equidistributed, also within any fixed reduced arithmetic progression. For an explicit reference in the elliptic-curve setting, see Bhakta et al., The elliptic sieve and Brauer groups, Proc. London Math. Soc. (2023), https://doi.org/10.1112/plms.12520, Proposition 3.18 and Lemma 3.16 (published HTML statements checked). The qualitative progression assertion also follows immediately from Vinogradov by expanding the progression indicator as a finite additive Fourier sum, since each nonzero Fourier frequency of alpha plus a rational remains irrational; normalize using the prime number theorem in arithmetic progressions. Only the qualitative theorem is used here, not any quantitative error term from the paper.

Therefore infinitely many primes l=1 mod M have lP in I and satisfy the chosen local conditions. For these indices, t_l>2, t_l in Z_2^*, t_l in 3 Z_3, and (t_l^2-4)/5 is a square in every Q_p with p in S. As in the previous local-return proof, put b_l=sf((t_l^2-4)/5), where sf is the positive squarefree integer in a positive rational square class. Then gcd(b_l,5610)=1, b_l=1 mod 24, b_l is a square at all p in S, and
    rank E_(5610*b_l)(Q)>=2.
The proof of this rank lower bound is the earlier explicit two-point descent, not an application of an analytic rank theorem. It works for rational t with these local conditions.

Only finitely many of the chosen l can give b_l=1. Indeed the smooth quadratic cover of D defined by w^2=(t^2-4)/5 has genus five: there are eight simple zeros above t=+/-2, while all poles have even order. Faltings's theorem makes its rational point set finite, and t_l are distinct. See the statement of Faltings in the HTML introduction of Stoll, Determining the rational points on a curve of genus 2 and Mordell-Weil rank 1, https://doi.org/10.1137/25M1804650. Thus after discarding finitely many l every b_l has a prime factor.

## 3. Exact reduction-order condition and size bound

Let q|b_l for one such prime index l. Then q is not 2,3,5,11,17, so H has good reduction at q (its discriminant has prime support in 2,3,11,17). Because the q-adic valuation of (t_l^2-4)/5 is odd, t_l must be q-integral: if it had negative valuation, t_l^2-4 would have the even valuation 2v_q(t_l). Therefore t_l^2=4 modulo q. The point R=lP reduces to an affine point with X=4d and Y nonzero, since the cubic at 4d is 288d^3, a q-adic unit.

The duplication formula on H is
    X(2R)=(X(R)^2-16d^2)^2/
            (4X(R)(X(R)^2+10d X(R)+16d^2)).
At X(R)=4d in F_q the denominator is nonzero and the numerator vanishes. Hence 2R=(0,0) in H(F_q). That point has exact order two, so the reduction of lP has exact order four.

Write m_q=ord(P mod q). Then m_q/gcd(m_q,l)=4. As l is an odd prime, m_q is either 4 or 4l. The first is impossible here: if m_q=4, lP mod q is +/-P mod q and has X=9d, whereas its X is 4d. This would give q|5d, excluded by construction. Thus
    ord(P mod q)=4l.
In particular q cannot divide b_l and b_l' for distinct prime indices. This gives pairwise disjoint variable prime supports automatically for the whole selected infinite prime-index subfamily, without sequential selection using each previous support.

The curve H has four rational 2-torsion points, which remain distinct modulo q. The cyclic subgroup generated by P mod q contains exactly two of them. Its sum with H(F_q)[2] therefore has order 8l, by the subgroup product formula. Thus
    8l divides #H(F_q).
The Hasse bound implies
    q >= (sqrt(8l)-1)^2.
In particular every variable prime tends to infinity uniformly with l, and since b_l>1, the squarefree twist parameter obeys
    5610*b_l >= 5610*(sqrt(8l)-1)^2.
The previous splitting conditions (66/q)=(51/q)=1 also hold, by the same direct calculation using t_l^2=4 modulo q.

For general odd k the same reduction argument shows that any variable prime of odd valuation in t_k^2-4, away from 2,3,5,11,17, has m_q=4s for an odd divisor s>1 of k. This records a constraint for composite indices as well. We do not assume any bound on the number of such primes, or that a primitive divisor has odd valuation.

## 4. What this does not establish

The reduction-order condition is substantially stronger than knowing only local square classes at a finite set or the two quadratic splitting conditions. Nevertheless it provides no upper bound on the number of variable primes and does not determine the individual Legendre symbols needed by the residual Monsky matrix. In particular we have not proved infinitely many b_l with exactly two prime factors, or that the determinant is nonzero infinitely often. The exact generic rank over Q(D) does not give a fiberwise upper bound. Analytic rank, odd-primary Sha and the general BSD problem remain open. No curve enumeration, executable tests, or machine-formalized proof were performed. The proof uses the earlier point construction, classical equidistribution, Faltings and reduction of the auxiliary curve, rather than a heuristic about prime factors.