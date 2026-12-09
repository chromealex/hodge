# BSD heat — status of the "universal identity" C_(34,p)=1/2: what it is, why it is not provable now, and a 2852-pair census

Continuation of HEAT-033/034/035. Task: prove C_(34,p)=1/2 for every good p>=5, or find a counterexample. Result: **no counterexample** in 2852 exact (p,q) comparisons (689 test primes); **no proof**, and we explain why a proof for all p is not a realistic target: it is at least as strong as the rank-two Mazur--Tate--Tan refined conjecture for E34 at every tame level, and (through Jaswal's Theorem 1.1(ii), itself unverified) would give Sha(E34/Q)[p]=0 for all good p>=5. No finiteness of Sha is known for ANY curve of rank >=2.

## 1. What C_(34,p) is

E=E34: y^2=x^3-1156x, K=Q(i), points P1=(-16,120), P2=(-2,48). For a good prime p>=5 and an admissible auxiliary prime q (q=1 mod 4, q not dividing 2*34, p | (q-1)/2, p not dividing N_q=#E(F_q)), Jaswal (hexagonmath 2612.00903v1, Theorem 1.1, unverified preprint, declared AI-generated) claims a scalar C_(34,p) in F_p, INDEPENDENT of q, with

    M_2(A_q) = - C_(34,p) * N_q * j_q^2   (mod p),

where M_2(A_q) is the T^2-coefficient of the tame theta element of conductor q and j_q is the tame point pairing of [i]P1 and P2 (HEAT-033, eq. (4.1) of the source). Moreover (ii) C_(34,p)=0 iff Sha(E34/Q)[p]!=0, and (iii) 2*C_(34,p) is a square in F_p.

The introduction of the preprint states the prediction of Tan's refined Mazur--Tate conjecture (Tan, Conj. 1, as quoted there):

    C_(n,p) = ± #Sha(E_n/Q) * Tam(E_n/Q) / 32.

For E34 PARI gives conductor 2^6*17^2, Tamagawa numbers c_2=4, c_17=4, Tam=16, torsion (Z/2)^2, analytic rank 2, ellbsd consistent with Sha_an=1. Hence the prediction is C_(34,p) = #Sha/2, i.e. **"C_(34,p)=1/2 for all p" is exactly the statement #Sha(E34/Q)=1 read modulo every p, through the refined conjecture.** Consistent with (iii): 2*(1/2)=1 is a square.

## 2. Logical status (why this is not provable with present tools)

The statement "C_(34,p)=1/2 for all good p>=5" contains three separate claims:

1. existence and q-independence of C_(34,p) (Theorem 1.1(i) of the preprint, unverified);
2. its identification with the BSD quantity #Sha*Tam/32 (Tan's refined Mazur--Tate conjecture in rank two: open; the leading-coefficient part of Mazur--Tate is known only in special low-rank situations);
3. #Sha(E34/Q)[p^inf]=0 for every p (open: in the project only p=2 (HEAT-028), 3 (HEAT-029), 5 (cyclotomic tower) and conditionally single large primes are known).

Even granting 1, the identity for all p implies by (ii) that Sha(E34/Q)[p]=0 for all good p>=5. Together with the known 2-,3-,5-parts this is finiteness of Sha up to the 17-part, a statement that is not known for any elliptic curve of rank >=2. So a proof of the identity for all p would be a major theorem; nothing in the branch (HEAT-018..035) provides the needed reciprocity law between the CM theta coefficient and the derived point pairing. The open step was already isolated in HEAT-033 Section 6 and HEAT-034 Section 7: a determinant/reciprocity identity relating the actual theta trace to the point pairing with controlled normalisation. We did not find it.

What CAN be checked exactly is the finite identity between two independent finite expressions:

    C_model(p,q) := - M_quat(p,q) / (N_q * j_q^2)  = 1/2  in F_p,

where M_quat is the quaternion formula of the preprint's Theorem 8.2 (HEAT-029) and j_q the division-polynomial pairing (HEAT-033). Note C_model tests Theorem 8.2 + Theorem 1.1(i) + the value 1/2 simultaneously, but NOT the identification of M_quat with the actual theta (only checked up to a unit at (5,41) in HEAT-031).

## 3. Census (this note)

Script: bsd/heat-c34-census-check.mjs (the HEAT-033 routine with the fixture list replaced by an enumeration and the final assertion replaced by reporting). For every prime 5<=p<=5000, p!=17, it takes the first QPER admissible q=1 mod 4p (QPER=5 for p<=1000, 4 for 1000<p<=5000) and checks, log-free, whether V = G^(±4a) with a^2 = -2 M_quat/N_q (exactly the criterion of HEAT-033 Sect. 4 with c=1/2); it also computes j_q by BSGS and C_model.

    run                         primes  pairs  max q     mismatches  j_q=0 rows
    5<=p<=1000,   QPER=5        165     825    199289    0           (61,4637),(103,3709): M_quat=0 too
    1000<p<=5000, QPER=4        501     2004   945949    0           (2137,128221): M_quat=0 too
    100000<=p<=100300, QPER=1   23      23     9604129   0           none
    total                       689     2852             0

In every row with j_q!=0 one gets C_model = 1/2 exactly (never -1/2 or another square class); the three rows with j_q=0 have M_quat=0, as the identity requires. 285 687 exact assertions passed (primality by trial division, exact point counts, q+1 projective-line coverage, division-point and BSGS checks). Together with HEAT-033 (22 pairs incl. p=840139) this is strong evidence for the identity, and in particular for the q-independence of C_model and the +sign in the Tan prediction. It is not a proof for any p: at a single p, finitely many q cannot exclude a q-dependent C_(34,p).

Limits: binary64 exactness requires 8q^2<2^53, so q<=3.1e7 (p near 1e6 overflows; skipped). Runtime: ~3.5 min on one core for p<=5000.

## 4. Verdict

- Counterexample: none found (689 primes, 2852 pairs).
- Proof for all p: not obtained; the statement implies (via the unverified Theorem 1.1(ii)) Sha(E34/Q)[p]=0 for every good p>=5, i.e. essentially finiteness of Sha for a rank-two curve, which is open. Equivalent difficulty to the rank-two refined Mazur--Tate conjecture for E34.
- Novelty: the census is a computational extension of HEAT-033 (which already contained the method and 22 pairs); the reduction "C_(34,p)=1/2 <=> #Sha=1 mod p via Tan's conjecture, since Tam(E34)=16" is a one-line consequence of the formula quoted in the preprint's introduction. Neither is claimed as a new theorem. Priority: none claimed.
- Recommended next step (if continued): not more primes, but (a) independently verify Theorem 8.2 (quaternion = actual theta) at a few (p,q) with normalised generator, extending HEAT-031, and (b) look for the reciprocity identity only in the setting of known derived-height theorems (Bertolini--Darmon, derived heights and Mazur--Tate regulators), checking whether their hypotheses can be met in the CM case K=Q(i).
