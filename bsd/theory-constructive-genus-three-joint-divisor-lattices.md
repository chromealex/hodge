# BSD — joint short-divisor expansion by lattice Poisson summation

Follow-up to theory-constructive-genus-three-projective-fourier.md at c5dcc827. This stage gives an exact decomposition of the seven von Mangoldt weights, a uniform estimate for the short combined-modulus part by genuine two-dimensional lattice Poisson summation, and a precise remaining long-divisor correlation. It does NOT prove a weighted estimate for the full prime family, nor analytic rank two. In particular a short-divisor truncation is not assumed to be a prime detector.

## 1. Setup and exact weight identity

Retain the rectangular family with H=sqrt(X), m=210*a, a=47 mod 840, n=11 mod 840,
    H/4 <= m <= H/3, H/16 <= n <= H/12.
For this stage use a fixed smooth nonnegative compactly supported weight W(m/H,n/H) inside that rectangle, not its sharp indicator. Put
    F_1=a, F_2=n, F_3=m-n, F_4=m+n, F_5=3m-n, F_6=3m+n,
    F_7=3m^2+n^2,
    D=210*product F_i.
All F_i are positive on the support, with F_1..F_6 comparable to H and F_7 comparable to X. Write g_p(m,n)=(D/p) for p>=11. As previously proved its projective total T_p=-2*a(p)-b(p) and its complete unnormalized Fourier transform at nonzero frequency is p*g_p(L)-T_p, hence O(p). Put
    mu_p=(p-1)*T_p/p^2, B(p)=a(p)*T_p/d_p,
    d_p=p-6-(-3/p).
Here a(p),b(p) are the traces of the fixed E_1 and E' of the preceding note; mu_p is the full-residue mean, while B(p) uses the admissible-direction mean. They are different.

Let the sevenfold prime weight be
    V(m,n)=product_(i=1)^7 Lambda(F_i).
The elementary identity Lambda(N)=sum_(d|N) mobius(d)*log(N/d) follows from Lambda*1=log by Möbius inversion. Expanding it independently in the seven factors is an EXACT identity, with every congruence imposed on the same pair (m,n):
    V= sum_(d_1|F_1,...,d_7|F_7)
          (product mobius(d_i))*product log(F_i/d_i).
Split this sum into V_short with lcm(d_1,...,d_7)<=Q and V_long containing all other terms. This is the j=1 convolution in the general Heath-Brown identity, not an assertion that the full decomposition into Type I and Type II sums has been estimated. For related decompositions see D. R. Heath-Brown, Sieve identities and gaps between primes, Astérisque 94 (1982), 61–65, https://www.numdam.org/item/AST_1982__94__61_0/ ; search-result statement of its general identity inspected. No new estimate from that paper is invoked.

The split may involve signed terms and substantial cancellation; neither V_short nor its total mass can be assumed positive. In particular V_short equals V on tuples where every F_i is prime >Q, but may be nonzero at many composite tuples. This observation alone does NOT justify dropping V_long. The goal is to control the centered character correlation of V_short, not to count primes by truncation.

## 2. Exact joint congruences as a signed union of lattices

Use free integer coordinates u,v defined by a=840u+47, n=840v+11, m=210*a. Fix a squarefree tuple of divisors, since all other tuples have zero Möbius weight, and set q=lcm(d_1,...,d_7). If q shares a prime with 840 the constraints are empty, as every F_i is a unit at 2,3,5,7 on the original progression.

At every p|q, p>=11, the affine coordinate change from (u,v) to (m,n) is invertible modulo p. The first six forms vanish along six distinct projective lines (F_1 uses m/210, equivalent to m at such p); the norm has zero or two distinct projective lines, disjoint from the other six. Every homogeneous zero set includes the origin. Consequently:
- exactly one linear factor constrained: one line;
- only the norm constrained: either the origin or the signed indicator of two lines minus the origin;
- at least two distinct factors constrained: only the origin.

These are identities of indicators, not a disjoint-line approximation. Multiplying over p|q and applying CRT gives a signed sum of at most 3^omega(q) cosets of full rank integer lattices L in (u,v)-coordinates. Each contains q Z^2, and its index I=[Z^2:L] is a product of local indices p or p^2, so q<=I<=q^2. The cosets exist because each local line/origin constraint pulls back under an invertible affine map. The number of ordered squarefree divisor tuples with lcm q is exactly 127^omega(q), since each prime can be assigned to any nonempty subset of the seven slots. Terms not satisfying size restrictions can only reduce the count.

