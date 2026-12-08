# BSD — the integral gluing index and capitulation in Sha

Continuation of theory-rank-two-augmentation-gluing.md at 7785d4d5. We identify the cokernel of the previous gluing injection, under local norm surjectivity, with a precise kernel in the Tate–Shafarevich group. This supplies an actual arithmetic expression for the gluing index rather than a new conjectural complex reciprocity formula.

## 1. Exact sequence for a finite cyclic lattice

Let F_n/F be cyclic of degree m=p^n, G=<sigma>, and assume E(F)[p]=0. Then E(F_n)[p]=0 by the fixed-point count for a p-group. Put L=E(F_n) tensor Z_p, A=L^G=E(F) tensor Z_p, B=ker N, where N=sum of the G-actions. The equality of invariants uses flatness of Z_p over Z. These are free finite-rank lattices. Write J=[L:A+B]. Use the preceding gluing injection N(L)/mA -> B/(sigma-1)B, sending the trace of y to the class of (sigma-1)y. Its image is exactly (sigma-1)L/(sigma-1)B, and the cokernel is B/(sigma-1)L. By cyclic group cohomology the latter is H^1(G,L): evaluation of a cocycle on sigma identifies cocycles with B and coboundaries with (sigma-1)L.

Thus there is the exact sequence
  0 -> N(L)/mA -> B/(sigma-1)B -> H^1(G,L) -> 0.
By flatness, the cohomology of E(F_n) tensor Z_p is H^1(G,E(F_n)) tensor Z_p (use the explicit cyclic cohomology complex); the latter finite group is killed by m, hence unchanged by tensoring. It is finite since E(F_n) is finitely generated. Inflation–restriction for the Weil–Chatelet group identifies it with
  ker[H^1(F,E) -> H^1(F_n,E)].
In particular its elements are killed by m. In general they need not be locally trivial.

## 2. Local norm criterion and the capitulation kernel

For a place v of F and a place w above it, local Tate duality identifies the restriction map H^1(F_v,E) -> H^1(F_{n,w},E) with the dual of the norm on points, using the canonical principal polarization of E. This is the standard norm–restriction adjointness of the local Tate pairing; see the norm duality discussion in https://eprints.nottingham.ac.uk/56691/1/PhD.pdf p.23 (search excerpt, not a visual PDF audit), and the pairing itself in Cassels–Tate pairing and the Platonic solids, DOI 10.1016/S0022-314X(02)00038-0. If each local norm is onto, every class in the global restriction kernel localizes to zero: its localization restricts to zero upstairs, and the local restriction kernel is zero. Conversely any Sha class killed upstairs belongs to the global restriction kernel. Therefore
  H^1(G,L) = C_n = ker[Sha(E/F) -> Sha(E/F_n)].
This identification does not require finiteness of the entire Sha upstairs, or even downstairs. The kernel is a finite p-group by Section 1. Without the local norm hypothesis the exact lattice sequence still holds but its cokernel cannot simply be called C_n.

Write b_k for the multiplicity over Q_p(zeta_{p^k}) in L tensor Q_p, 1<=k<=n. On B the determinant of sigma-1 has valuation sum b_k because Phi_{p^k}(1)=p. Smith normal form yields #B/(sigma-1)B=p^(sum b_k). Consequently
  J_n = p^(sum_{k=1}^n b_k)/#C_n
and
  [A:N L]=p^(n rank(A)-sum b_k)*#C_n.
The latter is an integer; it follows from J_n=[N L:mA]. In the integral torsion-free Mordell–Weil lattice equipped with its absolute Neron–Tate pairing the corresponding regulator identity is
  R(L_Z)=R(A_Z) R(B_Z) #C_n^2 / p^(2 sum b_k).
Here the integral invariant lattice A_Z means invariants of E(F_n)/torsion, not necessarily exactly E(F)/torsion. Their prime-to-p index is irrelevant to J_n, since J_n is a p-power. Indeed scalar extension to Z_p gives exactly A, B and L above (prime-to-p torsion is killed). The real identity uses the actual integral invariant and trace-zero lattices and orthogonality, not evaluation of p-adic vectors over R.

