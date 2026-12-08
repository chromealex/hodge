# BSD — paired-symbol extensions with exact pure-Selmer preservation

Continuation of theory-rank-two-kummer-fibers.md at ab18c634. We prove a flexible upper-bound mechanism for all vertices at once, allowing nonzero inter-packet and old/new Legendre symbols. We also prove that no fixed finite collection of local squareclass profiles alone bounds pure 2-Selmer dimensions, even for an entire old cube. These are statements about Selmer matrices, not rank lower bounds or analytic derivatives.

## 1. Setup

Write E_D:y^2=x^3-D^2*x for positive even squarefree D, and s(D)=dim Sel_2(E_D/Q)-2. Let S be its odd prime support. The even Monsky formula is s(D)=nullity M_D over F_2, where
    M_D = [[U,A+U],[(A+U)^t,W]],
A has off-diagonal entries [q/p], with zero row sums, U=diag([2/p]), W=diag([-1/p]), and [a/p]=0 for a nonzero quadratic residue and 1 for a nonresidue. Reference: Watkins et al., Ranks of quadratic twists of elliptic curves, Publ. Math. Besancon (2014), 63–98, section 4.1, p.69, https://www.numdam.org/item/10.5802/pmb.9.pdf (PDF page index 7 visually rechecked this session).

Let D_i be a finite list of positive even squarefree numbers; let P be the union of their odd prime supports S_i. Choose r disjoint pairs of new primes (p_j,q_j), all outside P. Suppose:
- p_j and q_j are congruent to each other modulo 8, either both 1 or both 5. Put u_j=[2/p_j]=[2/q_j].
- Their Legendre bits at every old prime l in P coincide: [p_j/l]=[q_j/l]=v_j(l). Since the new primes are 1 mod 4, the reverse bits coincide by reciprocity.
- Between distinct pairs j,k all four Legendre bits equal a chosen t_jk=t_kj. Internal bit t_j=[p_j/q_j] may be arbitrary.
- For every i,j, sum_(l in S_i) v_j(l) + u_j = 1 in F_2.

Then for every i and every subset J of the new pairs,
    s(D_i * product_(j in J) p_j*q_j) = s(D_i).
Each multiplier p_j*q_j is a square at all old bad places (including 2) and is positive. Independence of the new squareclasses modulo the old support follows from their disjoint new prime supports.

## 2. Proof via a fixed subspace and Schur complement

Fix i and a nonempty active set of pairs; order old variables first, new variables last, keeping both coordinates for each prime. The old-old block remains M_Di: each pair contributes twice the same bit to each old diagonal of A. Write the enlarged Monsky matrix in this order as
    [[M_Di, H],[H^t,C]].
