# BSD — fixed local square classes do not control the residual Monsky kernel

Follow-up to theory-constructive-genus-one-semiprime-progression.md at b8cd9fa4. This note distinguishes a formal prime-pattern construction from actual specializations on the parameter curve D. It is an obstruction to using only the already established individual congruences, not an obstruction to all arithmetic approaches. It does not prove a new rank statement for points of D.

## 1. Setup

Use the even Monsky matrix and the companion reduction previously derived in theory-constructive-companion-monsky-reduction.md and theory-constructive-genus-one-generic-and-small-support.md. Let n=5610*b, b=q_1 ... q_r squarefree, r>=2, with distinct primes outside 2,3,5,11,17,2161. Impose q_i=1 mod 24, (11/q_i)=(17/q_i)=+1. Impose (5/q_i)=-1 for i=1,2 and +1 otherwise. These conditions give b=1 mod 24, b a square in Q_5, and (66/q_i)=(51/q_i)=+1. The squarefree parts of the three companion factors are modeled by a=5b, 11,17. They satisfy exactly the cross-symbol conditions used for the previous matrix reduction, since [2/q_i]=[3/q_i]=[-1/q_i]=0. The anchor 5 has [2/5]=[3/5]=1 and [-1/5]=0.

Here and below [ ] is the additive Legendre symbol. For the residual matrix obtained by removing the two coordinates of the anchor 5, the diagonal blocks D,H vanish and the off-diagonal block K is the principal minor at 5 of the row-sum-zero symmetric Legendre matrix J on {5,q_1,...,q_r}. This follows by direct substitution in D=U+uu^T, K=J+V+vv^T+uw^T, H=W+wu^T+uw^T+ww^T. Thus the pure Selmer dimension is s2=2+2 nullity(K). This computation applies to these formal prime configurations by the Monsky formula itself; it does not use or establish the existence of two rational points on the corresponding twist.

## 2. Two distinct graph patterns with identical individual congruence prescriptions

Prescribe in addition (2161/q_i)=-1 for i=1,2 and +1 otherwise. Choose the individual residue of q_i modulo 5 to be 2 for i=1,2 and 1 otherwise. Choose a fixed nonzero quadratic nonresidue modulo 2161 for i=1,2 and residue 1 otherwise. Choose q_i=1 mod 11 and 17 and q_i=1 mod 24. These prescriptions are compatible by the Chinese remainder theorem. The product b is a local square at 2,3,5,11,17,2161 (for 2161 the two nonresidue symbols cancel), and all q_i satisfy the fixed biquadratic splitting constraints. Any further finite collection of primes disjoint from these can be avoided and assigned residue 1 for every q_i.

Any symmetric pattern for the mutual symbols (q_i/q_j) can now be realized inductively. After q_1,...,q_(i-1) are chosen, prescribe a nonzero residue or nonresidue modulo each preceding prime according to the desired edges, together with the fixed individual congruences above. The moduli are coprime and Dirichlet's theorem supplies infinitely many primes in the resulting reduced residue class. All q_i=1 mod 4, so quadratic reciprocity gives the same symbol in reverse. The graph on {5,q_1,...,q_r} joins two vertices precisely when their mutual Legendre symbol is -1. By construction the anchor 5 is joined exactly to q_1,q_2. The residual K is the mod-2 graph Laplacian with the anchor row and column deleted.

Pattern A: keep the two anchor edges, and attach every remaining vertex to q_1 by a single edge. The graph is a tree, so by the matrix-tree theorem det K=1. Hence s2=2.

Pattern B: keep only the two anchor edges and leave q_3,...,q_r isolated. The first two coordinates of K give the identity matrix and all others are zero. Hence nullity(K)=r-2 and s2=2r-2. For r>=3 this differs from pattern A; it is unbounded as r grows. These are actual choices of primes and actual pure 2-Selmer dimensions of the twists E_n by the even Monsky formula, but not known to be parameters from D.

Even the factor-level congruences and nonsquare conditions of the preceding semiprime note can be modeled: partition the squarefree product b into A=q_1 q_3 ... q_r and B=q_2 (empty product permitted). Then A,B are positive, coprime, nonsquares, both 1 mod 24, A=2 mod 5, and both are nonresidues modulo 2161. This does not realize the much stronger equations involving m_k,n_k or the elliptic denominator sequence.

## 3. Exact limitation

The construction proves that the individual residue restrictions, finite local-square prescriptions in this model, and the two-factor nonsquare conditions alone do not imply nonsingularity of the residual matrix. We do not impose the exact order condition ord(P mod q_i)=4*l for a common prime l, nor do we establish a rational point on D or represent these b as squarefree parts of D_l/5. Those are independent global restrictions; the argument does not show they are insufficient. In particular no counterexample to the proposed infinitude of rank-two specializations, and no new actual specialization, has been obtained.

The earlier semiprime implication remains conditional on realization by the parameter sequence. The exact-rank infinitude, analytic rank, and BSD remain open. No curve census, machine-formalized proof, or new numerical test was performed. The proof uses the previously established Monsky reduction, elementary quadratic reciprocity, CRT, Dirichlet's theorem and the matrix-tree theorem. No originality claim is made.