## 3. Lattice Poisson bound

For fixed divisors put
    w_d(u,v)=W(m/H,n/H)*product log(F_i/d_i)
on the scaled support, and zero outside it. Each log is defined smoothly there (F_i positive); the divisibility constraints ensure F_i/d_i are positive integers at the actual summation points. Even if a divisor exceeds a candidate somewhere on the support, the real logarithm of the positive ratio is defined and its derivatives remain bounded. For q<=Q<=X^delta with fixed delta<1/2, every d_i<=Q, and all derivatives of the scaled weight (coordinates u/H,v/H) are O_{W,A}((log(2X))^7) to any fixed order A; this follows from F_i/H or F_7/X being smooth positive bounded functions there and the constants log(d_i) having size O(log X). Thus its Euclidean Fourier transform in free coordinates satisfies
    |hat w_d(xi)| <<_{W,A} H^2 (log(2X))^7 (1+H|xi|)^(-A).
Fixed affine offsets and scale factors of the original progression cause no X-dependent loss.

Let c+L be one of the lattice cosets in section 2. For p not dividing q, the map L/pL -> F_p^2 induced by the original invertible affine-coordinate linear part is an isomorphism: L has index prime to p, and both modules have size p^2. The function h=g_p-mu_p on that coset is periodic modulo pL. Its complete Fourier coefficients on L/pL have zero constant coefficient and O(p) absolute values at all nonconstant frequencies, using the previous exact projective Fourier transform after the affine invertible substitution (translations only introduce phases).

Poisson summation on the pL cosets therefore yields
    |sum_(z in c+L) w_d(z)*(g_p(z)-mu_p)|
       << H^2(log(2X))^7/(p I)
           * sum_(xi in L^*, xi!=0) (1+H|xi|/p)^(-A).
Here L^* is the Euclidean dual lattice; frequencies xi with xi in pL^* actually vanish but may be included in the upper bound. The factor 1/(p^2 I) from Poisson and the complete coefficient bound O(p) explain the prefactor. No equidistribution of actual prime tuples is used.

For completeness the number of nonzero dual lattice points of norm <=r is O(q*r+I*r^2). Indeed L^* is contained in (1/q)Z^2 so its shortest nonzero length l>=1/q. Its covolume is 1/I. Take a primitive shortest vector of length l and extend it to a basis; the spacing of parallel rows is 1/(I*l). Adjust the second basis vector by multiples of the first so that its parallel projection is at most l/2 in absolute value. Shortness forces its perpendicular spacing >=sqrt(3)*l/2, so I*l^2 is bounded. For r>=l count rows and points on each row to obtain O(r/l+I*r^2) nonzero points; for r<l there are none. Since l>=1/q the stated bound follows. Summing this bound in dyadic annuli, for A>3,
    sum_(xi!=0) (1+H|xi|/p)^(-A) << q*p/H + I*p^2/H^2.
In particular the smoothed discrepancy on the coset is
    O_W((log(2X))^7*(H*q/I+p)).
This is uniform in the divisors, q, p, and the lattice coset. The crucial improvement over partitioning into all residue pairs modulo q is the single p term per lattice instead of a term multiplied by the number of its residue pairs. If p divides q then g_p vanishes identically on all admissible summation points, since p divides at least one F_i. Such terms have an exactly zero character sum, not a Poisson error.

## 4. Summing the short-divisor terms

For each prime p define the uncentered short weighted character sum
    U_short(p)=sum_(m,n in original progression) W(m/H,n/H)*V_short(m,n)*g_p(m,n),
and define its p-specific mass
    M_short(p)=sum_(m,n) sum_(d_i|F_i, lcm<=Q, p not dividing lcm)
                 (product mobius(d_i))*w_d(m,n).
In the second formula w_d is the smooth W times the product of seven logs, evaluated in the equivalent free coordinates. This mass is signed and depends on p. Terms with p dividing q contribute zero to U_short and are correctly omitted from the modeled mass.

Apply section 3 and the signed-lattice decomposition, summing absolute values. Using q/I<=1, at most 127^omega(q) divisor assignments and at most 3^omega(q) lattice terms per assignment gives
    |U_short(p)-mu_p*M_short(p)|
       <<_W (log(2X))^7*(H+p) * sum_(q<=Q, squarefree) 381^omega(q)
       <<_W Q*(H+p)*(log(2X))^C.
