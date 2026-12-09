import cypari2, itertools
P = cypari2.Pari()
P('H6=hgminit([1/6,5/6],[0,0]);H3=hgminit([1/3,2/3],[0,0])')
def leg(a,p): a%=p; return 0 if a==0 else (1 if pow(a,(p-1)//2,p)==1 else -1)
jf = {'H6': lambda v,p: 432*v*v*pow(v-1,-1,p)%p, 'H3': lambda v,p: 27*v*pow(v+8,3,p)*pow(pow(v-1,3,p),-1,p)%p}
facs = [lambda v:-1, lambda v:2, lambda v:3, lambda v:v, lambda v:v-1, lambda v:v+8, lambda v:v-2, lambda v:v*v-20*v-8]
names = ['-1','2','3','v','v-1','v+8','v-2','v2-20v-8']
data = {}
for Hn in ('H6','H3'):
    for p in (13,17,23,29,31,37,41,43):
        for v in range(2,p):
            if (v-1)%p==0: continue
            j = jf[Hn](v,p)
            if j in (0, 1728%p): continue
            a = int(P(f'ellap(ellinit(ellfromj(Mod({j},{p}))))'))
            t = -int(P(f'polcoef(hgmeulerfactor({Hn},{v},{p}),1)'))
            data[(Hn,p,v)] = (a,t)
for Hn in ('H6','H3'):
    for mask in range(256):
        ok = True
        for (h,p,v),(a,t) in data.items():
            if h!=Hn: continue
            g = 1
            for i in range(8):
                if mask>>i&1: g *= facs[i](v)
            if a*leg(g,p)!=t: ok=False; break
        if ok: print(Hn, [names[i] for i in range(8) if mask>>i&1])