In new prime coordinates the new-new block is C=[[U',B],[B,0]], with U' diagonal, B symmetric. The bottom-right block is zero because all new primes are 1 mod 4. In the two coordinates of each pair, the diagonal 2x2 block of B is
    [[1+t_j,t_j],[t_j,1+t_j]],
since the new row diagonal contribution from other pairs vanishes in F_2 and s_j+u_j=1, with s_j=sum_(l in S_i) v_j(l). The off-diagonal 2x2 blocks of B are t_jk times the all-ones matrix.

Let F be the subspace of new prime vectors constant on each pair. The restriction B|F is the identity: each off-diagonal block vanishes on a constant pair and each diagonal block has row sum one. On the quotient by F, use the sum of the two coordinates of each pair to identify it with F_2^|J|; B induces the identity there too because column sums have the analogous property. Hence B is invertible (if Bx=0, quotient first gives x in F, then restriction gives x=0). Consequently C is invertible: its lower equation is Bx, and once x is known the upper equation uniquely determines y through B.

Let F2=F direct sum F inside the new variables of C. Because U' is constant on each pair and B preserves F, C preserves F2; invertibility implies C maps F2 bijectively to itself. Every row of H is constant on each pair in each coordinate block. Thus image(H^t) is contained in F2, and H vanishes on F2 (two equal contributions cancel). Therefore H*C^(-1)*H^t=0. Block elimination proves the enlarged matrix congruent over F_2 to M_Di direct sum C, proving the nullity identity. No vanishing assumption on individual coupling entries is needed.

This is an equality of dimensions, not necessarily zero extension of old kernels; a kernel vector x has new part C^(-1)*H^t*x. Neither higher Selmer classes nor Mordell-Weil points have been transported by this argument.

## 3. Realization by Dirichlet and an explicit example

The profile constraint is linear. Select any v_j in the orthogonal complement of the span of incidence differences 1_(S_i)+1_(S_0) in F_2^P; then the sums s_j are independent of i. Choose u_j=1+s_j, which selects residue 1 or 5 mod 8. At any old odd prime choose a nonzero residue of the desired bit. At earlier new primes choose residues for the prescribed internal or inter-pair bits; reciprocity supplies reverse bits since all new primes are 1 mod 4. At any additional finite set of odd primes outside P choose residue 1 (and exclude them from the new primes). CRT and Dirichlet's theorem in reduced progressions realize these choices successively with distinct primes. Thus infinitely many choices exist, and all pair products can be made local squares at any prescribed finite set. For an old cube of dimension b whose old twists are positive even squarefree, the incidence difference span has dimension b if the independent squareclass generators are odd, so the profile space has dimension |P|-b. The all-zero profile always works and recovers the old block-diagonal construction.

For the actual square D_i=210,138,154,2530 from ab18c634, P=(3,5,7,11,23). The profile space has eight elements. Two nonzero profiles with sums 1 and 0 respectively are (1,1,1,0,0) and (0,1,1,1,0). They are realized by
    (p_1,q_1)=(257,353), both 1 mod 8;
    (p_2,q_2)=(853,8293), both 5 mod 8.
All four inter-pair Legendre bits are 1. The accompanying script verifies the prime and profile data, the full Monsky matrices of all 16 resulting vertices, invariance of the old block, invertibility of each active new block and the coupling condition. The four old curves have rank exactly two by ab18c634. The twelve new curves have rank AT MOST two; no rank lower bounds are claimed. This extends the explicit exact-rank square to a four-dimensional constant-pure-Selmer cube, not a four-dimensional exact-rank cube. It does not repair the original square's incompatibility at the old bad primes relative to E_210.

## 4. Obstruction: no finite local squareclass test bounds pure Selmer dimension

Let D_i be any finite list of positive even squarefree numbers, and let e be any positive odd squarefree number, not necessarily coprime to D_i. Set F_i=sf(D_i*e), the positive squarefree representative, hence still even. Fix any finite set T of places. For arbitrary k>=1, choose distinct new odd primes l_1,...,l_k, outside all supports and T, with l_j=1 mod 8 and all Legendre bits between new primes and all odd primes dividing any F_i or e, and between distinct new primes, equal to zero. Also make each new prime 1 modulo every odd prime in T. CRT and Dirichlet realize these conditions successively, using 1 mod 4 for reciprocity. Put e'=e*product l_j. Then e'/e is a square in every Q_v for v in T, including the real place if specified. In particular any prescribed local twisting profiles of e are exactly retained.

At each vertex F_i, each new prime has U=W=0 and zero row and column in A (all its symbols vanish). No old diagonal changes. Therefore
    M_(sf(D_i*e')) = M_Fi direct sum 0_(2k by 2k)
up to a coordinate permutation, and s(sf(D_i*e'))=s(F_i)+2k simultaneously for all i.

This proves unbounded pure 2-Selmer dimension in every nonempty positive odd squareclass cylinder defined at finitely many places, simultaneously for a finite collection of old curves. The new primes may also avoid any fixed finite list. By contrast, the paired theorem can preserve the original dimensions in the very same local cylinder by adding pairs with zero profiles. These statements require no distribution conjecture, and are not statements about unbounded Mordell-Weil rank: the excess Selmer dimension may lie in Sha[2]. Nor do they prove that rational Kummer points realizing the rank-detecting neighborhoods exist for the enlarged squareclasses. The claim is precisely that local squareclass profiles alone do not ensure a Selmer upper bound. A weak approximation theorem for Kummer varieties would still need a mechanism coupling global prime support (or higher descent) to the rank certificate.

## 5. Handoff

- Proved paired-symbol preservation for arbitrary finite lists and arbitrary number of pairs with constant cross-pair bits; Schur correction vanishes even with nonzero coupling.
- Proven simultaneous unbounded pure-Selmer dimension in finite local squareclass cylinders, so an upper bound cannot follow from squareclass approximation alone.
- Exact regression on 16 actual matrices for the extension of the square in ab18c634 and synthetic packet blocks. The JS check was executed in an isolate; full Node suite and formal proof assistant not run.
- No new rank-two rational point pairs, no exact rank for the twelve new vertices, no higher-Selmer stability, no analytic-rank result, and no BSD proof.
- Next: target the actual joint rank-lower-bound/global Selmer-upper-bound problem, or switch to the separate rank-sensitive analytic interpolation problem. Do not treat further pure-Selmer cube enlargements or finite-place compatibility as evidence that either is solved. No originality claim.
