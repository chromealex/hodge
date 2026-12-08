# BSD — exact specialized rank and trivial 2-primary Sha under a prime-value criterion

Follow-up to theory-constructive-family-generic-basis.md at b4a7e332. We prove one uniform specialization criterion for the Rubin–Silverberg subfamily over Q, rather than incorrectly using generic rank as a fiberwise upper bound. The implication is unconditional for each parameter satisfying its explicit primality hypothesis; infinitude of parameters satisfying it is conditional on Schinzel's hypothesis H. This does not prove analytic rank two or full BSD, and does not resolve the universal rank-two converse. No mathematical priority is asserted.

## 1. Statement

Let t>=5 be an odd integer not divisible by 3. Suppose all three integers
    A=t^2+4, B=t^2-2, C=t^2-8
are prime. Put F=ABC, N=6F and E=E_N:y^2=x^3-N^2*x.

Then
    rank E(Q)=2,
    Sha(E/Q)[2^infinity]=0.

Moreover P=(F*B,F^2) and Q=(-2*F*C/t^2,8*F^2/t^3) generate the free part up to finite odd index. This does not assert saturation at odd primes.

The lower bound rank>=2 and independence of the images of P,Q and the two independent rational 2-torsion points modulo doubles were established by the elementary sign and valuation argument in theory-constructive-rank-two-family.md. That proof applies to these parameters without using primality or assuming BSD.

## 2. Uniform Monsky matrix

Reference: M. Watkins, S. Donnelly, N. D. Elkies, T. Fisher, A. Granville and N. F. Rogers, Ranks of quadratic twists of elliptic curves, Publications mathematiques de Besancon (2014), 63–98, DOI 10.5802/pmb.9, https://www.numdam.org/item/10.5802/pmb.9.pdf . Section 4.1 on printed page 69 (zero-based PDF index 7) was visually inspected. We use its even squarefree n formula exactly, with the convention that a quadratic residue symbol +1 maps to 0 and -1 to 1.

The four odd primes of N, in order, are (3,A,B,C), all distinct since t>=5. N is squarefree. Since t is odd and not divisible by 3, t^2=1 mod 24. Hence
    (3,A,B,C) = (3,5,23,17) mod 24.

Write R_ij=[p_j/p_i] for i!=j and choose diagonal entries so that each row sum is zero in F_2. For the off-diagonal entries involving 3 use the displayed residues and quadratic reciprocity. For the remaining entries reduce numerators using A-B=6, A-C=12 and B-C=6. In particular
    (B/A)=(-6/A)=+1,  (C/A)=(-12/A)=-1,
    (A/B)=(6/B)=+1,   (C/B)=(-6/B)=-1,
    (A/C)=(12/C)=-1,  (B/C)=(6/C)=-1.
Also (3/A)=-1, (3/B)=+1, (3/C)=-1; all A,B,C equal 2 modulo 3.

Thus
    R = [1 1 1 1
         1 0 0 1
         0 0 1 1
         1 1 1 1].
The diagonal matrices D_2 and D_-1 have diagonal entries (1,1,0,0) and (1,0,1,0) respectively.

The even Monsky matrix M is the block matrix
    M = [[D_2,R+D_2],[R^T+D_2,D_-1]].
Explicitly its rows are
    10000111
    01001101
    00000011
    00001111
    01011000
    11010000
    10110010
    11110000.
Its reduced row echelon form over F_2 is
    10000100
    01000001
    00100000
    00010101
    00001100
    00000011
    00000000
    00000000.
These row reductions were checked using exact binary elimination in this session. No enumeration of curves was performed. The rank is 6, nullity 2. Monsky's formula therefore gives dim_F2 Sel_2(E/Q)/E(Q)[2]=2. Here the torsion subgroup in the quotient is understood via its Kummer image; it has dimension 2 by the prior independence proof.

## 3. Arithmetic conclusions

The Kummer exact sequence
    0 -> E(Q)/2E(Q) -> Sel_2(E/Q) -> Sha(E/Q)[2] -> 0
implies rank E(Q)+dim_F2 Sha(E/Q)[2]=2, since E(Q)[2] has dimension 2. The explicit two independent points force rank>=2, so the rank is exactly two and Sha[2]=0. A nonzero element of 2-power order would have a nonzero multiple of order 2, hence Sha[2^infinity]=0.

The previously proved independent images of P,Q modulo 2 in the free quotient of the Mordell-Weil lattice now span that quotient modulo 2, since the free rank is 2. Therefore the finite index of their span in the free lattice is odd. There is no claim of odd-prime saturation or of finiteness of any odd-primary Sha.

A concrete non-vacuous parameter is t=5: A=29, B=23, C=17, giving N=68034. These are primes by elementary trial division up to their square roots. The statement above applies directly to this specialization. This example is illustrative, not the proof of the general implication.

## 4. Infinitude is a separate open prime-values problem

For t=6u+5 consider the three quadratic polynomials
    (6u+5)^2+4, (6u+5)^2-2, (6u+5)^2-8.
Each has positive leading coefficient and is irreducible over Q, since none of -4,2,8 is a rational square. There is no fixed prime divisor of their product. For primes 2 and 3, t is respectively odd and nonzero mod 3, so none of the factors vanishes. For every prime l>=5, choose u so t=0 mod l (6 is invertible); the three values become 4,-2,-8, all nonzero modulo l.

Thus the tuple meets Schinzel's hypothesis H: irreducibility, positive leading coefficients, and no fixed prime divisor of the product. See A. Bodin, P. Debes and S. Najib, The Schinzel hypothesis for polynomials, Trans. AMS 373 (2020), 8339–8364, DOI 10.1090/tran/8198 (published abstract checked for context). Under the classical integer-prime hypothesis H, infinitely many positive u have all three values prime. The resulting N are squarefree and strictly increasing, hence give infinitely many distinct twists of rank exactly two with trivial 2-primary Sha.

We have NOT proved hypothesis H or infinitude of these simultaneous prime values. Unconditional infinitude of the previous rank-at-least-two family is a different result and does not supply this missing prime-value assertion. We do not infer analytic rank from rank or from a trivial 2-primary Sha group. A genuine analytic rank-two result would require independent input. No full BSD proof follows.

## 5. Verification scope

Exact binary matrix reduction was performed; no curve census, independent computer-algebra rank computation, or proof-assistant verification was run. The rank statement for the prime-value subfamily follows from the uniform residue-symbol derivation, the cited theorem, and the previous explicit lower-bound proof. The broader original problem remains open.
