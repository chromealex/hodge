# BSD — exact joint mod-p Kummer densities for two independent CM points

Continuation of theory-rank-two-oriented-frobenius.md at 1cb666c0. We replace trace recovery (which works already at rank one) by a genuinely algebraic-rank-sensitive joint divisibility test. For a fixed split good prime p, under a p-saturation premise, we determine the entire mod-p Kummer translation group and exact Chebotarev densities of the reduction ranks of the two known points. This is a finite Galois theorem, not an analytic rank converse.

## 1. Setup and the full split Cartan

Let E=E_D:y^2=x^3-D^2*x over Q, K=Q(i), and p>=5 a prime congruent to 1 mod4 and prime to 2D. Put V=E[p] over an algebraic closure, and L=K(V). All CM endomorphisms are defined over K. The action of i on V has two distinct eigenvalues r and -r with r^2=-1 in F_p, and each eigenspace V_+,V_- is one-dimensional (for instance the complex uniformization gives V a free rank-one O_K/p module). Hence Gal(L/K) is contained in the diagonal torus (F_p^*)^2.

In fact the image is the full torus at these good split primes. The local field K at a prime over p is Q_p. Ordinary good reduction gives, as an inertia representation, an exact sequence 0 -> mu_p -> E[p] -> Z/p -> 0. See F. Calegari, Almost Rational Torsion Points on Semistable Elliptic Curves, IMRN 2001 no.10, p.497, https://www.math.uchicago.edu/~fcale/papers/Almost.pdf (PDF index 10 visually inspected). We use only this standard local exact sequence, not the semistable global hypotheses of that paper. Since our representation is already diagonal, the cyclotomic inertia character, which surjects onto F_p^*, supplies the entire subgroup diag(a,1) in one ordering. Complex conjugation exchanges the two i-eigenspaces, and conjugates the first inertia subgroup to the second. Thus both coordinate subgroups occur, proving Gal(L/K)=(F_p^*)^2. In particular E(K)[p]=0 and [L:K]=(p-1)^2. The field L is Galois over Q, and the subgroup over K has index two. In fact K is contained in Q(V) because any automorphism acting trivially on V must commute with i, whereas one inducing the nontrivial automorphism of K conjugates i to -i, distinct on V. For the finite density calculations it suffices to keep K explicitly in L.

## 2. Maximal Kummer translations from saturation

Let P,Q be rational points whose classes in E(Q)/pE(Q) are independent. This holds for a p-saturated basis of the free rank-two rational group at p with no p-torsion. Choose R_1,R_2 with pR_1=P and pR_2=Q, and let M=L(R_1,R_2). M is Galois over K and Q since all division points are translates by V and P,Q are rational. The translation map Gal(M/L)->V^2 sending sigma to (sigma R_1-R_1,sigma R_2-R_2) is an injective homomorphism of elementary abelian p-groups. Write its image U. It is an F_p-subspace invariant under the diagonal action of Gal(L/K), by conjugation and the rationality of the two points.

We claim U=V^2. Here is a proof not relying on a generic large-p Kummer theorem.

First the classes of P,Q,iP,iQ in E(K)/pE(K) are independent. Indeed the plus idempotent (1+c)/2 for complex conjugation on the mod-p quotient sends the classes of rational points to themselves and kills iP,iQ. The natural map E(Q)/pE(Q)->E(K)/pE(K) is injective: if A=pB over K with A rational, tracing to Q gives 2A=p Tr(B), and 2 is a unit mod p. Applying the plus idempotent to a hypothetical relation therefore forces the coefficients of P,Q to vanish. Applying multiplication by -i to the remaining relation and the same injectivity gives the other two coefficients zero. This argument does not assume the absence of prime-to-p torsion or require a global integral basis.

