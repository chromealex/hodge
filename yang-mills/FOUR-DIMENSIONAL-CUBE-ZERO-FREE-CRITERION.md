# Complex-coupling transport of exact four-dimensional cube-defect cancellations

Baseline 95b302d038b7bd319625349f97505586c5426bd2, 2026-12-09. Follow FOUR-DIMENSIONAL-CUBE-DEFECT-PROPAGATION.md and FOUR-DIMENSIONAL-WEAK-COUPLING-DEFECT-OBSTRUCTION.md. We try to move the extensive cancellation in the actual Wilson cube defect to the logarithmically tuned weak-coupling range using analytic continuation in the coupling. We prove an exact Taylor cancellation and a sufficient quantitative zero-free-region criterion with explicit constants. The required zero-free region is NOT established. No claim of a physical SEED, new continuum milestone, or mass-gap proof.

## 1. Actual partition functions and statement

Use the original isotropic untwisted four-dimensional periodic SU(2) Wilson integral on the side N torus, N>=4. For this investigation use trace-action normalization
    Z_N(z)=integral exp(z W_N(U)) dHaar(U),
    W_N=sum_p Re U_p, |W_N|<=6 N^4,
where each positive plaquette is counted once. This defines an entire function of the complex coupling z with Z_N(0)=1 and Z_N(beta)>0 for real beta. Replacing the trace weight by exp[-z sum_p(1-Re U_p)] multiplies Z_N by exp(-6N^4 z); it changes neither its zeros nor the cube defect.

Near zero choose the analytic log with value zero, and set
    D_N(z)=16 log Z_N(z)-log Z_(2N)(z).
For real beta its analytic continuation along the real line is precisely the original cube defect Delta_N(beta), with real logs.

We prove the unconditional cancellation
    D_N^(k)(0)=0 for 0<=k<=floor(N/4).                (1)
Then fix beta>=0 and h>0. Suppose BOTH original entire partition functions Z_N and Z_(2N) are nonzero in the open rectangle
    R_(beta,h)={z: |Re z|<beta+2h, |Im z|<h}.       (ZF)
Under this additional hypothesis,
    0<=Delta_N(beta)
       <=1536 N^4 (beta+2h) exp(u)
                * exp[-N exp(-u)/8],
    u=pi beta/(2h).                                (2)
In particular on a sequence beta_N<=kappa log N, with kappa fixed positive and a fixed h>pi kappa/2, if (ZF) holds for each pair of boxes, then Delta_N(beta_N)->0. This would give the earlier physical SEED provided the side lengths in physical units are bounded. Neither (ZF) nor that physical SEED is asserted.

## 2. Connected cumulants and exact finite-size cancellation

At z=0 the raw link variables are independent Haar. The k-th derivative of log Z_N at zero equals the k-th cumulant of W_N, namely the sum over ordered tuples of k positive plaquettes (repetitions allowed) of their joint trace cumulants. This follows by the multivariate power series of log E exp(sum t_p Re U_p), or directly by differentiating it after setting every t_p equal to z. The finite bounded variables justify these expansions in a neighborhood of zero.

Given a tuple of plaquettes, put a graph on its k labeled occurrences, joining any pair that share an underlying positive link variable, regardless of its orientation in the trace. If the graph is disconnected, the variables in its different components depend on disjoint sets of independent Haar links. Their multivariate generating function factors, so the mixed derivative of its logarithm is zero. Only connected tuples contribute.

