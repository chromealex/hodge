# Fixed-slab continuum spectral interface — completeness proved, strict IR estimate still open

Baseline d6057552cde6666c422726a79647f0f8f4835e10, 2026-12-09.
This investigation addresses the dense-core interface explicitly left open in CONTINUUM-REBASE-262.md. Use the actual externally reviewed continuum construction, not a separately postulated full-lattice transfer convergence. We prove that a single fixed bounded interval of strictly positive Euclidean times suffices for the test-word class in the mixed OS Hilbert space, and show how a strict bound on that class would apply to the reconstructed Wightman theory without requiring surjectivity of the published OS isometry. The necessary strict bound is NOT proved. A massless local relativistic example with bounded insertion operators explains why the latter property alone cannot supply it. This is a closure of the specific density/interface question in the combined route, not a closure of the original full lattice spectral-bridge gate.

## 1. Imported construction: precise scope

Primary source: Yang–Mills group, Validation of the OpenAI Yang–Mills construction, 10 November 2026, https://alexisdpc.github.io/yang-mills/references/assessment-1-2026-11-10.pdf ; repository https://github.com/yang-mills-group/YM. We inspected sections 6, 8, 10, and the glossary on printed pp. 26, 33–35, including page images. The assessment explicitly leaves the positive mass gap and uniqueness of the infinite-volume limit open. Its independent OS adapter checks the selected scalar trace hierarchy; it is not a separate verification of all tensor field adapters. We have not rebuilt the Lean development or independently audited the full constructive existence argument.

The external inputs used below are the mixed separated correlations on one selected volume subsequence; the OS Hilbert space defined by the positive-time point-word Gram form and completion; its positive time semigroup E(t)=exp(-t H); the phase decomposition with compact character space Xi and full-support probability nu; continuity in the character for fixed distinct point correlations; and the component OS reconstructions. The glossary for Hierarchy.Character (printed p. 26) supplies an especially useful fact: for a word A in 0<t<s there is a bounded operator B_(s,A) on the mixed OS Hilbert space. On positive-time word vectors it shifts the existing word by s, then places A in the initial slab. The semigroup itself shifts word vectors forward in time. We use this stated action and boundedness, not a uniform operator-norm estimate on B across words or s.

The assessment (printed p. 33) also reports an isometric embedding of the reconstructed Wightman Hilbert space of the selected phase into its OS Hilbert space, preserving the vacuum and intertwining spacetime translations. We will not assume that this embedding is onto. Its real-time translation intertwining is enough for the spectral consequence below. These are imported facts subject to the external construction's review status, not new independent derivations of them.

## 2. A fixed positive-time slab generates the whole mixed OS space

Let H_OS be the mixed space and Psi(A) a positive-time word vector, allowing the empty word Omega. Its inner product with another such vector is the reflected correlation with the appropriate label adjoints and tensor reflection from the construction. All point configurations in a word have distinct Euclidean positions; reflected and unreflected halves have disjoint time support. Their finite span is dense by the OS completion in the stated input.

Fix arbitrary 0<T0<T1<infinity, in the calibrated physical units of PHYSICAL-SCALE-MATCHING.md. Define K to be the closed span of point words with every insertion time strictly between T0 and T1 and with strictly increasing times (allow all finite lengths, all labels and arbitrary spatial positions). Include Omega. The claim is K=H_OS.

Fix a word length n>=1, labels v_i and spatial positions x_i. Write t=(t_1,...,t_n) with 0<t_1<...<t_n, and let Psi(t) be the corresponding word vector, in increasing Euclidean time order. Choose delta>0. For each i let B_i=B_(2delta,A_i), with A_i the single point insertion of label v_i at (delta,x_i). Each is bounded by the imported insertion result. For t_1>delta and t_(i+1)-t_i>2delta the exact word action gives

    Psi(t)= E(t_1-delta) B_1
             E(t_2-t_1-2delta) B_2 ... 
             E(t_n-t_(n-1)-2delta) B_n Omega.             (1)

For n=1 the product is E(t_1-delta) B_1 Omega. The identity follows by composing from right to left: B_i places its own insertion delta after its starting time and shifts every later insertion by 2delta. The intervening semigroup shifts adjust the gaps to the prescribed t differences. Every operator here is bounded at the positive buffers in (1). No product of unbounded point fields at equal times is used.

By nonnegative selfadjoint H, E(z)=exp(-z H) is bounded and norm holomorphic for Re z>0. For example its operator derivative is -H exp(-zH), bounded uniformly on compact subsets of that half-plane by the spectral theorem. Thus the right side of (1) is Hilbert-space-valued holomorphic in the n independent complex variables t_1-delta and t_(i+1)-t_i-2delta in the product of right half-planes.

Suppose eta is orthogonal to K. For a prescribed arbitrary strictly ordered positive tuple t, choose delta so small that t_1>delta and all gaps exceed 2delta, and also 2delta(n-1)<T1-T0. The domain of (1) then contains a nonempty open set of real ordered tuples lying entirely within (T0,T1). The scalar pairing with eta vanishes there. In the independent complex variables it is holomorphic, and vanishes on an open subset of the full-dimensional real slice. The usual one-variable identity theorem applied successively in a real rectangle contained in this subset, followed by holomorphic uniqueness on the connected product domain, shows it vanishes throughout the domain. In particular <eta,Psi(t)>=0 at the prescribed tuple.

