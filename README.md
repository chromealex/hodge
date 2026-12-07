# HODGE

An independent experimental mathematics project investigating rational Hodge classes of Fermat fourfolds and the one-parameter sextic Dwork family.

**Research prototype, not a proof of the Hodge conjecture.** We classify flat Hodge directions by exact character arithmetic, then construct algebraic cycles realizing them.

## Current result (stages 1–8)

- 1170 persistent primitive rational Hodge directions in the smooth sextic Dwork pencil.
- Two explicit complete-intersection surface families whose symmetry orbits span 810 of those directions on smooth fibers.
- All remaining 360 directions (type C) isolated at the Fermat fiber by a signed combination of four known Aoki–Shioda surfaces and its symmetry orbit.
- An obstruction to deforming a single original Aoki–Shioda class along the pencil, and to representing the isolated class by a single projective complete-intersection surface at the Fermat point.
- Exact rank-two type-C period equation, radical solutions and an explicit six-sheeted genus-four cover trivializing type-C monodromy.
- The 216-node coordinate-pair hyperplane sections have defect 12; their primitive class images are exhausted by known pair surfaces and do not contribute type C.
- Type-C algebraicity on deformed fibers remains open in this project. The mathematical arguments have not received independent review; novelty is not established.

## Reproduce

Python 3.10+; SymPy 1.14.0 for the cycle computations.

```sh
python3 -m pip install -r requirements.txt
python3 hodge.py
python3 cycles.py
python3 aoki.py
python3 periods.py
python3 -m unittest discover -s tests -v
```

The character census uses only the standard library. The cycle certificates use exact symbolic polynomials and the Fermat Jacobian ring, without floating-point periods.

See [character research notes](docs/research.md), [surface constructions](docs/cycle-constructions.md), [type-C projector and obstruction](docs/type-c-projector.md), [type-C periods and nodal sections](docs/type-c-periods.md), and the [stage 02](docs/handoff-stage02.md), [stage 04](docs/handoff-stage04.md), [stage 06](docs/handoff-stage06.md), and [stage 08](docs/handoff-stage08.md) handoffs for definitions, justification, sources and limitations.