For each of the six possible plane types of the first plaquette, use periodic translation invariance to place its base at zero, paying a factor N^4. A connected tuple on the N-torus with k<=floor(N/4) has a unique connected lift to the infinite cubic lattice once the first plaquette is fixed at that base and orientation. Here is a detailed justification. Choose a deterministic rooted spanning tree of the adjacency graph on labeled occurrences. Whenever a child shares a link with its parent, lift it using that same geometric positive link. The base coordinates of adjacent lifted positive plaquettes differ by at most one in each direction; this remains true if an orientation along the common link is reversed. At graph distance at most k-1 from the root, all vertices of the lifted plaquette have coordinates in [-k,k] in each direction. The total coordinate width is at most 2k<N. Consequently two lifted vertices congruent modulo N are identical; this also identifies all shared oriented or unoriented link variables correctly. Non-tree shared-link incidences, repeated plaquettes and repeated edges are therefore preserved. The lift does not depend on the choice of spanning tree: any adjacent plaquette matching the same shared torus link has a unique lift sharing the already lifted link, and all overlaps hold in the constructed lift. Conversely any rooted connected tuple in the infinite lattice has the same width bound and projects to a connected tuple on the torus without introducing any new identifications. These operations are inverse.

The same bijection holds on the 2N-torus for these values of k. For any fixed lifted tuple, its joint trace law under independent Haar depends only on the incidence and orientations of the finitely many distinct positive link variables, and is identical in the two finite tori. In particular every joint cumulant agrees. Summing over the same finite collection of rooted connected tuples and the six plane types yields
    (log Z_N)^(k)(0)/N^4
        = (log Z_(2N))^(k)(0)/(2N)^4.
This proves (1) for k>=1, and the k=0 case is Z_N(0)=1. No convergence of a strong-coupling expansion at the target beta or estimate on the higher connected clusters is assumed. The order floor(N/4) is deliberately conservative, not a sharp first wrapping coefficient.

## 3. Analytic transport through the rectangle

Under (ZF), choose analytic logs of both functions on the simply connected rectangle with value zero at z=0. Their real parts satisfy the elementary upper
    Re log Z_M(z)=log|Z_M(z)|<=6 M^4 |Re z|,
for M=N,2N, since |W_M|<=6M^4. A lower modulus is not assumed; the zero-free hypothesis permits use of Borel-Caratheodory.

Let
    phi(w)=(4h/pi) artanh(w),
where artanh(w)=(1/2) log((1+w)/(1-w)) on the unit disk with value zero at zero. This maps that disk into the strip |Im z|<h: (1+w)/(1-w) is in the right half-plane, so its argument is in (-pi/2,pi/2). Put
    s=tanh(pi beta/(4h)), d=1-s=2/(exp(u)+1),
    r=(1+s)/2=1-d/2, R=(1+r)/2=1-d/4.
Then phi(s)=beta, 0<=s<r<R<1. For |w|<=R,
    |Re phi(w)| <= (2h/pi) log((1+R)/(1-R))
      = beta+(2h/pi) log((7+s)/(1+s))
      <= beta+(2h/pi) log 7 < beta+2h.
The image of the closed disk of radius R lies strictly inside (ZF), including in the imaginary direction. The functions F_M(w)=log Z_M(phi(w)) are analytic on a neighborhood of that closed disk and F_M(0)=0. The Borel-Caratheodory estimate gives
    max_(|w|<=r) |F_M(w)|
        <= [2r/(R-r)] max_(|w|<=R) Re F_M(w)
        <= (8/d) * 6 M^4 (beta+2h).
For clarity this elementary version follows by applying Schwarz to F/(2A-F), with A=max Re F>0 and F(0)=0; the case A=0 is constant by the maximum principle. In particular it uses only the one-sided upper of log modulus, not an unproved bound on the reciprocal of the partition function.

Put G(w)=16 F_N(w)-F_(2N)(w). By (1) and phi(0)=0 its zero at zero has order at least q=floor(N/4)+1>=N/4. The maximum bound just established gives
    max_(|w|<=r) |G(w)|<=1536 N^4 (beta+2h)/d.
Apply the maximum principle to G(w)/w^q (with the removable singularity filled), obtaining
    |G(s)| <=1536 N^4 (beta+2h)/d * (s/r)^q
          <=1536 N^4 (beta+2h)/d * exp(-q d/2).
The last inequality uses 1-s/r=d/(2r)>=d/2, and also holds at s=0 where G(0)=0. Since exp(-u)<=d<=2 exp(-u) for u>=0, this proves the upper in (2). The lower Delta_N(beta)>=0 is the actual positive-transfer directional doubling identity of FOUR-DIMENSIONAL-CUBE-DEFECT-PROPAGATION.md. The analytic branch along the segment from zero to beta agrees with the real logarithm because both partition functions are positive there and the chosen log starts at zero.

