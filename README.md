# HODGE

An independent experimental mathematics project investigating rational Hodge classes of Fermat fourfolds and the one-parameter sextic Dwork family.

**Research prototype, not a proof of the Hodge conjecture.** We classify flat Hodge directions by exact character arithmetic, then construct algebraic cycles realizing them.

## Current result

- 1170 persistent primitive rational Hodge directions in the smooth sextic Dwork pencil.
- Two explicit complete-intersection surface families whose symmetry orbits span 810 of those directions.
- 360 persistent directions (type C) remain uncovered.
- The mathematical argument has not received independent review; novelty is not established.

## Reproduce

Python 3.10+; SymPy 1.14.0 for the cycle computations.

```sh
python3 -m pip install -r requirements.txt
python3 hodge.py
python3 cycles.py
python3 -m unittest discover -s tests -v
```

The character census uses only the standard library. The cycle certificate uses exact symbolic polynomials and the Fermat Jacobian ring, without floating-point periods.

See [character research notes](docs/research.md), [surface constructions](docs/cycle-constructions.md), [stage 02 handoff](docs/handoff-stage02.md) and [stage 04 handoff](docs/handoff-stage04.md) for definitions, justification, sources and limitations.
