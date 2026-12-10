# Tiny-integral expansion on the infinity disc of C: z^3 = y^11 - 2, parameter T=(z-a)/y^4, a=-2^(1/3) (a = 1 - c, c^3-3c^2+3c-3=0 Eisenstein)
from sage.all import *
import sys, time, pickle
N = int(sys.argv[1]) if len(sys.argv)>1 else 80   # 3-adic working precision (in Z/3^N)
L = int(sys.argv[2]) if len(sys.argv)>2 else 600  # series length
t0=time.time()
Rz = Zmod(3**N)
A = PolynomialRing(Rz,'aa'); aa = A.gen()
Q = A.quotient(aa**3+2, 'a'); a = Q.gen()
PS = PowerSeriesRing(Q, 'T', default_prec=L+20); T = PS.gen()
# Newton for w: G(w)= w - T^3 - 3a T^2 w^4 - 3a^2 T w^8
w = T**3
prec = 4
while prec < L+20:
    prec = min(2*prec, L+20)
    wp = PS(w.polynomial()).add_bigoh(prec)
    G = wp - T**3 - 3*a*T**2*wp**4 - 3*a**2*T*wp**8
    dG = 1 - 12*a*T**2*wp**3 - 24*a**2*T*wp**7
    w = (wp - G/dG).add_bigoh(prec)
print('w done', time.time()-t0, flush=True)
u = (w/T**3)          # w = T^3 u
V = u**(-4) + a*T**11
up = u.derivative()
forms = [(i,1) for i in range(3)] + [(i,2) for i in range(7)]
F = {}
for (i,j) in forms:
    e = 11*j - 3*i - 4
    s = (T**e * u**(-i-2) * (3*u + T*up) * V**(-j)).add_bigoh(L)
    F[(i,j)] = -s     # omega_{ij} = y^i dy / z^j = s(T) dT
print('forms done', time.time()-t0, flush=True)
def lift3(x):   # element of Q -> list of 3 ints (coeffs in 1,a,a^2)
    l = x.lift().list(); l += [0]*(3-len(l)); return [ZZ(c) for c in l]
pickle.dump({'N':N,'L':L,'w':[lift3(c) for c in w.list()], 'forms':{k:[lift3(c) for c in F[k].list()] for k in F}}, open('tser_%d_%d.pkl'%(N,L),'wb'))
# valuation profile in Q3(a): convert coefficient to basis of c=1-a: a = 1-c
def val(x):
    l = lift3(x)
    # p(a)=l0+l1 a+l2 a^2 with a=1-c: = (l0+l1+l2) + (-l1-2 l2) c + l2 c^2
    d = [l[0]+l[1]+l[2], -l[1]-2*l[2], l[2]]
    vs=[]
    for k,dk in enumerate(d):
        dk = dk % 3**N
        vs.append((ZZ(dk).valuation(3) if dk else N) + QQ(k)/3)
    return min(vs)
for k in F:
    cs = F[k].list()
    prof = [ (n, float(val(cs[n]) - (n+1)/22.0)) for n in range(0, len(cs), 50)]
    print(k, 'min v(c_n)-(n+1)/22 sampled:', min(float(val(cs[n]) - QQ(n+1)/22) for n in range(len(cs)) if n< L), flush=True)
print('total', time.time()-t0)
print('len w', len(w.list()), 'len F', [len(F[k].list()) for k in F][:3])
TP0 = -1 - a
wv = sum(c*TP0**n for n,c in enumerate(w.list()))
print('w(T(P0)) - 1 =', lift3(wv-1), 'val', val(wv-1))
