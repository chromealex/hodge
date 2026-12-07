# HODGE — handoff, stages 03–04

Date: 2026-12-07

## Implemented

- Exact symbolic polynomial decomposition of two families of surfaces in
  the smooth sextic Dwork pencil, using monic parameter relations.
- Fermat-point complete-intersection Jacobian determinants over Q(i).
- Independent enumeration of the pure restricted character blocks and
  the full coordinate-permutation/diagonal-orbit support certificate.
- Mathematical regular-sequence, flatness and base-rotation arguments
  in docs/cycle-constructions.md.

Source and tests committed through 250c282ad954c2afc67be03b83795db5866d2147.
Dependency pinned in 722e3c7713e77edf81a9aa0a1dd604ede9485fe7.
Mathematical notes in f271dc9ef1e9057d23ac5c68f4a183cfcbdf42a1.

## Evidence

Executed locally using Python 3 and SymPy 1.14.0:
- Four new CycleTests passed, zero failures.
- cycles.py produced persistent rank 1170, orbit coverage rank 810,
  remaining rank 360, with types A/B/D covered and C uncovered.
- Source and tests retrieved from GitHub after publication matched the
  tested Git blob hashes:
  - cycles.py: 4330df4275773e4fbbf78b124dace6a6ad490dcb
  - tests/test_cycles.py: db7f6dfd05efd482f35b8504fdce18ae9e79beee

The five stage-02 tests were not rerun in this stage. Remote CI has not
been run. The tests verify finite algebraic computations, not the
independent mathematical review of the entire argument.

## Next stage

Search for a family of cycles realizing the missing type C. Begin with
the two Fermat character multisets (1,1,3,4,4,5) and (1,2,2,3,5,5).
Investigate Aoki–Shioda deformations, alternative decompositions and
non-complete-intersection cycles; verify containment, dimension,
flatness, primitive class and rank before claiming coverage.
Review known results and possible duplication in the literature.

No general Hodge conjecture proof is claimed.
