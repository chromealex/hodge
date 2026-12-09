# SSC-02/03 — exact negative recoupling edge, improved polynomial bound, and coherent permutation obstruction

Baseline 81676be209f861334662f874350a3679c8110499, 2026-12-09. Follow SSC-01-02-RECOUPLING-CONTRACTION.md. Analyze the equal-spin four-leg dephased recoupling matrix beyond its zero-channel minorization. Prove its minimum eigenvalue is exactly -1/2 for all j>0, improve its rigorous squared singular gap from order d^-2 to at least order d^-4/3, and determine the exact commutant dimension of coherent leg permutations. A spin-independent positive-side bound and an actual Wilson transfer comparison remain OPEN. No continuum gate or mass gap.

## 1. Pairing permutation symmetry and the exact negative spectral edge

Put n=2j, d=n+1>=2 and H=Inv(V_j^tensor4). Use the three bases a_k,b_k,c_k associated to (12)(34), (13)(24), (14)(23), with intermediate spins k=0,...,n. Let D_A map a vector v in C^d to sum_k v_k |a_k><a_k| in End(H), and likewise D_B,D_C. These are isometries for the Euclidean vector norm and Hilbert-Schmidt operator norm. A leg permutation carries each basis projector to the basis projector with the same intermediate k in the permuted pairing. Permutations act transitively on the three unordered pairs of different pairings. Therefore all cross Gram matrices D_A*D_B, D_A*D_C, D_B*D_C are the SAME real matrix R with entries |<a_k,b_l>|^2 (up to transpose, which equals R because a transposition exchanges A and B). This also follows directly from 6j symmetries.

Consequently
    ||D_A v+D_B v+D_C v||_HS^2 = 3 <v,(I+2R)v>.
This proves R >= -I/2. For equality let K_A=(J_1+J_2)^2 on H, and analogously K_B,K_C using pairs 13,14. On a total singlet the vector sum of all four angular momenta vanishes, and expansion gives
    K_A+K_B+K_C=4j(j+1) I=n(n+2) I.
Each K has eigenvalues k(k+1) in its own pairing basis. The Euclidean-centered vector
    v_k=k(k+1)-n(n+2)/3
is nonzero for d>=2, since sum_k k(k+1)/d=n(n+2)/3. The displayed Casimir sum implies D_A v+D_B v+D_C v=0. Applying D_A* gives Rv=-v/2. Hence
    min spec(R)=-1/2 exactly for every d>=2.              (1)

For d=4 the exact matrix is
    R=(1/400) [[25,75,125,175],
               [75,121,15,189],
               [125,15,225,35],
               [175,189,35,1]].
Its characteristic polynomial is (x-1)(2x+1)(200x^2-86x-9)/400. The largest nonconstant positive eigenvalue is (43+sqrt(3649))/200 = .517034766... . Thus the tempting universal centered norm <=1/2 is FALSE, despite equality in many numerical examples. The positive eigenvalue problem cannot be discarded.

## 2. A better analytic bound on the positive spectral side

