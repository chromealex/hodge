# HODGE — stages 75–76: proof-first audit and one Chow projector for the noninvariant motive

Base: 493e45872161391513ed27322088955c8d0738a5.
Research policy: prove a stated lemma, identify its precise assumptions, and use finite computations only to verify exact discrete or symbolic identities. Do not select conclusions by desired outcome. No new period or height search in this stage. No claim of a proof of the general Hodge conjecture.

## 1. Dependency audit

The target for a smooth complex projective fourfold X is algebraicity of all rational classes in H^4(X,Q) of type (2,2). On the smooth sextic Dwork pencil, the ambient middle class is algebraic; the rational diagonal averaging projector splits the primitive cohomology into a noninvariant piece and the rank-five invariant piece V.

The two geometric quotient arguments in docs/parity-hesse.md and docs/chow-k3.md are the relevant constructive inputs for the noninvariant part. They use torsion translations on relative genus-one curves and Voisin's theorem on symplectic involutions of projective K3 surfaces, respectively. Their key conclusion is a Chow identity on a dense open, not merely a numerical estimate. The generic-point descent argument in the K3 route uses a countable algebraically closed field of definition, then rational injectivity for Chow groups under extension. This avoids an invalid embedding C(Y) into C over C. The source and target boundary factorization uses only algebraic correspondences and the Lefschetz (1,1) theorem in dimension at most three, together with hard Lefschetz. These arguments have been inspected for this stage; a full independent referee audit of all preceding work has not been performed.

The invariant-block two-prime determinant argument of docs/invariant-block.md concerns potential Galois invariants and therefore algebraic cycles. Its core linear algebra is sound as an implication: on the orthogonal complement of a simple Frobenius root of unity line, the skew-symmetric invertible form B(U-U^-1) has square determinant, hence the discriminant of the complement is determined by the two evaluations of the complementary polynomial. Incompatible discriminants in the same Q_l quadratic space prohibit a common potentially invariant line. This implication requires the exact Frobenius polynomials and the comparison of the geometric projectors; we did not recompute the point counts. It does NOT identify ordinary rational Betti Hodge classes with such potential invariants.

The candidate geometric and motivated spin comparison of stages 57–64 concerns a global tensor. Even if completely correct, it does not establish motivatedness of new special-fiber endomorphisms. The finite height certificates of stages 35–36 and 65–74 cannot give an unrestricted exclusion without an independent height upper bound. Thus none of these steps closes the invariant-block problem. Their results are not treated as axioms.

## 2. A group-algebra lemma

Let a finite abelian group G act by algebraic automorphisms on a smooth projective irreducible complex fourfold X. For nested subgroups H_i <= K_i <= G set

    e_H = (1/|H|) sum_(h in H) h,
    p_i = e_(H_i) - e_(K_i) in Q[G].

Each p_i is idempotent because e_H e_K=e_K. For a character chi of G, its scalar is 1 exactly when chi is trivial on H_i but nontrivial on K_i; otherwise it is 0. Suppose every nontrivial character of G is covered by at least one such pair. Then the following identity holds in Q[G]:

    1-e_G = 1-product_i(1-p_i)
           = sum_i p_i product_(j<i)(1-p_j).

Proof: evaluate the first equality on every complex character. Both sides are 0 on the trivial character and 1 on every other character by coverage. Since the complex character evaluations jointly inject the group algebra by finite Fourier inversion, this proves equality over C and hence over Q. The second equality is the telescoping expansion. No cohomological faithfulness assumption is needed.

Now suppose for each i the algebraic correspondence Gamma(p_i) on X x X restricts to zero in CH^4(U_i x U_i)_Q for some dense open U_i. Choose U as the intersection of all G-translates of all U_i. This finite intersection is dense, nonempty and G-stable. For g in G, composition of a correspondence with the graph of g is its pushforward under an automorphism of one factor (with inverse according to graph convention). Because U is G-stable, this operation preserves vanishing in CH^4(U x U)_Q. The group algebra acts by graph correspondences on X (the opposite composition convention has no effect because G is abelian). Each telescoping term is a finite rational linear combination of translates of Gamma(p_i), so it restricts to zero on U x U. Therefore

    (Delta_X - (1/|G|) sum_(g in G) Gamma_g)|_(U x U) = 0 in CH^4(U x U)_Q.

