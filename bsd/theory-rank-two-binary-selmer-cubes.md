# BSD — arbitrary pure-Selmer cubes, a rank-drop obstruction, and integral interpolation

Follow-up to theory-rank-two-atkin-lehner-positivity-obstruction.md at 715fa694. We study the binary-family transfer strategy rather than computing more class groups or isolated derivatives. We construct cubes of arbitrary dimension on which the pure 2-Selmer space has constant dimension, and show with an exact Tunnell certificate that this does NOT preserve rank or the full 2-primary Selmer corank. We also isolate an elementary integral interpolation lemma applicable to a hypothetical second-derivative coordinate. Neither supplies that arithmetic coordinate or its bounded valuation. No general rank-two converse is claimed.

## 1. Scope of the source method

OpenAI, Goldfeld's analytic density conjecture and the 2-converse for elliptic curves, October 7, 2026 revision, https://github.com/openai/math/tree/main/preprints/Goldfelds-analytic-density-conjecture-and-the-2-converse-for-elliptic-curves-October-7-2026 . The abstract states a converse for full 2-power Selmer coranks zero and one, not two. We checked the September 23 source, sections 00-introduction.tex and 01-arithmetic-transfer.tex at https://github.com/openai/math/tree/main/preprints/Goldfelds-analytic-density-conjecture-and-the-2-converse-for-elliptic-curves-September-23-2026/build/sections . The strategy uses compatible integral determinant coordinates from Kato or Heegner classes, valuation bounds on the punctured binary families, and congruence with the missing vertex. These three inputs are distinct. The cited manuscript is a preprint; we have not independently verified its full proof or its revised technical hypotheses. We do not apply its transfer theorems to corank two.

In particular the ordinary central Kato coordinate vanishes on an entire positive-rank family, and the ordinary first-derivative Heegner formula does not detect a second derivative (the earlier base-change argument). Replacing either coordinate by a formal symbol called a second derivative does not supply an integral interpolation theorem.

## 2. Arbitrary binary cubes with the same pure Selmer dimension

Let D>0 be even squarefree, D=2 mod 8, and write its odd prime factors as S. Let E_D:y^2=x^3-D^2*x, and s(D)=dim_F2 Sel_2(E_D/Q)-2 (the rational 2-torsion has dimension two). The even Monsky formula gives
    M_D=[[U,R+U],[R^t+U,W]],
where U=diag([2/l]), W=diag([-1/l]), and R has off-diagonal entries [q/l] and zero row sums; [a/l] is 0 for quadratic residue and 1 for nonresidue. Then s(D)=nullity(M_D).
Source: Watkins, Donnelly, Elkies, Fisher, Granville and Rogers, Ranks of quadratic twists of elliptic curves, Publ. Math. Besancon (2014), 63–98, section 4.1, p.69 (PDF index 7 visually checked), https://www.numdam.org/item/10.5802/pmb.9.pdf .

For arbitrary b>=1 choose 2b distinct primes p_1,q_1,...,p_b,q_b, each 5 mod 8, outside S, with all pairwise quadratic symbols between distinct new primes +1 and with all symbols between new and old primes +1 in either direction. They can additionally be required to be quadratic residues at any prescribed finite set of odd primes outside D. Existence is elementary: at each successive step require the new prime to be 1 modulo each old, already chosen, or additional odd prime, and 5 modulo 8. The CRT gives a reduced residue class, and Dirichlet's theorem supplies infinitely many choices. Since the new prime is 1 mod 4, reciprocity gives the symbols in the other direction. The selected primes need not themselves be 1 modulo the other primes: the symbol conditions alone are sufficient.

For x in F_2^b set
    D_x=D*prod_j(p_j*q_j)^(x_j).
Distinct vertices give distinct squarefree positive twists, with D_x=2 mod 8. Each packet product is 1 mod 8, and is a square in every Q_l for l|D odd and every prescribed auxiliary odd prime, by Hensel's lemma. It is also a square in Q_2. Thus all vertices have the same local twisting squareclasses at the fixed places, including infinity, and the same root number +1 by the standard congruent-number root-number formula.

