# PROOF-20 — certified seven-primary conclusion and projective power descent

## Scope and external computation

The proof of the signature (3,4,13) is not complete. Continue PROOF-15–19 for a primitive signed solution U^4+V^3=W^13, U>0, V,W nonzero, and the four target/twist pairs of PROOF-08. All results about such a solution rely on the published modular reduction cited there and its previous necessary-condition refinements.

The user ran proof_class16.gp on the Mac Studio, with the stack maximum set at GP startup and beal_full=0, one process per target. The successful output (without shell job-control lines) is preserved in results/class20-mac.log. The reported provisional class numbers are 2,1,1, cyclic invariants [2],[],[], and each run reported CLASS_GROUP_QUOTIENT_CERTIFIED 1, CL7_TRIVIAL_UNCONDITIONAL 1, END_TARGET and FINISHED COMPUTATION. The log-consistency verifier checks all markers and the provisional cyclic group orders, and rejects three damaged examples. This is a check of the user-supplied execution record, not an independent rerun of PARI/GP or a portable formal proof certificate. The exact GP version was not supplied.

By the official PARI documentation for bnfcertify(B,1),
https://pari.math.u-bordeaux.fr/dochtml/ref/General_number_fields.html ,
success certifies that the true class group is a quotient of the computed group. Thus h(K_a) divides 2, and h(K_b)=h(K_c)=1. In particular Cl(K)[7]=0 for every target, unconditionally with respect to GRH. We do NOT infer that h(K_a)=2 exactly from this quotient-only certificate. Full unit lattice certification is not needed because PROOF-19 already certifies a basis modulo seventh powers.

The PROOF-19 exact sequence and local-character intersection now classify all possible classes of gamma in V_7 for this descent: seven for 864a1, one for 864b1, one for 864c1. The singular branch of 864c1 at 7 is excluded. In particular gcd(U V W,7)=1 by PROOF-17–19. No entire target/twist pair is excluded.

## 1. Collapse the seven classes of the first model projectively

The exact product certificate of PROOF-19 defines its first unit as
epsilon_1 = a_2 * a_4^(-28) * a_5^14,
where the subscripts are zero-based element indices in results/units19-certificate.json. Since a_2=13 is rational, this gives the exact identity
epsilon_1=13*(a_5/a_4^2)^14.

For all targets let alpha=W(u-1)/(v-1), with (alpha)=a^14 and Norm(alpha)=W^14 as in PROOF-15. From PROOF-16, PROOF-19 and the class group conclusion,
alpha = 2^7 epsilon_1^(2c) eta_0^14, c in {0,...,6}, for 864a1,
and alpha = eta_0^14 for 864b1 or 864c1.
Absorbing (a_5/a_4^2)^(2c) into eta_0 in the first case, there is eta in K* such that
alpha=kappa eta^14,
where kappa=2^7*13^(2c) in the first field and kappa=1 in the other two.
The norm identity gives W=s*kappa*Norm(eta) for s in {+1,-1}.
Consequently
u-1 = (v-1)*eta^14/(s*Norm(eta)).
The rational coefficient kappa cancels. All seven branches of 864a1 can therefore be examined together in a projective system, with the corresponding norm compatibility checked afterward. Rational rescaling of eta does not change this expression.

## 2. Primitive integral coordinates and the exact norm constraint

Let zeta be the primitive integral representative of the rational projective line [eta], unique up to sign in a fixed maximal-order Z-basis. For 864b1 and 864c1, eta is already integral: (eta)=a, and a has at most one degree-one unramified prime over each p dividing W (PROOF-15), with all other primes over that p absent. There is no rational prime dividing eta in O_K, so its coordinates are primitive. Norm(eta) has absolute value |W|.

For 864a1, use (alpha)=a^14 and gcd(W,2*13)=1. At each prime Q over 2 we have ord_Q(eta)=-e_Q(2)/2, an integer by PROOF-16. At the unique prime Q over 13, with e=14 and f=1, we have ord_Q(eta)=-2c. At all other primes the valuation is that of a. Put d=0 if c=0 and d=1 otherwise; then zeta=2*13^d*eta is integral. At primes over 2 its valuations are e_Q(2)/2<e_Q(2); at the unique prime over 13 its valuation is 14d-2c in {0,2,4,6,8,10,12}. At other rational primes the same primitivity argument as above applies. Hence zeta is primitive. Its norm satisfies
W = s*Norm(zeta)/D,
D=2^7*13^(14d-2c), so D ranges over 2^7*13^(2k), k=0,...,6.
In particular ord_2 |Norm(zeta)|=7 and ord_13 |Norm(zeta)| is one of 0,2,...,12. This norm rule retains all seven branches; it is not an exclusion of any of them.

Thus each genuine solution supplies a primitive integral vector of fourteen coordinates, with D=1 for the last two fields or the above seven possibilities for the first, and with W=s Norm(zeta)/D. All these statements are exact, without a height bound.

## 3. Three explicit homogeneous rational-point systems

For one target fix f_j(X)=P(X)R(X)^3-j(X-1) as in PROOF-12, and K=Q(v), f_j0(v)=0. Let
T_k=Tr_K/Q((v-1)^k), z=(v-1) zeta^14, N=Norm_K/Q(zeta).
The identity f_j(1+X)=f_j0(1+X)-(j-j0)X shows that the first twelve Newton sums are independent of j and that the constant coefficient is 13. In particular T_1=-26 and T_2=26.

