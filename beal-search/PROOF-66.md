# PROOF-66 — combined ordinary class audit

Implements the post-support linear algebra of stages 54,57,58,64,65.
Input rows must be actual ordinary global classes with independently
verified principal-ideal support; the numerical analyzer does NOT
certify global support or residue evaluations by itself. The actual
historical reference classes and Stage39 classes have matching factor
orientations in Stage65. The audit uses those committed inputs only.

For local matrix X, residue matrix F, unramified subspace U and ordinary
Kummer space W, compute l=rank(U+X)-rank(U), r0=rank(W+X)-rank(W),
rho=rank(W+U+X)-rank(W+U). The difference epsilon_cert=r0-rho is
a lower bound on the actual epsilon (the intersection with a fixed
one-dimensional line). The combined rank k is rank of the rows
(X,F) together with (U,0), minus rank(U). This is a lower bound on
the actual cube-class rank and k-l is a lower bound on the dimension
of the unramified classes in the candidate span, by rank-nullity.
No completeness of residue characters is assumed. The resulting
Selmer bound is 15+c_rel-rho-2*epsilon_cert. It requires an independent
upper bound on c_rel to give a numerical bound.

The analyzer rejects nonordinary triadic valuations, checks the
physical a1 auxiliary coordinates and pairwise global reciprocity
using the Stage61 matrices. The latter is a necessary consistency
test, not a proof of ordinary support. For c1 both historical candidates
are rejected rather than being counted as ordinary classes.

Executed JS audit: {"status":"PASS","models":[{"model":"864a1","ordinaryInputs":2,"projectedRank":2,"ordinaryObstructionRank":1,"projectedObstructionRank":1,"epsilonLower":0,"globalCubeRankLower":2,"unramifiedClassRankLower":0,"selmerUpperConstant":14,"gramChecks":4},{"model":"864b1","ordinaryInputs":2,"projectedRank":2,"ordinaryObstructionRank":1,"projectedObstructionRank":1,"epsilonLower":0,"globalCubeRankLower":2,"unramifiedClassRankLower":0,"selmerUpperConstant":14,"gramChecks":4},{"model":"864c1","ordinaryInputs":0,"projectedRank":0,"ordinaryObstructionRank":0,"projectedObstructionRank":0,"epsilonLower":0,"globalCubeRankLower":0,"unramifiedClassRankLower":0,"selmerUpperConstant":15,"gramChecks":0}],"nonordinaryRejected":2,"newGlobalClasses":0}.
No new global elements, no increase in the obstruction rank, no class
group upper bound. Standalone Node wrapper not separately run. This
is the matrix analysis component, not a principal-ideal discovery
algorithm. Next feed independently support-certified compact products
from actual arithmetic, not arbitrary synthetic rows. Mac BNF untouched.
