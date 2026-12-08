# BSD — adelic compatibility and integral local obstructions for a 1-motive

Addendum to theory-stage30-local-defect-audit.md at 8eb24d0b. We test two possible ways to connect the different primary components of Sha: compatible systems of mixed Galois representations and the arithmetic of 1-motives. We derive a precise unbounded local-order assertion from a published theorem of Jossen and explain why it applies also to genuine independent rational points. It does not prove a new rank equality or exclude Q/Z from Sha. No numerical experiments or machine-formalized proofs were performed. No mathematical priority is asserted.

## 1. Sources actually checked

- M. Stoll, Finite descent obstructions and rational points on curves, Algebra Number Theory 1 (2007), 349–391, DOI 10.2140/ant.2007.1.349. In the author's draft https://mathe2.uni-bayreuth.de/stoll/papers/covers8.pdf , pp. 10–11 (PDF indices 9–10 visually inspected), the profinite Selmer group embeds in the componentwise adelic point group, and Theorem 3.10 asserts injectivity of reduction at any density-one set of good places. The revised text https://www.mathe2.uni-bayreuth.de/stoll/papers/covers-revised.pdf has the same Theorem 3.10 in the indexed text. This is a detection theorem for the entire profinite Selmer group, not a proof that it is the closure of the Mordell-Weil group.
- P. Jossen, On the second Tate-Shafarevich group of a 1-motive, Algebra Number Theory 7 (2013), 2511–2544, DOI 10.2140/ant.2013.7.2511, https://msp.org/ant/2013/7-10/ant-v7-n10-p05-p.pdf . Lemma 5.2, printed p.2534 (PDF index 25), was visually inspected; it gives vanishing of the everywhere locally trivial subgroup of integral Tate-module H^1 for a 1-motive [Y -> G] with trivial lattice action and the indicated division-algebra endomorphism hypothesis. The definition of 1-motives and Proposition 4.2 were read in the extracted text. The full proof of Jossen's theorem was not independently reconstructed.
- B. Poonen, p-adic approaches to rational and integral points on curves, author notes dated August 2, 2026, https://math.mit.edu/~poonen/papers/p-adic_approach.pdf , Theorem 2.2, p.6 (PDF index 5 visually inspected), for the Bloch-Kato identification of the rational local Kummer subspace with crystalline extension classes at good primes.
- S. Patrikis and R. Taylor, Automorphy and irreducibility of some l-adic representations, https://virtualmath1.stanford.edu/~rltaylor/irred.pdf , indexed definition of weak compatibility in section 1. Their definition assumes semisimplicity. We do not apply a semisimple compatible-system theorem to nonsplit extensions.

## 2. Frobenius-polynomial compatibility does not see the extension class

Let E/Q be an elliptic curve, T_p=T_p E and V_p=T_p tensor Q_p. Let z_p be any element of the rational Selmer group S_p=Sel(Q,V_p). It gives an extension W_p of Q_p by V_p, with action written after a vector-space splitting as

    g -> [[rho_p(g), c_p(g)], [0,1]],

where c_p is a cocycle representing z_p. At every good prime q != p the Selmer local condition is zero rationally: E(Q_q) has an open pro-q subgroup and a finite quotient, so its p-adic completion is finite and becomes zero after inverting p. Thus the restriction of W_p at q splits as a rational representation, not merely after semisimplification.

Using arithmetic Frobenius, its characteristic polynomial at q is consequently

    (X-1)(X^2-a_q(E) X+q),

regardless of z_p. In fact for the good Frobenius matrix F=rho_p(Frob_q), F-1 is invertible over Q_p because its determinant is #E(F_q), a positive integer. An upper-triangular change of basis kills the cocycle entry at this local Frobenius even directly; it need not be integral. At p of good reduction the Selmer condition gives a crystalline W_p by Bloch-Kato, with Hodge-Tate multiset the union of those of V_p and Q_p. These data are also independent of z_p.

Therefore if a copy of Q/Z lay in Sha(E/Q), one could choose for each p a nonzero rational Selmer class with nonzero image in T_p Sha tensor Q_p, and the resulting family of W_p would have the same characteristic-polynomial and good-prime rational-local compatibility as the family obtained from global Kummer classes. The choices exist by the Kummer exact sequence and the finite cogeneration of primary Sha. This does not claim that such hypothetical classes exist, nor that nonsplit W_p meet definitions of compatible systems requiring semisimplicity. It proves that the Frobenius-polynomial conditions alone impose no relation on the extension classes.

Actual realizations of one fixed 1-motive [Z -> E] with 1 mapped to P give the Kummer classes of that same global point. Thus proving that the proposed mixed family arises from such a motive would supply missing arithmetic information. We have no theorem identifying an arbitrary family of these Selmer extensions with a single such motive. Equality of Frobenius polynomials and the stated good-reduction Hodge conditions cannot justify that inference.

## 3. What the integral theorem on a 1-motive actually implies

Fix an odd prime p and a nontorsion rational point P. Consider the actual 1-motive

    M=[Z -> E], 1 -> P.

Its Tate module fits in the exact sequence of continuous representations

    0 -> T_p E -> T_p M -> Z_p -> 0.

For example, at level p^m the preimages of 1 in the quotient correspond to p^m-division points of P; their Galois translation cocycles give the extension class. Passing to the inverse limit, the connecting map from H^0(k,Z_p)=Z_p into H^1(k,T_p E) sends 1 to the integral Kummer class of P. The rationalized sequence has the same description with Q_p.