Here C is an absolute constant (not optimized). To see the last estimate without a deep divisor theorem, for squarefree q, 381^omega(q) equals the 381-fold divisor function tau_381(q). Its sum over q<=Q is at most Q*(1+log Q)^380 by successively summing the first 380 factors of an ordered factorization and bounding the last by Q divided by their product. Absorb the seven logs and fixed constants into C. This argument preserves all constraints across factors; it does not pretend the factors can be independently averaged.

Multiplying by the fixed trace a(p) and weight log(p)/p and summing absolute errors to Z, Hasse and Chebyshev/partial summation give
    1/X * sum_(11<=p<=Z) |a(p)|*log(p)/p
                     * |U_short(p)-mu_p*M_short(p)|
      <<_W (log(2X))^C *
           (Q*sqrt(Z)/sqrt(X)+ Q*Z^(3/2)/X).
For Q<=X^delta and Z<=X^theta this tends to zero whenever
    0<=delta<1/2, 0<theta<min(1-2delta, (2/3)*(1-delta)).
For example at delta=1/10 the new upper exponent is 3/5 instead of 8/15 in the preceding residue-rectangle estimate; at delta=1/4 it is 1/2 instead of 1/3. These comparisons concern the q-dependence of the method, not the same weighted family (the earlier theorem was for locally sifted tuples, not signed divisor weights). For Q=1 the upper exponent remains 2/3. Polynomial slack in the inequalities absorbs any fixed log power, and any bounded Fourier weight can be included. This is an actual growing-p-range estimate for the specified short weighted contribution.

## 5. Exact outstanding correlation, with no unjustified prime approximation

Define M=sum_(m,n) W*V, U(p)=sum W*V*g_p, and U_long(p)=U(p)-U_short(p). The desired admissible character model in the true prime-tuple family is T_p/d_p, not mu_p. There is the exact identity
    U(p)-(T_p/d_p)*M
      = [U_short(p)-mu_p*M_short(p)]
        + [U_long(p)+mu_p*M_short(p)-(T_p/d_p)*M].
Section 4 controls the first bracket only, in its specified range. The second bracket includes the long-divisor character correlation AND the difference of masses needed to turn an unconditioned local mean into the prime-tuple local mean. It is not necessarily bounded by the mass of composite tuples, and no smallness is asserted.

On the true weighted prime tuples the earlier Achenjang–Woo input gives total sevenfold von Mangoldt weight of order X for a nonzero nonnegative smooth W, if its stated region extension holds (use integration of the fixed-region asymptotics by smooth approximation). Proper prime powers and collisions can be removed in the unweighted count as in the previous notes. For a growing-prime correlation it would require additional estimates to discard such exceptional tuples uniformly; do not infer that merely from their small relative count and the Hasse bound. No claim is made here about the error in transferring the full weighted correlation to the unweighted family. The short-term estimate above was normalized by X only and is unconditional for the smoothed lattice expansion.

The exact criterion of the explicit-formula note needs control up to X^(8*sigma) with sigma>2/3, i.e. beyond X^(16/3). The present estimate reaches at most X^(2/3-epsilon) for short terms, and does not reach that criterion even if the long terms were solved in this short range. In particular neither the classical prime-value asymptotic nor this lattice improvement resolves the missing conductor-scale correlation. A genuine Type II analysis or a different central nonvanishing method remains necessary. This note does not show such methods cannot succeed.

## 6. Handoff and verification

- New symbolic results: exact joint short/long von Mangoldt split; signed lattice representation of all seven simultaneous divisibility conditions; smooth lattice-Poisson bound H*q/I+p; summed short-divisor estimate with exponent min(1-2delta,2(1-delta)/3); exact long-correlation and mass correction still to be controlled.
- Finite exact verification: all 127 nonempty masks of divisibility constraints for each of 7 primes 11..31. Checked 415,417 local point identities and 81,796 two-prime CRT identities, all PASS. The test verifies the lattice-indicator decomposition, not an analytic estimate for long sums. The symbolic Poisson proof is independent of these finite checks. Script bsd/genus-three-joint-divisor-lattices-check.mjs is included.
- No repository-wide test suite or formal proof checker was run. No prime-value asymptotic, GRH, central nonvanishing, new rank-two specialization, full BSD formula, or general BSD proof is established. No mathematical priority claim.
