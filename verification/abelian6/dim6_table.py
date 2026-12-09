"""S2: Hodge classes vs divisor-generated classes for abelian sixfolds, case by case (generic Hodge group).
Run: python3 dim6_table.py   (seconds). See ABELIAN6-TABLE.md for the derivation of each group."""
from hodge_engine import *

def tor(d): return d  # dict coord -> weight (a torus element in the Cartan)

cases = []
# ---- simple, by Albert type ----
cases.append(make(12, [sp_std(0, 6)], name='I  End=Q            Sp12'))
cases.append(make(12, [sp_std(0, 3), sp_std(6, 3)], name='I  F quadratic       Sp6^2'))
cases.append(make(12, [sp_std(0, 2), sp_std(4, 2), sp_std(8, 2)], name='I  F cubic           Sp4^3'))
cases.append(make(12, [sp_std(2 * a, 1) for a in range(6)], name='I  F sextic          SL2^6'))
c, r = copies(*sp_std(0, 3), 6, 2)
cases.append(make(12, [(c, r)], name='II D/Q indefinite    Sp6 x 1_2'))
parts = [copies(*sp_std(4 * a, 1), 2, 2) for a in range(3)]
cases.append(make(12, parts, name='II D/F cubic         SL2^3 x 1_2'))
c, r = copies(*so_even(0, 3), 6, 2)
cases.append(make(12, [(c, r)], name='III D/Q definite     SO6 x 1_2'))
cases.append(make(12, [gl_std_dual(0, 6, 6, special=True)], name='IV K, (3,3)          SL6'))
cases.append(make(12, [gl_std_dual(0, 6, 6)], name='IV K, (p,q) p!=q     GL6'))
# quartic CM L, dim_L = 3; coords W1 0-2, W1* 3-5, W2 6-8, W2* 9-11
s1 = gl_std_dual(0, 3, 3, special=True); s2 = gl_std_dual(6, 9, 3, special=True)
z = lambda a, b: {0: a, 1: a, 2: a, 3: -a, 4: -a, 5: -a, 6: b, 7: b, 8: b, 9: -b, 10: -b, 11: -b}
cases.append(make(12, [s1, s2], [z(1, -1)], name='IV L quartic biquadr., (2,1),(1,2)  SL3^2.T1'))
cases.append(make(12, [s1, s2], [z(1, 0), z(0, 1)], name='IV L quartic non-biquadr, (2,1),(1,2) GL3^2'))
# (3,0),(2,1): Hg = Res_{F/Q}U(h) is Q-simple-ish, so the compact SU(3) at sigma_1 is in Hg too
cases.append(make(12, [s1, s2], [z(1, 0), z(0, 1)], name='IV L quartic, (3,0),(2,1)  SL3^2.T2'))
# sextic CM L, dim_L = 2; blocks (W_i 2, W_i* 2) at offsets 4i
sl2s = [gl_std_dual(4 * i, 4 * i + 2, 2, special=True) for i in range(3)]
zz = lambda i: {4 * i: 1, 4 * i + 1: 1, 4 * i + 2: -1, 4 * i + 3: -1}
cases.append(make(12, sl2s, name='IV L sextic, (1,1)^3 -> really II/III over F'))
cases.append(make(12, sl2s, [zz(0), zz(1), zz(2)], name='IV L sextic, (2,0),(1,1),(1,1)  SL2^3.T3'))
# ---- products with a centre relation (K imaginary quadratic acting on every factor) ----
# E x B5, B5 of signature (2,3): coords W_E 0, W_E* 1, W_B 2-6, W_B* 7-11 ; centre (5 on E, -1 on B)
sB = gl_std_dual(2, 7, 5, special=True)
cases.append(make(12, [sB], [{0: 5, 1: -5, **{2 + a: -1 for a in range(5)}, **{7 + a: 1 for a in range(5)}}],
                  name='prod E x B5(2,3)   SL5.T1'))
# B3(2,1) x B3'(1,2) non-isogenous: same group as biquadratic quartic case
cases.append(make(12, [s1, s2], [z(1, -1)], name="prod B3(2,1) x B3'(1,2)  SL3^2.T1"))
# E^2 x B4(1,3): coords W_E 0-1, W_E* 2-3, W_B 4-7, W_B* 8-11 ; centre (2 on E, -1 on B)
sB4 = gl_std_dual(4, 8, 4, special=True)
cases.append(make(12, [sB4], [{0: 2, 1: 2, 2: -2, 3: -2, 4: -1, 5: -1, 6: -1, 7: -1, 8: 1, 9: 1, 10: 1, 11: 1}],
                  name='prod E^2 x B4(1,3)  SL4.T1'))
# E x E' x B4(2,2)?  product of Weil types with independent Hodge groups: SL2-free; check E_K x B5 generic (no relation)
cases.append(make(12, [sB], [{0: 1, 1: -1}, {**{2 + a: 1 for a in range(5)}, **{7 + a: -1 for a in range(5)}}],
                  name='prod E x B5 no relation  SL5.T2'))

if __name__ == '__main__':
    for G in cases:
        r1 = G.table(PRIMES[0]); r2 = G.table(PRIMES[1])
        assert r1 == r2, (G.name, r1, r2)
        print(f"{G.name:48s} " + "  ".join(f"H^{k}:{h}" + (f"(+{h-l})" if h != l else "") for k, h, l in r1), flush=True)
