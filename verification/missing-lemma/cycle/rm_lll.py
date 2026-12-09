"""Задача 3, шаг 2: рациональный базис решений и поиск класса Ходжа в Lambda^2 U и эндоморфизма phi."""
import pickle, sys, itertools
import mpmath as mp
mp.mp.dps = 70
D = pickle.load(open('/Volumes/KINGSTON/Hodge/missing-lemma-results/rm_vecs_70.pkl', 'rb'))
def pc(t):
    t = t.strip('()').replace(' ', '')
    i = max(t.rfind('+'), t.rfind('-'))
    while t[i-1] in 'eE': i = max(t.rfind('+', 0, i), t.rfind('-', 0, i))
    return mp.mpc(t[:i], t[i:-1])
V = {k: [pc(t) for t in v] for k, v in D.items()}
names = list(V)
print(names)
def mat(ks): return mp.matrix([[V[k][d] for d in range(4)] for k in ks])
base = ['e', '1', '11', '01']
M = mat(base)
print('det(base) =', mp.nstr(mp.det(M), 10))
# coordinates of the other vectors in the base (should be rational)
for k in names:
    if k in base: continue
    coef = mp.lu_solve(M.T, mp.matrix(V[k]))
    print(k, [mp.nstr(c, 15) for c in coef], [mp.identify(c.real) for c in coef], 'max imag', mp.nstr(max(abs(c.imag) for c in coef), 3))

r = [V[k] for k in base]
pairs = list(itertools.combinations(range(4), 2))
W = [r[i][0]*r[j][1]-r[j][0]*r[i][1] for i, j in pairs]
W2 = [r[i][0]*r[j][2]-r[j][0]*r[i][2] for i, j in pairs]
rows = [[w.real for w in W], [w.imag for w in W], [w.real for w in W2], [w.imag for w in W2]]
A = mp.matrix(rows)
# kernel: solve with c4=a, c5=b free -> express c0..c3
A4 = mp.matrix([[rows[i][j] for j in range(4)] for i in range(4)])
def kern(free):
    rhs = mp.matrix([-(rows[i][4]*free[0]+rows[i][5]*free[1]) for i in range(4)])
    sol = mp.lu_solve(A4, rhs)
    return [sol[0], sol[1], sol[2], sol[3], free[0], free[1]]
k1 = kern([1, 0]); k2 = kern([0, 1])
print('pairs', pairs)
print('k1', [mp.nstr(t, 25) for t in k1]); print('k2', [mp.nstr(t, 25) for t in k2])
print('identify k1', [mp.identify(t) for t in k1]); print('identify k2', [mp.identify(t) for t in k2])
pickle.dump((k1, k2), open('/Volumes/KINGSTON/Hodge/missing-lemma-results/rm_kernel.pkl', 'wb'))
