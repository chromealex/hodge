# Stage 145 — excess-sensitive square resolvent, vanishing cubic term and bare-norm obstruction

Scope: actual Stage45 vacuum of finite periodic spatial continuous-time SU(2) Hamiltonian, extents >=5, single odd direction i, L>=16. Improve Stage144's actual AUXILIARY squared-window spectral comparison from a sufficient radius of order L^-2 to L^-1, eliminate the third-order Schur coefficient by exact face parity, and prove a matching order-L obstruction for a bare complementary relative derivative. This does not establish a uniform physical spectral gap or a continuum theorem. Independent analytic review required.

## 1. Excess-sensitive label increments

Use all notation and domain conventions of Stage144. The actual auxiliary operator is T(t)=sum_lm c_lm K_l K_m in the true vacuum space, K_l=A_l+D_l-3+1700t². For each free label pattern let n_l=A_l-3 >=0, N=C-3L=sum n_l, C the full free Casimir, and F_w=sum c_lm n_l n_m the free eigenvalue of T0. Here n_l denotes layer excess, not an individual representation label. The actual nonnegative normalized cyclic window has c_ll=1, 0<=c_lm<=1, row sum 1/s2<=L. Stage144 proves F_w>=3N, F_w>=N²/L, and C²<=19 L²(1+F_w).

Choose one odd-labeled longitudinal edge per plane. Each chosen edge costs at least three, and everything beyond these L minimal contributions is counted in N. Consequently every individual link label j_e of an input physical odd pattern satisfies j_e(j_e+2)<=N+3, so j_e+1<=sqrt(N+4)<=2(N+1). For an order-p term of the Stage45 vacuum log expansion, its label m has sum m_e<=4p (fundamental fusion). Under multiplication the output labels j'_e<=j_e+m_e. Therefore the output excess N' satisfies
    N'<=N+2 sum_e (j_e+1)m_e+sum_e m_e²
       <=N+16p(N+1)+16p²
       <=33p²(N+1).
This uses the actual local change of free labels, not the estimate C'<=2C+48p² applied to the full Casimir. The output remains in the physical odd sector, so all its layer excesses are also nonnegative. It is important that only the change in C is charged to the original excess N, not to the total minimal winding energy.

## 2. Improved relative bound on the actual fourth-order expression

Work in the absolute sum of nuclear Peter-Weyl coefficient norms as in Stage144. With a=64|t|/3, x=128|t|/3 and |t|<=10^-6, the total absolute order-p drift output from an input component of norm A_in, summed over all layers and all output terms, is bounded by (a/2)x^(p-1) C A_in (Stage144 section2). In the term sum c_lm n_l D_m, the left diagonal excesses can be summed using c_lm<=1 and nonnegativity: on each individual output label their sum is at most N'. Hence its norm is at most
    (32/3)|t| C A_in * 33(N+1) sum_(p>=1) p² x^(p-1).
Here the series is (1+x)/(1-x)^3<4/3 for x<=1/16. For the other order sum c_lm D_l n_m the input sum is at most N, and the total drift bound <=12|t| C A_in gives <=12|t| C N A_in. Combined, these two terms are <=500|t| C(N+1) A_in.

The free inequalities imply
    C(N+1)/(1+F_w)
       <=3L+L+1/3 <=5L.
Indeed expand C(N+1)=3L(N+1)+N²+N and use F_w>=3N, F_w>=N²/L. Thus the LINEAR drift terms are relative to T0+1 with bound 2500 L |t|, not O(L²|t|).

Retain Stage144's double-drift estimate <=576 |t|² C² A_in, which is at most 10944 L² |t|²(1+F_w) A_in. Put h=1700t². The two h n terms have absolute bound 3400|t|² L N A_in using the row sum of c, thus relative bound (3400/3)L|t|². The two h D terms have bound 40800|t|³ L C A_in, thus relative bound <=163200 L²|t|³, since C/(1+F_w)<=3L+1/3<=4L. The h² term has relative bound <=2890000 L² |t|^4. Summing and using L>=16, |t|<=10^-6 yields
    ||(T(t)-T0)(T0+1)^(-1)||_Fourier
       <=2500 L |t|+12000 L²|t|².                    (1)
