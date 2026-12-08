# Stage 146 — selective clean-face dressing of the squared-window operator

Scope: actual finite periodic spatial continuous-time SU(2) Hamiltonian and Stage45 vacuum, extents >=5, single odd direction i, L>=16. Study Stage144–145's AUXILIARY square operator T at center b=3-1700t². Change to Haar-unitary coordinates, then construct a bounded skew generator canceling its first-order clean-face transitions. Prove a length- and volume-uniform first-order bound relative to T0, both in Haar quadratic forms and in the absolute Fourier norm. The actual higher-order graph remainder is only controlled at FIXED lattice. This is not a uniform interacting gap or weak-coupling mass gap. Independent analytic review required.

## 1. Exact first coefficient in Haar coordinates

Use Stage144's normalized nonnegative proper window weights, autocorrelation matrix c_{lm}=sum_a w_(l-a)w_(m-a)/sum w². This is symmetric positive semidefinite and circulant, c_ll=1, 0<=c_lm<=1. On a free physical odd label pattern let n_l=A_l-3 be its nonnegative layer excess, N=sum n_l and F(n)=n^T c n the free square eigenvalue. Thus T0>=3N and T0>=18 on Q0=I-P0, P0 the complete straight band (Stage140/144).

Multiplication by the true normalized positive vacuum h=e^Fvac/sqrt(Z) is unitary from L2(mu_t) to Haar for real t; write hat T for the conjugated square operator (Fvac denotes the log vacuum, distinct from F(n)). The conditional diffusion in these coordinates is A_l - A_l Fvac + |grad_l Fvac|², where A_l Fvac is a multiplication function, not an operator composition. Stage45 gives Fvac=t M/6+O(t²), M=sum_p s_p. If a_l(p)=3 times the number of face-p links in layer l, then A_l s_p=a_l(p)s_p. Hence the first-order layer multiplier is -(1/6)sum_p a_l(p)s_p. The center shift has order two. Expanding the ordered product defining hat T gives, between label blocks n,n' with projections E_n,E_n' (the full raw label pattern is understood even if layer energies coincide),
    E_n' hat T1,p E_n = -(1/6) (n'+n)^T c a(p) E_n' s_p E_n.       (1)
Sum over p to obtain hat T1. In particular hat T1,p is symmetric in Haar; (1) incorporates the first derivative of the vacuum similarity, not just the drift in Stage145's original coordinates. Multiplication by s_p preserves gauge and plane characters, and changes exactly the four individual edge labels by fundamental fusion (+/-1, only +1 at zero). The layer excess changes by those local Casimir increments.

## 2. Bounded selective skew generator

Call a face locally clean on an input label pattern if all four labels are zero, or exactly one is fundamental and longitudinal and the others zero. This condition is only a local label test, not a claim that the entire state is defect-free. A face with no Stage132 flagged edge is clean: choose one odd longitudinal edge in each plane, flag chosen labels above one and all other nonzero labels. Both longitudinal edges of any mixed face belong to the same plane. Therefore an input that is not clean has at least one flag in the face. The flag choice is used only for counting, not in defining the generator.

For a clean face and any allowed fusion output put Delta=n'-n. If the face is transverse and empty, Delta=a, concentrated on one layer. If mixed and empty, the source/target increments are 9,3 and again Delta=a. If mixed and singly occupied, the source/target increments are (3,3) or (11,3) as in Stage137. In all cases Delta is nonnegative, nonzero, and a<=3 Delta componentwise. Since n,n' are nonnegative layer energies and c has nonnegative entries,
    F(n')-F(n)=(n'+n)^T c Delta>0,
    0 <= (n'+n)^T c a / [6(F(n')-F(n))] <=1/2.
Strict positivity follows already from c_ll=1 and a nonzero Delta. No transition can have both ends clean, as all four parities are toggled.