Words with distinct spacetime points but ties in their time coordinates are limits of strictly time-ordered words in the OS Hilbert norm. To see this, perturb their times slightly while preserving positive time and distinct positions. Each term in the norm of the difference of the two word vectors is a reflected 2n-point correlation. In that concatenated configuration the two halves are separated by positive time; within each half the points remain distinct. Smoothness of the separated correlations gives continuity of the Gram kernel and hence norm convergence. Permute the fields together with their insertion points to arrange increasing times, using the reported permutation symmetry. Therefore eta annihilates every point word, and by the definition of the mixed OS completion eta=0. This proves

    closure span {Psi(A): T0<t_i<T1, all times distinct}
                  = H_OS.                              (2)

The proof does not assert density of a finite number of fields, a fixed maximal word length, a uniform spatial support ball, or a quantitative bound on coefficients of approximants. Those restrictions would be additional claims.

## 3. Replace point words by exactly the lattice-accessible separated smears

At every point word used in (2), choose small disjoint neighborhoods of the insertion positions whose time intervals are disjoint, ordered and contained in (T0,T1). Choose smooth nonnegative compactly supported unit-integral test functions in these neighborhoods shrinking to the respective points. The resulting product test is separated and has bounded physical support. Its OS vector is the integral of the point-word vectors over the test product. Norm continuity proved from the smooth reflected Gram kernel in section 2 ensures this Hilbert-valued integral exists (or use limits of finite Riemann sums in norm), and it converges to the specified point word as the supports shrink. The same Gram kernel shows that its inner products are exactly the separated smeared correlations. Every such test is one of the classes whose iterated lattice-to-continuum convergence is reported in the external construction.

Consequently finite linear combinations of these ordered compactly supported smooth test words, all in the ONE fixed positive-time slab, are dense in H_OS. Let this linear class be D_slab, including Omega. Neither Euclidean contact distributions nor a density claim for arbitrary unsmeared coincident local products is needed. The fixed slab is a restriction on the support of the initial test word, not on the time translation used in its reflected correlation.

## 4. Application to the entire reconstructed physical spectrum

Fix tau>0. For F in D_slab let C_F(t) be its uncentered mixed reflected covariance, and D_F(t)=C_F(t)-C_F(t+tau) as in the rebase. Write A=E(tau), a positive contraction. The target is now the SINGLE fixed-slab form inequality

    D_F(tau)<=rho D_F(0) for all F in D_slab, rho<1.     (IR-slab)

It is NOT proved. But its spectral implication is now unconditional given the imported construction and IR-slab, without an extra unverified core hypothesis. Indeed on the word vector the inequality reads

    <Psi(F),(A-rho I)(I-A) Psi(F)> <= 0.

The polynomial in A is a bounded selfadjoint operator. Density of the linear class in (2)-(3) extends the form inequality to every vector of H_OS. The polynomial is strictly positive on (rho,1), so the spectral projection of A onto (rho,1) is zero. By spectral mapping, spec(H_OS) has no energy in (0,-log(rho)/tau). This proof requires no time shifts of the initial tests outside the chosen slab. It does not remove a zero-energy multiplicity in the mixed space.

Here is the exact passage to phases, avoiding an assumption that all smeared phase Gram kernels are jointly continuous in position and phase. Use finite combinations F of arbitrary positive-time distinct point words, with no slab restriction. For these the mixed and phase scalar measures of exp(-tau H) have identical barycenter moments: C_F(k tau)=int C_(xi,F)(k tau) dnu(xi) by the reported phase correlation identity. Norm squared C_(xi,F)(0) is continuous and bounded on compact Xi because it is a finite sum of separated point correlations. Every moment is continuous for the same reason. For a continuous nonnegative scalar function chi supported in (rho,1), approximate it uniformly on [0,1] by polynomials. The uniform error in phase matrix elements is at most the uniform polynomial error times the bounded phase norm squared. Thus the phase matrix element of chi(exp(-tau H_xi)) is continuous and its phase average equals the mixed matrix element. The latter is zero by the mixed spectral exclusion. Full support of nu makes this nonnegative continuous matrix element zero for EVERY phase. Take an increasing family of continuous functions exhausting the interval to conclude the vanishing spectral projection on the given point vectors. Point-word spans are dense in the component OS completion, so this spectral projection vanishes in every such component.

For the selected phase's reconstructed Wightman Hilbert space, the reported isometry intertwines the real-time translation unitary groups. Its range is closed and invariant under both signs of real time, hence reducing for the selfadjoint OS Hamiltonian. By the spectral theorem (or uniqueness of the scalar spectral measures from their unitary Fourier transforms), every spectral measure of a Wightman vector is identical to that of its embedded OS vector. The exclusion of (0,-log(rho)/tau) therefore holds for the entire reconstructed Wightman Hamiltonian, not just for a selected scalar field sector. No surjectivity of the isometry is needed. In a component Wightman theory with the reported forward-cone spectrum and uniqueness of the translation-invariant vacuum, any vector at energy zero has momentum zero, and hence is the vacuum. This gives the usual gap statement above the vacuum, conditional on IR-slab.