The full torus preserves U, so U decomposes into the two coordinate projections U_+ subset V_+^2 and U_- subset V_-^2. Explicitly apply diag(a,1)-1 for a!=1 and divide by a-1 to obtain the first projection; similarly for the second. If either projected subspace were proper, a nonzero row (u,v) in F_p^2 would annihilate that projection. Let e be the corresponding CM idempotent mod p: (1+i/r)/2 or (1-i/r)/2. Choose a lift e0 in Z[i] of e. Then A=e0(uP+vQ) has a p-division point e0(uR_1+vR_2) fixed by Gal(M/L), hence in E(L). Here the coefficients u,v are represented by integers and changing a lift changes only a p-multiple in the Mordell-Weil quotient.

Since [L:K] is prime to p, tracing this division point to K proves that A is divisible by p already in E(K): if pB=A with B in E(L), then p Tr(B)=[L:K] A, and Bezout gives divisibility. But the class of A is nonzero by the independence of P,Q,iP,iQ: its coefficients in the plus part include (u/2,v/2), not both zero. This contradiction proves both projections full and U=V^2. Thus [M:L]=p^4 and [M:K]=p^4(p-1)^2. Choosing R_1,R_2 identifies the full affine image over K with V^2 semidirect (F_p^*)^2, because for every linear part all p^4 translations occur.

This is a fixed-level proof. It makes no claim about full higher p-power Kummer images or joint disjointness with other auxiliary primes. General effective Kummer theory provides much wider frameworks; compare Lombardo–Tronto, Effective Kummer Theory for Elliptic Curves, IMRN 2022, DOI 10.1093/imrn/rnab216, abstract at https://academic.oup.com/imrn/article-abstract/2022/22/17662/6354128 (abstract checked, no priority claim for the present special case).

## 3. Finite-field divisibility and exact densities

Exclude finitely many ramified primes and primes of bad reduction and p. For a rational prime ell split in K choose one place above ell. Let g be the action of its Frobenius on V, and t_1,t_2 the two Kummer translations. Reduction identifies these with the corresponding prime-to-ell torsion and division points of the reduced curve. A linear combination uP+vQ is divisible by p in E(F_ell) iff a p-division point of it is fixed by Frobenius. The complete set of such division points is uR_1+vR_2+V, and applying Frobenius minus the identity gives u t_1+v t_2+(g-1)V. Thus the exact test is
    u Pbar+v Qbar in p E(F_ell) iff u t_1+v t_2=0 in V/(g-1)V.
The map from E(F_ell)/p E(F_ell) to this quotient defined by the translation is well-defined and injective by this criterion; both finite vector spaces have the same size, since kernel and cokernel of g-1 on V have the same dimension, and kernel and cokernel of multiplication by p on the finite elliptic group have the same size. This proves it is an isomorphism without needing a separate Lang theorem.

For g diagonal with d=dim V/(g-1)V, conditional on g the two vectors in the quotient are independent uniform draws from F_p^d (independent in the probabilistic sense, not necessarily linearly independent). Every g has p^4 lifts; translation projection is surjective with constant fiber size. The resulting reduction rank is the rank of a uniform d-by-2 matrix.

Apply the finite-extension Chebotarev density theorem over Q. The events defined by splitness, d and the rank of the two projected vectors are invariant under conjugacy: changing division points adds a vector in (g-1)V; conjugating an affine Frobenius changes its quotient vectors by the induced linear isomorphism. The exchange of CM coordinates likewise preserves d and rank. Therefore counts of elements give natural densities, and conditioning on split primes makes the torus uniform. No GRH or infinite-level exchange of limits is used.

Conditional on ell split in K:
    Prob(d=0)=(p-2)^2/(p-1)^2,
    Prob(d=1)=2(p-2)/(p-1)^2,
    Prob(d=2)=1/(p-1)^2.
In d=0 the rank is zero. In d=1 the rank is zero with probability p^-2 and one otherwise. In d=2 the rank counts among p^4 matrices are
    rank 0: 1;
    rank 1: (p^2-1)^2/(p-1);
    rank 2: (p^2-1)(p^2-p).
