"""Контроль к задаче 3: та же процедура в общей точке x (ожидается только поляризация, без второго класса)."""
import sys
import mpmath as mp
xc = mp.mpf(sys.argv[1]) if len(sys.argv) > 1 else mp.mpf('-0.013')
src = open('rm_phi.py').read().split("vecs = {'e': Y0}")[0]
src = src.replace("mp.mp.dps = int(sys.argv[1]) if len(sys.argv) > 1 else 60", "mp.mp.dps = 40")
src = src.replace("x0 = (s-1)/(s+1)", "x0 = xc")
exec(src)
r = [Y0, go(loop1, Y0)]; r.append(go(loop1, r[1])); r.append(go(loop0, r[1]))
import itertools
pairs = list(itertools.combinations(range(4), 2))
W = [r[i][0]*r[j][1]-r[j][0]*r[i][1] for i, j in pairs]
W2 = [r[i][0]*r[j][2]-r[j][0]*r[i][2] for i, j in pairs]
A = mp.matrix([[w.real for w in W], [w.imag for w in W], [w.real for w in W2], [w.imag for w in W2]])
A4 = mp.matrix([[A[i, j] for j in range(4)] for i in range(4)])
for free in ([1, 0], [0, 1]):
    sol = mp.lu_solve(A4, mp.matrix([-(A[i, 4]*free[0]+A[i, 5]*free[1]) for i in range(4)]))
    print('x =', xc, 'kernel vector', [mp.nstr(t, 20) for t in list(sol)+free])
