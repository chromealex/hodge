# BSD — primitive Heegner indices as cyclotomic ideal norms

Continuation of theory-rank-two-real-tower-leading-terms.md at f0878702. We isolate the independent integral orbit index at each conductor, eliminate the Lucas correction from the relative real leading term, and prove a new tower congruence. This is a deduction from the previously established concrete-tower results, including the stated preprint theorems under H1. It is not a new proof of H1 or of general BSD.

## 1. Inputs and notation

Keep E=E_34, F=Q(sqrt(-111)), p=5 and the anticyclotomic degree p^n layers F_n/F with groups G_n. Use L_n=E(F_n)/torsion here as an INTEGRAL Z-lattice, not its p-adic completion. Write B_n=ker(N_n:L_n->L_n) for the trace-zero lattice; write H_n for the ordinary Heegner trace point of the previous note in this lattice, C_n=Z[G_n]H_n, and I_n=[B_n:C_n]. The preceding note established the following inputs:

* Every primitive rational cyclotomic constituent of B_n has multiplicity one, and B_n tensor Q has dimension p^n-1.
* C_n tensor Z_p=B_n tensor Z_p; in particular I_n is finite and prime to p.
* For every character chi of exact order p^k at level n>=k, after restriction from level k,
      e_chi H_n=p^(-(n-k)) S_(n-k) e_chi H_k,
  where S_0=1, S_1=-2, S_d=-2 S_(d-1)-5 S_(d-2), and S_d is a nonzero p-unit integer.
* In the stated real regulator and period convention of the preceding note,
      Q_n/Q_0=(I_n/(c_E^(p^n-1) V_n))^2,
      V_n=prod_(k=1)^n S_(n-k)^phi(p^k),
  where the chosen Manin constant c_E is a nonzero integer prime to p.

We take these as inputs. In particular we do not independently reprove or audit the recent preprint theorems used to obtain them. The algebraic results in Sections 2–4 only need the first three inputs. All conclusions about the relative real quotient additionally use the fourth input, including its normalization. No p-adic interpretation of the unknown real number Q_0 is assumed.

## 2. Define the primitive projected indices

Let e_(n,k) in Q[G_n] be the rational central idempotent of the exact-order-p^k characters for 1<=k<=n. Put e_k=e_(k,k), K_k=Q(zeta_(p^k)), O_k=Z[zeta_(p^k)]. Define the actual projected lattice and its orbit sublattice at level k:
      P_k=e_k B_k,
      D_k=Z[G_k]e_k H_k,
      i_k=[P_k:D_k].
These are Z-lattices inside the primitive rational constituent, not necessarily sublattices of B_k itself. In particular P_k is a projected lattice, not B_k intersect e_k(B_k tensor Q). Confusing these integral structures would introduce an erroneous power of p.

The primitive constituent is one-dimensional over K_k. The action of Z[G_k] on it factors through O_k, since the minimal polynomial of sigma on it is Phi_(p^k). The projection is a homomorphism of rational G_k modules. Therefore P_k is a full O_k-lattice of rank one, and D_k=O_k e_k H_k is a nonzero principal O_k-sublattice. Finiteness of i_k follows from their equal ranks. Projecting the equality C_k tensor Z_p=B_k tensor Z_p shows D_k tensor Z_p=P_k tensor Z_p, so p does not divide i_k.

For an alternative entirely integral point, let
      B_k^prim=L_k intersect e_k(L_k tensor Q),
      H_k^sharp=(sigma^(p^(k-1))-1) H_k.
This point belongs to B_k^prim, since the operator kills every lower conductor. Its orbit lattice has exact index
      [B_k^prim:Z[G_k]H_k^sharp]=p i_k.
