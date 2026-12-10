"""Euler factors of V at z*=1/512 (t*=sqrt2/32) from exact point counts (trace258.c), checks used in FH-2.
Run: gcc -O2 -o trace258 trace258.c && python3 euler.py   (~25 s)"""
import subprocess, cypari2
pari = cypari2.Pari()
def tr(p, deg): return int(subprocess.check_output(['./trace258', str(p), '1', str(deg)]).split()[-1])
fields = {}
for p in [17, 41, 73, 89, 97, 113]:
    a, t2 = tr(p, 1), tr(p, 2)
    assert tr(p, 1) == int(subprocess.check_output(['./trace258', str(p), '-1', '1']).split()[-1])  # t* and -t*
    c = (a*a - t2)//2
    P = pari(f"x^4-({a})*x^3+({c})*x^2-({p**3*a})*x+{p**6}")
    weil = max(abs(abs(complex(r))/p**1.5 - 1) for r in pari.polroots(P))
    K = pari(f"nffactor(nfinit(y^2+2), {P})")
    irr = int(pari.polisirreducible(P))
    R = pari(f"my(R=polresultant({P}, subst({P},x,x*y), x)); subst(R,y,x)")
    cyc = [str(f) for f in pari.factor(R)[0] if pari.poliscyclo(f)]
    line = f"p={p} a_p={a} c2={c} P=x^4-({a})x^3+({c})x^2-p^3({a})x+p^6 | Weil dev {weil:.1e} | irreducible/Q {irr} | cyclotomic factors of root-ratio poly {cyc}"
    if irr: line += f" | Q(pi)=polredabs {pari.polredabs(P)} disc {pari.nfdisc(P)}"
    line += f" | over Q(sqrt-2): {pari.lift(K[0])}"
    print(line)
