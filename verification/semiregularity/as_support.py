"""Supports of Fermat CI cycles Z = cone(x_i = z x_j) over Aoki-Shioda-type curve
T1 {y0^2 = r y1 y2, y1^5 + y2^5 = c y3^5} or T2 {y0 y3 = -y1 y2, y0^5 + y3^5 = c(y1^5 + y2^5)} (d = 10), via Villaflor's CI period formula:
for F = sum f_k g_k, the period of res(x^{a-1} Omega/F^3) over Z is const * coeff of the socle
monomial prod x_i^{d-2} in x^{a-1} det Jac(f,g); so p_a(Z) != 0 iff x^{(d-1)-a} has nonzero coeff in det.
Computation in Singular over F_p.  Usage: python3 as_support.py p  -> as_support_p.txt (json)"""
import sys, itertools, subprocess, json, re
p = int(sys.argv[1]); d = 10
def root(k, val):  # some x with x^k = val mod p
    for x in range(1, p):
        if pow(x, k, p) == val % p: return x
zeta = root(10, -1); r = root(5, 2); c = root(2, -1)
def singular_det(i, j, y, typ=1):
    y0, y1, y2, y3 = y
    X = lambda k: f"x({k})"
    f1 = f"{X(i)}-{zeta}*{X(j)}"
    g1 = f"({X(i)}^10+{X(j)}^10)/({f1})"
    f2 = f"{X(y0)}^2-{r}*{X(y1)}*{X(y2)}"
    g2 = f"({X(y0)}^10-{pow(r,5,p)}*{X(y1)}^5*{X(y2)}^5)/({f2})"
    f3 = f"{X(y1)}^5+{X(y2)}^5-{c}*{X(y3)}^5"
    g3 = f"{X(y1)}^5+{X(y2)}^5+{c}*{X(y3)}^5"
    if typ == 2:  # {y0 y3 = - y1 y2, y0^5 + y3^5 = c (y1^5 + y2^5)}
        f2 = f"{X(y0)}*{X(y3)}+{X(y1)}*{X(y2)}"
        g2 = f"-2*({X(y0)}^5*{X(y3)}^5+{X(y1)}^5*{X(y2)}^5)/({f2})"
        f3 = f"{X(y0)}^5+{X(y3)}^5-{c}*({X(y1)}^5+{X(y2)}^5)"
        g3 = f"{X(y0)}^5+{X(y3)}^5+{c}*({X(y1)}^5+{X(y2)}^5)"
    return f"""ring R={p},(x(0..5)),dp; option(redSB);
poly f1={f1}; poly g1={g1}; poly f2={f2}; poly g2={g2}; poly f3={f3}; poly g3={g3};
poly F=x(0)^10+x(1)^10+x(2)^10+x(3)^10+x(4)^10+x(5)^10;
if (F-f1*g1-f2*g2-f3*g3!=0) {{ "BAD"; }}
matrix M=jacob(ideal(f1,f2,f3,g1,g2,g3)); poly D=det(M);
int k; for (k=1;k<=size(D);k++) {{ string(leadexp(D[k])); }}
quit;"""
out = {}
for i, j in itertools.combinations(range(6), 2):
    rest = [k for k in range(6) if k not in (i, j)]
    for typ in (1, 2):
     for y0 in rest:
        for y3 in rest:
            if y3 == y0 or (typ == 2 and y3 < y0): continue
            y1, y2 = [k for k in rest if k not in (y0, y3)]
            s = subprocess.run(["Singular", "-q"], input=singular_det(i, j, (y0, y1, y2, y3), typ),
                               capture_output=True, text=True).stdout
            assert "BAD" not in s, s
            exps = [tuple(int(t) for t in re.findall(r"-?\d+", line)) for line in s.strip().splitlines() if line.strip()]
            sup = sorted({tuple(9 - e for e in ex) for ex in exps if all(e <= 8 for e in ex)})
            out[f"T{typ} {i}{j}|{y0},{y1}{y2},{y3}"] = sup
json.dump(out, open(f"as_support_{p}.txt", "w"))
print(len(out), "types; support sizes", sorted({len(v) for v in out.values()}))
