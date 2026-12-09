"""Fermat-adapted complete-intersection threefolds Z = V(A1..A4) in the Fermat quartic sixfold F = sum x_i^4 (P^7),
built from blocks:  pair L  {i,j}: A = x_i - z x_j            (z^4 = -1)
                    pair Q  {i,j}: A = x_i^2 - I x_j^2        (I^2 = -1)
                    quad AS1 (y0;y1,y2;y3): A = y0^2 - r y1 y2, A' = y1^2 + y2^2 - I y3^2   (r^2 = 2)
                    quad AS2 {y0,y3 | y1,y2}: A = y0 y3 - I y1 y2, A' = y0^2 + y3^2 - I(y1^2 + y2^2)
F = sum A_k B_k is checked.  All degrees <= 3, so Kloosterman 2104.14845 Thm 4.14 applies (T HL([Z]) = I_Z in degree 4).
Support of [Z] (Villaflor's CI period formula): a with coefficient of x^{(d-1)-a} = x^{3-a} in det Jac(A,B) nonzero.
Usage: python3 ci_supports.py p  -> ci_supports_p.json"""
import sys, itertools, subprocess, json, re
p = int(sys.argv[1]); d = 4
def root(k, v):
    for x in range(1, p):
        if pow(x, k, p) == v % p: return x
z = root(4, -1); I = root(2, -1); r = root(2, 2)
X = lambda k: f"x({k})"
def block(kind, vs):
    if kind == 'L':
        i, j = vs; A = f"{X(i)}-{z}*{X(j)}"; return [(A, f"({X(i)}^4+{X(j)}^4)/({A})")]
    if kind == 'Q':
        i, j = vs; return [(f"{X(i)}^2-{I}*{X(j)}^2", f"{X(i)}^2+{I}*{X(j)}^2")]
    if kind == 'AS1':
        y0, y1, y2, y3 = vs
        return [(f"{X(y0)}^2-{r}*{X(y1)}*{X(y2)}", f"{X(y0)}^2+{r}*{X(y1)}*{X(y2)}"),
                (f"{X(y1)}^2+{X(y2)}^2-{I}*{X(y3)}^2", f"{X(y1)}^2+{X(y2)}^2+{I}*{X(y3)}^2")]
    if kind == 'AS2':
        y0, y3, y1, y2 = vs
        return [(f"{X(y0)}*{X(y3)}-{I}*{X(y1)}*{X(y2)}", f"-2*({X(y0)}*{X(y3)}+{I}*{X(y1)}*{X(y2)})"),
                (f"{X(y0)}^2+{X(y3)}^2-{I}*({X(y1)}^2+{X(y2)}^2)", f"{X(y0)}^2+{X(y3)}^2+{I}*({X(y1)}^2+{X(y2)}^2)")]
def designs():
    V = list(range(8))
    def rec(rest, acc):
        if not rest: yield tuple(acc); return
        i = rest[0]
        for j in rest[1:]:
            for kind in ('L', 'Q'):
                yield from rec([k for k in rest if k not in (i, j)], acc + [(kind, (i, j))])
        for trio in itertools.combinations(rest[1:], 3):
            q = (i,) + trio
            others = [k for k in rest if k not in q]
            for y0 in q:
                for y3 in q:
                    if y3 == y0: continue
                    y1, y2 = [k for k in q if k not in (y0, y3)]
                    yield from rec(others, acc + [('AS1', (y0, y1, y2, y3))])
            for (y0, y3) in [(i, t) for t in trio]:
                y1, y2 = [k for k in q if k not in (y0, y3)]
                yield from rec(others, acc + [('AS2', (y0, y3, y1, y2))])
    yield from rec(V, [])
def script(des):
    eqs = [e for kind, vs in des for e in block(kind, vs)]
    As = ','.join(a for a, b in eqs); Bs = ','.join(b for a, b in eqs)
    chk = '+'.join(f"({a})*({b})" for a, b in eqs)
    return f"""ring R={p},(x(0..7)),dp;
poly F=0; int i; for(i=0;i<=7;i++){{F=F+x(i)^4;}}
if (F-({chk})!=0) {{ "BAD"; }}
matrix M=jacob(ideal({As},{Bs})); poly D=det(M);
int k; for (k=1;k<=size(D);k++) {{ string(leadexp(D[k])); }}
quit;"""
if __name__ == '__main__':
    out = {}
    allD = list(designs())
    # one representative per pattern of kinds+variables is needed; supports of different root choices are translates
    batch = []
    for des in allD:
        s = subprocess.run(["Singular", "-q"], input=script(des), capture_output=True, text=True).stdout
        assert "BAD" not in s, (des, s)
        exps = [tuple(int(t) for t in re.findall(r"-?\d+", line)) for line in s.strip().splitlines() if line.strip()]
        sup = sorted({tuple(3 - e for e in ex) for ex in exps if all(e <= 2 for e in ex)})
        out[repr(des)] = sup
    json.dump(out, open(f"ci_supports_{p}.json", "w"))
    print(len(out), "designs")
