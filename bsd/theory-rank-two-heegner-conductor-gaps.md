# BSD — derived Heegner divisibility bounds conductor gaps

Continuation of theory-rank-two-derived-heegner-congruences.md at 8baf0cfe. We prove an integral conductor-gap bound for a nonzero derived specialization of a norm-compatible system, including higher-order derivatives. If the original classes are Mordell-Weil classes, this gives a quantitative rank-growth result in the anticyclotomic tower. This does not establish a cross-realization comparison or a new complex rank-two converse.

## 1. Hypotheses and scope

Let F be a number field, E/F an elliptic curve, p an odd prime with E(F)[p]=0, and F_infty/F a Z_p-extension with chosen generator sigma. Write F_n for the degree p^n layer and T=T_p E. Assume norm-compatible integral cohomology classes y_n,z_n in H^1(F_n,T) satisfy
    z_n=(sigma-1)^r y_n, r>=1,
    y_0=D in E(F) tensor Z_p, D!=0.
The last inclusion is via the Kummer map. Let s=max{k>=0:D in p^k(E(F) tensor Z_p)}. This is finite since E(F)[p]=0 and the p-adic Mordell-Weil completion is a finite-rank free Z_p-module. For the rank-growth application assume z_n lies in the image of E(F_n) tensor Z_p at every level. We do not require y_n to be a Mordell-Weil class at those levels.

For the order-one application the setup is that of Calonge Fabregat, Elliptic units, derived Heegner classes and the p-adic Birch and Swinnerton-Dyer quotient of CM elliptic curves of rank two, arXiv:2611.09192v1, https://arxiv.org/html/2611.09192v1, section 5.6 (actual text retrieved) and Theorem 5.9. Under its hypotheses the regularized norm-compatible Heegner point classes are divisible by the anticyclotomic augmentation parameter and their quotient specializes to a nonzero base class. The theorem below is an elementary deduction for systems with these properties. No claim that all hypotheses have been verified on our concrete E_34 or E_210, or that higher-order derived Heegner systems exist in general. Earlier cyclotomic rank rigidity is a different tower.

## 2. The conductor-gap bound

Let M=p^n. Over Q_p the cyclic group algebra splits as the product of fields indexed by k=0,...,n, with k=0 the trivial factor and k>=1 the primitive p^k-character factor Q_p[X]/Phi_(p^k)(X). This follows from X^M-1=(X-1)*prod_(k=1)^n Phi_(p^k)(X) and irreducibility over Q_p of each nontrivial factor (Phi_(p^k)(1+T) is Eisenstein). This decomposition acts on any rationalized module, even without finite dimension.

Call k>=1 missing at level n if the corresponding component of z_n is zero. Let J_n be the set of missing k in {1,...,n}. Define integral monic polynomials
    P(X)=prod_(k not in J_n, 1<=k<=n) Phi_(p^k)(X),
    Q(X)=prod_(k in J_n) Phi_(p^k)(X).
The trivial component of z_n is zero, since r>=1. Therefore P(sigma)z_n=0 in rationalized cohomology. In fact H^1(F_n,T) has no p-torsion: E(F_n)[p]=0 by the p-group fixed-point argument of 8baf0cfe, and the long exact cohomology sequence of T --p--> T -> E[p] then proves injectivity of multiplication by p on H^1. Thus the equality also holds integrally.

