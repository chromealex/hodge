"""Supports of Fermat-adapted CI threefolds in the Fermat SEXTIC sixfold (P^7), designs with quadruple blocks:
 AS1 (y0;y1,y2;y3): y0^2 - r y1y2 (r^3=2), y1^3+y2^3 - I y3^3
 AS2 {y0,y3|y1,y2}: y0y3 - s y1y2 (s^3=-1), y0^3+y3^3 - I(y1^3+y2^3)
 H   (y0,y1,y2;y3): y0y1y2 - c y3^3 (3c^2=-1), y0^2 + y1^2 + y2^2      [Hesse: u^3+v^3+w^3-3uvw = prod(u+w^k v+w^2k w)]
 pair blocks P_T {i,j}: prod_{z in T}(x_i - z x_j), T one representative subset per nonzero pattern.
Villaflor formula: a in supp iff coeff of x^{5-a} in det Jac(A,B) != 0.  Usage: python3 ci6_supports.py p -> ci6_supports_p.json"""
import sys, itertools, subprocess, json, re, cmath
p = int(sys.argv[1]); d = 6
def root(k, v):
    for x in range(1, p):
        if pow(x, k, p) == v % p: return x
z12 = next(x for x in range(2, p) if pow(x, 12, p) == 1 and pow(x, 6, p) != 1 and pow(x, 4, p) != 1)  # primitive 12th root
negroots = [pow(z12, 2 * k + 1, p) for k in range(6)]   # z^6 = -1
I = pow(z12, 3, p); r = root(3, 2); s = root(3, -1); c = next(x for x in range(1, p) if (3 * x * x + 1) % p == 0)
X = lambda k: f"x({k})"
# representative subsets per pattern (computed over C in pair_ci.py: patterns [3],[2,4],[1,3,5],[1,2,4,5],[1..5])
def pattern(T):
    rts = [cmath.exp(1j * cmath.pi * (2 * k + 1) / 6) for k in range(6)]
    return tuple(b for b in range(1, 6) if abs(sum(rts[k] ** b for k in T)) > 1e-9)
reps = {}
for rr in range(1, 6):
    for T in itertools.combinations(range(6), rr):
        reps.setdefault(pattern(T), T)
PAIRS = sorted(reps.items(), key=lambda t: len(t[1]))
def pair_block(i, j, T):
    A = '*'.join(f"({X(i)}-{negroots[k]}*{X(j)})" for k in T)
    return [(A, f"({X(i)}^6+{X(j)}^6)/({A})")]
def quad_block(kind, vs):
    y0, y1, y2, y3 = map(X, vs)
    if kind == 'AS1':
        return [(f"{y0}^2-{r}*{y1}*{y2}", f"({y0}^6-2*{y1}^3*{y2}^3)/({y0}^2-{r}*{y1}*{y2})"),
                (f"{y1}^3+{y2}^3-{I}*{y3}^3", f"{y1}^3+{y2}^3+{I}*{y3}^3")]
    if kind == 'AS2':   # vs = (y0, y3, y1, y2)
        a0, a3, a1, a2 = map(X, vs)
        A = f"{a0}*{a3}-{s}*{a1}*{a2}"
        return [(A, f"-2*({a0}^3*{a3}^3+{a1}^3*{a2}^3)/({A})"),
                (f"{a0}^3+{a3}^3-{I}*({a1}^3+{a2}^3)", f"{a0}^3+{a3}^3+{I}*({a1}^3+{a2}^3)")]
    if kind == 'H':     # vs = (y0, y1, y2, y3)
        A1 = f"{y0}*{y1}*{y2}-{c}*{y3}^3"
        L0 = f"{y0}^2+{y1}^2+{y2}^2"
        U = f"({y0}^6+{y1}^6+{y2}^6-3*{y0}^2*{y1}^2*{y2}^2)/({L0})"
        return [(A1, f"3*({y0}*{y1}*{y2}+{c}*{y3}^3)"), (L0, U)]
def hh_block(vs):
    """6-variable Hesse block: u^3+v^3+w^3 = prod L_k + 3uvw with u=y0^2.. ; F6 = L(y0..2)*U + L(y3..5)*U' + 3(m^2 + m'^2),
    m = y0y1y2, m' = y3y4y5; A1 = m - I m', A2 = L(y0..2), A3 = L(y3..5) (degrees 3, 2, 2)."""
    y = list(map(X, vs))
    m1 = f"{y[0]}*{y[1]}*{y[2]}"; m2 = f"{y[3]}*{y[4]}*{y[5]}"
    L1 = f"{y[0]}^2+{y[1]}^2+{y[2]}^2"; L2 = f"{y[3]}^2+{y[4]}^2+{y[5]}^2"
    U1 = f"({y[0]}^6+{y[1]}^6+{y[2]}^6-3*{y[0]}^2*{y[1]}^2*{y[2]}^2)/({L1})"
    U2 = f"({y[3]}^6+{y[4]}^6+{y[5]}^6-3*{y[3]}^2*{y[4]}^2*{y[5]}^2)/({L2})"
    return [(f"{m1}-{I}*{m2}", f"3*({m1}+{I}*{m2})"), (L1, U1), (L2, U2)]
def script(eqs):
    As = ','.join(a for a, b in eqs); Bs = ','.join(b for a, b in eqs)
    chk = '+'.join(f"({a})*({b})" for a, b in eqs)
    return f"""ring R={p},(x(0..7)),dp;
poly F=0; int i; for(i=0;i<=7;i++){{F=F+x(i)^6;}}
if (F-({chk})!=0) {{ "BAD"; }}
matrix M=jacob(ideal({As},{Bs})); poly D=det(M);
int k; for (k=1;k<=size(D);k++) {{ string(leadexp(D[k])); }}
quit;"""
designs = {}
quads = [('AS1', (0, 1, 2, 3)), ('AS2', (0, 3, 1, 2)), ('H', (0, 1, 2, 3))]
for qk, qv in quads:
    for (p1, T1), (p2, T2) in itertools.combinations_with_replacement(PAIRS, 2):
        designs[f"{qk}+P{p1}+P{p2}"] = quad_block(qk, qv) + pair_block(4, 5, T1) + pair_block(6, 7, T2)
    for qk2, qv2 in quads:
        if quads.index((qk2, qv2)) < quads.index((qk, qv)): continue
        qv2s = tuple(v + 4 for v in qv2)
        designs[f"{qk}+{qk2}"] = quad_block(qk, qv) + quad_block(qk2, qv2s)
for (pp, T) in PAIRS:
    designs[f"HH+P{pp}"] = hh_block((0, 1, 2, 3, 4, 5)) + pair_block(6, 7, T)
out = {}
for name, eqs in designs.items():
    sres = subprocess.run(["Singular", "-q"], input=script(eqs), capture_output=True, text=True).stdout
    assert "BAD" not in sres, (name, sres[:300])
    exps = [tuple(int(t) for t in re.findall(r"-?\d+", l)) for l in sres.strip().splitlines() if l.strip()]
    out[name] = sorted({tuple(5 - e for e in ex) for ex in exps if all(e <= 4 for e in ex)})
    print(name, len(out[name]), flush=True)
json.dump(out, open(f"ci6_supports_{p}.json", "w"))
