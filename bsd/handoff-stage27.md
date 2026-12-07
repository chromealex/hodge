# BSD Stage 27 — distinct-prime corank certificates and the CRT obstruction

The user's Mac replayed Stages 25–26 with PASS: 440 analytically rank-two curves in the target range, 352 with two rational witnesses, and 533 total rank equalities across the full project. Focus on the 88 remaining in the target range, rather than treating infinitely divisible Sha as already excluded.

## Literature and theorem boundary

Burungale–Tian, rank-zero p-converse (Annals 203, 2026), https://annals.math.princeton.edu/2026/203-1/p01; rank-one p-converse for CM curves at good ordinary p>3 (Inventiones 220, 2020), https://authors.library.caltech.edu/records/va3nw-phx39. These exclude coranks 0 and 1 in our analytic-rank-two family. Castella, https://arxiv.org/abs/2204.09608, proves nonvanishing of suitable generalised Kato classes under a dimension-two/nonzero-localization condition, not rational origin. No cross-prime finiteness theorem was established here.

## Exact computation

Replay each selected Stage 24 jet and verify both lower coefficient residues vanish and the second is nonzero. Search a second distinct good split prime using the same bounded exact modular-symbol jet computation, with explicit work limits and compatibility checks across depths. A nonzero degree-two coefficient provides the upper bound via the same CM ordinary main-conjecture/control argument as Stage 23. The two converse theorems give the matching lower bound. This establishes corank two independently at the two primes, not finite Sha at either. For the 77 curves with one known point, recompute its normalized formal logarithm at both selected primes; it is a unit after dividing by its exact valuation. Verify a CRT example in which a *single* integer multiple of that point has normalized residues (1,-1) modulo the respective cubes. These are formal-logarithm congruences, not an actual additional independent point.

## Why mixed-prime Selmer levels alone do not help

For coprime positive integers a,b, the maps induced by multiplication by b and a give E[ab] -> E[a] x E[b], an isomorphism by Bezout. Under this isomorphism the global cohomology and each local Kummer condition split; the Kummer map at level ab goes to the two Kummer maps at levels a and b. Consequently Sel_ab(E) is naturally Sel_a(E) x Sel_b(E). The same holds for the rational quotients and Sha[ab]. All finite mixed levels therefore supply no new relations between the primary components merely by combining their groups.

Moreover a nonzero single rational point has nonzero p-adic logarithm at every good ordinary prime used here. On its normalized local log lattice, arbitrary finite residues at distinct primes can be achieved by a single integer multiple, by CRT. Thus simultaneously satisfying two such local congruences does not prove a second independent rational point. In the abstract group model one may take, for every prime p in a chosen set, Sel_(p^infinity)=(Q_p/Z_p)^2 and the rational contribution (Q_p/Z_p)^r for the same r=0,1 or 2, with divisible quotient (Q_p/Z_p)^(2-r). These models are compatible with all the coprime-level decompositions; they are NOT examples of actual elliptic curves with infinite Sha. A separate global arithmetic compatibility theorem would be needed to exclude r<2. It is not sufficient to count more primes or assume such a theorem.

## Results
{
  "targets": 88,
  "twoDistinctOrdinaryCorankTwo": 87,
  "onePointAtTwoPrimes": 76,
  "noPointAtTwoPrimes": 11,
  "unresolved": [
    8801
  ],
  "newRankTwoProofs": 0,
  "actualKatoClassesComputed": 0
}

No new rank-two proof and no explicit Kato class are claimed by the cross-prime calculation. For curves with two distinct certificates and rank lower bound one, a nonzero fine class is provided by the cited theorem for admissible auxiliary choices at each prime, but its projection into the Tate module of Sha has not been computed. The calculation ran in JavaScript; independent Node replay on Mac pending.

Reproduce: node bsd/cross-prime-run.mjs