Write X^1(k,T) for the kernel of localization at all places on H^1(k,T), using continuous cohomology; similarly for V=T[1/p]. Jossen Lemma 5.2 applies because the lattice Z has trivial Galois action and End_(Qbar)(E) tensor Q is a division algebra (Q or an imaginary quadratic field). It gives

    X^1(Q,T_p M)=0.

This is an integral theorem. It does NOT assert X^1(Q,V_p M)=0. In fact there is an exact identification in this case:

    X^1(Q,V_p M) = S_p / Q_p delta(P).

Here the equality denotes the natural isomorphism induced by the inclusion of V_p E into V_p M.

Proof. The long exact sequence shows that the kernel of H^1(Q,V_p E)->H^1(Q,V_p M) is precisely Q_p delta(P). For z in S_p the local class vanishes rationally at every finite q != p as above; at p it belongs to the one-dimensional rational local Kummer subspace. The localization of P is nonzero there, by the local elliptic logarithm and the nontorsion assumption. Thus the local class is a scalar multiple of the local Kummer class of P, and maps to zero in H^1(Q_p,V_p M). Rational cohomology at the real place vanishes in degree one. This proves inclusion of the indicated quotient in X^1.

Conversely, an everywhere locally trivial class in H^1(Q,V_p M) maps to an everywhere locally trivial class in H^1(Q,Q_p). The latter is a continuous homomorphism G_Q->Q_p that vanishes on each decomposition group, hence zero by Chebotarev and continuity (one may first scale it into Z_p and use finite quotients). Therefore it lifts to H^1(Q,V_p E). Its local restrictions lie in the images of the local connecting maps, namely Q_p multiples of delta(P) at each place. Those are local Kummer classes, so the global lift lies in S_p. This proves the claimed isomorphism.

In particular under the previous rank-two Selmer assumption the rational X^1 of this 1-motive has dimension one, while its integral X^1 is zero. This holds regardless of whether the elliptic curve has Mordell-Weil rank one or two. Inverting p does not commute with the infinite intersection of local kernels; it only commutes with each finite intersection.

## 4. Quantitative consequence at infinitely many good primes

Let z be an integral Selmer class whose rationalization is independent of delta(P); choose an integral representative by clearing one fixed denominator if necessary. Let w be its image in H^1(Q,T_p M). By section 3 its rationalization is nonzero, but each local restriction w_q is torsion. Each individual w_q is killed by some power of p: localization becomes zero upon passing to V_p M, and a coboundary there can be multiplied by a power of p to obtain an integral coboundary. This requires no uniform denominator.

For good primes q != p, the integral local Kummer identification gives a point z_q in A_q=E(F_q)[p^infinity]. Indeed the good-reduction kernel is pro-q and the p-primary completion of the reduction group is its p-primary component. Let P_q denote the p-primary reduction of P. Exactness for the Tate sequence, together with the local integral Kummer injection, gives

    ord(w_q) = ord(z_q modulo Z_p P_q in A_q / Z_p P_q).

**Proposition.** For every nonnegative integer b, there is a positive-density set of good primes q != p for which this order is greater than p^b.

Proof. First suppose all local orders at good q != p were bounded by p^b. All remaining places are a finite set and at each place the local class is torsion, so one fixed power p^B would annihilate all localizations of w. This would give p^B w in X^1(Q,T_p M)=0, contradicting its nonzero rationalization. Hence for every b at least one good q != p has p^b w_q nonzero.

At such a prime both the representation T_p M and the cocycle of w are unramified. For the representation this follows from good reduction and the unramified local Kummer class of P; for the cocycle it follows from the same unramified local Kummer condition for z and the map of lattices. Unramified H^1 is the quotient T_p M/(Frob_q-1)T_p M, which is a finitely generated Z_p-module and is p-adically separated. Thus at some finite coefficient precision the localization of p^b w_q remains nonzero, as a class in unramified cohomology of T_p M/p^n. Use the finite Galois quotient obtained from the cocycle of p^b w modulo p^n together with the matrix representation on that finite module. Nonzero membership in the quotient by Frob-1 is invariant under conjugacy of its affine Frobenius element. By Chebotarev the same conjugacy class occurs at a set of primes of positive density; discard the finitely many bad, ramified, or coefficient-characteristic primes. At those primes the finite class and hence p^b w_q are nonzero. This proves the proposition.

In particular, at each such q,

    v_p(#E(F_q)) >= b+1.

This is a local detection statement for the quotient of the integral Selmer lattice by the known point, not just for a point known in advance to be rational. It shows why local coefficients needed to express a class using P can require unbounded denominators in the integral 1-motive calculation. If z instead comes from a second independent rational point, the very same conclusion holds. Thus this behavior cannot distinguish a divisible Sha direction from an actual second global generator.

## 5. Disposition

Stoll's reduction injectivity identifies a profinite Selmer class from sufficiently many reductions, but does not identify it with a global rational point. Frobenius-polynomial compatibility across primes cannot resolve extension classes. Jossen's integral theorem does not commute with rationalization across infinitely many local conditions; the precise obstruction above already occurs in the genuine rank-two case.

We have not obtained an independent exclusion of Q/Z from Sha, a motivic realization of the missing extension class, or a new arithmetic rank certificate. No new numbered proof milestone is declared. The stop rule of theory-stage30 remains in force: another round of equivalent formulations is not a proof strategy. BSD and the restricted rank-two problem remain open in this investigation.
