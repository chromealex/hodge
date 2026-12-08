# BSD — minimal Selmer complex and the anticyclotomic local normal form

Continuation of theory-rank-two-katz-rankin-comparison.md at 1a069294. This note separates the purely algebraic minimal-complex argument from the arithmetic derived-control inputs. It proves that cyclotomic height nondegeneracy alone gives torsion and exact augmentation order three for the minimal complex, and derives an exact normal form on the anticyclotomic line. It does not prove complex rank equality.

## 1. Source scope and rank-independent base calculation

Miquel Calonge Fabregat, arXiv:2611.09192v1, https://arxiv.org/html/2611.09192v1, Hypotheses 5.1, Lemma 5.2 and Theorem 5.5 (proof, section 5.4) were retrieved and read this session. Theorem 5.5 uses Nekovar's derived control (8.10.1), duality and height comparison (11.1.4, 11.3.9). Its published preprint assumptions include complex rank two. We separate out the following independent premises rather than apply the entire theorem under a different H1.

For the original reference see J. Nekovar, Selmer complexes, Asterisque 310 (2006), DOI 10.24033/ast.717, https://smf.emath.fr/publications/complexes-de-selmer . The full original PDF could not be opened by the retrieval tool this session; the cited theorem numbers and their use were checked against the actual proof of Calonge Fabregat, not independently against the whole book. The ordinary Selmer-complex construction and Bockstein comparison are also described by Burns–Kurihara–Sano, On derivatives of Kato's Euler system for elliptic curves, section 5.1, J. Math. Soc. Japan 76 (2024), DOI 10.2969/jmsj/90699069. We retain perfectness, derived control and the precise height/duality identification as standard-theorem inputs to the local lemma, and do not claim a new proof of them.

Take E/Q of algebraic rank two, positive root number, p>=5 split ordinary of good reduction, and an auxiliary imaginary quadratic field F with the Heegner/splitting conditions of the previous notes and quadratic twist of complex analytic rank one. Suppose E has ordinary p-adic order exactly two. Rank-one theory for the twist and the known ordinary CM main conjecture plus the ordinary leading-term theorem for E give rank three over F and finite p-primary Sha over F; see d61dee91 for the precise argument. These conditions do not use complex analytic rank two of E. Retain nondegeneracy of the full cyclotomic height over F explicitly (the rank-one height input for the auxiliary twist has not been independently proved here).

Let V=V_p E, and use the good ordinary Greenberg local condition (connected subrepresentation V^+ and unramified quotient V^- at each v|p). All primes over p split in F, so the unit-root eigenvalue of Frobenius on the quotient at such a place is alpha (or its inverse for the reciprocal convention). It cannot be 1: a root 1 of X^2-a_p X+p would give a_p=1+p, violating Hasse. Hence H^0(F_v,V^-)=0. The ordinary local condition on H^1 at such a good ordinary place is the usual rational finite/Kummer condition (the standard good ordinary local comparison). At each finite place v not dividing p, H^0(F_v,V)=0 because the local elliptic curve has finite p-power torsion; self-duality and local Euler characteristic zero then give H^2(F_v,V)=H^1(F_v,V)=0. The rational unramified local complex there is also acyclic: the Frobenius fixed space on V^I is zero, so Frobenius minus one is invertible. This explains why there is no rational finite-place correction of this kind in the BASE specialization, including at the bad primes. It does not automatically identify all tower-level discrete Selmer conventions.

Under ordinary self-dual Selmer-complex conventions, the extended H^1 equals the usual finite Selmer group when the local H^0 of the ordinary quotient vanishes. The Kummer sequence and finite p-primary Sha identify it with W=E(F) tensor Q_p, of dimension three. H^0 of the Selmer complex vanishes by global torsion-finiteness and H^3 by self-duality; global duality identifies H^2 with W^*. Outside degrees 0 through 3 there is no cohomology under the usual p-odd Selmer-complex construction. This accounts for the required base dimensions without any condition on L''(E,1). The ordinary local comparison and Selmer duality are used as standard facts, not reproved in this note.

## 2. General local algebra lemma

Let k be a characteristic-zero coefficient field, R=k[[X,Y]], m=(X,Y). Suppose a perfect complex C over R satisfies
    H^i(C tensor^L_R k)=0 for i != 1,2,
    dim_k H^1(C tensor^L_R k)=dim_k H^2(C tensor^L_R k)=r.
Then C is represented by [R^r --Phi--> R^r] in degrees 1,2, with every entry of Phi in m. Proof: take a bounded finite-free representative. Any unit entry in a differential can be isolated by invertible elementary row and column operations; the relation d^2=0 makes the resulting identity block a contractible direct summand, removable without changing the derived object. Repeat until all differential entries lie in m. Reduction modulo m then has zero differentials, so the free ranks equal the stated cohomology dimensions. This proves the assertion and does not assume the complex is torsion or start with a two-term representative.

The Bockstein connecting homomorphism for 0 -> m/m^2 -> R/m^2 -> k -> 0 identifies with
    beta: k^r -> k^r tensor m/m^2,
    beta = X B_c + Y B_a,
