# Stage 04 handoff

Parent 8d4f8447ca52920b78be0df34e37cccc34c48e0c. Only yang-mills/ changed.
Files: PROOF-04.md, characters.mjs, characters-test.mjs, characters-cli.mjs, HANDOFF-04.md.

API: characterCertificate(p,q,n,K), characterTail(p,q,N), kineticCertificate(p,q,shape,K), fullCertificate(p,q,shape,K), verify(p,q,shape,c). Exact positive rational beta; Bessel series intervals, character-series tail, physical kinetic girth factor, deliberately volume-dependent full transfer comparison. No full spin-foam simulator or Lean formalization.

Results: exact physical kinetic eigenvalue ratio (I_2/I_1)^g for all beta>0, with shortest cycle saturating the bound. Full Wilson transfer only gets the volume-dependent comparison here; no improvement to Stage 03's uniform beta range, no continuum result, no novelty claim.

Verification: 15/15 new test functions passed in the JavaScript tool runtime before generating the ES modules. Node CLI, combined suite, CI and Lean have not been run here. Mathematical derivations are not independently reviewed.

Reproduce:
    node yang-mills/test.mjs
    node yang-mills/weighted-test.mjs
    node yang-mills/layer-test.mjs
    node yang-mills/characters-test.mjs
    node yang-mills/characters-cli.mjs 4 1 4 4 4
    node yang-mills/characters-cli.mjs 100 1 4 4 4 128

Next: exact SU(2) fusion and gauge projector, local plaquette insertion matrix elements, then interaction-aware block comparison with certified errors.
