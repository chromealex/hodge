# BSD Stage 33 — standard degree-four quadric intersections for the split norm subfamily

Stages 31–32 independently replayed on Mac with PASS. There are 61 remaining curves, 64 missing independent positive classes. In this stage we restrict to the special odd n and class (1,n,n), using k=1,i=0 in Stage 30 with K=2n²,V=−n(m²+n l²),Q=m²−n l² and lambda<0. We do not claim a general 4-cover minimisation algorithm.

Put u=n z,v=w, A=−4 lambda K n>0. The intermediate quadrics are equivalent to
(v−u)²+u²=A m² and (v+u)²+u²=n A l².
Write A=d h² and n A=e j², so x=h m,y=j l. In these cases d,e are positive supported squareclasses with sum-of-two-squares representations d=a²+b²,e=c²+f². Parameterize each conic using the rational Gaussian rotation:
U=b(r²−s²)+2a rs, X=a(r²−s²)−2b rs, Z=r²+s².
Then U²+X²=d Z². The first conic has (u,v,x)=(U,X+U,Z), the second uses (u,v,y)=(U,X−U,Z) with the second contact. Write these as (P1,P2,P3), (Q1,Q2,Q3).

For a nonzero constant gamma define the quadric intersection in P3 by
P1(r,s)=gamma Q1(t,w), P2(r,s)=gamma Q2(t,w).
The degree-two map to the intermediate D is (u,v,x,y)=(P1,P2,P3,gamma Q3). The two tangent linear forms L1=d x−a(v−u)−b u and L2=e y−c(v+u)−f u pull back to 2d s² and 2gamma e w². Hence this degree-two cover adjoins the square root of the class gamma*d*e*L1*L2. This is the split conic construction in Fisher, Higher descents, Theorems 7.2–7.3 (https://www.dpmms.cam.ac.uk/~taf1000/papers/higherdesc.pdf).

The crucial extra calculation is to match the *specific* full four-cover, not just its Jacobian. Let B be the Stage 31 third square radicand after multiplying by the square of its denominator (specifically −a6 times the first six terms of the primitive third equation, with a6 the coefficient of its fifth coordinate squared). On the affine first-conic parameter chart s=1, put Y=e y, Y²=G=e[(v+u)²+u²]. Scale the intermediate coordinates by the integer h*j*n*e to make every coefficient integral. Compute H=B L1 L2=H0(r)+H1(r)Y exactly. If H1≠0, compute N=H0²−G H1² and check N=R² with an exact polynomial square root. Try both signs of R until P=H0+R is a nonzero square up to constant, P=S²/a. The exact identities
2 P H=(P+H1 Y)² and P=S²/a
give H=(2a) times a rational function squared. If H1=0, check H0 or H0 G is a constant times a polynomial square, which gives the same kind of certificate. All polynomial products are checked by BigInt. Let c0 denote this nonzero constant. Choose gamma with c0*d*e=gamma*integer_square. Then the double extension specified by the two new quadrics equals the full Stage 31 extension on the dense open, since their squareclasses in Q(D) coincide. A negative gamma is allowed. No inference of rational solubility from the equations is made.

Finally compute det(sA+tB) for the doubled symmetric matrices of the two equations, as the product of two 2x2 determinants. Check nonzero discriminant, J=0 and 27I/n² a positive rational fourth power; these certify smoothness and the correct Jacobian E_n by the quadric-intersection invariant formulas (Fisher, Some improvements to 4-descent, section 3, https://www.dpmms.cam.ac.uk/~taf1000/papers/fourdesc.pdf). The function-field square identity is the separate certificate identifying the cover. The map has degree two over the intermediate genus-one curve, hence is the standard degree-four 4-cover model over the original E_n. Its normalization is the specified locally soluble full four-cover. These are not asserted minimal. No general theorem about other classes follows.

## Executed summary
{
  "targets": 61,
  "missingClasses": 64,
  "specialClasses": 9,
  "standardQuadricModels": 144,
  "parameters": [
    2273,
    5273,
    5449,
    5849,
    6073,
    6529,
    8609,
    9257,
    9497
  ],
  "verifiedJacobian": 144,
  "newRankTwoProofs": 0
}

All calculations were executed with exact arithmetic, including polynomial identity and Jacobian checks. The remaining classes require other charts or quadratic-algebra descent. No new rational points were searched in this stage. Independent Mac replay pending.

Run:
```sh
node bsd/four-split-run.mjs
```
