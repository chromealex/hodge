# BSD — Stage 03: exact rank-two witness census

User's Mac Node.js run at Stage 02 reproduced both committed reports and PASS.

## Construction and proof
For coprime integers u>v>0 let A=uv(u²−v²), the area of an integral right triangle. If A=n k² with positive squarefree n, then the point
x=nu/v, y=n²k/v²
lies on E_n. In the integer triple convention (x=a/b², y=c/b³) take (a,b,c)=(nuv,v,n²kv), then reduce common denominator factors. The exact equation follows from n k²=A. No floating point point-membership checks occur.

Let sf be the squarefree kernel. For coprime u,v the four factors u,v,u−v,u+v are pairwise coprime except gcd(u−v,u+v) dividing 2. Thus sf(A) equals the product of their squarefree kernels, divided by 4 if both last kernels are even. The bounded search computes all such parameters for u<=8000 with safe integer products (u^4<=8000^4<2^53). Only the parameters from the Stage 02 central-vanishing candidate set are considered. For each match, verify membership with BigInt, and retain the point only when it increases the dimension of the Kummer image modulo the two torsion generators. Monsky nullity 2 bounds all candidate ranks above by two.

## Results
- 19455781 coprime parameter pairs scanned.
- 33/53 candidates now have proved algebraic rank 2 and Sha(E)[2]=0.
- 14 have rank at least 1 (not an assertion that rank is 1).
- 6 have no independent point found in this bounded search (not a rank-zero assertion).
- For all 53, Tunnell certifies central vanishing. Root number +1 forces analytic rank >=2, but exact analytic rank still requires a nonzero second derivative; Stage 01 proves that for E_34 only.

The exact witnesses are saved in stage03.json, not just counts. The report was generated using an independent squareclass subgroup-closure algorithm, checked against exact curve membership and repeated reconstruction from (u,v). A known 3-4-5 triangle and direct kernel oracle also passed. The committed CLI replays the search with the original Stage 01 binary-rank certificate and checks the complete stored report. Node replay is pending on Mac. Bounded failure to find points provides no proof of nonexistence.

## Reproduce
```sh
node bsd/run.mjs
node bsd/census.mjs
node bsd/search.mjs
```

## Next
Parametrize the first conic of each remaining 2-covering to avoid scanning large right triangles; search for points on the second conic, and then use higher descent for unresolved coverings. Cassels pairing and 4-descent are not yet implemented. General BSD is not solved.

Reference: Watkins et al., https://www.numdam.org/item/10.5802/pmb.9.pdf, section 4.1.
