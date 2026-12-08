# Cycles on multi-parameter families (first results)

Status: computer-verified identities and lower bounds on rank. Flatness of the new families (regular sequences on the general member) has **not** been checked yet.

    cd verification && python3 -m unittest test_multi_engine -v

`multi_engine.py` generalizes cycle_engine.py to families Fermat + sum s_j x^{m_j}. It does four things:

1. checks F_s = A1B1 + A2B2 + A3B3 with all s_j symbolic;
2. computes the Villaflor class at the Fermat point on every branch;
3. closes the result under the torus and under the permutations that preserve the family;
4. compares with the exact persistent characters (persistence.py).

## Results

| family | parameters | persistent | covered | cycle families |
| --- | --- | --- | --- | --- |
| Fermat + s0 x4^3x5^3 + s1 x0..x5 (contains the Dwork pencil) | 2 | 672 | **360** | II2, II2b (Dwork family II), C2 (Dwork family C) |
| Fermat + s1 U^2 + s2 V^2 + s3 UV, U = x0x1x2, V = x3x4x5 | 3 | 540 | **108** | I3 (family I), C3 (family C) |

No family reaches a character outside the persistent set, which is a consistency check.

**How the Dwork families extend.** Each extension changes only the parameter relations:

- II2: the triangle condition on the residual cubic becomes 54(s0-2)(alpha^6+1) = s1^3 alpha^3.
- II2b: the linear pair is placed on (x4, x5), so x4^3x5^3 is absorbed into the x5^6 coefficient.
- C2: the cover cubic becomes r^3 - 3t^2 r - 2 + s0 = 0.
- C3: the linear form L = A V + beta U is fixed by A^2 = -3 - s2 and 2 A beta = -s3, and r^3 - kappa r - 2 = 0.

## Still open

- 312 classes of the 2-parameter family and 432 of the 3-parameter family have no cycles yet. These are the first places where the sextic constructions run out, so new ideas are needed here.
- The flatness check for II2, II2b, C2, I3 and C3.
