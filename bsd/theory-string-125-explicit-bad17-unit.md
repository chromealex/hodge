# BSD-STRING-125 — independent explicit relative-unit certificate at the bad prime 17

## Result and provenance

For E34: y^2=x^3-1156x, this stage completes the independent bad-17 class-rank certificate, under the explicitly cited, previously established CM and class-number inputs in the repository. It proves v17(h(L))=1 and Sha(E34/Q)[17^infty]=0 without GRH, BSD, Sha finiteness, a conjectural rank-two class, the provisional PARI class number, or the preprint's unit data. It does NOT prove h(L)=68, all-prime finiteness, the complex BSD formula, or a new theorem in the literature. Jaswal's Dec 9 2026 preprint already claims this prime and all p<=840000, https://manvirjaswal.github.io/papers/congruent-rank-two/; abstract and theorem 1.3 checked. This is newly independently certified coverage within this research line, not a previously unknown prime in the literature.

Inputs: theory-heat-bad17-character-descent.md (CM character and exact descent dim Sha[17]=d_rho-1); theory-heat-bad17-discriminant-descent.md (h(M)=1 unconditionally); theory-heat-bad17-relative-regulator.md (rigorous analytic A and R(M) intervals, relative regulator identity and Friedman lower bound); STRING-124 (orbit and saturation). These are not new assumptions of unproved conjectures. They are retained proofs, not re-formalized in this stage. In particular use [L:K]=16, cyclic group, all primes over 2,17 have nontrivial inertia, and R(L)>27, R(M)<24. The preprint's assertion v17(h(L))=1 is not used as input.

## 1. Explicit construction in the actual field

Let K=Q(i), E0:y^2=x^3-x, alpha=1-4i and alpha'=1+4i. Choose nonzero P in E0[alpha], Q in E0[alpha']. Define F=K(E0[17],sqrt(2)). The Weil pairing gives mu_17 in F, and the quadratic Gauss sum gives sqrt(17) there. Hence sqrt(34) is in F. The quadratic twist isomorphism E0->E34 over F is (x,y)->(34x,34 sqrt(34)y). In particular L=K(E34[alpha]) is a subfield of F.

Each h in Gal(F/K) acts by P->a0 P, Q->b0 Q, sqrt(2)->e0 sqrt(2), with a0,b0 in F17^*, e0 in {+1,-1}. The action on mu17 has exponent a0 b0 by the Weil pairing. The Gauss sum transforms by (a0 b0/17)=(a0 b0)^8, so the character rho on E34[alpha] is

    rho(h)=a0^9 b0^8 e0 in F17^*.

Its image is F17^* by the inherited conductor calculation. It is not necessary to assert that all 512 possible triples occur as Galois elements.

Take T=(i,1-i), a point of order four with 2T=(0,0). Its tangent function is

    f(x,y)=y-(1-i)+2(x-i)/(1-i),

with divisor 2[T]+[(0,0)]-3[O]. Take T_e=(1+e sqrt(2), e sqrt(2)(1+e sqrt(2))) for e=+1,-1; both have order four with double (1,0). For each c in F17^*, define a product of 32 explicit factors by

    v_c = product_{1<=a,b<=16, e=+/-1, a^9 b^8 e=c mod17}
                f([a]P+[b]Q+T_e).

Each factor is nonzero: its 17-primary component is [a]P+[b]Q != O, whereas f's zeros and poles have 2-power order. The same proof applies to reduction at every prime outside 2,17: E0 has good reduction there, and reduction is injective on the prime-to-residue-characteristic 68-torsion. The coordinates and f's coefficients are integral there and f is nonzero modulo the prime. Thus v_c is an S-unit for S over 2,17.

Under h, the entire set of factors of v_c maps bijectively to those of v_{rho(h)c}; this is a reindexing of the full ambient tuple set, whether or not the ambient set equals the actual Galois group. Hence v_c belongs to L, the fixed field of ker rho. Let g in Gal(L/K) satisfy rho(g)=3 (a generator), sigma=g^8. Then sigma(v_c)=v_{-c}. Set

    u=v_1/v_{-1}.

Its relative norm to M=L^<sigma> is exactly one. At each prime of L over 2 or 17, the inertia subgroup is nontrivial in C16, hence contains its unique element of order two sigma. Therefore valuations of v_1 and sigma(v_1) there agree. Outside 2,17 both are S-units. Thus u is an actual global unit in L, not a formal or provisional norm-one candidate.

## 2. Finite-field saturation of the actual orbit

Take q=295937=1+544^2, q-1=1024*289. Trial division certifies primality, and 3 is a primitive root by the two prime factors 2,17 of q-1. In F_q take

    i=544, sqrt(2)=71804,
    P=(35445,43149), Q=(42040,233507).

Exact group arithmetic checks the curve equation, [17]P=[17]Q=O, and [i]P=[13]P, [i]Q=[4]Q. Their different eigenvalues and nonzero coordinates prove independence. Thus all E0[17], i, sqrt(2) are rational in the residue field and q splits completely in F. At a place above q, reduction identifies the 17-torsion, so the chosen P,Q can be used as lifts. Changing either generator or the sign of sqrt(2) only permutes the v_c by multiplication of c by a common unit; it replaces u by a Galois conjugate. No compatibility of independently selected complex and finite-field generators is needed for either orbit regulator or index.

Evaluate the 512 tangent factors exactly. For c=1..16 the products are

    232614,131941,117012,114434,144243,57755,254959,220197,
    56583,236058,45504,195060,199624,221425,198187,158868.

The logs of u,g(u),...,g^7(u), computed by raising to (q-1)/289 and taking discrete logs to 3^1024, are [52,95,193,275,186,252,161,72] modulo 289. The other eight logs are negatives. Fourier evaluation of this polynomial at the eight roots of X^8+1 modulo289 (odd powers of 3^17) yields

    [285,82,152,10,243,117,156,238].

