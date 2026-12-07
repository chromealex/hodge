# HODGE

An independent experimental mathematics project investigating rational Hodge classes of Fermat fourfolds and the one-parameter sextic Dwork family.

**Research prototype, not a proof of the Hodge conjecture.** The current goal is to classify flat Hodge directions by exact character arithmetic, then construct algebraic cycles realizing them.

## Reproduce

Python 3.10+; standard library only.

```sh
python3 hodge.py
python3 -m unittest discover -s tests -v
```

The program computes Fermat character counts for degrees 2–14, the sextic complement-pair census, the Dwork derivative filtration and pure character blocks. No floating-point periods, CAS or GPU is required for this stage.

See [research notes](docs/research.md) and [stage handoff](docs/handoff-stage02.md) for definitions, justification, sources and limitations. The algebraic-cycle search is future work.
