# PROOF-AR12 — Radical defect and quantitative near-equality saturation

## 1. Exact radical identity (elementary background)

Let X=A^p,Y=B^q,Z=C^r=X+Y be a hypothetical primitive Beal triple, with positive bases, H=Z, theta=X/H, sigma=1/p+1/q+1/r, and R=rad(XYZ). Put E=ABC/rad(ABC). Then exactly
 R=H^sigma * theta^(1/p)*(1-theta)^(1/q)/E.
Equivalently log(H/R)=(1-sigma)log H -(1/p)log theta -(1/q)log(1-theta)+log E.
The maximum of theta^(1/p)*(1-theta)^(1/q) on (0,1) occurs at theta=q/(p+q), by differentiation. Consequently R <= H^sigma * (q/(p+q))^(1/p)*(p/(p+q))^(1/q). This is an upper bound on the radical, not an upper bound on height. The identity and maximum are elementary and not submitted as original. An abc-type lower bound on R or upper bound on H would require an additional theorem. Even standard abc finiteness does not establish emptiness.

The following result tests whether a stronger radical exponent can follow from all three global power conditions together with approximate addition and prescribed finite local conditions. It is an obstruction theorem, not an exclusion of a Beal signature.

## 2. Quantitative near-equality saturation: statement

Fix p,q,r>=3, write e=(p,q,r), alpha_i=1/e_i, sigma=sum alpha_i, fix 0<theta<1 and 0<eta<min(alpha_i)/2. Fix any finite set T of rational primes, at each of which a primitive local solution with three nonzero roots in Z_l and any finite precision may be prescribed. Here primitive means no prime divides two roots; this follows from at least one root being a unit in the local equation. If no data are supplied, a local solution exists at every l by taking a=l^h,b=1 and applying Hensel at 1 to c^r=1+l^(ph) for sufficiently large h.

Then for every sufficiently large real H there is a family of at least c H^(sigma-3eta) distinct positive integer triples of pairwise coprime bases (A,B,C), all >1, with exact powers X=A^p,Y=B^q,Z=C^r, and:
- X/H=theta+O(H^-eta), Y/H=1-theta+O(H^-eta), Z/H=1+O(H^-eta);
- 0<|X+Y-Z|=O(H^(1-eta)), and the difference is divisible by all prescribed finite local precision moduli;
- R=rad(XYZ)=(K+O(H^-eta))*H^sigma, where K>0 is fixed;
- all repeated prime factors of the bases are confined to the fixed set T, with fixed valuations.
The constants may depend on all fixed data. In particular with squarefree local roots (valuations <=1), all three bases can be squarefree and K=theta^(1/p)*(1-theta)^(1/q). The conclusion is also possible when T is empty. No assertion about exact equality X+Y=Z, growing sets T, or unbounded prescribed precision is made. Indeed exact equality is deliberately excluded.

## 3. Fixed local factors and CRT

Write the prescribed roots as a_{i,l}, and v_{i,l}=v_l(a_{i,l}), finite because roots are nonzero. Put f_i=product_{l in T} l^(v_{i,l}). The f_i are pairwise coprime by local primitivity. Write A_i=f_i U_i. For each l in T, a_{i,l}/f_i is an l-adic unit (division is in Q_l); require U_i in the corresponding unit residue class modulo l^h_l with h_l at least the requested precision and at least 1. Increase h_l if needed to ensure the desired precision of the equation. Then A_i approximate the specified roots and their l-valuations equal v_{i,l}. Choose a fresh prime s outside T and require A_i=1 mod s, equivalently U_i=f_i^(-1) mod s. Consequently X+Y-Z=1 mod s, excluding exact equality. By CRT these conditions define unit residue classes U_i=u_i mod M, M=s*product_{l in T} l^h_l. In particular each U_i is coprime to every f_j. It remains to select pairwise coprime squarefree U_i in suitable short intervals.

## 4. Squarefree, pairwise coprime triples in anisotropic intervals

Let U_i range over intervals I_i=[c_i H^alpha_i,c_i H^alpha_i+L_i] where c_i>0 fixed and L_i=H^(alpha_i-eta). Restrict to the unit residue classes mod fixed M from section 3. We show the number of triples with all U_i squarefree and pairwise coprime is asymptotic to
 (L_1 L_2 L_3)/M^3 * product_{l prime, l not dividing M} lambda_l,
 lambda_l=(1-1/l)^3*(1+3/l).
The local factor is the probability that none of three independent residues modulo l^2 is divisible by l, or exactly one is divisible by l but not by l^2. The two disjoint possibilities give (1-1/l)^3+3(1/l-1/l^2)(1-1/l)^2. In particular lambda_l=1-O(l^-2)>0, and the infinite product converges to a positive number.

