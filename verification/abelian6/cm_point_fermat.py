"""AB6-004 at the CM point t = -1 of the Shimura curve C_t: y^5 = x(x-1)(x-t).
C_{-1}: y^10 = u(u-1)^2 (u = x^2) is the quotient of the Fermat curve F_10 by the character (1,2,7);
D: y^5 = x(1-x)^3 is the quotient of F_10 by (2,6,2) (= F_5 character (1,3,1)).
H^1(F_m) = sum of lines l_a, a=(a0,a1,a2), sum = 0 mod m, entries != 0; type (1,0) iff <a0>+<a1>+<a2> = m.
The flat classes of AB6-004 live in M^v (x) T(J(D)), M = sum_j wedge^2 H^1_j(C) (Z/5-eigenspaces).
At the CM point they are spanned by character lines that are Hodge for every u in (Z/m)^*.
A line is 'decomposable' if its 4 characters split into two pairs, each pair a Hodge class on a product
of two Fermat curves (a divisor class, hence algebraic)."""
from itertools import combinations
m = 10
U = [u for u in range(1, m) if __import__('math').gcd(u, m) == 1]
def mul(k, a): return tuple(k * x % m for x in a)
def ok(a): return all(x % m for x in a)
def typ(a): return 1 if sum(x % m for x in a) == m else 0   # 1 = (1,0)
def neg(a): return tuple(-x % m for x in a)

C_chars = {k: mul(k, (1, 2, 7)) for k in range(1, m) if ok(mul(k, (1, 2, 7)))}
D_chars = sorted({mul(k, (2, 6, 2)) for k in range(1, m) if ok(mul(k, (2, 6, 2)))})
# Z/5 character of a line: action of y -> zeta_5 y. For C (y^10 = ...): y -> zeta_10^2 y acts by zeta_5^k on l_{k(1,2,7)}.
def j_of_C(k): return k % 5
# signature check: dims of H^{1,0} in each Z/5 eigenspace of C
sig = {j: sum(typ(C_chars[k]) for k in C_chars if j_of_C(k) == j) for j in range(1, 5)}
print('C chars:', C_chars); print('H^{1,0} per Z/5-eigenspace of C:', sig, '(expect one 2, one 0, two 1)')
print('D chars:', D_chars, ' types', [typ(b) for b in D_chars])

# M lines: wedge of the two lines in the same Z/5 eigenspace (k, k+5)
M = [(C_chars[k], C_chars[k + 5]) for k in range(1, 5) if k in C_chars and k + 5 in C_chars]
# T(J(D)): wedge^2 lines of H^1(D) whose types are not both... take all pairs; Hodge test decides
Dpairs = list(combinations(D_chars, 2))

def hodge4(chars):
    # chars: list of 4 lines whose tensor (for M^v we use the NEGATED characters) we test
    return all(sum(typ(mul(u, a)) for a in chars) == 2 for u in U)

def pair_hodge(a, b):
    return all(typ(mul(u, a)) + typ(mul(u, b)) == 1 for u in U)

def decomposable(ch):
    a, b, c, d = ch
    return any(pair_hodge(p[0], p[1]) and pair_hodge(q[0], q[1])
               for p, q in [((a, b), (c, d)), ((a, c), (b, d)), ((a, d), (b, c))])

found = []
for (a1, a2) in M:
    dual = [neg(a1), neg(a2)]            # M^v
    for (b1, b2) in Dpairs:
        ch = dual + [b1, b2]
        if hodge4(ch):
            found.append((ch, decomposable(ch)))
print(f'Hodge lines in M^v (x) wedge^2 H^1(D): {len(found)}')
for ch, dec in found:
    print('  ', ch, 'decomposable' if dec else 'INDECOMPOSABLE')


# ---- second CM point: t = exp(i pi/3) (equilateral 0,1,t; extra Z/3) ----
# C: y^5 = x^3 - c, u = x^3, z = x^5 y^3: z^15 = u^10 (u-c)^9  -> F_15 character (10, 9, 11);
# D as F_15 quotient: (3, 9, 3).
def run(mm, cgen, dgen, label):
    import math
    UU = [u for u in range(1, mm) if math.gcd(u, mm) == 1]
    mu = lambda k, a: tuple(k * x % mm for x in a); okk = lambda a: all(x % mm for x in a)
    ty = lambda a: 1 if sum(x % mm for x in a) == mm else 0; ng = lambda a: tuple(-x % mm for x in a)
    D = sorted({mu(k, dgen) for k in range(1, mm) if okk(mu(k, dgen))})
    groups = {}
    for k in range(1, mm):
        if okk(mu(k, cgen)): groups.setdefault(k % 5, []).append(mu(k, cgen))
    hod = lambda ch: all(sum(ty(mu(u, a)) for a in ch) == 2 for u in UU)
    ph = lambda a, b: all(ty(mu(u, a)) + ty(mu(u, b)) == 1 for u in UU)
    dec = lambda ch: any(ph(*p) and ph(*q) for p, q in [((ch[0], ch[1]), (ch[2], ch[3])), ((ch[0], ch[2]), (ch[1], ch[3])), ((ch[0], ch[3]), (ch[1], ch[2]))])
    n = nd = 0
    for v in groups.values():
        for b1, b2 in combinations(D, 2):
            ch = [ng(v[0]), ng(v[1]), b1, b2]
            if hod(ch): n += 1; nd += dec(ch)
    print(f'{label}: Hodge lines {n}, decomposable {nd}')
    return n, nd

if __name__ == '__main__':
    assert run(10, (1, 2, 7), (2, 6, 2), 't = -1   (F_10)') == (4, 4)
    assert run(15, (10, 9, 11), (3, 9, 3), 't = zeta6 (F_15)') == (4, 0)
