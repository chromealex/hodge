"""Задача 2 (часть): плоскости P^2 в X_psi: sum x^6 - 6 psi prod x = 0, инвариантные относительно элемента g = sigma*diag(zeta^e)
из G x| S_6 и являющиеся суммами ЦЕЛЫХ собственных подпространств g (конечные семейства; положительномерные
семейства инвариантных плоскостей не перебираются). Проверка над F_p, p = 1 mod 360 (все собственные векторы над F_p).
Классы сопряжённости: тип цикла + произведение zeta по каждому циклу (по модулю скаляров)."""
import sys, itertools, random
p = int(sys.argv[1]) if len(sys.argv) > 1 else 1801
psi_num, psi_den = (int(sys.argv[2]), int(sys.argv[3])) if len(sys.argv) > 3 else (5, 3)
assert (p - 1) % 360 == 0
psi = psi_num*pow(psi_den, -1, p) % p
gen = next(g for g in range(2, p) if all(pow(g, (p-1)//q, p) != 1 for q in (2, 3, 5) + tuple(q for q in range(7, 200) if (p-1) % q == 0 and all(q % r for r in range(2, q)))))
def root(n): return pow(gen, (p-1)//n, p)       # primitive n-th root
z6 = root(6)
def F(x):
    s = sum(pow(t, 6, p) for t in x) % p
    pr = 1
    for t in x: pr = pr*t % p
    return (s - 6*psi*pr) % p
random.seed(1)
U = [(random.randrange(p), random.randrange(p), random.randrange(p)) for _ in range(40)]
def plane_in_X(B):
    for u in U:
        x = [(u[0]*B[0][i] + u[1]*B[1][i] + u[2]*B[2][i]) % p for i in range(6)]
        if F(x): return False
    return True
def partitions(n, mx=None):
    mx = n if mx is None else mx
    if n == 0: yield []; return
    for k in range(min(n, mx), 0, -1):
        for r in partitions(n-k, k): yield [k]+r
MODE1 = len(sys.argv) > 4
found = []; ntested = 0; nclasses = 0
for part in partitions(6):
    cycles = []; s = 0
    for L in part: cycles.append(list(range(s, s+L))); s += L
    for prods in itertools.product(range(6), repeat=len(cycles)):
        if sum(prods) % 6: continue      # product-one condition (Sigma e = 0 mod 6)
        nclasses += 1
        # eigenvectors: cycle (i_0..i_{L-1}), x_{i_{k+1}} = zeta^{a_k} x_{i_k} under g; take a_0 = a, others 0.
        eig = {}   # eigenvalue -> list of vectors
        for cyc, a in zip(cycles, prods):
            L = len(cyc)
            # g: e_{i_k} -> e_{i_{k+1}} (k<L-1), e_{i_{L-1}} -> z6^a e_{i_0}. Eigenvalues lam with lam^L = z6^a.
            c = root(6*L)
            for j in range(6*L):
                lam = pow(c, j, p)
                if pow(lam, L, p) != pow(z6, a, p): continue
                v = [0]*6
                # v = sum_k lam^{-k} e_{i_k}  (g v = lam v)
                inv = pow(lam, -1, p)
                for k, i in enumerate(cyc): v[i] = pow(inv, k, p)
                eig.setdefault(lam, []).append(v)
        spaces = list(eig.values())
        dims = [len(sp) for sp in spaces]
        for choice in itertools.product([0, 1], repeat=len(spaces)):
            if sum(d for d, c in zip(dims, choice) if c) != 3: continue
            B = [v for sp, c in zip(spaces, choice) if c for v in sp]
            ntested += 1
            if plane_in_X(B): found.append((part, prods, B))
        if MODE1:
            # one line inside a 2-dim eigenspace + full eigenspaces of total dim 2
            for t, sp in enumerate(spaces):
                if len(sp) != 2: continue
                for choice in itertools.product([0, 1], repeat=len(spaces)):
                    if choice[t] or sum(d for d, c in zip(dims, choice) if c) != 2: continue
                    Bfix = [v for sp2, c in zip(spaces, choice) if c for v in sp2]
                    for a in range(p+1):
                        line = sp[1] if a == p else [(sp[0][i] + a*sp[1][i]) % p for i in range(6)]
                        ntested += 1
                        if plane_in_X(Bfix + [line]): found.append((part, prods, Bfix + [line], 'family'))
print('p =', p, 'psi =', '%d/%d' % (psi_num, psi_den), 'classes', nclasses, 'planes tested', ntested, 'contained:', len(found))
for f in found[:30]: print('  ', f[0], f[1], f[2])