Thus the core-to-reconstructed-spectrum interface left open in the rebase is settled on the stated external inputs. It does not establish a uniform physical lattice spectral gap, and does not close the old Stage206 spectral-bridge gate, which is an all-state estimate on the ORIGINAL lattice operator at bounded physical time. It is also not a new proof of the underlying external construction.

## 5. Direct attempt to use the bounded insertion operators as an infrared estimate

We considered whether the existence of bounded B_(s,A), combined with the nonnegative semigroup, could force the strict coefficient rho<1 in IR-slab. It cannot follow from these properties alone. The following explicit local, relativistic, gapless free-field example satisfies the same bounded insertion property. This is a control for the attempted functional-analytic inference, NOT a Yang–Mills model and not a counterexample to its construction.

Consider the massless real scalar free field in 3+1 dimensions on symmetric Fock space over L2(R^3,dp). Its energy H=dGamma(omega), omega(p)=|p|, has unique zero-energy vacuum and arbitrarily small positive one-particle energies. Use the usual field distribution at a spatial point at time zero with creation and annihilation coefficient h_x(p)=(2pi)^(-3/2) (2 omega(p))^(-1/2) exp(-i p dot x), with the corresponding adjoint convention. For a,b>0 we show e^(-aH) phi(0,x) e^(-bH) is bounded, in the sense of extension from the finite-particle momentum-test core.

For square-integrable g with g/sqrt(omega) square-integrable, the canonical Fock estimates are

    ||a(g) psi|| <= ||g/sqrt(omega)|| ||H^(1/2) psi||,
    ||a^*(g) psi||^2 = ||a(g) psi||^2+||g||^2 ||psi||^2.

The first follows on each particle sector by Cauchy-Schwarz in the annihilated momentum with weights omega and 1/omega, then summing the sector energy norms; the second is the canonical commutation relation, extended by continuity on its domain. In particular a^*(g) e^(-cH) is bounded for c>0, using sup_(E>=0) sqrt(E) exp(-cE)<infinity.

Introduce momentum cutoffs in h_x initially. Move the left damping past the creation operator and the right damping past the annihilation operator:

    e^(-aH) a^*(h_x) e^(-bH)
         = a^*(e^(-a omega) h_x) e^(-(a+b)H),
    e^(-aH) a(h_x) e^(-bH)
         = e^(-(a+b)H) a(e^(-b omega) h_x).

The second is bounded by taking the adjoint of the analogous creation expression. For c>0, both e^(-c omega) h_x and e^(-c omega) h_x/sqrt(omega) are in L2(R^3). At low momentum their squared radial integrals behave respectively as p dp and dp; the exponential controls high momentum. The cutoffs can therefore be removed in operator norm by the displayed estimates. This proves boundedness of the buffered point insertion for the massless scalar field without an infrared cutoff.

For any finite word A with distinct ordered times 0<t_1<...<t_n<s, the associated slab operator is the product of free Euclidean-time buffers and point fields,
    e^(-t_1 H) phi(0,x_1)
       e^(-(t_2-t_1)H) phi(0,x_2) ... 
       phi(0,x_n) e^(-(s-t_n)H).
Split every positive intervening buffer into two positive pieces. The operator is a finite product of the bounded single-insertion expressions just established; the usual Fock vacuum correlation formula yields the stated OS word action. The case n=0 is E(s). This example concerns strictly time-ordered insertions; no claim about coincident time point products is necessary for the density argument. It satisfies locality, positive energy and a unique vacuum by the free scalar construction. Yet its spectrum touches zero in the nonvacuum subspace. By the density proof above (using these buffered insertions), IR-slab cannot hold in it for any rho<1. The proof of section 4 would otherwise contradict the explicit one-particle spectrum. Thus mere insertion boundedness is not a new independent damping mechanism. A bound that distinguishes the actual non-Abelian Wilson continuum correlations from this control is required.

## 6. Status and next acceptance

The new combined-route result is (2)-(4): the separated test class in a fixed positive-time slab is sufficient for the full OS and Wightman spectral implication; an auxiliary dense-core assumption and surjectivity question are unnecessary. This is a standard spectral-analytic style argument applied to the specific stated bounded insertion and reconstruction facts; no originality or formal proof claim. The free control of section 5 explicitly rules out the inference from bounded insertion operators alone to a strict IR coefficient. No strict IR inequality for the actual Yang–Mills family, quantitative lower spectral edge, lattice cube inequality, or weak-coupling pressure bound has been obtained.

The next meaningful acceptance target remains an estimate giving rho<1 on the whole indicated linear test class, with genuinely interacting input. Do not iterate density or equivalent criteria as proof progress. The original Stage206 six-gate ledger and original-proof dossier remain unchanged. No new numbered stage, independent proof review, numerical tests, or Lean verification. External continuum results and the mass-independent calibration are retained with their stated provenance and limitations.
