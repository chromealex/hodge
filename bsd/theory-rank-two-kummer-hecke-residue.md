# BSD — analytic decomposition of centered Kummer statistics

Continuation of theory-rank-two-adelic-kummer-independence.md at 22867f2e. We give an exact analytic expression for a genuinely rank-sensitive Kummer statistic using induced Hecke L-functions. We identify the unknown central orders that remain, rather than equate finite Chebotarev densities with complex analytic ranks. No new central nonvanishing theorem is claimed.

## 1. Setup and monomial representations

Use the hypotheses and fields of the previous note: K=Q(i), E=E_D, P,Q rational, independent modulo each selected split good p, and finite compositum M/K of prime-power division extensions. Its group G=U semidirect T has finite abelian U and T. Let Uhat be the character group of U. For lambda in Uhat let T_lambda be its stabilizer in T. The character lambda extends to U semidirect T_lambda by lambda(u,t)=lambda(u), since it is invariant under T_lambda. For every character eta of T_lambda extend it trivially on U and induce lambda*eta from H=U semidirect T_lambda to G.

These are precisely the irreducible representations, indexed by T-orbits of lambda and the characters eta of the stabilizer. Proof: in any complex representation decompose into simultaneous U-character spaces (finite abelian group). T permutes these spaces, so irreducibility forces a single orbit; the selected weight space is invariant under the abelian T_lambda and splits into its one-dimensional eigenspaces. The orbit of any such eigenspace spans a subrepresentation; irreducibility forces it to be the entire representation. Conversely in the constructed induced representation each weight occurs once and T acts transitively on them, so any nonzero subrepresentation contains all weight lines. This proves classification and irreducibility directly. In particular every representation of G is a direct sum of monomial representations. The irreducibles trivial on U are exactly the inflated characters of T. No assumption of the Artin holomorphy conjecture is needed.

## 2. Hecke realization and weighted logarithmic derivatives

By Deuring's theorem the rational CM curve has L(E,s)=L_K(s,psi) for a weight-one algebraic Hecke character of K (weight-two elliptic normalization, abs(psi(v))=sqrt(Nv) at good primes, center s=1). See Luo, Hecke Characters and L-functions of Elliptic Curves with Complex Multiplication, MIT SPUR 2021, Theorem 1.2, https://math.mit.edu/documents/spur/2021Luo.pdf (retrieved theorem text; no PDF visual audit undertaken in this stage). For analytic input use classical Hecke analytic continuation and nonvanishing on the unitary line Re(s)=1, and Artin induction, as in Iwaniec–Kowalski, Analytic Number Theory, Theorem 5.35 and equation (5.106); reference and statement checked via https://mathoverflow.net/questions/245705/order-of-vanishing-of-artin-l-functions-at-s-1 . The distinction between unitary normalization and our algebraic normalization is essential.

For rho=Ind_H^G theta from section 1, set F=M^H. By class field theory the finite character theta of Gal(M/F) (factoring through its abelianization) corresponds to a finite-order Hecke character theta_F of F. Tensor induction and the norm pullback of psi give
    L_K(s,psi tensor rho)=L_F(s,(psi o N_{F/K}) theta_F).
This can be seen directly by the induced Euler factors at unramified primes, using cycles of Frobenius on G/H; discard a common finite set S of bad and ramified primes throughout. All local factors omitted are nonzero and finite near the two evaluation points under consideration, as the Hecke characters have absolute values N^(1/2) or N. The character on F has nonzero angular infinity type: at a complex archimedean embedding above the chosen embedding of K, the norm pullback retains the weight-one angular character, and the finite-order character cannot cancel it. The same holds for psi^2 with angular weight two. Consequently these are entire Hecke L-functions; psi^2 times rho is nonzero at s=2 by the classical unitary line nonvanishing theorem, after removing norm weight 1. This is not a nonvanishing theorem at the center s=1 for psi times rho.

For any complex class function f on G write f=sum_rho c_rho chi_rho, and set f2(g)=f(g^2)=sum_rho d_rho chi_rho(g). Define for Re(s)>3/2
    D_f(s)=sum_{v notin S} f(Frob_v) psi(v) log(Nv)/(Nv)^s,
where v ranges over prime ideals of K, not just split rational primes. Define A_rho(s)=-L'_K/L_K(s,psi tensor rho) for the incomplete L-functions, and B_rho(z)=-L'_K/L_K(z,psi^2 tensor rho). Their prime-power logarithmic derivative expansions give the identity
    D_f(s)=sum_rho c_rho A_rho(s)-sum_rho d_rho B_rho(2s)+H(s).
Here H(s) is holomorphic for Re(s)>5/6. Indeed the first sum includes the desired first powers and the second powers f(g^2) psi(v)^2 log(Nv)/(Nv)^(2s), which are exactly cancelled by the first powers of the second sum. Remaining terms have powers m>=3 in the first sum and 2m>=4 in the second sum; all converge locally absolutely for Re(s)>5/6 since |psi(v)|=sqrt(Nv), f is bounded, and the sum over prime ideals of (Nv)^(-a) log(Nv) converges for a>1. This supplies a meromorphic continuation of the weighted prime series to that half-plane, not convergence of the defining unsmoothed series there.

