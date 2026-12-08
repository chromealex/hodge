# HODGE — handoff, stages 59–60

Base: 701663b21ec78c3fe269ccc36397d373a7fcb1cf.
Arithmetic source: 8d9263fc7d461429af8ad04eb29645edf2d664ff.
Arithmetic tests: 6f938424a6a216a0be820a1c141cd1d38e2ee544.
Orientation source: cf734bfed2ba1a1d6d12d2eabbd1fab92d1459f5.
Orientation tests: f328de8a52e96caf192b8125f807e3ec88aaab39.
Mathematical notes: a2d220503393dd12573297b54581978955156a2f.

## Delivered

- Exact finite-field parabolic traces of the two elliptic families, with nodal inertia contributions and primitive wedge characteristic polynomials. Six special-parameter/prime/sheet records agree exactly with the previously counted Dwork polynomials at p=13,31; the p=31 reductions are shared by both special parameters.
- Independent Dwork quotient point counts at the rational anchor r=2, z=-1/8, for p=5,7,11,13,17 and their quadratic extensions. All ten power traces match the primitive spin wedge.
- Independent determinant certificate at the anchor: purity determines the signs +1 at p=13,17; a cubic-extension quotient count at p=7 gives T3=-94247, e2=-581, e3=-28469 and determinant +1. The three signs eliminate all nontrivial quadratic squareclasses unramified outside 2,3.
- On the double cover the geometric determinant is trivial. The rational anchor, good reduction and compatible-system argument determine the arithmetic determinant as trivial for every l. Conditional on the stage-58 geometric local-system comparison, the one-dimensional space of intertwiners has an arithmetic sign character, which is trivial by determinant comparison. This yields an arithmetic isomorphism of the two local systems without a quadratic twist.
- Separate regular-singular de Rham descent and norm argument: the global rational intertwiner has de Rham realization over a field of degree at most two, and its tensor square is sign-independent in the realizations. We do not claim motivatedness or compatibility of the de Rham and l-adic sign characters for the unsquared tensor under every embedding.
- Conditional on the previous full SO5 special-fiber arithmetic group result and the comparison, the connected l-adic group of W is GSp4. Every potentially Galois-invariant endomorphism is scalar. Ordinary rational Hodge endomorphisms are not known to be potentially invariant and remain unresolved.
- No explicit algebraic spin correspondence and no new exact Hodge-rank bound. The stage-58 geometric identification and comparison arguments require independent review.

## Verification

In /mnt/data/hodge60, executed the two new standalone certificates and the available combined spin suite:

    python3 spin_arithmetic.py
    python3 spin_orientation.py
    python3 -m unittest discover -s tests -v

23/23 tests passed in 18.144 seconds (eight new, fifteen regression). Includes prime/quadratic/cubic field operations, direct elliptic counts, nodal signs, independent projective quotient enumeration over F5, exact primitive exterior-square polynomial checks, determinant signs and quadratic squareclass elimination, and all prior spin tests available locally.

Verified local and remote Git blobs:

- spin_arithmetic.py: df2bbfd13abce88f0fdf25abce6b0f9ca33f8f40
- tests/test_spin_arithmetic.py: 102fdfd257383680d4a944cd2ed5c92221894970
- spin_orientation.py: ce8ea8cbba02b322793fb726fa2b16905d731f47
- tests/test_spin_orientation.py: cdf3a2f3768e0b024ed1aa291dbab8cb2575084c

No complete historical suite or remote CI run. The computations verify finite identities and traces; they do not prove the geometric, Hodge-theoretic or arithmetic comparison theorems.

## Next steps

Independently audit the geometric realization and rational VHS comparison of stage 58 and the descent argument here. Seek a theorem on ordinary Hodge endomorphisms of the explicit parabolic weight-three object, or an algebraic/motivated realization of the comparison. Even proving the global comparison motivated would not by itself make all special-fiber Hodge endomorphisms motivated. The two possible rational Hodge splittings remain open. No proof of the general Hodge conjecture or priority claim.
