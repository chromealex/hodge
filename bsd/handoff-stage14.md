# BSD — Stage 14: exact analytic Sha targets and unconditional 2-primary comparisons

User's Mac independently reproduced Stages 10–13: 127 four-cover classes, 254 quartics, 106 representative global witnesses, 1696 globally soluble twist models and 512 Hasse failures; all PASS. The Magma 8-descent backend is still unexecuted.

## Analytic normalization

Write n=2^epsilon*m with m odd squarefree and epsilon in {0,1}. Ono (1997), equations (3) and (4), records Tunnell's central value formula for the coefficients of eta(8z)eta(16z)theta(2z) (epsilon=0) and eta(8z)eta(16z)theta(4z) (epsilon=1). In this normalization,
L(E_n,1)=2^epsilon Omega a(m)^2/(4 sqrt(n)), Omega=int_1^infty dx/sqrt(x^3-x).
The normalized analytic BSD number is Sha_an=(a(m)/2^omega(m))^2. The analytic value is exact and unconditional; identifying it with the actual group order requires the BSD leading-coefficient formula or an independent proof of each prime part. The code explicitly distinguishes the two.
Source: Ken Ono, Tate-Shafarevich groups of the congruent number elliptic curves, Acta Arith. 81 (1997), 247–252, eqs. (3)–(4), https://uva.theopenscholar.com/files/ken-ono/files/024_8.pdf ; J. Tunnell (1983), https://doi.org/10.1007/BF01389327.

The signed eta coefficients are computed by the identity eta(8z)eta(16z)=sum_{u>0 odd,z in Z} (-1)^z q^(u^2+8z^2). This follows from Jacobi's triple product, or the theta expansion in Rolen's lecture notes https://math.vanderbilt.edu/rolenl/ModularFormsLecture27.pdf. Multiplying by the appropriate theta series gives a(m)=TunnellDelta(n)/2. Independently test the signed coefficient array against the literal finite eta product with BigInt through degree 1000, and compare direct signed-triple counts for every n<=1000 not divisible by 4. The complete central-zero and nonzero census of pure Selmer rank two matches Stage 06. All arithmetic is exact in the supported ranges.

## Algebraic comparison

