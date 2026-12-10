import sys; sys.argv=[sys.argv[0]]
exec(open('lat11.py').read().split("gens = []")[0])
def kelf(x): return 'Mod(%d + %d*zz, Lpol)' % (ZZ(x[0]) % M3, ZZ(x[1]) % M3)
gens = pickle.load(open('gens3.pkl','rb'))
Dm = matrix(GF(3), [gd for gd,_,_ in gens]); sp = Dm.row_space()
for k in (6,9,12,15,18):
    for u in [(1,0),(1,1),(2,1)]:
        zk = (u[0]*3**k % M3, u[1]*3**k % M3)
        u_ = ((kpow(zk,3)[0]+2) % M3, kpow(zk,3)[1]); y = kroot11(u_)
        dv = vector(GF(3), delta_y(kelf(y)))
        print(k,u, 'in span', dv in sp, dv[:6], flush=True)