For a fixed cutoff J, impose these conditions at all primes <=J not dividing M. CRT and interval residue counts L_i/modulus+O(1) give the asymptotic with the finite product as H->infinity. We show the proportion of remaining bad triples has limsup O_M(1/J) relative to L_1 L_2 L_3, uniformly as J increases after taking H large.

For a square divisor l^2 of U_i with l>J, l=O(H^(alpha_i/2)), the count in I_i is at most L_i/l^2+2, ignoring the progression. After multiplying by counts of the other two intervals and normalizing, the union bound is
 O( sum_{n>J} n^-2 + H^(alpha_i/2)/L_i )
 = O(1/J + H^(eta-alpha_i/2)).
This tends to O(1/J) because eta<alpha_i/2.

For a common prime l>J of U_i,U_j, l<=O(H^min(alpha_i,alpha_j)). The pair count is at most (L_i/l+2)(L_j/l+2). Summing over all integers in this range rather than just primes, and normalizing by L_i L_j, gives
 O(1/J + log H*(1/L_i+1/L_j) + H^min(alpha_i,alpha_j)/(L_i L_j)).
The last exponent is 2eta-max(alpha_i,alpha_j)<0. Again the limsup is O(1/J). Sum over the three individual square-divisor conditions and the three pairs. Because M is fixed, the same tail bound is valid relative to the progression count L_1 L_2 L_3/M^3 with a constant depending on M. The finite product tends to the positive infinite product. Squeezing the full count between the truncated count and that count minus the union bound, and then sending J to infinity, proves the claimed asymptotic. This proof uses only elementary CRT and estimates on integer sums, not a prime distribution theorem. It does not claim uniformity in M.

## 5. Real near-equality and exact radical saturation

Choose c_1=theta^(1/p)/f_1, c_2=(1-theta)^(1/q)/f_2, c_3=1/f_3 in section 4. Every counted triple satisfies A_i/H^alpha_i=f_i c_i+O(H^-eta). By binomial expansion (fixed exponents) X/H=theta+O(H^-eta), Y/H=1-theta+O(H^-eta), Z/H=1+O(H^-eta). Summing gives the claimed error, nonzero by the fresh prime. Pairwise coprimality follows from that of the f_i, the squarefree U_i and their being units mod M. Moreover E=product_i f_i/rad(f_i) is constant, since the U_i are squarefree and coprime to all f_j. Thus
 R=ABC/E=(theta^(1/p)*(1-theta)^(1/q)/E+O(H^-eta))*H^sigma.
The asymptotic of section 4 supplies a positive multiple of H^(sigma-3eta) triples, all distinct because the bases are positive and fixed exponents define injective power maps. This completes the theorem.

In particular no bound R=O(H^(sigma-epsilon)) with epsilon>0 fixed holds on this larger class, even with arbitrarily chosen finite local precision, exact global powers for ALL three terms, and a polynomially small relative additive defect. Unlike AR11, the third term is now a global exact power; what has been relaxed is the exact additive equality. It is crucial not to confuse this theorem with the corresponding assertion for true solutions. It does not contradict abc, whose hypothesis is EXACT addition. It shows that any successful stronger radical exponent must use a genuinely stronger consequence of exact addition, not just fixed local conditions, approximate balance, and the power conditions. The gap to exact equality is still potentially large in absolute value. No claim is made for error O(1) or for error <1.

## 6. Literature and scope

Screened 2026-12-09: generalized Fermat near solutions squarefree bases radical almost solutions; pairwise coprime squarefree tuples in short intervals; Beal abc quality bound. Related literature: Ratcliffe and Grechuk, Generalized Fermat equation: A survey of solved cases, Expositiones Mathematicae 43 (2025), 125688, DOI 10.1016/j.exmath.2025.125688; Laszlo Toth, On the Asymptotic Density of k-tuples of Positive Integers with Pairwise Non-Coprime Components, JIS 27 (2024), Article 24.8.5, https://cs.uwaterloo.ca/journals/JIS/VOL27/Toth/toth27.html ; classical squarefree count https://mathworld.wolfram.com/Squarefree.html. The fixed-modulus squarefree and coprimality ingredients are classical. The specific quantitative near-equality saturation combining all three global powers, arbitrary prescribed finite local neighborhoods, and the sharp radical exponent is recorded as a candidate, PRIORITY UNRESOLVED. This preliminary search does not establish novelty. No independent review.

No new unconditional Beal signature solved, no universal contradiction, no proof of Beal. Mac BNF untouched. The exact radical identity is not proposed as new; the near-equality limitation is the research contribution. Reproduce node beal-search/verifyAR12.mjs. Tests are finite exact regressions, not proofs of asymptotic behavior.
