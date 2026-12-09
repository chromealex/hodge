# BSD-ARITH-22 — all-weight specialization, finite coefficient ideals and direct torsion formula

Base a26ceaca8d2ff67bb794494f4f91f0cae2db3323. Continue the arithmetic branch instead of escalating geometric degrees. We verify the assumptions and coefficient expansion of ARITH-21 against Jaswal's actual preprint, extend its stated inert-prime inequality to every weight satisfying the divisibility condition, and obtain a stronger finite coefficient test. No actual critical value is evaluated, no new prime is closed, no uniform nonvanishing is proved.

## 1. Source verification and inherited hypotheses

Source: M. Jaswal, Tame theta elements and the Tate–Shafarevich group of congruent number curves of rank two, 9 December 2026 preprint, DOI 10.5281/zenodo.24993588, https://manvirjaswal.github.io/papers/congruent-rank-two/ . The PDF linked on the author page was opened successfully; zero-based pages 35–38,42–44,46–47 were visually inspected in this turn. Equation (6.2) defines V_j, (6.3) bounds the regularized theta coefficients, (6.5) gives the finite falling-factorial expansion, and the proof of Lemma 6.2(i) explicitly puts each regularized coefficient in K(Q). Thus the unramified integral valuation argument in ARITH-21 is legitimate conditional on the source's coefficient bound. Printed page 47 gives the exact weighted-sum identity for D>0, rather than a weight-dependent normalization unit.

Take E=E34 and good inert p>=7 as in ARITH-21; rank two, root number +1. Write s_a=log_p|Sha(E/Q)[p^a]|. All conclusions using Proposition 6.4 and Lemma 3.3 are deductions from that preprint, not independent verification of its Euler system or Fitting input. No assumption of finiteness of the entire Sha.

## 2. Strengthening the stated inequality

For every positive j and a>=1 with p^(a-1) dividing j, the proof of Theorem 1.2 yields

    2a+s_a <= v_p(V_j).

Indeed Proposition 6.4(i) is for arbitrary j>=1 and e>=1, and its part (ii) identifies the kernel of the local reduction with the Kummer image whenever p^(a-1)|j and 1<=a<=e. The character theta takes values in 1+pO, so theta^j agrees with augmentation modulo p^a. Apply the same determinant presentation (Lemma 3.3) as in the proof of Theorem 1.2: the length of the cokernel modulo p^a is 2a+s_a by Lemma 6.5, and the valuation of the determinant modulo p^e is at least min(e,2a+s_a). Its value times the auxiliary scalar agrees with V_j times a unit; the scalar is integral. Taking e>v_p(V_j) proves the stated inequality. The nonzero V_j assertion in section 6.1 ensures a finite valuation for positive j. No new arithmetic comparison is assumed beyond the cited statements. This is simply the full divisibility range of the source's proof (the theorem itself states j=p^(a-1)); it is not a new Euler system theorem.

## 3. Uniform direct four-torsion-coefficient expression

Use the convergent expansion V(X)=sum_l C_l (X)_l =sum_n b_n X^n of ARITH-21, with b0=b1=0. Set

    W_l(p) = (4f)^(-1) sum_c conjugate(psi^0(c)) K^o_{pl,l+1}(Q_c).

Here f=136, Q_c are the same fixed f-torsion points of the preprint and psi^0 is its finite character. For l=1,2,3,4 the condition l+1>=ph in (6.5) forces h=0, as p>=7. Therefore exactly

    C_l = (p/u_p)^l W_l(p),  1<=l<=4.

Write q=p/u_p. Using v_p(C_l)>=4 for l>=5, the ordinary coefficients modulo p^4 satisfy

    b1 = C1-C2+2C3-6C4 = 0;
    b2 = C2-3C3+11C4 = C1-C3+5C4;
    b3 = C3-6C4;
    b4 = C4.

All equations here are congruences modulo p^4. In particular

    b2/p² = W2/u_p² - 3p W3/u_p³ + 11p² W4/u_p⁴ (mod p²).

Each displayed summand is integral by the coefficient estimates (W3 has valuation >=-1 at p=7, >=0 at p>=11; W4 >=-1). This expression uses a fixed torsion field but not fixed rational functions: both the theta regularization and indices pl depend on p, as does u_p. No independence of p is established. This is the precise obstruction to turning the formula into a single global integer.

For p>=11 the bound of ARITH-21 at l=3,h=0 is (9p-16)/(4(p-1))>2, so v_p(C3)>=3. Also v_p(C4)>=3 and C_l>=4 for l>=5. It follows b3,b4 are in p³ Z_p, and

    V_1 = b2 mod p³.

