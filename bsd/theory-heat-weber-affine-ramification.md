# BSD — affine class-field quotients, exact discriminants and a limitation of ramification arguments

Base e62db78e1aa73037d456685405af4cb602f51572. The objective is an independent uniform upper bound on the faithful class rank, not further derivative search. This note gives a concrete number-field consequence of rank >=3, with exact discriminant and decomposition constraints. It also proves that the finite list of local inertia data and normal generation cannot alone bound that rank. No new primary vanishing, no uniform rank estimate, and no global BSD proof. No actual hypothetical rank-three extension has been constructed.

## 1. Arithmetic affine quotient

Retain E=E34:y^2=x^3-1156x, K=Q(i), odd good p, f=1 for split p (choose one pi constituent) and f=2 for inert p; put q=p^f, m=q-1, L the relevant first division field, G=Gal(L/K)=F_q^*, with the scalar character rho. Let d_p=dim_Fq Q_1 from the previous strict descent. The prior theorem gives d_p>=1 and dim_Fp Sha(E/Q)[p]<=d_p-1, with even parity. In particular d_p<=2 suffices. Here we retain, rather than independently reprove, the CM conductor profile and strict descent.

For any integer 1<=r<=d_p, the faithful twisted quotient admits an r-dimensional F_q quotient V with scalar G-action. In the split case this is literally an equivariant quotient of Cl(L)/p. In the inert case regard V=F_q^r as an F_p module with its scalar action; the faithful irreducible orbit over F_p has coefficient field F_q, so the scalar quotient after extension of coefficients descends to an equivariant quotient onto V. Explicitly the map from Cl(L)/p to its twisted tensor quotient spans over F_q and its image is stable under every scalar in F_q^* by equivariance, hence is the entire quotient as an F_p space. Thus in either case unramified class field theory supplies H/L elementary abelian with Gal(H/L)=V, normal over K. The exact group sequence

    1 -> V -> Gal(H/K) -> G -> 1

splits because m is prime to p (Schur-Zassenhaus, or H^2(G,V)=0 by averaging). Every complement C is conjugate, and Gal(H/K)=V semidirect F_q^*. Let T=H^C, of degree N=q^r over K. Its normal closure over K is H: the action on affine V is faithful, since fixing 0 forces the translation to vanish and fixing all v forces the scalar to be 1. We do NOT assert T/Q Galois, nor that its normal closure over Q equals H; all groups here are over K.

## 2. Local structure is completely explicit

At a prime of K ramified in L, choose a prime of H and its inertia I. Since H/L is unramified, I maps isomorphically to the inertia of L/K. In particular I is nontrivial and of prime-to-p order. Conjugate I into C by the same averaging argument (it has a common fixed point in the affine action). Each nontrivial element of I has exactly one fixed point, the common origin after this conjugation, since a-1 is invertible for a!=1 in F_q. Any affine element normalizing I preserves that unique fixed point, so N_{Gal(H/K)}(I)=C (the reverse inclusion follows since C is abelian). The decomposition group D normalizes I and is therefore contained in C. Consequently D intersects V trivially: all ramified primes of L/K split completely in H/L. This applies also to the dyadic wild inertia of L/K; H/L is unramified and all these inertia groups have order prime to p, not necessarily prime to the local residue characteristic.

At unramified primes, a Frobenius element has affine form x->a x+b. If a!=1 it has a unique fixed point and conjugates to a scalar of order e=ord(a). On the N embeddings of T/K it has one orbit of length one and (N-1)/e orbits of length e. In particular its splitting type in T has exactly one degree-one prime. If a=1 and b!=0 it is a translation of order p, with N/p orbits of length p and no degree-one prime. If a=1,b=0 it splits completely. These splitting types are a direct interpretation of the quotient's class Frobenius in a nonnormal field; they impose no bound on r on their own.

## 3. Exact absolute discriminant

Write D_L and D_T for the absolute discriminants. Every nontrivial ramification subgroup J of H/K embeds into a scalar complement by Section 2; let its order be e. On the N-point affine permutation representation, its invariant dimension is 1+(N-1)/e. On the m-point regular representation of G its invariant dimension is m/e. Thus

    codim(C[V]^J) = (N-1)/m * codim(C[G]^J).

For the trivial subgroup both sides vanish. Apply this equality to every lower-numbered inertia/ramification group with the Artin conductor weights |J_i|/|J_0|. The quotient H/L is unramified, so the local ramification-group orders and filtrations for H/K and L/K agree on inertia: locally the decomposition group maps isomorphically to its image by Section 2, and completions H_w=L_v. The formula is consequently valid including the wild dyadic terms. By the conductor-discriminant formula for the induced trivial (permutation) representation,

    disc(T/K)=disc(L/K)^((N-1)/m).

The inherited conductor profile at the level-one division field: the powers rho^k for 1<=k<m have dyadic exponent 4 for odd k, 2 for k=2 mod4, zero otherwise; exponent 1 at each of the two primes above 17 exactly for odd k; at the selected prime over p exponent 1 for every nontrivial k, with norm p^f (the other p-prime is unramified in the split case). Since m is divisible by 4, the respective sums are 5m/2, m/2 at each 17-prime, and m-1. Thus

    |D_L|=2^(9m/2)*17^m*p^(f(m-1)),
    |D_T|=2^((9N-5)/2)*17^(N-1)*p^(f(q-2)*(N-1)/(q-1)).

