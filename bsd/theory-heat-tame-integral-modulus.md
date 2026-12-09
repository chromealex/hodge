# BSD heat — integral conductor modulus and prime-power lift of the tame pairing

Continuation of 376d765849da3c00cc8226d23db57031a827aa79. Goal: identify whether the finite-field/quaternion congruence has a stronger integral form, rather than only a mod-p coincidence. The pairing identity below is proved for composite moduli; the quaternion congruence is only experimentally checked. No new proof of Sha finiteness.

## 1. Composite-modulus pairing theorem

Retain E34, a good split q>=5, N=#E(F_q), the marked Gaussian points Xplus,Xminus, denominator generators d_X, choice of split place and primitive root g, and the units V_q(X) from the rational-point kernel note. Let m>1 be any odd divisor of q-1 with gcd(m,N)=1. In particular q is prime to m. For each nontorsion marked point X let Y be its unique local m-division: multiplication by m is an automorphism on the formal group and on the reduction group. Define a generalized logarithmic pairing by

    4 j_(q,m) = log_g ((Psi_m(Yplus)/d_plus)/(Psi_m(Yminus)/d_minus)) mod m.

Here log denotes the tame log of the unit part in the local field, using a fixed uniformizer. 4 is invertible modulo m. This is a definition extending the explicit prime pairing formula; it is NOT an assertion that the preprint's Fitting theorem holds at composite moduli. For m=p it is exactly the inherited explicit definition. Then

    4 N j_(q,m) = log_g V_q mod m,                    (1)

where V_q=V_q(Xplus)/V_q(Xminus). In particular all these composite pairings are compatible under divisibility m'|m: reduce j_(q,m) modulo m', and use (1) and invertibility of 4N.

Proof: work in K_lambda^*/(K_lambda^*)^m. The classical chain rule gives
    Psi_N(X) Psi_m(Y)^(N^2) = Psi_m([N]Y) Psi_N(Y)^(m^2).
All factors are nonzero since X is nontorsion. The last factor is an m-th power. The point [N]Y is formal; Psi_m([N]Y)=m z([N]Y)^(1-m^2) times a principal unit, because m is odd. Also z([N]X)=m z([N]Y) times a principal unit. Principal units are m-th powers (Hensel, m prime to q). Therefore Psi_m(Y)^(N^2)=z([N]X)/Psi_N(X) in that quotient. Divide by d_X^(N^2). The previous kernel derivative proof, independent of the test prime, gives reduction of the right-hand side as -V_q(X)^N. The sign is an m-th power because m is odd. Taking tame logs and cancelling N, which is invertible modulo m, gives (1) on the ratio. This also handles formal marked points by the previous Laurent argument. No new assertion about actual theta elements has entered the proof.

## 2. Maximal odd good conductor modulus

Let M_q be the largest divisor of q-1 whose prime factors are >=5, do not equal 17, and do not divide N. In contrast to the earlier squarefree R_q, this retains full prime powers. Put L_q=log_g V_q (choose any integer lift). Let S_q be the integer weighted quaternion log-square sum of the inherited model, with the same primitive root and chosen split square root of -1. Define

    Delta_q = 16 N (34/q) S_q + L_q^2.

Residue Delta_q modulo M_q is independent of the integer representatives of logs, since M_q divides q-1. Changing primitive root scales Delta_q by a unit square modulo M_q, so its vanishing is independent of the generator. From (1), the congruence Delta_q=0 mod m is equivalent to the purely explicit comparison
    (34/q) S_q = -N j_(q,m)^2 mod m
for every m|M_q, m>1. The conjectural comparison from the prime-level note requires only the squarefree divisor of M_q, NOT M_q itself. The stronger prime-power divisibility is a new empirical target, not a logical consequence of the known mod-p statement. We do not infer it from the theorem of Jaswal. It gives a more restrictive candidate integral identity to investigate and a way to test proposed structural proofs.

## 3. Exact independent finite-field comparison

The checker evaluates the full integer S_q, not just its mod-p residues, using the normal forms and norm-17 weights inherited from HEAT-029/033. It computes the other side by the rational-point kernel product and marked Gaussian coordinates from HEAT-033, without using a conjectural value of S_q. At each selected q it also independently evaluates the composite pairing at m=M_q by actual finite-field m-division and the standard division-polynomial recurrence (including 2-torsion handling), and checks N times its raw log equals log V_q modulo M_q. These are exact BigInt computations; the small normal-form and point-count operations use exact bounded integer arithmetic. The selection is all split prime q from 29 to 2500 having at least one admissible good p>=5 with p^2|q-1, subject to both marked points having affine reduction. Inadmissible and formal cases are separately counted, not claimed checked. The formal branch of (1) is mathematical, not tested here.