Indeed away from p, the idempotent is integral, so B_k^prim and P_k coincide locally. The multiplier zeta_(p^k)^(p^(k-1))-1 is a unit at every prime not over p: its norm from K_k is p^(p^(k-1)). Thus the local indices away from p are those of i_k. At p use the earlier saturated regular summand L_k tensor Z_p=Z_p[G_k]y_k plus two trivial summands with H_k=A_k(sigma)(sigma-1)y_k, A_k a group-ring unit. The primitive intersection in the regular ring R=Z_p[X]/(X^(p^k)-1) is the ideal (X^(p^(k-1))-1)R: the relative norm is Phi_(p^k)(X), and cancellation of this monic factor in Z_p[X] proves the kernel assertion. Under evaluation at zeta the primitive ideal maps injectively to (zeta^(p^(k-1))-1)Z_p[zeta]. The H_k^sharp orbit maps to this ideal multiplied by zeta-1 and a unit (evaluation of A_k). Since N_(K_k/Q)(1-zeta)=p, their index is p. This proves the integral variant and tracks the p-power explicitly. The same proof gives
      [P_k:B_k^prim]=p^(p^(k-1)-1),
where both are viewed in the primitive rational space. In fact P_k at p is (zeta-1)Z_p[zeta], whereas the primitive intersection is (zeta^(p^(k-1))-1)Z_p[zeta]. Their uniformizer exponents are 1 and p^(k-1). Away from p they coincide. These identities use no assumption of principality of the full O_k-lattice.

## 3. Exact factorization of the full index

For any rational prime ell different from p, the idempotents e_(n,k) lie in Z_ell[G_n] (their rational coefficients have denominators dividing p^n, as follows by summing the character projectors). Hence both B_n tensor Z_ell and C_n tensor Z_ell split integrally into their primitive summands.

For n>=k, the exact-order-p^k summand is contained in the invariants of Gal(F_n/F_k). These invariants of L_n identify with L_k under restriction. To check this integral assertion, use the sequence of E(F_n) by its finite torsion subgroup: its torsion order is prime to p by the earlier absence of E(F_n)[p], so H^1 of that torsion group for the p-group Gal(F_n/F_k) vanishes by averaging. Thus invariants of the free quotient descend to actual points modulo torsion. Taking invariants also commutes with extension of scalars to Z_ell (flatness), or one can use averaging directly for ell different from p. Under restriction the trace from F_n to F on a point from F_k is p^(n-k) times its trace from F_k; a free lattice has no torsion. Therefore the exact-order-p^k summand of B_n tensor Z_ell identifies with P_k tensor Z_ell. The action of G_n on this component factors through G_k.

Summing the character projection formula of the preceding note gives the rational vector identity
      e_(n,k)H_n=p^(-(n-k)) S_(n-k) e_k H_k
under the same restriction. The factor p^(-(n-k)) is a unit over Z_ell. Multiplying a full lattice of Z_ell-rank phi(p^k) by the nonzero integer S_(n-k) changes its ell-index valuation by phi(p^k)*v_ell(S_(n-k)). Adding the indices of the direct summands proves
      v_ell(I_n)=sum_(k=1)^n [v_ell(i_k)+phi(p^k)v_ell(S_(n-k))].
All I_n, i_k and S_d have zero p-valuation by the previous saturation and recurrence. Thus prime factorization gives the exact equality of positive integers
      I_n=abs(V_n)*prod_(k=1)^n i_k.
In particular I_n/abs(V_n) is an integer, is prime to p, and forms a divisibility chain in n. No numerical evaluation of H_n, I_n or i_k is claimed.

## 4. Norm structure and congruences

Identify the one-dimensional K_k-space with K_k by choosing a nonzero vector. In this identification P_k is a fractional O_k-ideal a and e_k H_k corresponds to an element h in a, h!=0. Since O_k is the full ring of integers and Dedekind, the ideal b=(h)*a^(-1) is integral and
      i_k=[a:(h)]=N_(K_k/Q)(b).
For example this norm identity follows by localizing at every prime ideal: the local fractional ideal is principal over its discrete valuation ring, and the length of the quotient equals the valuation of b there. It does not require the global ideal a to be principal. The ideal b has no prime divisor over p by p-saturation.

