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
| Fermat + s0 x4^3x5^3 + s1 x0..x5 (contains the Dwork pencil) | 2 | 672 | **432** | II2, II2b (Dwork family II), C2 (Dwork family C), I2s (family I, implicit) |
| Fermat + s1 U^2 + s2 V^2 + s3 UV, U = x0x1x2, V = x3x4x5 | 3 | 540 | **108** | I3 (family I), C3 (family C) |

No family reaches a character outside the persistent set, which is a consistency check.

**How the Dwork families extend.** Each extension changes only the parameter relations:

- II2: the triangle condition on the residual cubic becomes 54(s0-2)(alpha^6+1) = s1^3 alpha^3.
- II2b: the linear pair is placed on (x4, x5), so x4^3x5^3 is absorbed into the x5^6 coefficient.
- C2: the cover cubic becomes r^3 - 3t^2 r - 2 + s0 = 0.
- C3: the linear form L = A V + beta U is fixed by A^2 = -3 - s2 and 2 A beta = -s3, and r^3 - kappa r - 2 = 0.

## The implicit family I2s (implicit_families.py)

Take Dwork family I with x4 and x5 in the same triple. Its quadric and its cubic must both deform:

- A2 = x3^2 + q0(x4^2+x5^2) + q1 x4x5;
- A3 = U - lam V - w x3(x4^2+x5^2).

The parameters satisfy four polynomial equations. At s = 0 the point (1, 0, 0, i) solves them, and the Jacobian determinant there is **324 != 0**. By the implicit function theorem the family therefore exists near s = 0, and it is algebraic. A numerical continuation to (s0, s1) = (0.5, 0.3) has residual 1e-16. The family adds 72 classes.

The candidates were found with `first_order.py`. It checks whether x^m lies in the ideal (A1, A2, A3, B1, B2, B3)_6, which is the exact first-order deformation condition for a complete intersection on X = {sum A_i B_i}. Of all role placements of the Dwork families I, II and C, the following are first-order deformable along x4^3x5^3: I with x4, x5 in one triple; II with x4, x5 forming one of its pairs; C with x4, x5 = (y, z) or two of (a, b, c).

## Still open

- 240 classes of the 2-parameter family still have no cycles. The remaining first-order-deformable role is C with x4, x5 in (a, b, c). It extends for s1 = 0 (numerically), but every ansatz tried so far fails once s1 != 0 (residual about 1e-3). Either a larger ansatz is needed, or these cycles are obstructed at second order, and then the classes need different cycles.
- 432 classes of the 3-parameter family.
- The flatness check for II2, II2b, C2, I3 and C3.