For rank one count a nonzero column times a nonzero row and divide by the p-1 scalar representations; for rank two choose a nonzero first column and a second outside its span.

Consequently among all rational primes the density of full p-torsion plus independence of the two reductions modulo p is
    (p+1)/(2p^3).
Indeed conditional on splitness the density is (p+1)/p^3, and splitness has density 1/2. At an inert prime g interchanges the i-eigenspaces; an invertible antidiagonal matrix has at most a one-dimensional 1-eigenspace at odd p. Therefore no rank-two reduction occurs at such primes, so the same expression is the density of the rank-two reduction event among all rational primes, without separately imposing splitness.

This is rank-sensitive in a precise but algebraic sense: if P,Q are dependent modulo p in the rational group, the rank-two event is impossible at every good prime. Conversely under the mod-p independence premise its density is positive. For a fixed rational curve of rank two and any two independent points, this premise holds at every p outside their finite index and torsion primes. Nothing about the complex central order is used.

## 4. Application to the previous exact fixtures

At c7990147 the normalized integral p-adic height matrices in the known point bases were proved to have unit determinants: 2 mod5 for E_34 and 6 mod13 for E_210 (in that height convention). The saturation argument there is sufficient here even though global Z-indices were not computed. The two known points therefore have independent classes in E(Q)/pE(Q). Both primes are split and good. Section 2 applies with:
    E_34,p=5: [M:L]=625, [M:K]=10000;
    E_210,p=13: [M:L]=28561, [M:K]=4112784.
The exact densities conditional on full rational p-torsion in the reduced curve are:
    p=5: (rank0,rank1,rank2)=(1,144,480)/625;
    p=13: (rank0,rank1,rank2)=(1,2352,26208)/28561.
The densities of rank-two reductions among all rational primes are 3/125 and 7/2197 respectively. The companion rank-two-kummer-density-check.mjs enumerates every two-by-two matrix and every torus element at both primes and checks the closed formulas and all split conditional rank probabilities. This is a combinatorial check of the theorem's counts, not a prime-density experiment or independent explicit construction of the extension M.

## 5. Precisely what the new result cannot give

The conditional uniformity is on translation data above a *fixed* linear Frobenius g. All the usual mod-p Euler-factor data (trace and determinant mod p) depend only on g, not on the translations. The distribution of the reduction rank for fixed g depends on d alone. In particular, conditional on full p-torsion, the trace is 2 mod p throughout, and the determinant is 1 mod p throughout, even though the Kummer ranks vary. The Chebotarev densities prove independence of these translation counts from other properties depending solely on the linear part with the same d. They do not prove independence from the actual real Frobenius angle, or uniform estimates as p grows. A signed central prime asymptotic would require new analytic input beyond any fixed finite-extension density.

In particular it would be circular to assert that the rank-two Kummer translation density equals analytic rank two. This theorem detects the rank of the given arithmetic subgroup, which is already known here. It does not derive analytic central vanishing order or any Archimedean reciprocity formula. Any application to BSD needs an actual connection between the joint Kummer distribution and the logarithmic singularity of the complex L-function near s=1. The present finite-level data do not establish it.

Minor correction to the preceding oriented-Frobenius note: with its definition C(s) as guessed local denominator divided by actual local denominator, the Euler product using guessed coefficients is L(E,s)/C(s), not C(s)*L(E,s). The proof of equality of central orders is unchanged because C and its inverse are nonvanishing there.

Handoff: proved full split mod-p Cartan and full Kummer translation image under rational mod-p independence, derived exact unconditional finite Chebotarev densities, and executed exact combinatorial replay for the two saturated fixtures. No explicit division-field equations, prime distribution experiment, full repository suite, formal proof audit, higher p-power Kummer result, signed prime asymptotic, complex rank converse, or general BSD proof. No priority claim. Next research should target a genuine analytic theorem about joint Kummer data or a different reciprocity mechanism, not extrapolate these finite densities into a proof of BSD.
