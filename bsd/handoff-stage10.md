# BSD — Stage 10: explicit 4-cover equations by tangent ratios

For each Stage 09 basis triple d, let C be the smooth projective 2-cover given by d_i U_i²=X+offset_i T², offsets (0,-n,n), eliminating X. For the three primitive tangent forms L_i on the conics obtained by omitting U_i, construct the normalization of C in the function field
Q(C)(sqrt(a L_0/L_2),sqrt(b L_1/L_2)).
Equivalently, on the dense open L_2 != 0 use Z² L_2 = a L_0, W² L_2 = b L_1. This is a function-field model, not yet a minimized intersection of quadrics in P³. Extra components in the naive closure must be discarded by normalization.

## Why these are 4-coverings
Each projection to a conic is degree two, with deck involution flipping its omitted coordinate. A rational tangent on that conic cuts twice its rational contact point. Hence on C, div(L_i)=2D_i as hyperplane sections, where D_i is the pullback of that point, of degree two. The differences D_0-D_2, D_1-D_2 are independent nonzero geometric 2-torsion: each D_i defines the corresponding degree-two involution, and these three involutions are distinct; 2D_i are all hyperplane classes. Thus adjoining the square roots gives a geometrically connected etale degree-four cover, geometrically the multiplication-by-two cover on C. Composing with C -> E gives a 4-cover. This argument uses divisor classes, not an inference from the numerical pairing.

At odd p not dividing 2n, the diagonal conics and C have smooth reduction (all coefficients and differences of roots are units), and each primitive contact point reduces to a smooth point. The tangent section still has twice its contact divisor. Therefore ratios have even relative divisors and the same independent geometric 2-torsion classes in the special fiber (the distinct sign involutions persist). Twists by units extend to smooth geometrically connected etale covers of the smooth proper model. The special fiber is genus one, so has an F_p point by the Hasse bound, and Hensel gives a Q_p point. Thus it suffices to check 2, primes dividing n, and infinity for twists supported on +/-2n. We make no completeness claim about twists with other support without further argument.

At each bad p, the local tangent-ratio squareclass image of C(Q_p) is a coset of the Kummer image for E(Q_p)/2E(Q_p) after choosing a local base point. Its size is 4 for odd p and 8 for p=2. The real size is 2. Enumerate actual points by exact p-adic square criteria and Hensel lifting, checking stable valuations of the tangents; real signs are enclosed with integer square roots. The algorithm refuses incomplete local images. A twist is accepted if its two constants match the squareclass pair at each place, supplying a local witness. A failure to find local images is unresolved, not a proof of absence. The Cassels pairing is used only as a cross-check; the actual lift equations and place witnesses are computed separately.

## Results
{
  "curves": 127,
  "resolved": 127,
  "unresolved": [],
  "nonliftableBasisClasses": 116,
  "liftableBasisClasses": 138,
  "totalTwists": 2208
}
All equations and witnesses are in stage10.json. The JavaScript computation above was executed and cross-checked against Stage 09; Node replay is pending. The 4-cover models are not minimized, and no 8-descent or general BSD theorem has been established.
Reference for Cassels pairing and higher descent context: https://docs.magma-maths.org/v2.30-1/ArithmeticGeometry/EllipticCurvesOverQAndNumberFields/mordell-weil.html and Fisher, https://www.dpmms.cam.ac.uk/~taf1000/papers/higherdesc.pdf.

## Reproduce
```sh
node bsd/four-cover-run.mjs
```
