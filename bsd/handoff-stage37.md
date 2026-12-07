# BSD Stage 37 — resultant-supported quadratic-factor descent

Stage 36 leaves 49 curves with rank lower bound one and Monsky upper bound two. Each reduced norm quartic factors as F=C f g with signed integer C and primitive integral binary quadratic forms f,g. Transform the original factors with the stored Stage 36 matrix, divide their contents, verify the product identity and nonzero resultant exactly. For a primitive integral pair (u,v), any common prime of f(u,v),g(u,v) divides the homogeneous resultant. Thus away from primes of C Res(f,g) both factor valuations must be even at any nonzero rational square of F. Enumerate signed squarefree d supported on those primes and e=sf(Cd). A nonexceptional square point belongs to f=d z², g=e w².

Use projective local necessary tests at 2^6, 3², 5², 7², small odd primes and p² for odd primes of C Res(f,g). For the larger p² tests use the normalized charts (1,t) and (t,1) with p|t, and first-order Taylor lifting from mod p. All-zero residues modulo p² remain admissible. Compare this routine to a brute-force modular oracle on small primes in the control. Search both factor conics for primitive bounded contacts, parametrize from a contact by Q(V)P-2B(P,V)V, check the polynomial identity, select one chart by coefficient size and apply the existing invariant reduction to the remaining quartic. Search primitive parameters with the established modular sieve. Map every positive square back through both transformations, verify both factor equations, and recover the original elliptic point and its Kummer class. Check every rank using the repository's exact Monsky/Kummer certificate.

This is a bounded auxiliary 2-descent on split binary quartics, not a complete descent theorem or a general BSD proof. Missing contacts, excluded exceptional zero factors, selection of one chart, and bounded search do not rule out rational points. Saved witness verification reconstructs all visited models and checks all exact rank certificates; --recompute also replays search counters and unsuccessful searches.

## Executed summary
```json
{
  "targets": 49,
  "height": 512,
  "contactBound": 128,
  "modelsVisited": 92,
  "squareclassesEnumerated": 760,
  "locallyAdmissible": 608,
  "conicModels": 358,
  "searchedQuartics": 358,
  "exactQuarticTests": 514,
  "rationalQuarticRoots": 32,
  "newRankTwo": 32,
  "rankOneOnly": 17
}
```

E41 control: ["2157961","161","2758958280"]. Exact search and witness replay executed in isolated JavaScript with pinned repository arithmetic; independent Node/Mac CLI replay pending.

```sh
node bsd/factor-descent-run.mjs
node bsd/factor-descent-run.mjs --recompute
```
