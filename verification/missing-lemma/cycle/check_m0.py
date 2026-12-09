import sys; sys.argv=['x','40']
exec(open('rm_phi.py').read().split("vecs = {'e': Y0}")[0])
v1 = go(loop1, Y0); v01 = go(loop0, v1); v001 = go(loop0, v01); v11 = go(loop1, v1)
M = mp.matrix([[t[d] for d in range(4)] for t in (Y0, v1, v11, v01)])
print([mp.nstr(c, 12) for c in mp.lu_solve(M.T, mp.matrix(v001))])
