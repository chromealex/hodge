# PROOF-60 — complete Hilbert matrices for 864b1

The user supplied the full successful Mac output of hilbert59.py for
864b1. Both degree-twelve blocks reached equation rank 91, had
nondegenerate skew matrices of rank 14, and reported precision replay
at 30 and 34. Each reported 290 construction and 128 additional
Steinberg tests and 49 local Gram tests. Independently in Python the
uploaded JSON was parsed and all 182 saved linear equations were
checked against the matrices; the two coefficient systems have rank
91. This checks the saved coordinates, not a second local-field
arithmetic execution. The compact matrices are committed; the full
user-provided equation transcript is not committed in this stage.

The JS verify60 audit was executed against the actual earlier local
bases, the small Hilbert matrix of Stage 58 and the new matrices.
All 114 Gram entries vanish (16+49+49), and the physical matrix ranks
are 8,14,14. Using diag(H2,-H2) in the first block and the calibrated
large matrices, we evaluate the pairing of the two known ordinary
global classes g_P and g_R (Stages 36 and 39). The selected-factor
local values are [0,0,0] in F3.
Their sum is zero, as required by global reciprocity. Multiplying
all entries by two accounts for both primes in each relative split
pair. No new global class or obstruction is produced by this check.

The full local pairing for 864b1 is now available. Four large blocks
for a1,c1 still need execution. Class-rank bounds and the numerical
Selmer bound remain outstanding. All four global cases open.
No change to the running Mac BNF.
