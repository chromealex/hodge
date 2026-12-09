# Positive plaquette expansion: quantitative wrapping obstruction in the actual 4D Wilson law

Baseline cc211fcfdb53f84b047591bb4f08b37aaade2475, 2026-12-09. Follow the unsuccessful complex-coupling investigation. We test a real-positive factor decomposition of the ORIGINAL four-dimensional periodic SU(2) partition function as a possible way to cancel finite connected components when comparing volumes. We obtain a nonperturbative negative result on the logarithmically tuned weak-coupling trajectory: the auxiliary interacting plaquette clusters wrap with overwhelming probability. This does not lower-bound the cube defect, disprove a mass gap, or exclude other expansions or cancellation mechanisms.

## 1. Exact positive constant splitting

Use the original untwisted isotropic Wilson probability mu_(N,beta) on the periodic side-N four-dimensional lattice, with N>=4 a multiple of four, beta>=8 and normalized fundamental scalar traces s_p=Re U_p. Let d_p=1-s_p in [0,2]. For the partition function we may use the plaquette factor

    K_p(U)=exp(beta(1+s_p))=exp(beta(2-d_p)) >=1.

This multiplies the usual defect-action weight by exp(2 beta) per plaquette, which cancels in the ordinary cube doubling defect. For arbitrary deterministic constants 0<=c_p<=1, split K_p=c_p+(K_p-c_p), both terms nonnegative. Expanding the product and integrating the link variables gives an exact nonnegative sum indexed by active plaquette sets A, with weights

    weight(A)= integral [prod_(p notin A) c_p]
                        [prod_(p in A)(K_p-c_p)] dHaar(U).

For every A the integral factors over the connected components of its active plaquettes under adjacency by a common original link: different components depend on disjoint sets of independent Haar variables, and unused variables integrate to one. This identity holds at all couplings, not only in a convergent small-coupling polymer expansion.

Under the joint law of U and A normalized by the partition function, U has EXACTLY the original Wilson law. Given U, the active marks are independent, with

    Pr(p inactive | U)=c_p exp[-beta(2-d_p)].

The maximal deterministic constant permitted by this nonnegative decomposition is c_p=1. It maximizes the inactive marks conditional on U (couple the marks using independent uniform variables). We will prove an obstruction even for this maximal deletion, and uniformly for all smaller constants. This is a particular auxiliary expansion, not a claim that every random-cluster representation has the same connectivity.

## 2. A joint inactive-plaquette bound

Use the established derivation in PROOF-53.md sections 1-2, itself dependent on the original Wilson partition bounds and reflection-positive chessboard argument of PROOF-18.md and PROOF-19.md. No new proof of those inherited estimates is claimed; independent review remains necessary. In the present isotropic geometry their weighted exponential-moment upper, with weights one on a finite set J of distinct plaquettes and zero otherwise, reads

    E_mu exp(alpha sum_(p in J) d_p)
         <= exp[(12 B+1)|J|],
    alpha=7 beta/64,
    B=1+(6+2/N^4) log 2 + log(beta/8)/N.

It is a joint moment estimate without independence of the original plaquettes. This input applies to the actual periodic law, not to an arbitrary frozen boundary or a smoothed auxiliary field.

Since 2-d_p>=0 and beta>=alpha, for every set J the conditional mark formula and the moment upper give

    Pr(J all inactive)
      = E_mu prod_(p in J) c_p exp[-beta(2-d_p)]
      <= E_mu exp[-alpha sum_(p in J)(2-d_p)]
      <= exp[-q |J|],
    q=7 beta/32 - 12 B - 1.                        (1)

We may take the minimum with one if q is negative. The bound is valid for each set of distinct plaquettes, no matter how they overlap or how large J is. In particular it controls the probability of prescribed long inactive chains; no independence or stochastic domination of arbitrary nonmonotone events is inferred.

## 3. Embed an actual periodic bond graph in the plaquette adjacency graph

Fix coordinates x_3=x_4=0 in the four-dimensional periodic lattice. Take the square bond torus of coordinates (x_1,x_2) modulo N. Map each positive direction-1 bond based at (i,j) to the original positive (1,3) plaquette at (i,j,0,0), and each positive direction-2 bond to the (2,3) plaquette at that base. These are 2N^2 distinct original plaquettes. Give a bond the active or inactive mark of its image. At a shared vertex of any two bonds their image plaquettes share the same positive direction-3 link based at that vertex in the embedded plane. Hence each connected active bond cluster maps into a single connected active plaquette component. A horizontal cycle of odd winding on the bond torus corresponds to a noncontractible path in the union of edges of this component: every embedded bond is itself a side of its corresponding plaquette at x_3=0. Thus existence of such a cycle certifies an original active component winding in direction 1. Its set of vertices cannot be contained in a box of coordinate width less than N/2 (in fact it meets every direction-1 coordinate).

For completeness, the following elementary torus duality makes a quantitative statement possible even though the marks are correlated. Work over the field F_2. On primal bonds define c(e)=1 exactly on positive horizontal seam bonds from (N-1,j) to (0,j), and 0 otherwise. Its value on any bond cycle is the horizontal winding parity, and it is a cocycle: its sum on the boundary of each elementary square is zero. Suppose the active graph contains NO cycle of odd horizontal winding. Then c restricted to every active connected component is exact. Indeed choose a root in each component and define f(v) as the sum of c along any active path from its root to v; the absence of odd cycles makes this path-independent. Isolated vertices can have f=0. Thus c+df vanishes on all active bonds. It is still a cocycle on the entire primal torus and has odd sum on each horizontal coordinate cycle.