We use standard Wigner 6j column permutation symmetry and orthogonality (NIST DLMF 34.5.8 and 34.5.14, https://dlmf.nist.gov/34.5). In the symbol {j j k; j j l}, permute columns to put a pair j,j in the third column and apply the nonnegative square orthogonality sum over its top argument with bottom argument fixed. The single term with top argument j is at most one. This proves |6j|<=1/d for this equal-spin symbol, and therefore
    0<=R_(k,l)<=(2k+1)(2l+1)/d^2.                      (2)
Also R_(0,l)=q_l=(2l+1)/d^2 as proved in SSC-01/02.

Let L=floor(d^(2/3)/2), allowing L=0. Split the indices into S={0,...,L-1} and H={L,...,d-1}; here H denotes an index set, not the intertwiner Hilbert space. From (2), each row sum of R_SS is at most (2L-1)L^2/d^2 <= 1/4 when L>=1. The symmetric nonnegative block therefore has Euclidean norm <=1/4; for L=0 the block is empty. Also ||R_SH||<=1 because R is a symmetric stochastic contraction, and L/d<=1/2.

Take any nonconstant eigenvalue lambda of R and normalized Euclidean-centered eigenvector v. Put c=sum_l q_l v_l and w=v-c 1. Then ||w||^2=||v||^2+d|c|^2>=||v||^2, and
    Rw=lambda w+(lambda-1)c 1.
For lambda>=9/10, the restriction to S gives
    (lambda-1/4)||w_S|| <= ||w_H||+(1-lambda)|c|sqrt(L).
Since sum_l w_l=-dc,
    |c|sqrt(L) <= (L/d)||w_S||+sqrt(L/d)||w_H||.
Combining these estimates and L/d<=1/2 yields
    (3/5)||w_S|| <= (11/10)||w_H||,
so ||w_S||<=2||w_H||. Thus ||w_H||^2>=||w||^2/5>=||v||^2/5. Because w is centered under q,
    Var_q(v)=sum_l q_l |w_l|^2 >= (2L+1)||v||^2/(5d^2).

By the first-row contribution to R^*R, (R^2)_(l,m)>=q_l q_m. Its stochastic Dirichlet form in the Euclidean normalization is
    <v,(I-R^2)v> = (1/2) sum_(l,m) (R^2)_(l,m)|v_l-v_m|^2
                 >= Var_q(v).
This proves 1-lambda^2>=(2L+1)/(5d^2) for lambda>=9/10. For every other nonconstant eigenvalue, (1) gives -1/2<=lambda<9/10, hence 1-lambda^2>=19/100, which also exceeds (2L+1)/(5d^2) for d>=2. The earlier uniform-in-channel finite-spin estimate 1-lambda^2>=d^-2 still applies. Overall
    1-||R||_centered^2 >= max{d^-2,(2L+1)/(5d^2)}.       (3)
In particular the new rigorous squared gap has an order d^-4/3 lower for large d, an improvement over the earlier d^-2 estimate. It is not a spin-independent contraction. The same two-dephasing Hilbert-Schmidt comparison as in SSC-01/02 yields a lower at least half the right side of (3) on traceless operators. No application of (3) to coherent amplitudes is justified by this argument.

## 3. Exact relation to coherent averaging

Permuting the four equal external legs gives a unitary representation of S4 on H. The double transposition (12)(34) acts as identity: on a_k each swap has parity (-1)^(n-k) and their product is +1. Conjugate double transpositions also act as identity, so the representation factors through S4/V4=S3, where V4 is the Klein four group. Let W_g denote this representation. Define the coherent-permutation conjugation average
    T(X)=(1/6) sum_(g in S3) W_g X W_g*.
It is the Hilbert-Schmidt orthogonal projection onto the commutant of the permutation representation. The stabilizer of pairing A acts trivially on D_A v since it only multiplies the channel vectors by phases. Thus
    T D_A v=(D_A v+D_B v+D_C v)/3,
    D_A* T D_A=(I+2R)/3.                              (4)
In particular a positive eigenvalue of R corresponds to the overlap with the permutation-invariant operator sector. Equation (4) is another proof of R>=-I/2. It also distinguishes averaging conjugations from averaging squared recoupling amplitudes. Repeated coherent conjugations, even chosen randomly with all possible permutations, preserve every operator in the commutant.

We compute the exact dimension of this preserved space. Let t be the trace of a transposition and c the trace of a three-cycle on H. Swap parity gives t=sum_(k=0)^n (-1)^(n-k), which is one when n is even and zero otherwise. To compute c, project V_j^tensor4 onto H by the SU(2) Haar projector. Taking its trace with a cyclic permutation of three legs gives
    c=integral_SU(2) chi_j(g^3) chi_j(g) dg.
On the maximal torus with eigenvalues z,z^-1, chi_j(g^3)=sum_(r=0)^n z^(3(n-2r)). For a symmetric Laurent polynomial, its coefficient of the irreducible character chi_j equals its weight coefficient at z^n minus its weight coefficient at z^(n+2), by the character weight strings. Haar orthogonality identifies that coefficient with c. Thus c=1 when n=0 mod 3, c=-1 when n=1 mod 3, and c=0 when n=2 mod 3.

The trivial, sign and two-dimensional standard irreducible multiplicities of S3 follow from its elementary character table:
    m_plus=(d+3t+2c)/6,
    m_minus=(d-3t+2c)/6,
    m_std=(d-c)/3.
By Schur's lemma the complex dimension of the fixed operator algebra is
    dim Fix(T)=m_plus^2+m_minus^2+m_std^2
              =d^2/6+O(d).                          (5)
For d=2 it is one, for d=3 it is two, for d=4 it is three. For every d>=3 it is greater than one: if m_std>=2 this is immediate; otherwise check d=3,4 (d>=5 gives m_std>=2). In particular there are nonzero traceless Hermitian operators fixed by every coherent leg permutation for all d>=3. They are exact blind modes of any channel built only from conjugations by those permutations. This does not rule out more general coherent Wilson interactions which change spin labels or supply non-permutation operations. It does rule out replacing the full transfer by a permutation twirl and expecting complete mixing merely from the three pairing bases. On a full spin network, any operation acting only inside fixed edge-label intertwiner spaces also leaves functions/operators of those labels intact. That separate obstruction persists even if a uniform local dephased gap were proved.

## 4. Decision and next target

The proved statements are local representation-algebra facts. The previous conjectured exact universal norm 1/2 is refuted. The stronger conjecture sup_d ||R||_centered<1 is not proved; sampled eigenvalues are much smaller than the rigorous bound, but finite sampling cannot resolve the limit. The group structure isolates the positive-side problem through (4), while (5) rules out coherent permutation averaging as a complete local mechanism for d>=3. SSC-03 must include actual label-changing Wilson interactions, retain signs and vacuum normalization, and establish a collective physical comparison; it cannot be marked closed by the dephased estimate. SSC-04 through SSC-07 and BP-03 remain open. No mass gap or continuum gate closure.

Prior art: the recoupling coefficients, exchange parity, Casimir addition, 6j orthogonality and finite-group character decomposition are standard. Sources consulted: NIST DLMF 34.5.8 and 34.5.14 (https://dlmf.nist.gov/34.5); Groups for Physics, Angular momentum coupling and recoupling (https://groups.qft.org/learn/angular-momentum/); a discussion of intertwiner dynamics and S3 representations in Coarse graining of spin net models: dynamics of intertwiners, New J. Phys. 15 (2013) 103004, DOI 10.1088/1367-2630/15/10/103004. A targeted search did not establish the priority of the exact negative edge, improved bound (3), or fixed-algebra application (4)-(5); no originality claim or independent correctness review. Archive the candidate derivation and negative tests in ORIGINAL-PROOFS.md.

Diagnostics actually run in Python (fractions, NumPy, SymPy), reproduced by ssc-permutation-check.py: d=2..40 inclusive. 22,139 exact rational entry-bound checks, 819 exact stochastic/symmetry row checks, 819 exact Casimir eigenvector component checks, 39 character and multiplicity checks including independent weight-count calculation, 39 numerical spectral checks, one exact d=4 characteristic polynomial check. All passed (23,856 counted checks, plus low-index row-sum checks). Examples: d=4 positive centered maximum .5170347662; d=8 .4660665744; d=20 .4202548093; d=40 .3998303206. Minimum eigenvalue equals -1/2 up to numerical rounding in every tested dimension. Fixed algebra dimensions at d=2,3,4,8,16,20,30,40 are 1,2,3,11,43,67,150,267. No full repository suite, Wilson ensemble or physical transfer eigenvalue computation was run. No numbered continuum stage increment.