At s=1 the B_rho(2s) are holomorphic by the unitary-line nonvanishing just stated. Thus
    Res_{s=1} D_f(s) = -sum_rho c_rho ord_{s=1} L_K(s,psi tensor rho).
This is an exact central analytic identity; the residue is the coefficient of (s-1)^(-1). The terms on the right involve central orders of new Hecke twists. Nothing in Chebotarev determines them. For f=1, it reduces to the usual central logarithmic derivative of the CM L-function, not an arithmetic determination of its order. For general f we make no assertion about unsmoothed partial sums or Tauberian conclusions. In particular the formula uses all prime ideals of K; it is not silently identified with a sum over rational primes ignoring the inert prime ideals.

## 3. A centered independence detector with explicit Fourier coefficients

Now take one mod-p extension, U=Mat_2(F_p) with columns the two translations, T=(F_p^*)^2 acting by scaling the two rows. Conditional on the identity linear part, independence of the two reductions is precisely invertibility of the translation matrix. Set b=(1-1/p)(1-1/p^2) and define
    f(X,g)=1_{g=1}*(1_{det X !=0}-b).
This is a class function: for g=1 conjugacy acts by row scaling on X; elsewhere f is zero. Its sum over U at every fixed g is zero, so it is orthogonal to every inflated character of T. In particular the original untwisted L(E,s) does not occur in its central residue expression. This centered statistic isolates the part of the prime data that changes with translations after the linear part is fixed.

Use the additive dual of U given by matrices B with lambda_B(X)=exp(2*pi*i*tr(B^t X)/p). The rank of B is preserved by the dual torus action. The normalized additive Fourier transform of the centered function on the slice g=1 is
    hat f(0)=0,
    hat f(B)=-(p-1)/p^3 if rank B=1,
    hat f(B)=1/p^3 if rank B=2.
For a direct proof use
    1_{X invertible}=1-sum_{lines W subset F_p^2} 1_{im X subset W}+p*1_{X=0}.
Check this at matrix ranks 0,1,2. Orthogonality of additive characters gives for each line term p^2 if both columns of B are perpendicular to W, zero otherwise. For nonzero B of rank one exactly one line works, and for rank two none works. The unnormalized Fourier sums are -p^2+p and p respectively. Subtracting the constant b affects only B=0.

For an irreducible rho indexed by the T-orbit of B and a character of T_B, restriction to U has character the sum of the orbit of lambda_B. Since f is supported on g=1,
    c_rho = hat f(B)/|T_B|.
Thus all nontrivial translation rank-one representations have negative coefficients and all translation rank-two representations have positive coefficients. The exact residue formula becomes
    Res D_f = (p-1)/p^3 * sum_{rank B=1, orbits, eta} r_{B,eta}/|T_B|
              -1/p^3 * sum_{rank B=2, orbits, eta} r_{B,eta}/|T_B|,
where r_{B,eta} is the central order of the associated Hecke L-function. These are nonnegative integers by entireness, but their weighted difference is not known. The finite affine image and its Chebotarev densities do not establish this difference or link it to the original rank. The sign of coefficients prevents deducing a one-sided central bound from entireness alone.

The classification also gives explicit counts. Rank-one dual matrices with exactly one nonzero row give 2(p+1) orbits of size p-1, with stabilizer size p-1 and p-1 characters each. Rank-one matrices with two nonzero proportional rows give p+1 orbits of size (p-1)^2, stabilizer trivial. Rank-two matrices give p(p+1) orbits of size (p-1)^2, stabilizer trivial. Together with (p-1)^2 inflated characters, the sum of squared degrees is p^4(p-1)^2 as required. The exact additive Fourier sums are checked by the companion JS for p=5,13: enumerate invertible matrices, count the values of the dot product against representatives of ranks 0,1,2, and use the exact identity sum of the nontrivial p-th roots of unity=-1. No numerical evaluation of complex roots of unity and no prime-density sampling. The checks concern the algebraic coefficients, not the analytic orders.

## 4. Research boundary

This completes an analytic bridge for finite Kummer statistics, with a precise obstruction: centering removes the original L-function and introduces unknown central orders of auxiliary Hecke functions. Without centering one retains the original order multiplied by a known coefficient but also those other unknown orders. The identity itself therefore does not solve for the original order. Proving cancellation or nonvanishing of the auxiliary central orders, and obtaining a separate arithmetic determination of the weighted series, would require new results. Even a general nonvanishing theorem for all the auxiliary twists would not alone determine the original central order from the centered series.

The construction applies to the actual saturated E_34,p=5 and E_210,p=13 fixtures and, at the representation-theoretic level, all finite products of the previous theorem. No central L-values of auxiliary extensions have been computed. No passage to growing fields, no uniform zero-free region near the central point, and no unsmoothed prime-sum asymptotic has been proved. A new central reciprocity law, rather than further fixed-level densities, remains necessary.

Handoff: proved monomiality directly, derived the meromorphic weighted prime identity with the exact prime-square subtraction and central residue, and computed centered Fourier coefficients. Ran exact finite combinatorial checks. External analytic input is classical Hecke theory; references checked at theorem/excerpt level, no full source proof audit or formal proof verification. No repository-wide test suite, no explicit field polynomials, no complex rank converse, no full Sha result or general BSD proof. No priority claim.