Every new prime has U=1, W=0, and a zero row and column in R, because all its distinct-prime symbols are +1. The old diagonal entries in R do not change. After permuting coordinates, the Monsky matrix is therefore
    M_(D_x) = M_D direct sum (direct sum over active new primes [[1,1],[1,0]]).
The two-by-two block has determinant one over F_2. In particular zero extension identifies the binary matrix kernels, so
    s(D_x)=s(D)
on the entire cube. This argument proves the construction for arbitrary b, even for the earlier eleven-prime base with its very large D. It is a statement about the finite 2-Selmer dimension and its Monsky coordinates, not an identification of higher Selmer groups or of the Mordell-Weil lattices.

If s(D)=2 then the Kummer exact sequence gives
    rank E_(D_x)(Q) + dim_F2 Sha(E_(D_x)/Q)[2] = 2.
In particular rank <=2 throughout. The finite Selmer calculation does NOT give a rank lower bound for the new twists. The rational points on the base curve cannot simply be transported through a nonsquare quadratic twist over Q.

## 3. An actual counterexample to rank preservation

Take the earlier rank-two base D=210 with s(D)=2 and Sha[2]=0. An explicit six-dimensional cube is obtained by the following twelve primes in order:
    109,421,1381,1429,6661,21589,79549,181981,532501,602221,1864549,2110021.
Pair consecutive primes. The script certifies primality by trial division, the residue conditions by the Jacobi algorithm, and the entire 64-vertex Monsky direct-sum identity (22272 matrix-entry comparisons) and nullity by F_2 row reduction.

At the first packet vertex D_1=210*109*421=9636690 we have s(D_1)=2. For this even squarefree integer let A and B be the numbers of triples (u,v,z) in Z^3 with
    4u^2+v^2+8z^2=D_1/2
and z even and odd respectively. The exact counts are A=2144, B=2272. The code counts nonnegative coordinates and supplies the exact sign multiplicities, using a table of integer squares. Since the count for coefficient 32 in place of 8 is exactly A (substitute z=2w), Tunnell's equality is equivalent to A=B, which fails. Tunnell's theorem implies this integer is not congruent, hence its elliptic curve has Mordell-Weil rank zero. In fact his explicit Waldspurger formula makes the central value nonzero when these counts differ; the rank-zero theorem gives finite Sha. Reference: J.B. Tunnell, A classical Diophantine problem and modular forms of weight 3/2, Invent. Math. 72 (1983), 323–334, DOI 10.1007/BF01389327; see Keith Conrad's statement of the representation-count criterion, https://kconrad.math.uconn.edu/ross2007/congnumber.pdf, Theorem 4.10 (search excerpt retrieved), and the explicit central-value formula in the Woodbury course notes, https://www.math.columbia.edu/~woodbury/research/ecnotes.pdf, Theorem 22.3.1 (search excerpt retrieved). We use only the nonvanishing implication, not a converse based on BSD. The two-dimensional finite Sha[2] now follows exactly from the Kummer sequence.

Thus the base has rank two and full 2-primary Selmer corank two, while this other vertex has rank zero and full 2-primary corank zero, even though their pure finite Selmer dimensions and all fixed local twist squareclasses agree. This disproves the naive assertion that the invertible new Monsky blocks alone preserve the full corank two. It does NOT disprove existence of other cubes on which corank two is preserved.

## 4. An elementary bounded-denominator interpolation lemma

This is an independent algebraic sufficient condition for the proposed transfer, not a replacement for the arithmetic interpolation proofs of the cited preprint.

Let G=F_2^b and R=Z_2[G]. For x in G, let ev_x send the basis element [a] to (-1)^(a dot x). Take k elements F_i of R. For any positive integer m, if b>k*(2^m-1), there exists a nonzero x with
    ev_x(F_i) = ev_0(F_i) mod 2^m
for all i.