Hence the original one-value test and the second-coefficient test cannot differ at their first normalized digit for p>=11. Any extra strength of the latter must be at precision p^4 or higher. At p=7 we do not claim this congruence.

## 4. Three-value test: stronger than testing only b2

From the full-weight estimate with a=1, each positive j satisfies 2+s_1<=v_p(V_j). If Sha[p] is nonzero, s_1 is an even integer >=2 by Lemma 6.6(i), so V_j is divisible by p^4 for every j.

Modulo p^4 the analytic series is the polynomial b2 X²+b3 X³+b4 X⁴ (since b0=b1=0 and the tail starts at l=5). For j=1,2,3 put Y_j=V_j/j². Interpolating this quadratic yields

    b2 = 3Y1-3Y2+Y3,
    b3 = (-5Y1+8Y2-3Y3)/2,
    b4 = (Y1-2Y2+Y3)/2      (mod p⁴).

The matrix is invertible over Z_p because p>=7. The following three conditions are equivalent, and each is sufficient for Sha[p^infinity]=0:

    some V_j, j=1,2,3, is nonzero mod p⁴;
    some of b2,b3,b4 is nonzero mod p⁴;
    some of C1,C2,C3,C4 is nonzero mod p⁴.

For the third equivalence use the invertible integral triangular change between ordinary and falling-factorial coefficients and b1=0. For the arithmetic implication use the full-weight inequality and parity. Sha[p]=0 implies Sha[p^infinity]=0 even without assuming finiteness, since any nonzero p-primary torsion element has a nonzero multiple of order p. This test is algebraically at least as strong as ARITH-21's b2-only test at precision p^4. It does not assert an actual new prime witness or strict improvement for E34. Model examples with b2=0, b3 nonzero show why the criterion is not formally equivalent to the b2 test alone; they are not actual L-values.

## 5. General finite coefficient ideal test

For arbitrary a>=1, m>=1, set G_a(U)=V(p^(a-1)U). The coefficient bound of ARITH-21 implies v_p(b_n)>=ceil(n/2) for n>=1, by summing only l>=n in the falling-factorial expansion. Therefore modulo p^m, G_a is represented by a polynomial of degree at most

    D=floor(2(m-1)/(2a-1)).

Its constant and linear terms are zero. When 2<=D<=p-1, the coefficient ideal modulo p^m is exactly the ideal generated by its values at U=1,...,D-1. Divide the values by U² (units) and use the square Vandermonde matrix for degrees 0,...,D-2. Its determinant is a product of differences of distinct residues and is a p-unit. Consequently if 2a+s_a>=m then every coefficient of G_a is divisible by p^m. Conversely if any coefficient is nonzero modulo p^m, then

    s_a <= m-2a-1.

This is a finite-length bound valid for the specified degree range and all such a,m, not a proof of global finiteness. When D<2 the polynomial is zero, giving no test; when D>=p this argument cannot use that Vandermonde matrix and no conclusion is claimed. At a=1,m=4 the sharper tail bound improves D from 6 to 4, yielding Section 4. The conditional all-inert-prime goal is now to prove that these coefficient ideals are not contained in p^4 at every sufficiently large inert p. Nothing in the finite matrix argument proves that statement.

## 6. Verification, scope and handoff

The accompanying script was executed in the actual container. It checked the exact interpolation and basis-change identities, 108 nonzero Vandermonde determinants across eight inert primes and permitted precision ranges, and all 14641 coefficient model triples (b2 in p²Z/p⁴, b3,b4 in p³Z/p⁴) at p=11. There were 120 model triples where V1=0 mod p⁴ but another value is nonzero and 120 with b2=0 and higher coefficient nonzero. These are formal polynomial models only; they need not arise from E34, and cannot be counted as arithmetic certificates. No actual critical value computed; no new primary closed; no repo-wide suite. Standard interpolation and the source's full-weight specialization ingredients are prior art. The precise combination with the ARITH-21 tail and fixed-torsion formula is a specialized deduction with priority unverified. Banwait arXiv:2609.08431 treats related ordinary-prime coefficient tests; Chang–Xiao arXiv:2611.38422 treat a different supersingular curve with fixed-prime computations (abstracts consulted). No comprehensive literature or independent deep-input review.

Next actual constructive bottleneck: derive a uniform residue formula for W_l(p) or a bounded-degree p-independent algebraic invariant controlling at least one of C1..C4; otherwise this is merely a finite-prime algorithm. Avoid repeating certificate refinements unless an actual critical-value witness or cross-prime mechanism is obtained.
