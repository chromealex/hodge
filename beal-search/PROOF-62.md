# PROOF-62 — sharp limit of reciprocity-only rank bounds

Retain PROOF-57–61. The goal is to determine whether the
complete local symplectic structure can by itself improve the
global Selmer bound without more global elements. This stage
gives a sharp obstruction to that approach.

Let V be the physical ordinary local space modulo U, of
dimension 2n=28, with nondegenerate alternating pairing.
The actual global image G and projected local Kummer space B
are Lagrangian, each of dimension n=14. Let S be the span of
any already certified projected ordinary global elements.
Then S is isotropic and S subset G. Write k=dim S and
r=dim image(S -> V/B), so dim(S intersect B)=k-r.

## 1. Exact interval from reciprocity alone

Since G is isotropic and contains S, we have G subset S^perp.
Hence
 S intersect B subset G intersect B subset S^perp intersect B.

The map B -> S^* defined by the pairing has rank r:
its transpose S -> B^* has kernel S intersect B^perp =
S intersect B, because B is Lagrangian. Thus
 dim(S^perp intersect B)=n-r.
We conclude
 k-r <= dim(G intersect B) <= n-r,
 or equivalently
 r <= rho <= n-k+r.

Both endpoints are attainable by Lagrangian subspaces
containing S (not necessarily by the actual arithmetic G).
Indeed the symplectic reduction S^perp/S is nondegenerate
of dimension 2(n-k). The image
 B'=(B intersect S^perp + S)/S
 is isotropic and has dimension (n-r)-(k-r)=n-k,
 so it is Lagrangian. Lagrangian extensions of S correspond
 to Lagrangians in this quotient. Choosing B' itself gives
 intersection dimension n-r; choosing a Lagrangian complement
 gives intersection dimension k-r. The equality between
 quotient intersections and original intersections follows
 because S is contained in every extension.

Thus merely knowing all pairings and isotropy does not
 force a better lower bound on rho than r. A new arithmetic
 restriction on G, or a new independently certified ordinary
 class with new obstruction, is needed. This theorem concerns
 the given local symplectic information only; it is not an
 impossibility result for other mathematical arguments.

## 2. Current application

For a1,b1 Stage57 certifies k=2, r=1 using the reference
and Stage39 class. Consequently reciprocity alone permits
 1 <= rho <= 13,
 and 1 <= dim(G intersect B) <= 13.
For c1 the corresponding certified S is zero, so the
 interval is 0 <= rho <= 14. These are bounds from the
 specified data, not assertions about exact arithmetic ranks.

The upper bound from Stage58 is
 dim Sel <= 15+c_rel-rho-2 epsilon.
Even with c_rel=0 and epsilon=1, rho=1 gives only 12,
 not the required six. For a1,b1 the known r=1 therefore
 cannot certify the target by this inequality even under
 the most favorable class-rank and epsilon assumptions.
For c1 epsilon=0 by the actual valuation witness.
The same issue persists there.

## 3. Next arithmetic target

Instead of adding more local symbol calculations, use the
 existing joint certificate (PROOF-54) and ordinary
 localization engine (PROOF-38). Obtain new compact
 principal-ideal relations or a certified relative unit
 basis, and test the obstruction rank of their valuation
 kernel. The active BNF is collecting relations; its
 current deficit 211 is not a class-rank certificate.
 The completed output of its current mode is provisional;
 certification and preservation of the BNF object remain
 separate obligations. Do not interrupt the active job.

The finite audit enumerates all Lagrangians of a four-
 dimensional symplectic F3 space and tests both bounds and
 sharpness for every nonzero one-dimensional S. It was
 executed in the connector, not as a standalone Node run.
 This is a finite cross-check, not the general proof,
 which is the symplectic reduction argument above.

No new ordinary global class, numerical class-rank bound,
 epsilon witness, improved numerical lower bound on rho,
 or exclusion of any global target. No new GP execution.
 All four target/twist pairs remain open.