All coefficient estimates are complex and absolute. The actual Stage45 vacuum series and its domain mapping are used exactly as in Stage144, with no global density ratio. The common coefficient domain, smoothness of real eigenfunctions, compact resolvent and identification of actual real eigenvalues with the coefficient equation are those proved in Stage144. The improvement is a uniform relative estimate in the SAME bare coefficient space, not a change to the physical L2 operator norm.

## 3. Actual low group on a larger disk

Let R=1/(200000 L), u=|t|/R. Then on |t|<=R the right side of (1) is <=2500/200000+12000/200000²<1/50. Apply the Stage144 complementary Schur argument on |z|<=4: T0 on the complement of the complete free straight band P0 has F_w>=18, so the weighted inverse of the complement is bounded by 2/(1-2delta), delta the bound just given. The induced coordinate norm of the analytic Schur correction G(t,z) is <=delta/(1-2delta)<1. Here P0 has rank V/L and its nuclear coefficient norm is a common multiple of the absolute coordinate sum. The constant and first coefficients vanish as in Stage144; its second coefficient at z=0 is exactly L c(k) I where
    k=sum w_j w_(j+1)/s2, 0<=k<1,
    c(k)=(1-k)/8+(3/4)(1-k²)/(130+66k).
The contour |z|=4 is invertible also for the full operator by (1). For real t, the actual nonnegative selfadjoint elliptic operator has exactly V/L eigenvalues below 4 by continuity at fixed lattice; all other eigenvalues are >=4. The low roots satisfy z<=u²/(1-u) from the analytic norm bound and the vanishing constant and linear terms. This is the actual auxiliary spectrum, not a projection onto a trial space.

## 4. Exact vanishing of the cubic Schur coefficient

Keep the individual plaquette parity declarations of Stage45. An order-p drift coefficient has individual-link sign parity equal to the mod-two sum of p elementary plaquette boundaries. Invariant derivatives preserve link signs, and diagonal free spectral projectors and inverses preserve them as well. In the expansion of T(t)-T0, terms made of n_l, drift factors and h=1700t² therefore have sign shifts equal to the sum of at most the Taylor order number of elementary faces, congruent to that order modulo two: a factor h consumes two orders with zero parity. This remains true in the Schur expansion, which inserts only free diagonal inverses and projectors between such coefficients.

For a cubic P0-P0 coefficient there are either one or three face occurrences. A single elementary face has nonempty boundary. For three occurrences with repetitions, cancel pairs, reducing to one. For three distinct faces each face shares at most one link with each of the other two on extents >=5, leaving at least two of its four edges unpaired. Thus their mod-two sum cannot vanish either. This excludes every diagonal contribution. For different straight lines the initial and final parities differ on all L original longitudinal links of either line; one elementary face contains at most one of those links. Since L>=16, at most three faces cannot cancel these L bits. This excludes every off-diagonal entry. Therefore [t³]G(t,z)=0 identically for |z|<=4. No global evenness assumption on lattice extents is needed.

Now expand G(t,z)=sum_(p>=2) (t/R)^p G_p(z), ||G_p(z)||<=1. G_3=0, G_2(0)=R² L c(k) I. For real 0<=t<=R/4, u<=1/4 and low root |z|<=u²/(1-u)<=1/12. By Cauchy's estimate on the z disk as in Stage144,
    ||G(t,z)-t² L c(k) I||
      <=u^4/(1-u)+u² |z|/(4-|z|)
      <=(4/3+16/47)u^4 <2u^4.
The exact eigen-equation therefore gives
    |lambda_j(T(t))-L c(k)t²|<=2(t/R)^4, j=1,...,V/L.     (2)