In particular for r=3 the last exponent is f(q-2)(q^2+q+1). The corresponding root discriminant is

    rd(T)=2*(rd(L)/2)^(1-1/N),
    rd(L)=2^(9/4)*sqrt(17)*p^((f/2)*(1-1/m)).

This refines the previously explored affine prime-degree discriminant estimate in theory-heat-solvable-capitulation-discriminant.md: for this actual unramified quotient the exact formula holds in every rank, rather than an upper inequality for arbitrary solvable normal closures. It yields a necessary number-field existence condition for a hypothetical d_p>=3. Excluding all such affine fields for all p would suffice for the desired primary vanishing. No exclusion theorem is supplied here. In particular rd(T) tends to rd(L) as r grows at fixed p, and for fixed r>=1 it diverges as p grows. A constant asymptotic root-discriminant threshold cannot give the required all-prime exclusion by itself; this does not exclude other refined analytic inequalities involving prime distribution or p-dependent parameters.

## 4. Why bounded ramification support plus normal generation is insufficient

The abstract groups V semidirect F_q^* exist for every r, and their nontrivial scalar subgroups and their local decomposition profiles from Section 2 can be chosen independently of r: embed each prescribed local decomposition group of L/K in a complement. This realizes the local group maps by composing the actual local maps for L/K with the complement embedding. It DOES NOT solve a global embedding problem or produce global fields.

In fact the whole affine group is normally generated by a single scalar a generating F_q^*: the commutators with translations are (1-a)v, which range over all V. Hence the group is normally generated by a single conjugacy class of an inertia generator (at the selected p-prime inertia in L/K is all F_q^*). Its minimal number of ordinary group generators is nevertheless r+1. To prove the lower bound, take s group generators, at least one with nonidentity scalar, conjugate that generator to a pure scalar, and span over F_q the translation parts of the other s-1 generators. Every product and inverse lies in the affine subgroup formed by this span and the scalars. To generate all V requires s-1>=r. Conversely a generator of F_q^* and r basis translations generate the entire group, because conjugation by scalars and additive sums produce each F_q-linear combination. Thus ordinary generation and normal generation differ arbitrarily.

Class number one of K implies a solvable Galois group unramified outside the selected places is normally generated by their inertia: quotient by their normal closure is an everywhere unramified solvable extension, whose maximal abelian quotient must be trivial, so the solvable group is trivial. Applying that principle here cannot give a uniform bound on r; our abstract groups satisfy even the stronger single normal-generator property for every r. A bound on actual ordinary generators of the relevant global Galois groups independent of p would be different arithmetic information; it has not been proved. This is a concrete obstruction to a purely inertia-counting approach, not a counterexample to BSD, nor proof that arbitrary rank is arithmetically realizable.

## 5. Checks and prior art

The companion exact finite-field model enumerates all scalar orbit types for the selected finite fields and all displacement vectors (1-a)v, checks translation cycle lengths, sums conductor exponents from the inherited profile and checks the closed discriminant exponent formulas. Fixtures (hypothetical affine groups, not actual fields):
- p=5, f=1, r=3: degree T/K=125, discriminant exponents (2,17,p)=(560,124,93), approximate rd=35.04505.
- p=13, f=1, r=2: degree T/K=169, discriminant exponents (2,17,p)=(758,168,154), approximate rd=62.26032.
- p=3, f=2, r=3: degree T/K=729, discriminant exponents (2,17,p)=(3278,728,1274), approximate rd=51.06111.
- p=7, f=2, r=2: degree T/K=2401, discriminant exponents (2,17,p)=(10802,2400,4700), approximate rd=131.60615.
Replay node bsd/heat-weber-affine-ramification-check.mjs. Executed exact integer tests in the connector JavaScript runtime: 3482 counted checks PASS (additional orbit collision assertions are not included in this counter). Root-discriminant decimals are display approximations, not certified interval bounds. The arithmetic existence of H/T is conditional on the actual class rank as stated; the checks enumerate abstract actions only. No high-degree fields or class groups computed, no full suite, no proof assistant, no independent expert review.

Sources actually retrieved in this turn: LMFDB reviewed Artin conductor entry https://www.lmfdb.org/knowledge/show/artin.conductor (lower-numbered conductor formula); https://openmaths.org/courses/NT-CFT/artin-l-functions-conductors-and-discriminants.html (permutation conductor-discriminant discussion); De-Majumdar-Mondal, Relative p-class groups and p-Selmer groups, JPAA 230 (2026) 108222, https://doi.org/10.1016/j.jpaa.2026.108222 (publisher introduction and abstract). The latter already establishes the level-one Selmer/class-rank connection and constructs families of large relative class ranks; this is not a new general class-rank theorem. Schur-Zassenhaus, affine group action, class field theory and Artin conductor are classical; no comprehensive priority search of the specialized exact formula was carried out. No external PDF opened as a document. The previous affine prime-degree estimate is explicitly acknowledged. Specialized deduction and negative result only; novelty unverified. No uniform d_p<=2 bound, no new primary closure, no global Sha finiteness or BSD. Avoid further restatements of this rank inequality as claimed progress: a new arithmetic estimate or independent global theorem is required.