Proof: on the Boolean cube expand each character as prod_(j:a_j=1)(1-2*x_j). Therefore the difference f_i(x)=ev_x(F_i)-ev_0(F_i) has squarefree monomial coefficients divisible by 2^|S| on each nonempty S. Reduce these coefficients to nonnegative integers modulo 2^m and write their binary digits. The bit of f_i(x) at position j<m is, modulo 2, the coefficient of T^(2^j) in (1+T)^f_i(x); this follows immediately by multiplying the powers 1+T^(2^h) in characteristic 2. For a monomial x_S equal to 0 or 1, each coefficient digit at position h contributes a factor 1+x_S*T^(2^h). By the coefficient divisibility, h>=|S|, so its degree |S| in x is at most 2^h. Extracting T^(2^j) gives a polynomial bit of degree at most 2^j. This works even for negative original coefficients, since reduction modulo 2^m preserves the first m bits. The sum of degrees of all k*m bit polynomials is at most k*(2^m-1). The indicator that all of them vanish is their product of complements over F_2. When its degree is <b, its sum over the Boolean cube is zero in F_2: each monomial misses some variable and sums to an even integer. Thus the number of common zeros is even. The zero vertex is a solution, so there is another. This is a direct proof of the required Chevalley-Warning-style parity statement.

For a concrete missing-vertex consequence, suppose u_x=ev_x(F)/ev_x(G) for two elements of R, all denominators nonzero, v_2(ev_0(G))<=C and v_2(u_x)<=B for x!=0, with fixed nonnegative integer bounds B,C. If u_0=0, choose m=B+C+1 and b>2*(2^m-1). The lemma gives a nonzero x with numerator divisible by 2^m and denominator congruent to the base denominator, hence of valuation <=C. Then v_2(u_x)>=m-C>B, contradiction. A common fixed power of 2 clearing a bounded denominator may be absorbed into the bounds. This makes precise one purely algebraic part of the transfer even with compatible quotient coordinates; it does not assert that the actual rank-two arithmetic determinant coordinate has this presentation.

Uniform control is indispensable. For example the function u_0=0 and u_x=1 for all x!=0 is realized by evaluation of the rational group ring element [0]-2^(-b)*sum_a[a]. Its denominator grows with b, and it defeats transfer despite unit values away from zero. The delta-function formula is checked by orthogonality of characters. Thus arbitrary separate scalar normalizations at each vertex, or denominators growing with dimension, cannot be used to deduce a missing-vertex result.

The regression executes 128 deterministic pairs of integer group ring elements at b=7, m=2, verifying the even count and existence of a second common congruence vertex. These finite checks illustrate the lemma; its proof above is independent of them.

## 5. Precise remaining arithmetic tasks

For a rank-two analogue of the low-corank transfer one needs all of the following in a compatible normalization:
1. construct arbitrarily large punctured cubes with the required full Selmer corank and nonvanishing order-two complex coefficient (not merely pure Selmer dimension two);
2. a rank-sensitive arithmetic coordinate whose central specialization is zero if L''(E,1)=0, without assuming rank equality, and whose interpolation admits a uniformly controlled integral denominator or equivalent congruence property;
3. a bound on normalized valuations at nonzero vertices independent of cube dimension.

The cube theorem solves only a finite Selmer/local squareclass part of item 1. The actual rank-drop example rules out skipping the higher-Selmer control. Section 4 supplies an elementary algebraic implication once item 2 and the valuation bound hold, but no such rank-two coordinate is constructed. Using the cited preprint's rank-zero or rank-one coordinates cannot fill this gap, and assuming a rank-two BSD leading-term formula to obtain the valuation bound would be circular. Further work should focus on higher Selmer lifts (the Cassels pairing and 4-Selmer image) and on a second-derivative realization, not on treating finite kernel equality as rank equality.

## 6. Handoff

- Proven arbitrary-dimensional constant-pure-Selmer cube theorem by CRT, Dirichlet and the published even Monsky formula.
- Exact six-dimensional regression, 64 vertices, 22272 matrix entries; actual rank-zero counterexample at the first packet via Tunnell counts. No rank-two infinitude asserted.
- Proven elementary group-ring congruence/quotient transfer lemma and explicit growing-denominator obstruction; 128 finite paired group-ring checks.
- Source audit covers the September 23 introduction and transfer section, and October 7 abstract, not the full proof of the preprint. The Monsky formula was visually checked in the published PDF; the Tunnell criterion and central-value formula were checked in retrieved excerpts.
- All new JS calculations executed successfully. No repository-wide test suite or formal proof checker was run. No new central second-derivative nonvanishing, no full corank-two cube theorem, no general BSD proof or priority claim.