The separation of this group from all other eigenvalues remains at least 4-u²/(1-u)>3. Both bounds are uniform in transverse area and proper window shape. The sufficient radius is larger than Stage144's by a factor L/2. Neither (1) nor (2) permits taking L to infinity at fixed coupling.

## 5. A matching obstruction to length-uniform bare relative perturbation

The improved dependence in (1) cannot simply be replaced by O(|t|) with length-independent constant in this coefficient norm. Let T1=[t]T. For a normalized bare straight trace f_x, T1 f_x consists of the linear terms sum c_lm (n_l D_(m,1)+D_(l,1)n_m); the second term annihilates P0. For every incident face the label-zero fusion output is the simple detour trace with coefficient -1/4 from D_(source,1) by Stage125. Its source and target layer excesses are both three. Thus T1 has coefficient -(3+3k)/4 on that trace. All 4L such outputs have different parity patterns. Stage125's exact nuclear coefficient norm of a simple fundamental loop of length n with 2b orientation-sign changes is 2^(n-b); the bare trace has norm 2^L and this detour has norm 2^(L+1). Summing those distinct output blocks gives
    ||T1 P0||_Fourier >=6L(1+k).
This already obstructs a length-uniform full relative derivative since T0+1 equals one on P0.

More relevantly take the single detour input f_d of Stage125, in the free complement Q0. Its two affected neighboring layers each have excess three, so its T0 eigenvalue is 18(1+k)<=36. On each of the 2(L-3) additional disjoint side detours described in Stage125, attach one face to an unchanged longitudinal edge at source layer m. The resulting label-zero fusion simple loop lies in Q0, with coefficient -1/4 in D_(m,1) f_d. Different output parities isolate each unique plaquette and channel. For this transition the coefficient of T1 is that drift coefficient multiplied by
    sum_l c_lm n_l(output)+sum_l c_ml n_l(input).
Every term is nonnegative, and n_m(output)>=3 while c_mm=1. The factor is at least three. By the exact loop nuclear norm formula of Stage125 the new double-detour trace has norm 2^(L+2), twice the input norm 2^(L+1). Therefore each such output gives an absolute norm ratio at least 3/2, and all are summed independently. This proves
    ||Q0 T1 Q0 (T0_Q0+1)^(-1)||_Fourier
       >=3(L-3)/(19+18k) >=3(L-3)/37.                 (3)
A scalar background subtraction changes only diagonal matrix elements and cannot alter these different-label outputs. If the bare complementary relative perturbation had a length-uniform norm bound on a fixed complex disk, its first derivative would be uniformly bounded by Cauchy's estimate, contradicting (3). Thus the order-L dependence is genuine for the bare relative norm at first order, not merely an artifact of an overestimate in Stage144. This does NOT prove that the actual complementary resolvent is singular on a fixed disk, that the auxiliary gap vanishes, or that a genuinely dressed or differently normed comparison cannot succeed. It identifies exactly why further optimization of the same absolute Neumann criterion cannot produce a length-uniform theorem.

## 6. Implementation and next obligation

winding-square-excess-resolvent.mjs implements the rational relative bound, new radius, exact quadratic coefficient, fourth-order error, and the two derivative-obstruction budgets. It checks finite label-increment and sign XOR examples; the general parity and coefficient-space arguments are analytic, not enumeration. The actual higher-order spectral coefficients are not computed numerically.

This stage improves the analytic estimate and establishes an explicit obstruction to the bare norm method. The remaining requirement is a nonperturbative dressed comparison in which the independent local dressing contributions are treated collectively, or a fundamentally different physical argument. The auxiliary T gap is not a gap of H. No fixed-coupling length-uniform physical winding separation, neutral continuum mass gap, weak coupling, continuum existence or running-scale proof is obtained. Independent analytic review required; no novelty or formal verification claim.
