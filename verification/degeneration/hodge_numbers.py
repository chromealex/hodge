"""Hodge numbers of smooth complete intersections (Hirzebruch chi_y via Chern roots)
and the limit mixed Hodge structure of the degeneration of sextic fourfolds
    X_t = {F1*F2 + t*G = 0} in P^5,  deg F1 = deg F2 = 3, deg G = 6,
to the union of two cubic fourfolds Y1 u Y2.

Semistable model: blow up the total space along Y1 = {F1 = t = 0}.
Central fibre  Y1~ u Y2,  Y1~ = Bl_S Y1,  S = {F1=F2=G=0} (CI (3,3,6) surface),
double locus   D = {F1=F2=0} (CI (3,3) Calabi-Yau threefold).
Weight spectral sequence (two components):
    Gr_5 = H^3(D)(-1),  Gr_3 = H^3(D),
    Gr_4 = ker(H^4(Y1~)+H^4(Y2) -> H^4(D)) / im(H^2(D)(-1)).
"""
import sympy as sp

y, h = sp.symbols('y h')


def chi_y(N, degs):
    """sum_p chi(Omega^p_X) y^p for a smooth CI of multidegree degs in P^N."""
    n = N - len(degs)
    def Q(x):  # (1 + y e^{-x}) x / (1 - e^{-x}), as series in h up to h^n
        return sp.series((1 + y*sp.exp(-x))*x/(1 - sp.exp(-x)), h, 0, n + 1).removeO()
    expr = Q(h)**(N + 1) / (1 + y)
    for d in degs:
        expr = expr / Q(d*h)
    ser = sp.series(sp.expand(expr), h, 0, n + 1).removeO()
    top = sp.expand(ser).coeff(h, n)
    deg = 1
    for d in degs:
        deg *= d
    return sp.Poly(sp.expand(sp.simplify(top*deg)), y)


def hodge_ci(N, degs):
    """dict (p,q) -> h^{p,q}; uses Lefschetz outside the middle degree."""
    n = N - len(degs)
    c = chi_y(N, degs)
    H = {}
    for p in range(n + 1):
        chip = c.coeff_monomial(y**p)
        # chi(Omega^p) = sum_q (-1)^q h^{p,q};  off-middle: h^{p,p}=1 (p != n/2)
        rest = sum((-1)**q for q in range(n + 1) if q == p and p + q != n)
        H[(p, n - p)] = (chip - rest) * (-1)**(n - p)
        for q in range(n + 1):
            if p + q != n:
                H[(p, q)] = 1 if p == q else 0
    return H


def show(name, H, n):
    mid = [H[(p, n - p)] for p in range(n + 1)]
    print(f"{name}: middle h^(p,n-p) = {mid}, b_n = {sum(mid)}")
    return mid


X = show("sextic fourfold X_t", hodge_ci(5, [6]), 4)
Y = show("cubic fourfold Y_i", hodge_ci(5, [3]), 4)
D = show("CY3 D=(3,3)", hodge_ci(5, [3, 3]), 3)
S = show("surface S=(3,3,6)", hodge_ci(5, [3, 3, 6]), 2)

b3D = sum(D)
# Hodge numbers of Gr_4 from the limit: F-filtration bookkeeping
# Gr_5 = H^3(D)(-1): types (4,1),(3,2),(2,3),(1,4) dims D[3],D[2],D[1],D[0]
# Gr_3 = H^3(D):     types (3,0),(2,1),(1,2),(0,3)
g4_40 = X[4] - D[3]                  # F^4: (4,1) of Gr_5
g4_31 = X[3] - D[2] - D[3]           # F^3/F^4: (3,2) of Gr_5 and (3,0) of Gr_3
g4_22 = X[2] - D[1] - D[2]           # (2,3) of Gr_5, (2,1) of Gr_3
gr4 = [g4_40, g4_31, g4_22, g4_31, g4_40]
print("Gr_4 of limit (from X_t and D):", gr4, "dim", sum(gr4), "= b4 - 2 b3(D) =", sum(X) - 2*b3D)

# Gr_4 from the components: H^4(Y1)+H^2(S)(-1)+H^4(Y2), minus the two Tate classes
comp = [0, Y[1] + S[0] + Y[1], Y[2] + S[1] + Y[2] - 2, Y[1] + S[0] + Y[1], 0]
print("Gr_4 from components:          ", comp, "dim", sum(comp))
assert comp == gr4, "bookkeeping mismatch"
print("codim of the two-cubic stratum {F1*F2} in P^461:", 461 - 2*55, " vs h^{3,1}(Gr_4) =", gr4[1])
print("OK: Gr_4 = H^4(Y1) + H^4(Y2) + H^2(S)(-1) minus 2 Tate classes; h^{2,0}(S) =", S[0])
