"""Pseudo-solutions a^3 + u*3^t = C^k, u = +-1, gcd(a, 3C) = 1 if t > 0, k >= 1  (iroot search).
usage: python3 pseudo.py Cmax [kmax] [tmax]"""
import sys, math
def icbrt(x):
    s = -1 if x < 0 else 1; x = abs(x); r = round(x ** (1/3))
    for d in (-2, -1, 0, 1, 2):
        if (r + d) ** 3 == x: return s * (r + d)
    return None
Cmax = int(sys.argv[1]); kmax = int(sys.argv[2]) if len(sys.argv) > 2 else 9; tmax = int(sys.argv[3]) if len(sys.argv) > 3 else 60
for C in range(2, Cmax + 1):
    found = []
    for k in range(1, kmax + 1):
        for t in range(0, tmax + 1):
            for u in (1, -1):
                a = icbrt(C**k - u * 3**t)
                if a is None or a == 0 or math.gcd(a, C) > 1 or (t > 0 and a % 3 == 0): continue
                found.append("%d^3%s3^%d=%d^%d[r=%d]" % (a, "+" if u > 0 else "-", t, C, k, k % 3))
    print(C, "classes r:", sorted({int(s[-2]) for s in found}), " ".join(found))