In a compatible tower the kernels C_n are nested under inclusion into the fixed base Sha, since restriction factors through successive layers. If the base p-primary Sha is finite, they stabilize, and for all n
  0 <= sum_{k=1}^n b_k - log_p J_n <= v_p(#Sha(E/F)[p^infinity]).
In particular the correction to the primitive multiplicity sum is bounded independently of n. After stabilization log_p J_{n+1}-log_p J_n=b_{n+1}. If base primary Sha vanishes, J_n=p^(sum b_k) for every n. None of these statements bounds the actual b_k individually by one.

## 3. Application to the concrete E_34 fixture

Take E:y^2=x^3-1156x, F=Q(sqrt(-111)), p=5 and the anticyclotomic Z_5-extension. Earlier certificates give h(F)=8, splitting of 2,17,5, #E(F_5)=8, rank E(F)=3 and finite base 5-primary Sha. Specifically the plus part of Sha[5^infinity] is zero by c7990147; the minus part is finite by analytic rank one of the twist E_3774 and Gross–Zagier–Kolyvagin, not computed in order. The plus/minus comparison follows by restriction and trace and the quadratic twist identification on odd-primary cohomology and local conditions. E(F)[5]=0 by reduction at either place over 5, where the base completion is Q_5 and good reduction has no 5-torsion (the formal group over Q_5 has no 5-torsion, by the logarithm). 

The anticyclotomic extension is unramified outside 5. The inertia groups over both primes above 5 coincide, because they are conjugate by the quadratic involution, which acts by inversion on the abelian Galois group. The fixed field of that common inertia is unramified everywhere, abelian pro-5, hence trivial by h(F)=8 and global class field theory. So both places are totally ramified at every finite level.

At the two places above 5, local norms are surjective: Mazur–Rubin, Finding large Selmer rank via an arithmetic theory of local constants, Annals of Math. 166 (2007), 579–612, p.609, diagram (B.1), https://annals.math.princeton.edu/wp-content/uploads/annals-v166-n2-p08.pdf (PDF index 30 visually inspected), gives the formal norm quotient G/(1-u)G, where u is the ordinary unit root. Here u=3 mod 5, so the quotient vanishes, and the norm on the common finite reduction group is multiplication by a power of 5, invertible on a group of order 8. The reduction exact sequence then gives surjectivity on all local points.

At all finite places away from 5 the local extension is unramified of degree a power of 5. The formal subgroup is uniquely 5-divisible, so its norms are onto (take a fixed point divided by the degree). The trace on the connected smooth special fiber is onto by Lang's theorem over finite fields: for arithmetic Frobenius Frob and residue extension degree f, solve (Frob^f-1)x=y for a base rational y, then (Frob-1)x is fixed by Frob^f and its trace is y. Lift a preimage through smooth reduction. At bad places the remaining quotient is a component group of order prime to 5: these are additive potentially good reduction and the possible component group orders are at most four. The norm quotient is killed by the local degree and has order prime to 5 after the connected part is removed, hence is zero. At complex places the local extension is trivial. All local norm hypotheses of Section 2 are thus verified for this entire tower.

Put c=v_5(#Sha(E/F)[5^infinity]), finite but unknown. Then
  0 <= sum b_k - log_5 J_n <= c
for every n, with the exact correction the capitulation kernel C_n. The b_k are actual multiplicities of the full Mordell–Weil lattice, not just of the subspace generated by a Heegner class. No claim that c=0, that the derived specialization is primitive, or that its index gives the whole trace lattice. The finite Sha over F and local norm hypotheses, not analytic ranks of higher layers, suffice for the result. In particular no need to evaluate the Heegner heights numerically to derive the exact identity, but the identity does not compute J_n until the multiplicities and kernel are known.

## 4. Research boundary

The missing correction in the real regulator formula has been identified with an actual cohomological arithmetic object, under verified local hypotheses for the fixture. The height-annihilation property of universal norms is classical (see Balakrishnan et al., Shadow line distributions, Math. Comp. 95 (2026), 2539–2557, DOI 10.1090/mcom/4110, abstract; the earlier Shadow lines in the arithmetic of elliptic curves, section 3, discusses the definition and cautions on rank-one statements). We do not apply non-CM hypotheses of shadow-line rank theorems to our CM curve. Nothing here proves that the gluing kernel or its order is a common cross-realization leading term.

The original rank-two analytic converse remains unresolved: even if all the C_n are known, the ordinary Gross–Zagier formulas for nontrivial character projections do not yield the central derivative of the base curve. This is not a new proof of any higher-rank Gross–Zagier theorem. The base complex rank was already certified for this particular fixture.

Handoff: exact lattice sequence and global/local cohomological identification, bounded correction and regulator identity, all-layer local norm criterion for the E_34 fixture. No new numerical experiment, full repository suite, explicit Heegner classes, higher-layer ranks, actual Sha capitulation sizes, or formal proof audit. The Mazur–Rubin norm diagram was actually checked visually; local duality and class field theory are standard inputs, other sources only statement/excerpt level. No originality claim or general BSD proof.