Executed output:
{
  "checks": 31387,
  "rows": [
    {
      "p": 7,
      "q": 197,
      "N": 200,
      "e": 2,
      "deltaModPower": 0,
      "SmodPower": 17,
      "LmodPower": 23
    },
    {
      "p": 5,
      "q": 401,
      "N": 404,
      "e": 2,
      "deltaModPower": 0,
      "SmodPower": 19,
      "LmodPower": 21
    },
    {
      "p": 5,
      "q": 601,
      "N": 612,
      "e": 2,
      "deltaModPower": 0,
      "SmodPower": 7,
      "LmodPower": 12
    },
    {
      "p": 13,
      "q": 677,
      "N": 680,
      "e": 2,
      "deltaModPower": 0,
      "SmodPower": 1,
      "LmodPower": 116
    },
    {
      "p": 5,
      "q": 701,
      "N": 692,
      "e": 2,
      "deltaModPower": 0,
      "SmodPower": 13,
      "LmodPower": 6
    },
    {
      "p": 5,
      "q": 1201,
      "N": 1252,
      "e": 2,
      "deltaModPower": 0,
      "SmodPower": 12,
      "LmodPower": 3
    },
    {
      "p": 5,
      "q": 1301,
      "N": 1252,
      "e": 2,
      "deltaModPower": 0,
      "SmodPower": 0,
      "LmodPower": 20
    },
    {
      "p": 7,
      "q": 1373,
      "N": 1300,
      "e": 3,
      "deltaModPower": 0,
      "SmodPower": 10,
      "LmodPower": 179
    },
    {
      "p": 11,
      "q": 1453,
      "N": 1460,
      "e": 2,
      "deltaModPower": 0,
      "SmodPower": 96,
      "LmodPower": 87
    },
    {
      "p": 5,
      "q": 1601,
      "N": 1604,
      "e": 2,
      "deltaModPower": 0,
      "SmodPower": 6,
      "LmodPower": 3
    },
    {
      "p": 5,
      "q": 1801,
      "N": 1872,
      "e": 2,
      "deltaModPower": 0,
      "SmodPower": 22,
      "LmodPower": 16
    },
    {
      "p": 5,
      "q": 1901,
      "N": 1832,
      "e": 2,
      "deltaModPower": 0,
      "SmodPower": 13,
      "LmodPower": 12
    },
    {
      "p": 13,
      "q": 2029,
      "N": 2120,
      "e": 2,
      "deltaModPower": 0,
      "SmodPower": 10,
      "LmodPower": 114
    }
  ],
  "composite": 13,
  "skippedFormal": 0,
  "skippedInadmissible": 1
}

All reported prime-power residues are zero, including modulus 343 at q=1373 and p=7. No assertion forces the prime-power residues to vanish: they are computed and reported, and a nonzero residue beyond p would be a valid counterexample to the strengthened empirical target. The q=1301,p=5 row has log V_q=20 mod25, showing that even a vanishing mod-p pairing can contain nonzero higher-power information. This is not a new unconditional prime of Sha vanishing, nor a counterexample to or proof of the prime-level conjecture. The checker uses the model quaternion weights, not direct actual theta evaluation.

## 4. Prior art and handoff

Source check 2026-12-09: Katherine E. Stange, Division polynomials for arbitrary isogenies, Research in Number Theory 12 (2026), article 53, https://link.springer.com/article/10.1007/s40993-026-00741-2 , actual abstract/introduction and classical chain rule retrieved. Manvir Jaswal, Tame theta elements and the Tate–Shafarevich group of congruent number curves of rank two, https://manvirjaswal.github.io/papers/congruent-rank-two/ , indexed introduction/Theorem 1.1 and statement of prime-level formula retrieved. The retrieved statement uses prime p and does not determine the uniform scalar; no claim of absence of a composite-level result elsewhere in the paper or literature. Generalized local height and chain-rule arguments are classical; only the specialized fixed-conductor compatibility and comparison experiment are recorded as candidate deductions, priority pending. No PDF was opened as a document. No exhaustive novelty audit or independent specialist review.

Files: this note, heat-tame-integral-modulus-check.mjs, ORIGINAL-PROOFS.md. Exact checker function executed in connector runtime; full repository suite not run. Next concrete task: explain why Delta_q has full good odd conductor divisibility, possibly via an integral identity on the norm-q quaternion data and rational-point kernel products, rather than assuming it. The fixed q compatibility alone does not impose any nonzero rational global invariant as q varies. The preprint's actual-theta identification and the comparison across all q are still not proved here. No new unconditional primary Sha certificate, no closure of bad 17 and no proof of Sha finiteness or BSD.
