# Lattice Lambda = log J(K_v) (v|3), map rho: J(K_v)/phi -> Lambda/phi Lambda, and Stoll condition 2 test on Q3-points.
import sys; sys.argv=[sys.argv[0]]
exec(open('kvlogs.py').read().split("if __name__ == '__main__':")[0])
import itertools, collections
t0=time.time()
g('K=bnfinit(y^2+y+1,1); rnf=rnfinit(K, x^11-2); Lpol=rnf.polabs; L=nfinit(Lpol);')
g('tt=rnfeltreltoabs(rnf, Mod(x,x^11-2)); zz=rnfeltreltoabs(rnf, Mod(y,y^2+y+1)); lam=1-zz; th=tt;')
g('P3=idealprimedec(L,3);')
g('bidv=vector(#P3,i,idealstar(L, idealpow(L,P3[i],floor(3*P3[i].e/2)+2), 1));')
g('''loc3(x)= my(res=[]); for(i=1,#P3, my(a=nfeltval(L,x,P3[i]), u=nfeltdiv(L,x,nfeltpow(L,lam,a)), lg=ideallog(L,u,bidv[i]), cy=bidv[i].cyc);
   res=concat(res,[a]); for(j=1,#cy, if(cy[j]%3==0, res=concat(res,[lg[j]]) ) )); Mod(res,3);''')
print('pari setup', time.time()-t0, flush=True)
PREC = 30   # trust logs mod 3^(PREC+E)
MP = 3**(PREC+E)
def kel(x):  # K_v pair -> pari element of L
    c0 = ZZ(x[0]) % MP; c1 = ZZ(x[1]) % MP
    return 'Mod(%d + %d*zz, Lpol)' % (c0, c1)
def delta_y(yexpr): return [int(c) for c in g('lift(loc3(lift(%s - th)))' % yexpr)]
def twist(lg):  # Psi: conjugate j=1 coordinates -> zeta acts by multiplication; output 20 ints
    v=[]
    for k,(c0,c1) in zip(forms, lg):
        c0=ZZ(c0)%MP; c1=ZZ(c1)%MP
        if k[1]==1: c0, c1 = (c0-c1) % MP, (-c1) % MP
        v += [c0, c1]
    return v
gens = []   # (delta, twisted log)
def add_z(zk):
    y, lg = point_from_z(zk)
    gens.append((delta_y(kel(y)), twist(lg), ('z',zk)))
def add_r(r):
    (r_, s), lg = point_near_inf(r)
    # delta(y - th) with y = r^-3 s  ~ class of (s - th r^3)
    gens.append(([int(c) for c in g('lift(loc3(lift(%s - th*(%s)^3)))' % (kel(s), kel(r)))], twist(lg), ('r',r)))
random.seed(5)
cands = [(c0,c1) for c0 in range(-4,5) for c1 in range(-4,5) if (c0+c1) % 3 != 1]
for c in cands: add_z((c[0] % M3, c[1] % M3))
lamb = (1, M3-1)  # 1 - zeta
for c in [(1,0),(M3-1,0),(1,1),(2,1),(0,1),(3,1),(1,3)]:
    for k in (1,2,3):
        add_r(kmul(kpow(lamb,k), c))
print('points', len(gens), time.time()-t0, flush=True)
D = matrix(GF(3), [gd for gd,_,_ in gens])
print('delta rank of K_v points:', D.rank(), flush=True)
pickle.dump(gens, open('gens.pkl','wb'))
