# PROOF-59 — degree-twelve Hilbert reconstruction driver

Continue PROOF-58. This stage implements the extension to the six
larger local blocks, but does NOT claim that their matrices have been
computed. Python field-engine execution was unavailable in the connector.
The only executed test here is the independent JS preflight replay of
the 21 exact small-field equations from Stage 58 and four negative tests.

## Exact calibration and equations

Use the existing degree-twelve local arithmetic and its actual ordered
cube basis, consisting of a uniformizer rho and thirteen units.
The last unit is 1+b*rho^9, with b the selected residue direction.
If q=omega-1, then ord(q)=3 and q/rho^3 is a unit. The Frobenius
exponent of the last generator is
Tr_F9/F3(b/(q/rho^3)^3 mod rho).
This follows from the substitution and Artin-Schreier trace argument
of PROOF-55,58. The driver computes this trace in the actual residue
field, checks the basis coordinates and rejects zero normalization.

The 14-dimensional cube space has 91 unknown skew coefficients.
The uniformizer/top-unit pairing, twelve unit/top-unit zero equations,
and exact Steinberg equations determine the matrix if their rank is 91.
The driver fails explicitly if rank is insufficient or if any equation
is inconsistent. It never completes an underdetermined matrix by guess.
Each sample uses the existing local character and a conservative precision
guard before normalizing x and 1-x. Sparse and seeded dense integral
witnesses are supplied. A separate set of deterministic samples checks
the matrix after solving. Higher precision must reproduce the matrix,
basis, normalization and independent equations.

## Compatibility and physical space

Added an optional hilbert_hook keyword to the six existing large-block
audit engines. Default behavior and existing localizer arguments are
unchanged. The hook passes the same arithmetic, unit columns and omega
used in the earlier local localization; no new approximation of the
field is introduced. In the split last block of a1, the auxiliary
unramified quadratic extension doubles the Hilbert symbol; multiplying
by 2 in F3 recovers the base pairing. The two global omega embeddings
have opposite signs. The driver checks physical ambient rank eight,
nondegeneracy on that ambient space, membership of both components of
every local Kummer row, and their Gram entries. In other large blocks
the selected-factor matrix suffices for zero tests.

## Execution

From beal-search, on a machine with Python and the existing dependencies:

    python3 hilbert59.py --model 864a1 --out /tmp/hilbert59-a1.json
    python3 hilbert59.py --model 864b1 --out /tmp/hilbert59-b1.json
    python3 hilbert59.py --model 864c1 --out /tmp/hilbert59-c1.json
    node verify59.mjs

The driver may need more or differently constructed Steinberg witnesses
if the equation system fails to reach full rank. No runtime, rank 91,
precision replay, or Gram success is claimed for these new blocks.
The JS audit replays the actual Stage 58 systems with a different
incremental elimination algorithm and rejects a missing equation and
a contradictory normalization for each field. It is not a test of the
new Python code. No new class data, global obstruction rank, numerical
Selmer bound or case exclusion. Existing Mac BNF untouched.