This is an identity of Chow correspondences, not just of their cohomological realizations. We never assume that arbitrary correspondences on nonproper U can be composed: we compose graphs of genuine automorphisms on the projective X, then restrict and use their compatibility with the invariant open.

## 3. Application to the sextic Dwork family

Write X_t: sum_i x_i^6 - 6t product_i x_i=0, t^6 !=1. The group is G={(a_0,...,a_5) in (Z/6)^6: sum a_i=0}/<(1,...,1)> and has order 1296. Its characters are tuples c modulo simultaneous translation, subject to sum c_i=0 mod 6; unique representatives with c_5=0 are obtained by choosing the first four residues freely and taking c_4=-sum_(i=0)^3 c_i mod 6.

Use all the subgroup pairs from the parity-Hesse construction in stage 50 (all unordered pair partitions, and all choices of two pairs for the phase difference), and the K3 symplectic-involution construction in stage 52 (all choices of a triple and all choices of two indices in its complementary triple). Their character criteria are:
- Hesse: a partition into three pairs of equal parity, with pair sums not all equal mod 6;
- K3: three equal residues in one triple, and two residues of opposite parity in the complementary triple.

These follow by evaluating the explicit generators from the two earlier quotient notes. They are invariant under simultaneous translation. The geometric quotient arguments establish the required Chow restrictions for each projector, provided those earlier arguments are correct. Coordinate permutations preserve the smooth Dwork equation.

We independently enumerated all 1296 characters of G, not just the nonzero cohomological eigenspaces, using the following exact finite verification (JavaScript; no floating-point or period input):

    const I=[0,1,2,3,4,5];
    const pairings=xs=>xs.length===0?[[]]:xs.slice(1).flatMap(b=>
      pairings(xs.filter(x=>x!==xs[0]&&x!==b)).map(p=>[[xs[0],b],...p]));
    const ps=pairings(I);
    const ts=[];
    for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)for(let k=j+1;k<6;k++){
      const a=[i,j,k]; ts.push([a,I.filter(x=>!a.includes(x))]);
    }
    const H=c=>ps.some(p=>{
      const s=p.map(([i,j])=>(c[i]+c[j])%6);
      return s.every(x=>x%2===0)&&new Set(s).size>1;
    });
    const K=c=>ts.some(([a,b])=>a.every(i=>c[i]===c[a[0]])&&
      b.some(i=>b.some(j=>(c[i]-c[j])%2!==0)));
    let total=0,h=0,k=0,both=0; const neither=[];
    for(let a=0;a<6;a++)for(let b=0;b<6;b++)
    for(let c=0;c<6;c++)for(let d=0;d<6;d++){
      const v=[a,b,c,d,(24-a-b-c-d)%6,0],x=H(v),y=K(v);
      total++;h+=+x;k+=+y;both+=+(x&&y);
      if(!x&&!y)neither.push(v);
    }
    if(total!==1296||h!==1250||k!==405||both!==360||
       JSON.stringify(neither)!=="[[0,0,0,0,0,0]]")
      throw Error("character coverage failure");

Executed the equivalent enumeration in the tool's JavaScript environment. Observed total 1296, 15 pairings, 20 triples, Hesse 1250, K3 405, intersection 360, K3-only 45, uncovered exactly [0,0,0,0,0,0]. This proves the finite group-algebra coverage, not the geometric inputs. No historical tests were run. There is no need to optimize the number of subgroup pairs.

Let P_noninv=Delta_X-Gamma(e_G). The lemma gives a single boundary-supported Chow projector for the entire noninvariant motive. Unlike the preceding cohomological sum-of-images argument, this conclusion holds in CH^4(X x X)_Q and does not rely on the character representation on H^4 being faithful. The support may depend on t and need not be explicitly given by equations; the K3 generic-point step is existential.

## 4. Constructive consequence and a general fourfold criterion

