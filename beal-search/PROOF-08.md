# PROOF-08 — square-coordinate refinement of the Frey sieve

## Scope and dependencies

Continue PROOF-07 for the exponent multiset {3,4,13}. Write a=U^2, b=V, c=W, with U the positive fourth-power base and V,W signed cube and thirteenth-power bases as in PROOF-07. The primitive nonzero signed solution satisfies a^2+b^3=c^13. We use published theorems; no GRH, abc or newly claimed global proof. All orientations are included by the signed reduction.

Primary source: Freitas, Naskrecki and Stoll, *The generalized Fermat equation with exponents 2, 3, n*, Compositio Math. 156 (2020), 77–113, DOI 10.1112/s0010437x19007693. Author's final manuscript https://www.mathe2.uni-bayreuth.de/stoll/papers/genfermat-final.pdf : Lemma 2.3 (printed p.5), Tables 1–3 (pp.9–10), Theorem 5.1 (p.16), Lemmas 5.2–5.3 (pp.18–19), Lemma 8.2 (p.37). Use the final manuscript, not the older export with different row numbering.

## 1. Restrict the twist support

Lemma 8.1 supplies irreducibility for p=13. Lemma 2.3 chooses a twist d from D={+/-1,+/-2,+/-3,+/-6}, and Theorem 5.1 refines the symplectic type of that congruence, replacing an isogeny representative where required. For p=13 the 54a class does not occur in that theorem; Lemma 8.2 and its proof remove the CM candidates, leaving a symplectic isomorphism of E^(d)[13] to F[13] for F in {96a2,864a1,864b1,864c1}. We use this existential choice of d, not a claim that arbitrary alternative twists are impossible. The 96a1 to 96a2 change is by a rational 2-isogeny and does not change d. A degree-2 isogeny is anti-symplectic modulo 13, since 2 is a nonsquare modulo 13. The earlier Stage 07 list of 64 combinations was a safe overapproximation including 13 in the support; its traces apply equally to E^(d) versus F or E versus F^(d) because quadratic characters are self-inverse. Intersecting with D is valid for this chosen symplectic representative.

## 2. Square coordinate at 2

Since a=U^2, a mod 4 is 0 or 1. In the final manuscript's Table 1, the relevant inertial types for the four F candidates occur only in rows i2=2,5,6 (row 3 requires a=2 mod 4, impossible). Write D_even={+/-2,+/-6}.

At p=13, (2/13)=-1. By Lemma 5.2:
- Row 2 with odd d: the comparison with 864b1 is symplectic, with 864a1 anti-symplectic. Here a=0 mod4 and b=1 or 5 mod8.
- Row 2 with even d: the types reverse. Here a=0 mod4 and b=3 or 7 mod8.
- Row 5: a=1 mod4, b=2 mod8, d in D_even. Comparison to 864c1 and 96a1 is symplectic. Composition with the 2-isogeny to 96a2 is anti-symplectic. The exclusive local type in Lemma 5.2 rules out a global symplectic isomorphism to 96a2. Hence this entire candidate curve disappears.
- Row 6: a=1 mod4, b=6 mod8, d in D_even. Comparison to 864b1 is symplectic and to 864a1 anti-symplectic.

The local criteria allow an unramified quadratic twist; retaining all permitted signs of d in each row is conservative, not sufficient for actual local Galois isomorphism.

IMPORTANT: the row-2 odd-d option for 864b1 must be included in the theoretical table. It is absent from the Stage 07 surviving list after restriction to D: the sole remaining d for 864b1 is -6. The simplified implementation local() uses this invariant of its Stage 07 input; the independent verifier includes the general row-2 odd-d option. It is not a universal rule that 864b1 requires odd U.

## 3. Square coordinate at 3

The only square residues modulo 9 are 0,1,4,7. In Table 2, row 3 and row 4 require a=+/-3 mod9, impossible. Table 3 then forces:
- For 864a1, row 7 at 3: a=1,4,7 mod9, b=1 mod3.
- For 864b1 or 864c1, row 5 at 3: a=1,7 mod9, b=0 mod3.

Here (3/13)=1; the relevant comparison types of Lemma 5.3 do not give further sign restrictions. Intersect with the 2-adic conditions and Stage 07 trace survivors. Four combinations remain:
- 864a1, d=2: (a mod36,b mod24) in {4,16,28} x {7,19};
- 864b1, d=-6: (a mod36,b mod24) in {1,25} x {6};
- 864c1, d=2 or -6: (a mod36,b mod24) in {1,25} x {18}.

There are 12 twist-associated classes (10 distinct residue pairs). Every surviving class has a witness modulo 72 with c a unit at 2 and 3. This check is not sufficient for a p-adic or global point on a twist.

## 4. Corollaries

In every orientation c is coprime to 6: a^2+b^3 is odd and nonzero mod3 in each class. U is not divisible by 3. If U is odd then b=6 or 18 mod24, hence v2(b)=1 and 3 divides b. If U is even then b=7 or 19 mod24, hence b is odd and b=1 mod3. For A^3+B^4=C^13 substitute (U,b,c)=(B,A,C). For other orientations the signed b residue must be translated using PROOF-07.

Reapply the exact Stage 07 Frobenius trace profiles at all 43 primes to the four surviving combinations. The complete forbidden zero-coordinate list has 90 entries, 20 more than previously. No all-unit branch was excluded at any tested prime. The newly completely forbidden primes for the product U V W are 23,107,137,139,163,191,199 (in addition to the nine Stage 07 primes). These constraints use global modularity and are valid for any size of bases, conditional only on the cited established theorems and correctness of the finite computations.

## 5. Remaining obstruction

None of the four combinations has yet been contradicted. In particular modular congruence compatibility is not a rational point classification. The associated symplectic modular curves X_F(13) have genus 50, and the two d values attached to 864c1 do not count as separate isomorphism classes of X_F(13). A complete argument needs to exclude all admissible rational points with the required square-coordinate condition, or to obtain a stronger global obstruction. The result is not a solution of (3,4,13), not a proof of Beal, and not a claim of research priority.