Pass to the dual square torus, with a dual bond crossing each primal bond. The dual bonds corresponding to the support of c+df form an even-degree subgraph because c+df is a cocycle. Every dual bond in it crosses an inactive primal bond. Decompose the even subgraph into edge-disjoint simple cycles (split closed trails at repeated vertices). Its total mod-2 intersection with any fixed primal horizontal coordinate cycle is odd. At least one constituent dual cycle consequently has odd vertical winding and length >=N. This last assertion also follows by lifting a cycle to the infinite square lattice, whose vertical endpoint displacement is an odd multiple of N. The corresponding crossed original plaquettes are distinct and inactive. No statement about conditional independence of dual edges was used.

## 4. Wrapping bound on the actual logarithmic trajectory

For any length l>=N, the number of oriented self-avoiding dual cycles of that length is bounded by the number of nonbacktracking walks starting at any vertex, at most 4 N^2 3^(l-1). This overcounts all choices of orientation and start, which is harmless. By (1) the probability of any specified such cycle of inactive bonds is <= exp(-q l). A union bound and the preceding exact duality therefore give, whenever q>log 3,

    Pr(no active odd-horizontal winding cycle on the embedded plane)
      <= (4/3) N^2 exp[-(q-log 3) N]/(1-exp[-(q-log 3)]).   (2)

The event that the full active plaquette graph contains no winding component is contained in this event, so the same upper applies to it. In particular along any sequence N divisible by four, beta_N->infinity, beta_N=O(log N), the inherited B stays bounded. Eventually q-log 3>=7 beta_N/64 and exp[-(q-log 3)]<=1/2. Hence

    Pr(no winding component in the full positive plaquette expansion)
         <= (8/3) N^2 exp[-(7/64) beta_N N].         (3)

For beta_N asymptotic to a positive constant times log N this decays at least exponentially in N log N. The proof does not treat the original gauge variables as independent, and applies to the maximal constant deletion c_p=1 as well as every smaller deterministic splitting. This is a genuine bound on an auxiliary representation of the original finite-volume 4D Wilson integral at logarithmic tuning, conditional only on the inherited reflection-positive estimates, not on the continuum gap.

## 5. What the bound rules out, and what it does not

The motivation for the constant splitting was to obtain a positive expansion whose connected factors could be identified between the N and 2N tori whenever they do not wrap. If the total normalized partition weight of all winding configurations were small, their effect might be bounded without estimating them individually. Equation (3) shows that in this specific expansion the opposite is true: the fraction of total partition weight represented by configurations without winding components is extremely small at the desired tuning. Restricting to those configurations has an extensive or larger logarithmic error, rather than a small correction (indeed at least (7/64) beta_N N - log[(8/3)N^2] if that restricted partition function is positive).

This only rules out a sufficient argument based on neglecting winding components or on a uniformly short-cluster description of this expansion. It is NOT a lower bound on Delta_N, and large clusters may have compensating contributions to the normalized logarithms in the two volumes. The exact connected-component factorization does not itself make their gas independent; compatible components cannot share links. In particular no claim that percolation implies masslessness, confinement or deconfinement is made. A different signed expansion, a loop/representation reorganization, or a method treating the macroscopic component exactly could evade the obstruction. Nor does (3) establish absence of Fisher zeros, an upper on SEED, or an infrared spectral inequality.

## 6. Literature, diagnostics, and decision

Prior art: U. Wolff, Lattice field theory as a percolation process, Phys. Rev. Lett. 60, 1461 (1988), DOI 10.1103/PhysRevLett.60.1461, already constructs associated correlated bond/plaquette percolation processes for lattice spin and gauge theories (publisher abstract inspected). Positive factor splitting, torus cohomology and Peierls counting are standard tools. The 4D Wilson mixed-threshold moment bound is inherited, not new in this note. The candidate incremental negative result is the specific quantitative wrapping estimate (2)-(3) in the maximal constant-splitting representation, using that actual moment bound. No exhaustive comparison with all random-cluster literature or independent correctness review.

Diagnostics in JS: 1856 graph instances, including all 256 bond subsets on the side-two diagnostic torus and 1600 deterministic pseudorandom subsets at N=3,4,8,16. There were 922 cases without odd horizontal active cycles; each satisfied the exact inactive dual support, even-degree and odd-intersection tests. Another 672 plaquette-image identity checks verified the embedded bond graph counts for N=4,8,16. These are finite combinatorial consistency checks, NOT a Wilson integration, numerical evaluation of (3), a full test run or independent proof verification. No executable files changed. Archive full candidate negative derivation in ORIGINAL-PROOFS.md.

Research decision: do not pursue positive constant-deletion cluster truncation as a route to the weak-coupling seed. The prior complex zero-free route also lacks an actual zero exclusion. A meaningful continuation must exploit cancellations of the interacting macroscopic contribution or obtain a direct uniform physical transfer bound. We have not proved SEED on the actual physical trajectory, made progress on the independent continuum gates, or proved the mass gap. No numbered stage or historical gate closure.