where Phi is congruent to that expression mod m^2. To see it, lift a vector in degree one to R^r, take its differential modulo m^2, and use the zero reduced differential. The answer is independent of the lift since Phi is in m. This direct proof also shows that the two directional Bocksteins use the SAME source and target bases. Consequently the homogeneous degree-r part of det Phi equals det(X B_c+Y B_a). If B_c is invertible, that homogeneous polynomial is nonzero and the augmentation order of det Phi is exactly r. Since R is a domain, Phi is injective by the adjugate identity. Hence H^1(C)=0 and H^2(C)=coker Phi is torsion, and
    char_R H^2(C) = (det Phi).
Indeed localize at every height-one prime, a DVR, and use the elementary divisors of the square matrix. This proves torsion for the complex, rather than assuming it in this local calculation. It proves torsion for a classical Selmer dual only once the relevant H^2 identification up to characteristic-trivial errors is established.

Apply the lemma with r=3, using perfectness and derived control as separate inputs and the base dimensions of section 1. If Bockstein pairings are the ordinary heights with compatible coordinate logarithms, global duality identifies the target with the dual of W using one fixed isomorphism. In dual bases the two Bockstein matrices are thus the height matrices, up to the coordinate constants and the common convention sign. The invertible change to any other bases multiplies the determinant by one nonzero scalar. After absorbing those coordinate constants, write
    H_c=diag(H,h), H_a=[[0,v],[v^t,0]]
as in fa04de70. The cubic form of the algebraic characteristic generator is proportional to
    h det(H) X^3 - v^t adj(H) v X Y^2.
In particular its order is exactly three when H_c is invertible, regardless of the mixed coefficient. The result is algebraic; transferring it to the analytic series still needs a matching one-sided divisibility and equality argument (d61dee91 and 9debb8f7). No nonzero complex derivative enters this step.

## 3. Anticyclotomic specialization: exact rational local normal form

There is a further consequence that needs only rank two of H_a, not the stronger condition v^t adj(H) v !=0.

Put S=R/(X)=k[[Y]], let Phi_a be Phi reduced modulo X, and assume det(Phi_a)=0 identically and rank_k B_a=2. The determinant vanishing follows, for example, if the algebraic characteristic ideal has already been identified at augmentation with the analytic Rankin ideal whose anticyclotomic restriction is zero; it is an explicit premise here, NOT deduced from a zero cubic coefficient. All entries of Phi_a are divisible by Y, so Phi_a=Y A(Y), with A(0)=B_a. A 2-by-2 minor of A is a unit. Over the DVR S, invertible row and column operations therefore give diag(1,1,d) for A; det(A)=0 implies d=0. Multiplying by Y gives the exact equivalence
    Phi_a ~ diag(Y,Y,0).
In particular, for the derived specialization of C,
    H^1(C tensor^L_R S) is isomorphic to S,
    H^2(C tensor^L_R S) is isomorphic to S direct sum (S/(Y))^2.
This is a statement over the rational augmentation completion, not a claim about integral Lambda modules or absence of integral finite submodules. It is not justified by naively reducing H^2 alone in other settings; here the explicit two-term complex computes derived specialization. In fact since H^1(C)=0, the exact multiplication-by-X sequence identifies H^1 of that specialization with H^2(C)[X], and H^2 with H^2(C)/X H^2(C).

The image of H^1(C tensor^L_R S) in H^1(C tensor^L_R k)=k^3 is exactly ker B_a. Indeed any solution of Phi_a u=0 solves A u=0, so its reduction belongs to ker B_a. The invertible transformations in the diagonal normal form show that the kernel of A has a primitive free generator over S (its reduction is nonzero), hence the image is the entire one-dimensional kernel. The image of the natural map after tensoring H^1 with k is injective as well. If the mixed height vector v is nonzero, ker B_a corresponds by duality to the plus line generated by (v_2,-v_1,0). Thus under these premises the rational local liftable directions are exactly the anticyclotomic height radical, without any condition on its cyclotomic self-height.

This does not identify a primitive INTEGRAL Heegner class, or prove that a specific system is divisible by Y integrally. Nor should the rational augmentation-completed liftable line be automatically called the integral universal-norm lattice: that would require integral control and a comparison with the actual norm-compatible Mordell-Weil system. The Heegner nonvanishing problem and the complex second derivative remain separate.

## 4. Handoff

- Verified the actual preprint's minimal-complex and Bockstein argument, and identified the local non-exceptional ordinary condition at the base. The original full Nekovar PDF was inaccessible; perfection, derived control, local finite-condition comparison and height duality are retained as theorem inputs, not an independently completed audit.
- Proved the general minimal-complex lemma by cancellation of contractible blocks; proved exact order and torsion from invertible cyclotomic Bockstein, and derived the precise rational anticyclotomic normal form and radical-lifting result under the stated determinant and rank assumptions.
- No new synthetic checks: the proofs are algebraic. No full repository suite, external CAS, actual mixed heights, derived classes, or independent computation of the two-variable analytic function.
- Remaining: establish the identification of H^2 with the desired ordinary Selmer dual and the matching global analytic divisibility (including the hypotheses of Hsieh), then use the equality argument at d61dee91. Integral Heegner division and the mixed-height condition are still separate. The real/p-adic zero-transfer is wholly open.
- No general BSD proof, no claim of novelty or priority. Next: examine the integral division problem through the exact specialization sequence, keeping rational local lifts and integral norm-compatible classes distinct.