The negacyclic determinant is, up to sign, their product =204 mod289, divisible by17 but not289. The eight residue maps on the full rank-eight relative unit lattice B kill torsion (w_L=4) and factor through B/289B. The orbit matrix is their matrix composed with the inclusion of the orbit lattice. Thus if I is the index of the orbit lattice, its determinant valuation is at least v17(I). Consequently v17(I)<=1. In particular these are actual unit residues, not synthetic tests. The nonzero real determinant below independently proves rank eight.

## 3. Certified complex regulator without fundamental-unit search

The x polynomial for E0[alpha], obtained by substituting 34x in the E34 factor of HEAT-037 and normalizing, is

    17x^8-68(1+i)x^6+(102-68i)x^4+(-68+68i)x^2+1+4i.

An independent SymPy calculation in Q(i)[x]/(f) checked both exact duplication identities x([4]P)=-x(P) and y([4]P)/y(P)=-i with invertible denominators. Thus its roots yield the required nonzero kernel points; no root-selection by approximate character is used. Conjugation supplies Q.

The script string-bad17-explicit-unit.mjs uses decimal centers only to propose roots; it rigorously proves the x disk (radius 10^-55) by Rouche comparing the linear term against the rest of the shifted polynomial. It then proves the y disk (radius 10^-50) uniformly for all x in the certified enclosure by the same linear-term test on y^2-(x^3-x). Using rectangular complex intervals, it evaluates all group additions and the 512 nonzero tangent values. Every denominator used is certified nonzero. All real interval endpoints are integers in units of 10^-200, multiplication/division rounded outward by integer floor/ceiling, square root by integer sqrt, logarithm by range reduction to [1,2] and 120 terms of the atanh series with remainder bounded by 2|z|^241/(241(1-z^2)). No numerical elliptic-function values enter the proof. A preliminary 100-digit scale was insufficient for the x root test and failed safely; the 200-digit version passes. Independent mpmath interval computation at 100 digits also reproduces the enclosure (not relied upon for proof).

Put U_j=2 log|v_(3^j)/v_(-3^j)|. These are the weighted logs of u over the sixteen complex places of L, taken in the embedding fixing i; U_(j+8)=-U_j. The orbit regulator is the determinant in absolute value of (U_(j+k))_{0<=j,k<=7}, keeping one place from each pair above M. Interval Gaussian elimination with certified nonzero pivots gives

    9113622725793923.21333107203502122819 < R_u
    R_u < 9113622725793923.21333107203502122897.

The regulator is strictly positive, proving independence of the eight conjugates and the finite index I.

## 4. Rational reconstruction and the arithmetic conclusion

Inherit the rigorously enclosed analytic product

    56960142036.21202008331920021842 < A
    A < 56960142036.21202008331920021934.

The previous relative regulator calculation gives A=h(L)J R^- with J=[Lambda_M:N Lambda_L] dividing 2^7 (and h(M)=1), and R_u=I R^-. In particular

    A/R_u=h(L)J/I.

The inherited lower bound R(L)>27 (Friedman) and R(M)<24 give I=R_u J R(M)/R(L)<2*10^18=B. The exact verifier proves R_u<10^16 and the stronger explicit index inequality 128*24*R_u/27<B. It proves the whole interval for A/R_u is strictly within 1/(160000 B) of 1/160000. Distinct rationals of denominators at most B and 160000 respectively differ by at least 1/(160000 B). Therefore exactly

    A/R_u=1/160000,     I=160000 h(L) J.

The integer 160000 is prime to17, as is J. Hence

    v17(h(L))=v17(I)<=1.

By the already established local descent d_rho>=1 from the rational rank two, and d_rho<=v17(h(L)), so d_rho=1 and v17(h(L))=1. The equality dim_F17 Sha(E34/Q)[17]=d_rho-1 now gives zero. Primary torsion implies Sha(E34/Q)[17^infty]=0. No parity argument is needed because the bound is <=1 rather than <=2. This does not certify any other prime.

## 5. Reproduction, audit and scope

Run node bsd/string-bad17-explicit-unit.mjs (pure JS BigInt, no dependencies), plus the inherited exact analytic and discriminant scripts in their respective handoffs. Actual execution of the new verifier in the connector JavaScript runtime PASS: two root tests, 512 complex tangent factors, 512 exact finite-field tangent factors, 16 finite products, 8 logs/Fourier factors, determinant 204 mod289, exact rational reconstruction. Independent SymPy duplication identities and Python finite-field/interval computations PASS. Full repository test suite not run. The analytic input interval was inherited from two prior exact replays, not recomputed in this stage. The first 100-digit BigInt attempt failed as described and was replaced before commit. No claim that a program test is itself a mathematical proof of the inherited theorems.

Prior art: Jaswal, Tame theta elements and the Tate–Shafarevich group of congruent number curves of rank two (Dec 9 2026), theorem 1.3 and Lemma 8.6, already states the same 17-primary vanishing and uses a class-number/regulator certificate; our construction did not obtain his data. Explicit units from CM torsion values and norm maps are classical (Robert, de Shalit, Schertz, Complex Multiplication). Friedman regulator bound is classical. Novelty of the particular tangent-function product and compact single-orbit certificate is not established by this search. Treat as a candidate specialized independently reproducible certificate only, not a priority claim.

Handoff: close the previously open independent bad-17 arithmetic task. Record distinction between independent closure and novel coverage relative to literature. The all-prime scalar/nonvanishing problem remains unchanged. Do not claim that explicit relative units for a single bad prime yield a uniform bound at varying p; the orbit dimension, characters and regulator complexity change. A new stage must be separately screened for genuine all-prime progress.