## 4. Consequence at logarithmic tuning and exact scope

If beta_N<=kappa log N and h is fixed with alpha=pi kappa/(2h)<1, the upper in (2) is bounded by
    1536 N^(4+alpha) (kappa log N+2h)
        * exp[-N^(1-alpha)/8],
which tends to zero. This is a sufficient criterion for the actual four-dimensional cube-defect SEED, not for a twisted ratio or a free-field approximation. Given bounded physical side a_N N<=ell, the earlier ascent and finite physical transfer theorem then apply for all sufficiently large N. To infer a continuum theorem one must in addition check the actual tuning and probe convergence hypotheses of the chosen reconstruction. No exchange of limits is implied by (2).

The criterion has a useful contrapositive: if the actual cube defect fails to tend to zero along a logarithmically tuned sequence, then for every fixed h>pi kappa/2, on the subsequence where the defect stays bounded below, at least one of the two partition functions has a complex zero in the specified rectangle for all sufficiently large N. This is a statement about what failure of this seed would require, not proof that such zeros exist. Conversely the presence of a zero in the rectangle does not imply failure of SEED; (ZF) is sufficient, not necessary. There is no claim of an optimal critical strip width.

The unconditional elementary zero-free strip is much smaller. For real x and |y|<pi/(12 M^4),
    Re Z_M(x+iy)=integral exp(x W_M) cos(y W_M) dHaar>0
by the bound on W_M. For the pair M=N,2N this gives h_N=pi/(192 N^4), far too small to make (2) useful at logarithmic beta. Centering W_M and using cos t>=1-t^2/2 gives a real-coupling specific-heat strip, but an extensive variance estimate alone also does not give the fixed positive width required here. We have no improved actual zero-free domain across the growing weak-coupling rectangle. Nonvanishing of each finite partition function on the real axis does not suffice.

## 5. Prior art, tests and decision

Connected-cumulant locality and analytic transport through a zero-free region are established tools: see Strong coupling methods in QCD thermodynamics, DOI 10.1007/s12648-021-02164-4, and Correlation decay and the absence of zeros property of partition functions, DOI 10.1002/rsa.21083; publisher text/abstracts inspected on 2026-12-09. The public README of anaxia-research/4Y-M (https://github.com/anaxia-research/4Y-M, QuasiLeeYang.lean module descriptions, inspected today) already advertises Borel-Caratheodory/Schwarz transport for TWISTED partition ratios and elementary zero-free strips. Its 8 December 2026 version-4 preprint (DOI 10.20944/preprints202611.1282.v4) still leaves the weak-coupling box estimate open. We do not import its unverified analytic hypotheses or claim a new complex-analytic method. The present explicit ordinary periodic cube-defect application, with the direct cluster lifting, finite rectangle and threshold h>pi kappa/2, is preserved as a candidate technical conditional result pending detailed comparison; no certified originality and no independent proof review.

JS diagnostics: 100426 rooted connected growing plaquette tuples in the infinite lattice up to depth min(4,floor(N/4)) for N=4,8,12,16,20,32, including repeated plaquettes; 200852 projection checks to both N and 2N preserved the number of distinct link variables, and 50 scalar checks of conformal-radius and exponential inequalities passed. These checks cover geometric/scalar identities only, not the higher cumulants, partition-function zeros, actual weak-coupling seed, full test suite or formal proof. No executable files changed.

Research decision: the exact cancellation at zero is genuine, but it does not yield the desired weak-coupling bound without a strong new zero-free estimate. Do not mark the conditional transport as closing the physical SEED, or count further complex-analysis constants as progress toward it. A useful next task is to prove an actual growing-coupling zero-free region via interacting Wilson estimates, or use a different direct nonperturbative mechanism for finite-size cancellation. No numbered stage or historical gate closure; 4D quantum mass gap remains open.