Define S_p blockwise on the full physical odd sector. If a transition has at least one clean end, set
    E_n' S_p E_n = - E_n' hat T1,p E_n / (F(n')-F(n)).
Set all other blocks zero, including diagonal blocks. If the output is clean, reverse the preceding argument; the denominator is nonzero and the same absolute bound holds. Thus each block is a real scalar of magnitude <=1/2 times the corresponding face multiplier block. Equation (1) and the sign reversal of the denominator make S_p skew-adjoint. Each raw label pattern has at most 2^4=16 possible fusion output patterns per face (also for the reverse). Since ||s_p||<=1, row and column sums of Hilbert-space block norms are at most 8, giving ||S_p||<=8 by the block Schur inequality. In the absolute nuclear coefficient norm of Stage45 each face multiplier has total fusion output norm <=8 times the input norm, so ||S_p||_Fourier<=4. These estimates apply to the full label-block intertwiners, not to an assumed basis of simple loops.

Let S=sum_p S_p, finite on each lattice. It is skew-adjoint, preserves the physical sector and the free kinetic-square domain, and U(t)=exp(t S) is an actual unitary for real t. For the domain statement at fixed lattice, every output Casimir satisfies C'<=2C+48 (Stage144), so the block bounds with the graph weight 1+C² hold with a finite constant, also for the reverse. Exponentiation is bounded on that graph domain by the series. The same holds for the absolute Fourier kinetic-square domain. The Haar graph norm of T0 is equivalent to that of A² at each fixed lattice by F(n)>=N²/L and F(n)<=N². No uniformity of that equivalence or of the sum S is claimed.

Differentiation on the common graph domain gives
    U(t)* hat T(t) U(t) = T0+t W1+O_lattice(t²),
    W1=hat T1+[T0,S].
By construction every clean-ended transition of each face term cancels exactly. The remaining W1,p is (1) restricted to transitions with neither end clean. It is Haar symmetric. This is not the full resonant normal form of Stage134: the remaining transitions may change F(n).

Importantly, although the plaquette multiplier acts on four links, the denominator and numerator in S_p use the complete layer-energy vector. Thus S_p is generally NOT a local operator on the face tensor factors. There is no justification for dropping commutators of distant S_p in higher orders. This is a genuine limitation of this construction, not a detail to be ignored.

## 3. Excess-relative bound on all remaining transitions

For a fixed physical input pattern select one odd longitudinal edge per plane and flag as in Stage132. Let b_l count flagged links in layer l (including chosen labels above one). Layerwise 3 b_l<=n_l. Let B=sum b_l<=N/3. The total Casimir on flagged links is <=N+3 B<=2N, because each flagged chosen edge has at most its allocated three in addition to excess. All unflagged labels have Casimir <=3. At most 4 B faces contain a flag. Every remaining face is among these.

For each layer j,
    sum_(dirty p) a_j(p) <=48(b_(j-1)+b_j+b_(j+1))
                         <=16(n_(j-1)+n_j+n_(j+1)).
Indeed a face contributing to a_j and containing a flag has that flagged link at longitudinal base distance <=1 from j. Each flagged raw link is incident to four faces and each a_j<=12. This may overcount; it is an upper on the dirty input faces independently of their output.

Let Shift denote cyclic layer shift. For n>=0 the preceding bound, symmetry of c, and Cauchy-Schwarz for its positive semidefinite form imply
    sum_(dirty p) 2 n^T c a(p)
        <=32 sum_(s=-1,0,1) n^T c Shift^s n
        <=96 F(n).
Here shifts commute with c by circulancy and preserve the c-seminorm. Positivity of entries justifies the initial componentwise comparison.

For any fusion output of face p, the absolute change of an edge Casimir is at most 2j_e+3<=C_e+3 with C_e=j_e(j_e+2). Therefore
    sum_l |n'_l-n_l| <= sum_(e in p)(C_e+3).
Sum this right side over dirty faces. Flagged Casimir is counted at most four times, costing <=8N. For the unflagged Casimir and the additional three per face edge use the crude 24 per face, costing <=24*4B<=32N. Thus the sum of these local increment bounds is <=40N. Since each a(p) has sum 12 and c_lm<=1,
    sum_(dirty p) sup_(allowed n') |(n'-n)^T c a(p)| <=480N<=160 F(n).
In total the sum over dirty p of an upper on the absolute numerator in (1) is <=256 F(n). This includes high spin and all invariant channels, not only separated single detours.

For a single input coefficient block the sum over all output nuclear coefficient norms of s_p is <=8 times its input norm. Apply the last estimate to (1), dropping the clean-ended transitions, then sum input blocks absolutely:
    ||W1 f||_Fourier <= (8*256/6)||T0 f||_Fourier
                    <=1024||T0 f||_Fourier.             (2)
In particular the bare derivative of the transformed operator, relative to T0+1, is uniformly bounded in this norm. This is now a different representation than Stage145; no contradiction with its lower bound.

There is also a genuine Haar form result, without comparing the Fourier norm to L2. For each input block, each face has at most 16 output label blocks of multiplier norm <=1. Therefore the sum of operator block norms of W1 over output blocks is <=(16*256/6)F(n). W1 is symmetric, so the corresponding row bound is the same at each label pattern. For a finite sum of physical label components f_n use 2||f_n||||f_n'||<=||f_n||²+||f_n'||² to bound the absolute quadratic form by the column/row sum. This proves
    -1024 T0 <= W1 <=1024 T0                              (3)
as quadratic forms on the free square form domain by closure. Indeed the estimate on finite label sums extends by the weighted Cauchy-Schwarz inequality, or polarization and density. In addition W1 P0=0 directly: every face is clean on a straight label pattern. Symmetry gives P0 W1=0. Thus the actual first-order REFERENCE T0+t W1, defined by its closed form for 0<=t<1/1024, has kernel exactly P0 and complement >=18(1-1024t). It is selfadjoint by the relative form bound, with discrete spectrum at fixed lattice by compact form embedding. This separation is a theorem for the truncated reference, not the actual interacting auxiliary T(t). The bound is uniform in all spatial extents and window shape.

## 4. Actual remainder and what has not been proved

At fixed lattice the actual Stage45 vacuum has an analytic series in smooth norms near zero: the order-j labels have sum <=4j, so any fixed number of invariant derivatives costs a polynomial in j in the geometric majorant, with finite-volume row sum. The Haar-conjugated differential expression hat T therefore varies analytically as an operator from D(A²) to Haar. The bounded S and its graph-domain bound imply the displayed first-order unitary expansion with a bounded graph-relative remainder O_lattice(t²); this follows by differentiating the finite-volume exponential series on the domain. This is not a uniform form bound on the remainder, and no length-independent actual spectral interval follows from it. In particular the actual quadratic collective background of Stage144 has NOT been canceled at finite t by (3).

The important advance is elimination of the order-L derivative obstruction of Stage145 by a collective generator, with uniform first-order excess control even in the absolute coefficient norm. A new task is controlling the second and higher commutators generated by its dependence on the global layer-energy vector, or replacing it with a genuinely local/quasilocal generator with a provable error. A scalar subtraction cannot substitute for that analysis. The auxiliary T is not the physical H; even a uniform auxiliary gap needs a separate physical comparison. No weak-spatial-coupling mass gap, continuum existence, running scale or isotropic Wilson continuum equivalence is proved. Independent analytic review required; no novelty or formal verification claim.

## 5. Implementation

winding-selective-square-dressing.mjs verifies rational clean transition ratios and cancellation in finite cyclic profiles, the shifted autocorrelation Cauchy inequality on sample label vectors, explicit relative constants and reference gap budgets. These are arithmetic/combinatorial checks, not construction of the full numerical Wilson spectrum or independent verification of the graph-domain proof.