For a genuine solution u-1=z/(sN), its trace powers obey
Tr(z^k)=(sN)^k T_k for 1<=k<=12.
Conversely eliminate the sign by putting L=Tr(z), B=-L/26. The twelve homogeneous equations in the fourteen coordinates of zeta are
L^2=26^2 N^2,
26^k Tr(z^k)=(-L)^k T_k for 2<=k<=12.
They have degrees 28,28,42,...,168. This gives one system per field in projective 13-space over Q. Use only nonzero rational projective points. Since K is a field, N is nonzero at such a point, and the first equation gives B=sN with s=+/-1. The norm of z is 13 N^14, so Norm(z/B)=13. Newton's identities fix coefficients of degrees 13 down to 2 of the characteristic polynomial of z/B; the constant is also fixed. The remaining linear coefficient defines
j=j0+(Tr(z^13)/B^13-T_13)/13.
The characteristic polynomial of z/B is precisely f_j(1+X). Thus u=1+z/B is a root of f_j in K. This converse is an exact characterization of the projective power-descent system, NOT a claim that arbitrary points satisfy the full symplectic modular-curve condition.

To decide whether a point produces an original primitive solution, take its primitive integral representative, use W=B/D with the allowed D and the valuation/norm rules above, and check that W is a nonzero signed integer, W^13*j/1728 is an exact signed nonzero integer cube, W^13*(1-j/1728) an exact positive integer fourth power, and the reconstructed U,V,W are pairwise coprime. Alternatively use the rational decoder of PROOF-09 and compare its W with B/D. These tests are exact and sufficient for an original primitive signed equality, because the two powers sum to W^13. Every primitive solution is covered by the preceding necessary descent, so excluding all passing points suffices to prove the signature. The system can contain additional points which fail these tests. No rational-point completeness result is asserted.

## 4. Primitivity of the fields and injectivity of the j-map

The degree-14 field polynomials are irreducible by exact Rabin tests at p=5,7,31 respectively. The new certificate verifies a squarefree reduction of factor degrees [1,13] at p=17,29,29 respectively: the single roots are 10,11,20, and the quotients of degree 13 pass the Rabin irreducibility test. These good primes do not divide the power-basis discriminants from PROOF-12. Thus the transitive Galois group of the normal closure in its action on fourteen roots contains a 13-cycle.

A nontrivial block system on fourteen letters would have blocks of size 2 or 7. A permutation of order 13 must act trivially on the set of blocks and inside each block, a contradiction. The action is primitive, so K has no proper intermediate field over Q. Also the centralizer of the transitive action in the symmetric group is trivial: an element commuting with the 13-cycle must fix its unique fixed letter, then commuting with the transitive group forces it to fix every letter. Since field automorphisms induce permutations commuting with the Galois action on embeddings, Aut_Q(K)=1.

If rho in K* satisfies rho^14 in Q*, then rho is rational. Indeed otherwise it generates K by primitivity, and its normal closure is the splitting field of X^14-rho^14 (the minimal polynomial has degree 14). Its degree divides 14*phi(14)=84 by adjoining a radical and the fourteenth roots of unity; this contradicts the existence of an element of order 13.

On the system of Section 3, u-1 cannot be rational, since its first two traces would then satisfy T_1^2=14 T_2, whereas 676 != 364. Therefore u generates K, f_j is irreducible, and in particular j is not 0 or 1728 (both polynomials are reducible by the identities of PROOF-12 and PROOF-16).

If two rational projective points give the same j, their u values are roots of the same degree-14 irreducible polynomial and generate K. The corresponding Q-automorphism of K must be the identity, so the two u values coincide. The power formulas imply that the quotient of their zeta representatives has a rational fourteenth power, hence is rational. The projective points coincide. This proves injectivity of the j-map on the rational points of each of the three systems, not a bound on the number of rational j-values.

In particular the rational projective line represented by zeta=1 gives j=j0 and is the unique rational point over that j. The three j0 values were rejected by the exact arithmetic decoder in PROOF-09. Thus any actual counterexample in this signature must come from a different rational projective point of a system. The known target-point fiber is now exactly classified for this descent.

## 5. Executed tests and limits

The JavaScript certificate generator reads the Stage 12 polynomials and independently verifies six Rabin irreducibility certificates (three degree-14 fields and three degree-13 quotients), all factor reconstructions, fixed moments and norm. Exact BigInt polynomial arithmetic, Newton sums, integer multiplication matrices and fraction-free Bareiss determinants were used. Characteristic polynomials were compared with direct determinant evaluations at 15 distinct integers for four controls per field (180 checks); 168 trace checks and 30 projective controls passed. The scalar controls all give the reference j for sign +, and fail sign -. The nonrational controls tested do not satisfy the system. These are implementation checks, not a finite classification of rational points. The executed function is the one committed in proof-projective20.mjs; the Node CLI itself was not executed in this session.

Class-group log consistency, class support and the exact first-unit rational factor were independently checked from committed Stage 19 certificates. Three corrupted log controls were rejected. The GP computations were performed by the user, not rerun by this session. No new class-group assumption is required beyond accepting the supplied certified execution record and the correctness of PARI/GP. No formal Lean proof or external peer review.

Remaining: classify rational points of the three homogeneous systems, or derive a global obstruction using their special structure plus the norm/decoder conditions. All four target/twist pairs remain open. No claim that nine unit classes are nine possible solutions, nor that the Beal conjecture or even the signature is proved.
