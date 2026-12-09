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
| Fermat + s0 x4^3x5^3 + s1 x0..x5 (contains the Dwork pencil) | 2 | 672 | **672 (all)** | II2, II2b (Dwork family II), C2 (Dwork family C), I2s (family I, implicit), I-split (new); roles b, c of the I-split limit surface (explicit_roles.py), lines on a cubic surface (cubic_lines.py) |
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

- **New family I-split covers 96 of the 240 (now 528/672).** `isplit_family.py`. All 240 missing classes are of triple type with x4 and x5 in different triples. Weighting the squares of x4, x5 in the triple quadrics, A1 = x0^2 + x1^2 + mu x4^2 and A2 = x2^2 + x3^2 + nu x5^2, leaves the remainder [3mu U^2 + s1 UV + 3nu V^2] + [(1-mu^3) x4^6 + s0 x4^3x5^3 + (1-nu^3) x5^6], a quadratic form in the cubics U, V, x4^3, x5^3. It factors (A3 B3, cubics) iff s1^2 = 36 mu nu and s0^2 = 4(1-mu^3)(1-nu^3): two equations, two unknowns, so the surface exists on the very general member. The identity is checked symbolically at the Fermat limit (mu = 0, nu = 1) and to 1e-50 at a random (s0, s1). Its 120 Fermat characters are all persistent and 96 of them are new. This is a different Fermat-limit surface (A1 = x0^2 + x1^2) from family I, which explains why family I itself is obstructed in this role while its classes still deform.
- **Roles of the I-split limit surface: 648/672 numerically.** `pts_roles.py`. At the Fermat point I-split is pair quadric + square triple + single cube (A3 = x_k^3 + d prod(T), d^2 = -3). Of its 60 roles, 24 have all Fermat characters persistent. Gauss-Newton continuation with all six polynomials fully general keeps all 24 at residual 4e-16 along a path through generic (s0, s1). As a control, the obstructed C role reaches residual 1e-4 on the same kind of path. The 24 roles are 12 I-split roles plus two new types, now with explicit formulas (`explicit_roles.py`, identities checked exactly at rational parameters):
  - role b, pair (x0, x4), single x5: A1 = x0^2 + al x4^2 + ga x5^2, A3 = 6V + s1 W - sqrt(-12)(k0 x5^3 + k3 x4^3), with s1^2 = 36 al ga, k3^2 = 1 - al^3, k0^2 = 1 - ga^3, s0 = 2 k0 k3;
  - role c, pair (x4, x5), single x0: A1 = e x0^2 + x4^2 + x5^2 + b x4x5, A3 = 6V + s1 W - l x0 (x0^2 - rho x4x5), with s0 = b^3 - 3b, s1^2 (e^3 - 1) = 9e((4 - b^2)e^3 - 4 + 4b^2).
  Both come from one reduction: with A2 = x1^2 + x2^2 + x3^2, F = A2 B2 + [(6V + s1 W)^2 - D]/12 with D = s1^2 W^2 - 12 G(x0, x4, x5), so it suffices to find a conic in the (x0, x4, x5)-plane on which D is a square. So 648/672 is now proven, not only numerical.
- **The last 24 classes: lines on a cubic surface (672/672).** `cubic_lines.py`. With p = x0^3 + x2^3, q = x1^3 + x3^3 and the quadrics w = x0x2, v = x1x3, P = x4^2 + x5^2, m = x4x5, the family is F_s = (p + iq)(p - iq) - R_s(w, v, P, m) with the cubic form R_s = 2w^3 + 2v^3 - (P^3 - 3Pm^2 + s0 m^3) - s1 w v m. This is the pullback of a quotient by a group generated by x0 <-> x2, x1 <-> x3 and (x0, x2) -> (om x0, om^-1 x2), (x1, x3) -> (om x1, om^-1 x3), which preserves every member. Each line {L1 = L2 = 0} on the cubic surface {R_s = 0} gives the complete-intersection surface {L1 = L2 = p + iq = 0} of degrees (2, 2, 3) on X_s. At s = 0 the cubic surface is 4w^3 + 4v^3 = (P + im)^3 + (P - im)^3 (Fermat type, smooth). Two lines of it, continued by the implicit function theorem (4 unknowns, 4 equations, exact Jacobian 324 c om with c^3 = 4), give 120 persistent characters after the symmetries. Together with everything above: **672/672**. Cross-checks: the Fermat identity is exact, and at (s0, s1) = (0.05, 0.07) the continued line and F_s - sum A_i B_i have residual 1e-40.
- **3-parameter family: 540/540.** The pair-quotient criterion (PAIR-QUOTIENT.md) covers 360, and I3, C3 cover 108. `three_param_roles.py` covers the last 72 explicitly: the I-split limit surface in the role pair (x0, x1) + single x2 + square triple (x3, x4, x5), with conic A1 = x0^2 + x1^2 + ga x2^2, ga = (s3^2 - 4(3+s2)s1)/(12(3+s2)). The identity is checked exactly at rational parameters.
- **These were the 24 classes left before cubic_lines.py:** the conjugate types (1,1,4,4|3,5) and (2,2,5,5|1,3). Their only decompositions are pair (x_i, x5) + quadruple of sum 12, or a triple containing both x4 and x5. The quadruple part (1,4,4,3) is not pair- or triple-decomposable, so at s1 = 0 these classes come from join cones over exceptional (non-line) curves on the Fermat sextic surface. None of the Fermat roles of I, II, C, or pair-pair-single-single has an all-persistent class containing them.
- **144 classes of the 2-parameter family had no proven cycles after I-split** (types (1,1,4,4|3,5), (1,2,3,5|3,4), (1,3,3,5|2,4), (1,3,4,5|2,3), (2,2,5,5|1,3) up to S4 x swap). The text below describes the 240 before I-split.
- **240 classes of the 2-parameter family had no cycles before I-split.** These are proven persistent rational Hodge classes (PERSISTENCE.md), and none of the Dwork-type constructions realizes them:
  - 192 + 24 of them arise at the Fermat point only from family II in roles that are **obstructed at first order** along x4^3x5^3 (first_order.py). In those roles x4 and x5 are not one of II's pairs.
  - 24 arise only from family C with x4, x5 among (a, b, c). That role passes the first-order test, but `newton_ci.py`, run with all six equations fully general (about 400 free coefficients), shows an **obstruction at the mixed order s0*s1**: the residual stays at 1e-16 for s1 = 0 and grows linearly, about 5e-3 * s1, once s1 != 0. Family I passes the same test perfectly, as a control. (Correction, HL-SMOOTH.md: that C role is not persistent, only 8 of its 24 characters lie in P, so the obstruction is expected.)
  - So these 240 classes are a concrete test case. By the Hodge conjecture they must be algebraic on the very general member of a 2-parameter family, but they need cycles of a new kind: not complete intersections of the Dwork types, possibly combinations that deform only as a sum.
- 432 classes of the 3-parameter family.
- The flatness check for II2, II2b, C2, I3 and C3.
