from sage.all import *
import pickle, sys, time
N, L = int(sys.argv[1]), int(sys.argv[2])
d = pickle.load(open('tser_%d_%d.pkl'%(N,L),'rb'))
Rz = Zmod(3**N); A = PolynomialRing(Rz,'aa'); aa=A.gen(); Q = A.quotient(aa**3+2,'a'); a=Q.gen()
E = 7  # 3^7 > n+1 valuations
def toQ(l): return Q(l[0]+l[1]*aa+l[2]*aa**2)
forms = sorted(d['forms'].keys(), key=lambda k:(k[1],k[0]))
# integrated coefficients times 3^E: G_n = c_n * 3^E/(n+1) attached to T^(n+1)
Gco = {}
for k in forms:
    cs = d['forms'][k]
    Gco[k] = [toQ(c)*Rz(3**E//(3**valuation(n+1,3)))*Rz(ZZ((n+1)//3**valuation(n+1,3)).inverse_mod(3**N)) * (3**(E-valuation(n+1,3)) // 3**(E-valuation(n+1,3))) for n,c in enumerate(cs)]
# careful: 3^E/(n+1) = 3^(E-v) / ((n+1)/3^v)
for k in forms:
    cs = d['forms'][k]
    Gco[k] = [toQ(c)*Rz(3**(E-valuation(n+1,3)))*Rz(ZZ((n+1)//3**valuation(n+1,3)).inverse_mod(3**N)) for n,c in enumerate(cs)]
def horner(co, Tv, one):
    s = 0*one
    for c in reversed(co): s = s*Tv + c*one
    return s*Tv     # series starts at T^1
def lift3(x):
    l = x.lift().list(); l += [0]*(3-len(l)); return [ZZ(c) for c in l]
def show(name, vals):
    print(name)
    for k,v in zip(forms, vals):
        l = lift3(v)
        # divide by 3^E: report valuation and the value mod 3^(N-E-?) as 3-adic rational of the 1-component; check a-components ~ 0
        print('  ', k, 'v(1-comp*3^E)=', ZZ(l[0]%3**N).valuation(3) if l[0]%3**N else 'inf', ' v(a,a^2 comps)=', [ZZ(x%3**N).valuation(3) if x%3**N else 'inf' for x in l[1:]])
    return vals
# P0: y=1, z=-1
TP0 = -1 - a
logP0 = [horner(Gco[k], TP0, Q(1)) for k in forms]
show('log(P0 - inf) * 3^E', logP0)
# D: roots of h, x = y^3+y^2-y+2, z=-x
B = PolynomialRing(Q,'yy'); yy=B.gen()
h = yy**4 - yy**3 + 3*yy**2 - 2*yy + 1
R2 = B.quotient(h,'yb'); yb = R2.gen()
zD = -(yb**3+yb**2-yb+2)
# check on curve
print('curve check (z^3 - y^11 + 2) mod h:', [lift3(c) for c in (zD**3 - yb**11 + 2).lift().list()][:1])
yinv = yb**-1 if False else None
# inverse of y mod h: h(0)=1 -> y*(y^3 - y^2 + 3y - 2) = -1 + h  => 1/y = -(y^3-y^2+3y-2)
yi = -(yb**3 - yb**2 + 3*yb - 2)
assert (yi*yb - 1) == 0
TD = (zD - a)*yi**4
# trace: power sums of roots of h
def trace(el):
    co = el.lift().list(); co += [0]*(4-len(co))
    ps = [4, 1, 1-6, None, None]  # compute Newton sums properly below
    return co
# Newton sums for h = y^4 + e1' ... use companion matrix trace
tr = [4, 1, -5, -2]
print('power sums', tr)
def trace(el):
    co = el.lift().list(); co += [0]*(4-len(co))
    return sum(co[k]*tr[k] for k in range(4))
logD = [trace(horner(Gco[k], TD, R2(1))) for k in forms]
show('log(D - 4inf) * 3^E', logD)
pickle.dump({'E':E,'N':N,'L':L,'forms':forms,'logP0':[lift3(v) for v in logP0],'logD':[lift3(v) for v in logD]}, open('logs11_%d_%d.pkl'%(N,L),'wb'))
# valuation of T_D: norm
print('T_D^? : coeffs', [lift3(c) for c in TD.lift().list()])