Put w=P(sigma)y_n. Then (sigma-1)^r w=0. Over Q_p the kernel of (sigma-1)^r equals the invariant subspace (on every nontrivial factor sigma-1 is invertible). Torsion-freeness implies (sigma-1)w=0 integrally. Consequently Q(sigma)w=Q(1)w. The norm polynomial N(X)=1+X+...+X^(M-1) is exactly P(X)Q(X). By norm compatibility and restriction-corestriction,
    res(D)=N(sigma)y_n=Q(sigma)w
          =p^(#J_n)*P(sigma)y_n.
Here every Phi_(p^k)(1)=p. This identity is in integral H^1(F_n,T), and needs no real logarithm, height, or numerical interpolation.

For any a>=1, restriction modulo p^a on H^1(F,T) is injective into H^1(F_n,T)/p^a: the quotient injects into H^1(F,E[p^a]) by the multiplication exact sequence, and inflation-restriction gives injectivity after restriction since E(F_n)[p^a]=0. The Kummer image of E(F)/p^a E(F) injects as well. If a=#J_n is positive, the displayed identity thus forces D to be divisible by p^a in E(F) tensor Z_p (reduce the Kummer image modulo p^a; its injection is compatible with the H^1(T) quotient). Hence
    #J_n <= s
for EVERY n. For a=0 this is trivial. The argument works for arbitrary r>=1, not just the first derivative.

There is an alternative derivation when r=1 using the preceding finite derivative K_n: K_n(X)=(M-N(X))/(X-1). Write M=P(1)Q(1). Then
    K_n(X)=Q(1)*(P(1)-P(X))/(X-1)
           +P(X)*(Q(1)-Q(X))/(X-1).
Acting on z_n kills the second term, so K_n(sigma)z_n is divisible by p^(#J_n). The congruence res(D)=-K_n z_n mod M from 8baf0cfe implies the same bound, since #J_n<=n. The direct norm proof avoids any division or precision loss and handles higher derivatives.

## 3. Stable gaps and rank consequences

Now suppose z_n is in the p-adic Mordell-Weil lattice at every layer. The Kummer map is injective and Galois-equivariant. For k<=n, restriction identifies the primitive p^k-component at level k with the corresponding component at level n: over Q_p, invariants of the subgroup Gal(F_n/F_k) equal E(F_k) tensor Q_p, because taking invariants commutes with extension of scalars on a finite-dimensional representation (alternatively average over the subgroup). Restriction of the trace of z_n to F_k equals the sum over that subgroup, which is multiplication by p^(n-k) on the component in question. Thus the primitive p^k-component of z_n is nonzero exactly when that of z_k is nonzero. The missing sets are the initial segments of one fixed set J of positive integers, so #J<=s. In particular every sufficiently high layer has a new nonzero primitive component. If s=0, every layer does.

A nonzero primitive p^k-component in the rationalized Mordell-Weil space generates a module over the field Q_p[X]/Phi_(p^k)(X), of dimension at least phi(p^k)=(p-1)p^(k-1) over Q_p. Components for different k are independent and distinct from the invariant base space. If r0=rank E(F), we obtain
    rank E(F_n) >= r0 + sum_(1<=k<=n, k not in J) (p-1)p^(k-1)
                = r0+p^n-1-sum_(k in J, k<=n) (p-1)p^(k-1).
Since J has at most s elements, a uniform weaker bound for n>=s is
    rank E(F_n) >= r0+p^(n-s)-1.
For s=0 the sharper bound is r0+p^n-1 at every layer. For fixed J the loss from r0+p^n-1 is eventually constant. These are lower bounds, not exact ranks or upper bounds on other components. For the arithmetic application, the nonzero class of Theorem 5.9 and its regularized Heegner system would imply the finite exceptional-set statement under its stated hypotheses, with a bound depending on the integral valuation of D. The proof does not compute s.

This is consistent with known eventual nonvanishing and rank-growth results for Heegner points (e.g. Cornut and Vatsal); we are isolating the elementary dependence of the gap count on the augmentation valuation for the particular integral system. No novelty or priority claim. A rank-growth theorem in the anticyclotomic tower does not yield L''(E,1)!=0: the argument only concerns nontrivial character components and gives no archimedean formula for the base derivative.

## 4. Sharpness in a formal integral model

For fixed n and any J subset {1,...,n}, use the regular integral group-ring module Z_p[X]/(X^(p^n)-1). Put y=Q(X)=prod_(k in J) Phi_(p^k)(X) and z=(X-1)^r y for any r>=1. The augmentation of y equals p^(#J). At a primitive p^k root of unity z vanishes exactly for k in J: the factors in Q are distinct and the root is not 1. Thus this model attains the gap bound exactly. It also satisfies the trace identity with invariant trace vector p^(#J)N. For fixed finite J the polynomials define compatible elements under the group-ring quotient maps, with augmentation p^(#J) at every level, so the sharpness persists in an abstract inverse system. This is NOT a realization by elliptic curves, actual Heegner points, or a counterexample to a stronger arithmetic theorem.

The companion JS check constructs these polynomials with exact BigInt coefficients for p=3,5,13; tests every missing subset over the selected levels and derivative orders r=1,2,3; verifies exact conductor absence via monic polynomial remainder, invariance of P*y, trace divisibility, the previous derivative identity at r=1, and the rank-count lower bound. Executed in a JavaScript isolate before commit.

## 5. Handoff and limits

- Proved #J_n <= v_p(D) using the norm factorization and p-integral restriction, valid for any derivative order r>=1 under the stated assumptions.
- For actual compatible Mordell-Weil input, proved stability of missing levels and quantitative rank lower bounds on the entire tower, without assuming y_n lies in Mordell-Weil at higher layers.
- Exact synthetic sharpness examples and integer regression. No computation of an actual derived Heegner class or its valuation, no verification of all auxiliary-field hypotheses for our specific curves, no complex coefficient comparison, no proof of BSD. No full repository suite or formal proof audit.
- Next: use the finite congruence of 8baf0cfe to certify the valuation of an actual derived class over an admissible auxiliary field, if that helps a concrete arithmetic question. The separate archimedean comparison in section 9.3 of the cited preprint still requires an independent input. Do not equate growth of rank or twisted nonvanishing with a base complex rank-two converse.