At nonzero central value, established rank-zero theorems imply rank zero and finite Sha. The pure 2-Selmer dimension s is dim Sha[2]. Thus v2(#Sha)>=s. If a Cassels matrix has rank c, its radical of dimension s-c identifies with 2 Sha[4] (modulo the rational Mordell-Weil classes, here zero in the pure space). The exact sequence for multiplication by 2 then gives #Sha[4]=2^(2s-c). In particular s=0 or c=s gives the exact 2-primary order: if no order-two class survives in the image of multiplication by 2, there is no element of order four or higher. These comparisons use independent algebraic information, not an assumption of BSD.

A finite elliptic Sha has a perfect alternating Cassels–Tate pairing. If s=2 then its 2-primary group is (Z/2^e)^2 for some e>=1. The analytic valuation predicts e=v2(Sha_an)/2, but is not a proof of e. A true independent descent showing Sha[2^(e+1)]=Sha[2^e] proves that the predicted lower bound is exact if Sha[2^e] has the expected size.

## Results
{
  "limit": 100000,
  "rankZero": 26729,
  "provedTwoPrimary": 16645,
  "provedTwoPrimaryTrivial": 15281,
  "provedTwoPrimaryByPairing": 1364,
  "remaining": 10084,
  "analyticValuationDistribution": {
    "0": 15281,
    "2": 7306,
    "4": 3216,
    "6": 823,
    "8": 102,
    "10": 1
  },
  "twoSelmerRankDistribution": {
    "0": 15281,
    "2": 11214,
    "4": 234
  },
  "remainingAnalyticValuationDistribution": {
    "2": 5942,
    "4": 3216,
    "6": 823,
    "8": 102,
    "10": 1
  },
  "controlEightDescent": [
    {
      "n": 113,
      "analyticV2": 4,
      "provedV2Lower": 4,
      "predictedShaExponent": 4,
      "neededSelmerLevel": 8
    },
    {
      "n": 337,
      "analyticV2": 4,
      "provedV2Lower": 4,
      "predictedShaExponent": 4,
      "neededSelmerLevel": 8
    },
    {
      "n": 409,
      "analyticV2": 4,
      "provedV2Lower": 4,
      "predictedShaExponent": 4,
      "neededSelmerLevel": 8
    },
    {
      "n": 482,
      "analyticV2": 4,
      "provedV2Lower": 4,
      "predictedShaExponent": 4,
      "neededSelmerLevel": 8
    },
    {
      "n": 521,
      "analyticV2": 4,
      "provedV2Lower": 4,
      "predictedShaExponent": 4,
      "neededSelmerLevel": 8
    },
    {
      "n": 569,
      "analyticV2": 4,
      "provedV2Lower": 4,
      "predictedShaExponent": 4,
      "neededSelmerLevel": 8
    },
    {
      "n": 577,
      "analyticV2": 4,
      "provedV2Lower": 4,
      "predictedShaExponent": 4,
      "neededSelmerLevel": 8
    },
    {
      "n": 593,
      "analyticV2": 4,
      "provedV2Lower": 4,
      "predictedShaExponent": 4,
      "neededSelmerLevel": 8
    },
    {
      "n": 706,
      "analyticV2": 4,
      "provedV2Lower": 4,
      "predictedShaExponent": 4,
      "neededSelmerLevel": 8
    },
    {
      "n": 802,
      "analyticV2": 4,
      "provedV2Lower": 4,
      "predictedShaExponent": 4,
      "neededSelmerLevel": 8
    },
    {
      "n": 809,
      "analyticV2": 4,
      "provedV2Lower": 4,
      "predictedShaExponent": 4,
      "neededSelmerLevel": 8
    },
    {
      "n": 857,
      "analyticV2": 4,
      "provedV2Lower": 4,
      "predictedShaExponent": 4,
      "neededSelmerLevel": 8
    },
    {
      "n": 881,
      "analyticV2": 4,
      "provedV2Lower": 4,
      "predictedShaExponent": 4,
      "neededSelmerLevel": 8
    },
    {
      "n": 898,
      "analyticV2": 4,
      "provedV2Lower": 4,
      "predictedShaExponent": 4,
      "neededSelmerLevel": 8
    },
    {
      "n": 939,
      "analyticV2": 4,
      "provedV2Lower": 4,
      "predictedShaExponent": 4,
      "neededSelmerLevel": 8
    },
    {
      "n": 953,
      "analyticV2": 4,
      "provedV2Lower": 4,
      "predictedShaExponent": 4,
      "neededSelmerLevel": 8
    }
  ],
  "conflicts": []
}

In particular the 16 rank-zero controls from Stage 13 all have predicted 2-primary order 16 and independently proved #Sha[4]=16. If an exhaustive independent 8-descent shows there are no lifts of the relevant order-four classes, then #Sha[8]=16 and the full 2-primary order is proved. This stage does not claim that exclusion. All 16 are listed in the control queue.

For the 16645 rank-zero curves with exact matching 2-primary order, the 2-part of the rank-zero BSD formula is checked using established theorems. Rubin's CM main-conjecture results give the odd-prime parts for rank-zero twists with CM by Z[i], but this stage reports only the 2-primary check rather than relying on any recent rank-zero BSD preprint or claiming new general results. See K. Rubin, The “main conjectures” of Iwasawa theory for imaginary quadratic fields, Invent. Math. 103 (1991), 25–68. No general rank-two converse is proved.

## Reproduce
```sh
node bsd/sha-analytic-run.mjs
```
The entire coefficient census and algebraic comparison were executed in a JS runtime. The Node runner uses the repository's existing Stage 06 factorization and Selmer implementation and compares the full report; its independent Mac run is pending. The report uses a compact positional row schema specified by its columns field; null pairing rank or exact valuation means not certified.