Use the classical cyclotomic decomposition law, stated in the Encyclopedia of Mathematics, Cyclotomic field, https://encyclopediaofmath.org/wiki/Cyclotomic_field (actual webpage search result checked in this turn): every prime ideal above a rational ell not dividing p has norm ell^f, where f=ord_(p^k)(ell). Consequently
      v_ell(i_k) in ord_(p^k)(ell)*Z_(>=0)
and, since each prime ideal norm is 1 modulo p^k,
      i_k = 1 mod p^k.
This congruence is a restriction on the unknown actual integers, not their evaluation. For fixed ell!=p put f=ord_p(ell), a=v_p(ell^f-1)>=1. The binomial lifting identity (p odd) gives ord_(p^k)(ell)=f*p^max(0,k-a): write ell^f=1+p^a u with u a p-unit; raising to p increases the exact valuation by one, and raising to an exponent prime to p leaves it unchanged. Thus for any fixed rational prime ell!=p the possible nonzero valuations in i_k grow exponentially after a fixed k. This imposes no upper bound on the actual i_k.

## 5. Relative real quotients and p-adic convergence

Substitute Section 3 into the previous relative leading-term identity, with the normalization stated in Section 1. Set Q_n/Q_0=u_n (u_0=1). Then
      u_n=(prod_(k=1)^n i_k / c_E^(p^n-1))^2,
      Q_n/Q_(n-1) = u_n/u_(n-1)
                   = (i_n/c_E^phi(p^n))^2.
This removes the Lucas multiplier exactly and identifies each adjacent ratio with a single conductor index. The adjacent ratio is the square of a rational p-unit. Since c_E is a p-unit integer, Euler's theorem gives c_E^phi(p^n)=1 mod p^n. By Section 4,
      u_n/u_(n-1) = 1 mod p^n.
More precisely, for every ell!=p, its ell-valuation is a multiple of 2*ord_(p^n)(ell), since that order divides phi(p^n).

In particular u_n belongs to 1+p Z_p, and for all m>n>=0, u_m/u_n belongs to 1+p^(n+1) Z_p: multiply the adjacent ratios. Hence the rational normalized relative quotients converge p-adically to a unit u_infty in 1+p Z_p, with u_infty/u_n=1 mod p^(n+1). The square roots prod i_k/c_E^(p^n-1) have the same convergence property by the unsquared congruence. This result uses no rationality assumption on the unknown real Q_0: each u_n is already rational by the relative identity. We do not form the p-adic limit of the actual real Q_n unless Q_0 has first been given a justified p-adic realization.

As a quantitative archimedean obstruction, define the positive integers W_n=I_n/abs(V_n)=prod i_k. If i_k>1, the congruence forces i_k>=1+p^k. Thus a subexponential-in-n bound log W_n=o(n) would imply i_k=1 for all sufficiently large k; otherwise along infinitely many n=k, log W_n>=log(1+p^n). Boundedness of W_n also implies eventual stabilization. Neither bound is established here. Even knowing that every i_k is 1 would not compute Q_0, since the relative formula is invariant under multiplying every Q_n by a fixed positive real constant. In particular convergence in Z_p does not imply rationality of the limit or of Q_0, or identify u_infty with the previously studied cyclotomic or BDP coefficients.

## 6. Handoff

- Proved exact primitive projected-index factorization, an integral primitive orbit version with explicit p-index, and ideal-norm divisibility and congruence for each conductor.
- Conditional on the preceding real relative leading-term identity, eliminated its Lucas factors, obtained exact adjacent quotients and a convergent p-adic relative product with precision at least p^(n+1) after level n. No cross-realization identification made.
- Theoretical stage: no new Heegner coordinates, orbit indices, central L-values, real regulators, numerical tests, full repository suite, external CAS or formal proof audit. The earlier theorem applications remain prerequisites; the source for cyclotomic splitting was checked at statement level.
- The base real quotient Q_0 is still unknown. No general rank-two converse, rationality theorem for Q_0, full Sha finiteness or proof of BSD. No originality claim.
- Next: a genuinely independent identification of the normalized relative product with a canonical arithmetic invariant could be useful, but would still have to determine the base factor. Merely computing more i_k cannot remove that factor.