By localization, P_noninv is the sum of cycles supported on D x X and X x D for a divisor D containing X minus U. Choose smooth projective resolutions T_j of its irreducible components. A rational cycle on D x X (or X x D) lifts to a rational cycle on the corresponding resolved product: over the generic point of each irreducible support component choose a closed point of its nonempty inverse image, close it up and divide by its finite degree. Pushing forward recovers the cycle. This also applies if a support component lies in an exceptional locus, by taking a generically finite multisection over its own generic point.

The lifted correspondences factor the source-supported action on H^4(X) through H^4(T_j) and the target-supported action through H^2(T_j) with a final Gysin pushforward. These maps preserve the required Hodge types. On a projective threefold hard Lefschetz identifies rational Hodge classes of degree four with rational (1,1) classes multiplied by an ample divisor, and the latter are algebraic by Lefschetz (1,1). Thus all intermediate classes have algebraic representatives. Apply the algebraic correspondences to these representatives and sum. In particular P_noninv fixes each noninvariant rational (2,2) class, so this construction proves algebraicity of that class under the two geometric quotient inputs.

More generally, any algebraic idempotent on a smooth projective fourfold that vanishes in CH^4(U x U)_Q on a dense open factors, as a Chow correspondence, through finitely many smooth projective threefolds with the appropriate twists on the target-supported factors. In the idempotent-complete category of rational Chow motives its image is a direct summand of this finite direct sum: if P=v u, then (P v)(u P)=P^3=P. This provides a motivic version of the reduction to lower dimension; it does not assert that every fourfold has such a decomposition for its rational Hodge classes. The earlier Chow support criterion is generalized here by the explicit finite-group combination. No novelty or priority claim.

There is an exact obstruction to applying the same support argument to the whole invariant projector: the Hodge action of any boundary-supported correspondence on H^(4,0)(X) is zero. For source support this is because H^(4,0)(T_j)=0 on a threefold; for target support the intermediate type would be (3,-1) in H^2(T_j), also zero. Yet the primitive invariant projector of the sextic Dwork fourfold acts as the identity on the nonzero holomorphic four-form. Therefore this projector cannot admit such a boundary-supported Chow decomposition. This is a genuine limitation of the method, not a disproof of the Hodge conjecture. It does not rule out a different projector onto rational Hodge classes in that invariant piece, if such classes exist.

## 5. Precisely stated remaining proof obligations

(A) Verify the two quotient/Chow identities for every smooth Dwork parameter and the underlying Hodge/cycle conventions in full detail, with independent review. The group-algebra identity above requires no spin comparison, finite-field counting, or period estimates.

(B) For the invariant V, prove that every rational class of type (2,2) is algebraic, OR give an exact theorem ensuring that no nonzero such class exists on a fiber known to have no algebraic invariant class. At the two arithmetic test fibers, a valid proof of potential Galois invariance of all such Betti classes would suffice by stage 34. This is not assumed. Motivatedness or absoluteness of the global comparison alone is insufficient. The previous period method only gives finite exclusions; there is no a priori upper height bound.

(C) To address the general conjecture, find an argument replacing the special diagonal symmetries and quotient geometry, and handle arbitrary dimensions and codimensions. Solving (A),(B) does not solve (C).

Literature check: Voisin, Symplectic involutions of K3 surfaces act trivially on CH_0, Doc. Math. 17 (2012), 851–860, DOI 10.4171/DM/383, publisher abstract https://ems.press/journals/dm/articles/8965315 ; Voisin, Hodge loci and absolute Hodge classes, Compos. Math. 143 (2007), 945–958, DOI 10.1112/S0010437X07002837, https://arxiv.org/abs/math/0605766 ; Kreutz, Absolutely special subvarieties and absolute Hodge cycles, https://arxiv.org/abs/2111.00216 . The latter investigates a weaker conjecture and reduces to special points; the abstract does not give a general theorem resolving isolated special Hodge loci. No claim of applicability of a weakly absolute criterion is made. In particular an isolated Hodge locus at an algebraic parameter is not automatically absolute. The full literature and all 74 historical stages have not been independently reviewed.

Next proof-first task: establish a precise, independently checkable lemma linking special-fiber Hodge classes and their algebraic or absolute realizations, without assuming the desired conclusion. If no such lemma can be proved, retain the obstruction explicitly and pursue a different constructive geometry. Do not substitute finite-height searches for this step.
