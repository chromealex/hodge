# PROOF-F23 — completion of the singleton sieve through 1000

Continue F22 with L=641,751,881,971. For L=641 and 881
the projective line has exactly two S-fixed classes,
because -1 has two square roots mod L and one mod 2.
In the Manin presentation each fixed generator satisfies
2[x]=0 and can be set to zero over every tested F_m
(m>=5). All triangle relations are still included.
For L=751,971 there are no fixed classes.
There are four cusps, index 3*(L+1), no order-three
elliptic points and e2=2 for L=1 mod4, zero otherwise.
The genus is (L-3-e2)/4 and relative dimension is
(L+3-e2)/2, checked over all 23 characteristics.
Reference: Stein, Modular Forms: A Computational Approach,
https://www.wstein.org/books/modform/modform/modular_symbols.html,
refined presentation algorithm; F22 for the Hecke sieve.
The row-reduction algorithm stores only nonzero pivot entries.
The seven test primes 3,5,7,11,13,17,19 are a subset of
the F22 primes with fixed traces, so fewer tests are safe
whenever the common kernel becomes zero. Direct continued-
fraction and Merel actions are cross-checked as in F22.

Executed results:
L=641, level=1282, relative dimension=321, surviving characteristics=none.
L=751, level=1502, relative dimension=377, surviving characteristics=none.
L=881, level=1762, relative dimension=441, surviving characteristics=none.
L=971, level=1942, relative dimension=487, surviving characteristics=none.
92 systems and 141230 row cross-checks.
All eight F21 candidates through 1000 are excluded by F22/F23:
239, 263, 347, 463, 641, 751, 881, 971.
Under the exact hypotheses of F21 (three distinct prime
exponents in [5,101]), a singleton union of residual
odd supports implies an exponent 31 and L>1000.
This excludes no entire Beal signature, and does not
impose an upper bound on L. All four audits executed
separately after the combined initial run timed out;
standalone Node/Sage/PARI not separately executed.
The four JSON files store actual rank summaries and
fermatF23.json combines them. The F22 files are unchanged.
Mac BNF untouched.
