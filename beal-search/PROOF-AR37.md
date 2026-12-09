# PROOF-AR37 — Local unit-class obstruction modulo q² in the pure subfield

## 1. General local criterion

Retain AR36: A^p+B^q=2^r, distinct odd primes p,q, coprime odd A,B>1, p not dividing r, and p not dividing B. Write F=Q(t), t=2^(1/p), alpha=t^r-A. If q does not divide h(F), then (alpha)=I^q in F implies alpha=epsilon*beta^q with integral beta and a unit epsilon. Fix generators epsilon_i of the free unit group. Signs are qth powers, so the possible classes of epsilon are indexed by exponents e_i in {0,...,q-1}. The zero vector is impossible: if alpha were a qth power in F, every conjugate in L would be a qth power, contradicting AR36's ratio obstruction. This is the actual unit obstruction, not just a dimension count.

For any number field F and odd q, work in O_F/q²O_F. A qth power in this ring depends only on the base modulo qO_F, since (x+qy)^q=x^q mod q² by binomial expansion. Hence the necessary congruence alpha=prod epsilon_i^e_i * beta^q mod q² can be tested using only q^[F:Q] bases, including nonunits. If t is a unit modulo q² (as here since t^p=2), its multiplicative order is finite. Thus every residue class of r modulo that order and of A modulo q² can be tested. The order is divisible by p when p=3 in the fixtures below; in general use lcm(order,p) to preserve p not dividing r. The resulting exclusions hold for unbounded A,B,r. They are necessary only, and surviving residues are not actual solutions.

There is an equivalent linear criterion when q is unramified in F and alpha is a local unit at q. Let d be the lcm of residue degrees of primes above q, E=q^d-1, and for a unit x modulo q² define Lambda(x)=(x^E-1)/q mod q. The quotient is well-defined because x^E=1 mod q. It is an additive homomorphism on multiplicative units. The kernel consists exactly of qth powers of units modulo q²: reduction modulo q has group of order prime to q, while the kernel of reduction modulo q is 1+qO, of exponent q; on that kernel the map Lambda is multiplication by E mod q, invertible. More explicitly, lift the unique qth root of the reduced x, divide x by its qth power, and then use the injectivity on 1+qO. Consequently the equality implies Lambda(alpha)=sum e_i Lambda(epsilon_i). This is an exact test of the LOCAL congruence, not a global q-power criterion. For nonunits use the finite-ring power test instead. For q not dividing B the norm of alpha is B^q, so alpha is a unit at q. The discriminant of X^p-2 has support in {2,p}, so distinct odd q is unramified here.

## 2. Concrete cubic field, no class-number assumption

Take p=3, t=2^(1/3), q>=5 prime, 3 not dividing r. AR36's elementary Wieferich criterion excludes 3|B, since 2² is not 1 mod9. The known field facts are O_F=Z[t], h(F)=1, and O_F^*={±(t-1)^j:j in Z}. See LMFDB field 3.1.108.1 and the explicit fundamental-unit proof in OpenMaths Dirichlet unit theorem. Therefore every hypothetical solution has
 t^r-A=(t-1)^e * beta^q, beta in Z[t], 1<=e<=q-1.
The zero exponent is excluded by AR36, not by an assumption that all units are powers. For r divisible by 3 this argument is not used; AR33 covers that branch with p=3.

For q in {5,7,11,13}, put R_q=(Z/q²Z)[T]/(T³-2), epsilon=T-1. Let P_q={b^q:b=c0+c1*T+c2*T², 0<=c_i<q}. By section 1 this is precisely the set of all qth powers modulo q², including nonunits. Form S_q=union_{e=1}^{q-1} epsilon^e P_q. Also form the rational qth-power residue set D_q={b^q mod q²:0<=b<q}. Every actual solution satisfies BOTH
 2^r-A³ in D_q,
 T^r-A in S_q.
We check all residues r=1,...,ord(T) excluding multiples of 3, and A=0,...,q²-1. This is an exact finite proof of the exclusions below. All ring products reduce T³=2 and coefficients modulo q². No search in an unbounded interval of integers A or r. The verified period of T in R_q is respectively 60,63,330,468. The verifier obtains it by sequential multiplication and confirms first return to 1. Since T³=2, the same period works for 2^r. Each period is a multiple of 3.

Results (counts of residue PAIRS (r,A), not of actual integer solutions):
 q=5: scalar admits 200; nonzero unit exponents admit 40; 16 further pairs admit only e=0; 40 scalar-admitted pairs with q|B, none survive; forbidden r mod15 are 2,7,11,14.
 q=7: scalar admits 294; nonzero unit exponents admit 30; 6 further pairs admit only e=0; scalar test already excludes q|B; forbidden r mod21 are 2,8,10,13,16,17.
 q=11: scalar admits 2420; nonzero unit exponents admit 340; 80 further pairs admit only e=0; 220 scalar-admitted pairs with q|B, none survive; forbidden r mod33 is 25.
 q=13: scalar admits 4056; nonzero unit exponents admit 504; 96 further pairs admit only e=0; scalar test already excludes q|B; forbidden r mod39 are 5,10.

In particular for q=5 and q=11, the unit obstruction proves q does not divide B even in the nonunit-at-q subcase not handled by Lambda. The tested forbidden r classes are valid without assuming q not dividing B. For q=7 and q=13 the corresponding B divisibility restriction is already elementary from cubes mod q. No unrestricted signature solved. The scalar counts are before imposing e!=0 and may contain both possible e=0 and nonzero e; zeroOnly counts are exclusive. To check periodic compression, the verifier compares the boolean forbidden predicate for every representative of the full period with its residue modulo the smaller stated period.

For unit pairs an independent implementation of Lambda with E=q^6-1 (all residue degrees divide 6) matches the full residue-ring test, including the precise admissible exponent mask, not just a yes/no count. It also checks the homomorphism property on units. Thus local saturation is explicitly checked; it is not assumed that global units occupy the whole local unit quotient. This provides a concrete arithmetic filter on epsilon in AR36, not a contradiction for every epsilon and every possible r.

## 3. Provenance and limitations

Known field data verified on 2026-12-09: https://www.lmfdb.org/NumberField/3.1.108.1 (degree 3, discriminant -108, integral basis, class number 1, unit t-1); https://openmaths.org/courses/NT-ANT/dirichlets-unit-theorem.html (proof of fundamental unit). Generalized Fermat background: Ratcliffe and Grechuk, Expositiones Mathematicae 43 (2025), 125688, DOI 10.1016/j.exmath.2025.125688 (abstract). Elementary ring reduction and Fermat quotient are classical. The combined application of the nonzero unit-class restriction from AR36 and exhaustive local q² certificate is recorded as PRIORITY UNRESOLVED; preliminary literature searches do not establish that the specific residue exclusions are new. No independent review, no exhaustive prior-art audit, no claim of previously unsolved signatures.

This is a local obstruction enhanced by the global nonpower result of AR36. It does NOT prove that every residue is forbidden or that the remaining global unit equation is impossible. It also does not bound q or r uniformly, nor cover general p without field/unit data. No proof of Beal. No further work on the user's BNF process or disk.

Reproduce node beal-search/verifyAR37.mjs. Exact BigInt enumeration in JS as stored, plus independent Fermat quotient comparison. No separate Node/CAS run. No hypothetical solutions are represented by these synthetic residues.
