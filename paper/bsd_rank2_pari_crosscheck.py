"""Independent PARI/GP cross-check of the rank-two CM quotients for
E34: y^2 = x^3 - 34^2 x (LMFDB 18496.j3), p = 5, and
E210: y^2 = x^3 - 210^2 x (conductor 705600), p = 13.

Run: pip install cypari2 && python3 paper/bsd_rank2_pari_crosscheck.py
Uses only PARI (ellrank, ellsaturation, ellanalyticrank, ellpadicbsd,
ellpadicregulator); no code from bsd/.

q_inf = L''(E,1) / (2 * Omega * Reg)  (Omega over both real components)
q_p   = c_2 / ((1 - 1/alpha)^2 * Reg_gamma)
PARI's ellpadicbsd returns Lp ~ Reg_p * Sha with Tamagawa/torsion removed,
so q_p = (Lp / Reg_p) * prod c_v / #tors^2 / kappa, where kappa is the
scaling of PARI's modular symbol relative to the Neron period. kappa = 2
for these curves; it is calibrated below on rank-zero quadratic twists,
where L(E_d,1)/Omega is checked against PARI's p-adic value at the trivial
character with the same modular symbol of E.
"""
import cypari2

gp = cypari2.Pari()
gp.allocatemem(4 * 10**9)
gp.set_real_precision(60)

CASES = [
    (34, 5, "[[-16,120],[-2,48]]", [29, 37, 41], 14),
    (210, 13, "[[-90,1800],[-150,-1800]]", [37, 41], 8),
]

for D, p, gens, twists, n in CASES:
    gp(f"E=ellinit([0,0,0,-{D}^2,0]); G=ellsaturation(E,{gens},1000)")
    print(f"=== E{D}, p={p}")
    print(" conductor", gp("ellglobalred(E)[1]"), " rank (ellrank)", gp("ellrank(E)[1..2]"))
    print(" tors", gp("elltors(E)[1]"), " prod c_v", gp("ellglobalred(E)[3]"), " a_p", gp(f"ellap(E,{p})"))
    gp("L=ellanalyticrank(E); Om=ellbsd(E)*elltors(E)[1]^2/ellglobalred(E)[3];"
       "Reg=matdet(ellheightmatrix(E,G)); A=ellglobalred(E)[3]/elltors(E)[1]^2")
    print(" analytic rank", gp("L[1]"), " L''(1) =", gp("L[2]"))
    print(" Omega =", gp("Om"), " Reg =", gp("Reg"))
    print(" q_inf =", gp("L[2]/(2*Om*Reg)"), " prod c_v/tors^2 =", gp("A"))
    for d in twists:
        gp(f"Et=ellinit(elltwist(E,{d}))")
        print(f" calibration twist {d}: rank_an", gp("ellanalyticrank(Et)[1]"),
              " Sha_an(twist) =", gp("lfun(Et,1)/ellbsd(Et)"),
              " PARI p-adic =", gp(f"ellpadicbsd(E,{p},4,{d})[2]"))
    print(" q_p =", gp(f"B=ellpadicbsd(E,{p},{n}); B[2]/ellpadicregulator(E,{p},{n}+2,G)*A/2"),
          " (p-adic order", gp("B[1]"), ")")
